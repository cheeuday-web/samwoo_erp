package com.common.window;

import java.io.IOException;
import java.io.PrintWriter;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.ResultSetMetaData;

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
@WebServlet("/com/common/window/jvStoreFunction_SAVE_INFOUSER")
public class jvStoreFunction_SAVE_INFOUSER extends HttpServlet {
	private static final long serialVersionUID = 1L;

	@Override
	public void service(ServletRequest request, ServletResponse response) throws ServletException, IOException {

        String strSuccess = "true";
        String strMsg = "";
        String systemMsg = "";

        JSONArray itemList = new JSONArray();
        JSONObject returnObject = new JSONObject();
		
        try (Connection conn = getConnection(request)) {
            conn.setAutoCommit(false);
            
            if (request.getParameter("CONFIRM_VO") != null) {
            	try (
                        PreparedStatement stmt = createPreparedStatement2(conn, request);
                        ResultSet rs = stmt.executeQuery()
                    ) {
                        ResultSetMetaData rm = rs.getMetaData();
                        JSONObject tempJson = new JSONObject();
                        while (rs.next()) {
                            for (int i = 1; i <= rm.getColumnCount(); i++) {
                                tempJson.put(rm.getColumnName(i), rs.getString(i));
                            }
                        }
                        
                        if (Integer.parseInt(tempJson.get("CNT").toString()) == 0) {
                        	throw new ServletException("비밀번호가 올바르지 않습니다. 비밀번호를 재설정하거나 다시 시도해 보세요.");
                        }
                    } catch (Exception e) {
                        log.error("Error processing user data: {}", request, e);
                        throw e; // 중단하거나 로깅 후 계속 진행
                    }
            }

            try (PreparedStatement stmt = createPreparedStatement(conn, request)) 
            {
                stmt.executeUpdate(); // Executes the update statement
            } catch (Exception e) {
                log.error("Error processing user data: {}", request, e);
                throw e; // 중단하거나 로깅 후 계속 진행
            }

            try (PreparedStatement stmt = createAlarmSettingStatement(conn, request)) {
                stmt.executeUpdate();
            } catch (Exception e) {
                log.error("Error processing alarm settings: {}", request, e);
                throw e;
            }

            conn.commit();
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
        returnObject.put("data", itemList);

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
     * 첫 번째 SQL 쿼리를 생성합니다.
     */
    private PreparedStatement createPreparedStatement(Connection conn, ServletRequest request) throws Exception {
    	// SQL 문자열 생성
    	StringBuilder sqlBuilder = new StringBuilder();
    	sqlBuilder.append("EXEC SP_WEB_STORE_FUNCTION_SAVE_INFOUSER ")
    	          .append(" @USER_ID = ?")
    	          .append(", @USER_NAME = ?")
    	          .append(", @USER_EN_NAME = ?")
    	          .append(", @USER_PW = ?")
    	          .append(", @USER_EMAIL = ?")
    	          .append(", @USER_PHONE_NO = ?")
    	          .append(", @USER_MOBILE_NO = ?")
    	          .append(", @USER_FAX_NO = ?")
    	          .append(", @USE_FLAG = ?")
    	          .append(", @INIT_LINK_CODE = ?")
    	          .append(", @MOL_CLS = ?")
    	          .append(", @DELIVERY_MAIL_FLAG = ?")
    	          .append(", @OPMAN_CODE = ?")
    	          .append(", @IUD = ?")
    	          ;

    	String sql = sqlBuilder.toString();
    	log.info("Executing SQL: {}", sql);

    	// PreparedStatement 생성
    	PreparedStatement stmt = conn.prepareStatement(sql);

    	// 매개변수 바인딩
    	stmt.setString(1, sanitizeInput((String) request.getParameter("USR_ID")));
    	stmt.setString(2, sanitizeInput((String) request.getParameter("USR_NM")));
    	stmt.setString(3, sanitizeInput((String) request.getParameter("USR_EN_NM")));
    	stmt.setString(4, sanitizeInput((String) request.getParameter("USR_PW")));
    	stmt.setString(5, sanitizeInput((String) request.getParameter("EMAIL")));
    	stmt.setString(6, sanitizeInput((String) request.getParameter("PHONE_NO")));
    	stmt.setString(7, sanitizeInput((String) request.getParameter("MOBILE_NO")));
    	stmt.setString(8, sanitizeInput((String) request.getParameter("FAX_NO")));
        stmt.setString(9, sanitizeInput((String) request.getParameter("USE_FLAG")) == "" ? "N" : "Y");
        stmt.setString(10, sanitizeInput((String) request.getParameter("INIT_LINK_CODE")) == "" ? "N" : "Y");
        stmt.setString(11, sanitizeInput((String) request.getParameter("MOL_CLS")) == "" ? "PU" : sanitizeInput((String) request.getParameter("MOL_CLS")));
        stmt.setString(12, sanitizeInput((String) request.getParameter("DELIVERY_MAIL_FLAG")) == "" ? "N" : "Y");
        stmt.setString(13, sanitizeInput((String) request.getParameter("OPMAN_CODE")));
        stmt.setString(14, sanitizeInput((String) request.getParameter("IUD")));

        return stmt;
    }

    /**
     * 첫 번째 SQL 쿼리를 생성합니다.
     */
    private PreparedStatement createPreparedStatement2(Connection conn, ServletRequest request) throws Exception {
    	// SQL 문자열 생성
    	StringBuilder sqlBuilder = new StringBuilder();
    	sqlBuilder.append("EXEC SP_WEB_STORE_FUNCTION_GET_INFOUSER ")
    	          .append(" @USER_ID = ?")
    	          .append(", @USER_PW = ?")
    	          ;

    	String sql = sqlBuilder.toString();
    	log.info("Executing SQL: {}", sql);

    	// PreparedStatement 생성
    	PreparedStatement stmt = conn.prepareStatement(sql);

    	// 매개변수 바인딩
    	stmt.setString(1, sanitizeInput((String) request.getParameter("USR_ID")));
    	stmt.setString(2, sanitizeInput((String) request.getParameter("USR_PW")));

        return stmt;
    }

    /**
     * 알림 설정 저장(분리 테이블)
     */
    private PreparedStatement createAlarmSettingStatement(Connection conn, ServletRequest request) throws Exception {
        StringBuilder sqlBuilder = new StringBuilder();
        sqlBuilder.append("MERGE dbo.TIN114_ALARM_SETTING AS target ")
                  .append("USING (VALUES (?, ?, ?), (?, ?, ?), (?, ?, ?)) AS src (EMPLOYEE_NO, ALARM_CODE, USE_FLAG) ")
                  .append("ON target.EMPLOYEE_NO = src.EMPLOYEE_NO AND target.ALARM_CODE = src.ALARM_CODE ")
                  .append("WHEN MATCHED THEN ")
                  .append(" UPDATE SET USE_FLAG = src.USE_FLAG, UPDATED_AT = GETDATE(), UPDATED_BY = ? ")
                  .append("WHEN NOT MATCHED THEN ")
                  .append(" INSERT (EMPLOYEE_NO, ALARM_CODE, USE_FLAG, UPDATED_AT, UPDATED_BY) ")
                  .append(" VALUES (src.EMPLOYEE_NO, src.ALARM_CODE, src.USE_FLAG, GETDATE(), ?);");

        String sql = sqlBuilder.toString();
        log.info("Executing SQL: {}", sql);

        PreparedStatement stmt = conn.prepareStatement(sql);

        String userId = sanitizeInput((String) request.getParameter("USR_ID"));
        String approvalFlag = normalizeFlag(request.getParameter("APPROVAL_ALARM_FLAG") );
        String referenceFlag = normalizeFlag(request.getParameter("REFERENCE_ALARM_FLAG"));
        String shareScheduleFlag = normalizeFlag(request.getParameter("SHARE_SCHEDULE_ALARM_FLAG"));
        String updatedBy = sanitizeInput((String) request.getParameter("OPMAN_CODE"));

        stmt.setString(1, userId);
        stmt.setString(2, "APPROVAL");
        stmt.setString(3, approvalFlag);

        stmt.setString(4, userId);
        stmt.setString(5, "REFERENCE");
        stmt.setString(6, referenceFlag);

        stmt.setString(7, userId);
        stmt.setString(8, "SHARE_SCHEDULE");
        stmt.setString(9, shareScheduleFlag);

        stmt.setString(10, updatedBy);
        stmt.setString(11, updatedBy);

        return stmt;
    }

    /**
     * 사용자 입력값을 정리합니다.
     */
    private String sanitizeInput(String input) {
        return (input == null) ? "" : input.trim().replace("'", "''");
    }

    /**
     * 플래그 값을 Y/N으로 정규화합니다.
     */
    private String normalizeFlag(String input) {
        String value = sanitizeInput(input).toUpperCase();
        if (value.equals("Y") || value.equals("1") || value.equals("TRUE")) {
            return "Y";
        }
        return "N";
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