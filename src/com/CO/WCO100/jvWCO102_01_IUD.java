package com.CO.WCO100;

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

import lombok.extern.log4j.Log4j2;
@Log4j2
@WebServlet("/com/CO/WCO100/jvWCO102_01_IUD")
public class jvWCO102_01_IUD extends HttpServlet {
	private static final long serialVersionUID = 1L;

	@Override
	public void service(ServletRequest request, ServletResponse response) throws ServletException, IOException {

		Connection conn = null;
		PreparedStatement stmt = null;
		ResultSet rs = null;

		String query = "";
		String data;

        JSONObject tempJson2 = new JSONObject();      
        JSONObject tempJson3 = new JSONObject();
        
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
					
					String MES_YN = "N";
					if(jsonobj.get("MES_YN").toString().equals("true")) {
						MES_YN = "Y";
					}
					
					String IMPORT_YN = "N";
					if(jsonobj.get("IMPORT_YN").toString().equals("true")) {
						IMPORT_YN = "Y";
					}
					
					String USE_YN = "N";
					if(jsonobj.get("USE_YN").toString().equals("true")) {
						USE_YN = "Y";
					}

					String MES_IP = "";
					if (jsonobj.get("MES_IP") != null) {
						MES_IP = (String)jsonobj.get("MES_IP").toString().replace("'", "''");
					}
					String MES_ID = "";
					if (jsonobj.get("MES_ID") != null) {
						MES_ID = (String)jsonobj.get("MES_ID").toString().replace("'", "''");
					}
					String MES_PW = "";
					if (jsonobj.get("MES_PW") != null) {
						MES_PW = (String)jsonobj.get("MES_PW").toString().replace("'", "''");
					}	
					
					query = "EXEC SP_WCO102_01_IUD " 
							+ "'"  + 	(String)jsonobj.get("SYS_ID").toString().replace("'", "''")		+	"'"
							+ ",'" + 	(String)jsonobj.get("ORG_CD").toString().replace("'", "''")		+	"'"	
							+ ","  + 	jsonobj.get("ORG_SEQ")
							+ ",'" + 	(String)jsonobj.get("COMPANY").toString().replace("'", "''")		+	"'"
	  						+ ",'" + 	(String)jsonobj.get("PLANT").toString().replace("'", "''") 		+ 	"'"
	  						+ ",'" + 	MES_YN + "'"
  	  						+ ",'" + 	IMPORT_YN + "'"
  	  						
  	  	  					+ ",N'" + 	(String)jsonobj.get("NAME").toString().replace("'", "''")			+ 	"'"
	  	  					+ ",'" + 	(String)jsonobj.get("BUS_NO").toString().replace("'", "''")			+ 	"'"
  	  	  					+ ",N'" + 	(String)jsonobj.get("REP_NM").toString().replace("'", "''")			+ 	"'"
  	  		  				+ ",N'" + 	(String)jsonobj.get("ADDRESS").toString().replace("'", "''")			+ 	"'"
  	  			  			+ ",N'" + 	(String)jsonobj.get("BOS").toString().replace("'", "''")			+ 	"'"
  	  				  		+ ",N'" + 	(String)jsonobj.get("TOB").toString().replace("'", "''")			+ 	"'"
  	  					  	+ ",'" + 	(String)jsonobj.get("TEL").toString().replace("'", "''")			+ 	"'"
  	  						+ ",'" +	 (String)jsonobj.get("FAX").toString().replace("'", "''")			+ 	"'"
  	  						
	  						+ ",N'" + 	(String)jsonobj.get("REM").toString().replace("'", "''")			+ 	"'"
	  						+ ",'" + 	USE_YN + "'"
	  						
	  						+ ",'" + 	MES_IP + "'"
	  		  				+ ",'" + 	MES_ID + "'"
	  		  	  			+ ",'" + 	MES_PW + "'"
	  		  	  						
  	  						+ ",'" + 	(String)jsonobj.get("OPMAN_CODE").toString().replace("'", "''")	+ 	"'"
  	  						+ ",'" + 	(String)jsonobj.get("IUD")	+	"'";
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

	         tempJson2.put("success", strSuccess);
	         tempJson2.put("message", strMsg);
		} finally {
			try {if(rs != null){rs.close();}} catch (Exception exRs) {}
			try {if(stmt != null){stmt.close();}} catch (Exception exStmt) {}
			try {if(conn != null){conn.close();}} catch (Exception exConn) {}
		}

        PrintWriter out = response.getWriter();
        out.print(tempJson2);
        out.flush();
	}
}
