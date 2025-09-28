package com.example.education.educonnect.controller.v1;

import com.example.education.educonnect.AttendanceDto;

import com.example.education.educonnect.service.AttendanceService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/student")
public class AttendanceController {

    @Autowired
    private AttendanceService attendanceService;

    @GetMapping("/attendance/{email}")
    public ResponseEntity<List<com.example.education.educonnect.AttendanceDto>> getAttendanceByEmail(@PathVariable String email) {
        return ResponseEntity.ok(attendanceService.getAttendanceByEmail(email));
    }

}
