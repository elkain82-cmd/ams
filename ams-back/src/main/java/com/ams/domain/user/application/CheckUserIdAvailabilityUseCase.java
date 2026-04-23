package com.ams.domain.user.application;

import com.ams.domain.user.port.UserQueryPort;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

@Component
@RequiredArgsConstructor
public class CheckUserIdAvailabilityUseCase {

    private final UserQueryPort userQueryPort;

    @Transactional(readOnly = true)
    public boolean execute(String userId) {
        return !userQueryPort.existsByUserId(userId);
    }
}
