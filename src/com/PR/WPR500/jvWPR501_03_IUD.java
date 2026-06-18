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

@WebServlet("/com/PR/WPR500/jvWPR501_03_IUD")
public class jvWPR501_03_IUD extends HttpServlet {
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
					
					String MATERIAL_CODE = "";
					if (jsonobj.get("MATERIAL_CODE") != null) {
						MATERIAL_CODE = (String)jsonobj.get("MATERIAL_CODE").toString().replace("'", "''");
					}
					
					String LOT_INFO = "";
					if (jsonobj.get("SYSTEM_LOT_NO") != null) {
						LOT_INFO = (String)jsonobj.get("SYSTEM_LOT_NO").toString().replace("'", "''");
					}
					
					String PROD_SEQ = "1";
					if (jsonobj.get("PROD_SEQ") != null) {
						PROD_SEQ = (String)jsonobj.get("PROD_SEQ").toString().replace("'", "''");
						
						if (PROD_SEQ.equals("")) {
							PROD_SEQ = "1";
						}
					}
					
					String MAT_SEQ = "1";
					if (jsonobj.get("MAT_SEQ") != null) {
						MAT_SEQ = (String)jsonobj.get("MAT_SEQ").toString().replace("'", "''");
						
						if (MAT_SEQ.equals("")) {
							MAT_SEQ = "1";
						}
					}
					
					String OUTPUT_QTY = "0";
					if (jsonobj.get("OUTPUT_QTY") != null) {
						OUTPUT_QTY = (String)jsonobj.get("OUTPUT_QTY").toString().replace("'", "''");
					}
					
					String IRU = "";
					if (jsonobj.get("IRU") != null) {
						IRU = (String)jsonobj.get("IRU").toString().replace("'", "''");
					}
					
					String OPMAN_CODE = "";
					if (jsonobj.get("OPMAN_CODE") != null) {
						OPMAN_CODE = (String)jsonobj.get("OPMAN_CODE").toString().replace("'", "''");
					}
					
					String WAREHOUSE_CODE = "";
					if (jsonobj.get("WAREHOUSE_CODE") != null) {
						WAREHOUSE_CODE = (String)jsonobj.get("WAREHOUSE_CODE").toString().replace("'", "''");
					}
					
					query = "     EXEC SP_WPR501_03_IUD "
							+ "\r\n" + " @FACTORY_CODE		= '"  + FACTORY_CODE	+ "'"
							+ "\r\n" + ",@PRODPLAN_DATE		= '" + PRODPLAN_DATE + "'"
							+ "\r\n" + ",@PRODPLAN_SEQ		= '" + PRODPLAN_SEQ	+ "'"
							+ "\r\n" + ",@PROD_SEQ			= '" + PROD_SEQ		+ "'"
							+ "\r\n" + ",@MAT_SEQ			= '" + MAT_SEQ 	+ "'"
							+ "\r\n" + ",@MATERIAL_CODE		= '" + MATERIAL_CODE 	+ "'"
							+ "\r\n" + ",@OUTPUT_QTY		= '" + OUTPUT_QTY + "'"
							+ "\r\n" + ",@LOT_INFO			= '" + LOT_INFO 	+ "'"
							+ "\r\n" + ",@WAREHOUSE_CODE	= '" + WAREHOUSE_CODE 	+ "'"
							+ "\r\n" + ",@OPMAN_CODE		= '" + OPMAN_CODE		+ "'"
							+ "\r\n" + ",@IRU				= '" + IRU + "'"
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