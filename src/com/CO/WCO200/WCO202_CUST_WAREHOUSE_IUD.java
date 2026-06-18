package com.CO.WCO200;

import java.io.IOException;
import java.io.PrintWriter;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.ResultSetMetaData;
import java.sql.SQLWarning;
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

import com.etc.ResponseCode;

import lombok.extern.log4j.Log4j2;

@Log4j2
@WebServlet("/com/CO/WCO200/WCO202_CUST_WAREHOUSE_IUD")
public class WCO202_CUST_WAREHOUSE_IUD extends HttpServlet {

	private static final long serialVersionUID = 1L;

	@Override
	public void service(ServletRequest request, ServletResponse response)throws ServletException, IOException {
		Connection conn = null;
		PreparedStatement stmt = null;
		Statement stmtRead = null;
		ResultSet rs = null;

		String strMsg		=	"";
		String strSuccess	=	"true";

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
			
			if (request.getParameter("data") != null) {
				
				String data = (String) request.getParameter("data");

				
				JSONParser parser = new JSONParser();
				Object object = parser.parse(data);
				JSONObject jsonObject = (JSONObject) object;
				
				String sql = "EXEC [SP_WCO202_CUST_WAREHOUSE_IUD]" 
				+ "\r\n" + "@WAREHOUSE_CODE = '" + (String)jsonObject.get("WAREHOUSE_CODE").toString().replace("'", "''") 			+ 	"'"
				+ "\r\n" + ", @WAREHOUSE_NAME = '" + (String)jsonObject.get("WAREHOUSE_NAME").toString().replace("'", "''") 			+ 	"'"

				;
				
				System.out.println(sql);
				stmt = conn.prepareStatement(sql);
				stmt.executeUpdate();
				
				//SQL RAISERROR 메세지 출력.
				SQLWarning warning = stmt.getWarnings();
				while (warning != null) {
				    System.out.println("SQL Warning: " + warning.getMessage());
				    warning = warning.getNextWarning();
				}
				stmt.clearWarnings();
				
//				ResultSetMetaData rm = rs.getMetaData();

//				while(rs.next())
//				{
//					returnObject.put("CUSTOMER_CODE", rs.getString("CUSTOMER_CODE"));
//				}
			}
			
			conn.commit(); 
			
		} catch (Exception e) {
			try {if(conn != null){conn.rollback();}} 
			catch (Exception exConn) {}
			
			/*여기에 오류처리내용 코딩*/			
		    strSuccess = "false";
		    strMsg = e.getMessage();   // ⭐ RAISERROR 메시지
		    
			try {
				if(conn != null) {
					conn.rollback();
				}
			}catch(Exception exConn){
				exConn.printStackTrace();
			}			
//			strSuccess = "false";
//			strMsg =  e.toString() ;
//			if(strMsg.contains(":") == true){
//				String string[] = strMsg.split(":");
//				strMsg = string[1];
//			}
//			strMsg = ResponseCode.SYSTEM_ERROR.getMessage() + strMsg;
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
