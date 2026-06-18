package com.PR.WPR200;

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
@WebServlet("/com/PR/WPR200/jvWPR206_01_IUD")
public class jvWPR206_01_IUD extends HttpServlet {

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
			
			if (request.getParameter("TPR803VO") != null) {
				String TPR803VO = (String) request.getParameter("TPR803VO");
				
				JSONParser parser = new JSONParser();
				Object object = parser.parse(TPR803VO);
				JSONObject jsonObject = (JSONObject) object;
				
				String sql = "EXEC SP_WPR206_01_IUD"
				+ "\r\n"  + "@FACTORY_CODE='" 				+ (String)jsonObject.get("FACTORY_CODE").toString().trim().replace("'", "''") 			+ "'," 
				+ "\r\n"  + "@INPUT_NO='" 					+ (String)jsonObject.get("INPUT_NO").toString().trim().replace("'", "''") 				+ "'," 
				+ "\r\n"  + "@CUSTOMER_CODE='" 				+ (String)jsonObject.get("CUSTOMER_CODE").toString().trim().replace("'", "''") 			+ "'," 
				+ "\r\n"  + "@INPUT_DATE='" 				+ (String)jsonObject.get("INPUT_DATE").toString().trim().replace("'", "''") 			+ "'," 
				+ "\r\n"  + "@OPMAN_CODE='" 				+ (String)jsonObject.get("OPMAN_CODE").toString().trim().replace("'", "''") 			+ "',"
				+ "\r\n"  + "@IUD='" 						+ (String)jsonObject.get("IUD").toString().trim().replace("'", "''") 					+ "'";

				log.info(sql);

				stmtRead = conn.createStatement();
				rs = stmtRead.executeQuery(sql);
				
				ResultSetMetaData rm = rs.getMetaData();

				while(rs.next())
				{
					returnObject.put("INPUT_NO", rs.getString("INPUT_NO"));
				}
			}
			
			if (request.getParameter("TPR804VO") != null) {
				String TPR804VO = (String) request.getParameter("TPR804VO");
				
				JSONArray array = null;
				if (TPR804VO.substring(0, 1).equals("{")) {
					JSONParser parser = new JSONParser();
					Object object = parser.parse(TPR804VO);
					JSONObject jsonObject = (JSONObject) object;
					array = new JSONArray();
					array.add(jsonObject);
				} else if (TPR804VO.substring(0, 1).equals("[")) {
					Object obj = JSONValue.parse(TPR804VO);
					array = (JSONArray) obj;
				}
				
				Iterator<JSONObject> iterator = array.iterator();
				
				while (iterator.hasNext()) {

					JSONObject jsonObject = (JSONObject) iterator.next();

					String INPUT_NO = (String) returnObject.get("INPUT_NO");
					if (jsonObject.get("INPUT_NO") != null) {
						INPUT_NO = (String) jsonObject.get("INPUT_NO").toString().trim().replace("'", "''");
					}
					
					String sql = "EXEC SP_WPR206_02_IUD"
					+ "\r\n"  + "@FACTORY_CODE='" 				+ (String)jsonObject.get("FACTORY_CODE").toString().trim().replace("'", "''") 			+ "'," 
					+ "\r\n"  + "@INPUT_NO='" 					+ INPUT_NO 																				+ "'," 
					+ "\r\n"  + "@INPUT_SEQNO=" 				+ jsonObject.get("INPUT_SEQNO") 														+ "," 
					+ "\r\n"  + "@MATERIAL_CODE='" 				+ (String)jsonObject.get("MATERIAL_CODE").toString().trim().replace("'", "''") 			+ "'," 
					+ "\r\n"  + "@INPUT_DATE='" 				+ (String)jsonObject.get("INPUT_DATE").toString().trim().replace("'", "''") 			+ "'," 
					+ "\r\n"  + "@INPUT_QTY=" 					+ jsonObject.get("INPUTING_QTY") 														+ "," 
					+ "\r\n"  + "@INPUT_UPRICE=" 				+ jsonObject.get("ORDER_UPRICE") 														+ "," 
					+ "\r\n"  + "@INPUT_AMOUNT=" 				+ jsonObject.get("ORDER_AMOUNT") 														+ "," 
					+ "\r\n"  + "@WAREHOUSE_CODE='" 			+ (String)jsonObject.get("WAREHOUSE_CODE").toString().trim().replace("'", "''") 		+ "'," 
					+ "\r\n"  + "@CLOSING_FLAG='" 				+ ((Boolean.valueOf((boolean) jsonObject.get("CLOSING_FLAG"))) ? "1" : "0")				+ "'," 
					+ "\r\n"  + "@BIGO='" 						+ (String)jsonObject.get("BIGO").toString().trim().replace("'", "''") 					+ "'," 
					+ "\r\n"  + "@OUTORDER_NO='" 				+ (String)jsonObject.get("OUTORDER_NO").toString().trim().replace("'", "''") 			+ "'," 
					+ "\r\n"  + "@OUTORDER_SEQNO='" 			+ (String)jsonObject.get("OUTORDER_SEQNO").toString().trim().replace("'", "''") 		+ "'," 
					+ "\r\n"  + "@PLANT_CODE='" 				+ (String)jsonObject.get("PLANT_CODE").toString().trim().replace("'", "''") 			+ "'," 
					+ "\r\n"  + "@LOT_INFO='" 					+ (String)jsonObject.get("LOT_INFO").toString().trim().replace("'", "''") 				+ "'," 
					+ "\r\n"  + "@ORDER_NO='" 					+ (String)jsonObject.get("ORDER_NO").toString().trim().replace("'", "''") 				+ "'," 
					+ "\r\n"  + "@ORDER_HISTNO='" 				+ "1"																		 			+ "'," 
					+ "\r\n"  + "@ORDER_SEQNO='" 				+ (String)jsonObject.get("ORDER_SEQNO").toString().trim().replace("'", "''") 			+ "'," 
					+ "\r\n"  + "@MODULE_REG_SEQ='" 			+ (String)jsonObject.get("MODULE_REG_SEQ").toString().trim().replace("'", "''") 		+ "'," 
					+ "\r\n"  + "@PROD_RESULT_SEQ='" 			+ (String)jsonObject.get("PROD_RESULT_SEQ").toString().trim().replace("'", "''") 		+ "'," 
					+ "\r\n"  + "@OPMAN_CODE='" 				+ (String)jsonObject.get("OPMAN_CODE").toString().trim().replace("'", "''") 			+ "',"
					+ "\r\n"  + "@IUD='" 						+ (String)jsonObject.get("IUD").toString().trim().replace("'", "''") 					+ "'";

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
