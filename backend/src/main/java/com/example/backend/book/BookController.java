
package com.example.backend.book;

import com.example.backend.book.dto.BookDTO;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/books")
public class BookController {

    private final BookService bookService;

    public BookController(BookService bookService) {
        this.bookService = bookService;
    }


    @GetMapping("/search")
    public List<BookDTO> searchBooks(@RequestParam("q") String query) {
        return bookService.searchBooks(query);
    }
}
