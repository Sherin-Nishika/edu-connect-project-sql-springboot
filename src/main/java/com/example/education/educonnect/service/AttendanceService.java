package com.example.education.educonnect.service;

import com.example.education.educonnect.AttendanceDto;
import com.example.education.educonnect.model.AttendanceEntity;
import com.example.education.educonnect.repository.AttendanceRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class AttendanceService {

    @Autowired
    private AttendanceRepository attendanceRepository;

    public List<AttendanceDto> getAttendanceByEmail(String email) {
        List<AttendanceEntity> records = attendanceRepository.findByUserEmail(email);
        return records.stream()
                .map(record -> new AttendanceDto(record.getCourseName(), record.getAttendancePercentage()))
                .collect(Collectors.toList());
    }
}
