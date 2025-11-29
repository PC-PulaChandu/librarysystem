package com.centrallibrary.library.models;

import java.time.LocalDate;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.OneToOne;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Reservation {
	@Id
	@GeneratedValue
	private Integer reservationId;
//	private Integer Member_ID;// (FK)

//	private Integer Book_ID;// (FK)

	private LocalDate reservationDate;

	private String status;// (Active / Cancelled / Fulfilled)
	@ManyToOne
	@JoinColumn(name="members")
	private Member member;
	@ManyToOne
	@JoinColumn(name="Bookname")
	private Book book;
}
