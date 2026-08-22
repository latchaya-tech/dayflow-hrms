package com.dayflow.dto;

import com.dayflow.model.Employee;
import com.dayflow.model.UserRole;
import java.math.BigDecimal;
import java.time.LocalDate;

public class EmployeeDTO {

    private Long id;
    private Long userId;
    private String employeeId;
    private String fullName;
    private String email;
    private UserRole role;
    private String department;
    private String designation;
    private String phone;
    private String address;
    private LocalDate joiningDate;
    private BigDecimal basicSalary;
    private BigDecimal allowances;
    private BigDecimal deductions;
    private BigDecimal netSalary;

    public EmployeeDTO() {
    }

    public EmployeeDTO(Employee emp) {
        this.id = emp.getId();
        if (emp.getUser() != null) {
            this.userId = emp.getUser().getId();
            this.employeeId = emp.getUser().getEmployeeId();
            this.fullName = emp.getUser().getFullName();
            this.email = emp.getUser().getEmail();
            this.role = emp.getUser().getRole();
        }
        this.department = emp.getDepartment();
        this.designation = emp.getDesignation();
        this.phone = emp.getPhone();
        this.address = emp.getAddress();
        this.joiningDate = emp.getJoiningDate();
        this.basicSalary = emp.getBasicSalary();
        this.allowances = emp.getAllowances();
        this.deductions = emp.getDeductions();
        this.netSalary = emp.getNetSalary();
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Long getUserId() {
        return userId;
    }

    public void setUserId(Long userId) {
        this.userId = userId;
    }

    public String getEmployeeId() {
        return employeeId;
    }

    public void setEmployeeId(String employeeId) {
        this.employeeId = employeeId;
    }

    public String getFullName() {
        return fullName;
    }

    public void setFullName(String fullName) {
        this.fullName = fullName;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public UserRole getRole() {
        return role;
    }

    public void setRole(UserRole role) {
        this.role = role;
    }

    public String getDepartment() {
        return department;
    }

    public void setDepartment(String department) {
        this.department = department;
    }

    public String getDesignation() {
        return designation;
    }

    public void setDesignation(String designation) {
        this.designation = designation;
    }

    public String getPhone() {
        return phone;
    }

    public void setPhone(String phone) {
        this.phone = phone;
    }

    public String getAddress() {
        return address;
    }

    public void setAddress(String address) {
        this.address = address;
    }

    public LocalDate getJoiningDate() {
        return joiningDate;
    }

    public void setJoiningDate(LocalDate joiningDate) {
        this.joiningDate = joiningDate;
    }

    public BigDecimal getBasicSalary() {
        return basicSalary;
    }

    public void setBasicSalary(BigDecimal basicSalary) {
        this.basicSalary = basicSalary;
    }

    public BigDecimal getAllowances() {
        return allowances;
    }

    public void setAllowances(BigDecimal allowances) {
        this.allowances = allowances;
    }

    public BigDecimal getDeductions() {
        return deductions;
    }

    public void setDeductions(BigDecimal deductions) {
        this.deductions = deductions;
    }

    public BigDecimal getNetSalary() {
        return netSalary;
    }

    public void setNetSalary(BigDecimal netSalary) {
        this.netSalary = netSalary;
    }
}
