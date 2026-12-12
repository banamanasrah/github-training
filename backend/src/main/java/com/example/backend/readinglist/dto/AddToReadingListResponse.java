package com.example.backend.readinglist.dto;

import lombok.Data;

@Data
public class AddToReadingListResponse {

    private ReadingListItemDTO item;
    private boolean alreadyExists;
}
