package com.example.education.educonnect.repository;
import org.springframework.stereotype.Repository;

import com.example.education.educonnect.model.GradeEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
@Repository
public interface GradeRepository extends JpaRepository<GradeEntity, Long> {
    List<GradeEntity> findByEmail(String email);
}


