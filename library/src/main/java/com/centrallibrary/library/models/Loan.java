package com.centrallibrary.library.models;

import java.time.LocalDate;
import java.util.List;
import jakarta.persistence.*;
import lombok.*;
import com.fasterxml.jackson.annotation.JsonIgnore;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Loan {

    @Id
    @GeneratedValue
    private Integer loanId;

    private LocalDate loanDate;
    private Boolean returned = false;
    private LocalDate returnDate;

    @ManyToOne
    @JoinColumn(name = "members")
    private Member member;    

    @ManyToOne
    @JoinColumn(name = "staffs")
    private Staff staff;      

    @OneToOne(mappedBy = "loan")
    @JsonIgnore              
    private Fine fine;

    @OneToMany(mappedBy = "loan", cascade = CascadeType.ALL)
    @JsonIgnore              
    private List<LoanDetail> loanDetails;
}
