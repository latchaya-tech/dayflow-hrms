package com.dayflow.dto;

public class MfaResponse {
    private boolean mfaRequired;
    private String email;
    private String mfaMode;
    private String message;

    public MfaResponse() {}

    public MfaResponse(boolean mfaRequired, String email, String mfaMode, String message) {
        this.mfaRequired = mfaRequired;
        this.email = email;
        this.mfaMode = mfaMode;
        this.message = message;
    }

    public boolean isMfaRequired() {
        return mfaRequired;
    }

    public void setMfaRequired(boolean mfaRequired) {
        this.mfaRequired = mfaRequired;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getMfaMode() {
        return mfaMode;
    }

    public void setMfaMode(String mfaMode) {
        this.mfaMode = mfaMode;
    }

    public String getMessage() {
        return message;
    }

    public void setMessage(String message) {
        this.message = message;
    }
}
