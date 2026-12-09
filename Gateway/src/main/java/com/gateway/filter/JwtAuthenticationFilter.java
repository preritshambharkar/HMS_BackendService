package com.gateway.filter;

import com.gateway.security.JwtService;
import io.jsonwebtoken.Claims;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.cloud.gateway.filter.GatewayFilter;
import org.springframework.cloud.gateway.filter.factory.AbstractGatewayFilterFactory;
import org.springframework.http.HttpHeaders;
import org.springframework.stereotype.Component;

@Component
public class JwtAuthenticationFilter extends AbstractGatewayFilterFactory<JwtAuthenticationFilter.Config> {

    public JwtAuthenticationFilter() {
        super(Config.class);
    }

    @Autowired
    public JwtService jwtService;

    @Override
    public GatewayFilter apply(Config config) {
        return (exchange, chain) -> {
            String path = exchange.getRequest().getPath().toString();
            if(path.contentEquals("/v1/user/login")
                    || path.contentEquals("/v1/user/createUser")) {
                return chain.filter(exchange.mutate().request(req -> req.header("X-Secret-Key", "SECRET")).build());
            }
            HttpHeaders headers = exchange.getRequest().getHeaders();
            if(!headers.containsHeader(HttpHeaders.AUTHORIZATION)) {
                throw new RuntimeException("Authorization Header are missing, please add Authorization Headers");
            }
            String authHeader =  headers.getFirst(HttpHeaders.AUTHORIZATION);
            if (authHeader == null || !authHeader.startsWith("Bearer ")) {
                throw new RuntimeException("Authorization Headers are Invalid");
            }
            String token = authHeader.substring(7);
            try {
                Claims claims = jwtService.extractClaims(token);
                exchange = exchange.mutate().request(req -> req.header("X-Secret-Key", "SECRET")).build();
            } catch (Exception e) {
                throw new RuntimeException("Token is Invalid");
            }
            return chain.filter(exchange);
        };
    }

    public static class Config {

    }
}
