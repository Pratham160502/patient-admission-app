package com.hospital.patient_api.controller;

import com.hospital.patient_api.config.ReferenceData;
import com.hospital.patient_api.dto.PatientRequest;
import com.hospital.patient_api.model.Patient;
import com.hospital.patient_api.service.PatientService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api")
public class PatientController {

    private final PatientService service;

    public PatientController(PatientService service) {
        this.service = service;
    }

    @GetMapping("/meta")
    public Map<String, List<String>> meta() {
        return Map.of(
                "genders", ReferenceData.GENDERS,
                "wards", ReferenceData.WARDS,
                "departments", ReferenceData.DEPARTMENTS,
                "doctors", ReferenceData.DOCTORS);
    }

    @PostMapping("/patients")
    @ResponseStatus(HttpStatus.CREATED)
    public Patient create(@Valid @RequestBody PatientRequest request) {
        return service.create(request);
    }

    @GetMapping("/patients")
    public List<Patient> list(@RequestParam(required = false) String ward,
                              @RequestParam(required = false) String department,
                              @RequestParam(required = false) String doctor,
                              @RequestParam(required = false) String search) {
        return service.list(ward, department, doctor, search);
    }

    @PutMapping("/patients/{id}")
    public Patient update(@PathVariable String id, @Valid @RequestBody PatientRequest request) {
        return service.update(id, request);
    }

    @DeleteMapping("/patients/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable String id) {
        service.delete(id);
    }

    @PatchMapping("/patients/{id}/discharge")
    public Patient discharge(@PathVariable String id) {
        return service.discharge(id);
    }
}
