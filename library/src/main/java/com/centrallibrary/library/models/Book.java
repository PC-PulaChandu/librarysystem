package com.centrallibrary.library.models;

import java.util.List;

import com.fasterxml.jackson.annotation.JsonIgnore;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.Id;
import jakarta.persistence.OneToMany;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Book {
	@Id
	@GeneratedValue
	private Integer bookId;
	private String title;
	private String author;
	private String publisher;
	@Column(name = "publicationyear")
	private int year;

	private String status;// (Available / Borrowed / Reserved)
//	private List<Loan_Detail> loan_details;
	@OneToMany(mappedBy = "book")
	@JsonIgnore
	private List<Reservation> reservations;
	@OneToMany(mappedBy = "book", cascade = CascadeType.ALL)
	@JsonIgnore
    private List<LoanDetail> loanDetails;
}
