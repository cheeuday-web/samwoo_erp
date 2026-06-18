/***************************************************************************
 * 프로그램명 : 생산관리 > 기초정보 > 자재임율일괄변경
 * 파  일  명 : jvWPR112_01_IUD.java
 * 작  성  자 : 박우재
 * 작  성  일 : 2023.09.15
 * 테  이  블 : 	
 * 참조 테이블: 
 * 
 * 설      명 : 자재임율일괄변경을 저장하는 SP 실행
 ***************************************************************************/
package com.PR.WPR110;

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

@WebServlet("/com/PR/WPR110/jvWPR111_01_IUD")
public class jvWPR111_01_IUD extends HttpServlet {
	private static final long serialVersionUID = 1L;

	@Override
	public void service(ServletRequest request, ServletResponse response) throws ServletException, IOException {

		Connection conn = null;
		PreparedStatement stmt = null;
		ResultSet rs = null;

		String query = "";
		String data;

		JSONArray itemList = new JSONArray();

		try {
			ServletContext sc = this.getServletContext();

			Class.forName(sc.getInitParameter("driver")).newInstance();
			conn = DriverManager.getConnection(sc.getInitParameter("url"), // JDBC
																			// URL
					sc.getInitParameter("username"), // DBMS 사용자 아이디
					sc.getInitParameter("password")); // DBMS 사용자 암호

			request.setCharacterEncoding("UTF-8"); // UTF-8 로 인코딩해서 가져온다.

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
					
					String FACTORY_CODE = "";
					if (jsonobj.get("FACTORY_CODE") != null) {
						FACTORY_CODE = (String)jsonobj.get("FACTORY_CODE").toString().replace("'", "''");
					}
					
					String ITEM_CODE = "";
					if (jsonobj.get("ITEM_CODE") != null) {
						ITEM_CODE = (String)jsonobj.get("ITEM_CODE").toString().replace("'", "''");
					}
					
					String REG_SEQ = "0";
					if (jsonobj.get("REG_SEQ") != null) {
						REG_SEQ = (String)jsonobj.get("REG_SEQ").toString().replace("'", "''");
					}
					
					String MODULE_CODE = "";
					if (jsonobj.get("MODULE_CODE") != null) {
						MODULE_CODE = (String)jsonobj.get("MODULE_CODE").toString().replace("'", "''");
					}
					
					String WORK_SEQ = "1";
					if (jsonobj.get("WORK_SEQ") != null) {
						WORK_SEQ = (String)jsonobj.get("WORK_SEQ").toString().replace("'", "''");
					}
					
					String PROD_CODE = "";
					if (jsonobj.get("PROD_CODE") != null) {
						PROD_CODE = (String)jsonobj.get("PROD_CODE").toString().replace("'", "''");
					}
					
					String REQ_QTY = "0";
					if (jsonobj.get("REQ_QTY") != null) {
						REQ_QTY = (String)jsonobj.get("REQ_QTY").toString().replace("'", "''");
					}
					
					String WORK_PLACE_CODE = "";
					if (jsonobj.get("WORKCENTER_CODE") != null) {
						WORK_PLACE_CODE = (String)jsonobj.get("WORKCENTER_CODE").toString().replace("'", "''");
					}
					
					String LAST_WORK_FLAG = "0";
					if (jsonobj.get("LAST_WORK_FLAG") != null) {
						LAST_WORK_FLAG = (String)jsonobj.get("LAST_WORK_FLAG").toString().replace("'", "''");
					}
					
					
					String OUT_SOURCING_FLAG = "0";
					if (jsonobj.get("OUT_SOURCING_FLAG") != null) {
						OUT_SOURCING_FLAG = (String)jsonobj.get("OUT_SOURCING_FLAG").toString().replace("'", "''");
					}
					
					String OPMAN_CODE = "";
					if (jsonobj.get("OPMAN_CODE") != null) {
						OPMAN_CODE = (String)jsonobj.get("OPMAN_CODE").toString().replace("'", "''");
					}
					
					String MAN_HOUR = "0";
					if (jsonobj.get("MAN_HOUR") != null) {
						MAN_HOUR = (String)jsonobj.get("MAN_HOUR").toString().replace("'", "''");
					}
					
					String MAN_HOUR_UNIT = "0";
					if (jsonobj.get("MAN_HOUR_UNIT") != null) {
						MAN_HOUR_UNIT = (String)jsonobj.get("MAN_HOUR_UNIT").toString().replace("'", "''");
					}
					
					String MAN_RATE = "0";
					if (jsonobj.get("MAN_RATE") != null) {
						MAN_RATE = (String)jsonobj.get("MAN_RATE").toString().replace("'", "''");
					}
					
					String LABOR_COST = "0";
					if (jsonobj.get("LABOR_COST") != null) {
						LABOR_COST = (String)jsonobj.get("LABOR_COST").toString().replace("'", "''");
					}
					
					String PLANT_CODE = "";
					if (jsonobj.get("PLANT_CODE") != null) {
						PLANT_CODE = (String)jsonobj.get("PLANT_CODE").toString().replace("'", "''");
					}
					
					String OUT_MAN_RATE = "0";
					if (jsonobj.get("OUT_MAN_RATE") != null) {
						OUT_MAN_RATE = (String)jsonobj.get("OUT_MAN_RATE").toString().replace("'", "''");
					}
					
					String IUD = "IU";
					if (jsonobj.get("IUD") != null) {
						IUD = (String)jsonobj.get("IUD").toString().replace("'", "''");
					}
					query = "EXEC SP_WPR111_01_IUD " 
							+ "\r\n" + "  @FACTORY_CODE				=	'" +  FACTORY_CODE	+	"'"
							+ "\r\n" + ", @ITEM_CODE					=	'" +  ITEM_CODE	+	"'"
							+ "\r\n" + ", @REG_SEQ					=	'" +  REG_SEQ	+	"'"	
							+ "\r\n" + ", @MODULE_CODE				=	'" +  MODULE_CODE	+	"'"
							+ "\r\n" + ", @WORK_SEQ					=	'" +  WORK_SEQ	+	"'"	
							+ "\r\n" + ", @PROD_CODE					=	'" +  PROD_CODE	+	"'"	
							+ "\r\n" + ", @REQ_QTY					=	'" +  REQ_QTY	+	"'"				
							+ "\r\n" + ", @WORK_PLACE_CODE			=	'" +  WORK_PLACE_CODE	+	"'"		
							+ "\r\n" + ", @LAST_WORK_FLAG			=	'" +  LAST_WORK_FLAG	+	"'"		
							+ "\r\n" + ", @OUT_SOURCING_FLAG   		=	'" +  OUT_SOURCING_FLAG	+	"'"	 
							+ "\r\n" + ", @OPMAN_CODE				=	'" +  OPMAN_CODE	+	"'"		
							+ "\r\n" + ", @MAN_HOUR_UNIT			=	'" +  MAN_HOUR_UNIT	+	"'"			
							+ "\r\n" + ", @MAN_HOUR					=	'" +  MAN_HOUR	+	"'"				
							+ "\r\n" + ", @MAN_RATE					=	'" +  MAN_RATE	+	"'"				
							+ "\r\n" + ", @LABOR_COST				=	'" +  LABOR_COST	+	"'"			
							+ "\r\n" + ", @PLANT_CODE				=	'" +  PLANT_CODE	+	"'"			
							+ "\r\n" + ", @OUT_MAN_RATE				=	'" +  OUT_MAN_RATE	+	"'"		
							+ "\r\n" + ", @IUD						=   '" +  IUD	+	"'"		
							;
							
					System.out.println(query);
					
					stmt = conn.prepareStatement(query);
					stmt.executeUpdate();
				}
			}

		} catch (Exception e) {
			throw new ServletException(e);

		} finally {
			try {
				if (rs != null)
					rs.close();
			} catch (Exception e) {
			}
			try {
				if (stmt != null)
					stmt.close();
			} catch (Exception e) {
			}
			try {
				if (conn != null)
					conn.close();
			} catch (Exception e) {
			}
			JSONObject tempJson = new JSONObject();
			tempJson.put("success", "false");
			tempJson.put("message", "Error message goes here.");
			itemList.add(tempJson);
		}

		PrintWriter out = response.getWriter();
		out.print(itemList);
		out.flush();
		out.close();
	}
}