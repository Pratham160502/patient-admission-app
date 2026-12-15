package com.hospital.patient_api.service;

import com.hospital.patient_api.config.ReferenceData;
import com.hospital.patient_api.dto.PatientRequest;
import com.hospital.patient_api.exception.ApiValidationException;
import com.hospital.patient_api.model.Patient;
import com.hospital.patient_api.model.Status;
import com.hospital.patient_api.repository.PatientRepository;
import org.springframework.data.domain.Sort;
import org.springframework.data.mongodb.core.MongoTemplate;
import org.springframework.data.mongodb.core.query.Criteria;
import org.springframework.data.mongodb.core.query.Query;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.time.LocalDate;
import java.time.ZoneId;
import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.regex.Pattern;

@Service
public class PatientService {

    private static final ZoneId IST = ZoneId.of("Asia/Kolkata");

    private final PatientRepository repository;
    private final MongoTemplate mongoTemplate;

    public PatientService(PatientRepository repository, MongoTemplate mongoTemplate) {
        this.repository = repository;
        this.mongoTemplate = mongoTemplate;
    }

    public Patient create(PatientRequest request) {
        validateRules(request);
        Patient patient = new Patient();
        apply(patient, request);
        patient.setStatus(Status.ADMITTED);
        return repository.save(patient);
    }

    public List<Patient> list(String ward, String department, String doctor, String search) {
        List<Criteria> filters = new ArrayList<>();
        if (hasText(ward)) filters.add(Criteria.where("ward").is(ward));
        if (hasText(department)) filters.add(Criteria.where("department").is(department));
        if (hasText(doctor)) filters.add(Criteria.where("doctor").is(doctor));
        if (hasText(search)) {
            filters.add(Criteria.where("name").regex(Pattern.quote(search.trim()), "i"));
        }

        Query query = new Query();
        if (!filters.isEmpty()) {
            query.addCriteria(new Criteria().andOperator(filters));
        }
        query.with(Sort.by(Sort.Direction.DESC, "admissionDate"));
        return mongoTemplate.find(query, Patient.class);
    }

    public Patient update(String id, PatientRequest request) {
        Patient patient = findOrThrow(id);
        validateRules(request);
        apply(patient, request);
        return repository.save(patient);
    }

    public void delete(String id) {
        Patient patient = findOrThrow(id);
        repository.delete(patient);
    }

    public Patient discharge(String id) {
        Patient patient = findOrThrow(id);
        if (patient.getStatus() == Status.DISCHARGED) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Patient is already discharged");
        }
        patient.setStatus(Status.DISCHARGED);
        return repository.save(patient);
    }

    private Patient findOrThrow(String id) {
        return repository.findById(id).orElseThrow(
                () -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Patient not found"));
    }

    private void apply(Patient p, PatientRequest r) {
        p.setName(r.name().trim());
        p.setAge(r.age());
        p.setGender(r.gender());
        p.setWard(r.ward());
        p.setDepartment(r.department());
        p.setDoctor(r.doctor());
        p.setAdmissionDate(r.admissionDate());
    }

    private void validateRules(PatientRequest r) {
        Map<String, String> errors = new LinkedHashMap<>();
        if (!ReferenceData.GENDERS.contains(r.gender()))
            errors.put("gender", "Gender must be one of: " + String.join(", ", ReferenceData.GENDERS));
        if (!ReferenceData.WARDS.contains(r.ward()))
            errors.put("ward", "Ward must be one of: " + String.join(", ", ReferenceData.WARDS));
        if (!ReferenceData.DEPARTMENTS.contains(r.department()))
            errors.put("department", "Department must be one of: " + String.join(", ", ReferenceData.DEPARTMENTS));
        if (!ReferenceData.DOCTORS.contains(r.doctor()))
            errors.put("doctor", "Doctor must be one of: " + String.join(", ", ReferenceData.DOCTORS));
        if (r.admissionDate() != null && r.admissionDate().isAfter(LocalDate.now(IST)))
            errors.put("admissionDate", "Admission date cannot be in the future");

        if (!errors.isEmpty()) throw new ApiValidationException(errors);
    }

    private boolean hasText(String s) {
        return s != null && !s.isBlank();
    }
}
