package com.dayflow.dto;

import com.dayflow.model.LeaveStatus;
import jakarta.validation.constraints.NotNull;

public class LeaveDecisionRequest {

    @NotNull(message = "Status is required (APPROVED or REJECTED)")
    private LeaveStatus status;

    private String adminComment;

    public LeaveDecisionRequest() {
    }

    public LeaveStatus getStatus() {
        return status;
    }

    public void setStatus(LeaveStatus status) {
        this.status = status;
    }

    public String getAdminComment() {
        return adminComment;
    }

    public void setAdminComment(String adminComment) {
        this.adminComment = adminComment;
    }
}
