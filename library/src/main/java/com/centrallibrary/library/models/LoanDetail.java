package com.centrallibrary.library.models;

import java.time.LocalDate;

import com.fasterxml.jackson.annotation.JsonIgnore;

import jakarta.persistence.EmbeddedId;
import jakarta.persistence.Entity;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.MapsId;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class LoanDetail {
	@EmbeddedId
    private LoanDetailId id;
//	private Integer Loan_ID;// (FK)
	
	@ManyToOne
    @MapsId("loanId")
    @JoinColumn(name = "Loan_ID")
	@JsonIgnore  
    private Loan loan;

    @ManyToOne
    @MapsId("bookId")
    @JoinColumn(name = "Book_ID")
    private Book book;

//	private Integer Book_ID; //(FK)
//	private Loan loan;
//	private  List<Book> books;
	private LocalDate dueDate;

	private LocalDate actualReturnDate;

}
