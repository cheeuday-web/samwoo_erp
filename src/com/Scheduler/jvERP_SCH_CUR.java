package com.Scheduler;

import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;
import java.io.PrintWriter;
import java.math.BigDecimal;
import java.net.HttpURLConnection;
import java.net.URL;
import java.net.URLEncoder;
import java.nio.charset.StandardCharsets;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.SQLException;

import javax.naming.Context;
import javax.naming.InitialContext;
import javax.servlet.ServletContext;
import javax.servlet.ServletException;
import javax.servlet.ServletRequest;
import javax.servlet.ServletResponse;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.sql.DataSource;

import org.json.JSONArray;
import org.json.JSONObject;

import com.etc.ResponseCode;
import com.util.formatTime;

import lombok.extern.log4j.Log4j2;

@Log4j2
@WebServlet("/com/Scheduler/jvERP_SCH_CUR")
public class jvERP_SCH_CUR extends HttpServlet {

    private static final long serialVersionUID = 1L;
    
    private static final String API_URL = "https://oapi.koreaexim.go.kr/site/program/financial/exchangeJSON";
    private static final String AUTH_KEY = "kSO82793NWr2QFVHUqRHhnhV5W2xsW1L";
    private static final String DATA = "AP01";

    @Override
    public void service(ServletRequest request, ServletResponse response) throws ServletException, IOException {
        long startTime = System.currentTimeMillis();

        String strSuccess = "true";
        String strMsg = "";
        String systemMsg = "";

        JSONArray itemList = new JSONArray();
        JSONObject returnObject = new JSONObject();

		Connection conn = null;
		Connection logConn = null; // === 이력 저장은 별도 Connection에서 처리 ===

		ServletContext sc = this.getServletContext();
		
        try {
            conn = getConnection(request, sc);
		    logConn = getConnection(request, sc); // 이력 저장용 커넥션 함수 (별도 설정 가능)
		    
            conn.setAutoCommit(false);

            String apiUrl = buildApiUrl(request);
            log.info("Requesting URL: " + apiUrl);

            String jsonResponse = fetchJsonResponse(apiUrl);
            
            JSONArray jsonArray = new JSONArray(jsonResponse);
            
            for (Object obj : jsonArray) {
                JSONObject jsonObject = (JSONObject) obj;

                jsonObject.put("FACTORY_CODE", "000001");
                jsonObject.put("CUR_DATE", request.getParameter("I_FDATE"));

                try (PreparedStatement stmt = createPreparedStatement(conn, jsonObject)) 
                {
                    stmt.executeUpdate(); // Executes the update statement
                } catch (Exception e) {
                    log.error("Error processing user data: {}", jsonObject, e);
                    throw e; // 중단하거나 로깅 후 계속 진행
                }
            }

            conn.commit();
        } catch (Exception e) {
			
            // 예외 처리
            strSuccess = "false";
            systemMsg = e.toString();

			if(systemMsg.contains(":") == true){
				String string[] = systemMsg.split(":");
				systemMsg = string[1];
			}

			if (conn != null) {
				try {
					conn.rollback(); // 롤백
				} catch (Exception rollbackEx) {
					systemMsg += " | Rollback failed: " + rollbackEx.toString();
				}
			}
			
            strMsg = extractErrorMessage(e, systemMsg);
            log.error("Error occurred: ", e);
        }

		try {
	        // 스케쥴 실행 이력 저장
            String sql = buildSecondSql(request, startTime, strSuccess, strMsg);
            executeProcedure(logConn, sql);
		} catch (Exception e) {
		    // 이력 저장 실패시 별도 로깅
			log.error("Error occurred: ", e);
		    e.printStackTrace();
		} finally {
		    if (logConn != null) try { logConn.close(); } catch (Exception ex) {}
		}

        returnObject.put("success", strSuccess);
        returnObject.put("message", strMsg);
//        returnObject.put("data", itemList);

        response.setContentType("text/html; charset=UTF-8");
        try (PrintWriter out = response.getWriter()) {
            out.print(returnObject);
        }
    }

    private Connection getConnection(ServletRequest request, ServletContext sc) throws Exception {

		Context initContext = new InitialContext();
		DataSource ds = (DataSource) initContext.lookup(sc.getInitParameter("jdbcRef"));

		return ds.getConnection();
	}

    private String buildApiUrl(ServletRequest request) throws IOException {
        String baseUrl = API_URL;
        String authKey = URLEncoder.encode(AUTH_KEY);
        String searchDate = URLEncoder.encode(request.getParameter("I_FDATE"));
        String data = URLEncoder.encode(DATA);

        return String.format("%s?authkey=%s&searchdate=%s&data=%s", baseUrl, authKey, searchDate, data);
    }

    private String fetchJsonResponse(String apiUrl) throws IOException {
        HttpURLConnection connection = (HttpURLConnection) new URL(apiUrl).openConnection();
        connection.setRequestMethod("GET");
        connection.setRequestProperty("Accept", "application/json");

        try (BufferedReader reader = new BufferedReader(new InputStreamReader(connection.getInputStream(), StandardCharsets.UTF_8))) {
            StringBuilder responseBuilder = new StringBuilder();
            String line;
            while ((line = reader.readLine()) != null) {
                responseBuilder.append(line);
            }
            return responseBuilder.toString();
        } finally {
            connection.disconnect();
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
     * SQL 프로시저를 실행합니다.
     */
    private void executeProcedure(Connection conn, String sql) throws SQLException {
        log.info("Executing SQL: {}", sql);
        try (PreparedStatement stmt = conn.prepareStatement(sql)) {
            stmt.executeUpdate();
        }
    }

    /**
     * 첫 번째 SQL 쿼리를 생성합니다.
     */
    private PreparedStatement createPreparedStatement(Connection conn, JSONObject jsonObject) throws Exception {
        String sql = "EXEC SP_SCH_SET_CUR @FACTORY_CODE = ?, @CUR_DATE = ?, @CUR_UNIT = ?, @CUR_NM = ?, @CUR_BASE_RATE = ?";

        log.info("Executing SQL: {}", sql);
        PreparedStatement stmt = conn.prepareStatement(sql);

        stmt.setString(1, sanitizeInput((String) jsonObject.get("FACTORY_CODE")));
        stmt.setString(2, sanitizeInput((String) jsonObject.get("CUR_DATE")));
        stmt.setString(3, sanitizeInput((String) jsonObject.get("cur_unit")));
        stmt.setString(4, sanitizeInput((String) jsonObject.get("cur_nm")));
        
        // Sanitize the input string and parse it to a numeric type
        String dealBasRStr = (String) jsonObject.get("deal_bas_r");
        BigDecimal dealBasR = new BigDecimal(dealBasRStr.replace(",", "")); // Remove commas and convert to BigDecimal

        // Set the parameter in the PreparedStatement
        stmt.setBigDecimal(5, dealBasR); // Assuming the column is numeric/decimal
        
        return stmt;
    }

    /**
     * 두 번째 SQL 쿼리를 생성합니다.
     */
    private String buildSecondSql(ServletRequest request, long startTime, String strSuccess, String strMsg) {
        StringBuilder sql = new StringBuilder("EXEC SP_WCO401_02_IUD");
        sql.append("\r\n@SYS_ID='").append(sanitizeInput(request.getParameter("SYS_ID"))).append("',");
        sql.append("\r\n@JOB_NM='").append(this.getClass().getSimpleName()).append("',");
        sql.append("\r\n@SCHE_BGN_T='").append(new formatTime().formatTime(startTime)).append("',");
        sql.append("\r\n@SCHE_END_T='").append(new formatTime().formatTime(System.currentTimeMillis())).append("',");
        sql.append("\r\n@STATUS=").append(strSuccess).append(",");
        sql.append("\r\n@RESULT_MSG='").append(strMsg).append("',");
        sql.append("\r\n@RES_TIME='").append((System.currentTimeMillis() - startTime) / 1000.0f).append("'");
        return sql.toString();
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
