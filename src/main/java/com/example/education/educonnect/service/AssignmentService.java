package com.example.education.educonnect.service;

import com.example.education.educonnect.model.AssignmentEntity;
import com.example.education.educonnect.repository.AssignmentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class AssignmentService {

    private final AssignmentRepository assignmentRepository;

    @Autowired
    public AssignmentService(AssignmentRepository assignmentRepository) {
        this.assignmentRepository = assignmentRepository;
    }

    // Method to get all assignments
    public List<AssignmentEntity> getAllAssignments() {
        return assignmentRepository.findAll();
    }

    // Optional: Add more methods later like addAssignment, deleteAssignment, etc.
}
