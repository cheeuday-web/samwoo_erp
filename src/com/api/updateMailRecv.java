package com.api;

import java.io.IOException;
import java.io.PrintWriter;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.Statement;

import javax.servlet.ServletContext;
import javax.servlet.ServletException;
import javax.servlet.ServletRequest;
import javax.servlet.ServletResponse;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;

import org.json.simple.JSONObject;

import com.etc.ResponseCode;

import lombok.extern.log4j.Log4j2;

@Log4j2
@WebServlet("/com/api/updateMailRecv")
public class updateMailRecv extends HttpServlet {
	private static final long serialVersionUID = 1L;

    String strMsg			= "";
	String systemMsg		= "";
	String strSuccess		= "true";
	
	@Override
	public void service(ServletRequest request, ServletResponse response) throws ServletException, IOException {
		Connection conn = null;
		PreparedStatement stmt = null;
		Statement stmtRead = null;
		ResultSet rs = null;

	    JSONObject returnObject = new JSONObject(); // 리턴
		
		try {
			request.setCharacterEncoding("UTF-8"); 
			
			ServletContext sc = this.getServletContext();
			
			Class.forName(sc.getInitParameter("driver")).newInstance();
			conn = DriverManager.getConnection(
					sc.getInitParameter("url"), 
					sc.getInitParameter("username"),	
					sc.getInitParameter("password"));	

			conn.setAutoCommit(false); 
			
			String sql  = "EXEC SP_WEB_STORE_FUNCTION_UPDATE_MAIL_RECV" 
			+ "\r\n"  + "@SYS_ID='" 					+ "TEST" 																			+ "'," 
			+ "\r\n"  + "@COMP_CD='" 					+ "C100"					 														+ "',"
			+ "\r\n"  + "@EMAIL_SEQ=" 					+ request.getParameter("mailSeq")													+ "," 
			+ "\r\n"  + "@OPMAN_CODE='" 				+ "ERP_SYSTEM"																		+ "'," 
			+ "\r\n"  + "@IUD='" 						+ "U" 																				+ "'"
			;

			log.info(sql);

			stmt = conn.prepareStatement(sql);
			stmt.executeUpdate();

			conn.commit();
			
		} catch (Exception e) {
//			throw new ServletException(e);
			log.info(e);
			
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

		response.setContentType("text/html; charset=UTF-8");
        PrintWriter out = response.getWriter();
		out.print(returnObject);
		out.flush();
		out.close();
	}
}