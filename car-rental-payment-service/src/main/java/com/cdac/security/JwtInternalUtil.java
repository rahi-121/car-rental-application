package com.cdac.security;

import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.SignatureAlgorithm;
import io.jsonwebtoken.security.Keys;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;

import java.nio.charset.StandardCharsets;
import java.security.Key;
import java.util.Date;

@Component
public class JwtInternalUtil {

    private final Key key;

    public JwtInternalUtil(@Value("${jwt.secret}") String secret) {
        this.key = Keys.hmacShaKeyFor(secret.getBytes(StandardCharsets.UTF_8));
    }

    public String generateInternalToken() {
        return Jwts.builder()
                .setSubject("payment-service")
                .claim("role", "ADMIN") // Use ADMIN role for internal calls
                .setIssuedAt(new Date())
                .setExpiration(new Date(System.currentTimeMillis() + 60000)) // 1 minute expiration
                .signWith(key, SignatureAlgorithm.HS256)
                .compact();
    }
}
