package com.ams.infrastructure.persistence.user;

import com.ams.domain.user.domain.User;
import com.ams.domain.user.port.UserCommandPort;
import com.ams.domain.user.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;

/**
 * User 변경 어댑터
 * 
 * Why: Port 인터페이스를 구현하여 UseCase와 JPA Repository 간의 의존성을 역전시킴.
 */
@Component
@RequiredArgsConstructor
public class UserCommandAdapter implements UserCommandPort {

    private final UserRepository userRepository;

    @Override
    public User save(User user) {
        return userRepository.save(user);
    }

    @Override
    public void delete(User user) {
        userRepository.delete(user);
    }
}
