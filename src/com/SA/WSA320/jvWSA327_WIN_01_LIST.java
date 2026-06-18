package com.SA.WSA320;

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
@WebServlet("/com/SA/WSA320/jvWSA327_WIN_01_LIST")
public class jvWSA327_WIN_01_LIST extends HttpServlet { 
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
			
			
			String sql = "EXEC SP_WSA327_WIN_01_LIST"
			+ "\r\n"  + "@ORDER_DATE_FROM='" 	+ (String)request.getParameter("ORDER_DATE_FROM").toString().trim().replace("'", "''") 		+ "'," 
			+ "\r\n"  + "@ORDER_DATE_TO='" 		+ (String)request.getParameter("ORDER_DATE_TO").toString().trim().replace("'", "''") 		+ "',"   
			+ "\r\n"  + "@DELIVERY_DATE_FROM='" + (String)request.getParameter("DELIVERY_DATE_FROM").toString().trim().replace("'", "''") 	+ "',"   
			+ "\r\n"  + "@DELIVERY_DATE_TO='" 	+ (String)request.getParameter("DELIVERY_DATE_TO").toString().trim().replace("'", "''") 	+ "',"   
			+ "\r\n"  + "@BUYER='" 				+ (String)request.getParameter("BUYER").toString().trim().replace("'", "''") 				+ "'," 
			+ "\r\n"  + "@CONSIGNEE='" 			+ (String)request.getParameter("CONSIGNEE").toString().trim().replace("'", "''") 			+ "',"   
			+ "\r\n"  + "@MATERIAL_CODE='" 		+ (String)request.getParameter("MATERIAL_CODE").toString().trim().replace("'", "''") 		+ "'," 
			+ "\r\n"  + "@MATERIAL_NAME='" 		+ (String)request.getParameter("MATERIAL_NAME").toString().trim().replace("'", "''") 		+ "'," 
			+ "\r\n"  + "@MATERIAL_SPEC='" 		+ (String)request.getParameter("MATERIAL_SPEC").toString().trim().replace("'", "''") 		+ "'," 
			+ "\r\n"  + "@SALE_DEPT_NAME='" 	+ (String)request.getParameter("SALE_DEPT_NAME").toString().trim().replace("'", "''") 		+ "'," 
			+ "\r\n"  + "@SALE_MAN_CODE='" 		+ (String)request.getParameter("SALE_MAN_CODE").toString().trim().replace("'", "''") 		+ "'," 
			+ "\r\n"  + "@CUST_ORDER_NO='" 		+ (String)request.getParameter("CUST_ORDER_NO").toString().trim().replace("'", "''") 		+ "'," 
			+ "\r\n"  + "@ORDER_NO='" 			+ (String)request.getParameter("ORDER_NO").toString().trim().replace("'", "''") 			+ "',"
			+ "\r\n"  + "@STATUS_GBN='" 		+ (String)request.getParameter("STATUS_GBN").toString().trim().replace("'", "''") 			+ "'," 
			+ "\r\n"  + "@PLANT_CODE='" 		+ (String)request.getParameter("PLANT_CODE").toString().trim().replace("'", "''") 			+ "'," 
			+ "\r\n"  + "@SEARCH_NAME='" 		+ (String)request.getParameter("SEARCH_NAME").toString().trim().replace("'", "''") 			+ "'," 
			+ "\r\n"  + "@ORDER_GBN='" 			+ (String)request.getParameter("ORDER_GBN").toString().trim().replace("'", "''") 			+ "'" 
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
