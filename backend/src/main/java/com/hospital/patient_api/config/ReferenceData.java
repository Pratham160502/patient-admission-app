package com.hospital.patient_api.config;

import java.util.List;

public final class ReferenceData {
    private ReferenceData() {}

    public static final List<String> GENDERS = List.of("Male", "Female", "Other");
    public static final List<String> WARDS =
            List.of("General Ward", "ICU", "Emergency Ward", "Maternity Ward", "Pediatric Ward");
    public static final List<String> DEPARTMENTS =
            List.of("Cardiology", "Neurology", "Orthopedics", "Pediatrics", "General Medicine", "Gynecology");
    public static final List<String> DOCTORS =
            List.of("Dr. Anil Sharma", "Dr. Priya Reddy", "Dr. Rahul Verma", "Dr. Sneha Iyer", "Dr. Kiran Rao");
}