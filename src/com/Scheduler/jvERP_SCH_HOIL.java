package com.Scheduler;

import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;
import java.io.PrintWriter;
import java.net.HttpURLConnection;
import java.net.URL;
import java.net.URLEncoder;
import java.nio.charset.StandardCharsets;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.SQLException;

import javax.servlet.ServletContext;
import javax.servlet.ServletException;
import javax.servlet.ServletRequest;
import javax.servlet.ServletResponse;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.xml.parsers.DocumentBuilder;
import javax.xml.parsers.DocumentBuilderFactory;

import org.json.JSONArray;
import org.json.JSONObject;
import org.w3c.dom.Document;
import org.w3c.dom.Element;
import org.w3c.dom.Node;
import org.w3c.dom.NodeList;

import com.etc.ResponseCode;
import com.util.formatTime;

import lombok.extern.log4j.Log4j2;

@Log4j2
@WebServlet("/com/Scheduler/jvERP_SCH_HOIL")
public class jvERP_SCH_HOIL extends HttpServlet {

    private static final long serialVersionUID = 1L;
    
    private static final String API_URL = "http://apis.data.go.kr/B090041/openapi/service/SpcdeInfoService/getRestDeInfo";
    private static final String AUTH_KEY = "N%2BryBqdCsTnHbnQoHXhV3PREAEgToUJaUvEPe02pxJw2zhZC2CSm0lcGfgOTnHmG4TuYI2yibo2kGvphKZ0E4g%3D%3D";
    private static final String ROW_NUM = "100";

    @Override
    public void service(ServletRequest request, ServletResponse response) throws ServletException, IOException {
        long startTime = System.currentTimeMillis();

        String strSuccess = "true";
        String strMsg = "";
        String systemMsg = "";

        JSONArray itemList = new JSONArray();
        JSONObject returnObject = new JSONObject();

        try (Connection conn = getConnection(request)) {
            conn.setAutoCommit(false);

            String apiUrl = buildApiUrl(request);
            log.info("Requesting URL: " + apiUrl);

            // XML 응답을 가져와서 파싱
            Document doc = fetchXmlResponse(apiUrl);
            
            // XML에서 item 요소들을 추출
            NodeList nodeList = doc.getElementsByTagName("item");

            for (int temp = 0; temp < nodeList.getLength(); temp++) {
                Node nNode = nodeList.item(temp);

                if (nNode.getNodeType() == Node.ELEMENT_NODE) {
                    Element element = (Element) nNode;
                    
                    JSONObject jsonObject = new JSONObject();

                    jsonObject.put("SYS_ID", "TEST");
                    jsonObject.put("LOC_DATE", getTagValue("locdate", element));
                    jsonObject.put("DATE_NAME", getTagValue("dateName", element));
                    jsonObject.put("BIGO", "시스템 스케쥴러에서 자동 생성됨");
                    jsonObject.put("SYSTEM_FLAG", "1");
                    jsonObject.put("OPMAN_CODE", "SYSTEM");
                    jsonObject.put("IUD", "IU");

                    try (PreparedStatement stmt = createPreparedStatement(conn, jsonObject)) 
                    {
                        stmt.executeUpdate(); // Executes the update statement
                    } catch (Exception e) {
                        log.error("Error processing user data: {}", jsonObject, e);
                        throw e; // 중단하거나 로깅 후 계속 진행
                    }
                }
            }

            // 스케쥴 실행 이력 저장
            String sql = buildSecondSql(request, startTime, strSuccess, strMsg);
            log.info(sql);
            executeProcedure(conn, sql);

            conn.commit();
        } catch (Exception e) {
            log.error("Error occurred: ", e);
            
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

        response.setContentType("text/html; charset=UTF-8");
        try (PrintWriter out = response.getWriter()) {
            out.print(returnObject);
        }
    }

    private String buildApiUrl(ServletRequest request) throws IOException {
        String baseUrl = API_URL;
        String serviceKey = AUTH_KEY;
        String solYear = URLEncoder.encode(request.getParameter("I_FDATE").substring(0,4));
        String numOfRows = URLEncoder.encode(ROW_NUM);

        return String.format("%s?serviceKey=%s&solYear=%s&numOfRows=%s", baseUrl, serviceKey, solYear, numOfRows);
    }
    
    private Document fetchXmlResponse(String apiUrl) throws Exception {
        HttpURLConnection connection = (HttpURLConnection) new URL(apiUrl).openConnection();
        connection.setRequestMethod("GET");
        connection.setRequestProperty("Accept", "application/xml");

        try {
            DocumentBuilderFactory dbFactory = DocumentBuilderFactory.newInstance();
            DocumentBuilder dBuilder = dbFactory.newDocumentBuilder();
            Document doc = dBuilder.parse(connection.getInputStream());
            doc.getDocumentElement().normalize();
            return doc;
        } finally {
            connection.disconnect();
        }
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
     * XML 요소에서 태그 값을 추출합니다.
     */
    private static String getTagValue(String tag, Element ele) {
        try {
            NodeList nodeList = ele.getElementsByTagName(tag).item(0).getChildNodes();
            Node nValue = nodeList.item(0);
            if (nValue == null) {
                return "";
            }
            return nValue.getNodeValue();
        } catch (Exception e) {
            log.warn("Error getting tag value for tag: {}", tag, e);
            return "";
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
        String sql = "EXEC SP_SCH_SET_HOLI @SYS_ID = ?, @LOC_DATE = ?, @DATE_NAME = ?, @BIGO = ?, @SYSTEM_FLAG = ?, @OPMAN_CODE = ?, @IUD = ?";

        log.info("Executing SQL: {}", sql);
        PreparedStatement stmt = conn.prepareStatement(sql);

        stmt.setString(1, sanitizeInput((String) jsonObject.get("SYS_ID")));
        stmt.setString(2, sanitizeInput((String) jsonObject.get("LOC_DATE")));
        stmt.setString(3, sanitizeInput((String) jsonObject.get("DATE_NAME")));
        stmt.setString(4, sanitizeInput((String) jsonObject.get("BIGO")));
        stmt.setString(5, sanitizeInput((String) jsonObject.get("SYSTEM_FLAG")));
        stmt.setString(6, sanitizeInput((String) jsonObject.get("OPMAN_CODE")));
        stmt.setString(7, sanitizeInput((String) jsonObject.get("IUD")));
        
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
