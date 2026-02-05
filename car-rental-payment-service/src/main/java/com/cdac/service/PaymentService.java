package com.cdac.service;

import java.util.Map;

public interface PaymentService {
    Map<String, Object> createOrder(Long bookingId) throws Exception;
    void verifyPayment(String orderId, String paymentId, String signature, Long bookingId) throws Exception;
}