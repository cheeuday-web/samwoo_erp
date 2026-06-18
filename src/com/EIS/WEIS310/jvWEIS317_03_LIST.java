package com.EIS.WEIS310;

import java.io.IOException;
import java.io.PrintWriter;
import java.sql.Connection;
import java.sql.ResultSet;
import java.sql.ResultSetMetaData;
import java.sql.Statement;

import javax.naming.Context;
import javax.naming.InitialContext;
import javax.servlet.ServletContext;
import javax.servlet.ServletException;
import javax.servlet.ServletRequest;
import javax.servlet.ServletResponse;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.sql.DataSource;

import org.json.simple.JSONArray;
import org.json.simple.JSONObject;

import com.etc.ResponseCode;

import lombok.extern.log4j.Log4j2;

@Log4j2
@WebServlet("/com/EIS/WEIS310/jvWEIS317_03_LIST")
public class jvWEIS317_03_LIST extends HttpServlet {

    private static final long serialVersionUID = 1L;

    @Override
    public void service(ServletRequest request, ServletResponse response)
            throws ServletException, IOException {

        // 1. 변수 선언
        Connection conn = null;
        Statement stmtRead = null;
        ResultSet rs = null;

        String strMsg = "";
        String strSuccess = "true";
        JSONArray itemList = new JSONArray();
        JSONObject returnObject = new JSONObject();

        try {
            // 2. 데이터소스 연결
            ServletContext sc = this.getServletContext();
            Context initContext = new InitialContext();
            DataSource ds = (DataSource) initContext.lookup(sc.getInitParameter("jdbcRef"));
            conn = ds.getConnection();

            // 3. 요청 인코딩 설정
            request.setCharacterEncoding("UTF-8");

            // 4. 파라미터 추출
            String actGbn = request.getParameter("ACT_GBN") != null ? 
                          request.getParameter("ACT_GBN").toString().trim().replace("'", "''") : "";
            String iyear = request.getParameter("IYEAR") != null ? 
                         request.getParameter("IYEAR").toString().trim().replace("'", "''") : "";
            String imonth = request.getParameter("IMONTH") != null ? 
                          request.getParameter("IMONTH").toString().trim().replace("'", "''") : "";

            // 5. SQL 쿼리 작성
            String sql = "SELECT " +
                       "ACT_GBN, " +
                       "CASE WHEN ACT_GBN = '71' THEN '제조반고정비' WHEN ACT_GBN = '72' THEN '판관반고정비'" +
                       "WHEN ACT_GBN = '81' THEN '제조인건비' WHEN ACT_GBN = '82' THEN '판관비(인건비)' " +
                       "WHEN ACT_GBN = '91' THEN '영업외 수익' WHEN ACT_GBN = '92' THEN '영업외 비용' ELSE '' END AS GBN_NAME, " +
                       "IYEAR, " +
                       "IMONTH, " +
                       "ISNULL(PLANT_CNT, 0) AS PLANT_CNT, " +
                       "ISNULL(PLANT_CAB, 0) AS PLANT_CAB, " +
                       "ISNULL(PLANT_EVC, 0) AS PLANT_EVC, " +
                       "ISNULL(ACT_AMOUNT, 0) AS ACT_AMOUNT, " +
                       "OPMAN_CODE, " +
                       "CONVERT(VARCHAR(14), OPTIME, 112) AS OPTIME, " +
                       "OPMAN_CODE2, " +
                       "CONVERT(VARCHAR(14), OPTIME2, 112) AS OPTIME2 " +
                       "FROM TES902 " +
                       "WHERE IYEAR = '" + iyear + "' " +
                       "AND IMONTH = '" + imonth + "'";

            log.info(sql);

            // 6. 데이터 조회
            stmtRead = conn.createStatement();
            rs = stmtRead.executeQuery(sql);

            // 7. ResultSet → JSONArray 변환
            ResultSetMetaData rm = rs.getMetaData();
            while(rs.next()) {
                JSONObject tempJson = new JSONObject();
                for(int nCount = 1; nCount <= rm.getColumnCount(); nCount++) {
                    tempJson.put(rm.getColumnName(nCount), rs.getString(rm.getColumnName(nCount)));
                }
                itemList.add(tempJson);
            }

        } catch (Exception e) {
            strSuccess = "false";
            strMsg = ResponseCode.SYSTEM_ERROR.getMessage() + e.toString();
            log.error("Error in jvWEIS317_03_LIST", e);

        } finally {
            // 8. 리소스 정리
            try { if(rs != null) rs.close(); } catch (Exception ex) {}
            try { if(stmtRead != null) stmtRead.close(); } catch (Exception ex) {}
            try { if(conn != null) conn.close(); } catch (Exception ex) {}
        }

        // 9. JSON 응답 반환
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
