package com.report.service.MA.WMA300;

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

import com.report.model.MA.WMA300.WMA369_MODEL;
import com.util.DBClose;
import com.util.DBConnect;

import lombok.extern.log4j.Log4j2;
import java.sql.DatabaseMetaData;
@Log4j2
public class WMA369_service {
	DBConnect dbconnect = null;
	String sql = "";
	String data;
	
	public WMA369_service() {
		dbconnect = new DBConnect();
	}
	
	public ArrayList<WMA369_MODEL> SP_WMA369_PRT(
			String FACTORY_CODE
			, String ACCOUNT_DATE_FR
			, String ACCOUNT_DATE_TO
			, String INPUT_DATE_FR
			, String INPUT_DATE_TO
			, String CUSTOMER_CODE
			, String PLANT_CODE
			, String WAREHOUSE_CODE
			, String INPUT_GBN
			, ServletContext sc) {
		Connection conn = dbconnect.getConnection2(sc);
		PreparedStatement pstmt = null;
		ResultSet rs = null;

		ArrayList<WMA369_MODEL> alist = new ArrayList<WMA369_MODEL>();
		
		try {
			sql = " EXEC SP_WMA369_03_LIST  " 
					+ "\r\n" + "'" + FACTORY_CODE + "'"
					+ "\r\n" + ", '" + ACCOUNT_DATE_FR + "'"
					+ "\r\n" + ", '" + ACCOUNT_DATE_TO + "'"
					+ "\r\n" + ", '" + INPUT_DATE_FR + "'"
					+ "\r\n" + ", '" + INPUT_DATE_TO + "'"
					+ "\r\n" + ", '" + CUSTOMER_CODE + "'"
					+ "\r\n" + ", '" + PLANT_CODE + "'"
					+ "\r\n" + ", '" + WAREHOUSE_CODE + "'"
					+ "\r\n" + ", '" + INPUT_GBN + "'"
					;
			log.info(sql);
			
            // DatabaseMetaData 객체 가져오기
            DatabaseMetaData metaData = conn.getMetaData();
            System.out.println("Database Product Name: " + metaData.getDatabaseProductName());
            System.out.println("Database Product Version: " + metaData.getDatabaseProductVersion());
            System.out.println("Database URL: " + metaData.getURL());
            System.out.println("Database Username: " + metaData.getUserName());
			pstmt = conn.prepareStatement(sql);
			rs = pstmt.executeQuery();
			
			
			/*
			 * 	private String ORDER_NO;
	private String MATERIAL_CODE;
	private String MATERIAL_NAME;
	private String MATERIAL_SPEC;
	private double SETTLE_QTY;
	private double INPUT_UPRICE;  
	private double SETTLE_PRICE;
	private double TOT_PRICE;
	private double VAT_PRICE; 
			 * 
			 */
			while (rs.next()) {
				WMA369_MODEL model = new WMA369_MODEL();
				model.setORDER_NO(rs.getString("ORDER_NO"));
				model.setMATERIAL_CODE(rs.getString("MATERIAL_CODE"));
				model.setMATERIAL_NAME(rs.getString("MATERIAL_NAME"));
				model.setMATERIAL_SPEC(rs.getString("MATERIAL_SPEC"));
				model.setSETTLE_QTY(rs.getDouble("SETTLE_QTY"));
				model.setSETTLE_UNIT_QTY(rs.getDouble("SETTLE_UNIT_QTY"));
				model.setINPUT_UPRICE(rs.getDouble("INPUT_UPRICE"));
				model.setSETTLE_PRICE(rs.getDouble("SETTLE_PRICE"));
				model.setTOT_PRICE(rs.getDouble("TOT_PRICE"));
				model.setVAT_PRICE(rs.getDouble("VAT_PRICE"));
				model.setCUSTOMER_CODE(rs.getString("CUSTOMER_CODE"));
				model.setCUSTOMER_NAME(rs.getString("CUSTOMER_NAME"));
				model.setINPUT_DATE(rs.getString("INPUT_DATE"));
				alist.add(model);
			}
		} catch (Exception e) {

		} finally {
			DBClose.close(conn, pstmt, rs);
		}
		return alist;
	}
	
}

