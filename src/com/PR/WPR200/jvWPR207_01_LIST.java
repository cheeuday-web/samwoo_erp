package com.PR.WPR200;

import java.io.IOException;
import java.io.PrintWriter;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.ResultSetMetaData;
import java.sql.Statement;

import javax.servlet.ServletContext;
import javax.servlet.ServletException;
import javax.servlet.ServletRequest;
import javax.servlet.ServletResponse;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;

import org.json.simple.JSONArray;
import org.json.simple.JSONObject;

import com.etc.ResponseCode;

import lombok.extern.log4j.Log4j2;

@Log4j2
@WebServlet("/com/PR/WPR200/jvWPR207_01_LIST")
public class jvWPR207_01_LIST extends HttpServlet {

	private static final long serialVersionUID = 1L;

	@Override
	public void service(ServletRequest request, ServletResponse response) throws ServletException, IOException {
		
	    String strMsg			=	"";
		String systemMsg		=	"";
		String strSuccess		=	"true";

		JSONObject returnObject = new JSONObject(); // 리턴
		JSONArray itemList = new JSONArray();
		
		Connection conn = null;
		PreparedStatement stmt = null;
		Statement stmtRead = null;
		ResultSet rs = null;
		    
		try {	
			
			ServletContext sc = this.getServletContext();
			
			Class.forName(sc.getInitParameter("driver")).newInstance();
			conn = DriverManager.getConnection(
					sc.getInitParameter("url"), 			// JDBC URL
					sc.getInitParameter("username"),		// DBMS 사용자 아이디
					sc.getInitParameter("password"));		// DBMS 사용자 암호	
			request.setCharacterEncoding("UTF-8"); 			// UTF-8 로 인코딩해서 가져온다.

			String sql = "EXEC SP_WPR207_01_LIST"
			+ "\r\n"  + "@FACTORY_CODE='" 				+ (String)request.getParameter("FACTORY_CODE").toString().trim().replace("'", "''") 		+ "'," 
			+ "\r\n"  + "@FROM_DATE='" 					+ (String)request.getParameter("FROM_DATE").toString().trim().replace("'", "''") 			+ "'," 
			+ "\r\n"  + "@TO_DATE='" 					+ (String)request.getParameter("TO_DATE").toString().trim().replace("'", "''") 				+ "'," 
			+ "\r\n"  + "@SEARCH_NAME='" 				+ (String)request.getParameter("SEARCH_NAME").toString().trim().replace("'", "''") 			+ "',"
			+ "\r\n"  + "@SEARCH_NAME_MATERIAL='" 		+ (String)request.getParameter("SEARCH_NAME_MATERIAL").toString().trim().replace("'", "''") + "',"
			+ "\r\n"  + "@OUTORDER_NO='" 				+ (String)request.getParameter("OUTORDER_NO").toString().trim().replace("'", "''") 			+ "',"
			+ "\r\n"  + "@INPUT_NO='"	 				+ (String)request.getParameter("INPUT_NO").toString().trim().replace("'", "''") 			+ "',"
			+ "\r\n"  + "@ORDER_NO='"	 				+ (String)request.getParameter("ORDER_NO").toString().trim().replace("'", "''") 			+ "',"
			+ "\r\n"  + "@PLANT_CODE='" 				+ (String)request.getParameter("PLANT_CODE").toString().trim().replace("'", "''") 			+ "'," 
			+ "\r\n"  + "@MAT_FLAG='" 					+ (String)request.getParameter("MAT_FLAG").toString().trim().replace("'", "''") 			+ "',"
			+ "\r\n"  + "@USR_ID='" 					+ (String)request.getParameter("USR_ID").toString().trim().replace("'", "''") 				+ "'"
			;

			log.info(sql);

			stmtRead = conn.createStatement();
			rs = stmtRead.executeQuery(sql);
			
			ResultSetMetaData rm = rs.getMetaData();

			while(rs.next())
			{
				JSONObject tempJson = new JSONObject();
				for(int nCount=1 ; nCount <=  rm.getColumnCount() ; nCount++)
				{
					tempJson.put(rm.getColumnName(nCount), rs.getString(rm.getColumnName(nCount)));
				}
				itemList.add(tempJson);
			}
			
		} catch (Exception e) {
            log.error("Error occurred: ", e);
			
			try {if(conn != null){conn.rollback();}} 
			catch (Exception exConn) {}
			
			strSuccess = "false";
			systemMsg =  e.toString();

			if(systemMsg.contains(":") == true){
				String string[] = systemMsg.split(":");
				strMsg = string[1];
			} else {
				strMsg = systemMsg;
			}
			
			if (systemMsg.contains("NullPointerException") == true) {
				strMsg = ResponseCode.SYSTEM_ERROR.getMessage() + strMsg;
			} else if (systemMsg.contains("SQLServerException") == true) {
				strMsg = ResponseCode.SQL_SERVER_ERROR.getMessage() + strMsg;
			} else if (systemMsg.contains("JCoException") == true) {
				strMsg = ResponseCode.JCO_ERROR.getMessage() + strMsg + systemMsg.split(":")[2];
			} else if (systemMsg.contains("JCoRuntimeException") == true) {
				strMsg = ResponseCode.JCO_ERROR.getMessage() + strMsg + systemMsg.split(":")[2];
			}
			
		} finally {
			try {if(rs != null){rs.close();}} catch (Exception exRs) {}
			try {if(stmt != null){stmt.close();}} catch (Exception exStmt) {}
			try {if(stmtRead != null){stmtRead.close();}} catch (Exception exStmt) {}
			try {if(conn != null){conn.close();}} catch (Exception exConn) {}
		}

		returnObject.put("success", strSuccess);
		returnObject.put("message", strMsg);
		returnObject.put("data", itemList);

		response.setContentType("text/html; charset=UTF-8");
        PrintWriter out = response.getWriter();
		out.print(returnObject);
		out.flush();
		out.close();
	}
}