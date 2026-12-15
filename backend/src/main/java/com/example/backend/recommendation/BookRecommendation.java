
package com.example.backend.recommendation;

import com.example.backend.book.Book;
import com.example.backend.user.UserDb;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "book_recommendation")
@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class BookRecommendation {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    @ManyToOne
    @JoinColumn(name = "book_id", nullable = false)
    private Book book;

    @ManyToOne
    @JoinColumn(name = "recipient_id", nullable = false)
    private UserDb recipient;

    private String recommenderName;

    private String message;
}
