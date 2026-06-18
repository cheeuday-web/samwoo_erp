package com.PR.WPR500;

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

@WebServlet("/com/PR/WPR500/jvWPR506_03_IUD")
public class jvWPR506_03_IUD extends HttpServlet {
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
					sc.getInitParameter("username"), // DBMS �궗�슜�옄 �븘�씠�뵒
					sc.getInitParameter("password")); // DBMS �궗�슜�옄 �븫�샇

			request.setCharacterEncoding("UTF-8"); // UTF-8 濡� �씤肄붾뵫�빐�꽌 媛��졇�삩�떎.
			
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

					query = "EXEC SP_WPR506_03_IUD " 
							+ "'" + (String)jsonobj.get("FACTORY_CODE").toString().replace("'", "''")	+	"'"	
							+ ",'" + (String)jsonobj.get("PRODPLAN_DATE").toString().replace("'", "''")	+	"'"	
							+ "," +  jsonobj.get("PRODPLAN_SEQ")	+	""
							+ "," +  jsonobj.get("PROD_SEQ")	+	""
  							+ "," +  jsonobj.get("MAT_SEQ")	+	""
							+ ",'" + (String)jsonobj.get("ORDER_NO").toString().replace("'", "''")	+	"'"
							+ ",'" + (String)jsonobj.get("ORDER_HISTNO").toString().replace("'", "''")	+	"'"
							+ "," +  jsonobj.get("ORDER_SEQNO")	+	""
	  						+ ",'" + (String)jsonobj.get("OUT_DATE").toString().replace("'", "''") + "'"
	  						+ ",'" + (String)jsonobj.get("MATERIAL_CODE").toString().replace("'", "''") + "'"
	  						+ ",'" + (String)jsonobj.get("OUT_WAREHOUSE_CODE").toString().replace("'", "''") + "'"
  							+ "," +  jsonobj.get("OUT_QTY")	+	""	
	  						+ ",'" + (String)jsonobj.get("REMARK").toString().replace("'", "''") + "'"
	  						+ ",'" + (String)jsonobj.get("LOT_INFO").toString().replace("'", "''") + "'"
  	  						+ ",'" + (String)jsonobj.get("EMPLOYEE_NO").toString().replace("'", "''") + "'"
			  				+ ",'" + (String)jsonobj.get("IUD")	+	"'";
							
					System.out.println(query);
					
					stmt = conn.prepareStatement(query);
					stmt.executeUpdate();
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
