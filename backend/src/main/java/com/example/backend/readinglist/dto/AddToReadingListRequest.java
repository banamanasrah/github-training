package com.example.backend.readinglist.dto;

import com.example.backend.book.dto.BookDTO;
import com.example.backend.readinglist.ReadingStatus;

import lombok.Data;

//what the frontend sends to the backend.
@Data
public class AddToReadingListRequest {
     private BookDTO book;
    private ReadingStatus status;
}




