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

@WebServlet("/com/PR/WPR300/jvWPR306_02_IUD")
public class jvWPR306_02_IUD extends HttpServlet {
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
						
					String FACTORY_CODE = "000001";
					if (jsonobj.get("FACTORY_CODE") != null) {
						FACTORY_CODE = (String)jsonobj.get("FACTORY_CODE").toString().replace("'", "''");
					}
					
					String ORDER_NO = "";
					if (jsonobj.get("ORDER_NO") != null) {
						ORDER_NO = (String)jsonobj.get("ORDER_NO").toString().replace("'", "''");
					}
					
					String PURCHASE_REQ_NO = "";
					if (jsonobj.get("PURCHASE_REQ_NO") != null) {
						PURCHASE_REQ_NO = (String)jsonobj.get("PURCHASE_REQ_NO").toString().replace("'", "''");
					}
					
					String ORDER_HISTNO = "";
					if (jsonobj.get("ORDER_HISTNO") != null) {
						ORDER_HISTNO = (String)jsonobj.get("ORDER_HISTNO").toString().replace("'", "''");
					}
					

					String SUB_ASSY_FLAG = "0";
					if (jsonobj.get("SUB_ASSY_FLAG") != null) {
						if((String)jsonobj.get("SUB_ASSY_FLAG").toString().replace("'", "''") == "true") {
							SUB_ASSY_FLAG = "1";
						}
						else {
							SUB_ASSY_FLAG = "0";
						}
							
					}
					
					String CA_OUT_FLAG = "0";
					if (jsonobj.get("OPMAN_CODE") != null) {
						if((String)jsonobj.get("CA_OUT_FLAG").toString().replace("'", "''") == "true") {
							CA_OUT_FLAG = "1";
						}
						else {
							CA_OUT_FLAG = "0";
						}
							
					}
					
					String OPMAN_CODE = "";
					if (jsonobj.get("OPMAN_CODE") != null) {
						OPMAN_CODE = (String)jsonobj.get("OPMAN_CODE").toString().replace("'", "''");
					}
					
					String STOCK_QTY = "0";
					if (jsonobj.get("STOCK_QTY") != null) {
						STOCK_QTY = (String)jsonobj.get("STOCK_QTY").toString().replace("'", "''");
					}
					
					String IUD = "";
					if (jsonobj.get("IUD") != null) {
						IUD = (String)jsonobj.get("IUD").toString().replace("'", "''");
					}
					
					String PURCHASE_SEQNO = "0";
					if (jsonobj.get("PURCHASE_SEQNO") != null) {
						PURCHASE_SEQNO = (String)jsonobj.get("PURCHASE_SEQNO").toString().replace("'", "''");
					}
					
					query = " EXEC SP_WPR306_02_IUD "
							+ "\r\n" + "  @FACTORY_CODE		=	'" + FACTORY_CODE															+	"'"
							+ "\r\n" + ", @ORDER_NO			=	'" + ORDER_NO																+	"'"
							+ "\r\n" + ", @ORDER_HISTNO		=	" + ORDER_HISTNO															+	""
							+ "\r\n" + ", @ORDER_SEQNO		=	" + jsonobj.get("ORDER_SEQNO")											+	""
							+ "\r\n" + ", @MAT_SEQ          =	" + jsonobj.get("MAT_SEQ")												+	""
							+ "\r\n" + ", @PARENT_SEQ	    =	 " + jsonobj.get("PARENT_SEQ")											+	""
							+ "\r\n" + ", @MAT_LEVEL	    =	 " + jsonobj.get("MAT_LEVEL")												+	""
							+ "\r\n" + ", @PCODE	        =	'" + (String)jsonobj.get("PCODE").toString().replace("'", "''")			+	"'"
							+ "\r\n" + ", @BOM_FLAG			=	'" + (String)jsonobj.get("BOM_FLAG").toString().replace("-", "")			+	"'"
							+ "\r\n" + ", @MATERIAL_CODE	=	'" + (String)jsonobj.get("CHILD_CODE").toString().replace("'", "''")	+	"'"
							+ "\r\n" + ", @BOM_QTY			=	"  + (String)jsonobj.get("BOM_QTY").toString().replace("'", "''")			+	""
							+ "\r\n" + ", @MAT_REQ_QTY		=	"  + (String)jsonobj.get("MAT_REQ_QTY").toString().replace("'", "''")		+	""
							+ "\r\n" + ", @STOCK_QTY	    =	"  + STOCK_QTY	+	""
							+ "\r\n" + ", @BIGO				=	'" + (String)jsonobj.get("BIGO").toString().replace("'", "''")			+	"'"
							+ "\r\n" + ", @VIEW_SEQ			=	"  + (String)jsonobj.get("VIEW_SEQ").toString().replace("'", "''")		+	""
							+ "\r\n" + ", @MAT_REQ_FLAG		=	'" + (String)jsonobj.get("MAT_REQ_FLAG").toString().replace("'", "''")	+	"'"
							+ "\r\n" + ", @PURCHASE_REQ_NO  =	'" + PURCHASE_REQ_NO														+	"'"
							+ "\r\n" + ", @PURCHASE_SEQNO	=	 " + PURCHASE_SEQNO														+	""
							+ "\r\n" + ", @SUB_ASSY_FLAG	=	'" + SUB_ASSY_FLAG														+	"'"
							+ "\r\n" + ", @CA_OUT_FLAG		=	'" + CA_OUT_FLAG															+	"'"
							+ "\r\n" + ", @OPMAN_CODE	    =	'" + OPMAN_CODE															+	"'"
							+ "\r\n" + ", @IUD				=	'" + IUD 																	+   "'" 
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
