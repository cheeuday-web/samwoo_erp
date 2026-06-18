package com.MA.WMA500;

import java.io.IOException;

import java.io.PrintWriter;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.ResultSetMetaData;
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

import com.GroupWare.Cmn.jvStoreFunction_TEA131_IUD;
import com.etc.ResponseCode;

import lombok.extern.log4j.Log4j2;

@Log4j2
@WebServlet("/com/MA/WMA500/jvWMA511_BARCODE_IUD")
public class jvWMA511_BARCODE_IUD extends HttpServlet {

	private static final long serialVersionUID = 1L;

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
log.info(request.getParameter("data"));
			log.info("기존자료 삭제");
			//기존자료 삭제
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
				
				String EmpNo = "";
				while (iterator.hasNext()) {
					JSONObject jsonobj = (JSONObject) iterator.next();
					log.info((String)jsonobj.get("EMPLOYEE_NO").toString().trim().replace("'", "''"));
					EmpNo =  (String)jsonobj.get("EMPLOYEE_NO").toString().trim().replace("'", "''");
				}
				 
				String sql = "DELETE FROM  MA_BARCODE"
						+ "\r\n"  + "WHERE EMPLOYEE_NO = '" +  EmpNo + "'"
				; 

				log.info(sql);

				stmt = conn.prepareStatement(sql);
				stmt.executeUpdate();
			}			
			log.info("출력데이타 등록");
			//출력데이타 등록
			if (request.getParameter("data") != null) {
				
				String data = (String) request.getParameter("data");
				log.info(data);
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
					
					String SEQ = "1";
					if (jsonobj.get("SEQ") != null) {
						SEQ = (String)jsonobj.get("SEQ").toString().trim().replace("'", "''");
					}
					String LOT_SEQ = "0";
					log.info(LOT_SEQ);
					if (jsonobj.get("LOT_SEQ") != null) {
						LOT_SEQ = (String) jsonobj.get("LOT_SEQ").toString().trim().replace("'", "''");
					}
					log.info(LOT_SEQ);

//					log.info((String)jsonobj.get("EMPLOYEE_NO").toString().trim().replace("'", "''"));
//					log.info(jsonobj.get("SEQ"));
//					log.info(LOT_SEQ);
//					log.info(jsonobj.get("LOT_QTY"));
//					log.info(jsonobj.get("IN_BOX_QTY"));
//					log.info(jsonobj.get("OUT_BOX_QTY"));
//					log.info("==========================");
//					log.info((String)jsonobj.get("MATERIAL_NAME").toString().trim().replace("'", "''"));
//					log.info((String)jsonobj.get("MATERIAL_SPEC").toString().trim().replace("'", "''"));
//					log.info((String)jsonobj.get("CUSTOMER_NAME").toString().trim().replace("'", "''"));
//					log.info((String)jsonobj.get("MANUFACTORY_NAME").toString().trim().replace("'", "''"));
//					log.info((String)jsonobj.get("BIGO").toString().trim().replace("'", "''"));
//					log.info((String)jsonobj.get("SERIAL_NO").toString().trim().replace("'", "''"));
//					log.info((String)jsonobj.get("MATERIAL_CODE").toString().trim().replace("'", "''"));
					
					String sql = "INSERT INTO MA_BARCODE "
							+ "\r\n"  + "("
							+ "\r\n"  + "	EMPLOYEE_NO"
							+ "\r\n"  + "	, SEQ"
							+ "\r\n"  + "	, LOT_NO"
							+ "\r\n"  + "	, LOT_SEQ"
							+ "\r\n"  + "	, LOT_QTY"
							+ "\r\n"  + "	, IN_BOX_QTY"
							+ "\r\n"  + "	, OUT_BOX_QTY"
							+ "\r\n"  + "	, MATERIAL_NAME"
							+ "\r\n"  + "	, MATERIAL_SPEC"
						    + "\r\n"  + "	, CUSTOMER_NAME"
						    + "\r\n"  + "	, MANUFACTORY_NAME"
						    + "\r\n"  + "	, BIGO"
						    + "\r\n"  + "	, SERIAL_NO"
						    + "\r\n"  + "	, MATERIAL_CODE"						    
						    + "\r\n"  + ")"
						    + "\r\n"  + "VALUES"
						    + "\r\n"  + "("
						    + "\r\n"  + "	'" + (String)jsonobj.get("EMPLOYEE_NO").toString().trim().replace("'", "''") +"'"
						    + "\r\n"  + "	, " + jsonobj.get("SEQ")
						    + "\r\n"  + "	, '" + (String)jsonobj.get("LOT_INFO").toString().trim().replace("'", "''") + "'"
						    + "\r\n"  + "	, '" + LOT_SEQ + "'"
						    + "\r\n"  + "	, " + jsonobj.get("LOT_QTY")
						    + "\r\n"  + "	, " + jsonobj.get("IN_BOX_QTY")
						    + "\r\n"  + "	, " + jsonobj.get("OUT_BOX_QTY")
						    + "\r\n"  + "	, '" + (String)jsonobj.get("MATERIAL_NAME").toString().trim().replace("'", "''") + "'"
						    + "\r\n"  + "	, '" + (String)jsonobj.get("MATERIAL_SPEC").toString().trim().replace("'", "''") + "'"
						    + "\r\n"  + "	, '" + (String)jsonobj.get("CUSTOMER_NAME").toString().trim().replace("'", "''") + "'"
						    + "\r\n"  + "	, '" + (String)jsonobj.get("MANUFACTORY_NAME").toString().trim().replace("'", "''") + "'"
						    + "\r\n"  + "	, '" + (String)jsonobj.get("BIGO").toString().trim().replace("'", "''") + "'"
						    + "\r\n"  + "	, '" + (String)jsonobj.get("SERIAL_NO").toString().trim().replace("'", "''") + "'"
						    + "\r\n"  + "	, '" + (String)jsonobj.get("MATERIAL_CODE").toString().trim().replace("'", "''") + "'"						    
							+ "\r\n"  + ")"
					;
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
