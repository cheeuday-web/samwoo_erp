/***************************************************************************
 * 프로그램명 : 품질관리>제품검사>성적서등록 - 서류구비
 * 파  일  명 : jvWQC203_WIN01_IUD.java
 * 작  성  자 : 손다연
 * 작  성  일 : 2019.03.20
 * 수정이력 
 *    1. 2019.03.20
 *       - 수정자   : 손다연
 *       - 수정내역 : 

 * 설      명 : 서류구비 등록/수정 SP
 ***************************************************************************/
package com.QC.WQC200;

import java.io.IOException;
import java.io.PrintWriter;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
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

@WebServlet("/com/QC/WQC200/jvWQC203_WIN01_IUD")
public class jvWQC203_WIN01_IUD extends HttpServlet {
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
					
					String DOCU_SEQ = "0";
					if (jsonobj.get("DOCU_SEQ") != null) {
						DOCU_SEQ = (String)jsonobj.get("DOCU_SEQ").toString().replace("'", "''");
					}
					
					String DOCU_NAME = "";
					if (jsonobj.get("DOCU_NAME") != null) {
						DOCU_NAME = (String)jsonobj.get("DOCU_NAME").toString().replace("'", "''");
					}
					
					String FILE_SIZE = "";
					if (jsonobj.get("FILE_SIZE") != null) {
						FILE_SIZE = (String)jsonobj.get("FILE_SIZE").toString().replace("'", "''");
					}
					
					String FILE_TYPE = "";
					if (jsonobj.get("FILE_TYPE") != null) {
						FILE_TYPE = (String)jsonobj.get("FILE_TYPE").toString().replace("'", "''");
					}
					
					System.out.println("\n\n I WILL FIND YOU ------->");
					
					System.out.println("1");
					System.out.println(jsonobj.get("FACTORY_CODE"));
					System.out.println("2");
					System.out.println(jsonobj.get("INSPECT_SHEET_NO"));
					System.out.println("3");
					System.out.println(jsonobj.get("DOCU_SEQ"));
					System.out.println("4");
					System.out.println(jsonobj.get("DOCU_CODE"));
					System.out.println("5");
					System.out.println(jsonobj.get("DOCU_NAME"));
					System.out.println("6");
					System.out.println(jsonobj.get("FILE_SIZE"));
					System.out.println("7");
					System.out.println(jsonobj.get("FILE_TYPE"));
					System.out.println("8");
					System.out.println(jsonobj.get("IUD"));
					System.out.println("9");
					System.out.println(jsonobj.get("OPMAN_CODE"));
					
					query = "EXEC SP_WQC203_WIN01_IUD " 
								+ "'"  + (String)jsonobj.get("FACTORY_CODE").toString().replace("'", "''")	+	"'"
								+ ",'" + (String)jsonobj.get("INSPECT_SHEET_NO").toString().replace("'", "''") + "'"
								+ ",'" + DOCU_SEQ + "'"
								+ ",'" + (String)jsonobj.get("DOCU_CODE").toString().replace("'", "''") + "'"
								+ ",'" + DOCU_NAME + "'"
								+ ",'" + FILE_SIZE + "'"
								+ ",'" + FILE_TYPE + "'"
								+ ",'" + jsonobj.get("IUD") + "'"
		  						+ ",'" + (String)jsonobj.get("OPMAN_CODE").toString().replace("'", "''") + "'";
					
					System.out.println("*** TEST *** \n\n");
					System.out.println(query);
					System.out.println("\n\n");
					
					stmt = conn.prepareStatement(query);
					stmt.executeUpdate();
					
				}
			}
			
			conn.commit(); 
			
		}  catch (Exception e) {
			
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
