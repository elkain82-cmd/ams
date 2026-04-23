package com.ams.global.security.resolver;

import com.ams.global.security.TenantContext;
import com.ams.global.security.annotation.CurrentUser;
import com.ams.global.security.dto.UserPrincipal;
import com.ams.global.security.jwt.JwtTokenProvider;
import io.jsonwebtoken.Claims;
import lombok.RequiredArgsConstructor;
import org.springframework.core.MethodParameter;
import org.springframework.stereotype.Component;
import org.springframework.util.StringUtils;
import org.springframework.web.bind.support.WebDataBinderFactory;
import org.springframework.web.context.request.NativeWebRequest;
import org.springframework.web.method.support.HandlerMethodArgumentResolver;
import org.springframework.web.method.support.ModelAndViewContainer;

import jakarta.servlet.http.HttpServletRequest;

/**
 * @CurrentUser 어노테이션을 처리하는 ArgumentResolver
 * JWT 토큰에서 사용자 정보를 추출하여 UserPrincipal 객체를 생성합니다.
 */
@Component
@RequiredArgsConstructor
public class CurrentUserArgumentResolver implements HandlerMethodArgumentResolver {

    private final JwtTokenProvider jwtTokenProvider;

    @Override
    public boolean supportsParameter(MethodParameter parameter) {
        return parameter.hasParameterAnnotation(CurrentUser.class)
                && parameter.getParameterType().equals(UserPrincipal.class);
    }

    @Override
    public Object resolveArgument(
            MethodParameter parameter,
            ModelAndViewContainer mavContainer,
            NativeWebRequest webRequest,
            WebDataBinderFactory binderFactory) {
        
        HttpServletRequest request = webRequest.getNativeRequest(HttpServletRequest.class);
        String token = extractToken(request);
        
        if (StringUtils.hasText(token)) {
            try {
                Claims claims = jwtTokenProvider.parseClaims(token);
                
                return UserPrincipal.builder()
                        .userId(claims.getSubject())
                        .userNm(claims.get("userNm", String.class))
                        .companyId(claims.get("companyId", Long.class))
                        .companyNm(claims.get("companyNm", String.class))
                        .deptId(claims.get("deptId", Long.class))
                        .deptNm(claims.get("deptNm", String.class))
                        .build();
            } catch (Exception e) {
                // 토큰 파싱 실패 시 TenantContext에서라도 companyId 가져오기
                return UserPrincipal.builder()
                        .companyId(TenantContext.getCurrentTenant())
                        .build();
            }
        }
        
        // 토큰이 없으면 최소한 TenantContext에서 companyId 가져오기
        return UserPrincipal.builder()
                .companyId(TenantContext.getCurrentTenant())
                .build();
    }
    
    private String extractToken(HttpServletRequest request) {
        if (request == null) {
            return null;
        }
        
        String bearerToken = request.getHeader("Authorization");
        
        if (StringUtils.hasText(bearerToken) && bearerToken.startsWith("Bearer ")) {
            return bearerToken.substring(7);
        }
        
        return null;
    }
}
