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

@WebServlet("/com/PR/WPR500/jvWPR501_WIN02_IUD")
public class jvWPR501_WIN02_IUD extends HttpServlet {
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
					
					String ITEM_CODE = "";
					if (jsonobj.get("ITEM_CODE") != null) {
						ITEM_CODE = (String)jsonobj.get("ITEM_CODE").toString().replace("'", "''");
					}
					
					String PROD_DATE = "";
					if (jsonobj.get("PROD_DATE") != null) {
						PROD_DATE = (String)jsonobj.get("PROD_DATE").toString().replace("'", "''");
					}
					
					String INPUT_QTY = "";
					if (jsonobj.get("INPUT_QTY") != null) {
						INPUT_QTY = (String)jsonobj.get("INPUT_QTY").toString().replace("'", "''");
					}
					
					String GOOD_QTY = "";
					if (jsonobj.get("GOOD_QTY") != null) {
						GOOD_QTY = (String)jsonobj.get("GOOD_QTY").toString().replace("'", "''");
					}
					
					String PRODPLAN_DATE = "";
					if (jsonobj.get("PRODPLAN_DATE") != null) {
						PRODPLAN_DATE = (String)jsonobj.get("PRODPLAN_DATE").toString().replace("'", "''");
					}
					
					String PRODPLAN_SEQ = "";
					if (jsonobj.get("PRODPLAN_SEQ") != null) {
						PRODPLAN_SEQ = (String)jsonobj.get("PRODPLAN_SEQ").toString().replace("'", "''");
					}
					
					String PROD_SEQ = "";
					if (jsonobj.get("PROD_SEQ") != null) {
						PROD_SEQ = (String)jsonobj.get("PROD_SEQ").toString().replace("'", "''");
					}
					
					String LOT_SEQ = "";
					if (jsonobj.get("LOT_SEQ") != null) {
						LOT_SEQ = (String)jsonobj.get("LOT_SEQ").toString().replace("'", "''");
					}
					
					query = "EXEC SP_WPR501_WIN02_IUD "
							+ "'"  +  (String)jsonobj.get("FACTORY_CODE").toString().replace("'", "''")	+	"'"
							+ ",'" + (String)jsonobj.get("LOT_NO").toString().replace("'", "''") + "'"
							+ ",'" + ITEM_CODE 		+ "'"
							+ ",'" + PROD_DATE		+ "'"
							+ ",'" + INPUT_QTY 		+ "'"
							+ ",'" + GOOD_QTY 		+ "'"
							+ ",'" + PRODPLAN_DATE 	+ "'"
							+ ",'" + PRODPLAN_SEQ 	+ "'"
							+ ",'" + PROD_SEQ 		+ "'"
							+ ",'" + LOT_SEQ 		+ "'"
							+ ",'" + (String)jsonobj.get("OPMAN_CODE").toString().replace("'", "''") + "'"
			  				+ ",'" + (String)jsonobj.get("IUD").toString().replace("'", "''")	+	"'";
					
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