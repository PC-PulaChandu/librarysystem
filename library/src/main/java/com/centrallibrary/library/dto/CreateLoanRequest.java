package com.centrallibrary.library.dto;

import lombok.Data;
import java.time.LocalDate;
import java.util.List;

@Data
public class CreateLoanRequest {
	private Integer memberId;
	private Integer staffId;
	private List<Integer> bookIds;
	private LocalDate returnDate;
}
