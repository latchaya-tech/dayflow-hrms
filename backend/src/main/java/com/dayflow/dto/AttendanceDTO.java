package com.dayflow.dto;

import com.dayflow.model.Attendance;
import com.dayflow.model.AttendanceStatus;
import java.time.LocalDate;
import java.time.LocalTime;

public class AttendanceDTO {

    private Long id;
    private Long employeeId;
    private String employeeName;
    private String employeeCode;
    private LocalDate date;
    private LocalTime checkInTime;
    private LocalTime checkOutTime;
    private AttendanceStatus status;

    public AttendanceDTO() {
    }

    public AttendanceDTO(Attendance att) {
        this.id = att.getId();
        if (att.getEmployee() != null) {
            this.employeeId = att.getEmployee().getId();
            if (att.getEmployee().getUser() != null) {
                this.employeeName = att.getEmployee().getUser().getFullName();
                this.employeeCode = att.getEmployee().getUser().getEmployeeId();
            }
        }
        this.date = att.getDate();
        this.checkInTime = att.getCheckInTime();
        this.checkOutTime = att.getCheckOutTime();
        this.status = att.getStatus();
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Long getEmployeeId() {
        return employeeId;
    }

    public void setEmployeeId(Long employeeId) {
        this.employeeId = employeeId;
    }

    public String getEmployeeName() {
        return employeeName;
    }

    public void setEmployeeName(String employeeName) {
        this.employeeName = employeeName;
    }

    public String getEmployeeCode() {
        return employeeCode;
    }

    public void setEmployeeCode(String employeeCode) {
        this.employeeCode = employeeCode;
    }

    public LocalDate getDate() {
        return date;
    }

    public void setDate(LocalDate date) {
        this.date = date;
    }

    public LocalTime getCheckInTime() {
        return checkInTime;
    }

    public void setCheckInTime(LocalTime checkInTime) {
        this.checkInTime = checkInTime;
    }

    public LocalTime getCheckOutTime() {
        return checkOutTime;
    }

    public void setCheckOutTime(LocalTime checkOutTime) {
        this.checkOutTime = checkOutTime;
    }

    public AttendanceStatus getStatus() {
        return status;
    }

    public void setStatus(AttendanceStatus status) {
        this.status = status;
    }
}
