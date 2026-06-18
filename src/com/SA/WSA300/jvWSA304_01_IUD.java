package  com.SA.WSA300;

import java.io.IOException;
import java.io.PrintWriter;
import java.math.BigDecimal;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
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

import com.etc.DebugPreparedStatement;
import com.etc.ResponseCode;

import lombok.extern.log4j.Log4j2;

@Log4j2
@WebServlet("/com/SA/WSA300/jvWSA304_01_IUD")
public class jvWSA304_01_IUD extends HttpServlet {
	private static final long serialVersionUID = 1L;

	@Override
	public void service(ServletRequest request, ServletResponse response) throws ServletException, IOException {

        String strSuccess = "true";
        String strMsg = "";
        String systemMsg = "";

        JSONArray itemList = new JSONArray();
        JSONObject returnObject = new JSONObject();
		
        try (Connection conn = getConnection(request)) {
            conn.setAutoCommit(false);

			if (request.getParameter("ITEM_VO") != null) {

                String items = request.getParameter("ITEM_VO");
                JSONArray array = parseJsonArray(items);
				
				Iterator<JSONObject> iterator = array.iterator();
				
				while (iterator.hasNext()) {

					JSONObject jsonObject = (JSONObject) iterator.next();

	                try (PreparedStatement stmt = createPreparedStatement(conn, jsonObject)) 
	                {
	                    stmt.executeUpdate(); // Executes the update statement
	                } catch (Exception e) {
	                    log.error("Error processing user data: {}", jsonObject, e);
	                    throw e; // 중단하거나 로깅 후 계속 진행
	                }

		           	// TCO403P 삭제
		            try (PreparedStatement stmt = createPreparedStatementTCO403P_Delete(conn, jsonObject)) {
						stmt.executeUpdate(); // Executes the update statement
					}
		            
			       	// TCO403P 인서트
			        try (PreparedStatement stmt = createPreparedStatementTCO403P_Insert(conn, jsonObject)) {
						stmt.executeUpdate(); // Executes the update statement
					}
				}
			}

            conn.commit();
        } catch (Exception e) {

			log.error("Error occurred: ", e);
            
            // 예외 처리
            strSuccess = "false";
            systemMsg = e.toString();

			if(systemMsg.contains(":") == true){
				String string[] = systemMsg.split(":");
				systemMsg = string[1];
			}
			
            strMsg = extractErrorMessage(e, systemMsg);
        }

        returnObject.put("success", strSuccess);
        returnObject.put("message", strMsg);
        returnObject.put("data", itemList);

        response.setContentType("text/html; charset=UTF-8");
        try (PrintWriter out = response.getWriter()) {
            out.print(returnObject);
        }
	}
	
	/**
     * 데이터베이스 연결을 생성합니다.
     */
    private Connection getConnection(ServletRequest request) throws Exception {
        ServletContext sc = this.getServletContext();
        Class.forName(sc.getInitParameter("driver")).newInstance();
        return DriverManager.getConnection(
            sc.getInitParameter("url"),
            sc.getInitParameter("username"),
            sc.getInitParameter("password")
        );
    }


	/**
	 * JSON 배열 데이터를 파싱합니다.
	 */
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

    /**
     * 첫 번째 SQL 쿼리를 생성합니다.
     */
    private PreparedStatement createPreparedStatement(Connection conn, JSONObject jsonObject) throws Exception {
        String sql = "EXEC SP_WSA423_02_IUD @FACTORY_CODE = ?, @ITEM_CODE = ?, @DIRECT_MATERIAL_COST = ?, @OPMAN_CODE = ?";

        log.info("Executing SQL: {}", sql);
        PreparedStatement stmt = conn.prepareStatement(sql);

        stmt.setString(1, sanitizeInput((String) jsonObject.get("FACTORY_CODE")));
        stmt.setString(2, sanitizeInput((String) jsonObject.get("MATERIAL_CODE")));

        // Sanitize the input string and parse it to a numeric type
        String directMaterialCostStr = (String) jsonObject.get("DIRECT_MATERIAL_COST").toString();
        BigDecimal directMaterialCost = new BigDecimal(directMaterialCostStr.replace(",", "")); // Remove commas and convert to BigDecimal
        stmt.setBigDecimal(3, directMaterialCost);
        
        stmt.setString(4, sanitizeInput((String) jsonObject.get("OPMAN_CODE")));
        
        return stmt;
    }

	private PreparedStatement createPreparedStatementTCO403P_Delete(Connection conn, JSONObject jsonObject) throws Exception {
		String sql = "EXEC SP_WEB_FUNCTION_403P_DELETE " 
		+ "@BASE_YM = ?," 
		+ "@ITEM_CODE = ?" 
		;

		PreparedStatement stmt = conn.prepareStatement(sql);
        DebugPreparedStatement debugStmt = new DebugPreparedStatement(stmt);
        
        debugStmt.setString(1, sanitizeInput((String)jsonObject.get("BASE_YM")));
        debugStmt.setString(2, sanitizeInput((String)jsonObject.get("MATERIAL_CODE")));

	    log.info("디버깅 SQL: " + debugStmt.getDebugSQL(sql)); // 디버깅용 SQL 출력

        PreparedStatement stmtToExecute = debugStmt.getPreparedStatement();
        
		return stmtToExecute;
	}

	private PreparedStatement createPreparedStatementTCO403P_Insert(Connection conn, JSONObject jsonObject) throws Exception {
		String sql = "EXEC SP_WEB_FUNCTION_403P_INSERT " 
		+ "@BASE_YM = ?, " 
		+ "@ITEM_CODE = ?," 
		+ "@OPMAN_CODE = ?" 
		;

		PreparedStatement stmt = conn.prepareStatement(sql);
        DebugPreparedStatement debugStmt = new DebugPreparedStatement(stmt);
        
        debugStmt.setString(1, sanitizeInput((String)jsonObject.get("BASE_YM")));
        debugStmt.setString(2, sanitizeInput((String)jsonObject.get("MATERIAL_CODE")));
        debugStmt.setString(3, sanitizeInput((String)jsonObject.get("OPMAN_CODE")));

	    log.info("디버깅 SQL: " + debugStmt.getDebugSQL(sql)); // 디버깅용 SQL 출력

        PreparedStatement stmtToExecute = debugStmt.getPreparedStatement();
        
		return stmtToExecute;
	}

    /**
     * 사용자 입력값을 정리합니다.
     */
    private String sanitizeInput(String input) {
        return (input == null) ? "" : input.trim().replace("'", "''");
    }

    /**
     * 시스템 예외 메시지에서 사용자에게 반환할 메시지를 추출합니다.
     */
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