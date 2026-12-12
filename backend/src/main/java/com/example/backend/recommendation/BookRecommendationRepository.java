
package com.example.backend.recommendation;

import com.example.backend.user.UserDb;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface BookRecommendationRepository
        extends JpaRepository<BookRecommendation, Integer> {

    List<BookRecommendation> findAllByRecipient(UserDb recipient);
}
