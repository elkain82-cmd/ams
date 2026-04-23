package com.ams.global.config;

import lombok.Getter;
import lombok.Setter;
import org.springframework.boot.context.properties.ConfigurationProperties;
import org.springframework.stereotype.Component;

/**
 * 한국천문연구원 특일정보 API(공공데이터포털) 설정
 * 공휴일/대체휴일/임시공휴일 등 연도별 특일 조회에 사용
 */
@Getter
@Setter
@Component
@ConfigurationProperties(prefix = "app.public-data.spcde-info")
public class PublicDataSpcdeProperties {

    /**
     * API 기본 URL (getRestDeInfo 등 operation path 제외)
     */
    private String baseUrl = "https://apis.data.go.kr/B090041/openapi/service/SpcdeInfoService";

    /**
     * 공공데이터포털에서 발급한 서비스 인증키(Decode 키 사용)
     * 비어 있으면 API 호출 시 스킵(회사 휴일만 사용)
     */
    private String serviceKey = "";
}
