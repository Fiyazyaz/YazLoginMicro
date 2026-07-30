package com.yaz.fe.controller;

import com.yaz.fe.dto.CreateAccountRequest;
import com.yaz.fe.dto.LoginRequest;
import com.yaz.fe.dto.UserResponse;
import com.yaz.fe.helper.RestHelper;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

/**
 * Receives requests from the React UI and forwards them to yaz-be over
 * REST via RestHelper. "yaz-be" is just a logical name looked up from
 * application.yml -> services -> yaz-be, so pointing at a different
 * host/port later needs no code change.
 */
@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private static final String YAZ_BE = "yaz-be";

    private final RestHelper restHelper;

    public AuthController(RestHelper restHelper) {
        this.restHelper = restHelper;
    }

    @PostMapping("/register")
    public ResponseEntity<UserResponse> register(@Valid @RequestBody CreateAccountRequest request) {
        return restHelper.post(YAZ_BE, "/api/users", request, UserResponse.class);
    }

    @PostMapping("/login")
    public ResponseEntity<UserResponse> login(@Valid @RequestBody LoginRequest request) {
        return restHelper.post(YAZ_BE, "/api/auth/login", request, UserResponse.class);
    }
}
