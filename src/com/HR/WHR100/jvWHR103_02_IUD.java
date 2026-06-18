/***************************************************************************
 * 프로그램명 : 인사급여>인사정보>증명서발급
 * 파  일  명 : jvWHR103_02_IUD.java
 * 작  성  자 : 손다연
 * 작  성  일 : 2019.05.07
 * 수정이력 
 *    1. 2019.05.07
 *       - 수정자   : 손다연
 *       - 수정내역 : 

 * 설      명 : 증명서발급 - 발급내역을 저장/수정하는 SP 실행
 ***************************************************************************/
package com.HR.WHR100;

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
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

import org.json.simple.JSONArray;
import org.json.simple.JSONObject;
import org.json.simple.JSONValue;
import org.json.simple.parser.JSONParser;

import com.etc.ResponseCode;

import lombok.extern.log4j.Log4j2;

@Log4j2
@WebServlet("/com/HR/WHR100/jvWHR103_02_IUD")
public class jvWHR103_02_IUD extends HttpServlet {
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
			
			if (request.getParameter("TIN203VO") != null) { // 증명서발급
				
				String TIN203VO = (String) request.getParameter("TIN203VO");

				JSONArray array = null;
				if (TIN203VO.substring(0, 1).equals("{")) {
					JSONParser parser = new JSONParser();
					Object object = parser.parse(TIN203VO);
					JSONObject jsonObject = (JSONObject) object;
					array = new JSONArray();
					array.add(jsonObject);
				} else if (TIN203VO.substring(0, 1).equals("[")) {
					Object obj = JSONValue.parse(TIN203VO);
					array = (JSONArray) obj;
				}

				Iterator<JSONObject> iterator = array.iterator();

				while (iterator.hasNext()) {
	
						JSONObject jsonobj = (JSONObject) iterator.next();
					String CER_SEQ = "";
					if (request.getParameter("CER_SEQ") != null) {
						CER_SEQ = (String)request.getParameter("CER_SEQ").toString().replace("'", "''");
					}
					String sql = " EXEC SP_WHR103_02_IUD"
					+ "\r\n"  + "@FACTORY_CODE='" 	+ (String)jsonobj.get("FACTORY_CODE").toString().trim().replace("'", "''") 		+ "',"     
					+ "\r\n"  + "@CER_NO='" 		+ (String)jsonobj.get("tf_CER_NO").toString().trim().replace("'", "''") 		+ "',"    
					+ "\r\n"  + "@EMPLOYEE_NO='" 	+ (String)jsonobj.get("EMPLOYEE_NO").toString().trim().replace("'", "''") 		+ "'," 
					+ "\r\n"  + "@CER_GBN='" 		+ (String)jsonobj.get("CER_GBN").toString().trim().replace("'", "''")			+ "',"    
					+ "\r\n"  + "@CER_SEQ='" 		+ CER_SEQ																		+ "',"    
					+ "\r\n"  + "@CER_DATE='" 		+ (String)jsonobj.get("dt_CER_DATE").toString().trim().replace("'", "''") 		+ "'," 
					+ "\r\n"  + "@CER_USE='" 		+ (String)jsonobj.get("tf_CER_USE").toString().trim().replace("'", "''") 		+ "',"    
					+ "\r\n"  + "@CER_PLACE='" 		+ (String)jsonobj.get("tf_CER_PLACE").toString().trim().replace("'", "''") 		+ "'," 
					+ "\r\n"  + "@CER_CNT='" 		+ (String)jsonobj.get("CER_CNT").toString().trim().replace("'", "''") 			+ "'," 
					+ "\r\n"  + "@CER_CHARGE='" 	+ (String)jsonobj.get("CER_CHARGE").toString().trim().replace("'", "''") 		+ "',"    
					+ "\r\n"  + "@CER_DEPT='" 		+ (String)jsonobj.get("DEPARTMENT_CODE").toString().trim().replace("'", "''") 	+ "',"    	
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
