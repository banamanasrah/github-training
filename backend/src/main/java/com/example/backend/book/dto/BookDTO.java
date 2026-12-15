package com.example.backend.book.dto;

import java.util.List;

import lombok.Data;
//Defines the book data our application wants to transfer through its API..to the frontend
@Data
public class BookDTO {
    private String openLibraryKey;
    private String title;
    private String author;
    private String coverUrl;
    private List<String> subjects;
    private Integer pagesCount;
    private String readUrl;
    private Double rating;
    private Integer ratingCount;
}