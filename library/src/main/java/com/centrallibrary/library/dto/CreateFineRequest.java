package com.centrallibrary.library.dto;

import lombok.Data;

@Data
public class CreateFineRequest {
    private Integer loanId;
    private Double amount;
}
