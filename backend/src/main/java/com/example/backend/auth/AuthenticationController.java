package com.example.backend.auth;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/v1/auth")
@RequiredArgsConstructor
public class AuthenticationController {

    private final AuthenticationService services;

    @PostMapping("/register")
    public ResponseEntity<AuthenticationResponse> register(
            @Valid @RequestBody RegisterRequest request1) {
        return ResponseEntity.ok(services.register(request1));
    }

    @PostMapping("/login")
    public ResponseEntity<AuthenticationResponse> Login(
            @Valid @RequestBody LoginRequest request2) {
        return ResponseEntity.ok(services.authenticate(request2));
    }

    @PostMapping("/forgot-password")
    public ResponseEntity<String> forgotPassword(
            @Valid @RequestBody ForgetPassword request) {

        services.forgetPasswordService(request);
        return ResponseEntity.ok("If the email exists, a password reset link will be sent.");
    }

    @PostMapping("/reset-password")
    public ResponseEntity<String> resetPassword(
            @Valid @RequestBody ResetPassword request) {

        services.resetPasswordService(request);
        return ResponseEntity.ok("Password reset successfully.");
    }

}
