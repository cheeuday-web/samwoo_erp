/***************************************************************************
 * 프로그램명 : 구매자재 > 수불관리 > 기초수불등록
 * 파  일  명 : jvWMA636_01_IUD
 * 작  성  자 : 손다연
 * 작  성  일 : 2020.03.16
 * 수정이력 
 *    1. 2020.03.16
 *       - 수정자   : 손다연
 *       - 수정내역 : 

 * 설      명 : 기초수불등록 
 ***************************************************************************/
package com.MA.WMA600;

import java.io.IOException;
import java.io.PrintWriter;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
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

@WebServlet("/com/MA/WMA600/jvWMA636_01_IUD")
public class jvWMA636_01_IUD extends HttpServlet {
	private static final long serialVersionUID = 1L;

	@Override
	public void service(ServletRequest request, ServletResponse response) throws ServletException, IOException {

		Connection conn = null;
		PreparedStatement stmt = null;
		ResultSet rs = null;

		String query = "";
		String data;
		
		String strReturn 	=	"";
		String strMsg		=	"";
		String strSuccess	=	"true";

		try {
			ServletContext sc = this.getServletContext();

			Class.forName(sc.getInitParameter("driver")).newInstance();
			conn = DriverManager.getConnection(sc.getInitParameter("url"), // JDBC
																			// URL
					sc.getInitParameter("username"), // DBMS 사용자 아이디
					sc.getInitParameter("password")); // DBMS 사용자 암호

			request.setCharacterEncoding("UTF-8"); // UTF-8 로 인코딩해서 가져온다.
			
			conn.setAutoCommit(false); 
			
			data = (String) request.getParameter("data");

			if (data != null) {
				JSONArray array = null;
				if (data.substring(0, 1).equals("{")) {
					JSONParser parser = new JSONParser();
					Object object = parser.parse(data);
					JSONObject jsonObject = (JSONObject) object;
					array = new JSONArray();
					array.add(jsonObject);
				} else if (data.substring(0, 1).equals("[")) {
					Object obj = JSONValue.parse(data);
					array = (JSONArray) obj;
				}

				Iterator<JSONObject> iterator = array.iterator();

				while (iterator.hasNext()) {

					JSONObject jsonobj = (JSONObject) iterator.next();
					
					String INVOICE_QTY = "";
					if (jsonobj.get("INVOICE_QTY") != null) {
						INVOICE_QTY = (String)jsonobj.get("INVOICE_QTY").toString().replace("'", "''");
					}
					
					String INVOICE_UPRICE = "";
					if (jsonobj.get("INVOICE_UPRICE") != null) {
						INVOICE_UPRICE = (String)jsonobj.get("INVOICE_UPRICE").toString().replace("'", "''");
					}
					
					String INVOICE_PRICE = "";
					if (jsonobj.get("INVOICE_PRICE") != null) {
						INVOICE_PRICE = (String)jsonobj.get("INVOICE_PRICE").toString().replace("'", "''");
					}
					
					if (jsonobj.get("IUD") != null) {
						query = "EXEC SP_WMA636_01_IUD "
								+ " '" + (String)jsonobj.get("FACTORY_CODE").toString().replace("'", "''")		+	"'"
								+ ",'" + (String)jsonobj.get("YEAR_MONTH").toString().replace("'", "''")		+	"'"
								+ ",'" + (String)jsonobj.get("WAREHOUSE_CODE").toString().replace("'", "''") 	+ 	"'"
								+ ",'" + (String)jsonobj.get("MATERIAL_CODE").toString().replace("'", "''")		+	"'"
								+ ",'" + INVOICE_QTY	+ "'"
								+ ",'" + INVOICE_UPRICE + "'"
								+ ",'" + INVOICE_PRICE 	+ "'"
								+ ",'" + (String)jsonobj.get("OPMAN_CODE").toString().replace("'", "''")		+	"'"
								+ ",'" + (String)jsonobj.get("IUD").toString().replace("'", "''")				+	"'";
						
						System.out.println(query);
						
						stmt = conn.prepareStatement(query);
						stmt.executeUpdate();
					}
				}
			}
			
			conn.commit(); 
			
		} catch (Exception e) {
			
			try {
				if(conn != null){
					conn.rollback();
				}
			} 
			catch (Exception exConn) {
			}
			
			strSuccess = "false";
			strMsg =  e.toString() ;
			if(strMsg.contains(":") == true){
				String string[] = strMsg.split(":");
				strMsg = string[1];
			}

		} finally {
			try {if(rs != null){rs.close();}} catch (Exception exRs) {}
			try {if(stmt != null){stmt.close();}} catch (Exception exStmt) {}
			try {if(conn != null){conn.close();}} catch (Exception exConn) {}
		}
		
		response.setContentType("text/html; charset=EUC-KR");
		strMsg = strMsg.replace("'", " ");
		strReturn = "{'success':" + strSuccess + ",'data':'','message':'" + strMsg + "'}";
		
		PrintWriter out = response.getWriter();
		out.print(strReturn);
		out.flush();
		out.close();
	}
}
