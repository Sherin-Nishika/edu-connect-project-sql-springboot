package com.example.education.educonnect.controller.v1;

import com.example.education.educonnect.model.AssignmentEntity;
import com.example.education.educonnect.service.AssignmentService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/assignments")
@CrossOrigin(origins = "*") // Allow frontend to access
public class AssignmentController {

    private final AssignmentService assignmentService;

    @Autowired
    public AssignmentController(AssignmentService assignmentService) {
        this.assignmentService = assignmentService;
    }

    @GetMapping
    public List<AssignmentEntity> getAllAssignments() {
        return assignmentService.getAllAssignments();
    }
}
