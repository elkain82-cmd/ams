package com.ams.infrastructure.file;

import com.ams.global.exception.BaseResponseCode;
import com.ams.global.exception.BusinessException;
import jakarta.servlet.http.HttpServletRequest;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Profile;
import org.springframework.core.io.ByteArrayResource;
import org.springframework.http.*;
import org.springframework.stereotype.Service;
import org.springframework.util.LinkedMultiValueMap;
import org.springframework.util.MultiValueMap;
import org.springframework.web.client.RestClientException;
import org.springframework.web.client.RestTemplate;
import org.springframework.web.context.request.RequestContextHolder;
import org.springframework.web.context.request.ServletRequestAttributes;
import org.springframework.web.multipart.MultipartFile;

import java.util.Map;
import java.util.UUID;

/**
 * 프록시 프로필 이미지 저장소 서비스 (로컬 환경용)
 * 
 * 로컬 개발 환경에서 파일을 검증하고 재인코딩한 후
 * 원격 개발 서버(VM)로 전달합니다.
 * 
 * 흐름:
 * 1. 이미지 검증 (확장자/MIME/매직바이트)
 * 2. 이미지 재인코딩 (페이로드 제거)
 * 3. VM 서버로 HTTP 전송
 * 4. VM에서 반환한 경로를 그대로 반환
 */
@Slf4j
@Service
@Profile("local")  // 로컬 환경에서만 활성화
public class ProxyProfileImageStorageService implements ProfileImageStorageService {
    
    private final ImageValidationService validationService;
    private final RestTemplate restTemplate;
    private final String remoteServerUrl;
    private final String mediaBasePath;
    
    public ProxyProfileImageStorageService(
            ImageValidationService validationService,
            @Value("${app.upload.remote-server-url:https://amsdev.hyds.kr}") String remoteServerUrl,
            @Value("${app.upload.profile-media-path:/media/profile}") String mediaPath) {
        this.validationService = validationService;
        this.restTemplate = new RestTemplate();
        this.remoteServerUrl = remoteServerUrl;
        this.mediaBasePath = mediaPath;
        
        log.info("ProxyProfileImageStorageService initialized: remoteServerUrl={}", remoteServerUrl);
    }
    
    @Override
    public String store(MultipartFile file) {
        log.info("프록시 모드: 이미지 업로드 시작 (원격 서버: {})", remoteServerUrl);
        
        try {
            // 1. 이미지 검증
            validationService.validate(file);
            log.debug("이미지 검증 통과");
            
            // 2. 이미지 재인코딩 (숨겨진 페이로드 제거)
            byte[] sanitizedImage = validationService.reEncode(file);
            String outputExtension = validationService.getOutputExtension();
            String fileName = UUID.randomUUID().toString() + "." + outputExtension;
            log.debug("이미지 재인코딩 완료: size={}bytes, extension={}", sanitizedImage.length, outputExtension);
            
            // 3. VM 서버로 전송
            String filePath = uploadToRemoteServer(sanitizedImage, fileName);
            log.info("프록시 업로드 성공: {}", filePath);
            
            return filePath;
            
        } catch (BusinessException e) {
            throw e;
        } catch (Exception e) {
            log.error("프록시 업로드 실패", e);
            throw new BusinessException(BaseResponseCode.FILE_UPLOAD_FAILED, 
                "원격 서버 업로드 실패: " + e.getMessage());
        }
    }
    
    @Override
    public void delete(String filePath) {
        log.info("프록시 모드: 이미지 삭제 요청 (원격 서버: {}, filePath: {})", remoteServerUrl, filePath);
        
        try {
            String deleteUrl = remoteServerUrl + "/api/files/profile?filePath=" + 
                java.net.URLEncoder.encode(filePath, "UTF-8");
            
            // 현재 요청의 Authorization 헤더 전달
            HttpHeaders headers = new HttpHeaders();
            String authHeader = getAuthorizationHeader();
            if (authHeader != null) {
                headers.set("Authorization", authHeader);
            }
            
            HttpEntity<Void> requestEntity = new HttpEntity<>(headers);
            restTemplate.exchange(deleteUrl, HttpMethod.DELETE, requestEntity, Void.class);
            log.info("프록시 삭제 성공: {}", filePath);
            
        } catch (RestClientException e) {
            // 삭제 실패해도 조용히 처리 (이미 삭제되었을 수 있음)
            log.warn("프록시 삭제 실패 (무시): {} - {}", filePath, e.getMessage());
        } catch (Exception e) {
            log.warn("프록시 삭제 중 오류 (무시): {} - {}", filePath, e.getMessage());
        }
    }
    
    @Override
    public String getProfileImageDir() {
        // 프록시 모드에서는 원격 서버 URL 반환
        return remoteServerUrl + mediaBasePath;
    }
    
    /**
     * 원격 서버로 이미지 업로드
     */
    private String uploadToRemoteServer(byte[] imageData, String fileName) {
        String uploadUrl = remoteServerUrl + "/api/files/profile/upload";
        
        // Multipart 요청 생성
        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.MULTIPART_FORM_DATA);
        
        // 현재 요청의 Authorization 헤더 전달 (인증 유지)
        String authHeader = getAuthorizationHeader();
        if (authHeader != null) {
            headers.set("Authorization", authHeader);
            log.debug("Authorization 헤더 전달: {}...", authHeader.substring(0, Math.min(20, authHeader.length())));
        }
        
        // ByteArrayResource를 사용하여 바이트 배열을 파일처럼 전송
        ByteArrayResource fileResource = new ByteArrayResource(imageData) {
            @Override
            public String getFilename() {
                return fileName;
            }
        };
        
        MultiValueMap<String, Object> body = new LinkedMultiValueMap<>();
        body.add("file", fileResource);
        
        HttpEntity<MultiValueMap<String, Object>> requestEntity = new HttpEntity<>(body, headers);
        
        try {
            ResponseEntity<Map> response = restTemplate.postForEntity(
                uploadUrl, 
                requestEntity, 
                Map.class
            );
            
            if (response.getStatusCode().is2xxSuccessful() && response.getBody() != null) {
                Map<String, Object> responseBody = response.getBody();
                
                // 응답에서 filePath 추출
                if (responseBody.containsKey("data")) {
                    Map<String, Object> data = (Map<String, Object>) responseBody.get("data");
                    if (data.containsKey("filePath")) {
                        return (String) data.get("filePath");
                    }
                }
                
                throw new BusinessException(BaseResponseCode.FILE_UPLOAD_FAILED, 
                    "원격 서버 응답에 filePath가 없습니다.");
            }
            
            throw new BusinessException(BaseResponseCode.FILE_UPLOAD_FAILED, 
                "원격 서버 응답 오류: " + response.getStatusCode());
                
        } catch (RestClientException e) {
            log.error("원격 서버 연결 실패: {}", uploadUrl, e);
            throw new BusinessException(BaseResponseCode.FILE_UPLOAD_FAILED, 
                "원격 서버 연결 실패: " + e.getMessage());
        }
    }
    
    /**
     * 현재 HTTP 요청에서 Authorization 헤더 추출
     */
    private String getAuthorizationHeader() {
        try {
            ServletRequestAttributes attrs = (ServletRequestAttributes) RequestContextHolder.getRequestAttributes();
            if (attrs != null) {
                HttpServletRequest request = attrs.getRequest();
                return request.getHeader("Authorization");
            }
        } catch (Exception e) {
            log.warn("Authorization 헤더 추출 실패: {}", e.getMessage());
        }
        return null;
    }
}
