package com.dayflow.service;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import java.security.SecureRandom;
import java.util.Map;
import java.util.Set;
import java.util.concurrent.ConcurrentHashMap;

@Service
public class MfaService {

    @Value("${mfa.mode:DEMO}")
    private String mfaMode;

    private static final Set<String> DEMO_ACCOUNTS = Set.of(
            "admin@dayflow.com",
            "hr@dayflow.com",
            "alex.dev@dayflow.com",
            "sarah.j@dayflow.com",
            "david.v@dayflow.com",
            "emily.c@dayflow.com",
            "michael.b@dayflow.com"
    );

    private final Map<String, String> otpStore = new ConcurrentHashMap<>();
    private final Map<String, Long> expiryStore = new ConcurrentHashMap<>();

    private static final long OTP_EXPIRY_MS = 5 * 60 * 1000; // 5 minutes
    private final SecureRandom random = new SecureRandom();

    public String getMfaMode() {
        return mfaMode != null ? mfaMode.toUpperCase().trim() : "DEMO";
    }

    public String generateOtp(String email) {
        String normalizedEmail = email.toLowerCase().trim();
        String currentMode = getMfaMode();

        String otp;
        if ("DEMO".equals(currentMode) && DEMO_ACCOUNTS.contains(normalizedEmail)) {
            otp = "123456";
        } else {
            otp = String.format("%06d", random.nextInt(1000000));
        }

        otpStore.put(normalizedEmail, otp);
        expiryStore.put(normalizedEmail, System.currentTimeMillis() + OTP_EXPIRY_MS);

        System.out.println(">>> [MFA SERVICE] Mode: " + currentMode + " | Generated OTP for " + normalizedEmail + ": " + otp);
        return otp;
    }

    public boolean verifyOtp(String email, String inputOtp) {
        if (email == null || inputOtp == null) {
            return false;
        }

        String normalizedEmail = email.toLowerCase().trim();
        String code = inputOtp.trim();
        String currentMode = getMfaMode();

        // 1. DEMO Mode validation rules
        if ("DEMO".equals(currentMode)) {
            if ("123456".equals(code)) {
                // Fixed 123456 OTP is ONLY allowed for designated demo accounts
                boolean isDemoAccount = DEMO_ACCOUNTS.contains(normalizedEmail);
                if (isDemoAccount) {
                    System.out.println(">>> [MFA SERVICE] Verified DEMO OTP 123456 for designated demo account: " + normalizedEmail);
                    return true;
                } else {
                    System.out.println(">>> [MFA SERVICE] Rejected 123456 OTP for non-demo account: " + normalizedEmail);
                    return false;
                }
            }
        }

        // 2. REAL Mode validation rules (or custom OTP in DEMO mode)
        if ("REAL".equals(currentMode) && "123456".equals(code)) {
            // Fixed OTP 123456 is completely disabled in REAL mode
            System.out.println(">>> [MFA SERVICE] Rejected fixed OTP 123456 in REAL mode for: " + normalizedEmail);
            return false;
        }

        String storedOtp = otpStore.get(normalizedEmail);
        Long expiryTime = expiryStore.get(normalizedEmail);

        if (storedOtp == null || expiryTime == null) {
            return false;
        }

        if (System.currentTimeMillis() > expiryTime) {
            otpStore.remove(normalizedEmail);
            expiryStore.remove(normalizedEmail);
            System.out.println(">>> [MFA SERVICE] Expired OTP for: " + normalizedEmail);
            return false;
        }

        boolean isValid = storedOtp.equals(code);
        if (isValid) {
            otpStore.remove(normalizedEmail);
            expiryStore.remove(normalizedEmail);
            System.out.println(">>> [MFA SERVICE] Successfully verified OTP for: " + normalizedEmail);
        }

        return isValid;
    }
}
