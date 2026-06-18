package com.CO.WCO310;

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
import javax.servlet.ServletRequest;
import javax.servlet.ServletResponse;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

import org.json.simple.JSONArray;
import org.json.simple.JSONObject;
import org.json.simple.JSONValue;
import org.json.simple.parser.JSONParser;

@WebServlet("/com/CO/WCO310/jvWCO310_01_IUD")
public class jvWCO310_01_IUD extends HttpServlet {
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
					
					//품목코드
					String MATERIAL_CODE = (String)jsonobj.get("ITEM_CODE").toString().replace("'", "''");
					//규격
					String MATERIAL_SPEC = "";
					if (jsonobj.get("MATERIAL_SPEC") != null){
						MATERIAL_SPEC = (String)jsonobj.get("MATERIAL_SPEC").toString().replace("'", "''");
		            }
					//제조사
					String MANUFACTORY = "";
					if (jsonobj.get("MANUFACTORY") != null){
						MANUFACTORY = (String)jsonobj.get("MANUFACTORY").toString().replace("'", "''");
		            }
					//ROHS 적용
					String ROHS_FLAG = "0";
					if (jsonobj.get("ROHS_FLAG") != null && jsonobj.get("ROHS_FLAG").toString().equals("true")) {
					    ROHS_FLAG = "1";
					}
					//단위
					String UNIT = "";
					if (jsonobj.get("UNIT") != null){
						UNIT = (String)jsonobj.get("UNIT").toString().replace("'", "''");
		            }
					//사업장
					String PLANT_CODE = "";
					if (jsonobj.get("PLANT_CODE") != null){
						PLANT_CODE = (String)jsonobj.get("PLANT_CODE").toString().replace("'", "''");
		            }
					//LOT관리
					String LOT_FLAG = "0";
					if (jsonobj.get("LOT_FLAG") != null && jsonobj.get("LOT_FLAG").toString().equals("true")) {
					    LOT_FLAG = "1";
					}
					
					query = " EXEC SP_WCO310_01_IUD "
							+ "\r\n" + "'" +  MATERIAL_CODE + "'" 
							+ "\r\n" + ",'" + MATERIAL_SPEC + "'"
							+ "\r\n" + ",'" + MANUFACTORY + "'"
							+ "\r\n" + ",'" + ROHS_FLAG + "'" 
							+ "\r\n" + ",'" + UNIT + "'" 
							+ "\r\n" + " ," + jsonobj.get("SAFE_INVOICE").toString().replace(",", "") + ""
							+ "\r\n" + " ," + jsonobj.get("STANDARD_PRICE").toString().replace(",", "") + ""
							+ "\r\n" + ",'" + PLANT_CODE + "'" 
							+ "\r\n" + " ," + jsonobj.get("TYPE_SEQ").toString().replace(",", "") + ""
							+ "\r\n" + ",'" + LOT_FLAG + "'" 
							+ "\r\n" + ",'" + (String)jsonobj.get("OPMAN_CODE").toString().replace("'", "''") + "'" ;
					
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