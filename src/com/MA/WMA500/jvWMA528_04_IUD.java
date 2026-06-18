/***************************************************************************
 * �봽濡쒓렇�옩紐� : 湲곗��젙蹂�>�옉�뾽�몴以��꽌愿�由�>�뭹紐⑸퀎 �옉�뾽�몴以��꽌 �벑濡� 
 * �뙆  �씪  紐� : jvWCO501_04_IUD.java
 * �옉  �꽦  �옄 : 源�湲고삎
 * �옉  �꽦  �씪 : 2018.10.31
 * �닔�젙�씠�젰 
 *    1. 2018.10.31
 *       - �닔�젙�옄   : 源�湲고삎
 *       - �닔�젙�궡�뿭 : 

 * �꽕      紐� : 諛고빀鍮꾨�� ���옣�븯�뒗 SP �떎�뻾
 ***************************************************************************/
package com.MA.WMA500;

import java.io.IOException;
import java.io.PrintWriter;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.Statement;
import java.text.SimpleDateFormat;
import java.util.Date;
import java.util.Iterator;
import java.util.Locale;

import javax.servlet.ServletContext;
import javax.servlet.ServletException;
import javax.servlet.ServletRequest;
import javax.servlet.ServletResponse;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;

import org.json.simple.JSONArray;
import org.json.simple.JSONObject;
import org.json.simple.JSONValue;
import org.json.simple.parser.JSONParser;

@WebServlet("/com/MA/WMA500/jvWMA528_04_IUD")
public class jvWMA528_04_IUD extends HttpServlet {
	private static final long serialVersionUID = 1L;


	public void service(ServletRequest request, ServletResponse response) throws ServletException, IOException {

		Connection conn = null;
		Statement stmt = null;
		ResultSet rs = null;
		
		JSONObject tempJson = new JSONObject();

		try {
			ServletContext sc = this.getServletContext();

			Class.forName(sc.getInitParameter("driver")).newInstance();
			conn = DriverManager.getConnection(
					sc.getInitParameter("url"), // JDBC  URL
					sc.getInitParameter("username"), // DBMS 사용자 아이디
					sc.getInitParameter("password")); // DBMS 사용자 암호
			stmt = conn.createStatement();

			request.setCharacterEncoding("UTF-8"); // UTF-8 로 인코딩해서 가져온다.
			
			String sql = "EXEC SP_WMA528_04_IUD "
					+ " '" + (String)request.getParameter("FACTORY_CODE").trim().replace("'", "''")	+	"'"
					+ ",'" + (String)request.getParameter("OUTPUT_NO").trim().replace("'", "''") 	+ 	"'"
					+ ",'" + (String)request.getParameter("OUTPUT_DATE").trim().replace("-", "") 	+ 	"'"
					+ ",'" + (String)request.getParameter("OUTPUT_EMPCD").trim().replace("'", "''") 	+ 	"'"
					+ ",'" + (String)request.getParameter("OUTPUT_DEPTCD").trim().replace("'", "''") 	+ 	"'"
//					+ ",'" + (String)request.getParameter("OUTPUT_REQ_NO").trim().replace("'", "''")	+	"'"
					+ ",''"
					+ ",'" + (String)request.getParameter("OPMAN_CODE").trim().replace("'", "''")	+	"'"
					+ ",'" + (String)request.getParameter("IUD").trim().replace("'", "''")	+	"'"
					; 
			
			System.out.println(sql);
			
			stmt = conn.createStatement();
			rs = stmt.executeQuery(sql);
			
			while(rs.next())
			{				
				tempJson.put("SERIAL_KEY", rs.getObject("FACTORY_CODE") + "/" + rs.getObject("OUTPUT_NO"));
			}
		} catch (Exception e) {
			
			throw new ServletException(e);
		} finally {
			try {
				if (rs != null)
					rs.close();
			} catch (Exception e) {
			}
			try {
				if (stmt != null)
					stmt.close();
			} catch (Exception e) {
			}
			try {
				if (conn != null)
					conn.close();
			} catch (Exception e) {
			}
			
			PrintWriter out = response.getWriter();
			response.setContentType("text/html");
			tempJson.put("success", true);
			tempJson.put("total", 1);
			tempJson.put("errors", "");
			out.println(tempJson.toString());
			out.close();
		}
	}
}
