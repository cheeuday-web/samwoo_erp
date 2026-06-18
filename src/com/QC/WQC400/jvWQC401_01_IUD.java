package com.QC.WQC400;

import java.io.IOException;
import java.io.PrintWriter;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.time.LocalDate;
import java.time.ZoneId;
import java.time.ZonedDateTime;
import java.time.format.DateTimeFormatter;
import java.util.Iterator;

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
@WebServlet("/com/QC/WQC400/jvWQC401_01_IUD")
public class jvWQC401_01_IUD extends HttpServlet {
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

			if (request.getParameter("data") != null) {

                String items = request.getParameter("data");
                JSONArray array = parseJsonArray(items);
				
				Iterator<JSONObject> iterator = array.iterator();
				
				while (iterator.hasNext()) {

					JSONObject jsonObject = (JSONObject) iterator.next();

	                try (PreparedStatement stmt = createPreparedStatement(conn, jsonObject)) 
	                {
	                    stmt.executeUpdate(); // Executes the update statement
	                } catch (Exception e) {
	                    log.error("Error processing user data: {}", jsonObject, e);
	                    throw e; // 중단하거나 로깅 후 계속 진행
	                }
				}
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
    private PreparedStatement createPreparedStatement(Connection conn, JSONObject jsonObject) throws Exception {
    	// SQL 문자열 생성
    	StringBuilder sqlBuilder = new StringBuilder();
    	sqlBuilder.append("EXEC SP_WQC401_01_IUD ")
			      .append(" @EA_EXE_ID = ?")
			      .append(", @EABUS_NO = ?")
    	          .append(", @OCCURED_CNT = ?")
    	          .append(", @DEAL_WITH_CNT = ?")
    	          .append(", @BLOCKADE_DATE = ?")
    	          .append(", @INVESTIGATE_DATE = ?")
    	          .append(", @DEAL_WITH_DATE = ?")
    	          .append(", @ERROR_BLOCKING_DATE = ?")
    	          .append(", @DOCU_WRIGHTING_DATE = ?")
    	          .append(", @LP_AUDIT_DATE = ?")
    	          .append(", @VALIDATE_DATE = ?")
    	          .append(", @STUDY_DATE = ?")
    	          .append(", @NOTIFY_DATE = ?")
    	          .append(", @CUSTOMER_END_DATE = ?")
    	          .append(", @F_COST_AMT = ?")
    	          .append(", @NON_GOOD_QTY = ?")
    	          .append(", @SETTLE_MAN_CODE = ?")
    	          .append(", @RECEIVE_DATE = ?")
    	          .append(", @SETTLE_PLAN_DATE = ?")
    	          .append(", @AFTER_TWF_DATE = ?")
    	          .append(", @GBN_CODE = ?")
    	          .append(", @END_FLAG = ?")
    	          .append(", @PLANT_CODE = ?")
    	          .append(", @INCONGRUITY_FLAG = ?")
    	          .append(", @CAUSE_FLAG = ?")
    	          .append(", @REQ_ANSWER_STATUS_SCM = ?")
    	          .append(", @OPMAN_CODE = ?")
    	          .append(", @IUD = ?")
	      		  .append(", @FACTORY_CODE = ?");

    	String sql = sqlBuilder.toString();
    	log.info("Executing SQL: {}", sql);

    	// PreparedStatement 생성
    	PreparedStatement stmt = conn.prepareStatement(sql);

    	// 매개변수 바인딩
    	stmt.setString(1, sanitizeInput((String) jsonObject.get("EA_EXE_ID")));
    	stmt.setString(2, sanitizeInput((String) jsonObject.get("EABUS_NO")));
    	stmt.setString(3, sanitizeInput((String) jsonObject.get("OCCURED_CNT")));
    	stmt.setString(4, sanitizeInput((String) jsonObject.get("DEAL_WITH_CNT")));
    	stmt.setString(5, sanitizeInput((String) jsonObject.get("BLOCKADE_DATE")));
    	stmt.setString(6, sanitizeInput((String) jsonObject.get("INVESTIGATE_DATE")));
    	stmt.setString(7, sanitizeInput((String) jsonObject.get("DEAL_WITH_DATE")));
    	stmt.setString(8, sanitizeInput((String) jsonObject.get("ERROR_BLOCKING_DATE")));
    	stmt.setString(9, sanitizeInput((String) jsonObject.get("DOCU_WRIGHTING_DATE")));
    	stmt.setString(10, sanitizeInput((String) jsonObject.get("LP_AUDIT_DATE")));
    	stmt.setString(11, sanitizeInput((String) jsonObject.get("VALIDATE_DATE")));
    	stmt.setString(12, sanitizeInput((String) jsonObject.get("STUDY_DATE")));
    	stmt.setString(13, sanitizeInput((String) jsonObject.get("NOTIFY_DATE")));
    	stmt.setString(14, sanitizeInput((String) jsonObject.get("CUSTOMER_END_DATE")));
    	stmt.setString(15, sanitizeInput(String.valueOf(jsonObject.get("F_COST_AMT"))));
    	stmt.setString(16, sanitizeInput(String.valueOf(jsonObject.get("NON_GOOD_QTY"))));
    	stmt.setString(17, sanitizeInput((String) jsonObject.get("SETTLE_MAN_CODE")));
    	stmt.setString(18, sanitizeInput(formatDate(jsonObject.get("RECEIVE_DATE"))));
    	stmt.setString(19, sanitizeInput(formatDate(jsonObject.get("SETTLE_PLAN_DATE"))));
    	stmt.setString(20, sanitizeInput(formatDate(jsonObject.get("AFTER_TWF_DATE"))));
    	stmt.setString(21, sanitizeInput((String) jsonObject.get("GBN_CODE")));
    	stmt.setString(22, sanitizeInput((String) jsonObject.get("END_FLAG")));
    	stmt.setString(23, sanitizeInput((String) jsonObject.get("PLANT")));
    	stmt.setString(24, sanitizeInput((String) jsonObject.get("INCONGRUITY_FLAG")));
    	stmt.setString(25, sanitizeInput((String) jsonObject.get("CAUSE_FLAG")));
    	stmt.setString(26, sanitizeInput((String) jsonObject.get("REQ_ANSWER_STATUS_SCM")));
    	stmt.setString(27, sanitizeInput((String) jsonObject.get("OPMAN_CODE")));
    	stmt.setString(28, sanitizeInput((String) jsonObject.get("IUD")));
    	stmt.setString(29, sanitizeInput((String) jsonObject.get("FACTORY_CODE")));

        return stmt;
    }

    /**
     * 사용자 입력값을 정리합니다.
     */
    private String sanitizeInput(String input) {
        return (input == null) ? "" : input.trim().replace("'", "''");
    }

	private String formatDate(Object dateObject) {
	    if (dateObject == null) {
	        return ""; // 입력값이 null인 경우 빈 문자열 반환
	    }
	
	    String dateStr = String.valueOf(dateObject); // 입력 객체를 문자열로 변환
	    try {
	        // ISO 8601 형식의 날짜 문자열을 ZonedDateTime으로 파싱
	        ZonedDateTime utcDateTime = ZonedDateTime.parse(dateStr);
	
	        // UTC 시간대를 한국 시간대(UTC+9)로 변환
	        ZonedDateTime koreaDateTime = utcDateTime.withZoneSameInstant(ZoneId.of("Asia/Seoul"));
	
	        // 한국 시간대 기준으로 날짜(LocalDate) 추출
	        LocalDate koreaDate = koreaDateTime.toLocalDate();

	        // 날짜를 "yyyyMMdd" 형식으로 포맷
	        return koreaDate.format(DateTimeFormatter.ofPattern("yyyyMMdd"));
	    } catch (Exception e) {
            log.error("Error processing user data: {}", dateStr, e);
            throw e; // 중단하거나 로깅 후 계속 진행
	    }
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
