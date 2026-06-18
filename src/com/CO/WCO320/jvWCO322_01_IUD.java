package com.CO.WCO320;

import java.io.IOException;
import java.io.PrintWriter;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.ResultSetMetaData;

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
@WebServlet("/com/CO/WCO320/jvWCO322_01_IUD")
public class jvWCO322_01_IUD extends HttpServlet {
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

            try (
                PreparedStatement stmt = createPreparedStatement(conn, request);
                ResultSet rs = stmt.executeQuery()
            ) {
                ResultSetMetaData rm = rs.getMetaData();
                while (rs.next()) {
                    JSONObject tempJson = new JSONObject();
                    for (int i = 1; i <= rm.getColumnCount(); i++) {
                    	returnObject.put(rm.getColumnName(i), rs.getString(i));
                    }
                }
            } catch (Exception e) {
                log.error("Error processing user data: {}", request, e);
                throw e; // 중단하거나 로깅 후 계속 진행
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
			
            strMsg = extractErrorMessage(e, systemMsg);
            log.error("Error occurred: ", e);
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
    private PreparedStatement createPreparedStatement(Connection conn, ServletRequest request) throws Exception {
    	// SQL 문자열 생성
    	StringBuilder sqlBuilder = new StringBuilder();
    	sqlBuilder.append("EXEC SP_WCO322_01_IUD ")
    	          .append(" @MATERIAL_FLAG = ?")
    	          .append(", @ITEM_KIND1 = ?")
    	          .append(", @ITEM_KIND2 = ?")
    	          .append(", @ITEM_KIND3 = ?")
    	          .append(", @MATERIAL_CODE = ?")
    	          .append(", @MATERIAL_NAME = ?")
    	          .append(", @MATERIAL_SPEC = ?")
    	          .append(", @KFDA_REPORT_NO = ?")
    	          .append(", @PROD_DEPT = ?")
    	          .append(", @STORE_METHOD = ?")
    	          .append(", @QUANTIFY_METHOD = ?")
    	          .append(", @UNIT = ?")
    	          .append(", @UNIT_WEIGHT = ?")
    	          .append(", @PACKING_WEIGHT = ?")
    	          .append(", @PACKING_EA = ?")
    	          .append(", @PALET_BOX_EA = ?")
    	          .append(", @EXPIRY_DAY_CNT = ?")
    	          .append(", @EXPIRY_MONTH_CNT = ?")
    	          .append(", @UNIT_STORE = ?")
    	          .append(", @UNIT_PURCHASE = ?")
    	          .append(", @CONVERSION_FACTOR = ?")
    	          .append(", @CONVERSION_FACTOR_OI = ?")
    	          .append(", @CONVERSION_FACTOR_PK = ?")
    	          .append(", @UNIT_SALE = ?")
    	          .append(", @UNIT_PACKING = ?")
    	          .append(", @UNIT_PALLETE = ?")
    	          .append(", @UNIT_KG = ?")
    	          .append(", @STOCK_USE_FLAG = ?")
    	          .append(", @SAFE_INVOICE = ?")
    	          .append(", @STANDARD_PRICE = ?")
    	          .append(", @LEAD_TIME = ?")
    	          .append(", @INSPECTFLAG = ?")
    	          .append(", @LOT_FLAG = ?")
    	          .append(", @ETC = ?")
    	          .append(", @DATA_AUDIT_FLAG = ?")
    	          .append(", @FREEZING_TIME = ?")
    	          .append(", @DELETE_FLAG = ?")
    	          .append(", @BOXING_MACHINE = ?")
    	          .append(", @CONTAINER = ?")
    	          .append(", @CAP = ?")
    	          .append(", @HOTFILL_FLAG = ?")
    	          .append(", @RETORT_FLAG = ?")
    	          .append(", @DIRECT_PIPING_FLAG = ?")
    	          .append(", @MASH_NET = ?")
    	          .append(", @BOXING_TYPE = ?")
    	          .append(", @PACKING_PAPER_KIND = ?")
    	          .append(", @MAKEDATE_DISP_FLAG = ?")
    	          .append(", @CUST_MAKEDATE_DISP_FLAG = ?")
    	          .append(", @QC_KIND1 = ?")
    	          .append(", @QC_KIND2 = ?")
    	          .append(", @QCCM_KIND_CD = ?")
    	          .append(", @ITEM_GROUP = ?")
    	          .append(", @ITEM_GROUP_FLAG = ?")
    	          .append(", @ITEM_GROUP_CODE = ?")
    	          .append(", @LIMIT_MIX_QTY = ?")
    	          .append(", @SAFE_INVOICE_CALL_FLAG = ?")
    	          .append(", @SERVICE_MATERIAL_FLAG = ?")
    	          .append(", @PART_NO = ?")
    	          .append(", @MANUFACTORY = ?")
    	          .append(", @FLOWINOUT = ?")
    	          .append(", @NOT_PUR_PLAN_DATE = ?")
    	          .append(", @NOT_PUR_CHARGER_CODE = ?")
    	          .append(", @NOT_PUR_FLAG = ?")
    	          .append(", @NOT_PUR_DATE = ?")
    	          .append(", @PLANT_CODE = ?")
    	          .append(", @SUBUL_USE_FLAG = ?")
    	          .append(", @OPMAN_CODE = ?")
    	          .append(", @IUD = ?")
    	          .append(", @TYPE_SEQ = ?")
    	          .append(", @MAN_HOUR_UNIT = ?")
    	          ;

    	String sql = sqlBuilder.toString();
    	log.info("Executing SQL: {}", sql);

    	// PreparedStatement 생성
    	PreparedStatement stmt = conn.prepareStatement(sql);

    	// 매개변수 바인딩
    	stmt.setString(1, sanitizeInput((String) request.getParameter("MATERIAL_FLAG")));
    	stmt.setString(2, sanitizeInput((String) request.getParameter("ITEM_KIND1")));
    	stmt.setString(3, sanitizeInput((String) request.getParameter("ITEM_KIND2")));
    	stmt.setString(4, sanitizeInput((String) request.getParameter("ITEM_KIND3")));
    	stmt.setString(5, sanitizeInput((String) request.getParameter("MATERIAL_CODE")));
    	stmt.setString(6, sanitizeInput((String) request.getParameter("MATERIAL_NAME")));
    	stmt.setString(7, sanitizeInput((String) request.getParameter("MATERIAL_SPEC")));
    	stmt.setString(8, sanitizeInput((String) request.getParameter("KFDA_REPORT_NO")));
    	stmt.setString(9, sanitizeInput((String) request.getParameter("PROD_DEPT")));
    	stmt.setString(10, sanitizeInput((String) request.getParameter("STORE_METHOD")));
    	stmt.setString(11, sanitizeInput((String) request.getParameter("QUANTIFY_METHOD")));
    	stmt.setString(12, sanitizeInput((String) request.getParameter("UNIT")));
    	stmt.setString(13, sanitizeInput((String) request.getParameter("UNIT_WEIGHT")));
    	stmt.setString(14, sanitizeInput((String) request.getParameter("PACKING_WEIGHT")));
    	stmt.setString(15, sanitizeInput((String) request.getParameter("PACKING_EA")));
    	stmt.setString(16, sanitizeInput((String) request.getParameter("PALET_BOX_EA")));
    	stmt.setString(17, sanitizeInput((String) request.getParameter("EXPIRY_DAY_CNT")));
    	stmt.setString(18, sanitizeInput((String) request.getParameter("EXPIRY_MONTH_CNT")));
    	stmt.setString(19, sanitizeInput((String) request.getParameter("UNIT_STORE")));
    	stmt.setString(20, sanitizeInput((String) request.getParameter("UNIT_PURCHASE")));
    	stmt.setString(21, sanitizeInput((String) request.getParameter("CONVERSION_FACTOR")));
    	stmt.setString(22, sanitizeInput((String) request.getParameter("CONVERSION_FACTOR_OI")));
    	stmt.setString(23, sanitizeInput((String) request.getParameter("CONVERSION_FACTOR_PK")));
    	stmt.setString(24, sanitizeInput((String) request.getParameter("UNIT_SALE")));
    	stmt.setString(25, sanitizeInput((String) request.getParameter("UNIT_PACKING")));
    	stmt.setString(26, sanitizeInput((String) request.getParameter("UNIT_PALLETE")));
    	stmt.setString(27, sanitizeInput((String) request.getParameter("UNIT_KG")));
    	stmt.setString(28, sanitizeInput((String) request.getParameter("STOCK_USE_FLAG")));
    	stmt.setString(29, sanitizeInput((String) request.getParameter("SAFE_INVOICE")));
    	stmt.setString(30, sanitizeInput((String) request.getParameter("STANDARD_PRICE")));
    	stmt.setString(31, sanitizeInput((String) request.getParameter("LEAD_TIME")));
    	stmt.setString(32, sanitizeInput((String) request.getParameter("INSPECTFLAG")));
    	stmt.setString(33, sanitizeInput((String) request.getParameter("LOT_FLAG")));
    	stmt.setString(34, sanitizeInput((String) request.getParameter("ETC")));
    	stmt.setString(35, sanitizeInput((String) request.getParameter("DATA_AUDIT_FLAG")));
    	stmt.setString(36, sanitizeInput((String) request.getParameter("FREEZING_TIME")));
    	stmt.setString(37, sanitizeInput((String) request.getParameter("DELETE_FLAG")));
    	stmt.setString(38, sanitizeInput((String) request.getParameter("BOXING_MACHINE")));
    	stmt.setString(39, sanitizeInput((String) request.getParameter("CONTAINER")));
    	stmt.setString(40, sanitizeInput((String) request.getParameter("CAP")));
    	stmt.setString(41, sanitizeInput((String) request.getParameter("HOTFILL_FLAG")));
    	stmt.setString(42, sanitizeInput((String) request.getParameter("RETORT_FLAG")));
    	stmt.setString(43, sanitizeInput((String) request.getParameter("DIRECT_PIPING_FLAG")));
    	stmt.setString(44, sanitizeInput((String) request.getParameter("MASH_NET")));
    	stmt.setString(45, sanitizeInput((String) request.getParameter("BOXING_TYPE")));
    	stmt.setString(46, sanitizeInput((String) request.getParameter("PACKING_PAPER_KIND")));
    	stmt.setString(47, sanitizeInput((String) request.getParameter("MAKEDATE_DISP_FLAG")));
    	stmt.setString(48, sanitizeInput((String) request.getParameter("CUST_MAKEDATE_DISP_FLAG")));
    	stmt.setString(49, sanitizeInput((String) request.getParameter("QC_KIND1")));
    	stmt.setString(50, sanitizeInput((String) request.getParameter("QC_KIND2")));
    	stmt.setString(51, sanitizeInput((String) request.getParameter("QCCM_KIND_CD")));
    	stmt.setString(52, sanitizeInput((String) request.getParameter("ITEM_GROUP")));
    	stmt.setString(53, sanitizeInput((String) request.getParameter("ITEM_GROUP_FLAG")));
    	stmt.setString(54, sanitizeInput((String) request.getParameter("ITEM_GROUP_CODE")));
    	stmt.setString(55, sanitizeInput((String) request.getParameter("LIMIT_MIX_QTY")));
    	stmt.setString(56, sanitizeInput((String) request.getParameter("SAFE_INVOICE_CALL_FLAG")));
    	stmt.setString(57, sanitizeInput((String) request.getParameter("SERVICE_MATERIAL_FLAG")));
    	stmt.setString(58, sanitizeInput((String) request.getParameter("PART_NO")));
    	stmt.setString(59, sanitizeInput((String) request.getParameter("MANUFACTORY")));
    	stmt.setString(60, sanitizeInput((String) request.getParameter("FLOWINOUT")));
    	stmt.setString(61, sanitizeInput((String) request.getParameter("NOT_PUR_PLAN_DATE")));
    	stmt.setString(62, sanitizeInput((String) request.getParameter("NOT_PUR_CHARGER_CODE")));
    	stmt.setString(63, sanitizeInput((String) request.getParameter("NOT_PUR_FLAG")));
    	stmt.setString(64, sanitizeInput((String) request.getParameter("NOT_PUR_DATE")));
    	stmt.setString(65, sanitizeInput((String) request.getParameter("PLANT_CODE")));
    	stmt.setString(66, sanitizeInput((String) request.getParameter("SUBUL_USE_FLAG")));
    	stmt.setString(67, sanitizeInput((String) request.getParameter("EMPLOYEE_NO")));
    	stmt.setString(68, sanitizeInput((String) request.getParameter("IUD")));
    	stmt.setString(69, sanitizeInput((String) request.getParameter("TYPE_SEQ")));
    	stmt.setString(70, sanitizeInput((String) request.getParameter("MAN_HOUR_UNIT")));

    	System.out.println((String) request.getParameter("INSPECTFLAG"));
    	System.out.println((String) request.getParameter("LOT_FLAG"));
    	
        return stmt;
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
