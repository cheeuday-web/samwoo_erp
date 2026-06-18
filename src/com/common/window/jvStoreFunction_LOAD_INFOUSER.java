package com.common.window;

import java.io.IOException;
import java.io.PrintWriter;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.ResultSet;

import javax.servlet.ServletContext;
import javax.servlet.ServletException;
import javax.servlet.ServletRequest;
import javax.servlet.ServletResponse;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;

import org.json.simple.JSONArray;
import org.json.simple.JSONObject;
import org.json.simple.JSONValue;
import org.json.simple.parser.JSONParser;

import com.etc.ResponseCode;

import lombok.extern.log4j.Log4j2;

@Log4j2
@WebServlet("/com/common/window/jvStoreFunction_LOAD_INFOUSER")
public class jvStoreFunction_LOAD_INFOUSER extends HttpServlet {
	private static final long serialVersionUID = 1L;

	@Override
	public void service(ServletRequest request, ServletResponse response) throws ServletException, IOException {

        String strSuccess = "true";
        String strMsg = "";
        String systemMsg = "";

        JSONObject dataObject = new JSONObject();
        JSONObject returnObject = new JSONObject();
		
        try (Connection conn = getConnection(request)) {
            try (
                    PreparedStatement stmt = createAlarmLoadStatement(conn, request);
                    ResultSet rs = stmt.executeQuery()
                ) {
                    if (rs.next()) {
                        dataObject.put("APPROVAL_ALARM_FLAG", rs.getString("APPROVAL_ALARM_FLAG"));
                        dataObject.put("REFERENCE_ALARM_FLAG", rs.getString("REFERENCE_ALARM_FLAG"));
                        dataObject.put("SHARE_SCHEDULE_ALARM_FLAG", rs.getString("SHARE_SCHEDULE_ALARM_FLAG"));
                    } else {
                        dataObject.put("APPROVAL_ALARM_FLAG", "N");
                        dataObject.put("REFERENCE_ALARM_FLAG", "N");
                        dataObject.put("SHARE_SCHEDULE_ALARM_FLAG", "N");
                    }
                }
        } catch (Exception e) {
            // 예외 처리
            strSuccess = "false";
            systemMsg = e.toString();

			if(systemMsg.contains(":") == true){
				String string[] = systemMsg.split(":");
				systemMsg = string[1];
			}
			
            strMsg = extractErrorMessage(e, systemMsg);
            log.error("Error occurred: ", e);
        }

        returnObject.put("success", strSuccess);
        returnObject.put("message", strMsg);
        returnObject.put("data", dataObject);

        response.setContentType("text/html; charset=UTF-8");
        try (PrintWriter out = response.getWriter()) {
            out.print(returnObject);
        }
	}
	
	/**
     * 데이터베이스 연결을 생성합니다.
     */
    private Connection getConnection(ServletRequest request) throws Exception {
        ServletContext sc = this.getServletContext();
        Class.forName(sc.getInitParameter("driver")).newInstance();
        return DriverManager.getConnection(
            sc.getInitParameter("url"),
            sc.getInitParameter("username"),
            sc.getInitParameter("password")
        );
    }


	/**
	 * JSON 배열 데이터를 파싱합니다.
	 */
	private JSONArray parseJsonArray(String usrItems) throws Exception {
	    JSONArray array = null;
	    if (usrItems.startsWith("{")) {
	        JSONParser parser = new JSONParser();
	        JSONObject jsonObject = (JSONObject) parser.parse(usrItems);
	        array = new JSONArray();
	        array.add(jsonObject);
	    } else if (usrItems.startsWith("[")) {
	        array = (JSONArray) JSONValue.parse(usrItems);
	    }
	    return array;
	}

    /**
     * 알림 설정 조회
     */
    private PreparedStatement createAlarmLoadStatement(Connection conn, ServletRequest request) throws Exception {
        StringBuilder sqlBuilder = new StringBuilder();
        sqlBuilder.append("SELECT ")
                  .append("  ISNULL(MAX(CASE WHEN ALARM_CODE = 'APPROVAL' THEN USE_FLAG END), 'N') AS APPROVAL_ALARM_FLAG, ")
                  .append("  ISNULL(MAX(CASE WHEN ALARM_CODE = 'REFERENCE' THEN USE_FLAG END), 'N') AS REFERENCE_ALARM_FLAG, ")
                  .append("  ISNULL(MAX(CASE WHEN ALARM_CODE = 'SHARE_SCHEDULE' THEN USE_FLAG END), 'N') AS SHARE_SCHEDULE_ALARM_FLAG ")
                  .append("FROM dbo.TIN114_ALARM_SETTING ")
                  .append("WHERE EMPLOYEE_NO = ?");

        String sql = sqlBuilder.toString();
        log.info("Executing SQL: {}", sql);

        PreparedStatement stmt = conn.prepareStatement(sql);
        String employeeNo = sanitizeInput((String) request.getParameter("EMPLOYEE_NO"));
        if (employeeNo.isEmpty()) {
            employeeNo = sanitizeInput((String) request.getParameter("USR_ID"));
        }
        stmt.setString(1, employeeNo);

        return stmt;
    }

    /**
     * 사용자 입력값을 정리합니다.
     */
    private String sanitizeInput(String input) {
        return (input == null) ? "" : input.trim().replace("'", "''");
    }

    /**
     * 시스템 예외 메시지에서 사용자에게 반환할 메시지를 추출합니다.
     */
    private String extractErrorMessage(Exception e, String systemMsg) {
        String exceptionClassName = e.getClass().getSimpleName();
        
        switch (exceptionClassName) {
            case "NullPointerException":
                return ResponseCode.SYSTEM_ERROR.getMessage() + systemMsg;
            case "SQLServerException":
                return ResponseCode.SQL_SERVER_ERROR.getMessage() + systemMsg;
            default:
                return ResponseCode.UNKNOWN_ERROR.getMessage() + systemMsg;
        }
    }
}