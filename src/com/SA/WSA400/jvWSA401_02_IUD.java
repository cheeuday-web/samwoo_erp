package com.SA.WSA400;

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

import com.SA.WSA300.jvWSA312_01_IUD;
import com.etc.ResponseCode;

import lombok.extern.log4j.Log4j2;

@Log4j2
@WebServlet("/com/SA/WSA400/jvWSA401_02_IUD")
public class jvWSA401_02_IUD extends HttpServlet {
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
			
			
			if (request.getParameter("data") != null) {
				String data = (String) request.getParameter("data");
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
					
					
					String INSPECT_REQ_FLAG = "0"; 
					if (jsonobj.get("INSPECT_REQ_FLAG").equals(true)) {
						INSPECT_REQ_FLAG = "1";
					}

					String CLOSING_FLAG = "0"; 
					if (jsonobj.get("CLOSING_FLAG").equals(true)) {
						CLOSING_FLAG = "1";
					}
					
					String SHIPPLAN_GBN = ""; 
					if (jsonobj.get("SHIPPLAN_GBN") != null) {
						SHIPPLAN_GBN = (String)jsonobj.get("SHIPPLAN_GBN").toString().trim().replace("'", "''");
					}
					
					String SHIPPLAN_DESC = ""; 
					if (jsonobj.get("SHIPPLAN_DESC") != null) {
						SHIPPLAN_DESC = (String)jsonobj.get("SHIPPLAN_DESC").toString().trim().replace("'", "''");
					}
					
					String SHIP_GBN = "";
					if (jsonobj.get("SHIP_GBN") != null) {
						SHIP_GBN = (String)jsonobj.get("SHIP_GBN").toString().replace("'", "''");
					}
					
					
					String FACTORY_CODE = "";
					if (jsonobj.get("FACTORY_CODE") != null) {
						FACTORY_CODE = (String)jsonobj.get("FACTORY_CODE").toString().replace("'", "''");
					}
					
					String SHIPPLAN_SEQ = "";
					if (jsonobj.get("SHIPPLAN_SEQ") != null) {
						SHIPPLAN_SEQ = (String)jsonobj.get("SHIPPLAN_SEQ").toString().replace("'", "''");
					}
					
					String M_ORDER_NO = "";
					if (jsonobj.get("M_ORDER_NO") != null) {
						M_ORDER_NO = (String)jsonobj.get("M_ORDER_NO").toString().replace("'", "''");
					}
					
					String M_ORDER_HISTNO = "";
					if (jsonobj.get("M_ORDER_HISTNO") != null) {
						M_ORDER_HISTNO = (String)jsonobj.get("M_ORDER_HISTNO").toString().replace("'", "''");
					}
					
					String M_ORDER_SEQNO = "";
					if (jsonobj.get("M_ORDER_SEQNO") != null) {
						M_ORDER_SEQNO = (String)jsonobj.get("M_ORDER_SEQNO").toString().replace("'", "''");
					}
					
					String SHIPPLAN_DATE2 = "";
					if (jsonobj.get("SHIPPLAN_DATE2") != null) {
						SHIPPLAN_DATE2 = (String)jsonobj.get("SHIPPLAN_DATE2").toString().replace("'", "''");
					}
					
					String ORDER_UNIT = "";
					if (jsonobj.get("ORDER_UNIT") != null) {
						ORDER_UNIT = (String)jsonobj.get("ORDER_UNIT").toString().replace("'", "''");
					}
					
					String SHIP_UNIT_QTY = "";
					if (jsonobj.get("SHIP_UNIT_QTY") != null) {
						SHIP_UNIT_QTY = (String)jsonobj.get("SHIP_UNIT_QTY").toString().replace("'", "''");
					}
					
					String SHIP_REQ_DATE2 = "";
					if (jsonobj.get("SHIP_REQ_DATE2") != null) {
						SHIP_REQ_DATE2 = (String)jsonobj.get("SHIP_REQ_DATE2").toString().replace("'", "''");
					}
					
					
					String sql = "EXEC SP_WSA401_02_IUD"
//					+ "\r\n"  + "@FACTORY_CODE='" 		+ (String) jsonobj.get("FACTORY_CODE").toString().trim().replace("'", "''") 	+ "'," 
					+ "\r\n"  + "@FACTORY_CODE='" 		+ FACTORY_CODE																	+ "'," 
					+ "\r\n"  + "@SHIPPLAN_GBN='" 		+ SHIPPLAN_GBN																	+ "'," 
//					+ "\r\n"  + "@SHIPPLAN_SEQ='" 		+ (String) jsonobj.get("SHIPPLAN_SEQ").toString().trim().replace("'", "''") 	+ "'," 
					+ "\r\n"  + "@SHIPPLAN_SEQ='" 		+ SHIPPLAN_SEQ																 	+ "'," 
//					+ "\r\n"  + "@ORDER_NO='" 			+ (String) jsonobj.get("M_ORDER_NO").toString().trim().replace("'", "''") 		+ "'," 
					+ "\r\n"  + "@ORDER_NO='" 			+ M_ORDER_NO 		+ "'," 
//					+ "\r\n"  + "@ORDER_HISTNO='" 		+ (String) jsonobj.get("M_ORDER_HISTNO").toString().trim().replace("'", "''") 	+ "'," 
//					+ "\r\n"  + "@ORDER_SEQNO='" 		+ (String) jsonobj.get("M_ORDER_SEQNO").toString().trim().replace("'", "''") 	+ "'," 
					+ "\r\n"  + "@ORDER_HISTNO='" 		+ M_ORDER_HISTNO 	+ "'," 
					+ "\r\n"  + "@ORDER_SEQNO='" 		+ M_ORDER_SEQNO 	+ "'," 
					+ "\r\n"  + "@SHIP_GBN='" 			+ SHIP_GBN																		+ "'," 
//					+ "\r\n"  + "@SHIPPLAN_DATE='" 		+ (String) jsonobj.get("SHIPPLAN_DATE2").toString().trim().replace("'", "''") 	+ "'," 
//					+ "\r\n"  + "@SHIP_UNIT='" 			+ (String) jsonobj.get("ORDER_UNIT").toString().trim().replace("'", "''") 		+ "'," 
//					+ "\r\n"  + "@SHIP_UNIT_QTY='" 		+ (String) jsonobj.get("SHIP_UNIT_QTY").toString().trim().replace("'", "''")	+ "'," 
							+ "\r\n"  + "@SHIPPLAN_DATE='" 		+ SHIPPLAN_DATE2 	+ "'," 
							+ "\r\n"  + "@SHIP_UNIT='" 			+ ORDER_UNIT 		+ "'," 
							+ "\r\n"  + "@SHIP_UNIT_QTY='" 		+ SHIP_UNIT_QTY	+ "'," 
					+ "\r\n"  + "@SHIPPLAN_DESC='" 		+ SHIPPLAN_DESC																 	+ "'," 
//					+ "\r\n"  + "@SHIP_REQ_DATE='" 		+ (String) jsonobj.get("SHIP_REQ_DATE2").toString().trim().replace("'", "''") 	+ "'," 
					+ "\r\n"  + "@SHIP_REQ_DATE='" 		+ SHIP_REQ_DATE2	+ "'," 
					+ "\r\n"  + "@INSPECT_REQ_FLAG='" 	+ INSPECT_REQ_FLAG 																+ "'," 
					+ "\r\n"  + "@CLOSING_FLAG='" 		+ CLOSING_FLAG 																	+ "'," 
					+ "\r\n"  + "@OPMAN_CODE='" 		+ (String) jsonobj.get("OPMAN_CODE").toString().trim().replace("'", "''") 		+ "'," 
					+ "\r\n"  + "@IRU='" 				+ (String) jsonobj.get("IRU").toString().trim().replace("'", "''") 				+ "'" 
					;
							
					System.out.println(sql);
					
					stmt = conn.prepareStatement(sql);
					stmt.executeUpdate();
				}
			}
			
			conn.commit(); 
			
		} catch (Exception e) {
//			throw new ServletException(e);
			log.info("error", e);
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
