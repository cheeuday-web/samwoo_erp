/***************************************************************************
 * 프로그램명 : 기준정보>작업표준서관리>품목별 작업표준서 등록 
 * 파  일  명 : jvWCO501_04_IUD.java
 * 작  성  자 : 김기형
 * 작  성  일 : 2018.10.31
 * 수정이력 
 *    1. 2018.10.31
 *       - 수정자   : 김기형
 *       - 수정내역 : 

 * 설      명 : 배합비를 저장하는 SP 실행
 ***************************************************************************/
package com.MA.WMA600;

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

@WebServlet("/com/MA/WMA600/jvWMA601_01_IUD")
public class jvWMA601_01_IUD extends HttpServlet {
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

					String IRU = (String)jsonobj.get("IRU").toString().replace("'", "''");
					

					String IO_FLAG = "";
					if (jsonobj.get("IO_FLAG").toString().replace("'", "''").equals("455") ){
						IO_FLAG = "1";
					}else if (jsonobj.get("IO_FLAG").toString().replace("'", "''").equals("456")){
						IO_FLAG = "2";
					}
//					String ALTER_SYSTEM_LOT_NO = "";
//					if (jsonobj.get("ALTER_SYSTEM_LOT_NO") != null){
//						ALTER_SYSTEM_LOT_NO = jsonobj.get("ALTER_SYSTEM_LOT_NO").toString().replace("'", "''") ;
//					}
//					String SYSTEM_LOT_NO = "";
//					if (jsonobj.get("SYSTEM_LOT_NO") != null){
//						SYSTEM_LOT_NO = jsonobj.get("SYSTEM_LOT_NO").toString().replace("'", "''") ;
//					}					
//					
//					System.out.println((String)jsonobj.get("FACTORY_CODE").toString().replace("'", "''"));
//					System.out.println((String)jsonobj.get("IO_NO").toString().replace("'", "''"));
//					System.out.println(IO_FLAG);
//					System.out.println((String)jsonobj.get("ACC_FLAG").toString().replace("'", "''"));
//					System.out.println((String)jsonobj.get("MATERIAL_CODE").toString().replace("'", "''"));
//					System.out.println((String)jsonobj.get("ALTER_MATERIAL_CODE").toString().replace("'", "''"));
//					System.out.println((String)jsonobj.get("IO_DATE").toString().replace("-", "").substring(0, 8) );
//					System.out.println(jsonobj.get("IO_QTY").toString().replace("'", "''"));
//					System.out.println((String)jsonobj.get("OUT_WAREHOUSE_CODE").toString().replace("'", "''"));
//					System.out.println((String)jsonobj.get("OUT_LOCATION_CODE").toString().replace("'", "''"));
//					System.out.println((String)jsonobj.get("IN_WAREHOUSE_CODE").toString().replace("'", "''"));
//					System.out.println((String)jsonobj.get("IN_LOCATION_CODE").toString().replace("'", "''"));
//					System.out.println((String)jsonobj.get("REMARK").toString().replace("'", "''"));
//					System.out.println((String)jsonobj.get("OPMAN_CODE").toString().replace("'", "''"));
//					System.out.println((String)jsonobj.get("OPTIME").toString().replace("'", "''"));
//					System.out.println((String)jsonobj.get("SYSTEM_LOT_NO").toString().replace("'", "''"));
//					System.out.println((String)jsonobj.get("ALTER_SYSTEM_LOT_NO").toString().replace("'", "''"));
//					System.out.println((String)jsonobj.get("EXPIRE_DATE").toString().replace("'", "''"));
//					System.out.println((String)jsonobj.get("MANUFACTURE_DATE").toString().replace("'", "''"));
//					System.out.println((String)jsonobj.get("IRU").toString().replace("'", "''"));
//					
//					
//					query = " EXEC SP_WMA601_01_IUD "
//							+ "\r\n" + "'" +  (String)jsonobj.get("FACTORY_CODE").toString().replace("'", "''") + "'" 
//							+ "\r\n" + ",'" +  (String)jsonobj.get("IO_NO").toString().replace("'", "''") + "'" 
//							+ "\r\n" + ",'" +  IO_FLAG + "'"
//							+ "\r\n" + ",'" +  (String)jsonobj.get("ACC_FLAG").toString().replace("'", "''") + "'" 
//							+ "\r\n" + ",'" +  (String)jsonobj.get("MATERIAL_CODE").toString().replace("'", "''") + "'" 
//							+ "\r\n" + ",'" +  (String)jsonobj.get("ALTER_MATERIAL_CODE").toString().replace("'", "''") + "'" 
//							+ "\r\n" + ",'" +  (String)jsonobj.get("IO_DATE").toString().replace("-", "").substring(0, 8) + "'" 
//							+ "\r\n" + ",'" +  (String)jsonobj.get("IO_CHARGE").toString().replace("'", "''") + "'" 
//							+ "\r\n" + ",'" +  jsonobj.get("IO_QTY").toString().replace("'", "''") + "'" 
//							+ "\r\n" + ",'" +  (String)jsonobj.get("OUT_WAREHOUSE_CODE").toString().replace("'", "''") + "'" 
//							+ "\r\n" + ",'" +  (String)jsonobj.get("OUT_LOCATION_CODE").toString().replace("'", "''") + "'"							
//							+ "\r\n" + ",'" +  (String)jsonobj.get("IN_WAREHOUSE_CODE").toString().replace("'", "''") + "'" 
//							+ "\r\n" + ",'" +  (String)jsonobj.get("IN_LOCATION_CODE").toString().replace("'", "''") + "'" 
//							+ "\r\n" + ",'" +  (String)jsonobj.get("REMARK").toString().replace("'", "''") + "'" 
//							+ "\r\n" + ",'" +  (String)jsonobj.get("OPMAN_CODE").toString().replace("'", "''") + "'" 
//							+ "\r\n" + ",'" +  (String)jsonobj.get("OPTIME").toString().replace("'", "''") + "'" 
//							+ "\r\n" + ",'" +  SYSTEM_LOT_NO + "'"
//							+ "\r\n" + ",'" +  ALTER_SYSTEM_LOT_NO + "'"
//							+ "\r\n" + ",'" +  (String)jsonobj.get("EXPIRE_DATE").toString().replace("-", "").substring(0, 8) + "'"
//							+ "\r\n" + ",'" +  (String)jsonobj.get("MANUFACTURE_DATE").toString().replace("-", "").substring(0, 8) + "'"
//							+ "\r\n" + ",'" +  IRU + "'" ;
					
					String ALTER_SYSTEM_LOT_NO = "";
					if (jsonobj.get("ALTER_SYSTEM_LOT_NO") != null){
						ALTER_SYSTEM_LOT_NO = jsonobj.get("ALTER_SYSTEM_LOT_NO").toString().replace("'", "''") ;
					}
					String SYSTEM_LOT_NO = "";
					if (jsonobj.get("SYSTEM_LOT_NO") != null){
						SYSTEM_LOT_NO = jsonobj.get("SYSTEM_LOT_NO").toString().replace("'", "''") ;
					}		
					String ALTER_MATERIAL_CODE = "";
					if (jsonobj.get("ALTER_MATERIAL_CODE") != null){
						ALTER_MATERIAL_CODE = jsonobj.get("ALTER_MATERIAL_CODE").toString().replace("'", "''") ;
					}	
					String MATERIAL_CODE = "";
					if (jsonobj.get("MATERIAL_CODE") != null){
						MATERIAL_CODE = jsonobj.get("MATERIAL_CODE").toString().replace("'", "''") ;
					}
					String OUT_WAREHOUSE_CODE = "";
					if (jsonobj.get("OUT_WAREHOUSE_CODE") != null){
						OUT_WAREHOUSE_CODE = jsonobj.get("OUT_WAREHOUSE_CODE").toString().replace("'", "''") ;
					}
					String OUT_LOCATION_CODE = "";
					if (jsonobj.get("OUT_LOCATION_CODE") != null){
						OUT_LOCATION_CODE = jsonobj.get("OUT_LOCATION_CODE").toString().replace("'", "''") ;
					}
					String IN_WAREHOUSE_CODE = "";
					if (jsonobj.get("IN_WAREHOUSE_CODE") != null){
						IN_WAREHOUSE_CODE = jsonobj.get("IN_WAREHOUSE_CODE").toString().replace("'", "''") ;
					}
					String IN_LOCATION_CODE = "";
					if (jsonobj.get("IN_LOCATION_CODE") != null){
						IN_LOCATION_CODE = jsonobj.get("IN_LOCATION_CODE").toString().replace("'", "''") ;
					}
					String EXPIRE_DATE = "";
					if (jsonobj.get("EXPIRE_DATE") != null){
						EXPIRE_DATE = (String)jsonobj.get("EXPIRE_DATE").toString().replace("-", "").substring(0, 8) ;
					}
					String MANUFACTURE_DATE = "";
					if (jsonobj.get("MANUFACTURE_DATE") != null){
						MANUFACTURE_DATE = (String)jsonobj.get("MANUFACTURE_DATE").toString().replace("-", "").substring(0, 8) ;
					}
					
//					System.out.println((String)jsonobj.get("FACTORY_CODE").toString().replace("'", "''"));
//					System.out.println((String)jsonobj.get("IO_NO").toString().replace("'", "''"));
//					System.out.println(IO_FLAG);
//					System.out.println((String)jsonobj.get("ACC_FLAG").toString().replace("'", "''"));
//					System.out.println(MATERIAL_CODE);
//					System.out.println(ALTER_MATERIAL_CODE);
//					System.out.println((String)jsonobj.get("IO_DATE").toString().replace("-", "").substring(0, 8));
//					System.out.println(jsonobj.get("IO_QTY").toString().replace("'", "''"));
//					System.out.println(OUT_WAREHOUSE_CODE);
//					System.out.println(OUT_LOCATION_CODE);
//					System.out.println(IN_WAREHOUSE_CODE);
//					System.out.println(IN_LOCATION_CODE);
//					System.out.println((String)jsonobj.get("REMARK").toString().replace("'", "''"));
//					System.out.println((String)jsonobj.get("OPMAN_CODE").toString().replace("'", "''"));
//					System.out.println((String)jsonobj.get("OPTIME").toString().replace("'", "''"));
//					System.out.println(SYSTEM_LOT_NO);
//					System.out.println(ALTER_SYSTEM_LOT_NO);
//					System.out.println(EXPIRE_DATE);
//					System.out.println(MANUFACTURE_DATE);
//					System.out.println((String)jsonobj.get("IRU").toString().replace("'", "''"));
					
					query = " EXEC SP_WMA601_01_IUD "
							+ "\r\n" + "'" +  (String)jsonobj.get("FACTORY_CODE").toString().replace("'", "''") + "'" 
							+ "\r\n" + ",'" +  (String)jsonobj.get("IO_NO").toString().replace("'", "''") + "'" 
							+ "\r\n" + ",'" +  IO_FLAG + "'"
							+ "\r\n" + ",'" +  (String)jsonobj.get("ACC_FLAG").toString().replace("'", "''") + "'" 
							+ "\r\n" + ",'" +  MATERIAL_CODE + "'" 
							+ "\r\n" + ",'" +  ALTER_MATERIAL_CODE + "'" 
							+ "\r\n" + ",'" +  (String)jsonobj.get("IO_DATE").toString().replace("-", "").substring(0, 8) + "'" 
							+ "\r\n" + ",'" +  (String)jsonobj.get("IO_CHARGE").toString().replace("'", "''") + "'" 
							+ "\r\n" + ",'" +  jsonobj.get("IO_QTY").toString().replace("'", "''") + "'" 
							+ "\r\n" + ",'" +  OUT_WAREHOUSE_CODE + "'" 
							+ "\r\n" + ",'" +  OUT_LOCATION_CODE + "'"							
							+ "\r\n" + ",'" +  IN_WAREHOUSE_CODE + "'" 
							+ "\r\n" + ",'" +  IN_LOCATION_CODE + "'" 
							+ "\r\n" + ",'" +  (String)jsonobj.get("REMARK").toString().replace("'", "''") + "'" 
							+ "\r\n" + ",'" +  (String)jsonobj.get("OPMAN_CODE").toString().replace("'", "''") + "'" 
							+ "\r\n" + ",'" +  (String)jsonobj.get("OPTIME").toString().replace("'", "''") + "'" 

							+ "\r\n" + ",'" +  SYSTEM_LOT_NO + "'"
							+ "\r\n" + ",'" +  ALTER_SYSTEM_LOT_NO + "'"
							+ "\r\n" + ",'" +  EXPIRE_DATE + "'"
							+ "\r\n" + ",'" +  MANUFACTURE_DATE + "'"
							+ "\r\n" + ",'" +  IRU + "'" ;					
					System.out.println(query);
					
					stmt = conn.prepareStatement(query);
					stmt.executeUpdate();
				}
			}
			
			conn.commit(); 
			
		} catch (Exception e) {
			
			try {
				if(conn != null){
					conn.rollback();
				}
			} 
			catch (Exception exConn) {
			}
			
			
			strSuccess = "false";
			strMsg =  e.toString() ;
			if(strMsg.contains(":") == true){
				String string[] = strMsg.split(":");
				strMsg = string[1];
			}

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
