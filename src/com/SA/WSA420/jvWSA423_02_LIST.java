package com.SA.WSA420;

import java.io.IOException;
import java.io.PrintWriter;
import java.math.BigDecimal;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.ResultSetMetaData;
import java.sql.Statement;

import javax.servlet.ServletContext;
import javax.servlet.ServletException;
import javax.servlet.ServletRequest;
import javax.servlet.ServletResponse;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;

import org.json.simple.JSONArray;
import org.json.simple.JSONObject;

import com.etc.ResponseCode;

import lombok.extern.log4j.Log4j2;

@Log4j2
@WebServlet("/com/SA/WSA420/jvWSA423_02_LIST")
public class jvWSA423_02_LIST extends HttpServlet { 
	private static final long serialVersionUID = 1L;

	@Override
	public void service(ServletRequest request, ServletResponse response) throws ServletException, IOException {
		
		Connection conn = null;
		PreparedStatement stmt = null;
		Statement stmtRead = null;
		ResultSet rs = null;

		String strMsg		=	"";
		String strSuccess	=	"true";

		JSONArray itemList = new JSONArray();
	    JSONObject returnObject = new JSONObject(); // 리턴
			
		try {	

			ServletContext sc = this.getServletContext();
			
			Class.forName(sc.getInitParameter("driver")).newInstance();
			conn = DriverManager.getConnection(
					sc.getInitParameter("url"), //JDBC URL
					sc.getInitParameter("username"),	// DBMS 사용자 아이디
					sc.getInitParameter("password"));	// DBMS 사용자 암호	
			request.setCharacterEncoding("UTF-8"); // UTF-8 로 인코딩해서 가져온다.
			
			if (request.getParameter("SEARCH_GBN") == "0" || request.getParameter("SEARCH_GBN").equals("0")) {
				
				String sql = "EXEC SP_WSA423_02_LIST1"
				+ "\r\n"  + "@ITEM_CODE='" 				+ (String)request.getParameter("ITEM_CODE").toString().trim().replace("'", "''") 		+ "'" 
				;
				
				log.info(sql);

				stmtRead = conn.createStatement();
				rs = stmtRead.executeQuery(sql);
				
				ResultSetMetaData rm = rs.getMetaData();

				int indexOf = 0;
				int indexOfFix = 0;
				int targetAssyLevel = -1; 
				int colSeq = 0;
				double sumPrice = 0.000;

				while(rs.next()) {
				    JSONObject tempJson = new JSONObject();

				    // 1. 값 추출 및 전처리
				    String rawFlag = rs.getString("SUB_ASSY_FLAG");
				    boolean isSubAssy = (rawFlag != null && (rawFlag.equalsIgnoreCase("v") || rawFlag.equals("1")));
				    
				    String rawLevel = rs.getString("BOM_LEVEL");
				    // 공백인 경우를 판단하기 위해 trim() 사용
				    boolean isLevelEmpty = (rawLevel == null || rawLevel.trim().isEmpty());
				    int currBomLevel = isLevelEmpty ? -1 : Integer.parseInt(rawLevel.trim());

				    // 2. 기본 데이터 JSON 담기
				    for(int nCount=1 ; nCount <= rm.getColumnCount() ; nCount++) {
				        tempJson.put(rm.getColumnName(nCount), rs.getString(rm.getColumnName(nCount)));
				    }

				    // 3. 하위 품목 단가 0 처리 (공백이거나 레벨이 더 높은 경우)
				    if (targetAssyLevel != -1) {
				        // [수정된 조건] 
				        // 1. 레벨이 공백이거나 (isLevelEmpty)
				        // 2. 레벨이 Sub Assy 레벨보다 큰 경우 (currBomLevel > targetAssyLevel)
				        if (isLevelEmpty || currBomLevel > targetAssyLevel) {
				            tempJson.put("INPUT_UPRICE", "0");
				            tempJson.put("AF_INPUT_UPRICE", "0");
				            tempJson.put("PRICE", 0);
				            tempJson.put("AMOUNT", 0);
				            tempJson.put("CUSTOMER_NAME", "");
				        } 
				        // 레벨이 존재하면서 Sub Assy와 같거나 작아지면 하위 그룹 종료
				        else if (!isLevelEmpty && currBomLevel <= targetAssyLevel) {
				            targetAssyLevel = -1;
				        }
				    }

				    // 4. 새로운 Sub Assy 시작점 기록
				    if (isSubAssy) {
				        // 만약 Sub Assy인데 레벨이 공백이라면 기본값 1 등으로 간주하여 기준 설정
				        targetAssyLevel = (currBomLevel == -1) ? 1 : currBomLevel;
				    }

				    itemList.add(tempJson);

				    // 5. 합산 및 Header 업데이트 로직 (기존 유지)
				    int rsColSeq = rs.getInt("COL_SEQ");
				    if (rsColSeq > 0) {
				        if (colSeq != rsColSeq) {
				            colSeq = rsColSeq;
				            indexOfFix = indexOf;
				            sumPrice = 0.000;
				        } else {
				            // 위에서 0으로 세팅된 값이 있을 경우 0으로 파싱됨
				            double inputPrice = Double.parseDouble(tempJson.get("AF_INPUT_UPRICE").toString());
				            sumPrice += inputPrice;

				            JSONObject targetHeader = (JSONObject) itemList.get(indexOfFix);
				            if ("1".equals(targetHeader.get("PRICE_FLAG"))) {
				                double headerInputPrice = Double.parseDouble(targetHeader.get("AF_INPUT_UPRICE").toString());
				                double needQuantity = Double.parseDouble(targetHeader.get("NEED_QUANTITY").toString());
				                targetHeader.put("PRICE", headerInputPrice + sumPrice);
				                targetHeader.put("AMOUNT", (headerInputPrice + sumPrice) * needQuantity);
				            }
				        }
				    }
				    indexOf++;
				}
			} else if (request.getParameter("SEARCH_GBN") == "1" || request.getParameter("SEARCH_GBN").equals("1")) {

				String sql = "EXEC SP_WSA423_02_LIST2"
				+ "\r\n"  + "@FACTORY_CODE='" 			+ (String)request.getParameter("FACTORY_CODE").toString().trim().replace("'", "''") 		+ "'," 
				+ "\r\n"  + "@ITEM_CODE='" 				+ (String)request.getParameter("ITEM_CODE").toString().trim().replace("'", "''") 			+ "'" 
				;
				
				log.info(sql);

				stmtRead = conn.createStatement();
				rs = stmtRead.executeQuery(sql);
				
				ResultSetMetaData rm = rs.getMetaData();

				while(rs.next())
				{
					JSONObject tempJson = new JSONObject();
					for(int nCount=1 ; nCount <=  rm.getColumnCount() ; nCount++)
					{
						tempJson.put(rm.getColumnName(nCount), rs.getString(rm.getColumnName(nCount)));
					}
					itemList.add(tempJson);
				}
			} else if (request.getParameter("SEARCH_GBN") == "2" || request.getParameter("SEARCH_GBN").equals("2")) {

				String sql = "EXEC SP_WSA423_02_LIST3"
				+ "\r\n"  + "@FACTORY_CODE='" 			+ (String)request.getParameter("FACTORY_CODE").toString().trim().replace("'", "''") 		+ "'," 
				+ "\r\n"  + "@ITEM_CODE='" 				+ (String)request.getParameter("ITEM_CODE").toString().trim().replace("'", "''") 			+ "'" 
				;
				
				log.info(sql);

				stmtRead = conn.createStatement();
				rs = stmtRead.executeQuery(sql);
				
				ResultSetMetaData rm = rs.getMetaData();

				while(rs.next())
				{
					JSONObject tempJson = new JSONObject();
					for(int nCount=1 ; nCount <=  rm.getColumnCount() ; nCount++)
					{
						tempJson.put(rm.getColumnName(nCount), rs.getString(rm.getColumnName(nCount)));
					}
					itemList.add(tempJson);
				}
			}
			
		} catch (Exception e) {
//			throw new ServletException(e);
			log.info(e);
			
			try {if(conn != null){conn.rollback();}} 
			catch (Exception exConn) {}
			
			strSuccess = "false";
			strMsg =  e.toString() ;
			if(strMsg.contains(":") == true){
				String string[] = strMsg.split(":");
				strMsg = string[1];
			}
			
			strMsg = ResponseCode.SYSTEM_ERROR.getMessage() + strMsg;
			
		} finally {
			try {if(rs != null){rs.close();}} catch (Exception exRs) {}
			try {if(stmt != null){stmt.close();}} catch (Exception exStmt) {}
			try {if(stmtRead != null){stmtRead.close();}} catch (Exception exStmt) {}
			try {if(conn != null){conn.close();}} catch (Exception exConn) {}
		}

		returnObject.put("success", strSuccess);
		returnObject.put("message", strMsg);
		returnObject.put("data", itemList);

		response.setContentType("text/html; charset=UTF-8");
        PrintWriter out = response.getWriter();
		out.print(returnObject);
		out.flush();
		out.close();
	}
}
