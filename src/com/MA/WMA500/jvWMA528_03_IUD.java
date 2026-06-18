package com.MA.WMA500;

import java.io.IOException;
import java.io.PrintWriter;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.ResultSetMetaData;
import java.sql.Statement;
import java.sql.SQLException;
import java.text.SimpleDateFormat;
import java.util.Date;
import java.util.Iterator;
import java.util.Locale;
import java.sql.SQLWarning;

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

import com.MA.WMA200.jvWMA202_IUD;
import com.etc.ResponseCode;

import lombok.extern.log4j.Log4j2;

@Log4j2
@WebServlet("/com/MA/WMA500/jvWMA528_03_IUD")
public class jvWMA528_03_IUD extends HttpServlet {
	private static final long serialVersionUID = 1L;

	@Override
	public void service(ServletRequest request, ServletResponse response) throws ServletException, IOException {
		
	    request.setCharacterEncoding("UTF-8");
	    response.setContentType("application/json; charset=UTF-8");
	    response.setCharacterEncoding("UTF-8");
	    
		Connection conn = null;
		PreparedStatement stmt = null;
		Statement stmtRead = null;
		ResultSet rs = null;

		String query = "";
		
		String strReturn 	=	"";
		String strMsg		=	"";
		String strSuccess	=	"true";
		Integer index = 1;
		
	    JSONObject returnObject = new JSONObject(); // 리턴
	    
		try {
			ServletContext sc = this.getServletContext();

			Class.forName(sc.getInitParameter("driver")).newInstance();
			conn = DriverManager.getConnection(
					sc.getInitParameter("url"), // JDBC
					sc.getInitParameter("username"), // DBMS 
					sc.getInitParameter("password")); // DBMS 
			
			request.setCharacterEncoding("UTF-8"); // UTF-8 
			
			conn.setAutoCommit(false);
			
			log.info((String) request.getParameter("main"));
			//자재출고 메인등록
			if((String) request.getParameter("main") != null) {
				
				String main = (String) request.getParameter("main");
				
				JSONParser parser = new JSONParser();
				Object object = parser.parse(main);
				JSONObject jsonObject = (JSONObject) object;
				
				
				String sql = "EXEC SP_WMA528_01_IUD "
				+ "\r\n" + " '" + (String)jsonObject.get("FACTORY_CODE").toString().replace("'", "''") 	+	"'"
				+ "\r\n" + ",'" + (String)jsonObject.get("OUTPUT_NO").toString().replace("'", "''")  	+ 	"'"
				+ "\r\n" + ",'" + (String)jsonObject.get("OUTPUT_DATE").toString().replace("'", "''") 	+	"'"
				+ "\r\n" + ",'" + (String)jsonObject.get("OUTPUT_EMPNO").toString().replace("'", "''") 	+	"'"
				+ "\r\n" + ",'" + (String)jsonObject.get("OUTPUT_DEPTCD").toString().replace("'", "''") 	+	"'"
				+ "\r\n" + ",'" + (String)jsonObject.get("OPMAN_CODE").toString().replace("'", "''") 	+	"'"
				+ "\r\n" + ",'" + (String)jsonObject.get("IUD").toString().replace("'", "''") 	+	"'"
				; 

//				log.info(sql);

				stmtRead = conn.createStatement();
				rs = stmtRead.executeQuery(sql);
				
				ResultSetMetaData rm = rs.getMetaData();

				while(rs.next())
				{
					returnObject.put("FACTORY_CODE", rs.getString("FACTORY_CODE"));
					returnObject.put("OUTPUT_NO", rs.getString("OUTPUT_NO"));
				}
				
			}
			log.info((String) request.getParameter("detail"));
			
			if((String) request.getParameter("detail") != null) {
				String detail = (String) request.getParameter("detail");
				index = 1;
				if (detail != null) {
					JSONArray array = null;
					if (detail.substring(0, 1).equals("{")) {
						JSONParser parser = new JSONParser();
						Object object = parser.parse(detail);
						JSONObject jsonObject = (JSONObject) object;
						array = new JSONArray();
						array.add(jsonObject);
					} else if (detail.substring(0, 1).equals("[")) {
						Object obj = JSONValue.parse(detail);
						array = (JSONArray) obj;
					}
					
					Iterator<JSONObject> iterator = array.iterator();
					
	
					while (iterator.hasNext()) {
	
						JSONObject jsonobj = (JSONObject) iterator.next();
						
	//					System.out.println( (String)jsonobj.get("FACTOjvWMA601_01_IUDRY_CODE").toString().replace("'", "''")  );
	//					System.out.println( (String)jsonobj.get("OUTPUT_NO").toString().replace("'", "''") 		                           );
	//					System.out.println( (String)jsonobj.get("OUTPUT_DATE").toString().replace("'", "''") 	                           );
	//					System.out.println( (String)jsonobj.get("OUTPUT_EMPCD").toString().replace("'", "''") 	                       );
	//					System.out.println( (String)jsonobj.get("OUTPUT_DEPTCD").toString().replace("'", "''") 	                   );
	//					System.out.println( jsonobj.get("OUTPUT_SEQNO").toString().replace(",", "") 			+ ""                     );
	//					System.out.println( (String)jsonobj.get("MATERIAL_CODE").toString().replace("'", "''") 	                   );
	//					System.out.println( (String)jsonobj.get("OUTPUT_QTY").toString().replace("'", "''") 	                           );
	//					System.out.println( (String)jsonobj.get("OUTPUT_WAREHOUSE_CODE").toString().replace("'", "''"));
	//					System.out.println( (String)jsonobj.get("OUT_WL_CODE").toString().replace("'", "''") 	                       );
	//					System.out.println( (String)jsonobj.get("LOT_INFO").toString().replace("'", "''") 		                               );
	//					System.out.println( (String)jsonobj.get("INPUT_WAREHOUSE_CODE").toString().replace("'", "''")    );
	//					System.out.println( (String)jsonobj.get("IN_WL_CODE").toString().replace("'", "''") 	                           );
	//					System.out.println( (String)jsonobj.get("REMARK").toString().replace("'", "''") 		                               );
	//					System.out.println( (String)jsonobj.get("T_ORDER_NO").toString().replace("'", "''") 	                           );
	//					System.out.println( jsonobj.get("T_ORDER_SEQNO").toString().replace(",", "") 			+ ""                 );
	//					System.out.println( (String)jsonobj.get("USE_CODE").toString().replace("'", "''") 		+ "'"                    );
	//					System.out.println( jsonobj.get("SAVE_TIME_STOCK_QTY").toString().replace(",", "") 		+ ""         );
	//					System.out.println( jsonobj.get("OUTPUT_REQ_NO").toString().replace(",", "") 			+ "'"                    );
	//					System.out.println( jsonobj.get("MAT_SEQ").toString().replace(",", "") 					+ ""                         );
	//					System.out.println( jsonobj.get("ORDER_QTY").toString().replace(",", "") 				+ ""                         );
	//					System.out.println( (String)jsonobj.get("OPMAN_CODE").toString().replace("'", "''") 	                           );
	//					System.out.println( (String)jsonobj.get("IUD").toString().replace("'", "''")                                                   );
						
						query = " EXEC SP_WMA528_02_IUD "
			                     + "\r\n" + "'"	+ (String)jsonobj.get("FACTORY_CODE").toString().replace("'", "''") 	+ "'" 
			                     + "\r\n" + ",'"	+ returnObject.get("OUTPUT_NO") 		+ "'" 
			                     + "\r\n" + ",'" + (String)jsonobj.get("OUTPUT_DATE1").toString().replace("'", "''") 	+ "'" 
			                     + "\r\n" + ",'" + (String)jsonobj.get("OUTPUT_EMPCD").toString().replace("'", "''") 	+ "'" 
			                     + "\r\n" + ",'" + (String)jsonobj.get("OUTPUT_DEPTCD").toString().replace("'", "''") 	+ "'" 
			                     + "\r\n" + " ," + jsonobj.get("OUTPUT_SEQNO").toString().replace(",", "") 			+ "" 
			                     + "\r\n" + ",'" + (String)jsonobj.get("MATERIAL_CODE").toString().replace("'", "''") 	+ "'" 
			                     + "\r\n" + ",'" + (String)jsonobj.get("OUTPUT_QTY").toString().replace("'", "''") 	+ "'" 
			                     + "\r\n" + ",'" + (String)jsonobj.get("OUTPUT_WAREHOUSE_CODE").toString().replace("'", "''") + "'" 
			                     + "\r\n" + ",'" + (String)jsonobj.get("OUT_WL_CODE").toString().replace("'", "''") 	+ "'" 
			                     + "\r\n" + ",'" + (String)jsonobj.get("LOT_INFO").toString().replace("'", "''") 		+ "'" 
			                     + "\r\n" + ",'" + (String)jsonobj.get("INPUT_WAREHOUSE_CODE").toString().replace("'", "''") + "'" 
			                     + "\r\n" + ",'" + (String)jsonobj.get("IN_WL_CODE").toString().replace("'", "''") 	+ "'" 
			                     + "\r\n" + ",'" + (String)jsonobj.get("REMARK").toString().replace("'", "''") 		+ "'" 
			                     + "\r\n" + ",'" + (String)jsonobj.get("T_ORDER_NO").toString().replace("'", "''") 	+ "'" 
			                     + "\r\n" + ","  + jsonobj.get("T_ORDER_SEQNO").toString().replace(",", "") 			+ ""
			                     + "\r\n" + ",'" + (String)jsonobj.get("USE_CODE").toString().replace("'", "''") 		+ "'"
			                     + "\r\n" + " ," + jsonobj.get("SAVE_TIME_STOCK_QTY") + ""
			                     + "\r\n" + ",'" + jsonobj.get("OUTPUT_REQ_NO").toString().replace(",", "") 			+ "'"
			                     + "\r\n" + ","  + jsonobj.get("MAT_SEQ").toString().replace(",", "") 					+ ""
			                     + "\r\n" + ","  + jsonobj.get("ORDER_QTY").toString().replace(",", "") 				+ ""
			                     + "\r\n" + ",'" + (String)jsonobj.get("OPMAN_CODE").toString().replace("'", "''") 	+ "'" 
			                     + "\r\n" + ",'" + (String)jsonobj.get("IUD").toString().replace("'", "''") 			+ "'"
			                     + "\r\n" + " ," + jsonobj.get("SAVE_TIME_STOCK_QTY2") 		+ ""
			                     + "\r\n" + " ," + jsonobj.get("SAVE_TIME_STOCK_QTY3") 		+ ""
			                     + "\r\n" + " ," + jsonobj.get("SAVE_TIME_STOCK_QTY4") 		+ ""
			                     + "\r\n" + " ," + jsonobj.get("SAVE_TIME_STOCK_QTY5") 		+ ""
			                     + "\r\n" + " ," + jsonobj.get("SAVE_TIME_STOCK_QTY6") 		+ ""
			                     + "\r\n" + ",'" + (String)jsonobj.get("T_ITEM_CODE").toString().replace("'", "''") 			+ "'"
			                     + "\r\n" + ",'" + (String)jsonobj.get("LOT_SEQ").toString().replace("'", "''") 		+ "'"
			                     + "\r\n" + " ," + jsonobj.get("OLD_OUTPUT_QTY") 		+ ""
			                     + "\r\n" + ", " + index + "" 
			                     ;
//						log.info(query);
						System.out.println(query);
						
						stmt = conn.prepareStatement(query);
						stmt.executeUpdate();
						
						//SQL RAISERROR 메세지 출력.
						SQLWarning warning = stmt.getWarnings();
						while (warning != null) {
						    System.out.println("SQL Warning: " + warning.getMessage());
						    warning = warning.getNextWarning();
						}
						stmt.clearWarnings();
						
						index++;
					}
				}
			}
			
			//자재출고삭제
			if((String) request.getParameter("data") != null) {
				String data = (String) request.getParameter("data");
				index = 1;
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
						
						query = " EXEC SP_WMA528_02_IUD "
			                     + "\r\n" + "'"	+ (String)jsonobj.get("FACTORY_CODE").toString().replace("'", "''") 	+ "'" 
			                     + "\r\n" + ",'"	+ (String)jsonobj.get("OUTPUT_NO").toString().replace("'", "''") + "'" 
			                     + "\r\n" + ",'" + (String)jsonobj.get("OUTPUT_DATE1").toString().replace("'", "''") 	+ "'" 
			                     + "\r\n" + ",'" + (String)jsonobj.get("OUTPUT_EMPCD").toString().replace("'", "''") 	+ "'" 
			                     + "\r\n" + ",'" + (String)jsonobj.get("OUTPUT_DEPTCD").toString().replace("'", "''") 	+ "'" 
			                     + "\r\n" + " ," + jsonobj.get("OUTPUT_SEQNO").toString().replace(",", "") 			+ "" 
			                     + "\r\n" + ",'" + (String)jsonobj.get("MATERIAL_CODE").toString().replace("'", "''") 	+ "'" 
			                     + "\r\n" + ",'" + (String)jsonobj.get("OUTPUT_QTY").toString().replace("'", "''") 	+ "'" 
			                     + "\r\n" + ",'" + (String)jsonobj.get("OUTPUT_WAREHOUSE_CODE").toString().replace("'", "''") + "'" 
			                     + "\r\n" + ",'" + (String)jsonobj.get("OUT_WL_CODE").toString().replace("'", "''") 	+ "'" 
			                     + "\r\n" + ",'" + (String)jsonobj.get("LOT_INFO").toString().replace("'", "''") 		+ "'" 
			                     + "\r\n" + ",'" + (String)jsonobj.get("INPUT_WAREHOUSE_CODE").toString().replace("'", "''") + "'" 
			                     + "\r\n" + ",'" + (String)jsonobj.get("IN_WL_CODE").toString().replace("'", "''") 	+ "'" 
			                     + "\r\n" + ",'" + (String)jsonobj.get("REMARK").toString().replace("'", "''") + "'" 
			                     + "\r\n" + ",'" + (String)jsonobj.get("T_ORDER_NO").toString().replace("'", "''") 	+ "'" 
			                     + "\r\n" + ","  + jsonobj.get("T_ORDER_SEQNO").toString().replace(",", "") 			+ ""
			                     + "\r\n" + ",'" + (String)jsonobj.get("USE_CODE").toString().replace("'", "''") 		+ "'"
			                     + "\r\n" + " ," + jsonobj.get("SAVE_TIME_STOCK_QTY").toString().replace(",", "") 		+ ""
			                     + "\r\n" + ",'" + jsonobj.get("OUTPUT_REQ_NO").toString().replace(",", "") 			+ "'"
			                     + "\r\n" + ","  + jsonobj.get("MAT_SEQ").toString().replace(",", "") 					+ ""
			                     + "\r\n" + ","  + jsonobj.get("ORDER_QTY").toString().replace(",", "") 				+ ""
			                     + "\r\n" + ",'" + (String)jsonobj.get("OPMAN_CODE").toString().replace("'", "''") 	+ "'" 
			                     + "\r\n" + ",'" + (String)jsonobj.get("IUD").toString().replace("'", "''") + "'"
			                     + "\r\n" + ",0"
			                     + "\r\n" + ",0"		
			                     + "\r\n" + ",0"
			                     + "\r\n" + ",0"
			                     + "\r\n" + ",0"			                     
			                     + "\r\n" + ",''"
			                     + "\r\n" + ",'" + (String)jsonobj.get("LOT_SEQ").toString().replace("'", "''") + "'"
			                     + "\r\n" + " ," + jsonobj.get("OLD_OUTPUT_QTY") 		+ ""
			                     + "\r\n" + ", " + index + ""
			                     ;
//						log.info(query);
						System.out.println(query);
						stmt = conn.prepareStatement(query);
						stmt.executeUpdate();
						
						//SQL RAISERROR 메세지 출력.
						SQLWarning warning = stmt.getWarnings();
						while (warning != null) {
						    System.out.println("SQL Warning: " + warning.getMessage());
						    warning = warning.getNextWarning();
						}
						stmt.clearWarnings();
						
						index++;
					}
				}
			}
			conn.commit(); 
			
		} 
		catch (SQLException e) {
			
			/*여기에 오류처리내용 코딩*/			
		    strSuccess = "false";
		    strMsg = e.getMessage();   // ⭐ RAISERROR 메시지
		    
			try {
				if(conn != null) {
					conn.rollback();
				}
			}catch(Exception exConn){
				exConn.printStackTrace();
			}
			
		    System.err.println("에러 메시지: " + e.getMessage());
		    System.err.println("에러 코드: " + e.getErrorCode());
		    System.err.println("SQL 상태: " + e.getSQLState());

		}
		
		catch (Exception e) {
			throw new ServletException(e);

		}
		finally {
			try {
				if (rs != null) {
					rs.close();
				}
			} catch (Exception exRs) {
			}
			try {
				if (stmt != null) {
					stmt.close();
				}
			} catch (Exception exStmt) {
			}
			try {
				if (stmtRead != null) {
					stmtRead.close();
				}
			} catch (Exception exStmt) {
			}
			try {
				if (conn != null) {
					conn.close();
				}
			} catch (Exception exConn) {
			}
		}		
		
		returnObject.put("success", strSuccess);
		returnObject.put("message", strMsg);
		PrintWriter out = response.getWriter();
		out.print(returnObject);
		out.flush();
		out.close();
	}
}
