/***************************************************************************
 * 프로그램명 : 품질관리>제품검사>성적서등록
 * 파  일  명 : jvWQC203_02_LIST.java
 * 작  성  자 : 손다연
 * 작  성  일 : 2019.03.15
 * 수정이력 
 *    1. 2019.03.15
 *       - 수정자   : 손다연
 *       - 수정내역 : 

 * 설      명 : 성적서등록 Detail을 보여주는 SP 실행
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

@WebServlet("/com/QC/WQC200/jvWQC203_02_LIST")
public class jvWQC203_02_LIST extends GenericServlet {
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
			
			String INSPECT_NO = "";
			if (request.getParameter("INSPECT_NO") != null) {
				INSPECT_NO = request.getParameter("INSPECT_NO");
			}
			
			String QC_KIND1_CODE = "";
			if (request.getParameter("QC_KIND1_CODE") != null) {
				QC_KIND1_CODE = request.getParameter("QC_KIND1_CODE");
			}
			
			String QC_KIND2_CODE = "";
			if (request.getParameter("QC_KIND2_CODE") != null) {
				QC_KIND2_CODE = request.getParameter("QC_KIND2_CODE");
			}
			
			String sql = "EXEC SP_WQC203_02_LIST "
						+ "'" +  	request.getParameter("FACTORY_CODE")	+	"'"
						+ ",'" + 	INSPECT_NO	+	"'"
						+ ",'" + 	request.getParameter("CUSTOMER_CODE")	+	"'"
						+ ",'" + 	QC_KIND1_CODE	+	"'"
						+ ",'" + 	QC_KIND2_CODE	+	"'"
						+ ",'" + 	request.getParameter("SHIPPING_NO")	+	"'"
						+ ",'" + 	request.getParameter("SHIPPING_SEQNO")	+	"'"
						+ ",'" + 	request.getParameter("OPMAN_CODE")		+	"'";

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
