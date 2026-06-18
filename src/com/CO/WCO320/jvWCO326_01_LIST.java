package com.CO.WCO320;

import java.io.IOException;
import java.io.PrintWriter;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.ResultSetMetaData;
import java.sql.Statement;

import javax.servlet.GenericServlet;
import javax.servlet.ServletContext;
import javax.servlet.ServletException;
import javax.servlet.ServletRequest;
import javax.servlet.ServletResponse;
import javax.servlet.annotation.WebServlet;

import org.json.simple.JSONArray;
import org.json.simple.JSONObject;

import com.etc.ResponseCode;

import lombok.extern.log4j.Log4j2;

@Log4j2
@WebServlet("/com/CO/WCO320/jvWCO326_01_LIST")
public class jvWCO326_01_LIST extends GenericServlet {

	private static final long serialVersionUID = 1L;

	@Override
	public void service(ServletRequest request, ServletResponse response)throws ServletException, IOException {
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
			
			request.setCharacterEncoding("UTF-8"); // UTF-8 로 인코딩해서 가져온다.

			String sql = "EXEC SP_WCO326_01_LIST" 
			+ "\r\n"  + "@MATERIAL_CODE='" 			+ (String)request.getParameter("MATERIAL_CODE").toString().trim().replace("'", "''") 	+ "'," 
			+ "\r\n"  + "@MATERIAL_NAME='" 			+ (String)request.getParameter("MATERIAL_NAME").toString().trim().replace("'", "''") 	+ "'," 
			+ "\r\n"  + "@MATERIAL_SPEC='" 			+ (String)request.getParameter("MATERIAL_SPEC").toString().trim().replace("'", "''") 	+ "'," 
			+ "\r\n"  + "@CUSTOMER_NAME='" 			+ (String)request.getParameter("CUSTOMER_NAME").toString().trim().replace("'", "''") 	+ "'," 
			+ "\r\n"  + "@MANUFACTORY='" 			+ (String)request.getParameter("MANUFACTORY").toString().trim().replace("'", "''") 		+ "'," 
			+ "\r\n"  + "@PART_NO='" 				+ (String)request.getParameter("PART_NO").toString().trim().replace("'", "''") 			+ "'," 
			+ "\r\n"  + "@PLANT_CODE='" 			+ (String)request.getParameter("PLANT_CODE").toString().trim().replace("'", "''") 		+ "'," 
			+ "\r\n"  + "@MATCATAGBN='" 			+ (String)request.getParameter("MATCATAGBN").toString().trim().replace("'", "''") 		+ "'," 
			+ "\r\n"  + "@ITEM_KIND1='" 			+ (String)request.getParameter("ITEM_KIND1").toString().trim().replace("'", "''") 		+ "'," 
			+ "\r\n"  + "@ITEM_KIND2='" 			+ (String)request.getParameter("ITEM_KIND2").toString().trim().replace("'", "''") 		+ "'," 
			+ "\r\n"  + "@ITEM_KIND3='" 			+ (String)request.getParameter("ITEM_KIND3").toString().trim().replace("'", "''") 		+ "'" 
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
