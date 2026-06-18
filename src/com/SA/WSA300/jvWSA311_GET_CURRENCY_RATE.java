package com.SA.WSA300;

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
import java.sql.SQLException;

import javax.servlet.ServletContext;
import javax.servlet.ServletException;
import javax.servlet.ServletRequest;
import javax.servlet.ServletResponse;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;

import org.json.JSONArray;
import org.json.simple.JSONObject;

import com.etc.ResponseCode;

import lombok.extern.log4j.Log4j2;

@Log4j2
@WebServlet("/com/SA/WSA300/jvWSA311_GET_CURRENCY_RATE")
public class jvWSA311_GET_CURRENCY_RATE extends HttpServlet {

    private static final long serialVersionUID = 1L;

    @Override
    public void service(ServletRequest request, ServletResponse response) throws ServletException, IOException {

        String strSuccess = "true";
        String strMsg = "";
        String systemMsg = "";
        
        JSONArray itemList = new JSONArray();
        JSONObject returnObject = new JSONObject();
        
        response.setContentType("application/json; charset=UTF-8");
        request.setCharacterEncoding("UTF-8");

        try (Connection conn = getConnection(request.getServletContext());
             PrintWriter out = response.getWriter()) {

            String apiUrl = buildApiUrl(request);
            log.info("Requesting URL: " + apiUrl);

            String jsonResponse = fetchJsonResponse(apiUrl);
            
            JSONArray jsonArray = new JSONArray(jsonResponse);
            out.print(jsonArray.toString());
            out.flush();

        } catch (Exception e) {
            // 예외 처리
            strSuccess = "false";
            systemMsg = e.toString();

			if(systemMsg.contains(":") == true){
				String string[] = systemMsg.split(":");
				systemMsg = string[1];
			}
			
            strMsg = extractErrorMessage(e, systemMsg);
            log.error("Error occurred: ", e);
        }

        // JSON 반환 객체 구성
        returnObject.put("success", strSuccess);
        returnObject.put("message", strMsg);
        returnObject.put("data", itemList);

        // 응답 출력
        response.setContentType("application/json; charset=UTF-8");
        try (PrintWriter out = response.getWriter()) {
            out.print(returnObject);
        }
    }

    private Connection getConnection(ServletContext context) throws ClassNotFoundException, SQLException {
        Class.forName(context.getInitParameter("driver"));
        return DriverManager.getConnection(
            context.getInitParameter("url"),
            context.getInitParameter("username"),
            context.getInitParameter("password")
        );
    }

    private String buildApiUrl(ServletRequest request) throws IOException {
        String baseUrl = request.getParameter("url");
        String authKey = URLEncoder.encode(request.getParameter("authkey"));
        String searchDate = URLEncoder.encode(request.getParameter("searchdate"));
        String data = URLEncoder.encode(request.getParameter("data"));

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