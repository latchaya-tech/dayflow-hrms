package com.dayflow.controller;

import com.dayflow.dto.AttendanceDTO;
import com.dayflow.service.AttendanceService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/attendance")
public class AttendanceController {

    private final AttendanceService attendanceService;

    public AttendanceController(AttendanceService attendanceService) {
        this.attendanceService = attendanceService;
    }

    @PostMapping("/checkin")
    public ResponseEntity<?> checkIn(Authentication authentication) {
        try {
            AttendanceDTO dto = attendanceService.checkIn(authentication.getName());
            return ResponseEntity.ok(dto);
        } catch (IllegalStateException e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        } catch (Exception e) {
            return ResponseEntity.status(500).body(Map.of("error", e.getMessage()));
        }
    }

    @PostMapping("/checkout")
    public ResponseEntity<?> checkOut(Authentication authentication) {
        try {
            AttendanceDTO dto = attendanceService.checkOut(authentication.getName());
            return ResponseEntity.ok(dto);
        } catch (IllegalStateException e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        } catch (Exception e) {
            return ResponseEntity.status(500).body(Map.of("error", e.getMessage()));
        }
    }

    @GetMapping("/me/today")
    public ResponseEntity<?> getTodayAttendance(Authentication authentication) {
        AttendanceDTO dto = attendanceService.getTodayAttendanceForUser(authentication.getName());
        return ResponseEntity.ok(dto != null ? dto : Map.of("status", "NOT_CHECKED_IN"));
    }

    @GetMapping("/me")
    public ResponseEntity<List<AttendanceDTO>> getMyAttendanceHistory(Authentication authentication) {
        return ResponseEntity.ok(attendanceService.getUserAttendanceHistory(authentication.getName()));
    }

    @GetMapping("/today")
    @PreAuthorize("hasAuthority('ROLE_ADMIN')")
    public ResponseEntity<List<AttendanceDTO>> getTodayAttendanceAll() {
        return ResponseEntity.ok(attendanceService.getTodayAttendanceAll());
    }

    @GetMapping
    @PreAuthorize("hasAuthority('ROLE_ADMIN')")
    public ResponseEntity<List<AttendanceDTO>> getAttendanceByEmployee(@RequestParam(required = false) Long employeeId) {
        if (employeeId != null) {
            return ResponseEntity.ok(attendanceService.getAttendanceByEmployee(employeeId));
        }
        return ResponseEntity.ok(attendanceService.getTodayAttendanceAll());
    }
}
