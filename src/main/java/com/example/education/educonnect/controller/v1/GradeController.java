package com.example.education.educonnect.controller.v1;



import com.example.education.educonnect.model.GradeEntity;
import com.example.education.educonnect.service.GradeService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/grades")
@CrossOrigin(origins = "*")
public class GradeController {

    @Autowired
    private GradeService gradeService;

    @GetMapping("/student/email/{email}")
    public List<GradeEntity> getGradesByEmail(@PathVariable String email) {
        return gradeService.getGradesByEmail(email);
    }
}
