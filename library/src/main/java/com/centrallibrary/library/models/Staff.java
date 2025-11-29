package com.centrallibrary.library.models;

import java.util.List;
import jakarta.persistence.*;
import lombok.*;
import com.fasterxml.jackson.annotation.JsonIgnore;
import com.fasterxml.jackson.annotation.JsonProperty;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Staff {

    @Id
    @GeneratedValue
    private Integer staffId;

    private String name;

    @Column(unique = true)
    private String email;

    private String phone;
    private String position;

    @JsonProperty(access = JsonProperty.Access.WRITE_ONLY)
    private String password;

    @OneToMany(mappedBy = "staff")
    @JsonIgnore       
    private List<Loan> loans;
}
