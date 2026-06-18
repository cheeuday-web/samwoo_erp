/***************************************************************************
 * 프로그램명 : 품질관리>제품검사>제품검사등록
 * 파  일  명 : jvWQC202_02_LIST.java
 * 작  성  자 : 박우재
 * 작  성  일 : 2024.11.21
 * 수정이력 
 *    1. 2020.01.13
 *       - 수정자   : 박우재
 *       - 수정내역 : 

 * 설      명 : 제품검사등록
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

@WebServlet("/com/QC/WQC200/jvWQC202_02_LIST")
public class jvWQC202_02_LIST extends GenericServlet {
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
			String ORDER_NO = "";
			if (request.getParameter("ORDER_NO") != null) {
				ORDER_NO = request.getParameter("ORDER_NO");
			}
			
			String ORDER_HISTNO = "";
			if (request.getParameter("ORDER_HISTNO") != null) {
				ORDER_HISTNO = request.getParameter("ORDER_HISTNO");
			}
			
			String ORDER_SEQNO = "";
			if (request.getParameter("ORDER_SEQNO") != null) {
				ORDER_SEQNO = request.getParameter("ORDER_SEQNO");
			}
			
			String MODULE_REG_SEQ = "";
			if (request.getParameter("MODULE_REG_SEQ") != null) {
				MODULE_REG_SEQ = request.getParameter("MODULE_REG_SEQ");
			}
			
			String PROD_RESULT_SEQ = "";
			if (request.getParameter("PROD_RESULT_SEQ") != null) {
				PROD_RESULT_SEQ = request.getParameter("PROD_RESULT_SEQ");
			}
			
			String INSPECT_REG_SEQ = "";
			if (request.getParameter("INSPECT_REG_SEQ") != null) {
				INSPECT_REG_SEQ = request.getParameter("INSPECT_REG_SEQ");
			}
			
			String VIEW_OPTION = "N";
			if (request.getParameter("VIEW_OPTION") != null) {
				VIEW_OPTION = request.getParameter("VIEW_OPTION");
			}
							
			String sql = "EXEC SP_WQC202_02_LIST "
						 + "'" +     request.getParameter("FACTORY_CODE")		+	"'"
						 + ",'" + 	 ORDER_NO				+	"'"
						 + ",'" + 	 ORDER_HISTNO			+	"'"
						 + ",'" + 	 ORDER_SEQNO			+	"'"
						 + ",'" + 	 MODULE_REG_SEQ			+	"'"
			 			 + ",'" + 	 PROD_RESULT_SEQ		+	"'"
			 			 + ",'" + 	 INSPECT_REG_SEQ		+	"'"
			 			 + ",'" + 	 VIEW_OPTION			+	"'";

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
