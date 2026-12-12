
package com.example.backend.readinglist;

import java.util.List;
import java.util.Optional;

import org.springframework.stereotype.Service;

import com.example.backend.book.Book;
import com.example.backend.book.BookService;
import com.example.backend.book.dto.BookDTO;
import com.example.backend.readinglist.dto.AddToReadingListResponse;
import com.example.backend.readinglist.dto.ReadingListItemDTO;
import com.example.backend.user.UserDb;

@Service
public class ReadingListService {

    private final ReadingListRepository readingListRepository;
    private final BookService bookService;

    public ReadingListService(
            ReadingListRepository readingListRepository,
            BookService bookService) {
        this.readingListRepository = readingListRepository;
        this.bookService = bookService;
    }

    public AddToReadingListResponse addBookToReadingList(
            BookDTO bookDTO,
            ReadingStatus readingStatus,
            UserDb user) {

        Book book = bookService.findOrCreateBook(bookDTO);

        Optional<ReadingListItem> existingItem =
                readingListRepository.findByUserAndBook(user, book);

        ReadingListItem item;
        boolean alreadyExists;

        if (existingItem.isPresent()) {

            item = existingItem.get();
            alreadyExists = true;

        } else {

            item = new ReadingListItem();
            item.setBook(book);
            item.setUser(user);

            // Default status when none is provided
            if (readingStatus == null) {
                readingStatus = ReadingStatus.WANT_TO_READ;
            }

            item.setStatus(readingStatus);

            item = readingListRepository.save(item);
            alreadyExists = false;
        }

        ReadingListItemDTO itemDTO = convertToDTO(item);

        AddToReadingListResponse response =
                new AddToReadingListResponse();

        response.setItem(itemDTO);
        response.setAlreadyExists(alreadyExists);

        return response;
    }

    //We convert each ReadingListItem into a ReadingListItemDTO because we want to
    // control exactly what information the frontend receives, rather than exposing our JPA entities.
    private ReadingListItemDTO convertToDTO(ReadingListItem item) {

        Book book = item.getBook();

        BookDTO bookDTO = new BookDTO();
        bookDTO.setOpenLibraryKey(book.getOpenLibraryKey());
        bookDTO.setTitle(book.getTitle());
        bookDTO.setAuthor(book.getAuthor());
        bookDTO.setCoverUrl(book.getCoverUrl());
        bookDTO.setSubjects(book.getSubjects());
        bookDTO.setPagesCount(book.getPagesCount());
        bookDTO.setReadUrl(book.getReadUrl());
        bookDTO.setRating(book.getRating());
        bookDTO.setRatingCount(book.getRatingCount());

        ReadingListItemDTO itemDTO = new ReadingListItemDTO();
        itemDTO.setId(item.getId());
        itemDTO.setStatus(item.getStatus());
        itemDTO.setBook(bookDTO);

        return itemDTO;
    }

public List<ReadingListItemDTO> getReadingList(UserDb user) {
    return readingListRepository.findAllByUser(user)
            .stream()
            .map(item -> convertToDTO(item))
            .toList();
}


public boolean updateReadingListStatus(
        Integer itemId,
        UserDb user,
        ReadingStatus newStatus) {

    Optional<ReadingListItem> existingItem =
            readingListRepository.findByIdAndUser(itemId, user);

    if (existingItem.isEmpty()) {
        return false;
    }

    ReadingListItem item = existingItem.get();
    item.setStatus(newStatus);

    readingListRepository.save(item);

    return true;
}

public boolean removeBookFromReadingList(Integer itemId, UserDb user) {

    Optional<ReadingListItem> existingItem =
            readingListRepository.findByIdAndUser(itemId, user);

    if (existingItem.isEmpty()) {
        return false;
    }

    readingListRepository.delete(existingItem.get());

    return true;
}


}
