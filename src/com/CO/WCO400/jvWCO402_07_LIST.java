package com.CO.WCO400;

import java.io.IOException;
import java.io.PrintWriter;
import java.sql.Connection;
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
import javax.sql.DataSource;

import org.json.simple.JSONArray;
import org.json.simple.JSONObject;

import com.etc.ResponseCode;

import lombok.extern.log4j.Log4j2;

@Log4j2
@WebServlet("/com/CO/WCO400/jvWCO402_07_LIST")
public class jvWCO402_07_LIST extends GenericServlet {
	private static final long serialVersionUID = 1L;

	@Override
	public void service(ServletRequest request, ServletResponse response) throws ServletException, IOException {
			Connection conn = null;

			String strMsg = "";
			String systemMsg = "";
			String strSuccess = "true";

			JSONArray itemList = new JSONArray();
		    JSONObject returnObject = new JSONObject(); // 리턴

			request.setCharacterEncoding("UTF-8"); // UTF-8 로 인코딩해서 가져온다.
			
			ServletContext sc = this.getServletContext();
			
		try {	
            conn = getConnection(request, sc);
			
			String sql = "EXEC SP_WCO402_PR_LIST"
			+ "\r\n"  + "@FROM_DATE='" + (String)request.getParameter("FROM_DATE").toString().trim().replace("'", "''") + "'" 
			;
            
            log.info(sql);
            
            try (Statement stmtRead = conn.createStatement();
                ResultSet rs = stmtRead.executeQuery(sql)) {

            	ResultSetMetaData rm = rs.getMetaData();
               
            	while(rs.next())
               	{
                   JSONObject tempJson = new JSONObject();
                   for(int nCount=1 ; nCount <=  rm.getColumnCount() ; nCount++)
                   {
                       tempJson.put(rm.getColumnName(nCount), sanitizeInput(rs.getString(rm.getColumnName(nCount))));
                   }
                   itemList.add(tempJson);
           		}
            }
			
		} catch (Exception e) {

			log.error("Error occurred: ", e);

			// 예외 처리 및 롤백
			strSuccess = "false";
			systemMsg = e.toString();

			if (conn != null) {
				try {
					conn.rollback(); // 롤백
				} catch (Exception rollbackEx) {
					systemMsg += " | Rollback failed: " + rollbackEx.toString();
				}
			}

			if (systemMsg.contains(":")) {
				String string[] = systemMsg.split(":");
				systemMsg = string[1];
			}

			strMsg = extractErrorMessage(e, systemMsg);
			
		} finally {
			try {if (conn != null) conn.close();} catch(Exception e) {}
		}

		// 응답 생성
		returnObject.put("success", strSuccess);
		returnObject.put("message", strMsg);
		returnObject.put("data", itemList);

		response.setContentType("text/html; charset=UTF-8");
		try (PrintWriter out = response.getWriter()) {
			out.print(returnObject);
			out.flush();
		}
	}

    private Connection getConnection(ServletRequest request, ServletContext sc) throws Exception {

		Context initContext = new InitialContext();
		DataSource ds = (DataSource) initContext.lookup(sc.getInitParameter("jdbcRef"));

		return ds.getConnection();
	}
	
	private String sanitizeInput(Object input) {
		return (input == null) ? "" : input.toString().trim().replace("'", "''");
	}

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
