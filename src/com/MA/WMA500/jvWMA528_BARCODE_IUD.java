package com.MA.WMA500;

import java.io.IOException;

import java.io.PrintWriter;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.ResultSetMetaData;
import java.sql.Statement;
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

import com.GroupWare.Cmn.jvStoreFunction_TEA131_IUD;
import com.etc.ResponseCode;

import lombok.extern.log4j.Log4j2;

@Log4j2
@WebServlet("/com/MA/WMA500/jvWMA528_BARCODE_IUD")
public class jvWMA528_BARCODE_IUD extends HttpServlet {

	private static final long serialVersionUID = 1L;

	@Override
	public void service(ServletRequest request, ServletResponse response)throws ServletException, IOException {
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
			conn = DriverManager.getConnection(
					sc.getInitParameter("url"), //JDBC URL
					sc.getInitParameter("username"),	// DBMS 사용자 아이디
					sc.getInitParameter("password"));	// DBMS 사용자 암호	
			
			request.setCharacterEncoding("UTF-8"); // UTF-8 로 인코딩해서 가져온다.

			conn.setAutoCommit(false); 

			//기존자료 삭제
			if (request.getParameter("data") != null) {
				
				String data = (String) request.getParameter("data");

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
				String EmpNo = "";
				while (iterator.hasNext()) {
					JSONObject jsonobj = (JSONObject) iterator.next();
					EmpNo =  (String)jsonobj.get("EMPLOYEE_NO").toString().trim().replace("'", "''");
				}
				String sql = "DELETE FROM  MA_BARCODE"
						+ "\r\n"  + "WHERE EMPLOYEE_NO = '" +  EmpNo + "'"
				; 

				log.info(sql);

				stmt = conn.prepareStatement(sql);
				stmt.executeUpdate();
			}			
			
			//출력데이타 등록
			if (request.getParameter("data") != null) {
				System.out.println("****출력데이타 등록****");
				String data = (String) request.getParameter("data");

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
				System.out.println("****출력데이타 등록2****");
				while (iterator.hasNext()) {
					System.out.println("****출력데이타 등록3****");
					JSONObject jsonobj = (JSONObject) iterator.next();
					System.out.println(jsonobj.get("LOT_SEQ"));
					System.out.println(jsonobj.get("IN_BOX_QTY"));
					System.out.println(jsonobj.get("LOT_QTY"));
					System.out.println(jsonobj.get("OUT_BOX_QTY"));
					
					System.out.println("****343434****");
					
					System.out.println((String)jsonobj.get("EMPLOYEE_NO").toString().trim().replace("'", "''"));
					System.out.println((String)jsonobj.get("LOT_INFO").toString().trim().replace("'", "''"));
					System.out.println((String)jsonobj.get("MATERIAL_NAME").toString().trim().replace("'", "''"));
					System.out.println((String)jsonobj.get("MATERIAL_SPEC").toString().trim().replace("'", "''"));
					System.out.println((String)jsonobj.get("CUSTOMER_NAME").toString().trim().replace("'", "''"));
					System.out.println((String)jsonobj.get("MANUFACTORY_NAME").toString().trim().replace("'", "''"));
					System.out.println((String)jsonobj.get("BIGO").toString().trim().replace("'", "''"));
					System.out.println("****3333****");
					System.out.println((String)jsonobj.get("SERIAL_NO").toString().trim().replace("'", "''"));
					System.out.println("****1111****");
					System.out.println((String)jsonobj.get("MATERIAL_CODE").toString().trim().replace("'", "''"));
					System.out.println("****2222****");
					
					String SEQ = "1";
					if (jsonobj.get("SEQ") != null) {
						SEQ = (String)jsonobj.get("SEQ").toString().trim().replace("'", "''");
					}
					System.out.println("****6666****");
					String LOT_INFO = "0";
					if (jsonobj.get("LOT_INFO") != null) {
						LOT_INFO = (String) jsonobj.get("LOT_INFO").toString().trim().replace("'", "''");
					}
					System.out.println("****5555****");
					System.out.println((String)jsonobj.get("IN_BOX_QTY").toString().trim().replace("'", "''"));
					System.out.println("****343434****");
//					System.out.println(Integer.parseInt((String)jsonobj.get("LOT_QTY").toString().trim().replace("'", "''")));
//					System.out.println("****1212****");
					
//					double In_Box_Qty = 0;
//					if( Integer.parseInt( (String)jsonobj.get("IN_BOX_QTY").toString().trim().replace("'", "''"))  == 0) {
//						In_Box_Qty = Integer.parseInt((String)jsonobj.get("LOT_QTY").toString().trim().replace("'", "''")) ;
//
//					}
					double In_Box_Qty = 0;
					double inBoxQty = Double.parseDouble(jsonobj.get("IN_BOX_QTY").toString().trim().replace("'", ""));
					double lotQty = Double.parseDouble(jsonobj.get("LOT_QTY").toString().trim().replace("'", ""));
					In_Box_Qty = inBoxQty;
					
//					// 비교 시에는 실수로
//					if (inBoxQty == 0) {
//						In_Box_Qty = lotQty;
//					} else {
//						In_Box_Qty = inBoxQty;
//					}
					System.out.println("****4444****");
					String sql = "INSERT INTO MA_BARCODE ("
							+ "\r\n"  + "EMPLOYEE_NO"
							+ "\r\n"  + ",SEQ"
							+ "\r\n"  + ",LOT_NO"
							+ "\r\n"  + ",LOT_SEQ"
							+ "\r\n"  + ",LOT_QTY"
							+ "\r\n"  + ",IN_BOX_QTY"
							+ "\r\n"  + ",OUT_BOX_QTY"
							+ "\r\n"  + ",MATERIAL_NAME"
							+ "\r\n"  + ",MATERIAL_SPEC"
						    + "\r\n"  + ",CUSTOMER_NAME"
						    + "\r\n"  + ",MANUFACTORY_NAME"
						    + "\r\n"  + ", BIGO"
						    + "\r\n"  + ", SERIAL_NO"
						    + "\r\n"  + ", MATERIAL_CODE"							    
						    + "\r\n"  + ") VALUES ("
						    + "\r\n"  + " '" + (String)jsonobj.get("EMPLOYEE_NO").toString().trim().replace("'", "''") + "'"
						    + "\r\n"  + ", " + jsonobj.get("SEQ")	 + ""
						    + "\r\n"  + ", '" + (String)jsonobj.get("LOT_SEQ").toString().trim().replace("'", "''") + "'"
						    + "\r\n"  + ", '" + LOT_INFO				    + "'"
						    + "\r\n"  + ", " + jsonobj.get("LOT_QTY")	    + ""
						    + "\r\n"  + ", " + In_Box_Qty	+ ""
						    + "\r\n"  + ", " + jsonobj.get("OUT_BOX_QTY") + ""
						    + "\r\n"  + ", '" + (String)jsonobj.get("MATERIAL_NAME").toString().trim().replace("'", "''") + "'"
						    + "\r\n"  + ", '" + (String)jsonobj.get("MATERIAL_SPEC").toString().trim().replace("'", "''") + "'"
						    + "\r\n"  + ", '" + (String)jsonobj.get("CUSTOMER_NAME").toString().trim().replace("'", "''") + "'"
						    + "\r\n"  + ", '" + (String)jsonobj.get("MANUFACTORY_NAME").toString().trim().replace("'", "''") + "'"
						    + "\r\n"  + ", '" + (String)jsonobj.get("BIGO").toString().trim().replace("'", "''") + "'"
						    + "\r\n"  + ", '" + (String)jsonobj.get("SERIAL_NO").toString().trim().replace("'", "''") + "'"
						    + "\r\n"  + ", '" + (String)jsonobj.get("MATERIAL_CODE").toString().trim().replace("'", "''") + "'"		
							+ "\r\n"  + ")"
					;
					System.out.println(sql);
					log.info(sql);

					stmt = conn.prepareStatement(sql);
					stmt.executeUpdate();
				}
			}
			conn.commit(); 
		} catch (Exception e) {
			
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
