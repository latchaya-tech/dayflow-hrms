package com.dayflow.dto;

import jakarta.validation.constraints.NotNull;
import java.math.BigDecimal;

public class UpdateSalaryRequest {

    @NotNull(message = "Basic salary is required")
    private BigDecimal basicSalary;

    @NotNull(message = "Allowances is required")
    private BigDecimal allowances;

    @NotNull(message = "Deductions is required")
    private BigDecimal deductions;

    public UpdateSalaryRequest() {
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
}
