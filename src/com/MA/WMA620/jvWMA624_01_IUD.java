package com.MA.WMA620;

import java.io.IOException;
import java.io.PrintWriter;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.ResultSetMetaData;
import java.sql.Statement;
import java.util.Iterator;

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

import com.etc.Mail_TRAN_ERP;
import com.etc.ResponseCode;

import lombok.extern.log4j.Log4j2;

@Log4j2
@WebServlet("/com/MA/WMA620/jvWMA624_01_IUD")
public class jvWMA624_01_IUD extends HttpServlet {

	private static final long serialVersionUID = 1L;

	@SuppressWarnings({ "resource", "unchecked" })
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
				
				while (iterator.hasNext()) {

					JSONObject jsonObject = (JSONObject) iterator.next();

					String ALTER_SYSTEM_LOT_NO = "";
					if (jsonObject.get("ALTER_SYSTEM_LOT_NO") != null){
						ALTER_SYSTEM_LOT_NO = jsonObject.get("ALTER_SYSTEM_LOT_NO").toString().replace("'", "''") ;
					}
					String SYSTEM_LOT_NO = "";
					if (jsonObject.get("SYSTEM_LOT_NO") != null){
						SYSTEM_LOT_NO = jsonObject.get("SYSTEM_LOT_NO").toString().replace("'", "''") ;
					}		
					String ALTER_MATERIAL_CODE = "";
					if (jsonObject.get("ALTER_MATERIAL_CODE") != null){
						ALTER_MATERIAL_CODE = jsonObject.get("ALTER_MATERIAL_CODE").toString().replace("'", "''") ;
					}	
					String MATERIAL_CODE = "";
					if (jsonObject.get("MATERIAL_CODE") != null){
						MATERIAL_CODE = jsonObject.get("MATERIAL_CODE").toString().replace("'", "''") ;
					}
					String OUT_WAREHOUSE_CODE = "";
					if (jsonObject.get("OUT_WAREHOUSE_CODE") != null){
						OUT_WAREHOUSE_CODE = jsonObject.get("OUT_WAREHOUSE_CODE").toString().replace("'", "''") ;
					}
					String OUT_LOCATION_CODE = "";
					if (jsonObject.get("OUT_LOCATION_CODE") != null){
						OUT_LOCATION_CODE = jsonObject.get("OUT_LOCATION_CODE").toString().replace("'", "''") ;
					}
					String IN_WAREHOUSE_CODE = "";
					if (jsonObject.get("IN_WAREHOUSE_CODE") != null){
						IN_WAREHOUSE_CODE = jsonObject.get("IN_WAREHOUSE_CODE").toString().replace("'", "''") ;
					}
					String IN_LOCATION_CODE = "";
					if (jsonObject.get("IN_LOCATION_CODE") != null){
						IN_LOCATION_CODE = jsonObject.get("IN_LOCATION_CODE").toString().replace("'", "''") ;
					}
					String EXPIRE_DATE = "";
					if (jsonObject.get("EXPIRE_DATE") != null){
						EXPIRE_DATE = (String)jsonObject.get("EXPIRE_DATE").toString().replace("-", "").substring(0, 8) ;
					}
					String MANUFACTURE_DATE = "";
					if (jsonObject.get("MANUFACTURE_DATE") != null){
						MANUFACTURE_DATE = (String)jsonObject.get("MANUFACTURE_DATE").toString().replace("-", "").substring(0, 8) ;
					}
					String IO_NO = "";
					if (jsonObject.get("IO_NO") != null){
						IO_NO = (String)jsonObject.get("IO_NO").toString().replace("'", "''");
					}

					String IO_FLAG = "";
					if (jsonObject.get("IO_FLAG").toString().replace("'", "''").equals("405") ){
						IO_FLAG = "1";
					}else if (jsonObject.get("IO_FLAG").toString().replace("'", "''").equals("406")){
						IO_FLAG = "2";
					}
					
//					String IRU = (String)jsonObject.get("IRU").toString().replace("'", "''");
//					log.info((String)jsonObject.get("FACTORY_CODE").toString().replace("'", "''"));
//					log.info(IO_NO);
//					log.info(IO_FLAG);
//					log.info((String)jsonObject.get("ACC_FLAG").toString().replace("'", "''"));
//					log.info(MATERIAL_CODE);
//					log.info(ALTER_MATERIAL_CODE);
//					log.info((String)jsonObject.get("IO_DATE").toString().replace("'", "''"));
//					log.info((String)jsonObject.get("IO_CHARGE").toString().replace("'", "''"));
//					log.info((String)jsonObject.get("IO_QTY").toString().replace("'", "''"));
//					log.info(OUT_WAREHOUSE_CODE);
//					log.info(OUT_LOCATION_CODE);
//					log.info(IN_WAREHOUSE_CODE);
//					log.info(IN_LOCATION_CODE);
//					
//					log.info((String)jsonObject.get("REMARK").toString().replace("'", "''"));
//					log.info((String)jsonObject.get("OPMAN_CODE").toString().replace("'", "''"));
//					log.info(SYSTEM_LOT_NO);
//					log.info(ALTER_SYSTEM_LOT_NO);
//					log.info(EXPIRE_DATE);
//					log.info(MANUFACTURE_DATE);	
//					log.info(jsonObject.get("SAVE_TIME_STOCK_QTY").toString().replace("'", "''"));
//					log.info("eeeeeeeeeeeeeeeeeeeeeee");
					
					String sql = " EXEC SP_WMA624_01_IUD "
							+ "\r\n" + "  @FACTORY_CODE				= '" +  (String)jsonObject.get("FACTORY_CODE").toString().replace("'", "''") + "'" 
							+ "\r\n" + ", @IO_NO								= '" +  IO_NO + "'" 
							+ "\r\n" + ", @IO_FLAG							= '" +  IO_FLAG + "'"
							+ "\r\n" + ", @ACC_FLAG						= '" +  (String)jsonObject.get("ACC_FLAG").toString().replace("'", "''") + "'" 
							+ "\r\n" + ", @MATERIAL_CODE				= '" +  MATERIAL_CODE + "'" 
							+ "\r\n" + ", @ALTER_MATERIAL_CODE	= '" +  ALTER_MATERIAL_CODE + "'" 
							+ "\r\n" + ", @IO_DATE							= '" +  (String)jsonObject.get("IO_DATE").toString().replace("-", "").substring(0, 8) + "'" 
							+ "\r\n" + ", @IO_CHARGE						= '" +  (String)jsonObject.get("IO_CHARGE").toString().replace("'", "''") + "'" 
							+ "\r\n" + ", @IO_QTY								= '" +  jsonObject.get("IO_QTY").toString().replace("'", "''") + "'" 
							+ "\r\n" + ", @OUT_WAREHOUSE_CODE	= '" +  OUT_WAREHOUSE_CODE + "'" 
							+ "\r\n" + ", @OUT_LOCATION_CODE		= '" +  OUT_LOCATION_CODE + "'"							
							+ "\r\n" + ", @IN_WAREHOUSE_CODE	= '" +  IN_WAREHOUSE_CODE + "'" 
							+ "\r\n" + ", @IN_LOCATION_CODE			= '" +  IN_LOCATION_CODE + "'" 
							+ "\r\n" + ", @REMARK							= '" +  (String)jsonObject.get("REMARK").toString().replace("'", "''") + "'" 
							+ "\r\n" + ", @OPMAN_CODE					= '" +  (String)jsonObject.get("OPMAN_CODE").toString().replace("'", "''") + "'" 
							+ "\r\n" + ", @SYSTEM_LOT_NO				= '" +  SYSTEM_LOT_NO + "'"
							+ "\r\n" + ", @ALTER_SYSTEM_LOT_NO	= '" +  ALTER_SYSTEM_LOT_NO + "'"
							+ "\r\n" + ", @EXPIRE_DATE					= '" +  EXPIRE_DATE + "'"
							+ "\r\n" + ", @MANUFACTURE_DATE		= '" +  MANUFACTURE_DATE + "'"
							+ "\r\n" + ", @IRU									= 'IU' "
							+ "\r\n" + ", @STOCK_ADJ						= '1'"
							+ "\r\n" + ", @SAVE_TIME_STOCK_QTY	= " +  jsonObject.get("SAVE_TIME_STOCK_QTY").toString().replace("'", "''") 
							;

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
