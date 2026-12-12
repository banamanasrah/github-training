package com.example.backend.readinglist;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.backend.book.Book;
import com.example.backend.user.UserDb;

public interface  ReadingListRepository extends JpaRepository<ReadingListItem,Integer> {

    Optional<ReadingListItem> findByUserAndBook(UserDb user,Book book);
    Optional <ReadingListItem> findAllByUser(UserDb user);
    Optional<ReadingListItem> findByIdAndUser(Integer id, UserDb user);

}
