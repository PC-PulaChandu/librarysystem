package com.centrallibrary.library.Repositories;
import org.springframework.data.jpa.repository.JpaRepository;
import com.centrallibrary.library.models.Book;
public interface BookRepository extends JpaRepository<Book, Integer>{

}
