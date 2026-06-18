package com.QC.WQC200;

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
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

import org.json.simple.JSONArray;
import org.json.simple.JSONObject;
import org.json.simple.JSONValue;
import org.json.simple.parser.JSONParser;

import com.GroupWare.Cmn.jvStoreFunction_Calendar_IUD;
import com.etc.ResponseCode;

import lombok.extern.log4j.Log4j2;

@Log4j2
@WebServlet("/com/QC/WQC200/jvWQC202_03_IUD")
public class jvWQC202_03_IUD extends HttpServlet {
	private static final long serialVersionUID = 1L;

	public void service(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {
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
			conn = DriverManager.getConnection(sc.getInitParameter("url"), // JDBC  URL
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
					
					String FACTORY_CODE = "";
					if (jsonobj.get("FACTORY_CODE") != null) {
					    FACTORY_CODE = jsonobj.get("FACTORY_CODE").toString().replace("'", "''");
					}

					String ORDER_NO = "";
					if (jsonobj.get("ORDER_NO") != null) {
					    ORDER_NO = jsonobj.get("ORDER_NO").toString().replace("'", "''");
					}

					String ORDER_HISTNO = "";
					if (jsonobj.get("ORDER_HISTNO") != null) {
					    ORDER_HISTNO = jsonobj.get("ORDER_HISTNO").toString().replace("'", "''");
					}

					String ORDER_SEQNO = "";
					if (jsonobj.get("ORDER_SEQNO") != null) {
					    ORDER_SEQNO = jsonobj.get("ORDER_SEQNO").toString().replace("'", "''");
					}

					String MODULE_REG_SEQ = "";
					if (jsonobj.get("MODULE_REG_SEQ") != null) {
					    MODULE_REG_SEQ = jsonobj.get("MODULE_REG_SEQ").toString().replace("'", "''");
					}

					String PROD_RESULT_SEQ = "";
					if (jsonobj.get("PROD_RESULT_SEQ") != null) {
					    PROD_RESULT_SEQ = jsonobj.get("PROD_RESULT_SEQ").toString().replace("'", "''");
					}

					String INSPECT_REG_SEQ = "";
					if (jsonobj.get("INSPECT_REG_SEQ") != null) {
					    INSPECT_REG_SEQ = jsonobj.get("INSPECT_REG_SEQ").toString().replace("'", "''");
					}

					String MATERIAL_CODE = "";
					if (jsonobj.get("MATERIAL_CODE") != null) {
					    MATERIAL_CODE = jsonobj.get("MATERIAL_CODE").toString().replace("'", "''");
					}

					String INSPECT_METHOD_FLAG = "";
					if (jsonobj.get("METHOD") != null) {
						INSPECT_METHOD_FLAG = jsonobj.get("METHOD").toString().replace("'", "''");
					}

					String INSPECT_QTY = "";
					if (jsonobj.get("INSPECT_QTY") != null) {
					    INSPECT_QTY = jsonobj.get("INSPECT_QTY").toString().replace("'", "''");
					}

					String INSPECT_END_QTY = "";
					if (jsonobj.get("INSPECT_END_QTY") != null) {
					    INSPECT_END_QTY = jsonobj.get("INSPECT_END_QTY").toString().replace("'", "''");
					}

					String GD_QTY = "";
					if (jsonobj.get("GD_QTY") != null) {
					    GD_QTY = jsonobj.get("GD_QTY").toString().replace("'", "''");
					}

					String NGD_QTY = "";
					if (jsonobj.get("NGD_QTY") != null) {
					    NGD_QTY = jsonobj.get("NGD_QTY").toString().replace("'", "''");
					}

					String ETC_QTY = "";
					if (jsonobj.get("ETC_QTY") != null) {
					    ETC_QTY = jsonobj.get("ETC_QTY").toString().replace("'", "''");
					}

					String SAMPLE_QTY = "";
					if (jsonobj.get("SAMPLE_QTY") != null) {
					    SAMPLE_QTY = jsonobj.get("SAMPLE_QTY").toString().replace("'", "''");
					}

					String SAMPLE_GD_NGD_FLAG = "";
					if (jsonobj.get("SAMPLE_GD_NGD_FLAG") != null) {
					    SAMPLE_GD_NGD_FLAG = jsonobj.get("SAMPLE_GD_NGD_FLAG").toString().replace("'", "''");
					}

					String INPUT_REQ_QTY = "";
					if (jsonobj.get("INPUT_REQ_QTY") != null) {
					    INPUT_REQ_QTY = jsonobj.get("INPUT_REQ_QTY").toString().replace("'", "''");
					}

					String FLAW_CATA_CODE = "";
					if (jsonobj.get("FLAW_CATA_CODE") != null) {
					    FLAW_CATA_CODE = jsonobj.get("FLAW_CATA_CODE").toString().replace("'", "''");
					}

					String BIGO = "";
					if (jsonobj.get("BIGO") != null) {
					    BIGO = jsonobj.get("BIGO").toString().replace("'", "''");
					}

					String INSPECT_DATE = "";
					if (jsonobj.get("INSPECT_DATE") != null) {
					    INSPECT_DATE = jsonobj.get("INSPECT_DATE").toString().replace("'", "''");
					}

					String INPUT_REQ_DATE = "";
					if (jsonobj.get("INPUT_REQ_DATE") != null) {
					    INPUT_REQ_DATE = jsonobj.get("INPUT_REQ_DATE").toString().replace("'", "''");
					}

					String INPUT_DATE = "";
					if (jsonobj.get("INPUT_DATE") != null) {
					    INPUT_DATE = jsonobj.get("INPUT_DATE").toString().replace("'", "''");
					}

					String INPUT_MAN_CODE = "";
					if (jsonobj.get("INPUT_MAN_CODE") != null) {
					    INPUT_MAN_CODE = jsonobj.get("INPUT_MAN_CODE").toString().replace("'", "''");
					}

					String INPUT_QTY = "";
					if (jsonobj.get("INPUT_QTY") != null) {
					    INPUT_QTY = jsonobj.get("INPUT_QTY").toString().replace("'", "''");
					}

					String WAREHOUSE_CODE = "";
					if (jsonobj.get("WAREHOUSE_CODE") != null) {
					    WAREHOUSE_CODE = jsonobj.get("WAREHOUSE_CODE").toString().replace("'", "''");
					}

					String ERROR_EXE_CODE = "";
					if (jsonobj.get("ERROR_EXE_CODE") != null) {
					    ERROR_EXE_CODE = jsonobj.get("ERROR_EXE_CODE").toString().replace("'", "''");
					}

					String REUSE_SPECIAL_CONDITION_FLAG = "";
					if (jsonobj.get("REUSE_SPECIAL_CONDITION_FLAG") != null) {
					    REUSE_SPECIAL_CONDITION_FLAG = jsonobj.get("REUSE_SPECIAL_CONDITION_FLAG").toString().replace("'", "''");
					}

					String REUSE_SPECIAL_CONDITION_CONTENT = "";
					if (jsonobj.get("REUSE_SPECIAL_CONDITION_CONTENT") != null) {
					    REUSE_SPECIAL_CONDITION_CONTENT = jsonobj.get("REUSE_SPECIAL_CONDITION_CONTENT").toString().replace("'", "''");
					}

					String PLANT_CODE = "";
					if (jsonobj.get("PLANT_CODE") != null) {
					    PLANT_CODE = jsonobj.get("PLANT_CODE").toString().replace("'", "''");
					}
					
					String sql = "EXEC SP_WQC202_03_IUD "
							+ "\r\n" + "@FACTORY_CODE='" + (String)jsonobj.get("FACTORY_CODE").toString().replace("'", "''")    + "',"
							+ "\r\n" + "@ORDER_NO='" + ORDER_NO 																+ "',"
							+ "\r\n" + "@ORDER_HISTNO='" + ORDER_HISTNO															+ "',"
							+ "\r\n" + "@ORDER_SEQNO='" + ORDER_SEQNO 															+ "',"
							+ "\r\n" + "@MODULE_REG_SEQ='" + MODULE_REG_SEQ 													+ "',"
							+ "\r\n" + "@PROD_RESULT_SEQ='" + PROD_RESULT_SEQ 													+ "',"
							+ "\r\n" + "@INSPECT_REG_SEQ='" + INSPECT_REG_SEQ 													+ "',"
							+ "\r\n" + "@MATERIAL_CODE='" + MATERIAL_CODE 														+ "',"
							+ "\r\n" + "@INSPECT_METHOD_FLAG='" + INSPECT_METHOD_FLAG 												+ "',"
							+ "\r\n" + "@INSPECT_QTY='" + INSPECT_QTY 															+ "',"
							+ "\r\n" + "@INSPECT_END_QTY='" + INSPECT_END_QTY 													+ "',"
							+ "\r\n" + "@GD_QTY='" + GD_QTY 																	+ "',"
							+ "\r\n" + "@NGD_QTY='" + NGD_QTY 																	+ "',"
							+ "\r\n" + "@ETC_QTY='" + ETC_QTY 																	+ "',"
							+ "\r\n" + "@SAMPLE_QTY='" + SAMPLE_QTY 															+ "',"
							+ "\r\n" + "@SAMPLE_GD_NGD_FLAG='" + SAMPLE_GD_NGD_FLAG 											+ "',"
//							+ "\r\n" + "@INPUT_REQ_QTY='" + INPUT_REQ_QTY 														+ "',"
							+ "\r\n" + "@FLAW_CATA_CODE='" + FLAW_CATA_CODE 													+ "',"
							+ "\r\n" + "@BIGO='" + BIGO 																		+ "',"
							+ "\r\n" + "@INSPECT_DATE='" + INSPECT_DATE 														+ "',"
							+ "\r\n" + "@INPUT_REQ_DATE='" + INPUT_REQ_DATE 													+ "',"
							+ "\r\n" + "@INPUT_DATE='" + INPUT_DATE 															+ "',"
							+ "\r\n" + "@INPUT_MAN_CODE='" + INPUT_MAN_CODE 													+ "',"
							+ "\r\n" + "@INPUT_QTY='" + INPUT_QTY 																+ "',"
							+ "\r\n" + "@WAREHOUSE_CODE='" + WAREHOUSE_CODE														+ "',"
							+ "\r\n" + "@ERROR_EXE_CODE='" + ERROR_EXE_CODE														+ "',"
							+ "\r\n" + "@REUSE_SPECIAL_CONDITION_FLAG='" + REUSE_SPECIAL_CONDITION_FLAG 						+ "',"
							+ "\r\n" + "@REUSE_SPECIAL_CONDITION_CONTENT='" + REUSE_SPECIAL_CONDITION_CONTENT 					+ "',"
							+ "\r\n" + "@PLANT_CODE='" + PLANT_CODE 															+ "',"
							+ "\r\n" + "@OPMAN_CODE='" + (String)jsonobj.get("OPMAN_CODE").toString().replace("'", "''") 		+ "',"
							+ "\r\n" + "@IUD='" + (String)jsonobj.get("IUD").toString() 										+ "'"
							;

					log.info(sql);

					stmt = conn.prepareStatement(sql);
					stmt.executeUpdate();
					
				}
			}
			
			conn.commit();

		} catch (Exception e) {
//			throw new ServletException(e);
            log.error("Error occurred: ", e);
			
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