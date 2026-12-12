
package com.example.backend.book;

import java.util.ArrayList;
import java.util.List;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;



@Entity
@Data
@Table(name = "book")
@NoArgsConstructor
public class Book {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    @Column(nullable = false, unique = true, name = "open_library_key")
    private String openLibraryKey;

    private String author;

    @Column(nullable = false)
    private String title;

    @Column(length = 2048)
    private String coverUrl;

    @Column(length = 2048)
    private String readUrl;

    private Double rating;

    private Integer ratingCount;

    private Integer pagesCount;

    @ElementCollection
    @CollectionTable(
        name = "book_subjects",
        joinColumns = @JoinColumn(
            name = "book_id",
            referencedColumnName = "id"
        )
    )
    @Column(name = "subject")
    private List<String> subjects = new ArrayList<>();

    public Book orElseGet(Object object) {

        throw new UnsupportedOperationException("Unimplemented method 'orElseGet'");
    }
}
