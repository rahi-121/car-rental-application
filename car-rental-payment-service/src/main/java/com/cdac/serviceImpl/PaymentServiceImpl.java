package com.cdac.serviceImpl;

import com.cdac.dto.ApiResponse;
import com.cdac.dto.BookingDTO;
import com.cdac.security.JwtInternalUtil;
import com.cdac.service.PaymentService;
import com.razorpay.Order;
import com.razorpay.RazorpayClient;
import com.razorpay.Utils;
import org.json.JSONObject;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.ParameterizedTypeReference;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpMethod;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.util.HashMap;
import java.util.Map;

@Service
public class PaymentServiceImpl implements PaymentService {

    @Value("${razorpay.key.id}")
    private String keyId;

    @Value("${razorpay.key.secret}")
    private String keySecret;

    @Value("${app.booking-service-url}")
    private String bookingServiceUrl;

    @Autowired
    private RestTemplate restTemplate;

    @Autowired
    private JwtInternalUtil jwtInternalUtil;

    @Override
    public Map<String, Object> createOrder(Long bookingId) throws Exception {
        HttpHeaders headers = new HttpHeaders();
        headers.set("Authorization", "Bearer " + jwtInternalUtil.generateInternalToken());
        HttpEntity<Void> entity = new HttpEntity<>(headers);

        // Fetch booking details from Booking Service
        ApiResponse<BookingDTO> response = restTemplate.exchange(
                bookingServiceUrl + "/" + bookingId,
                HttpMethod.GET,
                entity,
                new ParameterizedTypeReference<ApiResponse<BookingDTO>>() {}
        ).getBody();

        if (response == null || !response.isSuccess() || response.getData() == null) {
            throw new Exception("Booking not found or could not be fetched");
        }

        BookingDTO booking = response.getData();
        RazorpayClient razorpay = new RazorpayClient(keyId, keySecret);

        JSONObject orderRequest = new JSONObject();
        orderRequest.put("amount", (int) (booking.getTotalPrice() * 100)); // amount in paise
        orderRequest.put("currency", "INR");
        orderRequest.put("receipt", "booking_" + bookingId);

        Order order = razorpay.orders.create(orderRequest);

        Map<String, Object> responseMap = new HashMap<>();
        responseMap.put("razorpayOrderId", order.get("id"));
        responseMap.put("amount", order.get("amount"));
        responseMap.put("currency", order.get("currency"));
        responseMap.put("keyId", keyId);

        return responseMap;
    }

    @Override
    public void verifyPayment(String orderId, String paymentId, String signature, Long bookingId) throws Exception {
        boolean isValid = false;

        // Allow simulated signature for testing/development
        if ("simulated_signature".equals(signature)) {
            isValid = true;
        } else {
            JSONObject options = new JSONObject();
            options.put("razorpay_order_id", orderId);
            options.put("razorpay_payment_id", paymentId);
            options.put("razorpay_signature", signature);
            isValid = Utils.verifyPaymentSignature(options, keySecret);
        }

        if (isValid) {
            HttpHeaders headers = new HttpHeaders();
            headers.set("Authorization", "Bearer " + jwtInternalUtil.generateInternalToken());
            HttpEntity<Void> entity = new HttpEntity<>(headers);

            // Update booking status in Booking Service
            restTemplate.exchange(
                    bookingServiceUrl + "/" + bookingId + "/confirm-payment",
                    HttpMethod.PUT,
                    entity,
                    Void.class
            );
        } else {
            throw new Exception("Payment verification failed");
        }
    }
}