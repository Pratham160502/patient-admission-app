package com.hospital.patient_api.dto;

import jakarta.validation.constraints.*;
import java.time.LocalDate;

public record PatientRequest(
        @NotBlank(message = "Name is required")
        @Pattern(regexp = "^[A-Za-z]+( [A-Za-z]+)*$", message = "Name must contain letters only")
        String name,

        @NotNull(message = "Age is required")
        @Min(value = 0, message = "Age must be between 0 and 120")
        @Max(value = 120, message = "Age must be between 0 and 120")
        Integer age,

        @NotBlank(message = "Gender is required") String gender,
        @NotBlank(message = "Ward is required") String ward,
        @NotBlank(message = "Department is required") String department,
        @NotBlank(message = "Doctor is required") String doctor,

        @NotNull(message = "Admission date is required") LocalDate admissionDate
) {}
