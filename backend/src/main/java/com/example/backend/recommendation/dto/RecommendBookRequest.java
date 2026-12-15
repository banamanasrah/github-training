
package com.example.backend.recommendation.dto;

import com.example.backend.book.dto.BookDTO;
import lombok.Data;

@Data
public class RecommendBookRequest {

    private Integer recipientId;
    private String recommenderName;
    private String message;
    private BookDTO book;
}
