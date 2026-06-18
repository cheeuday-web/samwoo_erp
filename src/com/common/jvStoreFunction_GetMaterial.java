package com.common;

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
@WebServlet("/com/common/jvStoreFunction_GetMaterial")
public class jvStoreFunction_GetMaterial extends GenericServlet {
	private static final long serialVersionUID = 1L;

	@Override
	public void service(ServletRequest request, ServletResponse response) throws ServletException, IOException {
			Connection conn = null;
			PreparedStatement stmt = null;
			Statement stmtRead = null;
			ResultSet rs = null;

			String strMsg		=	"";
			String strSuccess	=	"true";
			
			JSONArray itemList = new JSONArray();
		    JSONObject returnObject = new JSONObject(); // 리턴
		    
		try {	
			
			ServletContext sc = this.getServletContext();
			
			Class.forName(sc.getInitParameter("driver")).newInstance();
			conn = DriverManager.getConnection(
					sc.getInitParameter("url"), //JDBC URL
					sc.getInitParameter("username"),	// DBMS 사용자 아이디
					sc.getInitParameter("password"));	// DBMS 사용자 암호
			stmtRead = conn.createStatement();
			
			request.setCharacterEncoding("UTF-8"); 
			
			String TYPE_FLAG = "3";
			if (request.getParameter("TYPE_FLAG") != null) {
				TYPE_FLAG = (String)request.getParameter("TYPE_FLAG").toString().trim().replace("'", "''");
			}
			
			String ITEM_KIND1 = "";
			if (request.getParameter("ITEM_KIND1") != null) {
				ITEM_KIND1 = (String)request.getParameter("ITEM_KIND1").toString().trim().replace("'", "''");
			}
			
			String ITEM_KIND2 = "";
			if (request.getParameter("ITEM_KIND2") != null) {
				ITEM_KIND2 = (String)request.getParameter("ITEM_KIND2").toString().trim().replace("'", "''");
			}
			
			String PARENT_CODE = "";
			if (request.getParameter("PARENT_CODE") != null) {
				PARENT_CODE = (String)request.getParameter("PARENT_CODE").toString().trim().replace("'", "''");
			}
			
			String SEARCH_ITEM_CODE = "";
			if (request.getParameter("SEARCH_ITEM_CODE") != null) {
				SEARCH_ITEM_CODE = (String)request.getParameter("SEARCH_ITEM_CODE").toString().trim().replace("'", "''");
			}
			
			String SEARCH_ITEM_NAME = "";
			if (request.getParameter("SEARCH_ITEM_NAME") != null) {
				SEARCH_ITEM_NAME = (String)request.getParameter("SEARCH_ITEM_NAME").toString().trim().replace("'", "''");
			}
			
			String SEARCH_ITEM_SPEC = "";
			if (request.getParameter("SEARCH_ITEM_SPEC") != null) {
				SEARCH_ITEM_SPEC = (String)request.getParameter("SEARCH_ITEM_SPEC").toString().trim().replace("'", "''");
			}
			
			String sql = "EXEC SP_WEB_STORE_FUNCTION_GET_MATERIAL"
			+ "\r\n"  + "@ITEM_GBN='" 					+ (String)request.getParameter("ITEM_GBN").toString().trim().replace("'", "''") 			+ "',"
			+ "\r\n"  + "@MAT_FLAG='" 					+ (String)request.getParameter("MAT_FLAG").toString().trim().replace("'", "''") 			+ "',"
			+ "\r\n"  + "@PLANT_CODE='" 				+ (String)request.getParameter("PLANT_CODE").toString().trim().replace("'", "''") 			+ "',"
			+ "\r\n"  + "@TYPE_FLAG='" 					+ TYPE_FLAG 																				+ "',"
			+ "\r\n"  + "@ITEM_KIND1='" 				+ ITEM_KIND1 																				+ "',"
			+ "\r\n"  + "@ITEM_KIND2='" 				+ ITEM_KIND2 																				+ "',"
			+ "\r\n"  + "@SEARCH_NAME='" 				+ (String)request.getParameter("SEARCH_NAME").toString().trim().replace("'", "''") 			+ "',"
			+ "\r\n"  + "@PARENT_CODE = '" 				+ PARENT_CODE																				+ "'," 
			
			+ "\r\n"  + "@SEARCH_ITEM_CODE = '" 		+ SEARCH_ITEM_CODE																			+ "'," 
			+ "\r\n"  + "@SEARCH_ITEM_NAME = '" 		+ SEARCH_ITEM_NAME																			+ "'," 
			+ "\r\n"  + "@SEARCH_ITEM_SPEC = '" 		+ SEARCH_ITEM_SPEC																			+ "'," 
							
			+ "\r\n"  + "@OPMAN_CODE='" 				+ (String)request.getParameter("OPMAN_CODE").toString().trim().replace("'", "''") 			+ "'" 
			;

			log.info(sql);

			stmtRead = conn.createStatement();

			stmtRead.setQueryTimeout(30); // 30초 제한
			rs = stmtRead.executeQuery(sql);
			
			ResultSetMetaData rm = rs.getMetaData();

			while(rs.next())
			{
				JSONObject tempJson = new JSONObject();
				for(int nCount=1 ; nCount <=  rm.getColumnCount() ; nCount++)
				{
					tempJson.put(rm.getColumnName(nCount), rs.getString(rm.getColumnName(nCount)).trim().replace("'", "''"));
				}
				itemList.add(tempJson);
			}
			
		} catch (Exception e) {
			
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
		returnObject.put("data",	itemList);	

		response.setContentType("text/html; charset=UTF-8");
        PrintWriter out = response.getWriter();
		out.print(returnObject);
		out.flush();
		out.close();
	}
}
