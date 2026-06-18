/***************************************************************************
 * 프로그램명 : 생산관리 > 기초정보 > 제품별 공정 현황
 * 파  일  명 : jvWPR113_01_LIST.java
 * 작  성  자 : 박우재
 * 작  성  일 : 2023.09.15
 * 테  이  블 : 	
 * 참조 테이블: 
 * 
 * 설      명 : 제품별 공정 현황 Main을 조회하는 SP 실행
 ***************************************************************************/
package com.PR.WPR110;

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
@WebServlet("/com/PR/WPR110/jvWPR113_01_LIST")
public class jvWPR113_01_LIST extends HttpServlet {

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
					sc.getInitParameter("url"), 		//JDBC URL
					sc.getInitParameter("username"),	// DBMS 사용자 아이디
					sc.getInitParameter("password"));	// DBMS 사용자 암호	
			request.setCharacterEncoding("UTF-8"); 		// UTF-8 로 인코딩해서 가져온다.
			
			String SETTING_SEARCH = "0";
			
			
			
			String sql = "EXEC SP_WPR113_01_LIST"
			+ "\r\n"  + "@FACTORY_CODE='" 			+ (String)request.getParameter("FACTORY_CODE").toString().trim().replace("'", "''") 	 + "',"  
			+ "\r\n"  + "@ACCOUNT='" 				+ (String)request.getParameter("ACCOUNT").toString().trim().replace("'", "''") 			 + "',"  
			+ "\r\n"  + "@ITEM_KIND1='" 			+ (String)request.getParameter("ITEM_KIND1").toString().trim().replace("'", "''") 		 + "',"   
			+ "\r\n"  + "@ITEM_KIND2='" 			+ (String)request.getParameter("ITEM_KIND2").toString().trim().replace("'", "''") 		 + "',"  
			+ "\r\n"  + "@ITEM_KIND3='" 			+ (String)request.getParameter("ITEM_KIND3").toString().trim().replace("'", "''") 		 + "',"
			+ "\r\n"  + "@LOT_NO='" 				+ (String)request.getParameter("LOT_NO").toString().trim().replace("'", "''") 			 + "',"  
			+ "\r\n"  + "@ROHS='" 					+ (String)request.getParameter("ROHS").toString().trim().replace("'", "''") 			 + "',"
			+ "\r\n"  + "@MATERIAL_CODE='" 			+ (String)request.getParameter("MATERIAL_CODE").toString().trim().replace("'", "''") 	 + "',"  
			+ "\r\n"  + "@MATERIAL_NAME='" 			+ (String)request.getParameter("MATERIAL_NAME").toString().trim().replace("'", "''") 	 + "',"
			+ "\r\n"  + "@MATERIAL_SPEC='" 			+ (String)request.getParameter("MATERIAL_SPEC").toString().trim().replace("'", "''") 	 + "',"
			+ "\r\n"  + "@MANU_FACTORY='" 			+ (String)request.getParameter("MANU_FACTORY").toString().trim().replace("'", "''") 	 + "',"  
			+ "\r\n"  + "@PART_NO='" 				+ (String)request.getParameter("PART_NO").toString().trim().replace("'", "''") 			 + "',"
			+ "\r\n"  + "@DRAWING_NO='" 			+ (String)request.getParameter("DRAWING_NO").toString().trim().replace("'", "''")		 + "',"  
			+ "\r\n"  + "@SEARCHITEM='" 			+ (String)request.getParameter("SEARCHITEM").toString().trim().replace("'", "''")		 + "',"  
			+ "\r\n"  + "@SETTING_SEARCH='" 		+ (String)request.getParameter("SETTING_SEARCH").toString().trim().replace("'", "''")		 + "'"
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