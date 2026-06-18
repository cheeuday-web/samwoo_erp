package com.MA.Cmn;

import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStream;
import java.io.InputStreamReader;
import java.io.PrintWriter;
import java.io.Reader;
import java.net.URL;
import java.net.URLConnection;
import java.nio.charset.Charset;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.ResultSetMetaData;
import java.sql.Statement;

import javax.naming.Context;
import javax.naming.InitialContext;
import javax.servlet.GenericServlet;
import javax.servlet.ServletContext;
import javax.servlet.ServletException;
import javax.servlet.ServletRequest;
import javax.servlet.ServletResponse;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.sql.DataSource;

import org.json.JSONObject;
import org.json.simple.JSONArray;

import com.GroupWare.W0001.jvFrmEA125_01_LIST2;
import com.etc.ResponseCode;

import lombok.extern.log4j.Log4j2;
@Log4j2
@WebServlet("/com/MA/Cmn/jvStoreFunction_GetTypeSeq")
public class jvStoreFunction_GetTypeSeq extends HttpServlet {
	private static final long serialVersionUID = 1L;

    @Override
    public void service(ServletRequest request, ServletResponse response) throws ServletException, IOException {
    	
        String strSuccess = "true";
        String strMsg = "";
        String systemMsg = "";
        
        JSONArray itemList = new JSONArray();
        JSONObject returnObject = new JSONObject();
        
        // DB 연결 및 자원 관리용 변수
        try (Connection conn = getConnection(request)) {
            try (
                PreparedStatement stmt = createPreparedStatement(conn, request);
                ResultSet rs = stmt.executeQuery()
            ) {
                ResultSetMetaData rm = rs.getMetaData();
                while (rs.next()) {
                    JSONObject tempJson = new JSONObject();
                    for (int i = 1; i <= rm.getColumnCount(); i++) {
                        tempJson.put(rm.getColumnName(i), rs.getString(i));
                    }
                    itemList.add(tempJson);
                }
            } catch (Exception e) {
                log.error("Error processing user data: {}", request, e);
                throw e; // 중단하거나 로깅 후 계속 진행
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
        // JSON 반환 객체 구성
        returnObject.put("success", strSuccess);
        returnObject.put("message", strMsg);
        returnObject.put("data", itemList);
        // 응답 출력
        response.setContentType("application/json; charset=UTF-8");
        try (PrintWriter out = response.getWriter()) {
            out.print(returnObject);
        }
    }
	
    /**
     * 데이터베이스 연결을 생성합니다.
     */
    private Connection getConnection(ServletRequest request) throws Exception {
        ServletContext sc = this.getServletContext();
        Context initContext = new InitialContext();
        DataSource ds = (DataSource) initContext.lookup(sc.getInitParameter("jdbcRef"));
        
		return ds.getConnection();
    }
    
    /**
     * PreparedStatement를 생성합니다.
     */
    private PreparedStatement createPreparedStatement(Connection conn, ServletRequest request) throws Exception {
        String sql = ""  
        		+ "\r\n" + "SELECT" 
        		+ "\r\n" + "        A.TYPE_SEQ AS CODE_ID"
        		+ "\r\n" + "    ,   A.TYPE_NAME AS CODE_NAME"
        		+ "\r\n" + "    ,   ISNULL(A.OPTIME, '') AS OPTIME"
        		+ "\r\n" + "FROM TCO114 AS A"
        		+ "\r\n" + "WHERE ISNULL(DELETE_FLAG, '0') <> '1'"
        		+ "\r\n" + "ORDER BY TYPE_SEQ"
        		;
        log.info("Executing SQL: {}", sql);
        
        PreparedStatement stmt = conn.prepareStatement(sql);
//        stmt.setString(1, sanitizeInput((String) request.getParameter("USER_ID")));
//        stmt.setString(2, sanitizeInput((String) request.getParameter("EA_EXE_ID")));
//        stmt.setString(3, sanitizeInput((String) request.getParameter("FROMDATE1")));
//        stmt.setString(4, sanitizeInput((String) request.getParameter("TODATE1")));
//        stmt.setString(5, sanitizeInput((String) request.getParameter("REG_NAME")));
//        stmt.setString(6, sanitizeInput((String) request.getParameter("CUSTOMER_NAME")));
//        stmt.setString(7, sanitizeInput((String) request.getParameter("MATERIAL_CODE")));
//        stmt.setString(8, sanitizeInput((String) request.getParameter("MATERIAL_NAME")));
//        stmt.setString(9, sanitizeInput((String) request.getParameter("EA_TITLE")));
//        stmt.setString(10, sanitizeInput((String) request.getParameter("EABUS_NO")));
//        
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
