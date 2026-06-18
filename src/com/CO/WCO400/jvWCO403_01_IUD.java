package com.CO.WCO400;

import java.io.IOException;
import java.io.PrintWriter;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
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
@WebServlet("/com/CO/WCO400/jvWCO403_01_IUD")
public class jvWCO403_01_IUD extends HttpServlet {
	private static final long serialVersionUID = 1L;

	@Override
	public void service(ServletRequest request, ServletResponse response) throws ServletException, IOException {

		Connection conn = null;
		PreparedStatement stmt = null;
		ResultSet rs = null;
		
        String strSuccess = "true";
        String strMsg = "";
        String systemMsg = "";

        JSONArray itemList = new JSONArray();
        JSONObject returnObject = new JSONObject();

		try {
			ServletContext sc = this.getServletContext();

			Class.forName(sc.getInitParameter("driver")).newInstance();
			conn = DriverManager.getConnection(sc.getInitParameter("url"), // JDBC
					sc.getInitParameter("username"), // DBMS 사용자 아이디
					sc.getInitParameter("password")); // DBMS 사용자 암호
			request.setCharacterEncoding("UTF-8"); // UTF-8 로 인코딩해서 가져온다.

			conn.setAutoCommit(false); 
			
			String data = (String) request.getParameter("data");
			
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
				    
				    String SEQ = "";
				    if (jsonobj.get("SEQ") != null) {
				        SEQ = (String)jsonobj.get("SEQ").toString().replace("'", "''");
				    }
				    
				    String EN = "";
				    if (jsonobj.get("EN") != null) {
				        EN = (String)jsonobj.get("EN").toString().replace("'", "''");
				    }
				    
				    String CN = "";
				    if (jsonobj.get("CN") != null) {
				        CN = (String)jsonobj.get("CN").toString().replace("'", "''");
				    }
				    
				    String VN = "";
				    if (jsonobj.get("VN") != null) {
				        VN = (String)jsonobj.get("VN").toString().replace("'", "''");
				    }
				    
				    String TH = "";
				    if (jsonobj.get("TH") != null) {
				        TH = (String)jsonobj.get("TH").toString().replace("'", "''");
				    }
				    
				    String OPMAN_CODE = "SYSTEM";
				    if (jsonobj.get("OPMAN_CODE") != null) {
				    	OPMAN_CODE = (String)jsonobj.get("OPMAN_CODE").toString().replace("'", "''");
				    }
				    
				    String IUD = "IU";
				    if (jsonobj.get("IUD") != null) {
				    	IUD = (String)jsonobj.get("IUD").toString().replace("'", "''");
				    }
				    
				    String query = "EXEC SP_WCO403_01_IUD " 
		            + "'"   + (String)jsonobj.get("SYS_ID").toString().replace("'", "''")		+	"'"
		            + ",'"  + SEQ																+	"'"
		            + ",'"  + (String)jsonobj.get("KO").toString().replace("'", "''")			+	"'"
		            + ",'"  + EN																+	"'"
		            + ",N'" + CN																+	"'"		
		            + ",N'" + VN																+	"'"
		            + ",N'" + TH																+	"'"
		            + ",'"  + OPMAN_CODE														+	"'"
		            + ",'"  + IUD																+	"'"
		            ;
				            
				    stmt = conn.prepareStatement(query);
				    stmt.executeUpdate();
				}

				conn.commit(); 
			}

		} catch (Exception e) {
			
		    if (conn != null) {
		        try {
		            conn.rollback();
		            log.debug("Transaction rolled back due to exception");
		        } catch (Exception rollbackEx) {
		            log.error("Failed to rollback transaction: ", rollbackEx);
		        }
		    }
			
            // 예외 처리
            strSuccess = "false";
            systemMsg = e.toString();

			if(systemMsg.contains(":") == true){
				String string[] = systemMsg.split(":");
				systemMsg = string[1];
			}
			
            strMsg = extractErrorMessage(e, systemMsg);
            log.error("Error occurred: ", e);
		} finally {
			try {if(rs != null){rs.close();}} catch (Exception exRs) {}
			try {if(stmt != null){stmt.close();}} catch (Exception exStmt) {}
			try {if(conn != null){conn.close();}} catch (Exception exConn) {}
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