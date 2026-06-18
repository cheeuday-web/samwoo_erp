package com.SA.WSA300;

import java.io.IOException;
import java.io.PrintWriter;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.util.Iterator;

import javax.servlet.ServletContext;
import javax.servlet.ServletException;
import javax.servlet.ServletRequest;
import javax.servlet.ServletResponse;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

import org.json.simple.JSONArray;
import org.json.simple.JSONObject;
import org.json.simple.JSONValue;
import org.json.simple.parser.JSONParser;

@WebServlet("/com/SA/WSA300/jvWSA303_02_IUD")
public class jvWSA303_02_IUD extends HttpServlet {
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

					query = "EXEC SP_WSA303_02_IUD"
							+ " '" + (String)jsonobj.get("FACTORY_CODE").toString().trim().replace("'", "''")	+	"'"
							+ ",'" + (String)jsonobj.get("ESTIMATE_NO").toString().trim().replace("'", "''") 	+ 	"'"
			  				+ ",'" + (String)jsonobj.get("ESTIMATE_HISTNO").toString().trim().replace("'", "''") 	+ 	"'"
			  				+ ",'" + (String)jsonobj.get("ESTIMATE_SEQNO").toString().trim().replace("'", "''") 	+ 	"'"
			  				+ ",'" + (String)jsonobj.get("ITEM_GBN").toString().trim().replace("'", "''")	+	"'"
			  				+ ",'" + (String)jsonobj.get("ITEM_CODE").toString().trim().replace("'", "''")	+	"'"
							+ ",'" + (String)jsonobj.get("ITEM_NAME").toString().trim().replace("'", "''")	+	"'"
							+ ",'" + (String)jsonobj.get("ITEM_SPEC").toString().trim().replace("'", "''")	+	"'"
							+ ",'" + (String)jsonobj.get("ITEM_UNIT").toString().trim().replace("'", "''")	+	"'"
							+ ",'" + (String)jsonobj.get("EST_QTY").toString().trim().replace("'", "''")	+	"'"
							+ ",'" + (String)jsonobj.get("PRE_YEAR_UPRICE").toString().trim().replace("'", "''")	+	"'"
							+ ",'" + (String)jsonobj.get("PRE_YEAR_AMT").toString().trim().replace("'", "''")	+	"'"
							+ ",'" + (String)jsonobj.get("EST_UPRICE").toString().trim().replace("'", "''")	+	"'"
							+ ",'" + (String)jsonobj.get("EST_AMT").toString().trim().replace("'", "''")	+	"'"
							+ ",'" + (String)jsonobj.get("OPMAN_CODE").toString().trim().replace("'", "''")	+	"'"
							+ ",'" + (String)jsonobj.get("IUD").toString().trim().replace("'", "''")	+	"'"; 

					System.out.println(query);
					
					stmt = conn.prepareStatement(query);
					stmt.executeUpdate();
				}
			}
			
			conn.commit(); 
			
		} catch (Exception e) {
			System.out.println(e.getMessage());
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