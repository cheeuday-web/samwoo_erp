package com.QC.WQC300;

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
@WebServlet("/com/QC/WQC300/jvWQC303_03_IUD")
public class jvWQC303_03_IUD extends HttpServlet {
	private static final long serialVersionUID = 1L;

	public void service(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {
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
			conn = DriverManager.getConnection(sc.getInitParameter("url"), // JDBC  URL
					sc.getInitParameter("username"), // DBMS 사용자 아이디
					sc.getInitParameter("password")); // DBMS 사용자 암호

			request.setCharacterEncoding("UTF-8"); // UTF-8 로 인코딩해서 가져온다.
			
			conn.setAutoCommit(false); 
			
			if (request.getParameter("TQC411VO") != null) {
				String TEA131VO = (String) request.getParameter("TQC411VO");
				
				JSONParser parser = new JSONParser();
				Object object = parser.parse(TEA131VO);
				JSONObject jsonObject = (JSONObject) object;
				
				// 프로시저 파라미터 규격에 맞춘 변수 매핑
				String factoryCode    = (String)jsonObject.get("FACTORY_CODE"); // 프로시저 @FACTORY_CODE
				String addInspectNo   = (String)jsonObject.get("ADD_INSPECT_NO"); // 프로시저 @ADD_INSPECT_NO
				String addInspectDate = (String)jsonObject.get("ADD_INSPECT_DATE"); // 프로시저 @ADD_INSPECT_DATE
				String materialCode   = (String)jsonObject.get("MATERIAL_CODE"); // 프로시저 @MATERIAL_CODE
				String customerCode   = (String)jsonObject.get("CUSTOMER_CODE"); // 프로시저 @CUSTOMER_CODE
				String ngdQty         = (String)jsonObject.get("ADD_NGD_QTY").toString(); // 프로시저 @NGD_QTY (NUMERIC)
				String inspectNo      = (String)jsonObject.get("INSPECT_NO"); // 프로시저 @INSPECT_NO
				String inspectSeqNo   = (String)jsonObject.get("INSPECT_SEQNO").toString(); // 프로시저 @INSPECT_SEQNO (INT)
				String opmanCode      = (String)jsonObject.get("OPMAN_CODE"); // 프로시저 @OPMAN_CODE (기존 EMP_CODE 활용)
				String iud            = (String)jsonObject.get("IUD"); // 프로시저 @IUD (IU 또는 D)

				String sql = "EXEC SP_WQC303_03_MAIN_IUD "
				            + "\r\n  @FACTORY_CODE='"    + factoryCode.trim().replace("'", "''") + "',"
				            + "\r\n  @ADD_INSPECT_NO='"  + addInspectNo.trim().replace("'", "''") + "',"
				            + "\r\n  @ADD_INSPECT_DATE='" + addInspectDate.trim().replace("'", "''") + "',"
				            + "\r\n  @MATERIAL_CODE='"   + materialCode.trim().replace("'", "''") + "',"
				            + "\r\n  @CUSTOMER_CODE='"   + customerCode.trim().replace("'", "''") + "',"
				            + "\r\n  @NGD_QTY="          + (ngdQty.equals("") ? "0" : ngdQty) + "," // 숫자형은 따옴표 제외 가능
				            + "\r\n  @INSPECT_NO='"      + inspectNo.trim().replace("'", "''") + "',"
				            + "\r\n  @INSPECT_SEQNO="    + (inspectSeqNo.equals("") ? "0" : inspectSeqNo) + "," // 숫자형
				            + "\r\n  @OPMAN_CODE='"      + opmanCode.trim().replace("'", "''") + "',"
				            + "\r\n  @IUD='"             + iud.trim().replace("'", "''") + "'";

				log.info("실행 SQL: " + sql);

				stmtRead = conn.createStatement();
				rs = stmtRead.executeQuery(sql);
				
				ResultSetMetaData rm = rs.getMetaData();

				while(rs.next())
				{
					returnObject.put("ADD_INSPECT_NO", rs.getString("ADD_INSPECT_NO"));
				}
			}
			
			if (request.getParameter("TQC411DVO") != null) {
				String TQC411DVO = (String) request.getParameter("TQC411DVO");
				
				JSONArray array = null;
				if (TQC411DVO.substring(0, 1).equals("{")) {
					JSONParser parser = new JSONParser();
					Object object = parser.parse(TQC411DVO);
					JSONObject jsonObject = (JSONObject) object;
					array = new JSONArray();
					array.add(jsonObject);
				} else if (TQC411DVO.substring(0, 1).equals("[")) {
					Object obj = JSONValue.parse(TQC411DVO);
					array = (JSONArray) obj;
				}


				Iterator<JSONObject> iterator = array.iterator();
				
				while (iterator.hasNext()) {
					JSONObject jsonobj = (JSONObject) iterator.next();
					
					String query = "EXEC SP_WQC303_03_IUD " // 호출할 프로시저 이름을 입력하세요 (예: SP_WQC303_04_IUD)
			        + "\r\n" + "@FACTORY_CODE='" + (String)jsonobj.get("FACTORY_CODE").toString().replace("'", "''") + "',"
			        + "\r\n" + "@ADD_INSPECT_NO='" + (String)returnObject.get("ADD_INSPECT_NO").toString().replace("'", "''") + "',"
			        + "\r\n" + "@INSPECT_CODE='" + (String)jsonobj.get("INSPECT_CODE").toString().replace("'", "''") + "',"
			        + "\r\n" + "@INSPECT_NAME='" + (String)jsonobj.get("INSPECT_NAME").toString().replace("'", "''") + "',"
			        + "\r\n" + "@INSPECT_VALUE='" + (String)jsonobj.get("INSPECT_VALUE").toString().replace("'", "''") + "',"
			        + "\r\n" + "@FLAW_QTY='" + (String)jsonobj.get("FLAW_QTY").toString().replace("'", "''") + "',"
			        + "\r\n" + "@BIGO='" + (String)jsonobj.get("BIGO").toString().replace("'", "''") + "',"
			        + "\r\n" + "@OPMAN_CODE='" + (String)jsonobj.get("OPMAN_CODE").toString().replace("'", "''") + "',"
			        + "\r\n" + "@IUD='" + (String)jsonobj.get("IUD").toString().replace("'", "''") + "'"
			        ;

					log.info(query);

					stmt = conn.prepareStatement(query);
					stmt.executeUpdate();
				}
			}
			
			conn.commit();

		} catch (Exception e) {
//			throw new ServletException(e);
            log.error("Error occurred: ", e);
			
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