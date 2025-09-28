package com.example.education.educonnect;

public class AttendanceDto {
    private String courseName;
    private int attendancePercentage;

    public AttendanceDto(String courseName, int attendancePercentage) {
        this.courseName = courseName;
        this.attendancePercentage = attendancePercentage;
    }

    public String getCourseName() {
        return courseName;
    }

    public int getAttendancePercentage() {
        return attendancePercentage;
    }
}
