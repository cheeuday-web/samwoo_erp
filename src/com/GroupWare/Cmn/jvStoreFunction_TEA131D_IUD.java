package com.GroupWare.Cmn;

import java.io.IOException;
import java.io.PrintWriter;
import java.math.BigDecimal;
import java.sql.Connection;
import java.sql.PreparedStatement;
import java.util.Iterator;

import javax.naming.Context;
import javax.naming.InitialContext;
import javax.servlet.ServletContext;
import javax.servlet.ServletException;
import javax.servlet.ServletRequest;
import javax.servlet.ServletResponse;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.sql.DataSource;

import org.json.simple.JSONArray;
import org.json.simple.JSONObject;
import org.json.simple.JSONValue;
import org.json.simple.parser.JSONParser;

import com.etc.DebugPreparedStatement;
import com.etc.ResponseCode;

import lombok.extern.log4j.Log4j2;

@Log4j2
@WebServlet("/com/GroupWare/Cmn/jvStoreFunction_TEA131D_IUD")
public class jvStoreFunction_TEA131D_IUD extends HttpServlet {

	private static final long serialVersionUID = 1L;

	@Override
	public void service(ServletRequest request, ServletResponse response) throws ServletException, IOException {

		String strMsg = "";
		String systemMsg = "";
		String strSuccess = "true";

		JSONArray itemList = new JSONArray();
		JSONObject returnObject = new JSONObject(); // 리턴

		Connection conn = null;

		try {

			request.setCharacterEncoding("UTF-8"); // UTF-8 로 인코딩해서 가져온다.

			ServletContext sc = this.getServletContext();

            conn = getConnection(request, sc);
            
			conn.setAutoCommit(false);

			if (request.getParameter("data") != null) {

				String items = request.getParameter("data");
				JSONArray array = parseJsonArray(items);

				Iterator<JSONObject> iterator = array.iterator();

				while (iterator.hasNext()) {

					JSONObject jsonObject = (JSONObject) iterator.next();

					try (PreparedStatement stmt = createPreparedStatement(conn, jsonObject)) {
						stmt.executeUpdate(); // Executes the update statement
					}
				}
			}

			conn.commit();

		} catch (Exception e) {
			// throw new ServletException(e);

			// 예외 처리 및 롤백
			strSuccess = "false";
			systemMsg = e.toString();

			if (conn != null) {
				try {
					conn.rollback(); // 롤백
				} catch (Exception rollbackEx) {
					systemMsg += " | Rollback failed: " + rollbackEx.toString();
				}
			}

			if (systemMsg.contains(":")) {
				String string[] = systemMsg.split(":");
				systemMsg = string[1];
			}

			strMsg = extractErrorMessage(e, systemMsg);

			log.error("Error occurred: ", e);

		} finally {
			// Connection 닫기
			if (conn != null) {
				try {
					conn.close();
				} catch (Exception closeEx) {
					// Connection 닫기 예외 로깅
				}
			}
		}

		// 응답 생성
		returnObject.put("success", strSuccess);
		returnObject.put("message", strMsg);
		returnObject.put("data", itemList);

		response.setContentType("text/html; charset=UTF-8");
		try (PrintWriter out = response.getWriter()) {
			out.print(returnObject);
			out.flush();
		}
	}

	private Connection getConnection(ServletRequest request, ServletContext sc) throws Exception {

		Context initContext = new InitialContext();
		DataSource ds = (DataSource) initContext.lookup(sc.getInitParameter("jdbcRef"));

		return ds.getConnection();
	}

	private JSONArray parseJsonArray(String usrItems) throws Exception {
		JSONArray array = null;
		if (usrItems.startsWith("{")) {
			JSONParser parser = new JSONParser();
			JSONObject jsonObject = (JSONObject) parser.parse(usrItems);
			array = new JSONArray();
			array.add(jsonObject);
		} else if (usrItems.startsWith("[")) {
			array = (JSONArray) JSONValue.parse(usrItems);
		}
		return array;
	}

	private PreparedStatement createPreparedStatement(Connection conn, JSONObject jsonObject) throws Exception {
		String sql = "EXEC SP_WEB_STORE_FUNCTION_TEA131D_IUD " 
		+ "    @EABUS_NO = ?, " 
		+ "    @EA_EXE_ID = ?, "
		+ "    @CONN_EABUS_NO = ?, " 
		+ "    @CONN_EA_EXE_ID = ?, " 
		+ "    @VIEW_SEQ = ?, " 
		+ "    @OPMAN_CODE = ?, " 
		+ "    @IUD = ?";

		PreparedStatement stmt = conn.prepareStatement(sql);
        DebugPreparedStatement debugStmt = new DebugPreparedStatement(stmt);

        debugStmt.setString(1, 		sanitizeInput(jsonObject.get("EABUS_NO")));
        debugStmt.setString(2, 		sanitizeInput(jsonObject.get("EA_EXE_ID")));
        debugStmt.setString(3, 		sanitizeInput(jsonObject.get("CONN_EABUS_NO")));
        debugStmt.setString(4, 		sanitizeInput(jsonObject.get("CONN_EA_EXE_ID")));
        debugStmt.setString(5, 		sanitizeInput(jsonObject.get("VIEW_SEQ")));
        debugStmt.setString(6, 		sanitizeInput(jsonObject.get("OPMAN_CODE")));
        debugStmt.setString(7, 		sanitizeInput(jsonObject.get("IUD")));

	    log.info("디버깅 SQL: " + debugStmt.getDebugSQL(sql)); // 디버깅용 SQL 출력

        PreparedStatement stmtToExecute = debugStmt.getPreparedStatement();
        
		return stmtToExecute;
	}
	
	private String sanitizeInput(Object input) {
		return (input == null) ? "" : input.toString().trim().replace("'", "''");
	}

	private String convertBooleanString(Object input) {
		if (input == null) {
			throw new IllegalArgumentException("DECIDE_FLAG cannot be null");
		}

		String inputStr = input.toString().trim().toLowerCase();
		switch (inputStr) {
		case "true":
			return "1";
		case "false":
			return "0";
		default:
			throw new IllegalArgumentException("Invalid DECIDE_FLAG value: " + inputStr);
		}
	}

	private BigDecimal convertToBigDecimal(Object input) {
		if (input == null) {
			throw new IllegalArgumentException("DECIDE_AMT cannot be null");
		}

		try {
			return new BigDecimal(input.toString().trim());
		} catch (NumberFormatException e) {
			throw new IllegalArgumentException("Invalid DECIDE_AMT value: " + input, e);
		}
	}

	private String extractErrorMessage(Exception e, String systemMsg) {
		String exceptionClassName = e.getClass().getSimpleName();

		switch (exceptionClassName) {
		case "NullPointerException":
			return ResponseCode.SYSTEM_ERROR.getMessage() + systemMsg;
		case "SQLServerException":
			return ResponseCode.SQL_SERVER_ERROR.getMessage() + systemMsg;
		default:
			return ResponseCode.UNKNOWN_ERROR.getMessage() + systemMsg;
		}
	}
}
