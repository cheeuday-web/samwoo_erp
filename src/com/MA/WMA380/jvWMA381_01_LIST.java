/***************************************************************************
 * 프로그램명 : 구매자재>자재입고관리>월별 입고집계
 * 파  일  명 : jvWMA381_01_LIST.java
 * 작  성  자 : 박우재
 * 작  성  일 : 2023.11.21
 * 수정이력 
 *    1. 2023.11.21
 *       - 수정자   : 박우재
 *       - 수정내역 : 

 * 설      명 : 월별 입고집계 - 거래처별 탭 현황을 보여주는 SP 실행
 ***************************************************************************/
package com.MA.WMA380;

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
@WebServlet("/com/MA/WMA380/jvWMA381_01_LIST")
public class jvWMA381_01_LIST extends HttpServlet {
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
					sc.getInitParameter("url"), 		//JDBC URL
					sc.getInitParameter("username"),	// DBMS 사용자 아이디
					sc.getInitParameter("password"));	// DBMS 사용자 암호	
			request.setCharacterEncoding("UTF-8"); 		// UTF-8 로 인코딩해서 가져온다.
				
			String SEARCH_YEAR = "";
			if (request.getParameter("SEARCH_YEAR") != null) {
				SEARCH_YEAR = request.getParameter("SEARCH_YEAR");
			}
			
//			String CUSTOMER = "";
//			if (request.getParameter("CUSTOMER") != null) {
//				CUSTOMER = request.getParameter("CUSTOMER");
//			}
				
			String sql = "EXEC SP_WMA381_01_LIST "
						+  "'"  +  request.getParameter("FACTORY_CODE")	+	"'"
						+ ",'" + 	 SEARCH_YEAR	+	"'"
						+ ",'" + 	 request.getParameter("UNIT")	+	"'"
			 			+ ",'" + 	 request.getParameter("OPMAN_CODE")	+	"'"
						+ ",'" + 	 request.getParameter("PLANT_CODE")	+	"'"
						+ ",'" + 	 request.getParameter("MATERIAL_FLAG")	+	"'"
						+ ",'" + 	 request.getParameter("IN_WAREHOUSE")	+	"'"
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
