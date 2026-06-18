package com.etc;

public enum ResponseCode {

	SUCCESS(200, "성공했습니다.", "true"),
	SUCCESS_SAVE(201, "저장하였습니다.", "true"),
	SUCCESS_DELETE(202, "삭제하였습니다.", "true"),
	AUTH_ERROR(403, "인가된 사용자가 아닙니다.", "false"),
	DELETE_ERROR(700, "삭제 중 내부 오류가 발생했습니다.", "false"),
	SAVE_ERROR(800, "저장시 내부 오류가 발생했습니다.", "false"),
	SYSTEM_ERROR(810, "시스템 내부 문제가 발생했습니다.<br>상세내용을 알 수 없거나 계속 문제가 발생할 경우 관리자에게 문의하세요.<br><br>상세내용 >> ", "false"),
	SQL_SERVER_ERROR(820, "데이터 처리 중 내부 문제가 발생했습니다.<br>상세내용을 알 수 없거나 계속 문제가 발생할 경우 관리자에게 문의하세요.<br><br>상세내용 >> ", "false"),
	JCO_ERROR(820, "SAP 인터페이스 오류입니다.<br>상세내용을 알 수 없거나 계속 문제가 발생할 경우 관리자에게 문의하세요.<br><br>상세내용 >> ", "false"),
	INPUT_CHECK_ERROR(900, "입력값 무결성 오류 입니다.", "false"),

	FILE_CHECK_ALL(501, "파일 체크 오류입니다.<br>상세내용을 알 수 없거나 계속 문제가 발생할 경우 관리자에게 문의하세요.<br><br>상세내용 >> ", "false"),
	FILE_SIZE_ALL(502, "파일 크기 오류입니다.<br>상세내용을 알 수 없거나 계속 문제가 발생할 경우 관리자에게 문의하세요.<br><br>상세내용 >> ", "false"),
	FILE_CHECK(503, "허용되지 않은 파일입니다.<br>계속 문제가 발생할 경우 관리자에게 문의하세요.", "false"),
	FILE_CHECK_SIZE(504, "허용되지 않은 파일 크기 입니다.<br>파일 크기 제한은 100MB입니다.<br>계속 문제가 발생할 경우 관리자에게 문의하세요.", "false"),
	FILE_UPLOAD_ERROR(505, "파일 업로드에 문제가 발생 했습니다.<br>상세내용을 알 수 없거나 계속 문제가 발생할 경우 관리자에게 문의하세요.<br><br>상세내용 >> ", "false"),


	UNKNOWN_ERROR(999, "알 수 없는 오류입니다.<br>상세내용을 알 수 없거나 계속 문제가 발생할 경우 관리자에게 문의하세요.<br><br>상세내용 >> ", "false");

	private int code;
	private String message;
	private String text;

	private ResponseCode(int code, String message, String text) {
		this.code = code;
		this.message = message;
		this.text = text;
	}

	public int getCode() {
		return code;
	}

	public String getMessage() {
		return message;
	}

	public String getText() {
		return text;
	}
}
