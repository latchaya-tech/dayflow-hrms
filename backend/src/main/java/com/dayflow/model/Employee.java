package com.dayflow.model;

import jakarta.persistence.*;
import java.math.BigDecimal;
import java.time.LocalDate;

@Entity
@Table(name = "employees")
public class Employee {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @OneToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "user_id", referencedColumnName = "id", nullable = false)
    private User user;

    private String department;
    private String designation;
    private String phone;
    private String address;

    @Column(name = "joining_date")
    private LocalDate joiningDate;

    @Column(name = "basic_salary")
    private BigDecimal basicSalary;

    private BigDecimal allowances;
    private BigDecimal deductions;

    @Column(name = "net_salary")
    private BigDecimal netSalary;

    public Employee() {
    }

    public Employee(User user, String department, String designation, String phone, String address, LocalDate joiningDate, BigDecimal basicSalary, BigDecimal allowances, BigDecimal deductions) {
        this.user = user;
        this.department = department;
        this.designation = designation;
        this.phone = phone;
        this.address = address;
        this.joiningDate = joiningDate;
        this.basicSalary = basicSalary;
        this.allowances = allowances;
        this.deductions = deductions;
        calculateNetSalary();
    }

    public void calculateNetSalary() {
        BigDecimal basic = basicSalary != null ? basicSalary : BigDecimal.ZERO;
        BigDecimal allow = allowances != null ? allowances : BigDecimal.ZERO;
        BigDecimal ded = deductions != null ? deductions : BigDecimal.ZERO;
        this.netSalary = basic.add(allow).subtract(ded);
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public User getUser() {
        return user;
    }

    public void setUser(User user) {
        this.user = user;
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
        calculateNetSalary();
    }

    public BigDecimal getAllowances() {
        return allowances;
    }

    public void setAllowances(BigDecimal allowances) {
        this.allowances = allowances;
        calculateNetSalary();
    }

    public BigDecimal getDeductions() {
        return deductions;
    }

    public void setDeductions(BigDecimal deductions) {
        this.deductions = deductions;
        calculateNetSalary();
    }

    public BigDecimal getNetSalary() {
        return netSalary;
    }

    public void setNetSalary(BigDecimal netSalary) {
        this.netSalary = netSalary;
    }
}
