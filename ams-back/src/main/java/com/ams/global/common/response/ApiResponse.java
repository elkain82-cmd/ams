package com.ams.global.common.response;

import com.fasterxml.jackson.annotation.JsonInclude;
import com.ams.global.exception.BaseResponseCode;
import lombok.AllArgsConstructor;
import lombok.Getter;
import org.springframework.http.HttpStatus;

/**
 * 공통 API 응답 포맷
 * 모든 API 응답은 이 형태로 반환됩니다.
 */
@Getter
@JsonInclude(JsonInclude.Include.NON_NULL)
public class ApiResponse<T> extends ResponseDto {

    private final T data;

    private ApiResponse(T data) {
        super(true, BaseResponseCode.OK.getCode(), BaseResponseCode.OK.getHttpStatus().value(), BaseResponseCode.OK.getMessage());
        this.data = data;
    }

    private ApiResponse(T data, String message) {
        super(true, BaseResponseCode.OK.getCode(), BaseResponseCode.OK.getHttpStatus().value(), message);
        this.data = data;
    }

    private ApiResponse(IResponseCode code) {
        super(HttpStatus.OK == code.getHttpStatus(), code.getCode(), BaseResponseCode.OK.getHttpStatus().value(), code.getMessage());
        this.data = null;
    }

    private ApiResponse(IResponseCode  code, String message) {
        super(HttpStatus.OK == code.getHttpStatus(), code.getCode(), BaseResponseCode.OK.getHttpStatus().value(), message);
        this.data = null;
    }

    private ApiResponse(Exception ex, Integer code) {
        super(false, code, BaseResponseCode.OK.getHttpStatus().value(), ex.getMessage());
        this.data = null;
    }

    public static <T> ApiResponse<T> of(IResponseCode code) {
        return new ApiResponse<>(code);
    }

    public static <T> ApiResponse<T> of(IResponseCode code, String message) {
        return new ApiResponse<>(code, message);
    }

    public static <T> ApiResponse<T> of(Exception ex, Integer code) {
        return new ApiResponse<>(ex, code);
    }

    public static <T> ApiResponse<T> of(T data) {
        return new ApiResponse<>(data);
    }

    public static <T> ApiResponse<T> of(T data, String message) {
        return new ApiResponse<>(data, message);
    }

    public static <T> ApiResponse<T> empty() {
        return new ApiResponse<>(BaseResponseCode.OK);
    }

    //리소스용 API-RESPONSE 추가


    public T getData() {
        return this.data;
    }
}

