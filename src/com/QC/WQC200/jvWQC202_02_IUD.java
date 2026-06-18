package com.QC.WQC200;

import java.io.IOException;
import java.io.PrintWriter;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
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

@WebServlet("/com/QC/WQC200/jvWQC202_02_IUD")
public class jvWQC202_02_IUD extends HttpServlet {
	private static final long serialVersionUID = 1L;

	public void service(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {

		Connection conn = null;
		PreparedStatement stmt = null;
		ResultSet rs = null;
		
		String query = "";
		String data;
		
		String strReturn 	=	"";
		String strMsg		=	"";
		String strSuccess	=	"true";
		
		try {
			ServletContext sc = this.getServletContext();

			Class.forName(sc.getInitParameter("driver")).newInstance();
			conn = DriverManager.getConnection(sc.getInitParameter("url"), // JDBC  URL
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
					
					String FACTORY_CODE = "";
					if (jsonobj.get("FACTORY_CODE") != null) {
					    FACTORY_CODE = (String)jsonobj.get("FACTORY_CODE").toString().replace("'", "''");
					}

					String ORDER_NO = "";
					if (jsonobj.get("ORDER_NO") != null) {
					    ORDER_NO = (String)jsonobj.get("ORDER_NO").toString().replace("'", "''");
					}

					String ORDER_HISTNO = "";
					if (jsonobj.get("ORDER_HISTNO") != null) {
					    ORDER_HISTNO = (String)jsonobj.get("ORDER_HISTNO").toString().replace("'", "''");
					}

					String ORDER_SEQNO = "";
					if (jsonobj.get("ORDER_SEQNO") != null) {
					    ORDER_SEQNO = (String)jsonobj.get("ORDER_SEQNO").toString().replace("'", "''");
					}

					String MODULE_REG_SEQ = "";
					if (jsonobj.get("MODULE_REG_SEQ") != null) {
					    MODULE_REG_SEQ = (String)jsonobj.get("MODULE_REG_SEQ").toString().replace("'", "''");
					}

					String PROD_RESULT_SEQ = "";
					if (jsonobj.get("PROD_RESULT_SEQ") != null) {
					    PROD_RESULT_SEQ = (String)jsonobj.get("PROD_RESULT_SEQ").toString().replace("'", "''");
					}

					String INSPECT_REG_SEQ = "";
					if (jsonobj.get("INSPECT_REG_SEQ") != null) {
					    INSPECT_REG_SEQ = (String)jsonobj.get("INSPECT_REG_SEQ").toString().replace("'", "''");
					}

					String INSPECT_CODE = "";
					if (jsonobj.get("INSPECT_CODE") != null) {
					    INSPECT_CODE = (String)jsonobj.get("INSPECT_CODE").toString().replace("'", "''");
					}

					String INSPECT_NAME = "";
					if (jsonobj.get("INSPECT_NAME") != null) {
					    INSPECT_NAME = (String)jsonobj.get("INSPECT_NAME").toString().replace("'", "''").trim();
					}

					String INSPECT_VALUE = "";
					if (jsonobj.get("INSPECT_VALUE") != null) {
					    INSPECT_VALUE = (String)jsonobj.get("INSPECT_VALUE").toString().replace("'", "''");
					}

					String GD_FLAG = "";
					if (jsonobj.get("GD_FLAG") != null) {
					    GD_FLAG = (String)jsonobj.get("GD_FLAG").toString().replace("'", "''");
					}

					String FLAW_QTY = "";
					if (jsonobj.get("FLAW_QTY") != null) {
					    FLAW_QTY = (String)jsonobj.get("FLAW_QTY").toString().replace("'", "''");
					}

					String BIGO = "";
					if (jsonobj.get("BIGO") != null) {
					    BIGO = (String)jsonobj.get("BIGO").toString().replace("'", "''");
					}
					
					query = "EXEC SP_WQC202_02_IUD "
							+ "\r\n" + "@FACTORY_CODE='" + (String)jsonobj.get("FACTORY_CODE").toString().replace("'", "''")+ "'"
							+ "\r\n" + ",@ORDER_NO='" + ORDER_NO 															+ "'"
							+ "\r\n" + ",@ORDER_HISTNO='" + ORDER_HISTNO 													+ "'"
							+ "\r\n" + ",@ORDER_SEQNO='" + ORDER_SEQNO 														+ "'"
							+ "\r\n" + ",@MODULE_REG_SEQ='" + MODULE_REG_SEQ 												+ "'"
							+ "\r\n" + ",@PROD_RESULT_SEQ='" + PROD_RESULT_SEQ 												+ "'"
							+ "\r\n" + ",@INSPECT_REG_SEQ='" + INSPECT_REG_SEQ 												+ "'"
							+ "\r\n" + ",@INSPECT_CODE='" + INSPECT_CODE 													+ "'"
							+ "\r\n" + ",@INSPECT_NAME='" + INSPECT_NAME 													+ "'"
							+ "\r\n" + ",@INSPECT_VALUE='" + INSPECT_VALUE 													+ "'"
							+ "\r\n" + ",@GD_FLAG='" + GD_FLAG 																+ "'"
							+ "\r\n" + ",@FLAW_QTY='" + FLAW_QTY 															+ "'"
							+ "\r\n" + ",@BIGO='" + BIGO 																	+ "'"
							+ "\r\n" + ",@OPMAN_CODE='" + (String)jsonobj.get("OPMAN_CODE").toString().replace("'", "''") 	+ "'"
							+ "\r\n" + ",@IUD='" + (String)jsonobj.get("IUD") 												+ "'"
							;
					
					System.out.println(query);
					
					stmt = conn.prepareStatement(query);
					stmt.executeUpdate();
				}
			}
			
			conn.commit();

		} catch (Exception e) {

//			throw new ServletException(e);
			try {
				if(conn != null){
					conn.rollback();
				}
			} 
			catch (Exception exConn) {
			}
			
			
			strSuccess = "false";
			strMsg =  e.toString() ;
			if(strMsg.contains(":") == true){
				String string[] = strMsg.split(":");
				strMsg = string[1];
			}

		} finally {
			try {if(rs != null){rs.close();}} catch (Exception exRs) {}
			try {if(stmt != null){stmt.close();}} catch (Exception exStmt) {}
			try {if(conn != null){conn.close();}} catch (Exception exConn) {}			
		}
		
		response.setContentType("text/html; charset=EUC-KR");
		strMsg = strMsg.replace("'", " ");
		strReturn = "{'success':" + strSuccess + ",'data':'','message':'" + strMsg + "'}";
		
		PrintWriter out = response.getWriter();
		out.print(strReturn);
		out.flush();
		out.close();
	}
}