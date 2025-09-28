package com.example.education.educonnect.repository;
import com.example.education.educonnect.model.AttendanceEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface AttendanceRepository extends JpaRepository<AttendanceEntity, Long> {
    List<AttendanceEntity> findByUserEmail(String userEmail);
}