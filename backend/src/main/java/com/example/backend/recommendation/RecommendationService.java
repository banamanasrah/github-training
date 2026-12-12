
package com.example.backend.recommendation;

import com.example.backend.book.Book;
import com.example.backend.book.BookService;
import com.example.backend.book.dto.BookDTO;
import com.example.backend.recommendation.dto.BookRecommendationDTO;
import com.example.backend.user.UserDb;
import com.example.backend.user.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class RecommendationService {

    private final BookRecommendationRepository recommendationRepository;
    private final BookService bookService;
    private final UserRepository userRepository;

    public BookRecommendationDTO recommendBook(
            Integer recipientId,
            String recommenderName,
            String message,
            BookDTO bookDTO) {

        UserDb recipient = userRepository.findById(recipientId)
                .orElseThrow(() -> new RuntimeException("Recipient not found"));

        Book book = bookService.findOrCreateBook(bookDTO);

        BookRecommendation recommendation = BookRecommendation.builder()
                .book(book)
                .recipient(recipient)
                .recommenderName(recommenderName)
                .message(message)
                .build();

        BookRecommendation saved = recommendationRepository.save(recommendation);

        return convertToDTO(saved);
    }

    public List<BookRecommendationDTO> getReceivedRecommendations(UserDb recipient) {
        return recommendationRepository.findAllByRecipient(recipient)
                .stream()
                .map(this::convertToDTO)
                .toList();
    }

    private BookRecommendationDTO convertToDTO(BookRecommendation recommendation) {

        BookDTO bookDTO = new BookDTO();

        bookDTO.setOpenLibraryKey(recommendation.getBook().getOpenLibraryKey());
        bookDTO.setTitle(recommendation.getBook().getTitle());
        bookDTO.setAuthor(recommendation.getBook().getAuthor());
        bookDTO.setCoverUrl(recommendation.getBook().getCoverUrl());
        bookDTO.setSubjects(recommendation.getBook().getSubjects());
        bookDTO.setPagesCount(recommendation.getBook().getPagesCount());
        bookDTO.setRating(recommendation.getBook().getRating());
        bookDTO.setRatingCount(recommendation.getBook().getRatingCount());
        bookDTO.setReadUrl(recommendation.getBook().getReadUrl());

        BookRecommendationDTO dto = new BookRecommendationDTO();

        dto.setId(recommendation.getId());
        dto.setBook(bookDTO);
        dto.setRecommenderName(recommendation.getRecommenderName());
        dto.setMessage(recommendation.getMessage());

        return dto;
    }
}
