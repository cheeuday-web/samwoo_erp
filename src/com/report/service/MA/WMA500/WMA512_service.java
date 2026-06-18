package com.report.service.MA.WMA500;

import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.util.ArrayList;

import javax.servlet.ServletContext;
import javax.servlet.ServletRequest;

import com.report.model.MA.WMA500.WMA512_MODEL;
import com.util.DBClose;
import com.util.DBConnect;

import lombok.extern.log4j.Log4j2;

@Log4j2
public class WMA512_service {
	DBConnect dbconnect = null;
	String sql = "";

	public WMA512_service() {
		dbconnect = new DBConnect();
	}
	
	public ArrayList<WMA512_MODEL> SP_MA_BARCODE_LIST(String EMPLOYEE_NO, ServletContext sc) {
		Connection con = dbconnect.getConnection2(sc);
		PreparedStatement pstmt = null;
		ResultSet rs = null;

		ArrayList<WMA512_MODEL> alist = new ArrayList<WMA512_MODEL>();

		try {
			sql = " EXEC SP_MA_BARCODE_LIST '" + EMPLOYEE_NO + "'" ;

			pstmt = con.prepareStatement(sql);
			rs = pstmt.executeQuery();
			
			while (rs.next()) {
				WMA512_MODEL model = new WMA512_MODEL();
				model.setLOT_NO(rs.getString("LOT_NO"));
				model.setMATERIAL_NAME(rs.getString("MATERIAL_NAME"));
				model.setMATERIAL_SPEC(rs.getString("MATERIAL_SPEC"));
				model.setLOT_QTY(rs.getInt("LOT_QTY"));
				model.setLOT_SEQ(rs.getString("LOT_SEQ"));
				model.setSERIAL_NO(rs.getString("SERIAL_NO"));

				model.setMANUFACTORY_CUSTOMER_NAME(rs.getString("MANUFACTORY_CUSTOMER_NAME"));
				model.setMANUFACTORY(rs.getString("MANUFACTORY"));
				model.setBIGO(rs.getString("BIGO"));
				model.setIN_BOX_QTY(rs.getInt("IN_BOX_QTY"));
				model.setMATERIAL_SPEC(rs.getString("MATERIAL_SPEC"));				
				alist.add(model);
			}
		} catch (Exception e) {
		} finally {
			DBClose.close(con, pstmt, rs);
		}
		return alist;
	}	
}

