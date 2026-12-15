package com.hospital.patient_api.repository;

import com.hospital.patient_api.model.Patient;
import org.springframework.data.mongodb.repository.MongoRepository;

public interface PatientRepository extends MongoRepository<Patient, String> {}
