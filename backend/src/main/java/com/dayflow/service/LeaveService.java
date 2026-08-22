package com.dayflow.service;

import com.dayflow.dto.LeaveDecisionRequest;
import com.dayflow.dto.LeaveRequestDTO;
import com.dayflow.model.*;
import com.dayflow.repository.AttendanceRepository;
import com.dayflow.repository.EmployeeRepository;
import com.dayflow.repository.LeaveRequestRepository;
import com.dayflow.repository.UserRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
public class LeaveService {

    private final LeaveRequestRepository leaveRequestRepository;
    private final EmployeeRepository employeeRepository;
    private final UserRepository userRepository;
    private final AttendanceRepository attendanceRepository;

    public LeaveService(LeaveRequestRepository leaveRequestRepository,
                        EmployeeRepository employeeRepository,
                        UserRepository userRepository,
                        AttendanceRepository attendanceRepository) {
        this.leaveRequestRepository = leaveRequestRepository;
        this.employeeRepository = employeeRepository;
        this.userRepository = userRepository;
        this.attendanceRepository = attendanceRepository;
    }

    @Transactional
    public LeaveRequestDTO applyLeave(String userEmail, LeaveType leaveType, LocalDate startDate, LocalDate endDate, String remarks) {
        if (endDate.isBefore(startDate)) {
            throw new IllegalArgumentException("End date cannot be before start date!");
        }

        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new IllegalArgumentException("User not found: " + userEmail));
        Employee employee = employeeRepository.findByUser(user)
                .orElseThrow(() -> new IllegalArgumentException("Employee profile not found"));

        LeaveRequest leaveRequest = new LeaveRequest(employee, leaveType, startDate, endDate, remarks);
        LeaveRequest saved = leaveRequestRepository.save(leaveRequest);
        return new LeaveRequestDTO(saved);
    }

    public List<LeaveRequestDTO> getMyLeaveRequests(String userEmail) {
        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new IllegalArgumentException("User not found: " + userEmail));
        Employee employee = employeeRepository.findByUser(user)
                .orElseThrow(() -> new IllegalArgumentException("Employee profile not found"));

        return leaveRequestRepository.findByEmployeeOrderByCreatedAtDesc(employee).stream()
                .map(LeaveRequestDTO::new)
                .collect(Collectors.toList());
    }

    public List<LeaveRequestDTO> getLeavesByStatus(LeaveStatus status) {
        if (status == null) {
            return leaveRequestRepository.findAllByOrderByCreatedAtDesc().stream()
                    .map(LeaveRequestDTO::new)
                    .collect(Collectors.toList());
        }
        return leaveRequestRepository.findByStatusOrderByCreatedAtDesc(status).stream()
                .map(LeaveRequestDTO::new)
                .collect(Collectors.toList());
    }

    @Transactional
    public LeaveRequestDTO processLeaveDecision(Long leaveId, LeaveDecisionRequest request) {
        LeaveRequest leaveRequest = leaveRequestRepository.findById(leaveId)
                .orElseThrow(() -> new IllegalArgumentException("Leave request not found with id: " + leaveId));

        leaveRequest.setStatus(request.getStatus());
        if (request.getAdminComment() != null) {
            leaveRequest.setAdminComment(request.getAdminComment());
        }

        LeaveRequest updated = leaveRequestRepository.save(leaveRequest);

        // Sync with Attendance: If approved, update overlapping attendance records to LEAVE status
        if (request.getStatus() == LeaveStatus.APPROVED) {
            Employee employee = leaveRequest.getEmployee();
            LocalDate current = leaveRequest.getStartDate();
            LocalDate end = leaveRequest.getEndDate();

            while (!current.isAfter(end)) {
                Optional<Attendance> attendanceOpt = attendanceRepository.findByEmployeeAndDate(employee, current);
                Attendance attendance;
                if (attendanceOpt.isPresent()) {
                    attendance = attendanceOpt.get();
                    attendance.setStatus(AttendanceStatus.LEAVE);
                } else {
                    attendance = new Attendance(employee, current, null, null, AttendanceStatus.LEAVE);
                }
                attendanceRepository.save(attendance);
                current = current.plusDays(1);
            }
        }

        return new LeaveRequestDTO(updated);
    }
}
