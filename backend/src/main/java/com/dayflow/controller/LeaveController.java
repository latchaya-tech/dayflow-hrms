package com.dayflow.controller;

import com.dayflow.dto.LeaveDecisionRequest;
import com.dayflow.dto.LeaveRequestDTO;
import com.dayflow.model.LeaveStatus;
import com.dayflow.model.LeaveType;
import com.dayflow.service.LeaveService;
import jakarta.validation.Valid;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/leaves")
public class LeaveController {

    private final LeaveService leaveService;

    public LeaveController(LeaveService leaveService) {
        this.leaveService = leaveService;
    }

    @PostMapping
    public ResponseEntity<?> applyLeave(@RequestBody Map<String, String> request, Authentication authentication) {
        try {
            LeaveType leaveType = LeaveType.valueOf(request.get("leaveType"));
            LocalDate startDate = LocalDate.parse(request.get("startDate"));
            LocalDate endDate = LocalDate.parse(request.get("endDate"));
            String remarks = request.get("remarks");

            LeaveRequestDTO dto = leaveService.applyLeave(authentication.getName(), leaveType, startDate, endDate, remarks);
            return ResponseEntity.status(HttpStatus.CREATED).body(dto);
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        } catch (Exception e) {
            return ResponseEntity.status(500).body(Map.of("error", "Failed to apply for leave: " + e.getMessage()));
        }
    }

    @GetMapping("/me")
    public ResponseEntity<List<LeaveRequestDTO>> getMyLeaveRequests(Authentication authentication) {
        return ResponseEntity.ok(leaveService.getMyLeaveRequests(authentication.getName()));
    }

    @GetMapping
    @PreAuthorize("hasAuthority('ROLE_ADMIN')")
    public ResponseEntity<List<LeaveRequestDTO>> getLeaves(@RequestParam(required = false) LeaveStatus status) {
        return ResponseEntity.ok(leaveService.getLeavesByStatus(status));
    }

    @PatchMapping("/{id}")
    @PreAuthorize("hasAuthority('ROLE_ADMIN')")
    public ResponseEntity<?> processLeaveDecision(@PathVariable Long id,
                                                    @Valid @RequestBody LeaveDecisionRequest request) {
        try {
            LeaveRequestDTO updated = leaveService.processLeaveDecision(id, request);
            return ResponseEntity.ok(updated);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }
}
