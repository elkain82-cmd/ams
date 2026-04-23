package com.ams.global.crypto;

import com.ams.global.exception.BaseResponseCode;
import com.ams.global.exception.BusinessException;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;

import javax.crypto.Cipher;
import javax.crypto.spec.GCMParameterSpec;
import javax.crypto.spec.SecretKeySpec;
import java.nio.ByteBuffer;
import java.nio.charset.StandardCharsets;
import java.security.SecureRandom;
import java.util.Base64;

/**
 * AES-256-GCM 양방향 암호화 유틸
 *
 * 저장 형식:
 * - ENC:<base64( IV(12) + CIPHERTEXT+TAG )>
 */
@Component
@RequiredArgsConstructor
public class AesGcmEncryptor {

    private static final String PREFIX = "ENC:";
    private static final int IV_LENGTH = 12; // GCM 권장 12 bytes
    private static final int TAG_LENGTH_BITS = 128;

    private final CryptoProperties cryptoProperties;
    private final SecureRandom secureRandom = new SecureRandom();

    public String encryptToString(String plain) {
        if (plain == null) return null;
        if (plain.startsWith(PREFIX)) return plain; // 이미 암호화된 값이라고 가정
        try {
            byte[] key = Base64.getDecoder().decode(requireKey());
            if (key.length != 32) {
                throw new BusinessException(BaseResponseCode.MAIL_SEND_FAILED, "AES key must be 32 bytes (base64 decoded).");
            }

            byte[] iv = new byte[IV_LENGTH];
            secureRandom.nextBytes(iv);

            Cipher cipher = Cipher.getInstance("AES/GCM/NoPadding");
            SecretKeySpec keySpec = new SecretKeySpec(key, "AES");
            cipher.init(Cipher.ENCRYPT_MODE, keySpec, new GCMParameterSpec(TAG_LENGTH_BITS, iv));

            byte[] cipherText = cipher.doFinal(plain.getBytes(StandardCharsets.UTF_8));
            ByteBuffer bb = ByteBuffer.allocate(iv.length + cipherText.length);
            bb.put(iv);
            bb.put(cipherText);

            return PREFIX + Base64.getEncoder().encodeToString(bb.array());
        } catch (BusinessException e) {
            throw e;
        } catch (Exception e) {
            throw new BusinessException(BaseResponseCode.MAIL_SEND_FAILED, "Encryption failed: " + e.getMessage());
        }
    }

    /**
     * - ENC:로 시작하면 복호화
     * - 아니면 그대로 반환(레거시/평문 호환). 단, BCrypt 해시처럼 복호화 불가한 값이면 인증은 실패합니다.
     */
    public String decryptToString(String stored) {
        if (stored == null) return null;
        if (!stored.startsWith(PREFIX)) return stored;
        try {
            byte[] all = Base64.getDecoder().decode(stored.substring(PREFIX.length()));
            if (all.length <= IV_LENGTH) {
                throw new BusinessException(BaseResponseCode.MAIL_RECEIVE_FAILED, "Invalid encrypted payload.");
            }

            byte[] iv = new byte[IV_LENGTH];
            byte[] cipherText = new byte[all.length - IV_LENGTH];
            System.arraycopy(all, 0, iv, 0, IV_LENGTH);
            System.arraycopy(all, IV_LENGTH, cipherText, 0, cipherText.length);

            byte[] key = Base64.getDecoder().decode(requireKey());
            if (key.length != 32) {
                throw new BusinessException(BaseResponseCode.MAIL_RECEIVE_FAILED, "AES key must be 32 bytes (base64 decoded).");
            }

            Cipher cipher = Cipher.getInstance("AES/GCM/NoPadding");
            SecretKeySpec keySpec = new SecretKeySpec(key, "AES");
            cipher.init(Cipher.DECRYPT_MODE, keySpec, new GCMParameterSpec(TAG_LENGTH_BITS, iv));

            byte[] plain = cipher.doFinal(cipherText);
            return new String(plain, StandardCharsets.UTF_8);
        } catch (BusinessException e) {
            throw e;
        } catch (Exception e) {
            throw new BusinessException(BaseResponseCode.MAIL_RECEIVE_FAILED, "Decryption failed: " + e.getMessage());
        }
    }

    private String requireKey() {
        String key = cryptoProperties.getAesKeyBase64();
        if (key == null || key.isBlank()) {
            throw new BusinessException(BaseResponseCode.MAIL_SEND_FAILED, "Missing config: security.crypto.aes-key-base64");
        }
        return key;
    }
}

