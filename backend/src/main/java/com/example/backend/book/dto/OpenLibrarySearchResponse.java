package com.example.backend.book.dto;

import java.util.List;

import lombok.Data;

@Data
public class OpenLibrarySearchResponse {
    //The list holds the books returned by Open Library for the user's search.
    private List<OpenLibraryBook> docs;


}
