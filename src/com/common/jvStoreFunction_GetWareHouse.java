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
@WebServlet("/com/common/jvStoreFunction_GetWareHouse")
public class jvStoreFunction_GetWareHouse extends GenericServlet {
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
			
			request.setCharacterEncoding("UTF-8"); 
			
			// 파라미터 안전하게 추출하는 메서드 대신 직접 처리
			String FACTORY_CODE = getSafeParam(request, "FACTORY_CODE", "");
			String TYPE_FLAG = getSafeParam(request, "TYPE_FLAG", "");
			String NOT_USE_FLAG = getSafeParam(request, "NOT_USE_FLAG", "0");
			String SEARCH_NAME = getSafeParam(request, "SEARCH_NAME", "");
			String NOW_QTY_FLAG = getSafeParam(request, "NOW_QTY_FLAG", "0");
			String ITEM_CODE = getSafeParam(request, "ITEM_CODE", "0");
			String PLANT_CODE = getSafeParam(request, "PLANT_CODE", "");

			String sql = "EXEC SP_WEB_STORE_FUNCTION_GET_WAREHOUSE"
			+ "\r\n"  + "@FACTORY_CODE='"	+ FACTORY_CODE.replace("'", "''") 		+ "',"
			+ "\r\n"  + "@TYPE_FLAG='"			+ TYPE_FLAG.replace("'", "''")			+ "',"
			+ "\r\n"  + "@NOT_USE_FLAG='"		+ NOT_USE_FLAG.replace("'", "''") 		+ "',"
			+ "\r\n"  + "@SEARCH_NAME='"		+ SEARCH_NAME.replace("'", "''") 			+ "',"
			+ "\r\n"  + "@NOW_QTY_FLAG='"	+ NOW_QTY_FLAG.replace("'", "''") + "',"
			+ "\r\n"  + "@ITEM_CODE='"			+ ITEM_CODE.replace("'", "''") + "'"
			+ "\r\n"  + ", @PLANT_CODE='"		+ PLANT_CODE.replace("'", "''") + "'"
			;

			log.info("SQL: " + sql);

			stmtRead = conn.createStatement();
			rs = stmtRead.executeQuery(sql);
			
			ResultSetMetaData rm = rs.getMetaData();

			while(rs.next())
			{
				JSONObject tempJson = new JSONObject();
				for(int nCount=1 ; nCount <=  rm.getColumnCount() ; nCount++)
				{
					String colName = rm.getColumnLabel(nCount);
					if (colName == null) colName = rm.getColumnName(nCount);
					
					String value = rs.getString(nCount);
					if (value == null) value = "";
					
					tempJson.put(colName, value.trim().replace("'", "''"));
				}
				itemList.add(tempJson);
			}
			
		} catch (Exception e) {
			log.error("Error in jvStoreFunction_GetWareHouse", e);
			
			strSuccess = "false";
			strMsg = e.getMessage();
			if (strMsg == null || strMsg.isEmpty()) {
				strMsg = e.toString();
			}
			
			strMsg = ResponseCode.SYSTEM_ERROR.getMessage() + " (" + strMsg + ")";
			
		} finally {
			try {if(rs != null){rs.close();}} catch (Exception exRs) {}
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

	private String getSafeParam(ServletRequest request, String paramName, String defaultValue) {
		Object val = request.getParameter(paramName);
		if (val == null) return defaultValue;
		return val.toString().trim();
	}
}
