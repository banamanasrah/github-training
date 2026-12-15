
package com.example.backend.readinglist;

import java.io.ObjectInputFilter.Status;
import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.backend.readinglist.dto.AddToReadingListRequest;
import com.example.backend.readinglist.dto.AddToReadingListResponse;
import com.example.backend.readinglist.dto.ReadingListItemDTO;
import com.example.backend.readinglist.dto.UpdateReadingStatusRequest;
import com.example.backend.user.UserDb;


@RestController
@RequestMapping("/api/v1/reading-list")
public class ReadingListController {

    private final ReadingListService readingListService;


    public ReadingListController (ReadingListService readingListService) {
        this.readingListService = readingListService;
    }


    @PostMapping
    public AddToReadingListResponse addBookToReadingList(
            @RequestBody AddToReadingListRequest request,
            @AuthenticationPrincipal UserDb user) {

        return readingListService.addBookToReadingList(
                request.getBook(),
                request.getStatus(),
                user
        );
    }
/* 

    @GetMapping
    public List<ReadingListItemDTO> getReadingListItem(
        @AuthenticationPrincipal  UserDb user
    ){
        return readingListService.getReadingList(user);
    }
*/
@GetMapping
public ResponseEntity<List<ReadingListItemDTO>> getReadingListItem(
        @AuthenticationPrincipal UserDb user
) {
    return ResponseEntity.ok(readingListService.getReadingList(user));
}


    @PatchMapping("/{itemId}")
public ResponseEntity<Void> updateReadingListItemStatus(
        @PathVariable Integer itemId,
        @RequestBody UpdateReadingStatusRequest request,
        @AuthenticationPrincipal UserDb user) {

    boolean updated = readingListService.updateReadingListStatus(
            itemId,
            user,
            request.getStatus()
    );

    if (!updated) {
        return ResponseEntity.notFound().build();
    }

    return ResponseEntity.noContent().build();
}


    @DeleteMapping("/{itemId}")
    public ResponseEntity<Void> removeBookFromReadingList(
            @PathVariable Integer itemId,
            @AuthenticationPrincipal UserDb user) {

        boolean deleted =
                readingListService.removeBookFromReadingList(itemId, user);

        if (!deleted) {
            return ResponseEntity.notFound().build();
        }

        return ResponseEntity.noContent().build();
    }

}