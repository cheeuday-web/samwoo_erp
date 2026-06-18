package com.util;

import java.sql.Connection;

import javax.naming.Context;
import javax.naming.InitialContext;
import javax.servlet.ServletContext;
import javax.sql.DataSource;

import lombok.extern.log4j.Log4j2;

@Log4j2
public class DBConnect {
	public DBConnect() {}

	public Connection getConnection() {
		Connection con = null;		
		try {
	        Context initContext = new InitialContext();
	        DataSource ds = (DataSource) initContext.lookup("java:comp/env/jdbc/iPlusERP");
	        
			con = ds.getConnection();
		} catch(Exception e) {
            log.error("Error occurred: ", e);
		}
		return con;
	}
	
	public Connection getConnection2(ServletContext sc) {
		Connection con = null;		
		try {
	        Context initContext = new InitialContext();
	        DataSource ds = (DataSource) initContext.lookup(sc.getInitParameter("jdbcRef"));
	        
			con = ds.getConnection();
		} catch(Exception e) {
            log.error("Error occurred: ", e);
		}
		return con;
	}
}
