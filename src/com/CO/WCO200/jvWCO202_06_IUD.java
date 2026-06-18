/***************************************************************************
 * 프로그램명 : 기준정보>거래처관리>거래처마스터 등록 
 * 파  일  명 : jvWCO202_06_IUD.java
 * 작  성  자 : 김기형
 * 작  성  일 : 2018.10.22
 * 수정이력
 *    1. 2021.04.19
 *       - 수정자   : 유우열
 *       - 수정내역 : 신규생성

 * 설      명 : 거래처 첨부파일 저장하는 SP 실행
 ***************************************************************************/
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

import com.etc.Mail_TRAN_ERP;
import com.etc.ResponseCode;

import lombok.extern.log4j.Log4j2;

@Log4j2
@WebServlet("/com/CO/WCO200/jvWCO202_06_IUD")
public class jvWCO202_06_IUD extends HttpServlet {
	private static final long serialVersionUID = 1L;

	@SuppressWarnings({ "resource", "unchecked" })
	
	@Override
	public void service(ServletRequest request, ServletResponse response)throws ServletException, IOException {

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
					sc.getInitParameter("url"), //JDBC URL
					sc.getInitParameter("username"),	// DBMS 사용자 아이디
					sc.getInitParameter("password"));	// DBMS 사용자 암호	
			
			request.setCharacterEncoding("UTF-8"); // UTF-8 로 인코딩해서 가져온다.

			conn.setAutoCommit(false);
			
			
			if (request.getParameter("TCO601D") != null) {
				
				String data = (String) request.getParameter("TCO601D");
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

					String sql = "EXEC SP_WCO202_06_IUD " 
							+ " '" + (String)jsonobj.get("DOCU_CODE")			+	"'"
			  				+ ",'" + (String)jsonobj.get("DOCU_NAME").toString().replace("'", "''") 	+ 	"'"
							+ "," +  jsonobj.get("FILE_SIZE")		+	""
							+ ",'" + (String)jsonobj.get("FILE_EXT")			+	"'"
							+ ",'" + (String)jsonobj.get("CUSTOMER_CODE")			+	"'"
							+ ",'" + (String)jsonobj.get("SECURITY_ALL_OPEN_FLAG")			+	"'"
							+ ",'" + (String)jsonobj.get("OPMAN_CODE")			+	"'"
							+ ",'" + (String)jsonobj.get("IUD")			+	"'";
							
					log.info(sql);

					stmt = conn.prepareStatement(sql);
					stmt.executeUpdate();
				}
			}
			
			conn.commit(); 
			
		} catch (Exception e) {
			
			try {if(conn != null){conn.rollback();}} 
			catch (Exception exConn) {}
			
			strSuccess = "false";
			systemMsg =  e.toString();

			if(systemMsg.contains(":") == true){
				String string[] = systemMsg.split(":");
				strMsg = string[1];
			} else {
				strMsg = systemMsg;
			}
			
			if (systemMsg.contains("NullPointerException") == true) {
				strMsg = ResponseCode.SYSTEM_ERROR.getMessage() + strMsg;
			} else if (systemMsg.contains("SQLServerException") == true) {
				strMsg = ResponseCode.SQL_SERVER_ERROR.getMessage() + strMsg;
			}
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
