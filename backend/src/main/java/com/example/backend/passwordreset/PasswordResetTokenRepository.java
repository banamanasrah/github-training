package com.example.backend.passwordreset;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.backend.user.UserDb;

public interface PasswordResetTokenRepository extends JpaRepository<PasswordResetToken, Long> {

    Optional<PasswordResetToken> findByToken(String token);

    Optional<PasswordResetToken> findByUserId(Integer userId);

    Optional<PasswordResetToken> findByUser(UserDb user);

    //Optional<PasswordResetToken> setUsed(boolean b);

}
