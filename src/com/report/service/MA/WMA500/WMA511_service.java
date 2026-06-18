package com.report.service.MA.WMA500;

import java.sql.Connection; 
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.util.ArrayList;
import java.util.Iterator;

import javax.servlet.ServletContext;
import javax.servlet.ServletRequest;

import org.json.simple.JSONArray;
import org.json.simple.JSONObject;
import org.json.simple.JSONValue;
import org.json.simple.parser.JSONParser;

import com.report.model.MA.WMA500.WMA511_MODEL;
import com.util.DBClose;
import com.util.DBConnect;

import lombok.extern.log4j.Log4j2;
 
@Log4j2
public class WMA511_service {
	DBConnect dbconnect = null;
	String sql = "";
	String data;
	
	public WMA511_service() {
		dbconnect = new DBConnect();
	}
	
	public ArrayList<WMA511_MODEL> SP_MA_BARCODE_LIST(String EMPLOYEE_NO, ServletContext sc) {
		Connection conn = dbconnect.getConnection2(sc);
		PreparedStatement pstmt = null;
		ResultSet rs = null;

		ArrayList<WMA511_MODEL> alist = new ArrayList<WMA511_MODEL>();
		
		try {
			sql = " EXEC SP_MA_BARCODE_LIST " + "\r\n" + "'" + EMPLOYEE_NO + "'" ;
			log.info(sql);
			
			
			pstmt = conn.prepareStatement(sql);
			rs = pstmt.executeQuery();
			
			while (rs.next()) {
				WMA511_MODEL model = new WMA511_MODEL();
				log.info(rs.getString("LOT_NO"));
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
			DBClose.close(conn, pstmt, rs);
		}
		return alist;
	}
	
}

