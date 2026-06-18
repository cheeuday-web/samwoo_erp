package com.MA.WMA510;

import java.io.IOException;
import java.io.PrintWriter;
import java.sql.Connection;
import java.sql.DriverManager;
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
@WebServlet("/com/MA/WMA510/jvWMA513_01_LIST")
public class jvWMA513_01_LIST extends HttpServlet {
	private static final long serialVersionUID = 1L;

	@Override
	public void service(ServletRequest request, ServletResponse response)
			throws ServletException, IOException {
			Connection conn = null;
			Statement stmt = null;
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

			String FROM_DATE = request.getParameter("FROM_DATE").trim().replace("'", "''");
			String TO_DATE = request.getParameter("TO_DATE").trim().replace("'", "''");
			String OUTPUT_REQ_NO = request.getParameter("OUTPUT_REQ_NO").trim().replace("'", "''");
			String OUTPUT_NO = request.getParameter("OUTPUT_NO").trim().replace("'", "''");
			String T_ORDER_NO = request.getParameter("T_ORDER_NO").trim().replace("'", "''");
			String SEARCH_ITEM_NAME = request.getParameter("SEARCH_ITEM_NAME").trim().replace("'", "''");
			String PLANT_CODE = request.getParameter("PLANT_CODE").trim().replace("'", "''");
			String USE_NAME = request.getParameter("USE_NAME").trim().replace("'", "''");
			
			log.info(request.getParameter("TARGET_VC_FLAG").trim().replace("'", "''"));
			String TARGET_VC_FLAG = "0";
			if(request.getParameter("TARGET_VC_FLAG").trim().replace("'", "''").equals("true") ) {
				TARGET_VC_FLAG = "1";
			}
			
			String IN_WAREHOUSE = request.getParameter("IN_WAREHOUSE").trim().replace("'", "''");
			String OUT_WAREHOUSE = request.getParameter("OUT_WAREHOUSE").trim().replace("'", "''");
			
			String sql = "EXEC SP_WMA513_01_LIST "
			+ "\r\n" + "@FROM_DATE 				= '" + FROM_DATE + "'"
			+ "\r\n" + ", @TO_DATE 					= '" + TO_DATE + "'"
			+ "\r\n" + ", @OUTPUT_REQ_NO 	= '" + OUTPUT_REQ_NO + "'"
			+ "\r\n" + ", @OUTPUT_NO 			= '" + OUTPUT_NO + "'"
			+ "\r\n" + ", @T_ORDER_NO 			= '" + T_ORDER_NO + "'"
			+ "\r\n" + ", @SEARCH_ITEM_NAME = '" + SEARCH_ITEM_NAME + "'"
			+ "\r\n" + ", @TARGET_VC_FLAG 	= '" + TARGET_VC_FLAG + "'"
			+ "\r\n" + ", @IN_WAREHOUSE 		= '" + IN_WAREHOUSE + "'"
			+ "\r\n" + ", @OUT_WAREHOUSE 	= '" + OUT_WAREHOUSE + "'"
			+ "\r\n" + ", @PLANT_CODE 			= '" + PLANT_CODE + "'"
			+ "\r\n" + ", @USE_NAME	 			= '" + USE_NAME + "'"
			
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
