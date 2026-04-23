package com.ams.global.common.response;

import org.springframework.http.HttpStatus;

public interface IResponseCode {
    Integer getCode();
    HttpStatus getHttpStatus();
    String getMessage();
    String getMessage(Throwable e);
    String getMessage(String message);
}