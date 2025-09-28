package com.example.education.educonnect.model;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.http.HttpStatus;

import java.util.List;
import java.util.Map;

@Data
//@AllArgsConstructor
@NoArgsConstructor
public class AuthenticationResponse {

    private  List list;
    private HttpStatus status;
    private String message;


    @JsonProperty("access_token")
    private String accessToken;

    public AuthenticationResponse(HttpStatus status, String message, String accessToken,List list) {
        this.status = status;
        this.message = message;
        this.accessToken = accessToken;
        this.list = list;
    }


    // Helper methods to create response instances
    public static AuthenticationResponse success(HttpStatus status, String message, String accessToken,List list) {
        return new AuthenticationResponse(status, message, accessToken,list);
    }

    public static AuthenticationResponse error(HttpStatus status, String message, Map<String, String> errors) {
        // You can include the errors map or additional fields in the response as needed
        return new AuthenticationResponse(status, message, null,null);
    }
}
