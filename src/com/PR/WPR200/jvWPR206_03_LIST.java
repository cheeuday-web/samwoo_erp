package com.PR.WPR200;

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
@WebServlet("/com/PR/WPR200/jvWPR206_03_LIST")
public class jvWPR206_03_LIST extends HttpServlet {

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
			request.setCharacterEncoding("UTF-8"); // UTF-8 로 인코딩해서 가져온다.
			
			String OUTORDER_NO = "";
			if (request.getParameter("OUTORDER_NO") != null) {
				OUTORDER_NO = (String)request.getParameter("OUTORDER_NO").toString().trim().replace("'", "''");
			}
			
			String OUTORDER_SEQNO = "";
			if (request.getParameter("OUTORDER_SEQNO") != null) {
				OUTORDER_SEQNO = (String)request.getParameter("OUTORDER_SEQNO").toString().trim().replace("'", "''");
			}

			String sql = "EXEC SP_WPR206_03_LIST"
			+ "\r\n"  + "@pFACTORY_CODE='" 			+ (String)request.getParameter("FACTORY_CODE").toString().trim().replace("'", "''") 		+ "'," 
			+ "\r\n"  + "@pP_ITEM_CODE='" 			+ (String)request.getParameter("ITEM_CODE").toString().trim().replace("'", "''") 			+ "'," 
			+ "\r\n"  + "@pC_ITEM_CODE='" 			+ (String)request.getParameter("MATERIAL_CODE").toString().trim().replace("'", "''") 		+ "'," 
			+ "\r\n"  + "@pP_NEED_QTY='" 			+ (String)request.getParameter("NEED_QTY").toString().trim().replace("'", "''") 			+ "'," 
			+ "\r\n"  + "@pORDER_NO='" 				+ (String)request.getParameter("ORDER_NO").toString().trim().replace("'", "''") 			+ "'," 
			+ "\r\n"  + "@pORDER_HISTNO='" 			+ (String)request.getParameter("ORDER_HISTNO").toString().trim().replace("'", "''") 		+ "'," 
			+ "\r\n"  + "@pORDER_SEQNO='" 			+ (String)request.getParameter("ORDER_SEQNO").toString().trim().replace("'", "''") 			+ "'," 
			+ "\r\n"  + "@pMODULE_REG_SEQ='" 		+ (String)request.getParameter("MODULE_REG_SEQ").toString().trim().replace("'", "''") 		+ "'," 
			+ "\r\n"  + "@pPROD_RESULT_SEQ='" 		+ (String)request.getParameter("PROD_RESULT_SEQ").toString().trim().replace("'", "''") 		+ "'," 

			+ "\r\n"  + "@OUTORDER_NO='" 			+ OUTORDER_NO 																				+ "'," 
			+ "\r\n"  + "@OUTORDER_SEQNO='" 		+ OUTORDER_SEQNO 																			+ "'," 
			
			+ "\r\n"  + "@WAREHOUSE_CODE='" 		+ (String)request.getParameter("WAREHOUSE_CODE").toString().trim().replace("'", "''") 		+ "'," 
					
			+ "\r\n"  + "@USR_ID='" 				+ (String)request.getParameter("USR_ID").toString().trim().replace("'", "''") 				+ "'"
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
				tempJson.put("WAREHOUSE_CODE", (String)request.getParameter("WAREHOUSE_CODE").toString().trim().replace("'", "''"));
				tempJson.put("WAREHOUSE_NAME", (String)request.getParameter("WAREHOUSE_NAME").toString().trim().replace("'", "''"));
				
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