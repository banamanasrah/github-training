
package com.example.backend.recommendation;

import com.example.backend.recommendation.dto.BookRecommendationDTO;
import com.example.backend.recommendation.dto.RecommendBookRequest;
import com.example.backend.user.UserDb;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/recommendations")
@RequiredArgsConstructor
public class RecommendationController {

    private final RecommendationService recommendationService;


    @PostMapping
    public BookRecommendationDTO recommendBook(
            @RequestBody RecommendBookRequest request) {

        return recommendationService.recommendBook(
                request.getRecipientId(),
                request.getRecommenderName(),
                request.getMessage(),
                request.getBook()
        );
    }


    @GetMapping
    public List<BookRecommendationDTO> getReceivedRecommendations(
            @AuthenticationPrincipal UserDb user) {

        return recommendationService.getReceivedRecommendations(user);
    }
}
