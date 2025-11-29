package com.centrallibrary.library.dto;

import lombok.Data;

@Data
public class CreateReservationRequest {
    private Integer memberId;
    private Integer bookId;
}
