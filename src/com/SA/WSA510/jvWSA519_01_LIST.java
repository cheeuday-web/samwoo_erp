/***************************************************************************
 * 프로그램명 : 영업관리>매출관리> 세금계산서 발행 현황
 * 파  일  명 : jvWSA513_01_LIST.java
 * 작  성  자 : 박선희
 * 작  성  일 : 2019.04.29
 * 수정이력 
 *    1. 2019.04.29
 *       - 수정자   : 박선희
 *       - 수정내역 : 

 * 설      명 : 세금계산서 발행 현황 을 조회하는 SP를 실행하는 서블릿
 ***************************************************************************/
package com.SA.WSA510;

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
@WebServlet("/com/SA/WSA510/jvWSA519_01_LIST")
public class jvWSA519_01_LIST extends HttpServlet {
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
			sc.getInitParameter("url"), 		//JDBC URL
			sc.getInitParameter("username"),	// DBMS 사용자 아이디
			sc.getInitParameter("password"));	// DBMS 사용자 암호	
			
			request.setCharacterEncoding("UTF-8"); 
			
			String sql = "EXEC SP_WSA519_01_LIST"
			+ "\r\n"  + "@PLANT_CODE= '" +     (String)request.getParameter("PLANT_CODE").toString().trim().replace("'", "''") 	 + "',"  
			+ "\r\n"  + "@FROM_DATE= '" + 	   (String)request.getParameter("FROM_DATE").toString().trim().replace("'", "''") 			 + "',"  
			+ "\r\n"  + "@TO_DATE= '" + 	   (String)request.getParameter("TO_DATE").toString().trim().replace("'", "''") 			 + "',"  
			+ "\r\n"  + "@CUSTOMER_CODE= '" + 	   (String)request.getParameter("CUSTOMER_CODE").toString().trim().replace("'", "''") 		+ "'"  	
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


		response.setContentType("text/html; charset=UTF-8");
        PrintWriter out = response.getWriter();
		out.print(itemList);
		out.flush();
		out.close();
	}
}