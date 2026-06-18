package com.GroupWare.W0004;

import java.io.IOException;
import java.io.PrintWriter;
import java.sql.Connection;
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
import javax.sql.DataSource;

import org.json.simple.JSONArray;
import org.json.simple.JSONObject;

import com.etc.ResponseCode;

import lombok.extern.log4j.Log4j2;

@Log4j2
@WebServlet("/com/GroupWare/W0004/jvFrmEA104_10_Window_LIST")
public class jvFrmEA104_10_Window_LIST extends GenericServlet {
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
			
			Context initContext = new InitialContext();
            DataSource ds = (DataSource) initContext.lookup(sc.getInitParameter("jdbcRef"));
            
			conn = ds.getConnection();
			
			request.setCharacterEncoding("UTF-8"); 
			
			String sql = "";
			if (request.getParameter("SEARCH_GUBUN") == "01" || request.getParameter("SEARCH_GUBUN").equals("01")) {

				sql = "EXEC SP_WEB_FrmEA104_10_Window_01_LIST"
				+ "\r\n"  + "@ACDNAME='" 				+ (String)request.getParameter("ACDNAME").toString().trim().replace("'", "''") 			+ "'," 
				+ "\r\n"  + "@WORDSEARCH='" 			+ (String)request.getParameter("WORDSEARCH").toString().trim().replace("'", "''") 		+ "'," 
				+ "\r\n"  + "@NAME='" 					+ (String)request.getParameter("NAME").toString().trim().replace("'", "''") 			+ "'," 
				+ "\r\n"  + "@CHECK_FLAG='" 			+ (String)request.getParameter("CHECK_FLAG").toString().trim().replace("'", "''") 		+ "'," 
				+ "\r\n"  + "@EMPLOYEE_NO='" 			+ (String)request.getParameter("EMPLOYEE_NO").toString().trim().replace("'", "''") 		+ "'"
				;
			} else if (request.getParameter("SEARCH_GUBUN") == "03" || request.getParameter("SEARCH_GUBUN").equals("03")) {

				sql = "EXEC SP_WEB_FrmEA104_10_Window_03_LIST"
				+ "\r\n"  + "@EMPLOYEE_NO='" 			+ (String)request.getParameter("EMPLOYEE_NO").toString().trim().replace("'", "''") 		+ "'"
				;
			} else {

				sql = "EXEC SP_WEB_FrmEA104_10_Window_02_LIST"
				+ "\r\n"  + "@ACDNAME='" 				+ (String)request.getParameter("ACDNAME").toString().trim().replace("'", "''") 			+ "'," 
				+ "\r\n"  + "@WORDSEARCH='" 			+ (String)request.getParameter("WORDSEARCH").toString().trim().replace("'", "''") 		+ "'," 
				+ "\r\n"  + "@NAME='" 					+ (String)request.getParameter("NAME").toString().trim().replace("'", "''") 			+ "'," 
				+ "\r\n"  + "@CHECK_FLAG='" 			+ (String)request.getParameter("CHECK_FLAG").toString().trim().replace("'", "''") 		+ "'," 
				+ "\r\n"  + "@EMPLOYEE_NO='" 			+ (String)request.getParameter("EMPLOYEE_NO").toString().trim().replace("'", "''") 		+ "'"
				;
			}

			log.info(sql);

			stmtRead = conn.createStatement();
			rs = stmtRead.executeQuery(sql);
			
			ResultSetMetaData rm = rs.getMetaData();
			
			System.out.println(sql);
			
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
		returnObject.put("data", itemList);

		response.setContentType("text/html; charset=UTF-8");
        PrintWriter out = response.getWriter();
		out.print(returnObject);
		out.flush();
		out.close();
	}
}
