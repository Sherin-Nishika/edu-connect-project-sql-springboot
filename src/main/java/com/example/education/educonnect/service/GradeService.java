package com.example.education.educonnect.service;

import com.example.education.educonnect.model.GradeEntity;
import com.example.education.educonnect.repository.GradeRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class GradeService {

    @Autowired
    private GradeRepository gradeRepository;

    public List<GradeEntity> getGradesByEmail(String email) {
        return gradeRepository.findByEmail(email);
    }
}

