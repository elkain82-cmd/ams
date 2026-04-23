package com.ams.domain.user.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor
public class UserIdAvailabilityResponse {
    private boolean available;
}
