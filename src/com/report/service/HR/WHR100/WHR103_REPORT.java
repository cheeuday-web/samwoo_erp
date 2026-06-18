package com.report.service.HR.WHR100;

import java.sql.Connection; 
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.util.ArrayList;

import javax.servlet.ServletContext;
import javax.servlet.ServletRequest;

import com.util.DBClose;
import com.util.DBConnect;

import com.report.model.HR.WHR100.WHR103_MODEL;

public class WHR103_REPORT {
	DBConnect dbconnect = null;
	String sql = "";

	public WHR103_REPORT() {
		dbconnect = new DBConnect();
	}
   
   public ArrayList<WHR103_MODEL> SP_WHR103_01_RPT(ServletRequest request, ServletContext sc){
	   	Connection conn = dbconnect.getConnection2(sc);
		PreparedStatement pstmt = null;
		ResultSet rs = null;

		ArrayList<WHR103_MODEL> alist = new ArrayList<WHR103_MODEL>();

      try {
         sql = "EXEC SP_WHR103_01_RPT" 
		+ "\r\n"  + "@FACTORY_CODE='" 	+ (String)request.getParameter("FACTORY_CODE").toString().trim().replace("'", "''") + "'," 
		+ "\r\n"  + "@EMPLOYEE_NO='" 	+ (String)request.getParameter("EMPLOYEE_NO").toString().trim().replace("'", "''") 	+ "'," 
		+ "\r\n"  + "@CER_GBN='" 		+ (String)request.getParameter("CER_GBN").toString().trim().replace("'", "''") 		+ "'," 
		+ "\r\n"  + "@CER_NO='" 		+ (String)request.getParameter("CER_NO").toString().trim().replace("'", "''") 		+ "'," 
		+ "\r\n"  + "@OPMAN_CODE='" 	+ (String)request.getParameter("OPMAN_CODE").toString().trim().replace("'", "''") 	+ "'" 
		;
         
         System.out.println(sql);
         pstmt = conn.prepareStatement(sql);
         rs = pstmt.executeQuery();
         
         while (rs.next()) {
            WHR103_MODEL MODEL = new WHR103_MODEL();
            MODEL.setEMPLOYEE_NAME(rs.getString("EMPLOYEE_NAME"));
            
            String IDENTIFICATION_NO = rs.getString("IDENTIFICATION_NO");
            if (!IDENTIFICATION_NO.equals("")) {
               IDENTIFICATION_NO = IDENTIFICATION_NO.substring(0, 6) + "-" + IDENTIFICATION_NO.substring(6, 13);
            }
            MODEL.setIDENTIFICATION_NO(IDENTIFICATION_NO);
            
            MODEL.setADDRESS(rs.getString("ADDRESS"));
            MODEL.setDEPARTMENT_NAME(rs.getString("DEPARTMENT_NAME"));
            MODEL.setLEVEL_NAME(rs.getString("LEVEL_NAME"));
            
            String DATE_FROM = rs.getString("DATE_FROM");
            String DATE_TO = rs.getString("DATE_TO");
            String WORK_CONTRACT_DATE = DATE_FROM + " ~ " + DATE_TO;
            MODEL.setWORK_CONTRACT_DATE(WORK_CONTRACT_DATE);
            
            MODEL.setCER_USE(rs.getString("CER_USE"));
            MODEL.setCER_PLACE(rs.getString("CER_PLACE"));
            
            String CER_DATE = rs.getString("CER_DATE");
            if (!CER_DATE.equals("")) {
               CER_DATE = CER_DATE.substring(0, 4) + "년 " + CER_DATE.substring(4, 6) + "월 " + CER_DATE.substring(6, 8) + "일";
            }
            MODEL.setCER_DATE(CER_DATE);
            
            String CERNO = rs.getString("CER_NO");
            if (!CERNO.equals("")) {
               CERNO = " 제 " + CERNO.substring(0, 8) + "-" + CERNO.substring(10, 12) + "호";
            }
            MODEL.setCER_NO(CERNO);
            MODEL.setFACTORY_NAME(rs.getString("FACTORY_NAME"));
            MODEL.setFACTORY_ADDRESS(rs.getString("FACTORY_ADDRESS"));
            MODEL.setPRESIDENT_NAME(rs.getString("PRESIDENT_NAME"));
            
            alist.add(MODEL);
            
         }
      } catch (Exception e) {

      } finally {
         DBClose.close(conn, pstmt, rs);
      }
      return alist;
   }
   
}