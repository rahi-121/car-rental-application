package com.cdac.dto;

import lombok.Data;

@Data
public class BookingDTO {
    private Long bookingId;
    private Long customerId;
    private Long carVariantId;
    private Double totalPrice;
    private String status;
}