package com.EIS.WEIS310;

import java.io.IOException;
import java.io.PrintWriter;
import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;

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
import org.json.simple.parser.JSONParser;

import com.etc.ResponseCode;

import lombok.extern.log4j.Log4j2;

@Log4j2
@WebServlet("/com/EIS/WEIS310/jvWEIS317_03_IUD")
public class jvWEIS317_03_IUD extends HttpServlet {

    private static final long serialVersionUID = 1L;

    @Override
    public void service(ServletRequest request, ServletResponse response)
            throws ServletException, IOException {

        // 1. 변수 선언
        Connection conn = null;
        PreparedStatement stmt = null;

        String strMsg = "";
        String strSuccess = "true";
        JSONObject returnObject = new JSONObject();

        try {
            // 2. 데이터소스 연결
            ServletContext sc = this.getServletContext();
            Context initContext = new InitialContext();
            DataSource ds = (DataSource) initContext.lookup(sc.getInitParameter("jdbcRef"));
            conn = ds.getConnection();

            // 3. 자동 커밋 비활성화 (트랜잭션 처리)
            conn.setAutoCommit(false);
            request.setCharacterEncoding("UTF-8");

            // 4. 요청 데이터 파싱
            String dataStr = request.getParameter("DATA");
            JSONParser parser = new JSONParser();
            Object parsed = parser.parse(dataStr);
            JSONArray dataList = new JSONArray();

            if (parsed instanceof JSONArray) {
                dataList = (JSONArray) parsed;
            } else if (parsed instanceof JSONObject) {
                dataList.add((JSONObject) parsed);
            }

            // 6. INSERT 또는 UPDATE (배치 처리)
            for (Object obj : dataList) {
                JSONObject data = (JSONObject) obj;

                String actGbn = data.get("ACT_GBN").toString().trim();
                String iyear = data.get("IYEAR").toString().trim();
                String imonth = data.get("IMONTH").toString().trim();
                String plantCnt = data.get("PLANT_CNT") != null ? data.get("PLANT_CNT").toString().trim() : "0";
                String plantCab = data.get("PLANT_CAB") != null ? data.get("PLANT_CAB").toString().trim() : "0";
                String plantEvc = data.get("PLANT_EVC") != null ? data.get("PLANT_EVC").toString().trim() : "0";
                String actAmount = data.get("ACT_AMOUNT") != null ? data.get("ACT_AMOUNT").toString().trim() : "0";
                String opmanCode = data.get("OPMAN_CODE").toString().trim();

                // 기존 데이터 확인
                String checkSql = "SELECT COUNT(*) AS CNT FROM TES902 " +
                                "WHERE ACT_GBN = ? AND IYEAR = ? AND IMONTH = ?";

                stmt = conn.prepareStatement(checkSql);
                stmt.setString(1, actGbn);
                stmt.setString(2, iyear);
                stmt.setString(3, imonth);

                ResultSet rs = stmt.executeQuery();
                boolean exists = false;
                if (rs.next()) {
                    exists = rs.getInt("CNT") > 0;
                }
                rs.close();
                stmt.close();

                if (exists) {
                    String updateSql = "UPDATE TES902 SET " +
                                     "PLANT_CNT = ?, " +
                                     "PLANT_CAB = ?, " +
                                     "PLANT_EVC = ?, " +
                                     "ACT_AMOUNT = ?, " +
                                     "OPMAN_CODE2 = ?, " +
                                     "OPTIME2 = CONVERT(VARCHAR(8), GETDATE(), 112) + REPLACE(CONVERT(VARCHAR(8), GETDATE(), 108), ':', '') " +
                                     "WHERE ACT_GBN = ? AND IYEAR = ? AND IMONTH = ?";

                    stmt = conn.prepareStatement(updateSql);
                    stmt.setString(1, plantCnt);
                    stmt.setString(2, plantCab);
                    stmt.setString(3, plantEvc);
                    stmt.setString(4, actAmount);
                    stmt.setString(5, opmanCode);
                    stmt.setString(6, actGbn);
                    stmt.setString(7, iyear);
                    stmt.setString(8, imonth);

                    log.info("UPDATE TES902: ACT_GBN=" + actGbn + ", IYEAR=" + iyear + ", IMONTH=" + imonth);
                } else {
                    String insertSql = "INSERT INTO TES902 " +
                                     "(ACT_GBN, IYEAR, IMONTH, PLANT_CNT, PLANT_CAB, PLANT_EVC, " +
                                     "ACT_AMOUNT, OPMAN_CODE, OPTIME) " +
                                     "VALUES (?, ?, ?, ?, ?, ?, ?, ?, " +
                                     "CONVERT(VARCHAR(8), GETDATE(), 112) + REPLACE(CONVERT(VARCHAR(8), GETDATE(), 108), ':', '')" +
                                     ")";

                    stmt = conn.prepareStatement(insertSql);
                    stmt.setString(1, actGbn);
                    stmt.setString(2, iyear);
                    stmt.setString(3, imonth);
                    stmt.setString(4, plantCnt);
                    stmt.setString(5, plantCab);
                    stmt.setString(6, plantEvc);
                    stmt.setString(7, actAmount);
                    stmt.setString(8, opmanCode);

                    log.info("INSERT TES902: ACT_GBN=" + actGbn + ", IYEAR=" + iyear + ", IMONTH=" + imonth);
                }

                stmt.executeUpdate();
                stmt.close();
            }

            // 8. 커밋
            conn.commit();
            
            strMsg = "저장되었습니다.";

        } catch (Exception e) {
            strSuccess = "false";
            strMsg = ResponseCode.SYSTEM_ERROR.getMessage() + e.toString();
            log.error("Error in jvWEIS317_03_IUD", e);

            try {
                if(conn != null) conn.rollback();
            } catch (Exception ex) {}

        } finally {
            // 9. 리소스 정리
            try { if(stmt != null) stmt.close(); } catch (Exception ex) {}
            try { if(conn != null) conn.close(); } catch (Exception ex) {}
        }

        // 10. JSON 응답 반환
        returnObject.put("success", strSuccess);
        returnObject.put("message", strMsg);

        response.setContentType("text/html; charset=UTF-8");
        PrintWriter out = response.getWriter();
        out.print(returnObject);
        out.flush();
        out.close();
    }
}
