/***************************************************************************
 * 프로그램명 : 품질관리>제품검사>제품검사등록
 * 파  일  명 : jvWQC202_04_LIST.java
 * 작  성  자 : 박우재
 * 작  성  일 : 2024.11.21
 * 수정이력 
 *    1. 2020.01.13
 *       - 수정자   : 박우재
 *       - 수정내역 : 

 * 설      명 : 제품검사등록
 ***************************************************************************/
package com.QC.WQC320;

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

@WebServlet("/com/QC/WQC320/jvWQC321_05_LIST")
public class jvWQC321_05_LIST extends GenericServlet {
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
			
			String PACKING_NO = "";
			if (request.getParameter("PACKING_NO") != null) {
				PACKING_NO = request.getParameter("PACKING_NO");
			}
			
			String PACKING_SEQNO = "";
			if (request.getParameter("PACKING_SEQNO") != null) {
				PACKING_SEQNO = request.getParameter("PACKING_SEQNO");
			}
			
			String INSPECT_NO = "";
			if (request.getParameter("INSPECT_NO") != null) {
				INSPECT_NO = request.getParameter("INSPECT_NO");
			}
			
			String INSPECT_SEQNO = "";
			if (request.getParameter("INSPECT_SEQNO") != null) {
				INSPECT_SEQNO = request.getParameter("INSPECT_SEQNO");
			}
							
			String sql = "EXEC SP_WQC321_05_LIST "
						 + "'" +     request.getParameter("FACTORY_CODE")		+	"'"
						 + ",'" + 	 PACKING_NO				+	"'"
						 + ",'" + 	 PACKING_SEQNO			+	"'"
						 + ",'" + 	 INSPECT_NO				+	"'"
						 + ",'" + 	 INSPECT_SEQNO			+	"'";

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
