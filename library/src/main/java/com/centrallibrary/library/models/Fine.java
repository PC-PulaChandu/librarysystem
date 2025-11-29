package com.centrallibrary.library.models;

import java.time.LocalDate;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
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
public class Fine {

    @Id
    @GeneratedValue
    private Integer fineId;

    @OneToOne
    @JoinColumn(name = "loan_id")
    @JsonIgnoreProperties({"fine","loanDetails"})            // ❗ prevents Fine -> Loan -> Fine -> Loan ...
    private Loan loan;

    private Double amount;
    private Boolean paid = false;
    private LocalDate paidDate;
}
