package com.example.backend.readinglist.dto;

import com.example.backend.book.dto.BookDTO;
import com.example.backend.readinglist.ReadingStatus;
import lombok.Data;

//the responsesDTO  //what the backend returns to the frontend.
@Data
public class ReadingListItemDTO {

    //id: The reading-list item's ID, not the book's ID.
    private Integer id;
    private ReadingStatus status;
    private BookDTO book;

}
