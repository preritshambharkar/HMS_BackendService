package com.hms.UserMS.security;

import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.io.Decoders;
import io.jsonwebtoken.security.Keys;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.stereotype.Service;

import javax.crypto.SecretKey;
import java.util.Date;
import java.util.HashMap;
import java.util.Map;

@Service
public class JwtService {

    @Value("${encoded.base64.secret}")
    private String secret;

    public String generateAccessToken(UserDetails userDetails) {
        Map<String, Object>  claims = new HashMap<>();
        CustomUserDetails customUserDetails = (CustomUserDetails) userDetails;
        claims.put("id", customUserDetails.getId());
        claims.put("roles", customUserDetails.getRoles());
        claims.put("email", customUserDetails.getEmail());
        claims.put("username", customUserDetails.getUsername());
        claims.put("profileId", customUserDetails.getProfileId());
        return createToken(claims, customUserDetails.getUsername());
    }

    private String createToken(Map<String, Object> claims, String email) {
        Date now = new Date();
        Date expireAt = new Date(now.getTime() + 900000);
        return Jwts.builder()
                .claims(claims)
                .subject(email)
                .issuedAt(now)
                .expiration(expireAt)
                .signWith(getSignedKey(), Jwts.SIG.HS512)
                .compact();

    }

    private SecretKey getSignedKey() {
        System.out.print("asdfasdfasdfasdfasdf asdfasd fasd asd fasd fasd" + secret);
        byte[] decodedSecret = Decoders.BASE64.decode(secret);
        return Keys.hmacShaKeyFor(decodedSecret);
    }
}
