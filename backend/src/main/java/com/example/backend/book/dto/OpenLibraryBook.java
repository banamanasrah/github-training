package com.example.backend.book.dto;

import java.util.List;

import com.fasterxml.jackson.annotation.JsonProperty;

import lombok.Data;

//	Receives one book from Open Library.
@Data
public class OpenLibraryBook {

    @JsonProperty("key")
    private String openLibraryKey;

    private String title;

    @JsonProperty("author_name")
    private List<String> authorName;

    @JsonProperty("cover_i")
    private Integer coverId;

    @JsonProperty("subject")
    private List<String> subjects;

    @JsonProperty("number_of_pages_median")
    private Integer pagesCount;

    @JsonProperty("ratings_average")
    private Double rating;

    @JsonProperty("ratings_count")
    private Integer ratingCount;
}