package ug.antondybko.api.controller;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import lombok.extern.log4j.Log4j2;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;
import ug.antondybko.api.dto.request.ChangePasswordRequest;
import ug.antondybko.api.dto.request.UpdateUserInfoRequest;
import ug.antondybko.api.dto.response.StandardizedResponse;
import ug.antondybko.api.dto.response.UserInfoResponse;
import ug.antondybko.api.entity.User;
import ug.antondybko.api.service.UserService;
import ug.antondybko.api.service.password.PasswordService;

/**
 * User profile Controller that handles the user details requests.
 */
@Log4j2
@RestController
@RequiredArgsConstructor
@Tag(name = "User profile Controller", description = "Operations related to user profile")
@RequestMapping("/api/user/profile")
public class UserProfileController {

    private final UserService userService;
    private final PasswordService passwordService;

    /**
     * Provides user's info.
     */
    @Operation(summary = "Get user info")
    @GetMapping("/info")
    public ResponseEntity<StandardizedResponse<UserInfoResponse>> getUserInfo(
            @AuthenticationPrincipal User authenticatedUser) {
        StandardizedResponse<UserInfoResponse> response;
        UserInfoResponse userInfo = userService.getUserInfo(authenticatedUser);
        response = StandardizedResponse.ok(
                userInfo,
                HttpStatus.OK.value(),
                "User info has been provided");
        return ResponseEntity.status(response.getStatus()).body(response);
    }

    /**
     * Update user personal info.
     */
    @Operation(summary = "Update user personal info")
    @PutMapping("/info")
    public ResponseEntity<StandardizedResponse<UserInfoResponse>> updateUserPersonalInfo(
            @AuthenticationPrincipal User authenticatedUser,
            @RequestBody @Valid UpdateUserInfoRequest request) {
        StandardizedResponse<UserInfoResponse> response;
        UserInfoResponse personalInfo = userService.updateUserInfo(authenticatedUser, request);
        response = StandardizedResponse.ok(
                personalInfo,
                HttpStatus.OK.value(),
                "User info has been updated");
        return ResponseEntity.status(response.getStatus()).body(response);
    }

    @Operation(summary = "Change password")
    @PutMapping("/password")
    public ResponseEntity<StandardizedResponse<String>> changePassword(
            @AuthenticationPrincipal User authenticatedUser,
            @RequestBody @Valid ChangePasswordRequest changePasswordRequest) {

        passwordService.changePassword(authenticatedUser, changePasswordRequest);
        StandardizedResponse<String> response = StandardizedResponse.ok(
                null,
                HttpStatus.OK.value(),
                "Your password is changed");

        return ResponseEntity.status(response.getStatus()).body(response);
    }
}