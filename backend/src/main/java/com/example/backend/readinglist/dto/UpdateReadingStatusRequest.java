package com.example.backend.readinglist.dto;

import com.example.backend.readinglist.ReadingStatus;

import lombok.Data;



@Data
public class UpdateReadingStatusRequest {

    private ReadingStatus status;

}
