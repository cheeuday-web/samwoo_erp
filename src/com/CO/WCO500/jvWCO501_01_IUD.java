package com.CO.WCO500;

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

import org.json.simple.JSONArray;
import org.json.simple.JSONObject;
import org.json.simple.JSONValue;
import org.json.simple.parser.JSONParser;

@WebServlet("/com/CO/WCO500/jvWCO501_01_IUD")
public class jvWCO501_01_IUD extends HttpServlet {
	private static final long serialVersionUID = 1L;

	@Override
	public void service(ServletRequest request, ServletResponse response) throws ServletException, IOException {

		Connection conn = null;
		PreparedStatement stmt = null;
		ResultSet rs = null;

		String query = "";
		String data;
		String strMsg		=	"";
		
		JSONObject tempJson = new JSONObject();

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
					
					String USE_YN = "N";
					if ((String)jsonobj.get("USE_YN").toString().replace("'", "''") == "true"){
						USE_YN = "Y";
		            }
					String ORIGIN_PURC_GRP_CD = (String)jsonobj.get("PURC_GRP_CD").toString().replace("'", "''");
					if (jsonobj.get("ORIGIN_PURC_GRP_CD") != null){
						ORIGIN_PURC_GRP_CD = (String)jsonobj.get("ORIGIN_PURC_GRP_CD").toString().replace("'", "''");
		            }
					String ORIGIN_USR_ID = (String)jsonobj.get("USR_ID").toString().replace("'", "''");
					if (jsonobj.get("ORIGIN_USR_ID") != null){
						ORIGIN_USR_ID = (String)jsonobj.get("ORIGIN_USR_ID").toString().replace("'", "''");
		            }
					query = "EXEC SP_WCO501_01_IUD " 
							+ "'"  + (String)jsonobj.get("SYS_ID").toString().replace("'", "''")	+	"'"
							+ ",'" + (String)jsonobj.get("COMP_CD").toString().replace("'", "''")	+	"'"	
							+ ",'" + ORIGIN_PURC_GRP_CD	+	"'"
							+ ",'" + (String)jsonobj.get("PURC_GRP_CD").toString().replace("'", "''")	+	"'"	
							+ ",'" + ORIGIN_USR_ID	+	"'"	
							+ ",'" + (String)jsonobj.get("USR_ID").toString().replace("'", "''")	+	"'"	
							+ ",'" + USE_YN	+	"'"	
					  		+ ",'" + (String)jsonobj.get("OPMAN_CODE").toString().replace("'", "''") + "'"
							+ ",'" + (String)jsonobj.get("IUD")	+	"'";
							
					System.out.println(query);
					
					stmt = conn.prepareStatement(query);
					stmt.executeUpdate();
				}

				conn.commit(); 
			}

		} catch (Exception e) {
			try {if(conn != null){conn.rollback();}}catch (Exception exConn) {}

			strMsg = e.toString();
			if(strMsg.contains(":") == true){
				String string[] = strMsg.split(":");
				strMsg = string[1];
			}
			
			tempJson.put("success", "false");
			tempJson.put("message", strMsg);
		} finally {
			try {if(rs != null){rs.close();}} catch (Exception exRs) {}
			try {if(stmt != null){stmt.close();}} catch (Exception exStmt) {}
			try {if(conn != null){conn.close();}} catch (Exception exConn) {}
		}
	
		response.setContentType("text/xml;charset=UTF-8"); 
		response.setCharacterEncoding("utf-8");
		PrintWriter out = response.getWriter();
		out.print(tempJson.toString());
		out.flush();
		out.close();
	}
}