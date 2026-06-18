package com.SA.WSA300;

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
@WebServlet("/com/SA/WSA300/jvWSA306_01_LIST")
public class jvWSA306_01_LIST extends HttpServlet {
	private static final long serialVersionUID = 1L;

	@Override
	public void service(ServletRequest request, ServletResponse response)
			throws ServletException, IOException {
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

			
			String ENG_VERSION = "";
			if(request.getParameter("ENG_VERSION").equals("true")) {
				ENG_VERSION = "1";
			}
			
			
			String sql = "EXEC SP_WSA306_01_LIST"
			+ "\r\n"  + "@ESTIMATE_DATE_FROM='" + (String)request.getParameter("ESTIMATE_DATE_FROM").toString().trim().replace("'", "''") 	+ "'," 
			+ "\r\n"  + "@ESTIMATE_DATE_TO='" 	+ (String)request.getParameter("ESTIMATE_DATE_TO").toString().trim().replace("'", "''") 	+ "'," 
			+ "\r\n"  + "@EST_APP_DATE_FROM='" 	+ (String)request.getParameter("EST_APP_DATE_FROM").toString().trim().replace("'", "''") 	+ "'," 
			+ "\r\n"  + "@EST_APP_DATE_TO='" 	+ (String)request.getParameter("EST_APP_DATE_TO").toString().trim().replace("'", "''") 		+ "'," 
			+ "\r\n"  + "@CUSTOMER_NAME='" 		+ (String)request.getParameter("CUSTOMER_NAME").toString().trim().replace("'", "''") 		+ "'," 
			+ "\r\n"  + "@ITEM_CODE='" 			+ (String)request.getParameter("ITEM_CODE").toString().trim().replace("'", "''") 			+ "'," 
			+ "\r\n"  + "@ITEM_NAME='" 			+ (String)request.getParameter("ITEM_NAME").toString().trim().replace("'", "''") 			+ "'," 
			+ "\r\n"  + "@ITEM_SPEC='" 			+ (String)request.getParameter("ITEM_SPEC").toString().trim().replace("'", "''") 			+ "'," 
			+ "\r\n"  + "@FOR_FLAG='" 			+ (String)request.getParameter("FOR_FLAG").toString().trim().replace("'", "''") 			+ "'," 
			+ "\r\n"  + "@ENG_VERSION='" 		+ (String)request.getParameter("ENG_VERSION").toString().trim().replace("'", "''")			+ "'," 
			+ "\r\n"  + "@SALE_CHARGE='" 		+ (String)request.getParameter("SALE_CHARGE").toString().trim().replace("'", "''") 			+ "'" 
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
//				throw new ServletException(e);
			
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
