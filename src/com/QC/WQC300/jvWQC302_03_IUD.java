package com.QC.WQC300;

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

@WebServlet("/com/QC/WQC300/jvWQC302_03_IUD")
public class jvWQC302_03_IUD extends HttpServlet {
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
					
					String INSPECT_NO = "";
					if (jsonobj.get("INSPECT_NO") != null) {
						INSPECT_NO = (String)jsonobj.get("INSPECT_NO").toString().replace("'", "''");
					}
					
					String INSPECT_SEQNO = "";
					if (jsonobj.get("INSPECT_SEQNO") != null) {
						INSPECT_SEQNO = (String)jsonobj.get("INSPECT_SEQNO").toString().replace("'", "''");
					}
					
					String INSPECT_DATE = "";
					if (jsonobj.get("INSPECT_DATE") != null) {
						INSPECT_DATE = (String)jsonobj.get("INSPECT_DATE").toString().replace("'", "''").replace("-", "");
					}
					
					String MATERIAL_CODE = "";
					if (jsonobj.get("MATERIAL_CODE") != null) {
						MATERIAL_CODE = (String)jsonobj.get("MATERIAL_CODE").toString().replace("'", "''");
					}
					
					String CUSTOMER_CODE = "";
					if (jsonobj.get("CUSTOMER_CODE") != null) {
						CUSTOMER_CODE = (String)jsonobj.get("CUSTOMER_CODE").toString().replace("'", "''");
					}
					
					String INSPECT_METHOD_FLAG = "";
					if (jsonobj.get("METHOD") != null) {
						INSPECT_METHOD_FLAG = (String)jsonobj.get("METHOD").toString().replace("'", "''");
					}
					
					String INSPECT_QTY = "";
					if (jsonobj.get("INSPECT_QTY") != null) {
						INSPECT_QTY = (String)jsonobj.get("INSPECT_QTY").toString().replace("'", "''").replaceAll(",", "");
					}
					
					String GD_QTY = "";
					if (jsonobj.get("GD_QTY") != null) {
						GD_QTY = (String)jsonobj.get("GD_QTY").toString().replace("'", "''").replaceAll(",", "");
					}
					
					String NGD_QTY = "";
					if (jsonobj.get("NGD_QTY") != null) {
						NGD_QTY = (String)jsonobj.get("NGD_QTY").toString().replace("'", "''").replaceAll(",", "");
					}
					
//					String BIGO = "";
//					if (jsonobj.get("BIGO") != null) {
//						BIGO = (String)jsonobj.get("BIGO").toString().replace("'", "''");
//					}
					
					String T_ORDER_NO = "";
					if (jsonobj.get("T_ORDER_NO") != null) {
						T_ORDER_NO = (String)jsonobj.get("T_ORDER_NO").toString().replace("'", "''");
					}
					
					String T_ORDER_HISTNO = "";
					if (jsonobj.get("T_ORDER_HISTNO") != null) {
						T_ORDER_HISTNO = (String)jsonobj.get("T_ORDER_HISTNO").toString().replace("'", "''");
					}
					
					String T_ORDER_SEQNO = "";
					if (jsonobj.get("T_ORDER_SEQNO") != null) {
						T_ORDER_SEQNO = (String)jsonobj.get("T_ORDER_SEQNO").toString().replace("'", "''");
					}
					
					String T_ITEM_CODE = "";
					if (jsonobj.get("T_ITEM_CODE") != null) {
						T_ITEM_CODE = (String)jsonobj.get("T_ITEM_CODE").toString().replace("'", "''");
					}
					
					String WAREHOUSE_CODE = "";
					if (jsonobj.get("WAREHOUSE_CODE") != null) {
						WAREHOUSE_CODE = (String)jsonobj.get("WAREHOUSE_CODE").toString().replace("'", "''");
					}
					
					String USE_CODE = "";
					if (jsonobj.get("USE_CODE") != null) {
						USE_CODE = (String)jsonobj.get("USE_CODE").toString().replace("'", "''");
					}
					
					String PLANT_CODE = "";
					if (jsonobj.get("PLANT_CODE") != null) {
						PLANT_CODE = (String)jsonobj.get("PLANT_CODE").toString().replace("'", "''");
					}
					
					String FAKE_INPUT_NO = "";
					if (jsonobj.get("FAKE_INPUT_NO") != null) {
						FAKE_INPUT_NO = (String)jsonobj.get("FAKE_INPUT_NO").toString().replace("'", "''");
					}
					
					String FAKE_INPUT_SEQNO = "";
					if (jsonobj.get("FAKE_INPUT_SEQNO") != null) {
						FAKE_INPUT_SEQNO = (String)jsonobj.get("FAKE_INPUT_SEQNO").toString().replace("'", "''");
					}
					
					String ERROR_EXE_CODE = "";
					if (jsonobj.get("ERROR_EXE_CODE") != null) {
						ERROR_EXE_CODE = (String)jsonobj.get("ERROR_EXE_CODE").toString().replace("'", "''");
					}
					
					String REUSE_SPECIAL_CONDITION_FLAG = "";
					if (jsonobj.get("REUSE_SPECIAL_CONDITION_FLAG") != null) {
						REUSE_SPECIAL_CONDITION_FLAG = (String)jsonobj.get("REUSE_SPECIAL_CONDITION_FLAG").toString().replace("'", "''");
					}
					
					String REUSE_SPECIAL_CONDITION_CONTENT = "";
					if (jsonobj.get("REUSE_SPECIAL_CONDITION_CONTENT") != null) {
						REUSE_SPECIAL_CONDITION_CONTENT = (String)jsonobj.get("REUSE_SPECIAL_CONDITION_CONTENT").toString().replace("'", "''");
					}
					
					String INSPECT_UNIT_QTY = "";
					if (jsonobj.get("INSPECT_UNIT_QTY") != null) {
						INSPECT_UNIT_QTY = (String)jsonobj.get("INSPECT_UNIT_QTY").toString().replace("'", "''").replaceAll(",", "");
					}
					
					String INSPECT_END_QTY = "";
					if (jsonobj.get("INSPECT_END_QTY") != null) {
						INSPECT_END_QTY = (String)jsonobj.get("INSPECT_END_QTY").toString().replace("'", "''").replaceAll(",", "");
					}
					
					String SAMPLE_QTY = "";
					if (jsonobj.get("SAMPLE_QTY") != null) {
						SAMPLE_QTY = (String)jsonobj.get("SAMPLE_QTY").toString().replace("'", "''").replaceAll(",", "");
					}
					
					String SAMPLE_GD_NGD_FLAG = "";
					if (jsonobj.get("SAMPLE_GD_NGD_FLAG") != null) {
						SAMPLE_GD_NGD_FLAG = (String)jsonobj.get("SAMPLE_GD_NGD_FLAG").toString().replace("'", "''");
					}
					
					String SAMPLE_INSPECT_METHOD = "";
					if (jsonobj.get("SAMPLE_INSPECT_METHOD") != null) {
						SAMPLE_INSPECT_METHOD = (String)jsonobj.get("SAMPLE_INSPECT_METHOD").toString().replace("'", "''");
					}
					
					String SYSTEM_LOT_NO = "";
					if (jsonobj.get("SYSTEM_LOT_NO") != null) {
						SYSTEM_LOT_NO = (String)jsonobj.get("SYSTEM_LOT_NO").toString().replace("'", "''");
					}
					
					query = "EXEC SP_WQC302_03_IUD "
					        + "\r\n" + "@FACTORY_CODE='" + (String)jsonobj.get("FACTORY_CODE").toString().replace("'", "''") + "',"
					        + "\r\n" + "@INSPECT_NO='" + INSPECT_NO + "',"
					        + "\r\n" + "@INSPECT_SEQNO='" + INSPECT_SEQNO + "',"
					        + "\r\n" + "@INSPECT_DATE='" + INSPECT_DATE + "',"
					        + "\r\n" + "@MATERIAL_CODE='" + MATERIAL_CODE + "',"
					        + "\r\n" + "@CUSTOMER_CODE='" + CUSTOMER_CODE + "',"
					        + "\r\n" + "@INSPECT_METHOD_FLAG='" + INSPECT_METHOD_FLAG + "',"
					        + "\r\n" + "@INSPECT_QTY='" + INSPECT_QTY + "',"
					        + "\r\n" + "@GD_QTY='" + GD_QTY + "',"
					        + "\r\n" + "@NGD_QTY='" + NGD_QTY + "',"
					        + "\r\n" + "@T_ORDER_NO='" + T_ORDER_NO + "',"
					        + "\r\n" + "@T_ORDER_HISTNO='" + T_ORDER_HISTNO + "',"
					        + "\r\n" + "@T_ORDER_SEQNO='" + T_ORDER_SEQNO + "',"
					        + "\r\n" + "@T_ITEM_CODE='" + T_ITEM_CODE + "',"
					        + "\r\n" + "@WAREHOUSE_CODE='" + WAREHOUSE_CODE + "',"
					        + "\r\n" + "@USE_CODE='" + USE_CODE + "',"
					        + "\r\n" + "@PLANT_CODE='" + PLANT_CODE + "',"
					        + "\r\n" + "@FAKE_INPUT_NO='" + FAKE_INPUT_NO + "',"
					        + "\r\n" + "@FAKE_INPUT_SEQNO='" + FAKE_INPUT_SEQNO + "',"
					        + "\r\n" + "@ERROR_EXE_CODE='" + ERROR_EXE_CODE + "',"
					        + "\r\n" + "@REUSE_SPECIAL_CONDITION_FLAG='" + REUSE_SPECIAL_CONDITION_FLAG + "',"
					        + "\r\n" + "@REUSE_SPECIAL_CONDITION_CONTENT='" + REUSE_SPECIAL_CONDITION_CONTENT + "',"
					        + "\r\n" + "@INSPECT_UNIT_QTY='" + INSPECT_UNIT_QTY + "',"
					        + "\r\n" + "@INSPECT_END_QTY='" + INSPECT_END_QTY + "',"
					        + "\r\n" + "@SAMPLE_QTY='" + SAMPLE_QTY + "',"
					        + "\r\n" + "@SAMPLE_GD_NGD_FLAG='" + SAMPLE_GD_NGD_FLAG + "',"
					        + "\r\n" + "@SAMPLE_INSPECT_METHOD='" + SAMPLE_INSPECT_METHOD + "',"
					        + "\r\n" + "@SYSTEM_LOT_NO='" + SYSTEM_LOT_NO + "',"
					        + "\r\n" + "@OPMAN_CODE='" + (String)jsonobj.get("OPMAN_CODE").toString().replace("'", "''") + "',"
					        + "\r\n" + "@IUD='" + (String)jsonobj.get("IUD").toString() + "'"
					        ;
					
					System.out.println(query);
					
					stmt = conn.prepareStatement(query);
					stmt.executeUpdate();
				}
			}
			
			conn.commit();

		} catch (Exception e) {
			throw new ServletException(e);
//			try {
//				if(conn != null){
//					conn.rollback();
//				}
//			} 
//			catch (Exception exConn) {
//			}
//			
//			
//			strSuccess = "false";
//			strMsg =  e.toString() ;
//			if(strMsg.contains(":") == true){
//				String string[] = strMsg.split(":");
//				strMsg = string[1];
//			}
//
		} finally {
			try {if(rs != null){rs.close();}} catch (Exception exRs) {}
			try {if(stmt != null){stmt.close();}} catch (Exception exStmt) {}
			try {if(conn != null){conn.close();}} catch (Exception exConn) {}			
		}
		
		response.setContentType("text/html; charset=EUC-KR");
		strMsg = strMsg.replace("'", " ");
//		strReturn = "{'success':" + strSuccess + ",'data':'','message':'" + strMsg + "'}";
		strReturn = "{\"success\":" + strSuccess + ",\"data\":\"\",\"message\":\"" + strMsg + "\"}";

		PrintWriter out = response.getWriter();
		out.print(strReturn);
		out.flush();
		out.close();
	}
}