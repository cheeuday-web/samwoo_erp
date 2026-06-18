package com.CO.WCO800;

import java.io.IOException;
import java.io.PrintWriter;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.ResultSetMetaData;
import java.sql.Statement;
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

import com.etc.Mail_TRAN_ERP;
import com.etc.ResponseCode;

import lombok.extern.log4j.Log4j2;

@Log4j2
@WebServlet("/com/CO/WCO800/jvWCO801_01_IUD")
public class jvWCO801_01_IUD extends HttpServlet {

	private static final long serialVersionUID = 1L;

	@SuppressWarnings({ "resource", "unchecked" })
	@Override
	public void service(ServletRequest request, ServletResponse response)throws ServletException, IOException {
			Connection conn = null;
			PreparedStatement stmt = null;
			Statement stmtRead = null;
			ResultSet rs = null;

			String strMsg			=	"";
			String systemMsg		=	"";
			String strSuccess		=	"true";

		    JSONObject returnObject = new JSONObject(); // 리턴
		try {	
			
			ServletContext sc = this.getServletContext();
			
			Class.forName(sc.getInitParameter("driver")).newInstance();
			conn = DriverManager.getConnection(
					sc.getInitParameter("url"), //JDBC URL
					sc.getInitParameter("username"),	// DBMS 사용자 아이디
					sc.getInitParameter("password"));	// DBMS 사용자 암호	
			
			request.setCharacterEncoding("UTF-8"); // UTF-8 로 인코딩해서 가져온다.

			conn.setAutoCommit(false);
			System.out.println("*jvWCO801_01_IUD*");
			System.out.println((String) request.getParameter("VO"));
			
			if (request.getParameter("VO") != null) {
				
				String data = (String) request.getParameter("VO");
				
				JSONParser parser = new JSONParser();
				Object object = parser.parse(data);
				JSONObject jsonObject = (JSONObject) object;
				
				String sql = "EXEC SP_WCO801_01_IUD " 	
						+"\r\n"  + "'" +  (String)jsonObject.get("SLIDE_NO").toString().replace("'", "''")	+	"'"
						+"\r\n"  + ",'" + (String)jsonObject.get("SLIDE_TITLE").toString().replace("'", "''")	+	"'"	
						+"\r\n"  + ",'" + (String)jsonObject.get("SLIDE_CNT").toString().replace("'", "''")	+	"'"
  						+"\r\n"  + ",'1'"
  						+"\r\n"  + ",'" + (String)jsonObject.get("EMPLOYEE_NO").toString().replace("'", "''") + "'"
  		  				+"\r\n"  + ",''"
		  				+"\r\n"  + ",'" + (String)jsonObject.get("IUD")	+	"'";
				log.info(sql);

				stmt = conn.prepareStatement(sql);
				stmt.executeUpdate();

			}

			conn.commit(); 
			
		} catch (Exception e) {
			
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
