package com.dayflow.service;

import com.dayflow.dto.EmployeeDTO;
import com.dayflow.dto.UpdateProfileRequest;
import com.dayflow.dto.UpdateSalaryRequest;
import com.dayflow.model.Employee;
import com.dayflow.model.User;
import com.dayflow.model.UserRole;
import com.dayflow.repository.EmployeeRepository;
import com.dayflow.repository.UserRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class EmployeeService {

    private final EmployeeRepository employeeRepository;
    private final UserRepository userRepository;

    public EmployeeService(EmployeeRepository employeeRepository, UserRepository userRepository) {
        this.employeeRepository = employeeRepository;
        this.userRepository = userRepository;
    }

    public List<EmployeeDTO> getAllEmployees() {
        return employeeRepository.findAll().stream()
                .map(EmployeeDTO::new)
                .collect(Collectors.toList());
    }

    public EmployeeDTO getEmployeeById(Long id) {
        Employee employee = employeeRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Employee not found with id: " + id));
        return new EmployeeDTO(employee);
    }

    public EmployeeDTO getEmployeeByEmail(String email) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new IllegalArgumentException("User not found with email: " + email));
        Employee employee = employeeRepository.findByUser(user)
                .orElseThrow(() -> new IllegalArgumentException("Employee profile not found for user: " + email));
        return new EmployeeDTO(employee);
    }

    @Transactional
    public EmployeeDTO updateProfile(Long id, UpdateProfileRequest request, String currentUserEmail) {
        Employee employee = employeeRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Employee not found with id: " + id));

        User currentUser = userRepository.findByEmail(currentUserEmail)
                .orElseThrow(() -> new IllegalArgumentException("Authenticated user not found"));

        boolean isAdmin = currentUser.getRole() == UserRole.ROLE_ADMIN;
        boolean isSelf = employee.getUser().getEmail().equals(currentUserEmail);

        if (!isAdmin && !isSelf) {
            throw new SecurityException("You are not authorized to update this profile");
        }

        // Whitelisted fields for Employee role: address and phone only
        if (request.getPhone() != null) {
            employee.setPhone(request.getPhone());
        }
        if (request.getAddress() != null) {
            employee.setAddress(request.getAddress());
        }

        // Admin role can update additional organizational fields
        if (isAdmin) {
            if (request.getFullName() != null && !request.getFullName().isBlank()) {
                employee.getUser().setFullName(request.getFullName());
                userRepository.save(employee.getUser());
            }
            if (request.getDepartment() != null) {
                employee.setDepartment(request.getDepartment());
            }
            if (request.getDesignation() != null) {
                employee.setDesignation(request.getDesignation());
            }
        }

        Employee updated = employeeRepository.save(employee);
        return new EmployeeDTO(updated);
    }

    @Transactional
    public EmployeeDTO updateSalary(Long id, UpdateSalaryRequest request) {
        Employee employee = employeeRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Employee not found with id: " + id));

        employee.setBasicSalary(request.getBasicSalary());
        employee.setAllowances(request.getAllowances());
        employee.setDeductions(request.getDeductions());
        employee.calculateNetSalary();

        Employee updated = employeeRepository.save(employee);
        return new EmployeeDTO(updated);
    }
}
