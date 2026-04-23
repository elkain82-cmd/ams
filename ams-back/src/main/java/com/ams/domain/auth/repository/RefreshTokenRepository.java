package com.ams.domain.auth.repository;

import com.ams.domain.auth.domain.RefreshToken;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.Optional;

/**
 * 리프레시 토큰 Repository
 */
@Repository
public interface RefreshTokenRepository extends JpaRepository<RefreshToken, Long> {
    
    Optional<RefreshToken> findByToken(String token);
    
    Optional<RefreshToken> findByUserId(String userId);
    
    void deleteByUserId(String userId);
    
    void deleteByExpiresAtBefore(LocalDateTime dateTime);
}

