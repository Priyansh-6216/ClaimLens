package com.claimlens.auth.controller;

import lombok.Data;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/v1/auth")
public class AuthController {

    @Data
    public static class LoginRequest {
        private String email;
        private String password;
    }

    @PostMapping("/login")
    public Map<String, Object> login(@RequestBody LoginRequest request) {
        // Simplified auth for portfolio demo. In real app, we validate against DB + generate JWT.
        return Map.of(
            "accessToken", "mock-jwt-token-12345",
            "user", Map.of(
                "id", 1,
                "name", "Admin User",
                "email", request.getEmail(),
                "role", "ADMIN"
            )
        );
    }
}
