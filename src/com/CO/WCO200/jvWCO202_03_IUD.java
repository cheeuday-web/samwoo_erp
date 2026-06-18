package com.CO.WCO200;

import java.io.IOException;
import java.io.PrintWriter;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.ResultSetMetaData;
import java.sql.Statement;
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

import com.etc.ResponseCode;

import lombok.extern.log4j.Log4j2;

@Log4j2
@WebServlet("/com/CO/WCO200/jvWCO202_03_IUD")
public class jvWCO202_03_IUD extends HttpServlet {
	private static final long serialVersionUID = 1L;

	@Override
	public void service(ServletRequest request, ServletResponse response)throws ServletException, IOException {
		
		Connection conn = null;
		PreparedStatement stmt = null;
		Statement stmtRead = null;
		ResultSet rs = null;

		String strMsg		=	"";
		String strSuccess	=	"true";

	    JSONObject returnObject = new JSONObject(); // 리턴
	    
		try {	
			
			ServletContext sc = this.getServletContext();
			
			Class.forName(sc.getInitParameter("driver")).newInstance();
			conn = DriverManager.getConnection(
					sc.getInitParameter("url"), //JDBC URL
					sc.getInitParameter("username"),	// DBMS 사용자 아이디
					sc.getInitParameter("password"));	// DBMS 사용자 암호	
			
			request.setCharacterEncoding("UTF-8"); // UTF-8 로 인코딩해서 가져온다.

			conn.setAutoCommit(false);
			
			if (request.getParameter("TCO604VO") != null) {

				String data = (String) request.getParameter("TCO604VO");	
				
				if (data != null) {
					JSONArray array = null;
					log.info("**data true**");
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
						JSONObject jsonObject = (JSONObject) iterator.next();
	
						String BANK_DEFAULT = "0";
						if ((String)jsonObject.get("BANK_DEFAULT").toString().replace("'", "''") == "true"){
							BANK_DEFAULT = "1";
						}
						
						String sql = " EXEC SP_WCO202_03_IUD"
								+ "\r\n" + "'" + (String)jsonObject.get("CUSTOMER_CODE").toString().replace("'", "''") + "'"
//								+ "\r\n" + "'" +  (String)jsonObject.get("CUSTOMER_CODE").toString().replace("'", "''") + "'" 
								+ "\r\n" + ",'" + (String)jsonObject.get("SEQ").toString().replace("'", "''") + "'" 
								+ "\r\n" + ",'" + BANK_DEFAULT + "'" 
								+ "\r\n" + ",'" + (String)jsonObject.get("BANK_CODE").toString().replace("'", "''") + "'" 
								+ "\r\n" + ",'" + (String)jsonObject.get("ACCOUNT_NO").toString().replace("'", "''") + "'" 
								+ "\r\n" + ",'" + (String)jsonObject.get("ACCOUNT_NAME").toString().replace("'", "''") + "'" 
								+ "\r\n" + ",'" + (String)jsonObject.get("JIRO").toString().replace("'", "''") + "'" 
								+ "\r\n" + ",'" + (String)jsonObject.get("BIZ_REMARK").toString().replace("'", "''") + "'" 
								+ "\r\n" + ",'" + (String)jsonObject.get("OPMAN_CODE").toString().replace("'", "''") + "'" 
								+ "\r\n" + ",'" + (String)jsonObject.get("IUD").toString().replace("'", "''") + "'" 
						;
						
						log.info(sql);
						stmt = conn.prepareStatement(sql);
						stmt.executeUpdate();
					}
				}		

			}
			conn.commit(); 
			
		} catch (Exception e) {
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
