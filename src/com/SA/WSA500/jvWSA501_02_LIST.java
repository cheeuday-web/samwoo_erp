/***************************************************************************
 * 프로그램명 : 영업관리>매출관리>세금계산서발행
 * 파  일  명 : jvWSA501_02_LIST.java
 * 작  성  자 : 박선희
 * 작  성  일 : 2019.02.26
 * 수정이력 
 *    1. 2019.02.26
 *       - 수정자   : 박선희
 *       - 수정내역 : 

 * 설      명 : 세금계산서발행 detail을 조회하는 SP를 실행하는 서블릿
 ***************************************************************************/
package com.SA.WSA500;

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
@WebServlet("/com/SA/WSA500/jvWSA501_02_LIST")
public class jvWSA501_02_LIST extends HttpServlet {
	private static final long serialVersionUID = 1L;

	@Override
	public void service(ServletRequest request, ServletResponse response)
			throws ServletException, IOException {
			Connection conn = null;
			Statement stmt = null;
			ResultSet rs = null;
			
			String strMsg			=	"";
			String systemMsg		=	"";
			String strSuccess		=	"true";
			
			JSONObject jsonObject = new JSONObject();
			JSONArray itemList = new JSONArray();
			
		try {	
			
			ServletContext sc = this.getServletContext();
			
			Class.forName(sc.getInitParameter("driver")).newInstance();
			conn = DriverManager.getConnection(
					sc.getInitParameter("url"), //JDBC URL
					sc.getInitParameter("username"),	// DBMS 사용자 아이디
					sc.getInitParameter("password"));	// DBMS 사용자 암호
			stmt = conn.createStatement();
			
			response.setContentType("text/html; charset=UTF-8");
			
			request.setCharacterEncoding("UTF-8"); 

			String SERIAL_NO = "";
			if (request.getParameter("SERIAL_NO") != null) {
				 SERIAL_NO = request.getParameter("SERIAL_NO").trim().replace("'", "''");
			}
			
			String SEARCH_ITEM_NAME = "";
			if (request.getParameter("SEARCH_ITEM_NAME") != null) {
				SEARCH_ITEM_NAME = request.getParameter("SEARCH_ITEM_NAME").trim().replace("'", "''");
			}
			
			String sql = "EXEC SP_WSA501_02_LIST"
			+ "\r\n"  + "@SalesCode='" 			+ (String)request.getParameter("SalesCode").toString().trim().replace("'", "''") 		+ "',"  
			+ "\r\n"  + "@SERIAL_NO='" 			+ SERIAL_NO 																			+ "',"  
			+ "\r\n"  + "@FACTORY_CODE='" 		+ (String)request.getParameter("FACTORY_CODE").toString().trim().replace("'", "''") 	+ "',"  
			+ "\r\n"  + "@SalesDate_From_='" 	+ (String)request.getParameter("SalesDate_From_").toString().trim().replace("'", "''") 	+ "',"  
			+ "\r\n"  + "@SalesDate_To_='" 		+ (String)request.getParameter("SalesDate_To_").toString().trim().replace("'", "''") 	+ "',"  
			+ "\r\n"  + "@TAXBILL_NO='" 		+ (String)request.getParameter("TAXBILL_NO").toString().trim().replace("'", "''") 		+ "',"  
			+ "\r\n"  + "@FLAG='" 					+ (String)request.getParameter("FLAG").toString().trim().replace("'", "''") 		+ "',"  
			+ "\r\n"  + "@SEARCH_ITEM_NAME='" 	+ SEARCH_ITEM_NAME 																		+ "',"  
			+ "\r\n"  + "@OPMAN_CODE='" 		+ (String)request.getParameter("OPMAN_CODE").toString().trim().replace("'", "''") 		+ "'"   
			;

			log.info(sql);

			rs = stmt.executeQuery(sql);
			
			ResultSetMetaData rm = rs.getMetaData();

			while(rs.next())
			{
				JSONObject tempJson = new JSONObject();
				for(int nCount=1 ; nCount <=  rm.getColumnCount() ; nCount++)
				{
					tempJson.put(rm.getColumnName(nCount), rs.getString(rm.getColumnName(nCount)));
					//totalCount = rs.getString("totalCount");
				}
				itemList.add(tempJson);
			}
			
			
			jsonObject.put("success", true);
			jsonObject.put("data", itemList);
			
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
			try {if (rs != null) rs.close();} catch(Exception e) {}
			try {if (stmt != null) stmt.close();} catch(Exception e) {}
			try {if (conn != null) conn.close();} catch(Exception e) {}
		}
		PrintWriter out = response.getWriter();
		out.print(jsonObject);
		out.flush();

	}
}
