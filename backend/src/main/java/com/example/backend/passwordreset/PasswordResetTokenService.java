package com.example.backend.passwordreset;

import java.security.SecureRandom;
import java.util.Base64;
import org.springframework.stereotype.Service;
import java.time.LocalDateTime;
import com.example.backend.user.UserDb;
import java.time.LocalDateTime;
import com.example.backend.user.UserDb;
import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class PasswordResetTokenService {

    private final PasswordResetTokenRepository passwordResetTokenRepository;

    private String generateResetToken() {
        SecureRandom secureRandom = new SecureRandom();

        byte[] randomBytes = new byte[32];
        secureRandom.nextBytes(randomBytes);

        return Base64.getUrlEncoder().withoutPadding().encodeToString(randomBytes);

    }


    public String createResetToken(UserDb user){

        String token= generateResetToken();

        PasswordResetToken resetToken = passwordResetTokenRepository.findByUser(user)
        .orElseGet(PasswordResetToken::new);

        resetToken.setUser(user);
        resetToken.setToken(token);
        resetToken.setExpiresAt(LocalDateTime.now().plusMinutes(15));
        resetToken.setUsed(false);


        passwordResetTokenRepository.save(resetToken);

        return token;
    }

}
