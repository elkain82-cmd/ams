package com.ams.global.security;

import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;

import static org.assertj.core.api.Assertions.assertThat;

/**
 * 비밀번호 인코더 테스트
 */
class PasswordEncoderTest {
    
    private final PasswordEncoder passwordEncoder = new BCryptPasswordEncoder(12);
    
    @Test
    @DisplayName("DB의 BCrypt 해시가 password123과 일치하는지 확인")
    void testDatabasePassword() {
        // Given: DB에 수정된 올바른 해시
        String dbHash = "$2a$12$zxDu5hgVGlvn3oIHJDnBouEwpDEGTkR1aonu3e81XQqUNAACUD9C6";
        String plainPassword = "password123";
        
        // When & Then
        boolean matches = passwordEncoder.matches(plainPassword, dbHash);
        System.out.println("Password matches: " + matches);
        System.out.println("DB Hash: " + dbHash);
        System.out.println("Plain Password: " + plainPassword);
        
        assertThat(matches).isTrue();
    }
    
    @Test
    @DisplayName("password123의 새로운 BCrypt 해시 생성")
    void generateNewPasswordHash() {
        // Given
        String plainPassword = "password123";
        
        // When
        String newHash = passwordEncoder.encode(plainPassword);
        
        // Then
        System.out.println("New Hash for 'password123': " + newHash);
        assertThat(passwordEncoder.matches(plainPassword, newHash)).isTrue();
    }
}

