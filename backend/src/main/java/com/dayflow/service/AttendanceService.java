package com.dayflow.service;

import com.dayflow.dto.AttendanceDTO;
import com.dayflow.model.Attendance;
import com.dayflow.model.AttendanceStatus;
import com.dayflow.model.Employee;
import com.dayflow.model.User;
import com.dayflow.repository.AttendanceRepository;
import com.dayflow.repository.EmployeeRepository;
import com.dayflow.repository.UserRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.time.LocalTime;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
public class AttendanceService {

    private final AttendanceRepository attendanceRepository;
    private final EmployeeRepository employeeRepository;
    private final UserRepository userRepository;

    public AttendanceService(AttendanceRepository attendanceRepository,
                             EmployeeRepository employeeRepository,
                             UserRepository userRepository) {
        this.attendanceRepository = attendanceRepository;
        this.employeeRepository = employeeRepository;
        this.userRepository = userRepository;
    }

    @Transactional
    public AttendanceDTO checkIn(String userEmail) {
        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new IllegalArgumentException("User not found: " + userEmail));
        Employee employee = employeeRepository.findByUser(user)
                .orElseThrow(() -> new IllegalArgumentException("Employee profile not found"));

        LocalDate today = LocalDate.now();
        Optional<Attendance> existingOpt = attendanceRepository.findByEmployeeAndDate(employee, today);

        Attendance attendance;
        if (existingOpt.isPresent()) {
            attendance = existingOpt.get();
            if (attendance.getCheckInTime() != null) {
                throw new IllegalStateException("Already checked in today at " + attendance.getCheckInTime());
            }
            attendance.setCheckInTime(LocalTime.now());
            attendance.setStatus(AttendanceStatus.PRESENT);
        } else {
            attendance = new Attendance(
                    employee,
                    today,
                    LocalTime.now(),
                    null,
                    AttendanceStatus.PRESENT
            );
        }

        Attendance saved = attendanceRepository.save(attendance);
        return new AttendanceDTO(saved);
    }

    @Transactional
    public AttendanceDTO checkOut(String userEmail) {
        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new IllegalArgumentException("User not found: " + userEmail));
        Employee employee = employeeRepository.findByUser(user)
                .orElseThrow(() -> new IllegalArgumentException("Employee profile not found"));

        LocalDate today = LocalDate.now();
        Attendance attendance = attendanceRepository.findByEmployeeAndDate(employee, today)
                .orElseThrow(() -> new IllegalStateException("No check-in record found for today. Please check in first."));

        if (attendance.getCheckOutTime() != null) {
            throw new IllegalStateException("Already checked out today at " + attendance.getCheckOutTime());
        }

        LocalTime now = LocalTime.now();
        attendance.setCheckOutTime(now);

        // Auto derive half-day status if checked out before 2:00 PM
        if (now.isBefore(LocalTime.of(14, 0))) {
            attendance.setStatus(AttendanceStatus.HALF_DAY);
        }

        Attendance saved = attendanceRepository.save(attendance);
        return new AttendanceDTO(saved);
    }

    public AttendanceDTO getTodayAttendanceForUser(String userEmail) {
        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new IllegalArgumentException("User not found: " + userEmail));
        Employee employee = employeeRepository.findByUser(user)
                .orElseThrow(() -> new IllegalArgumentException("Employee profile not found"));

        LocalDate today = LocalDate.now();
        Optional<Attendance> attendanceOpt = attendanceRepository.findByEmployeeAndDate(employee, today);

        return attendanceOpt.map(AttendanceDTO::new).orElse(null);
    }

    public List<AttendanceDTO> getUserAttendanceHistory(String userEmail) {
        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new IllegalArgumentException("User not found: " + userEmail));
        Employee employee = employeeRepository.findByUser(user)
                .orElseThrow(() -> new IllegalArgumentException("Employee profile not found"));

        return attendanceRepository.findByEmployeeOrderByDateDesc(employee).stream()
                .map(AttendanceDTO::new)
                .collect(Collectors.toList());
    }

    public List<AttendanceDTO> getTodayAttendanceAll() {
        LocalDate today = LocalDate.now();
        List<Employee> allEmployees = employeeRepository.findAll();

        return allEmployees.stream().map(emp -> {
            Optional<Attendance> attOpt = attendanceRepository.findByEmployeeAndDate(emp, today);
            if (attOpt.isPresent()) {
                return new AttendanceDTO(attOpt.get());
            } else {
                Attendance empty = new Attendance(emp, today, null, null, AttendanceStatus.ABSENT);
                return new AttendanceDTO(empty);
            }
        }).collect(Collectors.toList());
    }

    public List<AttendanceDTO> getAttendanceByEmployee(Long employeeId) {
        Employee employee = employeeRepository.findById(employeeId)
                .orElseThrow(() -> new IllegalArgumentException("Employee not found with id: " + employeeId));

        return attendanceRepository.findByEmployeeOrderByDateDesc(employee).stream()
                .map(AttendanceDTO::new)
                .collect(Collectors.toList());
    }
}
