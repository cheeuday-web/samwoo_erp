package com.etc;

import java.io.BufferedInputStream;
import java.io.BufferedOutputStream;
import java.io.File;
import java.io.FileInputStream;
import java.io.IOException;
import java.io.UnsupportedEncodingException;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.ResultSet;
import java.sql.ResultSetMetaData;
import java.sql.Statement;
import java.text.SimpleDateFormat;
import java.util.Calendar;

import javax.servlet.ServletException;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import org.json.simple.JSONObject;
import org.json.simple.JSONArray;

import java.io.BufferedInputStream;
import java.io.BufferedOutputStream;
import java.io.File;
import java.io.FileInputStream;
import java.io.IOException;
import java.io.PrintWriter;
import javax.servlet.GenericServlet;
import javax.servlet.ServletContext;
import javax.servlet.ServletException;
import javax.servlet.ServletRequest;
import javax.servlet.ServletResponse;
import javax.servlet.annotation.WebServlet;

@WebServlet("/com/etc/jvFileDownload")
public class jvFileDownload extends HttpServlet {
	private static final long serialVersionUID = 1L;
	private final String UPLOAD_DIRECTORY = "c:/iPlusERP/download//";
	private final String ZIP_DIRECTORY = "c:/iPlusERP/zip2//";

	@Override
	public void doGet(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, UnsupportedEncodingException {
		
		Connection conn = null;
		Statement stmt = null;
		ResultSet rs = null;

		JSONArray itemList = new JSONArray();
		
		try {	
			
			ServletContext sc = this.getServletContext();
			
			Class.forName(sc.getInitParameter("driver")).newInstance();
			conn = DriverManager.getConnection(
					sc.getInitParameter("url"), //JDBC URL
					sc.getInitParameter("username"),	// DBMS 사용자 아이디
					sc.getInitParameter("password"));	// DBMS 사용자 암호
			stmt = conn.createStatement();
			
			response.setContentType("text/html; charset=UTF-8");
			
			request.setCharacterEncoding("UTF-8"); 

			String fcode = request.getParameter("FileCode");
			String pSecurityNo = request.getParameter("SecurityNo");
	
			String sql = "EXEC SP_WEB_F_IN_101_08_Window_LIST2 '" + fcode + "', '" + pSecurityNo + "'";
			
			System.out.println(sql);

			rs = stmt.executeQuery(sql);
			
		    int rowcount = 0;
			if(rs.next()) {
				rowcount += 1;
	        }   
	        
			if (rowcount > 0) {
				fileDownload(fcode, request, response);
			}
			
		} catch (Exception e) {
			throw new ServletException(e);			
		} finally {
			try {if (rs != null) rs.close();} catch(Exception e) {}
			try {if (stmt != null) stmt.close();} catch(Exception e) {}
			try {if (conn != null) conn.close();} catch(Exception e) {}
		}
	}
	
	private void fileDownload(String fcode, HttpServletRequest request, HttpServletResponse response) {
		try {	
			String fname = null;    
        	String gubun;
        	String filePath = null;
        	String savePath = null;

            String year;
            String month;
        	
            if (request.getParameter("GubunCode") == null && request.getParameter("FileName") == null) {
//            	fcode = fcode + ".zip";
            	gubun = "01";     
            } else if (request.getParameter("GubunCode") != null && request.getParameter("FileName") != null) {   
//            	fcode = fcode + ".zip";
            	fname = request.getParameter("FileName");
        		gubun = request.getParameter("GubunCode");
            } else {
            	fname = request.getParameter("FileName");
            	gubun = "03";
            }
            
            if (gubun.equals("01") || gubun == "01") { // 기본
            	filePath = "wf_ftp_134-81-52265/Docu/";
            	savePath = UPLOAD_DIRECTORY + fcode;

                year =  fcode.substring(2, 6);
                month = fcode.substring(6, 8);
                filePath += year + "/" + month + "/";
            } else if (gubun.equals("02") || gubun == "02") { // 규정/서식 관리
            	filePath = "wf_ftp_134-81-52265/Library/";
            	savePath = UPLOAD_DIRECTORY + fcode;

                year =  fcode.substring(2, 6);
                month = fcode.substring(6, 8);
                filePath += year + "/" + month + "/";
            } else if (gubun.equals("03") || gubun == "03") { // zl압축버전
            	filePath = "wf_ftp_134-81-52265/Library/";
            	savePath = UPLOAD_DIRECTORY + fcode;

                year =  fcode.substring(2, 6);
                month = fcode.substring(6, 8);
                filePath += year + month + "/";
            }
            
            FtpClient2 fdf = new FtpClient2();
//            fdf.connect();
            fdf.login();
            fdf.cd(filePath);
//            fdf.list();
            fdf.get(fcode, "", fcode);           
            fdf.logout();
            
            String zipName = "";
            try {
//            	if (gubun.equals("01")) {
//                	zipName = Zip.decompress(savePath, ZIP_DIRECTORY);
//                } else if (gubun.equals("02")) {
//                	zipName = Zip.decompress2(savePath, ZIP_DIRECTORY, fname);
//                } else if (gubun.equals("03")) {
//                	zipName = ZlibCompression.decompressFile(savePath, ZIP_DIRECTORY, fname);
//                }
            	zipName = ZlibCompression.decompressFile(savePath, ZIP_DIRECTORY, fname, "");
			} catch (Throwable e1) {
				// TODO Auto-generated catch block
				e1.printStackTrace();
			}
            //업로드 경로와 파일이름을 가지고 File인스턴스 생성
            File downloadFile = new File(ZIP_DIRECTORY + zipName);
            
            System.out.println("downloadFile: " + downloadFile);

            //웹브라우저가 파일을 다운로드 받로록 하려면 다음과 같이 컨테츠타입지정
            response.setContentType("application/octet-stream");
            //response.setContentType("application/download; charset=utf-8");         
            response.setContentLength((int)downloadFile.length());//콘텐트 크기 지정
            //Content-Disposition헤더를 이용해서 전송되는 파일의 이름을 명시
            response.setHeader("Content-Disposition", "attachment; filename=\"" + new String(zipName.getBytes("euc-kr"), "ISO-8859-1") + "\"");
            //전송되는 데이터의 인코딩이 바이너리 타입이라는것을 명시
            response.setHeader("Content-Transfer-Encoding","binary");
            response.setHeader("Pragma",  "no-cache;");
            response.setHeader("Expires", "-1;");
 
            BufferedOutputStream bos=null;
            BufferedInputStream bis =null;        
            try {
                bos = new BufferedOutputStream(response.getOutputStream());
                bis = new BufferedInputStream(new FileInputStream(downloadFile));
                
                byte[] buffer1 = new byte[1024];
                int len = -1;
                while((len=bis.read(buffer1)) != -1) {
                    bos.write(buffer1,0,len);            
                }
                //bos.flush();
                
            } catch (IOException e) {
                e.printStackTrace();
            } finally {
                
                if( bis!=null)
                    try { bis.close(); } catch (IOException e) {}                
                if( bos!= null)
                    try { bos.close(); } catch (IOException e) {}       
                
                deleteAllFiles(UPLOAD_DIRECTORY);
                deleteAllFiles(ZIP_DIRECTORY);
            }
			
		} catch (Exception e) {
            System.out.println("--------------------------------------------------------------------------------");
            System.out.println("파일 다운로드 실패 : " + e);
            System.out.println("--------------------------------------------------------------------------------");
            return;
        }
	}
	
	public static void deleteAllFiles(String path) {
		System.out.println(path);
		File file = new File(path);
		// 폴더내 파일을 배열로 가져온다.
		File[] tempFile = file.listFiles();

		if (tempFile.length > 0) {
			for (int i = 0; i < tempFile.length; i++) {
				if (tempFile[i].isFile()) {
					tempFile[i].delete();
				} else {
					// 재귀함수
					deleteAllFiles(tempFile[i].getPath());
				}
				tempFile[i].delete();
			}
			file.delete();
		}
	}
}
