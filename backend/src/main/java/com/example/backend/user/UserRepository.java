package com.example.backend.user;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface UserRepository extends JpaRepository<UserDb, Integer> {

    Optional<UserDb> findByEmail(String email);

   // Optional<UserDb> setPassword(String newPassword);

}

