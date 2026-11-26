package com.example.backend.auth;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Builder 
@Data 
@AllArgsConstructor 
@NoArgsConstructor 
public class RegisterRequest {
    
    @NotBlank
    private String firstname;

    @NotBlank
    private String lastname;

    @NotBlank
     @Email
    private String email;
    
    @Size(min=8,max=20)
    @NotBlank
    private String password;

}
