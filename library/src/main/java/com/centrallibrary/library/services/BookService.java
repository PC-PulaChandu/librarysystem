package com.centrallibrary.library.services;

import java.util.List;

import org.springframework.stereotype.Service;

import com.centrallibrary.library.Repositories.BookRepository;
import com.centrallibrary.library.models.Book;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class BookService {
	private final BookRepository br;

	public List<Book> getAllBooks() {
		return br.findAll();
	}

	public Book getBookById(Integer id) {
		return br.findById(id).orElseThrow(() -> new RuntimeException("Book not found"));
	}

	public Book createBook(Book b) {
		if (b.getStatus() == null || b.getStatus().isBlank()) {
			b.setStatus("Available");
		}
		return br.save(b);
	}

	public Book updateBook(Integer id, Book updated) {
		Book existing = getBookById(id);
		existing.setTitle(updated.getTitle());
		existing.setAuthor(updated.getAuthor());
		existing.setPublisher(updated.getPublisher());
		existing.setYear(updated.getYear());
		existing.setStatus(updated.getStatus());
		return br.save(existing);
	}

	public void deleteBook(Integer id) {
		br.deleteById(id);
	}
}
