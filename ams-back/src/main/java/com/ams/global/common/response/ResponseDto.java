package com.ams.global.common.response;

public class ResponseDto {
    private final Boolean success;
    private final Integer code;
    private final Integer status;
    private final String  message;
    private String        traceId;

    public static ResponseDto of(Boolean success, IResponseCode code) {
        return new ResponseDto(success, code.getCode(), code.getHttpStatus().value(), code.getMessage());
    }
    public static ResponseDto of(Boolean success, IResponseCode code, Exception e) {
        return new ResponseDto(success, code.getCode(), code.getHttpStatus().value(), code.getMessage(e));
    }
    public static ResponseDto of(Boolean success, IResponseCode code, String message) {
        return new ResponseDto(success, code.getCode(), code.getHttpStatus().value(), code.getMessage(message));
    }

    public ResponseDto(Boolean success, Integer code, Integer status, String message) {
        this.success = success;
        this.code    = code;
        this.status  = status;
        this.message = message;
    }

    // getter/setter
    public Boolean getSuccess() { return success; }
    public Integer getCode()    { return code; }
    public Integer getStatus()  { return status; }
    public String  getMessage() { return message; }
    public String  getTraceId() { return traceId; }    
    public void    setTraceId(String traceId) { this.traceId = traceId; }

    @Override
    public String toString() {
        return "ResponseDto(success=" + success +
            ", code=" + code +
            ", status=" + status +
            ", message=" + message +
            ", traceId=" + traceId + ")";
    }
}
