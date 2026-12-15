package com.example.backend.book;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;



public interface BookRepository extends JpaRepository <Book,Integer>{

  Optional<Book> findByOpenLibraryKey(String openLibraryKey);


}


