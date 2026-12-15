
package com.example.backend.recommendation.dto;

import com.example.backend.book.dto.BookDTO;
import lombok.Data;

@Data
public class BookRecommendationDTO {

    private Integer id;
    private BookDTO book;
    private String recommenderName;
    private String message;
}
