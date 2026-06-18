package com.CO.WCO700;

import java.io.IOException;
import java.io.PrintWriter;
import java.sql.Connection;
import java.sql.ResultSet;
import java.sql.ResultSetMetaData;
import java.sql.Statement;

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
@WebServlet("/com/CO/WCO700/jvWCO700_01_LIST")
public class jvWCO700_01_LIST extends HttpServlet {
	private static final long serialVersionUID = 1L;

	@Override
	public void service(ServletRequest request, ServletResponse response) throws ServletException, IOException {

	        String strSuccess = "true";
	        String strMsg = "";
	        String systemMsg = "";
 
			JSONArray itemList = new JSONArray();
		    JSONObject returnObject = new JSONObject(); // 리턴
			
		try {	

			request.setCharacterEncoding("UTF-8"); 		// UTF-8 로 인코딩해서 가져온다.
			ServletContext sc = this.getServletContext();

//			Class.forName(System.getProperty("db.driver")).newInstance();
//			conn = DriverManager.getConnection(System.getProperty("db.url"), System.getProperty("db.user"), System.getProperty("db.pass"));	// DBMS 사용자 암호
			
			Context initContext = new InitialContext();
            DataSource ds = (DataSource) initContext.lookup(sc.getInitParameter("jdbcRef"));

			String sql = "EXEC SP_WCO700_01_LIST" 
            + "\r\n" + "@ITEM_CODE='" 		+ sanitize(request.getParameter("ITEM_CODE")) 		+ "',"
            + "\r\n" + "@MATERIAL_NAME='" 	+ sanitize(request.getParameter("MATERIAL_NAME")) 	+ "',"
            + "\r\n" + "@MATERIAL_SPEC='" 	+ sanitize(request.getParameter("MATERIAL_SPEC")) 	+ "',"
            + "\r\n" + "@MATERIAL_FLAG='" 	+ sanitize(request.getParameter("MATERIAL_FLAG")) 	+ "',"
            + "\r\n" + "@PLANT_CODE='" 		+ sanitize(request.getParameter("PLANT_CODE")) 		+ "',"
            + "\r\n" + "@BOM_FLAG='" 		+ sanitize(request.getParameter("BOM_FLAG")) 		+ "',"
            + "\r\n" + "@ADD_FLAG='" 		+ sanitize(request.getParameter("ADD_FLAG")) 		+ "',"
            + "\r\n" + "@SEARCH_NAME='" 	+ sanitize(request.getParameter("SEARCH_NAME")) 	+ "'"
			;
			
			log.info(sql);
			
            try (Connection conn = ds.getConnection();
            	 Statement stmtRead = conn.createStatement();
            	 ResultSet rs = stmtRead.executeQuery(sql)) {

    			ResultSetMetaData rm = rs.getMetaData();
    			
    			while(rs.next())
    			{
    				JSONObject tempJson = new JSONObject();
    				for(int nCount=1 ; nCount <=  rm.getColumnCount() ; nCount++)
    				{
    					tempJson.put(rm.getColumnName(nCount), sanitize(rs.getString(rm.getColumnName(nCount))));
    				}
    				itemList.add(tempJson);
    			}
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
		returnObject.put("data", itemList);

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
