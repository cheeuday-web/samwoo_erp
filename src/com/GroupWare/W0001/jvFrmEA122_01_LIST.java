package com.GroupWare.W0001;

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
@WebServlet("/com/GroupWare/W0001/jvFrmEA122_01_LIST")
public class jvFrmEA122_01_LIST extends HttpServlet  {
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
		    JSONObject returnObject = new JSONObject(); // 리턴
		try {	
			
			ServletContext sc = this.getServletContext();
			
			Context initContext = new InitialContext();
            DataSource ds = (DataSource) initContext.lookup(sc.getInitParameter("jdbcRef"));
            
			conn = ds.getConnection();
			
			request.setCharacterEncoding("UTF-8"); // UTF-8 로 인코딩해서 가져온다.

			String sql = "EXEC SP_WEB_FrmEA122_01_LIST"
			+ "\r\n"  + "@USER_ID='" 		+ (String)request.getParameter("USER_ID").toString().trim().replace("'", "''") 			+ "',"        
			+ "\r\n"  + "@EA_EXE_ID='" 		+ (String)request.getParameter("EA_EXE_ID").toString().trim().replace("'", "''") 		+ "'," 
			+ "\r\n"  + "@FROMDATE1='" 		+ (String)request.getParameter("FROMDATE1").toString().trim().replace("'", "''") 		+ "'," 
			+ "\r\n"  + "@TODATE1='" 		+ (String)request.getParameter("TODATE1").toString().trim().replace("'", "''") 			+ "'," 
			+ "\r\n"  + "@REG_NAME='" 		+ (String)request.getParameter("REG_NAME").toString().trim().replace("'", "''") 		+ "'," 
			+ "\r\n"  + "@FROMDATE2='" 		+ (String)request.getParameter("FROMDATE2").toString().trim().replace("'", "''") 		+ "'," 
			+ "\r\n"  + "@TODATE2='" 		+ (String)request.getParameter("TODATE2").toString().trim().replace("'", "''") 			+ "'," 
			+ "\r\n"  + "@CUSTOMER_NAME='" 	+ (String)request.getParameter("CUSTOMER_NAME").toString().trim().replace("'", "''") 	+ "'," 
			+ "\r\n"  + "@MATERIAL_CODE='" 	+ (String)request.getParameter("MATERIAL_CODE").toString().trim().replace("'", "''") 	+ "'," 
			+ "\r\n"  + "@MATERIAL_NAME='" 	+ (String)request.getParameter("MATERIAL_NAME").toString().trim().replace("'", "''") 	+ "'," 
			+ "\r\n"  + "@EA_TITLE='" 		+ (String)request.getParameter("EA_TITLE").toString().trim().replace("'", "''") 		+ "'," 
			+ "\r\n"  + "@EABUS_NO='" 		+ (String)request.getParameter("EABUS_NO").toString().trim().replace("'", "''") 		+ "'," 
			+ "\r\n"  + "@RADIO='" 			+ (String)request.getParameter("RADIO").toString().trim().replace("'", "''") 			+ "'," 
			+ "\r\n"  + "@CHECK='" 			+ (String)request.getParameter("CHECK").toString().trim().replace("'", "''") 			+ "'" 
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
			//throw new ServletException(e);
			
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
