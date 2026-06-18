package com.HR.E0001;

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

import com.HR.WHR100.jvWHR101_01_IUD;
import com.etc.ResponseCode;

import lombok.extern.log4j.Log4j2;

@Log4j2
@WebServlet("/com/HR/E0001/jvF_IN_101_08_Window_IUD")
public class jvF_IN_101_08_Window_IUD extends HttpServlet {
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
			
			String OPMAN_CODE = (String) request.getParameter("OPMAN_CODE");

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
					
					String ISSUE_DATE = (String)jsonobj.get("ISSUE_DATE");
					try {
						SimpleDateFormat dt = new SimpleDateFormat("yyyy-MM-dd");
						SimpleDateFormat transFormat = new SimpleDateFormat("yyyyMMdd");
						
						Date date1 = dt.parse(ISSUE_DATE);
						ISSUE_DATE = transFormat.format(date1);
					} catch (Exception e) {
//						System.out.println("스트링으로 들어옴...");
					}
					
					String EXP_DATE = (String)jsonobj.get("EXP_DATE");
					try {
						SimpleDateFormat dt = new SimpleDateFormat("yyyy-MM-dd");
						SimpleDateFormat transFormat = new SimpleDateFormat("yyyyMMdd");
						
						Date date2 = dt.parse(EXP_DATE);
						EXP_DATE = transFormat.format(date2);
					} catch (Exception e) {
//						System.out.println("스트링으로 들어옴...");
					}
					
					String PASS_SEQ = "0";
					if (jsonobj.get("PASS_SEQ") != null) {
						PASS_SEQ = (String)jsonobj.get("PASS_SEQ");
					}
					
					String USE_FLAG = "0";
					if (jsonobj.get("USE_FLAG") != null) {
						if (jsonobj.get("USE_FLAG").equals(true)) {
							USE_FLAG = "1";
						}
					}
					
					String sql = "EXEC SP_TIN127_IUD " 
					+ "'" +  ((String)jsonobj.get("EMPLOYEE_NO")).trim()	+	"'"
					+ ",'" + PASS_SEQ	+	"'"	
					+ ",'" + (String)jsonobj.get("PASSGBN")	+	"'"	
					+ ",'" + (String)jsonobj.get("ISSUE_NO")	+	"'"
					+ ",'" + ISSUE_DATE + "'"
					+ ",'" + EXP_DATE + "'"
					+ ",'" + (String)jsonobj.get("VISA_TYPE") + "'"
					+ ",'" + (String)jsonobj.get("MAX_STAY") + "'"
					+ "," +  jsonobj.get("ISSUE_COST") + "" 
					+ ",'" + USE_FLAG + "'"
					+ ",'" + (String)jsonobj.get("PASSREFE") + "'"	
					+ ",'" + OPMAN_CODE + "'"
	  				+ ",'" + (String)jsonobj.get("IUD")	+	"'";
					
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
