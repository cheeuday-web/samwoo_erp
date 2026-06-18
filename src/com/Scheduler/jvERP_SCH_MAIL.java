package com.Scheduler;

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

import org.json.simple.JSONArray;
import org.json.simple.JSONObject;

import com.etc.ResponseCode;
import com.util.formatTime;

import lombok.extern.log4j.Log4j2;

@Log4j2
@WebServlet("/com/Scheduler/jvERP_SCH_MAIL")
public class jvERP_SCH_MAIL extends HttpServlet {

	private static final long serialVersionUID = 1L;

	@Override
	public void service(ServletRequest request, ServletResponse response) throws ServletException, IOException {
		Connection conn = null;
		PreparedStatement stmt = null;
		Statement stmtRead = null;
		ResultSet rs = null;

		long StartTime = System.currentTimeMillis();
		
		String strMsg = "";
		String systemMsg = "";
		String strSuccess = "true";

		JSONArray itemList = new JSONArray();
		JSONObject returnObject = new JSONObject(); // 리턴

		try {

			ServletContext sc = this.getServletContext();

			Class.forName(sc.getInitParameter("driver")).newInstance();
			conn = DriverManager.getConnection(sc.getInitParameter("url"), // JDBC URL
					sc.getInitParameter("username"), // DBMS 사용자 아이디
					sc.getInitParameter("password")); // DBMS 사용자 암호
			request.setCharacterEncoding("UTF-8"); // UTF-8 로 인코딩해서 가져온다.

			conn.setAutoCommit(false);

			String sql = "EXEC SP_WEB_FUNCTION_SEND_EMAIL";

			log.info(sql);

			stmt = conn.prepareStatement(sql);
			stmt.executeUpdate();
			
			sql = "EXEC SP_WCO401_02_IUD"
			+ "\r\n"  + "@SYS_ID='" 						+ (String)request.getParameter("SYS_ID").toString().replace("'", "''") 				+ "'," 
			+ "\r\n"  + "@JOB_NM='" 						+ "jvERP_SCH_MAIL" 																	+ "'," 
			+ "\r\n"  + "@SCHE_BGN_T ='" 					+ new formatTime().formatTime(StartTime)											+ "'," 
			+ "\r\n"  + "@SCHE_END_T ='" 					+ new formatTime().formatTime(System.currentTimeMillis())							+ "'," 
			+ "\r\n"  + "@STATUS =" 						+ strSuccess 																		+ "," 
			+ "\r\n"  + "@RESULT_MSG='" 					+ strMsg 																			+ "',"
			+ "\r\n"  + "@RES_TIME='" 						+ (System.currentTimeMillis() - StartTime)/1000.0f 									+ "'"
			;

			log.info(sql);

			stmt = conn.prepareStatement(sql);
			stmt.executeUpdate();

			conn.commit();

		} catch (Exception e) {

			try {
				if (conn != null) {
					conn.rollback();
				}
			} catch (Exception exConn) {
			}

			strSuccess = "false";
			systemMsg = e.toString();

			if (systemMsg.contains(":") == true) {
				String string[] = systemMsg.split(":");
				strMsg = string[1];
			} else {
				strMsg = systemMsg;
			}

			if (systemMsg.contains("NullPointerException") == true) {
				strMsg = ResponseCode.SYSTEM_ERROR.getMessage() + strMsg;
			} else if (systemMsg.contains("SQLServerException") == true) {
				strMsg = ResponseCode.SQL_SERVER_ERROR.getMessage() + strMsg;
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
