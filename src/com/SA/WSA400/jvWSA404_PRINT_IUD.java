package com.SA.WSA400;

import com.etc.ResponseCode;
import lombok.extern.log4j.Log4j2;
import org.json.simple.JSONArray;
import org.json.simple.JSONObject;
import org.json.simple.JSONValue;
import org.json.simple.parser.JSONParser;

import javax.servlet.ServletContext;
import javax.servlet.ServletException;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.io.IOException;
import java.io.PrintWriter;
import java.sql.*;
import java.util.Iterator;

@Log4j2
@WebServlet("/com/SA/WSA400/jvWSA404_PRINT_IUD")
public class jvWSA404_PRINT_IUD extends HttpServlet {
	private static final long serialVersionUID = 1L;

	public void doPost(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {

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
			
			if (request.getParameter("TSA403PRINTVO") != null) {
				String TSA403PRINTVO = (String) request.getParameter("TSA403PRINTVO");
				JSONArray array = null;
				if (TSA403PRINTVO.substring(0, 1).equals("{")) {
					JSONParser parser = new JSONParser();
					Object object = parser.parse(TSA403PRINTVO);
					JSONObject jsonObject = (JSONObject) object;
					array = new JSONArray();
					array.add(jsonObject);
				} else if (TSA403PRINTVO.substring(0, 1).equals("[")) {
					Object obj = JSONValue.parse(TSA403PRINTVO);
					array = (JSONArray) obj;
				}
				
				Iterator<JSONObject> iterator = array.iterator();
				
				while (iterator.hasNext()) {

					JSONObject jsonobj = (JSONObject) iterator.next();



					String SHIPPING_NO = ""; 	// 출고번호
					if (jsonobj.get("SHIPPING_NO") != null) {
						SHIPPING_NO = (String)jsonobj.get("SHIPPING_NO").toString().replace("'", "''");
					}
					String SHIPPING_SEQNO = ""; 	// 출하순번
					if (jsonobj.get("SHIPPING_SEQNO") != null) {
						SHIPPING_SEQNO = (String)jsonobj.get("SHIPPING_SEQNO").toString().replace("'", "''");
					}
					String SHIPPLAN_SEQ = ""; 	// 출고 의뢰번호
					if (jsonobj.get("SHIPPLAN_SEQ") != null) {
						SHIPPLAN_SEQ = (String)jsonobj.get("SHIPPLAN_SEQ").toString().replace("'", "''");
					}
					String ORDER_NO = ""; 	// 수주번호
					if (jsonobj.get("ORDER_NO") != null) {
						ORDER_NO = (String)jsonobj.get("ORDER_NO").toString().replace("'", "''");
					}
					String FACTORY_CODE = "";
					if (jsonobj.get("FACTORY_CODE") != null) {
						FACTORY_CODE = (String)jsonobj.get("FACTORY_CODE").toString().replace("'", "''");
					}
					String LEAVE_DATE = "";
					if (jsonobj.get("LEAVE_DATE") != null) {
						LEAVE_DATE = (String)jsonobj.get("LEAVE_DATE").toString().replace("'", "''");
					}
					String OPMAN_CODE = "";
					if (jsonobj.get("OPMAN_CODE") != null) {
						OPMAN_CODE = (String)jsonobj.get("OPMAN_CODE").toString().replace("'", "''");
					}
					String IUD = "";
					if (jsonobj.get("IUD") != null) {
						IUD = (String)jsonobj.get("IUD").toString().replace("'", "''");
					}
					
					String sql = "EXEC SP_WSA404_02_PRINT_IUD "
					+ "\r\n"  + "	@FACTORY_CODE ='" 		+ FACTORY_CODE		+ "',"
					+ "\r\n"  + "   @SHIPPING_NO='" 		+ SHIPPING_NO		+ "',"
					+ "\r\n"  + "   @SHIPPING_SEQNO='" 		+ SHIPPING_SEQNO	+ "',"
					+ "\r\n"  + "   @SHIPPLAN_SEQ='" 		+ SHIPPLAN_SEQ		+ "',"
					+ "\r\n"  + "   @ORDER_NO='" 		    + ORDER_NO			+ "',"
					+ "\r\n"  + "   @LEAVE_DATE='" 			+ LEAVE_DATE		+ "',"
					+ "\r\n"  + "   @OPMAN_CODE='" 		    + OPMAN_CODE		+ "',"
					+ "\r\n"  + "	@IUD='" 				+ IUD				+ "'"
					;
					
					log.info(sql);
//
					stmt = conn.prepareStatement(sql);
					stmt.executeUpdate();
//
				}
			}
			
			conn.commit(); 
			
		} catch (Exception e) {
//			throw new ServletException(e);
			log.info("Error occurred: ", e);
			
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