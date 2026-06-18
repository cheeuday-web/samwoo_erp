package com.report.service.SA.WSA400;

import java.sql.Connection; 
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.util.ArrayList;

import javax.servlet.ServletContext;
import javax.servlet.ServletRequest;
 
import com.report.model.SA.WSA400.WSA415Model;
import com.util.DBClose;
import com.util.DBConnect;

import lombok.extern.log4j.Log4j2;
 
@Log4j2
public class WSA415Service {
	DBConnect dbconnect = null;
	String sql = "";

	public WSA415Service() {
		dbconnect = new DBConnect();
	}
	

	public ArrayList<WSA415Model> WSA415_01_MainList(ServletRequest request, ServletContext sc, String packingNo, String opman_code) {
		Connection conn = dbconnect.getConnection2(sc);
		PreparedStatement pstmt = null;
		ResultSet rs = null;

		ArrayList<WSA415Model> alist = new ArrayList<WSA415Model>();
		
		try { 
			sql = "EXEC SP_WSA415_REPORT_LIST"
			+ "\r\n"  + "@PACKING_NO='" + packingNo 	+ "'"
			+ "\r\n"  + ",@OPMAN_CODE='" + opman_code 	+ "'"
//			+ "\r\n"  + "@PACKING_NO='" + (String)request.getParameter("PACKING_NO").toString().trim().replace("'", "''") 	+ "'"
			;
			log.info(sql);
			
			pstmt = conn.prepareStatement(sql);
			rs = pstmt.executeQuery();
			
			while (rs.next()) {	
				WSA415Model model = new WSA415Model();		
				
				model.setPACKING_NO(rs.getString("PACKING_NO"));
				model.setPACKING_SEQNO(rs.getString("PACKING_SEQNO"));
				model.setMATERIAL_NAME(rs.getString("MATERIAL_NAME"));
				model.setCUSTOMER_NAME(rs.getString("CUSTOMER_NAME"));
				model.setPACKING_QTY(rs.getInt("PACKING_QTY"));
				model.setMAX_PACKING_SEQNO(rs.getInt("MAX_PACKING_SEQNO"));
				
				alist.add(model);
			}
		}
		catch (Exception e) {
			System.out.println(e.getMessage());
		} finally {
			DBClose.close(conn, pstmt, rs);
		}
		
		return alist;
	}
	
}
