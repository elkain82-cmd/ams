package com.ams.global.exception;

import com.fasterxml.jackson.annotation.JsonFormat;
import com.ams.global.common.response.IResponseCode;
import org.springframework.http.HttpStatus;

import java.util.Arrays;
import java.util.Optional;
import java.util.function.Predicate;

/**
 * 에러 코드 정의
 */
@JsonFormat(shape = JsonFormat.Shape.OBJECT)
public enum BaseResponseCode implements IResponseCode {

    OK(200, HttpStatus.OK, "Ok"),
    BAD_REQUEST(400, HttpStatus.BAD_REQUEST, "잘못된 요청입니다."),

    // 공통 (0xxx)
    INTERNAL_SERVER_ERROR(500, HttpStatus.INTERNAL_SERVER_ERROR, "Internal server error"),
    INVALID_INPUT_VALUE(400, HttpStatus.BAD_REQUEST,  "Invalid input value"),
    METHOD_NOT_ALLOWED(405, HttpStatus.METHOD_NOT_ALLOWED,  "Method not allowed"),
    ENTITY_NOT_FOUND(404, HttpStatus.NOT_FOUND, "Entity not found"),
    
    // 인증/인가 (1xxx)
    INVALID_CREDENTIALS(1001, HttpStatus.UNAUTHORIZED, "아이디 또는 비밀번호를 확인해주세요."),
    TOKEN_EXPIRED(1002, HttpStatus.UNAUTHORIZED, "토큰이 만료되었습니다."),
    INVALID_TOKEN(1003, HttpStatus.UNAUTHORIZED, "유효하지 않은 토큰입니다."),
    ACCESS_DENIED(1004, HttpStatus.FORBIDDEN, "Access denied"),
    REFRESH_TOKEN_NOT_FOUND(1005, HttpStatus.UNAUTHORIZED, "Refresh token not found"),
    
    // 사용자 (2xxx)
    USER_NOT_FOUND(2001, HttpStatus.NOT_FOUND, "User not found"),
    USER_ALREADY_EXISTS(2002, HttpStatus.CONFLICT, "User already exists"),
    USER_ID_DUPLICATE(2003, HttpStatus.CONFLICT, "이미 사용 중인 ID입니다."),
    EMAIL_DUPLICATE(2004, HttpStatus.CONFLICT, "이미 사용 중인 이메일입니다."),
    EMPLOYEE_NUMBER_DUPLICATE(2005, HttpStatus.CONFLICT, "이미 사용 중인 사번입니다."),
    INVALID_PASSWORD(2006, HttpStatus.BAD_REQUEST, "Invalid password"),
    USER_INACTIVE(2007, HttpStatus.FORBIDDEN, "User is inactive"),
    
    // 부서/조직 (21xx)
    DEPARTMENT_NOT_FOUND(2101, HttpStatus.NOT_FOUND, "조직을 찾을 수 없습니다."),
    DEPARTMENT_CODE_DUPLICATE(2102, HttpStatus.CONFLICT, "이미 사용 중인 조직코드입니다."),
    DEPARTMENT_HAS_CHILDREN(2103, HttpStatus.BAD_REQUEST, "하위 조직이 있어 삭제할 수 없습니다."),
    DEPARTMENT_HAS_MEMBERS(2104, HttpStatus.BAD_REQUEST, "소속 직원이 있어 삭제할 수 없습니다."),
    DEPARTMENT_INVALID_MOVE(2105, HttpStatus.BAD_REQUEST, "잘못된 조직 이동입니다."),
    
    // 직위 (22xx)
    POSITION_NOT_FOUND(2201, HttpStatus.NOT_FOUND, "직위를 찾을 수 없습니다."),
    POSITION_NAME_DUPLICATE(2202, HttpStatus.CONFLICT, "동일 등급에 같은 직위명이 존재합니다."),
    POSITION_HAS_MEMBERS(2203, HttpStatus.BAD_REQUEST, "해당 직위를 사용 중인 직원이 있어 삭제할 수 없습니다."),
    
    // 직무 (23xx)
    DUTY_NOT_FOUND(2301, HttpStatus.NOT_FOUND, "직무를 찾을 수 없습니다."),
    DUTY_NAME_DUPLICATE(2302, HttpStatus.CONFLICT, "동일한 직무명이 존재합니다."),
    DUTY_HAS_MEMBERS(2303, HttpStatus.BAD_REQUEST, "해당 직무를 사용 중인 직원이 있어 삭제할 수 없습니다."),
    
    // 근로형태 (24xx)
    WORK_TYPE_NOT_FOUND(2401, HttpStatus.NOT_FOUND, "근로형태를 찾을 수 없습니다."),
    WORK_TYPE_NAME_DUPLICATE(2402, HttpStatus.CONFLICT, "동일한 근로형태명이 존재합니다."),
    WORK_TYPE_CODE_DUPLICATE(2403, HttpStatus.CONFLICT, "동일한 근로형태 코드가 존재합니다."),
    WORK_TYPE_HAS_MEMBERS(2404, HttpStatus.BAD_REQUEST, "해당 근로형태를 사용 중인 직원이 있어 삭제할 수 없습니다."),
    WORK_TYPE_DEFAULT_CANNOT_DELETE(2405, HttpStatus.BAD_REQUEST, "기본 근로형태는 삭제할 수 없습니다."),
    
    // 전자결재 (3xxx)
    APPROVAL_DOCUMENT_NOT_FOUND(3001, HttpStatus.NOT_FOUND, "Approval document not found"),
    ALREADY_APPROVED(3002, HttpStatus.BAD_REQUEST, "Already approved"),
    APPROVAL_LINE_NOT_FOUND(3003, HttpStatus.NOT_FOUND, "Approval line not found"),
    NOT_APPROVER(3004, HttpStatus.FORBIDDEN, "Not an approver for this document"),
    INVALID_APPROVAL_STATUS(3005, HttpStatus.BAD_REQUEST, "Invalid approval status"),
    
    // 메일 (4xxx)
    MAIL_NOT_FOUND(4001, HttpStatus.NOT_FOUND, "Mail not found"),
    MAIL_FOLDER_NOT_FOUND(4002, HttpStatus.NOT_FOUND, "Mail folder not found"),
    MAIL_FOLDER_INVALID(4003, HttpStatus.BAD_REQUEST, "Mail folder invalid type"),
    MAIL_SEND_FAILED(4004, HttpStatus.INTERNAL_SERVER_ERROR, "Mail send failed"),
    MAIL_RECEIVE_FAILED(4005, HttpStatus.INTERNAL_SERVER_ERROR, "Mail receive failed"),
    MAIL_FORBIDDEN(4006, HttpStatus.FORBIDDEN, "Mail access denied"),
    MAIL_ACCOUNT_NOT_FOUND(4007, HttpStatus.NOT_FOUND, "Mail account not found"),
    MAIL_SCHEDULE_NOT_FOUND(4008, HttpStatus.NOT_FOUND, "Mail schedule not found"),
    MAIL_SCHEDULE_INVALID_TIME(4009, HttpStatus.BAD_REQUEST, "Mail schedule time invalid"),
    MAIL_SCHEDULE_NOT_PENDING(4010, HttpStatus.BAD_REQUEST, "Mail schedule not pending"),
    MAIL_ACCOUNT_PROVISION_FAILED(4011, HttpStatus.INTERNAL_SERVER_ERROR, "Mail account provision failed"),


    // 근태 (5xxx)
    ATTENDANCE_NOT_FOUND(5001, HttpStatus.NOT_FOUND, "Attendance record not found"),
    LEAVE_REQUEST_NOT_FOUND(5002, HttpStatus.NOT_FOUND, "Leave request not found"),
    INSUFFICIENT_LEAVE_BALANCE(5003, HttpStatus.BAD_REQUEST, "Insufficient leave balance"),
    
    // 일정 (6xxx)
    EVENT_NOT_FOUND(6001, HttpStatus.NOT_FOUND, "Event not found"),
    CALENDAR_NOT_FOUND(6002, HttpStatus.NOT_FOUND, "Calendar not found"),
    
    // 주소록 (7xxx)
    CONTACT_NOT_FOUND(7001, HttpStatus.NOT_FOUND, "Contact not found"),
    
    // 게시판 (8xxx)
    BOARD_NOT_FOUND(8001, HttpStatus.NOT_FOUND, "Board not found"),
    POST_NOT_FOUND(8002, HttpStatus.NOT_FOUND, "Post not found"),
    
    // 파일 (9xxx)
    FILE_UPLOAD_FAILED(9001, HttpStatus.INTERNAL_SERVER_ERROR, "File upload failed"),
    FILE_NOT_FOUND(9002, HttpStatus.NOT_FOUND, "File not found"),
    FILE_SIZE_EXCEEDED(9003, HttpStatus.BAD_REQUEST, "File size exceeded"),
    
    // 인사설정 (25xx)
    HR_SETTINGS_NOT_FOUND(2501, HttpStatus.NOT_FOUND, "인사설정을 찾을 수 없습니다."),
    RESOURCE_NOT_FOUND(2502, HttpStatus.NOT_FOUND, "리소스를 찾을 수 없습니다."),
    DUPLICATE_RESOURCE(2503, HttpStatus.CONFLICT, "이미 존재하는 리소스입니다."),
    FORBIDDEN(2504, HttpStatus.FORBIDDEN, "접근 권한이 없습니다."),
    INVALID_REQUEST(2505, HttpStatus.BAD_REQUEST, "잘못된 요청입니다.");

    //새로 추가 될 RESPONSE 3000번대부터 시작
    private final Integer code;
    private final HttpStatus httpStatus;
    private final String message;

    public String getMessage(Throwable e) {
        String var10001 = this.getMessage();
        return this.getMessage(var10001 + " - " + e.getMessage());
    }

    public String getMessage(String message) {
        return (String) Optional.ofNullable(message).filter(Predicate.not(String::isBlank)).orElse(this.getMessage());
    }

    public static BaseResponseCode valueOf(HttpStatus httpStatus) {
        if (httpStatus == null) {
            throw new BusinessException("HttpStatus is null.");
        } else {
            return (BaseResponseCode) Arrays.stream(values()).filter((errorCode) -> {
                return errorCode.getHttpStatus() == httpStatus;
            }).findFirst().orElseGet(() -> {
                if (httpStatus.is4xxClientError()) {
                    return BAD_REQUEST;
                } else {
                    return httpStatus.is5xxServerError() ? INTERNAL_SERVER_ERROR : OK;
                }
            });
        }
    }

    public String toString() {
        return String.format("%s (%d)", this.name(), this.getCode());
    }

    private BaseResponseCode(final Integer code, final HttpStatus httpStatus, final String message) {
        this.code = code;
        this.httpStatus = httpStatus;
        this.message = message;
    }

    @Override
    public Integer getCode() {
        return this.code;
    }

    @Override
    public HttpStatus getHttpStatus() {
        return this.httpStatus;
    }

    @Override
    public String getMessage() {
        return this.message;
    }
}

