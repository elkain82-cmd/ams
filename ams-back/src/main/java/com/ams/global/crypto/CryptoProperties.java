package com.ams.global.crypto;

import lombok.Getter;
import lombok.Setter;
import org.springframework.boot.context.properties.ConfigurationProperties;
import org.springframework.stereotype.Component;

/**
 * 암호화 설정
 *
 * - aesKeyBase64: 32바이트(256-bit) 키를 Base64로 인코딩한 값
 *   예) openssl rand -base64 32
 */
@Getter
@Setter
@Component
@ConfigurationProperties(prefix = "security.crypto")
public class CryptoProperties {
    /**
     * AES-256 키(Base64). 운영에서는 반드시 ENV/Secret로 주입.
     */
    private String aesKeyBase64;
}

