package com.QC.WQC320;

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

@WebServlet("/com/QC/WQC320/jvWQC321_03_IUD")
public class jvWQC321_03_IUD extends HttpServlet {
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
					
					String ITEM_CODE = "";
					if (jsonobj.get("ITEM_CODE") != null) {
						ITEM_CODE = (String)jsonobj.get("ITEM_CODE").toString().replace("'", "''");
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
					
					String OUTPUT_REQ_QTY = "";
					if (jsonobj.get("OUTPUT_REQ_QTY") != null) {
						OUTPUT_REQ_QTY = (String)jsonobj.get("OUTPUT_REQ_QTY").toString().replace("'", "''");
					}
					
					String ORDER_NO = "";
					if (jsonobj.get("ORDER_NO") != null) {
						ORDER_NO = (String)jsonobj.get("ORDER_NO").toString().replace("'", "''");
					}
					
					String ORDER_HISTNO = "";
					if (jsonobj.get("ORDER_HISTNO") != null) {
						ORDER_HISTNO = (String)jsonobj.get("ORDER_HISTNO").toString().replace("'", "''");
					}
					
					String ORDER_SEQNO = "";
					if (jsonobj.get("ORDER_SEQNO") != null) {
						ORDER_SEQNO = (String)jsonobj.get("ORDER_SEQNO").toString().replace("'", "''");
					}
					
					String PACKING_NO = "";
					if (jsonobj.get("PACKING_NO") != null) {
						PACKING_NO = (String)jsonobj.get("PACKING_NO").toString().replace("'", "''");
					}
					
					String PACKING_SEQNO = "";
					if (jsonobj.get("PACKING_SEQNO") != null) {
						PACKING_SEQNO = (String)jsonobj.get("PACKING_SEQNO").toString().replace("'", "''");
					}
					
					String SHIP_ORDER_NO = "";
					if (jsonobj.get("SHIP_ORDER_NO") != null) {
						SHIP_ORDER_NO = (String)jsonobj.get("SHIP_ORDER_NO").toString().replace("'", "''");
					}
					
					String SHIP_ORDER_SEQNO = "";
					if (jsonobj.get("SHIP_ORDER_SEQNO") != null) {
						SHIP_ORDER_SEQNO = (String)jsonobj.get("SHIP_ORDER_SEQNO").toString().replace("'", "''");
					}
					
					String SAMPLE_QTY = "";
					if (jsonobj.get("SAMPLE_QTY") != null) {
						SAMPLE_QTY = (String)jsonobj.get("SAMPLE_QTY").toString().replace("'", "''").replaceAll(",", "");
					}
					
					String SAMPLE_GD_NGD_FLAG = "";
					if (jsonobj.get("SAMPLE_GD_NGD_FLAG") != null) {
						SAMPLE_GD_NGD_FLAG = (String)jsonobj.get("SAMPLE_GD_NGD_FLAG").toString().replace("'", "''");
					}
					
					String ERROR_EXE_CODE = "";
					if (jsonobj.get("ERROR_EXE_CODE") != null) {
						ERROR_EXE_CODE = (String)jsonobj.get("ERROR_EXE_CODE").toString().replace("'", "''");
					}
					
					query = "EXEC SP_WQC321_03_IUD "
							+ "'"  +  	(String)jsonobj.get("FACTORY_CODE").toString().replace("'", "''")	+	"'"
							+ ",'" + 	INSPECT_NO 								+ "'"
							+ ",'" + 	INSPECT_SEQNO 							+ "'"
							+ ",'" + 	INSPECT_DATE 							+ "'"
							+ ",'" + 	ITEM_CODE 								+ "'"
							+ ",'" + 	CUSTOMER_CODE 							+ "'"
							+ ",'" + 	INSPECT_METHOD_FLAG 					+ "'"
							+ ",'" + 	INSPECT_QTY 							+ "'"
							+ ",'" + 	GD_QTY 									+ "'"
							+ ",'" + 	NGD_QTY 								+ "'"
							+ ",'" + 	SAMPLE_QTY 								+ "'"
							+ ",'" + 	SAMPLE_GD_NGD_FLAG 						+ "'"
							+ ",'" + 	OUTPUT_REQ_QTY 							+ "'"
							+ ",'" + 	ORDER_NO 								+ "'"
							+ ",'" + 	ORDER_HISTNO 							+ "'"
							+ ",'" + 	ORDER_SEQNO 							+ "'"
							+ ",'" + 	PACKING_NO 								+ "'"
							+ ",'" + 	PACKING_SEQNO 							+ "'"
							+ ",'" + 	ERROR_EXE_CODE 							+ "'"
							+ ",'" + 	SHIP_ORDER_NO 							+ "'"
							+ ",'" + 	SHIP_ORDER_SEQNO 						+ "'"
							+ ",'" + 	(String)jsonobj.get("OPMAN_CODE").toString().replace("'", "''") 	+ "'"
			  				+ ",'" + 	(String)jsonobj.get("IUD")				+	"'";
					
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