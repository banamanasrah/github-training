package com.example.backend.book;

import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;

import com.example.backend.book.dto.BookDTO;
import com.example.backend.book.dto.OpenLibraryBook;
import com.example.backend.book.dto.OpenLibrarySearchResponse;

@Service
public class BookService {

    private final RestClient restClient;
    private final BookRepository bookRepository;



    public BookService(BookRepository bookRepository) {
        this.restClient = RestClient.create();
        this.bookRepository=bookRepository;
    }

    public List<BookDTO> searchBooks(String query) {
        OpenLibrarySearchResponse response = searchOpenLibrary(query);

        if (response == null || response.getDocs() == null) {
            return List.of();// it's for returning an empty list
        }

        return response.getDocs().stream()
                .map(book -> this.convertToBookDTO(book))
                .toList();
    }

    private OpenLibrarySearchResponse searchOpenLibrary(String query) {

        return restClient.get()
                .uri(uriBuilder -> uriBuilder
                        .scheme("https")
                        .host("openLibrary.org")
                        .path("/search.json")
                        .queryParam("q", query)
                       .queryParam("fields",
                        "key,title,auther_name,cover_i,subject,number_of_pages_median,ratings_average,ratings_count")
                        .build())
                .retrieve()
                .body(OpenLibrarySearchResponse.class);

    }

    private BookDTO convertToBookDTO(OpenLibraryBook book) {

        BookDTO dto = new BookDTO();

        dto.setOpenLibraryKey(book.getOpenLibraryKey());
        dto.setTitle(book.getTitle());

        if (book.getAuthorName() != null) {
            dto.setAuthor(String.join(", ", book.getAuthorName()));
        }

        if (book.getCoverId() != null) {
            dto.setCoverUrl(
                    "https://covers.openlibrary.org/b/id/"
                            + book.getCoverId() + "-M.jpg");
        }

        dto.setSubjects(book.getSubjects());
        dto.setPagesCount(book.getPagesCount());

        dto.setRating(book.getRating());
dto.setRatingCount(book.getRatingCount());
        return dto;
    }



   public Book findOrCreateBook(BookDTO bookDTO) {

    return bookRepository.findByOpenLibraryKey(bookDTO.getOpenLibraryKey())
            .orElseGet(() -> {
                Book book = new Book();

                book.setOpenLibraryKey(bookDTO.getOpenLibraryKey());
                book.setTitle(bookDTO.getTitle());
                book.setAuthor(bookDTO.getAuthor());
                book.setCoverUrl(bookDTO.getCoverUrl());
                book.setSubjects(bookDTO.getSubjects());
                book.setPagesCount(bookDTO.getPagesCount());
                book.setReadUrl(bookDTO.getReadUrl());

                return bookRepository.save(book);
            });
}

}

