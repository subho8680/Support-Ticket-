package com.example.auth.controllers;

import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.CrossOrigin;

import com.example.auth.DTOs.ApiResponse;
import com.example.auth.DTOs.CreateAgentRequest;
import com.example.auth.DTOs.LoginRequest;
import com.example.auth.DTOs.LoginResponse;
import com.example.auth.DTOs.RegisterRequest;
import com.example.auth.DTOs.RegisterResponse;
import com.example.auth.entities.User;
import com.example.auth.services.AuthService;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestParam;

@RestController
@RequestMapping("/api/auth")
public class AuthController {
    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    @PostMapping("/register")
    public ResponseEntity<ApiResponse<RegisterResponse>> registerUser(@RequestBody RegisterRequest request) {
        RegisterResponse response = authService.registerUser(request);
        return ResponseEntity.ok(new ApiResponse<>(true, "User registered successfully", response));
    }

    @PostMapping("/login")
    public ResponseEntity<ApiResponse<LoginResponse>> loginUser(@RequestBody LoginRequest request) {
        LoginResponse response = authService.loginUser(request);
        return ResponseEntity.ok(new ApiResponse<>(true, "User logged in successfully", response));
    }

    @GetMapping("/getAll")
    public ResponseEntity<ApiResponse<List<User>>> getAllUsers() {
        List<User> users = authService.getAllUsers();
        return ResponseEntity.ok(new ApiResponse<>(true, "Users retrieved successfully", users));
    }

    @PostMapping("/admin/registerAgent")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<RegisterResponse>> registerAgent(@RequestBody CreateAgentRequest request) {
        RegisterResponse response = authService.registerAgent(request);
        return ResponseEntity.ok(new ApiResponse<>(true, "Agent registered successfully", response));
    }
}
