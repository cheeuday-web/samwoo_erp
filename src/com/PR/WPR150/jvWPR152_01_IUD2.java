/***************************************************************************
 * 프로그램명 : 생산관리>자산관리>자산등록 수정
 * 파  일  명 : jvWPR152_01_IUD.java
 * 작  성  자 : 손다연
 * 작  성  일 : 2020.02.26
 * 수정이력 
 *    1. 2020.02.26
 *       - 수정자   : 손다연
 *       - 수정내역 : 

 * 설      명 : 자산등록 수정 SP
 ***************************************************************************/
package com.PR.WPR150;

import java.io.IOException;
import java.io.PrintWriter;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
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

import com.CO.WCO100.jvWCO_101_01_IUD;
import com.etc.ResponseCode;

import lombok.extern.log4j.Log4j2;
@Log4j2
@WebServlet("/com/PR/WPR150/jvWPR152_01_IUD2")
public class jvWPR152_01_IUD2 extends HttpServlet {
	private static final long serialVersionUID = 1L;

	@Override
	public void service(ServletRequest request, ServletResponse response) throws ServletException, IOException {

		String query = "";
		String data;
//		
//		String strReturn 	=	"";
//		String strMsg		=	"";
//		String strSuccess	=	"true";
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
					
//					String MONTH1 = "";
//					if (jsonobj.get("MONTH1") != null) {
//						MONTH1 = (String) jsonobj.get("MONTH1").toString().replace("'", "''").trim();
//					}
//					String MONTH2 = "";
//					if (jsonobj.get("MONTH2") != null) {
//						MONTH2 = (String) jsonobj.get("MONTH2").toString().replace("'", "''").trim();
//					}
//
//					String MONTH3 = "";
//					if (jsonobj.get("MONTH3") != null) {
//						MONTH3 = (String) jsonobj.get("MONTH3").toString().replace("'", "''").trim();
//					}
//					String MONTH4 = "";
//					if (jsonobj.get("MONTH4") != null) {
//						MONTH4 = (String) jsonobj.get("MONTH4").toString().replace("'", "''").trim();
//					}
//					String MONTH5 = "";
//					if (jsonobj.get("MONTH5") != null) {
//						MONTH5 = (String) jsonobj.get("MONTH5").toString().replace("'", "''").trim();
//					}
//					String MONTH6 = "";
//					if (jsonobj.get("MONTH6") != null) {
//						MONTH6 = (String) jsonobj.get("MONTH6").toString().replace("'", "''").trim();
//					}
//					String MONTH7 = "";
//					if (jsonobj.get("MONTH7") != null) {
//						MONTH7 = (String) jsonobj.get("MONTH7").toString().replace("'", "''").trim();
//					}
//					String MONTH8 = "";
//					if (jsonobj.get("MONTH8") != null) {
//						MONTH8 = (String) jsonobj.get("MONTH8").toString().replace("'", "''").trim();
//					}
//					String MONTH9 = "";
//					if (jsonobj.get("MONTH9") != null) {
//						MONTH9 = (String) jsonobj.get("MONTH9").toString().replace("'", "''").trim();
//					}
//					String MONTH10 = "";
//					if (jsonobj.get("MONTH10") != null) {
//						MONTH10 = (String) jsonobj.get("MONTH10").toString().replace("'", "''").trim();
//					}
//					String MONTH11 = "";
//					if (jsonobj.get("MONTH11") != null) {
//						MONTH11 = (String) jsonobj.get("MONTH11").toString().replace("'", "''").trim();
//					}
//					String MONTH12 = "";
//					if (jsonobj.get("MONTH12") != null) {
//						MONTH12 = (String) jsonobj.get("MONTH12").toString().replace("'", "''").trim();
//					}
					String INSPECT_MNG_FLAG = "";			// 사용여부
					if (jsonobj.get("INSPECT_MNG_FLAG") != null) {
						INSPECT_MNG_FLAG = (String) jsonobj.get("INSPECT_MNG_FLAG").toString().replace("'", "''").trim();
					}
					
					String INSPECT_DATE = "";			// 사용여부
					if (jsonobj.get("INSPECT_DATE") != null) {
						INSPECT_DATE = (String) jsonobj.get("INSPECT_DATE").toString().replace("'", "''").trim();
					}
					
					String NOTICE_CNT = "";			// 사용여부
					if (jsonobj.get("NOTICE_CNT") != null) {
						NOTICE_CNT = (String) jsonobj.get("NOTICE_CNT").toString().replace("'", "''").trim();
					}
					
					query = "EXEC SP_WPR152_13_IUD " 
							+ "\r\n" + "  @FACTORY_CODE		= '"  +  (String) jsonobj.get("FACTORY_CODE").toString().replace("'", "''").trim()	+ "'"
							+ "\r\n" + ", @EQUIP_SYS_CD		= '"  +  (String) jsonobj.get("EQUIP_SYS_CD").toString().replace("'", "''").trim()	+ "'"
							+ "\r\n" + ", @INSPECT_MNG_FLAG	= '" +  INSPECT_MNG_FLAG + "'"
							+ "\r\n" + ", @INSPECT_DATE		= '" +  INSPECT_DATE + "'"
							+ "\r\n" + ", @NOTICE_CNT		= '" +  NOTICE_CNT + "'"
//							+ "\r\n" + ", @MONTH1			= '" +  MONTH1 + "'"
//							+ "\r\n" + ", @MONTH2			= '" +  MONTH2 + "'"
//							+ "\r\n" + ", @MONTH3			= '" +  MONTH3 + "'"
//							+ "\r\n" + ", @MONTH4			= '" +  MONTH4 + "'"
//							+ "\r\n" + ", @MONTH5			= '" +  MONTH5 + "'"
//							+ "\r\n" + ", @MONTH6			= '" +  MONTH6 + "'"
//							+ "\r\n" + ", @MONTH7			= '" +  MONTH7 + "'"
//							+ "\r\n" + ", @MONTH8			= '" +  MONTH8 + "'"
//							+ "\r\n" + ", @MONTH9			= '" +  MONTH9 + "'"
//							+ "\r\n" + ", @MONTH10			= '" +  MONTH10 + "'"
//							+ "\r\n" + ", @MONTH11			= '" +  MONTH11 + "'"
//							+ "\r\n" + ", @MONTH12			= '" +  MONTH12 + "'"							
	  						+ "\r\n" + ", @OPMAN_CODE		= '" + (String)jsonobj.get("OPMAN_CODE").toString().replace("'", "''").trim() 	+ "'"
	  						+ "\r\n" + ", @IRU				= '" + (String)jsonobj.get("IUD").toString().replace("'", "''").trim()	 		+ "'"
	  						;
					System.out.println(query);
					
					stmt = conn.prepareStatement(query);
					stmt.executeUpdate();
					
				}
			}
			
			conn.commit(); 
			
		} catch (Exception e) {
			throw new ServletException(e);
			
//			try {if(conn != null){conn.rollback();}} 
//			catch (Exception exConn) {}
//			
//			strSuccess = "false";
//			strMsg =  e.toString() ;
//			if(strMsg.contains(":") == true){
//				String string[] = strMsg.split(":");
//				strMsg = string[1];
//			}
//			
//			strMsg = ResponseCode.SYSTEM_ERROR.getMessage() + strMsg;
			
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
