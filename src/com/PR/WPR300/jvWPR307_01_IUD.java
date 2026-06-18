package com.PR.WPR300;

import java.io.IOException;
import java.io.PrintWriter;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.text.SimpleDateFormat;
import java.util.Date;
import java.util.Iterator;
import java.util.Locale;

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

@WebServlet("/com/PR/WPR300/jvWPR307_01_IUD")
public class jvWPR307_01_IUD extends HttpServlet {
	private static final long serialVersionUID = 1L;

	@Override
	public void service(ServletRequest request, ServletResponse response) throws ServletException, IOException {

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
			conn = DriverManager.getConnection(sc.getInitParameter("url"), // JDBC
																			// URL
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

					
					query = "EXEC SP_WPR307_01_IUD "
							+ "\r\n" + " @FACTORY_CODE			=	'" + (String)jsonobj.get("FACTORY_CODE").toString().replace("'", "''")	+	"'"
							+ "\r\n" + ",@OUTPUT_REQ_NO			=	'" + (String)jsonobj.get("OUTPUT_REQ_NO").toString().replace("'", "''") 	+ 	"'"
							+ "\r\n" + ",@REG_DATE				=	'" + (String)jsonobj.get("REG_DATE").toString().replace("-", "")	+	"'"
							+ "\r\n" + ",@OUT_DATE				=	'" + (String)jsonobj.get("OUT_DATE").toString().replace("-", "")	+	"'"
							+ "\r\n" + ",@ORDER_CHARGE			=	'" + (String)jsonobj.get("ORDER_CHARGE").toString().replace("'", "''")	+	"'"
							+ "\r\n" + ",@ORDER_DEPT			=	'" + (String)jsonobj.get("ORDER_DEPT").toString().replace("'", "''")	+	"'"
							+ "\r\n" + ",@CONFIRM_FLAG			=	'" + (String)jsonobj.get("CONFIRM_FLAG").toString().replace("'", "''")	+	"'"
							+ "\r\n" + ",@OUTPUT_LINE			=	'" + (String)jsonobj.get("OUTPUT_LINE").toString().replace("'", "''")	+	"'"
							+ "\r\n" + ",@ETC					=	'" + (String)jsonobj.get("ETC").toString().replace("'", "''")	+	"'"
							+ "\r\n" + ",@CUSTOMER_CODE			=	'" + (String)jsonobj.get("CUSTOMER_CODE").toString().replace("'", "''")	+	"'"
							+ "\r\n" + ",@OPMAN_CODE			=	'" + (String)jsonobj.get("OPMAN_CODE").toString().replace("'", "''")	+	"'"
							+ "\r\n" + ",@PLANT_CODE			=	'" + (String)jsonobj.get("PLANT_CODE").toString().replace("'", "''")	+	"'"
							+ "\r\n" + ",@MAT_SEQ				=	'" + (String)jsonobj.get("MAT_SEQ").toString().replace("'", "''")	+	"'"
							+ "\r\n" + ",@MAT_CODE				=	'" + (String)jsonobj.get("MAT_CODE").toString().replace("'", "''")	+	"'"
							+ "\r\n" + ",@ORDER_QTY				=	'" + (String)jsonobj.get("ORDER_QTY").toString().replace("'", "''")	+	"'"
							+ "\r\n" + ",@OUTPUT_FLAG			=	'" + (String)jsonobj.get("OUTPUT_FLAG").toString().replace("'", "''")	+	"'"
							+ "\r\n" + ",@OUT_GBN				=	'" + (String)jsonobj.get("OUT_GBN").toString().replace("'", "''")	+	"'"
							+ "\r\n" + ",@USE_CODE				=	'" + (String)jsonobj.get("USE_CODE").toString().replace("'", "''")	+	"'"
							+ "\r\n" + ",@WAREHOUSE_CODE		=	'" + (String)jsonobj.get("WAREHOUSE_CODE").toString().replace("'", "''")	+	"'"
							+ "\r\n" + ",@T_ORDER_NO			=	'" + (String)jsonobj.get("T_ORDER_NO").toString().replace("'", "''")	+	"'"
							+ "\r\n" + ",@T_ORDER_HISTNO		=	'" + (String)jsonobj.get("T_ORDER_HISTNO").toString().replace("'", "''")	+	"'"
							+ "\r\n" + ",@T_ORDER_SEQNO			=	'" + (String)jsonobj.get("T_ORDER_SEQNO").toString().replace("'", "''")	+	"'"
							+ "\r\n" + ",@T_ITEM_CODE			=	'" + (String)jsonobj.get("T_ITEM_CODE").toString().replace("'", "''")	+	"'"
							+ "\r\n" + ",@DRAWING_NO			=	'" + (String)jsonobj.get("DRAWING_NO").toString().replace("'", "''")	+	"'"
							+ "\r\n" + ",@REFE					=	'" + (String)jsonobj.get("REFE").toString().replace("'", "''")	+	"'"
							+ "\r\n" + ",@BOM_VIEW_SEQ			=	'" + (String)jsonobj.get("BOM_VIEW_SEQ").toString().replace("'", "''")	+	"'"
							+ "\r\n" + ",@MAT_LEVEL				=	'" + (String)jsonobj.get("MAT_LEVEL").toString().replace("'", "''")	+	"'"
							+ "\r\n" + ",@PCODE					=	'" + (String)jsonobj.get("PCODE").toString().replace("'", "''")	+	"'"
							+ "\r\n" + ",@BOM_UNIT_QTY			=	'" + (String)jsonobj.get("BOM_UNIT_QTY").toString().replace("'", "''")	+	"'"
							+ "\r\n" + ",@BOM_TOTAL_QTY			=	'" + (String)jsonobj.get("BOM_TOTAL_QTY").toString().replace("'", "''")	+	"'"
							+ "\r\n" + ",@BOM_MAT_SEQ			=	'" + (String)jsonobj.get("BOM_MAT_SEQ").toString().replace("'", "''")	+	"'"
							+ "\r\n" + ",@REQ_GBN_CODE			=	'" + (String)jsonobj.get("REQ_GBN_CODE").toString().replace("'", "''")	+	"'"
							+ "\r\n" + ",@SUB_MATERIAL_CODE1	=	'" + (String)jsonobj.get("SUB_MATERIAL_CODE1").toString().replace("'", "''")	+	"'"
							+ "\r\n" + ",@SUB_MATERIAL_CODE2	=	'" + (String)jsonobj.get("SUB_MATERIAL_CODE2").toString().replace("'", "''")	+	"'"
							+ "\r\n" + ",@IUD					=	'" + (String)jsonobj.get("IUD").toString().replace("'", "''")	+	"'"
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
			
			
//			strSuccess = "false";
//			strMsg =  e.toString() ;
//			if(strMsg.contains(":") == true){
//				String string[] = strMsg.split(":");
//				strMsg = string[1];
//			}

		} finally {
			try {if(rs != null){rs.close();}} catch (Exception exRs) {}
			try {if(stmt != null){stmt.close();}} catch (Exception exStmt) {}
			try {if(conn != null){conn.close();}} catch (Exception exConn) {}
		}
		
		response.setContentType("text/html; charset=EUC-KR");
		strMsg = strMsg.replace("'", " ");
		strReturn = "{'success':" + strSuccess + ",'data':'','message':'" + strMsg + "'}";
		
		PrintWriter out = response.getWriter();
		out.print(strReturn);
		out.flush();
		out.close();
	}
}
