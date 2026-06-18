package com.HR.WHR200;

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
@WebServlet("/com/HR/WHR200/jvWHR206_01_LIST")
public class jvWHR206_01_LIST extends HttpServlet {
	private static final long serialVersionUID = 1L;

	@Override
	public void service(ServletRequest request, ServletResponse response) 	throws ServletException, IOException {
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
			
			response.setContentType("text/html; charset=UTF-8");
			
			request.setCharacterEncoding("UTF-8"); 

			String FACTORY_CODE = request.getParameter("FACTORY_CODE");
			String OUTCUST_CODE = request.getParameter("OUTCUST_CODE");
			String TOTAL_SEARCH = request.getParameter("TOTAL_SEARCH").trim().replace("'", "''");
			String CHECK_01 = request.getParameter("CHECK_01");
			String CHECK_02 = request.getParameter("CHECK_02");
			String JOINDATE_FROM = request.getParameter("JOINDATE_FROM");
			String JOINDATE_TO = request.getParameter("JOINDATE_TO");
			String RETIREDATE_FROM = request.getParameter("RETIREDATE_FROM");
			String RETIREDATE_TO = request.getParameter("RETIREDATE_TO");
			String STANDARD_DATE = request.getParameter("STANDARD_DATE");
			
			String sql = "EXEC SP_WHR206_01_LIST"
			+ "\r\n"  + "@FACTORY_CODE='" 		+ (String)request.getParameter("FACTORY_CODE").toString().trim().replace("'", "''") 	+ "'," 
			+ "\r\n"  + "@OUTCUST_CODE='" 		+ (String)request.getParameter("OUTCUST_CODE").toString().trim().replace("'", "''") 	+ "',"   
			+ "\r\n"  + "@TOTAL_SEARCH='" 		+ (String)request.getParameter("TOTAL_SEARCH").toString().trim().replace("'", "''") 	+ "'," 
			+ "\r\n"  + "@EMPLU_GBN='" 			+ (String)request.getParameter("EMPLU_GBN").toString().trim().replace("'", "''") 		+ "',"   
//			+ "\r\n"  + "@CHECK_02='" 			+ (String)request.getParameter("CHECK_02").toString().trim().replace("'", "''") 		+ "',"   
			+ "\r\n"  + "@JOINDATE_FROM='" 		+ (String)request.getParameter("JOINDATE_FROM").toString().trim().replace("'", "''") 	+ "'," 
			+ "\r\n"  + "@JOINDATE_TO='" 		+ (String)request.getParameter("JOINDATE_TO").toString().trim().replace("'", "''") 		+ "',"   
			+ "\r\n"  + "@RETIREDATE_FROM='" 	+ (String)request.getParameter("RETIREDATE_FROM").toString().trim().replace("'", "''") 	+ "',"   
			+ "\r\n"  + "@RETIREDATE_TO='" 		+ (String)request.getParameter("RETIREDATE_TO").toString().trim().replace("'", "''") 	+ "'," 
			+ "\r\n"  + "@STANDARD_DATE='" 		+ (String)request.getParameter("STANDARD_DATE").toString().trim().replace("'", "''") 	+ "'"  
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
			throw new ServletException(e);
			
//			try {if(conn != null){conn.rollback();}} 
//			catch (Exception exConn) {}
//			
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
		returnObject.put("data", itemList);

		response.setContentType("text/html; charset=UTF-8");
        PrintWriter out = response.getWriter();
		out.print(returnObject);
		out.flush();
		out.close();
	}
}
