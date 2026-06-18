package com.GroupWare.Cmn;

import java.io.IOException;
import java.io.PrintWriter;
import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.ResultSetMetaData;
import java.sql.Statement;

import javax.naming.Context;
import javax.naming.InitialContext;
import javax.servlet.ServletContext;
import javax.servlet.ServletException;
import javax.servlet.ServletRequest;
import javax.servlet.ServletResponse;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.sql.DataSource;

import org.json.simple.JSONArray;
import org.json.simple.JSONObject;

import com.etc.ResponseCode;

import lombok.extern.log4j.Log4j2;

@Log4j2
@WebServlet("/com/GroupWare/Cmn/jvStoreFunction_TEA108D_LIST")
public class jvStoreFunction_TEA108D_LIST extends HttpServlet {

	private static final long serialVersionUID = 1L;

	@Override
	public void service(ServletRequest request, ServletResponse response)throws ServletException, IOException {
			Connection conn = null;
			PreparedStatement stmt = null;
			Statement stmtRead = null;
			ResultSet rs = null;
	
			String strMsg		=	"";
			String strSuccess	=	"true";

			JSONArray itemList = new JSONArray();
		    JSONObject itemObject = new JSONObject(); // 리턴
		    
		    JSONObject returnObject = new JSONObject(); // 리턴
		try {	
			
			ServletContext sc = this.getServletContext();
			
			Context initContext = new InitialContext();
            DataSource ds = (DataSource) initContext.lookup(sc.getInitParameter("jdbcRef"));
            
			conn = ds.getConnection();
			
			request.setCharacterEncoding("UTF-8"); // UTF-8 로 인코딩해서 가져온다.

			String sql = "EXEC SP_WEB_STORE_FUNCTION_TEA108D_LIST" 
			+ "\r\n"  + "@EABUS_NO='" 			+ (String)request.getParameter("EABUS_NO").toString().trim().replace("'", "''") 		+ "'," 
			+ "\r\n"  + "@LINE_SEQ=" 			+ request.getParameter("LINE_SEQ") 														+ "," 
			+ "\r\n"  + "@MULDEC_FLAG='" 		+ "1" 																					+ "'," 
			+ "\r\n"  + "@EMPLOYEE_NO='" 		+ (String)request.getParameter("EMPLOYEE_NO").toString().trim().replace("'", "''") 		+ "'"
			;
			
			log.info(sql);

			stmtRead = conn.createStatement();
			rs = stmtRead.executeQuery(sql);
			
			ResultSetMetaData rm = rs.getMetaData();

			itemList = new JSONArray();
			while(rs.next())
			{
				JSONObject tempJson = new JSONObject();
				for(int nCount=1 ; nCount <=  rm.getColumnCount() ; nCount++)
				{
					tempJson.put(rm.getColumnName(nCount), rs.getString(rm.getColumnName(nCount)));
				}
				itemList.add(tempJson);
			}

			itemObject.put("appUser", itemList);
			
			sql = "EXEC SP_WEB_STORE_FUNCTION_TEA108D_LIST" 
			+ "\r\n"  + "@EABUS_NO='" 			+ (String)request.getParameter("EABUS_NO").toString().trim().replace("'", "''") 		+ "'," 
			+ "\r\n"  + "@LINE_SEQ=" 			+ request.getParameter("LINE_SEQ") 														+ "," 
			+ "\r\n"  + "@MULDEC_FLAG='" 		+ "4" 																					+ "'," 
			+ "\r\n"  + "@EMPLOYEE_NO='" 		+ (String)request.getParameter("EMPLOYEE_NO").toString().trim().replace("'", "''") 		+ "'"
			;
			
			log.info(sql);

			stmtRead = conn.createStatement();
			rs = stmtRead.executeQuery(sql);
			
			rm = rs.getMetaData();

			itemList = new JSONArray();
			while(rs.next())
			{
				JSONObject tempJson = new JSONObject();
				for(int nCount=1 ; nCount <=  rm.getColumnCount() ; nCount++)
				{
					tempJson.put(rm.getColumnName(nCount), rs.getString(rm.getColumnName(nCount)));
				}
				itemList.add(tempJson);
			}

			itemObject.put("disUser", itemList);
			
			sql = "EXEC SP_WEB_STORE_FUNCTION_TEA108D_LIST" 
			+ "\r\n"  + "@EABUS_NO='" 			+ (String)request.getParameter("EABUS_NO").toString().trim().replace("'", "''") 		+ "'," 
			+ "\r\n"  + "@LINE_SEQ=" 			+ request.getParameter("LINE_SEQ") 														+ "," 
			+ "\r\n"  + "@MULDEC_FLAG='" 		+ "2" 																					+ "'," 
			+ "\r\n"  + "@EMPLOYEE_NO='" 		+ (String)request.getParameter("EMPLOYEE_NO").toString().trim().replace("'", "''") 		+ "'"
			;
			
			log.info(sql);

			stmtRead = conn.createStatement();
			rs = stmtRead.executeQuery(sql);
			
			rm = rs.getMetaData();

			itemList = new JSONArray();
			while(rs.next())
			{
				JSONObject tempJson = new JSONObject();
				for(int nCount=1 ; nCount <=  rm.getColumnCount() ; nCount++)
				{
					tempJson.put(rm.getColumnName(nCount), rs.getString(rm.getColumnName(nCount)));
				}
				itemList.add(tempJson);
			}

			itemObject.put("refUser", itemList);
			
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
		returnObject.put("data", 	itemObject);

		response.setContentType("text/html; charset=UTF-8");
        PrintWriter out = response.getWriter();
		out.print(returnObject);
		out.flush();
		out.close();

	}
}
