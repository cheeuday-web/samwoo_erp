package com.PR.WPR500;

import java.io.IOException;
import java.io.PrintWriter;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.util.Iterator;

import javax.servlet.ServletContext;
import javax.servlet.ServletException;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

import org.json.simple.JSONArray;
import org.json.simple.JSONObject;
import org.json.simple.JSONValue;
import org.json.simple.parser.JSONParser;

@WebServlet("/com/PR/WPR500/jvWPR501_05_IUD")
public class jvWPR501_05_IUD extends HttpServlet {
	private static final long serialVersionUID = 1L;

	public void service(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {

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
			conn = DriverManager.getConnection(sc.getInitParameter("url"), // JDBC  URL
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
					
					
					String PROD_SEQ = "";
					if (jsonobj.get("PROD_SEQ") != null) {
						PROD_SEQ = (String)jsonobj.get("PROD_SEQ").toString().replace("'", "''");
					}
					

					String FACTORY_CODE = "";
					if (jsonobj.get("FACTORY_CODE") != null) {
						FACTORY_CODE = (String)jsonobj.get("FACTORY_CODE").toString().replace("'", "''");
					}

					String PRODPLAN_DATE = "";
					if (jsonobj.get("PRODPLAN_DATE") != null) {
						PRODPLAN_DATE = (String)jsonobj.get("PRODPLAN_DATE").toString().replace("'", "''");
					}
	
					
					String PRODPLAN_SEQ = "";
					if (jsonobj.get("PRODPLAN_SEQ") != null) {
						PRODPLAN_SEQ = (String)jsonobj.get("PRODPLAN_SEQ").toString().replace("'", "''");
					}

					String SYSTEM_LOT_NO = "";
					if (jsonobj.get("SYSTEM_LOT_NO") != null) {
						SYSTEM_LOT_NO = (String)jsonobj.get("SYSTEM_LOT_NO").toString().replace("'", "''");
					}
	
					String ITEM_CODE = "";
					if (jsonobj.get("ITEM_CODE") != null) {
						ITEM_CODE = (String)jsonobj.get("ITEM_CODE").toString().replace("'", "''");
					}

					String WORK_CODE = "";
					if (jsonobj.get("WORK_CODE") != null) {
						WORK_CODE = (String)jsonobj.get("WORK_CODE").toString().replace("'", "''");
					}
					
					String INPUT_QTY = "";
					if (jsonobj.get("INPUT_QTY") != null) {
						INPUT_QTY = (String)jsonobj.get("INPUT_QTY").toString().replace("'", "''");
					}
					
					String GOOD_QTY = "";
					if (jsonobj.get("GOOD_QTY") != null) {
						GOOD_QTY = (String)jsonobj.get("GOOD_QTY").toString().replace("'", "''");
					}
					
					String PROD_DATE = "";
					if (jsonobj.get("PROD_DATE") != null) {
						PROD_DATE = (String)jsonobj.get("PROD_DATE").toString().replace("'", "''");
					}
					
					String LOT_SEQ = "0";
					if (jsonobj.get("WORK_CODE") != null) {
						LOT_SEQ = (String)jsonobj.get("LOT_SEQ").toString().replace("'", "''");
					}
					
					String OPMAN_CODE = "";
					if (jsonobj.get("OPMAN_CODE") != null) {
						OPMAN_CODE = (String)jsonobj.get("OPMAN_CODE").toString().replace("'", "''");
					}
					
					String IRU = "IU";
					if (jsonobj.get("IRU") != null) {
						IRU = (String)jsonobj.get("IRU").toString().replace("'", "''");
					}
					
					query = "EXEC SP_WPR501_05_IUD "
							+ "\r\n" + " @FACTORY_CODE			=	'"  + FACTORY_CODE	+ "'"
							+ "\r\n" + ",@SYSTEM_LOT_NO			=	'"  + SYSTEM_LOT_NO + "'"
							+ "\r\n" + ",@ITEM_CODE				=	'"  + ITEM_CODE 	+ "'"
							+ "\r\n" + ",@WORK_CODE				=	'"  + WORK_CODE + "'"
							+ "\r\n" + ",@INPUT_QTY				=	'"  + INPUT_QTY	+ "'"
							+ "\r\n" + ",@GOOD_QTY				=	'"  + GOOD_QTY 	+ "'"
							+ "\r\n" + ",@PROD_DATE				=	'"  + PROD_DATE 	+ "'"
							+ "\r\n" + ",@PRODPLAN_DATE			=	'"  + PRODPLAN_DATE 	+ "'"
							+ "\r\n" + ",@PRODPLAN_SEQ			=	'"  + PRODPLAN_SEQ 	+ "'"
							+ "\r\n" + ",@PROD_SEQ				=	'"  + PROD_SEQ 	+ "'"
							+ "\r\n" + ",@LOT_SEQ				=	'"  + LOT_SEQ 	+ "'"
							+ "\r\n" + ",@OPMAN_CODE				=	'"  + OPMAN_CODE 	+ "'"
							+ "\r\n" + ",@IRU					=	'"  + IRU 	+ "'"
							;
					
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