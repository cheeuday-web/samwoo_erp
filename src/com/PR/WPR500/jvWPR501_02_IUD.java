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

@WebServlet("/com/PR/WPR500/jvWPR501_02_IUD")
public class jvWPR501_02_IUD extends HttpServlet {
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
					
					String PROD_SEQ = "1";
					if (jsonobj.get("PROD_SEQ") != null) {
						PROD_SEQ = (String)jsonobj.get("PROD_SEQ").toString().replace("'", "''");
						
						if (PROD_SEQ.equals("")) {
							PROD_SEQ = "1";
						}
					}
					
					String WORK_SEQ = "1";
					if (jsonobj.get("WORK_SEQ") != null) {
						WORK_SEQ = (String)jsonobj.get("WORK_SEQ").toString().replace("'", "''");
					}
					
					String PROD_SDATE = "";
					if (jsonobj.get("PROD_SDATE") != null) {
						PROD_SDATE = (String)jsonobj.get("PROD_SDATE").toString().replace("'", "''");
					}
					String PROD_STIME = "";
					if (jsonobj.get("PROD_STIME") != null) {
						PROD_STIME = (String)jsonobj.get("PROD_STIME").toString().replace("'", "''");
					}
					String PROD_STIME_FULL = "";
					if (!PROD_SDATE.equals("")) {
						PROD_STIME_FULL = PROD_SDATE + PROD_STIME;
					}
					
					String PROD_EDATE = "";
					if (jsonobj.get("PROD_EDATE") != null) {
						PROD_EDATE = (String)jsonobj.get("PROD_EDATE").toString().replace("'", "''");
					}
					String PROD_ETIME = "";
					if (jsonobj.get("PROD_ETIME") != null) {
						PROD_ETIME = (String)jsonobj.get("PROD_ETIME").toString().replace("'", "''");
					}
					String PROD_ETIME_FULL = "";
					if (!PROD_EDATE.equals("")) {
						PROD_ETIME_FULL = PROD_EDATE + PROD_ETIME;
					}
					
					String GOOD_QTY = "";
					if (jsonobj.get("GOOD_QTY") != null) {
						GOOD_QTY = (String)jsonobj.get("GOOD_QTY").toString().replace("'", "''");
					}
					
					String BAD_QTY = "";
					if (jsonobj.get("BAD_QTY") != null) {
						BAD_QTY = (String)jsonobj.get("BAD_QTY").toString().replace("'", "''");
					}
					
					String PROD_WORKER = "";
					if (jsonobj.get("PROD_WORKER") != null) {
						PROD_WORKER = (String)jsonobj.get("PROD_WORKER").toString().replace("'", "''");
					}
					
					String PROD_REMARK = "";
					if (jsonobj.get("PROD_REMARK") != null) {
						PROD_REMARK = (String)jsonobj.get("PROD_REMARK").toString().replace("'", "''");
					}
					
					String LAST_FLAG = "0";
					if (jsonobj.get("LAST_FLAG") != null) {
						LAST_FLAG = ((Boolean.valueOf((boolean) jsonobj.get("LAST_FLAG"))) ? "1" : "0");
					}
					
					query = "EXEC SP_WPR501_02_IUD "
							+ "'"  + (String)jsonobj.get("FACTORY_CODE").toString().replace("'", "''")	+ "'"
							+ ",'" + (String)jsonobj.get("PRODPLAN_DATE").toString().replace("'", "''") + "'"
							+ ",'" + (String)jsonobj.get("PRODPLAN_SEQ").toString().replace("'", "''") 	+ "'"
							+ ",'" + (String)jsonobj.get("ORDER_NO").toString().replace("'", "''") 		+ "'"
							+ ",'" + (String)jsonobj.get("ORDER_HISTNO").toString().replace("'", "''") 	+ "'"
							+ ",'" + (String)jsonobj.get("ORDER_SEQNO").toString().replace("'", "''") 	+ "'"
							+ ",'" + PROD_SEQ + "'"
							+ ",'" + (String)jsonobj.get("ITEM_CODE").toString().replace("'", "''") 	+ "'"
							+ ",'" + (String)jsonobj.get("WORK_CODE").toString().replace("'", "''") 	+ "'"
							+ ",'" + WORK_SEQ 		+ "'"
							+ ",'" + (String)jsonobj.get("WORK_CNT").toString().replace("'", "''") 		+ "'"
							+ ",'" + PROD_STIME_FULL + "'"
							+ ",'" + PROD_ETIME_FULL + "'"
							+ ",'" + GOOD_QTY + "'"
							+ ",'" + BAD_QTY + "'"
							+ ",'" + PROD_WORKER + "'"
							+ ",'" + PROD_REMARK + "'"
							+ ",'" + LAST_FLAG + "'"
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