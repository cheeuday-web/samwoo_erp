package com.CO.WCO100;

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

import com.etc.ResponseCode;

import lombok.extern.log4j.Log4j2;
@Log4j2
@WebServlet("/com/CO/WCO100/jvWCO103_01_IUD")
public class jvWCO103_01_IUD extends HttpServlet {
	private static final long serialVersionUID = 1L;

	@Override
	public void service(ServletRequest request, ServletResponse response) throws ServletException, IOException {

		Connection conn = null;
		PreparedStatement stmt = null;
		ResultSet rs = null;
		Statement stmtRead = null;

		String query = "";
		String data;
		String OPMAN_CODE;
		String strMsg			=	"";
		String systemMsg		=	"";
		String strSuccess		=	"true";		
		
		JSONObject returnObject = new JSONObject(); // 리턴
		
		JSONArray itemList = new JSONArray();

		try {
			ServletContext sc = this.getServletContext();

			Class.forName(sc.getInitParameter("driver")).newInstance();
			conn = DriverManager.getConnection(sc.getInitParameter("url"), // JDBC
																			// URL
					sc.getInitParameter("username"), // DBMS 사용자 아이디
					sc.getInitParameter("password")); // DBMS 사용자 암호

			request.setCharacterEncoding("UTF-8"); // UTF-8 로 인코딩해서 가져온다.

			data = (String) request.getParameter("data");
			
			OPMAN_CODE = (String) request.getParameter("OPMAN_CODE");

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

					String DONT_DELETE_FLAG = "0";
					if ((String)jsonobj.get("DONT_DELETE_FLAG").toString().replace("'", "''") == "true"){
						DONT_DELETE_FLAG = "1";
		            }
					String NOT_USE_FLAG = "0";
					if ((String)jsonobj.get("NOT_USE_FLAG").toString().replace("'", "''") == "true"){
						NOT_USE_FLAG = "1";
		            }
					String NOW_QTY_FLAG = "0";
					if ((String)jsonobj.get("NOW_QTY_FLAG").toString().replace("'", "''") == "true"){
						NOW_QTY_FLAG = "1";
		            }
					String SUBUL_FLAG = "0";
					if ((String)jsonobj.get("SUBUL_FLAG").toString().replace("'", "''") == "true"){
						SUBUL_FLAG = "1";
		            }
					String SAFE_INVOICE_CALL_FLAG = "0";
					if ((String)jsonobj.get("SAFE_INVOICE_CALL_FLAG").toString().replace("'", "''") == "true"){
						SAFE_INVOICE_CALL_FLAG = "1";
		            }
					String DEFAULT_CHK = "0";
					if ((String)jsonobj.get("DEFAULT_CHK").toString().replace("'", "''") == "true"){
						DEFAULT_CHK = "1";
		            }
					String CUSTOMER_CODE = "";
					if (jsonobj.get("DEFAULT_CHK") != null){
						CUSTOMER_CODE = (String)jsonobj.get("CUSTOMER_CODE").toString().replace("'", "''");
		            }
					query = "EXEC SP_WCO103_01_IUD " 
							+ "'" +  (String)jsonobj.get("FACTORY_CODE").toString().replace("'", "''")	+	"'"
							+ ",'" + (String)jsonobj.get("WAREHOUSE_CODE").toString().replace("'", "''")	+	"'"	
							+ ",'" + (String)jsonobj.get("WAREHOUSE_NAME").toString().replace("'", "''")	+	"'"
	  						+ ",'" + (String)jsonobj.get("TELEPHONE_NO").toString().replace("'", "''") + "'"
	  						+ ",'" + (String)jsonobj.get("FACSIMILIE_NO").toString().replace("'", "''") + "'"
							+ ",'" + (String)jsonobj.get("CHARGER_CODE").toString().replace("'", "''") + "'"
							+ ",'" + (String)jsonobj.get("CHARGER_DEPT_CODE").toString().replace("'", "''") + "'"
							+ ",'" + (String)jsonobj.get("ADDRESS").toString().replace("'", "''") + "'"
							+ ",'" + (String)jsonobj.get("ETC").toString().replace("'", "''") + "'"
							+ ",'" + DONT_DELETE_FLAG + "'"
							+ ",'" + (String)jsonobj.get("TYPE_FLAG").toString().replace("'", "''") + "'"
							+ ",'" + (String)jsonobj.get("EMPLOYEE_NO").toString().replace("'", "''") + "'"
							+ ",'" + NOT_USE_FLAG + "'"
							+ ",'" + NOW_QTY_FLAG + "'"
  							+ "," +  jsonobj.get("VIEW_SEQ")	+	""		
							+ ",'" + SUBUL_FLAG + "'"
							+ ",'" + (String)jsonobj.get("PLANT_CODE").toString().replace("'", "''") + "'"
							+ ",'" + SAFE_INVOICE_CALL_FLAG + "'"
							+ ",'" + DEFAULT_CHK + "'"
							+ ",'" + CUSTOMER_CODE + "'"
			  				+ ",'" + (String)jsonobj.get("IUD")	+	"'";
							
					System.out.println(query);
					
					stmt = conn.prepareStatement(query);
					stmt.executeUpdate();
				}
			}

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
