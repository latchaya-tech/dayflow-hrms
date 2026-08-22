package com.dayflow.service;

import com.dayflow.config.JwtUtil;
import com.dayflow.dto.*;
import com.dayflow.model.Employee;
import com.dayflow.model.User;
import com.dayflow.model.UserRole;
import com.dayflow.repository.EmployeeRepository;
import com.dayflow.repository.UserRepository;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDate;

@Service
public class AuthService {

    private final UserRepository userRepository;
    private final EmployeeRepository employeeRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtUtil jwtUtil;
    private final MfaService mfaService;

    public AuthService(UserRepository userRepository, EmployeeRepository employeeRepository,
                       PasswordEncoder passwordEncoder, JwtUtil jwtUtil, MfaService mfaService) {
        this.userRepository = userRepository;
        this.employeeRepository = employeeRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtUtil = jwtUtil;
        this.mfaService = mfaService;
    }

    @Transactional
    public User registerUser(SignupRequest signupRequest) {
        // Enforce registration rule: Public signup CANNOT register as ADMIN or HR
        if (signupRequest.getRole() == UserRole.ROLE_ADMIN || signupRequest.getRole() == UserRole.ROLE_HR) {
            throw new IllegalArgumentException("Admin and HR accounts cannot be self-registered!");
        }

        if (userRepository.existsByEmail(signupRequest.getEmail())) {
            throw new IllegalArgumentException("Email is already in use!");
        }
        if (userRepository.existsByEmployeeId(signupRequest.getEmployeeId())) {
            throw new IllegalArgumentException("Employee ID is already in use!");
        }

        User user = new User(
                signupRequest.getEmployeeId(),
                signupRequest.getEmail(),
                passwordEncoder.encode(signupRequest.getPassword()),
                signupRequest.getRole(),
                signupRequest.getFullName()
        );

        User savedUser = userRepository.save(user);

        // Automatically create associated Employee profile
        Employee employee = new Employee(
                savedUser,
                "General",
                "Software Engineer",
                "+1 (555) 019-2831",
                "123 Tech Park, Suite 400",
                LocalDate.now(),
                new BigDecimal("65000"),
                new BigDecimal("12000"),
                new BigDecimal("5000")
        );
        employeeRepository.save(employee);

        return savedUser;
    }

    public MfaResponse initiateLogin(LoginRequest loginRequest) {
        String identifier = loginRequest.getEmail();
        User user = userRepository.findByEmail(identifier)
                .or(() -> userRepository.findByEmployeeId(identifier))
                .orElseThrow(() -> new IllegalArgumentException("Invalid email/employee ID or password!"));

        if (!passwordEncoder.matches(loginRequest.getPassword(), user.getPassword())) {
            throw new IllegalArgumentException("Invalid email/employee ID or password!");
        }

        // Generate OTP for Mandatory MFA
        String otp = mfaService.generateOtp(user.getEmail());

        return new MfaResponse(
                true,
                user.getEmail(),
                mfaService.getMfaMode(),
                "Credentials verified. Verification code dispatched."
        );
    }

    public JwtResponse verifyMfaAndAuthenticate(VerifyMfaRequest verifyRequest) {
        String email = verifyRequest.getEmail();
        String otp = verifyRequest.getOtp();

        boolean isValid = mfaService.verifyOtp(email, otp);
        if (!isValid) {
            throw new IllegalArgumentException("Invalid or expired verification code!");
        }

        User user = userRepository.findByEmail(email)
                .or(() -> userRepository.findByEmployeeId(email))
                .orElseThrow(() -> new IllegalArgumentException("User not found!"));

        String token = jwtUtil.generateToken(
                user.getId(),
                user.getEmail(),
                user.getEmployeeId(),
                user.getFullName(),
                user.getRole()
        );

        return new JwtResponse(
                token,
                user.getId(),
                user.getEmployeeId(),
                user.getEmail(),
                user.getFullName(),
                user.getRole()
        );
    }

    public JwtResponse loginUser(LoginRequest loginRequest) {
        // Direct login method (requires MFA via initiateLogin)
        MfaResponse response = initiateLogin(loginRequest);
        throw new IllegalArgumentException("MFA_REQUIRED:" + response.getEmail());
    }

    public MfaService getMfaService() {
        return mfaService;
    }
}
