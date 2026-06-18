package com.HR.WHR900;

import java.io.IOException;
import java.io.PrintWriter;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.Statement;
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

import com.etc.ResponseCode;

import lombok.extern.log4j.Log4j2;

@Log4j2
@WebServlet("/com/HR/WHR900/jvWHR902_02_IUD")
public class jvWHR902_02_IUD extends HttpServlet {
	private static final long serialVersionUID = 1L;

	@Override
	public void service(ServletRequest request, ServletResponse response) throws ServletException, IOException {
		Connection conn = null;
		PreparedStatement stmt = null;
		Statement stmtRead = null;
		ResultSet rs = null;

		String strMsg			=	"";
		String systemMsg		=	"";
		String strSuccess		=	"true";

	    JSONObject returnObject = new JSONObject(); // 리턴

		
	    try {
			ServletContext sc = this.getServletContext();
			
			Class.forName(sc.getInitParameter("driver")).newInstance();
			conn = DriverManager.getConnection(
					sc.getInitParameter("url"), 		//JDBC URL
					sc.getInitParameter("username"),	// DBMS 사용자 아이디
					sc.getInitParameter("password"));	// DBMS 사용자 암호	
			request.setCharacterEncoding("UTF-8"); 		// UTF-8 로 인코딩해서 가져온다.
			
			conn.setAutoCommit(false); 
			
			String data = (String) request.getParameter("data");
			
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
					
					String POS_ITEM_NAME = "";
					if (jsonobj.get("POS_ITEM_NAME") != null) {
						POS_ITEM_NAME = (String)jsonobj.get("POS_ITEM_NAME").toString().replace("'", "''");
					}
					
					String DELETE_FLAG = "0";
					if (jsonobj.get("DELETE_FLAG") != null) {
						DELETE_FLAG = (String)jsonobj.get("DELETE_FLAG").toString().replace("'", "''");
					}

					String sql = " EXEC SP_WHR902_02_IUD "
					+ "\r\n"  + "@EM_NO='" 			+ (String)jsonobj.get("EM_NO").toString().trim().replace("'", "''") 			+ "',"     
					+ "\r\n"  + "@RCD_DATE='" 		+ (String)jsonobj.get("RCD_DATE2").toString().trim().replace("'", "''") 			+ "'," 
					+ "\r\n"  + "@FACTORY_CODE='" 	+ (String)jsonobj.get("FACTORY_CODE").toString().trim().replace("'", "''") 		+ "'," 
					+ "\r\n"  + "@EM_NAME='" 		+ (String)jsonobj.get("EM_NAME").toString().trim().replace("'", "''") 			+ "',"    
					+ "\r\n"  + "@RCD_CODE='" 		+ (String)jsonobj.get("RCD_CODE").toString().trim().replace("'", "''") 			+ "'," 
					+ "\r\n"  + "@RCD_NAME='" 		+ (String)jsonobj.get("RCD_NAME").toString().trim().replace("'", "''") 			+ "'," 
					+ "\r\n"  + "@CH_ITEM='" 		+ (String)jsonobj.get("CH_ITEM").toString().trim().replace("'", "''") 			+ "',"    
					+ "\r\n"  + "@PRE_ITEM_CODE='" 	+ (String)jsonobj.get("PRE_ITEM_CODE").toString().trim().replace("'", "''") 	+ "'," 
					+ "\r\n"  + "@PRE_ITEM_NAME='" 	+ (String)jsonobj.get("PRE_ITEM_NAME").toString().trim().replace("'", "''") 	+ "'," 
					+ "\r\n"  + "@POS_ITEM_CODE='" 	+ (String)jsonobj.get("POS_ITEM_CODE").toString().trim().replace("'", "''") 	+ "'," 
					+ "\r\n"  + "@POS_ITEM_NAME='" 	+ (String)jsonobj.get("POS_ITEM_NAME").toString().trim().replace("'", "''")		+ "'," 
					+ "\r\n"  + "@DELETE_FLAG='" 	+ DELETE_FLAG																	+ "'," 
					+ "\r\n"  + "@OPMAN_CODE='" 	+ (String)jsonobj.get("OPMAN_CODE").toString().trim().replace("'", "''")		+ "'," 
					+ "\r\n"  + "@IUD='" 			+ (String)jsonobj.get("IUD").toString().trim().replace("'", "''") 				+ "'" 
					;		
					
					log.info(sql);
					
					stmt = conn.prepareStatement(sql);
					stmt.executeUpdate();
				}
			}
			
			conn.commit(); 

		} catch (Exception e) {
//			throw new ServletException(e);
			
			try {if(conn != null){conn.rollback();}} 
			catch (Exception exConn) {}
			
			strSuccess = "false";
			strMsg =  e.toString() ;
			if(strMsg.contains(":") == true){
				String string[] = strMsg.split(":");
				strMsg = string[1];
			}
			
			strMsg = ResponseCode.SYSTEM_ERROR.getMessage() + strMsg;
			
		} finally {
			try {if(rs != null){rs.close();}} catch (Exception exRs) {}
			try {if(stmt != null){stmt.close();}} catch (Exception exStmt) {}
			try {if(stmtRead != null){stmtRead.close();}} catch (Exception exStmt) {}
			try {if(conn != null){conn.close();}} catch (Exception exConn) {}
		}

		returnObject.put("success", strSuccess);
		returnObject.put("message", strMsg);

		response.setContentType("text/html; charset=UTF-8");
        PrintWriter out = response.getWriter();
		out.print(returnObject);
		out.flush();
		out.close();
	}
}
