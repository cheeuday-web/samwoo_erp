package com.CO.WCO700;

import java.io.IOException;
import java.io.PrintWriter;
import java.sql.Connection;
import java.sql.ResultSet;
import java.sql.ResultSetMetaData;
import java.sql.Statement;
import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.time.format.DateTimeParseException;

import javax.naming.Context;
import javax.naming.InitialContext;
import javax.servlet.ServletContext;
import javax.servlet.ServletException;
import javax.servlet.ServletRequest;
import javax.servlet.ServletResponse;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.sql.DataSource;

import org.json.simple.JSONArray;
import org.json.simple.JSONObject;

import com.etc.ResponseCode;

import lombok.extern.log4j.Log4j2;

@Log4j2
@WebServlet("/com/CO/WCO700/jvWCO701_01_LIST")
public class jvWCO701_01_LIST extends HttpServlet {
	private static final long serialVersionUID = 1L;

	@Override
	public void service(ServletRequest request, ServletResponse response) throws ServletException, IOException {

        String strSuccess = "true";
        String strMsg = "";
        String systemMsg = "";

	    JSONObject returnObject = new JSONObject(); // 리턴
		JSONObject returnList = new JSONObject();
			
		try {	

			ServletContext sc = this.getServletContext();
			
			request.setCharacterEncoding("UTF-8"); 		// UTF-8 로 인코딩해서 가져온다.
			
			Context initContext = new InitialContext();
            DataSource ds = (DataSource) initContext.lookup(sc.getInitParameter("jdbcRef"));
            
            String sql = "EXEC SP_WCO701_01_HEADER_LIST"
            ;
			
			log.info(sql);
			
            try (Connection conn = ds.getConnection();
            	 Statement stmtRead = conn.createStatement();
            	 ResultSet rs = stmtRead.executeQuery(sql)) {

    			ResultSetMetaData rm = rs.getMetaData();
    			
    			JSONArray itemList = new JSONArray();
    			while(rs.next())
    			{
    				JSONObject tempJson = new JSONObject();
    				for(int nCount=1 ; nCount <=  rm.getColumnCount() ; nCount++)
    				{
    					tempJson.put(rm.getColumnName(nCount), sanitize(rs.getString(rm.getColumnName(nCount))));
    				}
    				itemList.add(tempJson);
    			}

    			returnList.put("headerData", itemList);
            }

			sql = "EXEC SP_WCO701_01_LIST"
            + "\r\n" + "@PLAN_S_DATE='" 	+ convertToYYYYMMDD(request.getParameter("PLAN_S_DATE")) 	+ "',"
            + "\r\n" + "@PLAN_E_DATE='" 	+ convertToYYYYMMDD(request.getParameter("PLAN_E_DATE")) 	+ "',"
            + "\r\n" + "@EXE_S_DATE='" 		+ convertToYYYYMMDD(request.getParameter("EXE_S_DATE")) 	+ "',"
            + "\r\n" + "@EXE_E_DATE='" 		+ convertToYYYYMMDD(request.getParameter("EXE_E_DATE")) 	+ "',"
            + "\r\n" + "@MATERIAL_FLAG='" 	+ sanitize(request.getParameter("MATERIAL_FLAG")) 			+ "',"
            + "\r\n" + "@PLANT_CODE='" 		+ sanitize(request.getParameter("PLANT_CODE")) 				+ "',"
            + "\r\n" + "@NOT_PURE_FLAG='" 	+ sanitize(request.getParameter("NOT_PURE_FLAG")) 			+ "',"
            + "\r\n" + "@BOM_FLAG='" 		+ sanitize(request.getParameter("BOM_FLAG")) 				+ "',"
            + "\r\n" + "@SEARCH_NAME='" 	+ sanitize(request.getParameter("SEARCH_NAME")) 			+ "'"
            ;
			
			log.info(sql);
			
            try (Connection conn = ds.getConnection();
            	 Statement stmtRead = conn.createStatement();
            	 ResultSet rs = stmtRead.executeQuery(sql)) {

    			ResultSetMetaData rm = rs.getMetaData();
    			
    			JSONArray itemList = new JSONArray();
    			while(rs.next())
    			{
    				JSONObject tempJson = new JSONObject();
    				for(int nCount=1 ; nCount <=  rm.getColumnCount() ; nCount++)
    				{
    					tempJson.put(rm.getColumnName(nCount), sanitize(rs.getString(rm.getColumnName(nCount))));
    				}
    				itemList.add(tempJson);
    			}

    			returnList.put("subData", itemList);
            }
			
		} catch (Exception e) {
            strSuccess = "false";
            systemMsg = e.getMessage();

			if(systemMsg.contains(":") == true){
				String string[] = systemMsg.split(":");
				systemMsg = string[1];
			}
			
            strMsg = extractErrorMessage(e, systemMsg);
            log.error("Error occurred: ", e);
		}

		returnObject.put("success", strSuccess);
		returnObject.put("message", strMsg);
		returnObject.put("data", returnList);

        response.setContentType("application/json; charset=UTF-8");
        try (PrintWriter out = response.getWriter()) {
            out.print(returnObject);
            out.flush();
        }
	}

    // SQL 인젝션 방지 및 특수 문자 처리
    private String sanitize(String input) {
        return input == null ? "" : input.trim().replace("'", "''");
    }
    
    /**
     * 날짜 문자열을 'YYYYMMDD' 형식으로 변환 (Java 8 이상)
     * @param dateTimeStr 변환할 날짜 문자열
     * @return 8자리 날짜 문자열
     */
    private String convertToYYYYMMDD(String dateTimeStr) {
        if (dateTimeStr == null || dateTimeStr.trim().isEmpty()) {
            return "";
        }
        
        try {
            // 날짜 부분만 추출
            String datePart;
            if (dateTimeStr.contains("T")) {
                datePart = dateTimeStr.split("T")[0];
            } else if (dateTimeStr.contains(" ")) {
                datePart = dateTimeStr.split(" ")[0];
            } else {
                datePart = dateTimeStr;
            }
            
            // 날짜 파싱 및 변환
            LocalDate date = LocalDate.parse(datePart);
            return date.format(DateTimeFormatter.ofPattern("yyyyMMdd"));
        } catch (DateTimeParseException e) {
            log.error("날짜 파싱 오류: " + dateTimeStr, e);
            return "";
        } catch (Exception e) {
            log.error("날짜 형식 변환 오류: " + dateTimeStr, e);
            return "";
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
