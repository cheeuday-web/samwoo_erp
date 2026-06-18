package com.HR.WHR100;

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
@WebServlet("/com/HR/WHR100/jvWHR101_01_LIST")
public class jvWHR101_01_LIST extends HttpServlet {
	private static final long serialVersionUID = 1L;


	@Override
	public void service(ServletRequest request, ServletResponse response) throws ServletException, IOException {
			Connection conn = null;
			PreparedStatement stmt = null;
			Statement stmtRead = null;
			ResultSet rs = null;
	
			String strMsg			=	"";
			String systemMsg		=	"";
			String strSuccess		=	"true";
	
			JSONArray itemList = new JSONArray();
		    JSONObject returnObject = new JSONObject(); // 리턴
			
		try {	
			
			ServletContext sc = this.getServletContext();
			
			Class.forName(sc.getInitParameter("driver")).newInstance();
			conn = DriverManager.getConnection(
					sc.getInitParameter("url"), //JDBC URL
					sc.getInitParameter("username"),	// DBMS 사용자 아이디
					sc.getInitParameter("password"));	// DBMS 사용자 암호	
			
			request.setCharacterEncoding("UTF-8"); 
			
			String BASE_NAME = request.getParameter("BASE_NAME").trim().replace("'", "''");
			String DEPARTMENT_CODE = request.getParameter("DEPARTMENT_CODE");
			if (DEPARTMENT_CODE.equals("root")) {
				DEPARTMENT_CODE = "";
			}
			String DEPARTMENT_NAME = request.getParameter("DEPARTMENT_NAME").trim().replace("'", "''");
			String LEVEL_CODE = "";
			if (request.getParameter("LEVEL_CODE") != null) {
				LEVEL_CODE = request.getParameter("LEVEL_CODE");
			}
			String EMPLOYEE_NAME = "";
			if (request.getParameter("EMPLOYEE_NAME") != null) {
				EMPLOYEE_NAME = request.getParameter("EMPLOYEE_NAME").trim().replace("'", "''");
			}
			
			String CHECK_01 = request.getParameter("CHECK_01");
			String CHECK_02 = request.getParameter("CHECK_02");
			
			String EMPLOYEE_NO = "";
			if (request.getParameter("EMPLOYEE_NO") != null) {
				EMPLOYEE_NO = request.getParameter("EMPLOYEE_NO").trim().replace("'", "''");
			}

			String sql = "EXEC SP_WHR101_01_LIST"
			+ "'" + BASE_NAME + "'"
			+ ",'" + DEPARTMENT_CODE  + "'"
			+ ",'" + DEPARTMENT_NAME  + "'"
			+ ",'" + LEVEL_CODE  + "'"
			+ ",'" + EMPLOYEE_NAME	  + "'"
			+ ",'" + CHECK_01  + "'"
			+ ",'" + CHECK_02  + "'"
			+ ",'" + EMPLOYEE_NO  + "'";
			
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
//			throw new ServletException(e);
			
			try {if(conn != null){conn.rollback();}} 
			catch (Exception exConn) {}
			
			strSuccess = "false";
			strMsg =  e.toString() ;
			if(strMsg.contains(":") == true){
				String string[] = strMsg.split(":");
				strMsg = string[1];
			}
			
			strMsg = ResponseCode.SYSTEM_ERROR.getMessage() + strMsg;
			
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
