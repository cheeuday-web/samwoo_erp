package com.HR.WHR300;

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

@WebServlet("/com/HR/WHR300/jvWHR301_IUD")
public class jvWHR301_IUD extends HttpServlet {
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

					String GBN_1 = "0";
					if ((String)jsonobj.get("GBN_1").toString().replace("'", "''") == "true"){
						GBN_1 = "1";
		            }
					String GBN_2 = "0";
					if ((String)jsonobj.get("GBN_2").toString().replace("'", "''") == "true"){
						GBN_2 = "1";
		            }
					String GBN_3 = "0";
					if ((String)jsonobj.get("GBN_3").toString().replace("'", "''") == "true"){
						GBN_3 = "1";
		            }
					String GBN_4 = "0";
					if ((String)jsonobj.get("GBN_4").toString().replace("'", "''") == "true"){
						GBN_4 = "1";
		            }
					String GBN_5 = "0";
					if ((String)jsonobj.get("GBN_5").toString().replace("'", "''") == "true"){
						GBN_5 = "1";
		            }
					String JI_FLAG = "0";
					if ((String)jsonobj.get("JI_FLAG").toString().replace("'", "''") == "true"){
						JI_FLAG = "1";
		            }
					String R_ABSENCE = "0";
					if ((String)jsonobj.get("R_ABSENCE").toString().replace("'", "''") == "true"){
						R_ABSENCE = "1";
		            }
					
//					long TIMETABLE = 0;
//					if (jsonobj.get("TIMETABLE") == null || jsonobj.get("TIMETABLE").equals(null)) {
//						TIMETABLE = 0;
//					}  else {
//						TIMETABLE = (long) jsonobj.get("TIMETABLE");
//					}
					
					query = "EXEC SP_WHR301_01_IUD " 
							
							+ "'" + (String)jsonobj.get("DS_CODE")	+ "'"
	  						+ ",'" + (String)jsonobj.get("DS_NAME") + "'"
	  						+ ",'" + (String)jsonobj.get("TD_FLAG") + "'"
	  						+ ",'" + JI_FLAG + "'"
	  						+ ",'" + R_ABSENCE + "'"	  						
	  						+ ",'" + (String)jsonobj.get("YN_PAY_GBN") + "'"
	  						+ ",'" + GBN_1 + "'"
	  						+ ",'" + GBN_2 + "'"
							+ ",'" + GBN_3 + "'"
							+ ",'" + GBN_4 + "'"
							+ ",'" + GBN_5 + "'"
							+ ",'" + (String)jsonobj.get("ETC") + "'"
							+ "," + jsonobj.get("TIMETABLE") +	""
							+ ",'" + (String)jsonobj.get("OPMAN_CODE") + "'"
							+ ",'" + (String)jsonobj.get("IUD") + "'"
							+ ",'" + (String)jsonobj.get("FACTORY_CODE")	+ "'";
							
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
