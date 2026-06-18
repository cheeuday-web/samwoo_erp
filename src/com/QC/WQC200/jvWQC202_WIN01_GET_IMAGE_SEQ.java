/***************************************************************************
 * 프로그램명 : 품질관리>자재검사>수입검사등록
 * 파  일  명 : jvWQC302_WIN01_LIST.java
 * 작  성  자 : 손다연
 * 작  성  일 : 2020.01.16
 * 수정이력 
 *    1. 2020.01.16
 *       - 수정자   : 손다연
 *       - 수정내역 : 

 * 설      명 : 수입검사등록 - 부적합 사진 도움화면
 ***************************************************************************/
package com.QC.WQC200;

import java.sql.*;
import java.util.Iterator;

import org.json.simple.JSONObject;
import org.json.simple.JSONArray;
import java.io.IOException;
import java.io.PrintWriter;
import javax.servlet.GenericServlet;
import javax.servlet.ServletContext;
import javax.servlet.ServletException;
import javax.servlet.ServletRequest;
import javax.servlet.ServletResponse;
import javax.servlet.annotation.WebServlet;

@WebServlet("/com/QC/WQC200/jvWQC202_WIN01_GET_IMAGE_SEQ")
public class jvWQC202_WIN01_GET_IMAGE_SEQ extends GenericServlet {
	private static final long serialVersionUID = 1L;

	@Override
	public void service(ServletRequest request, ServletResponse response)
			throws ServletException, IOException {
			Connection conn = null;
			Statement stmt = null;
			ResultSet rs = null;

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

			String sql = "EXEC SP_WQC202_WIN01_GET_IMAGE_SEQ "
						 + "'" +     request.getParameter("FACTORY_CODE")	+	"'"
						 + ",'" + 	 request.getParameter("ORDER_NO")		+	"'"
						 + ",'" + 	 request.getParameter("ORDER_HISTNO")	+	"'"
			 			 + ",'" + 	 request.getParameter("ORDER_SEQNO")	+	"'"
						 + ",'" +     request.getParameter("MODULE_REG_SEQ")+	"'"
						 + ",'" + 	 request.getParameter("PROD_RESULT_SEQ")+	"'"
						 + ",'" + 	 request.getParameter("INSPECT_REG_SEQ")+	"'"
			 			 + ",'" + 	 request.getParameter("INSPECT_CODE")	+	"'";

			System.out.println(sql);
			
			rs = stmt.executeQuery(sql);
			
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
			throw new ServletException(e);
			
		} finally {
			try {if (rs != null) rs.close();} catch(Exception e) {}
			try {if (stmt != null) stmt.close();} catch(Exception e) {}
			try {if (conn != null) conn.close();} catch(Exception e) {}
		}
		PrintWriter out = response.getWriter();
		out.print(itemList);
		out.flush();

	}
}
