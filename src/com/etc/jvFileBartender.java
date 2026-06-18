package com.etc;

// BarTender Test
import java.io.*;

import java.io.BufferedInputStream;
import java.io.BufferedOutputStream;
import java.io.File;
import java.io.FileInputStream;
import java.io.IOException;
import java.io.UnsupportedEncodingException;
import java.text.SimpleDateFormat;
import java.util.Calendar;

import javax.servlet.ServletException;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
 
@WebServlet("/com/etc/jvFileBartender")
public class jvFileBartender extends HttpServlet {
	private final String UPLOAD_DIRECTORY = "c:/iPlusERP/download//";
	private final String ZIP_DIRECTORY = "c:/iPlusERP/zip2//";
    
	@Override
    public void doPost(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, UnsupportedEncodingException {
		
		System.out.println("");
		System.out.println("------- jvFileBartenderTest 6.02 ---------");
		
		String s = "";
		
		try {
			String LABEL_NAME = null;	// 출력 대상명
			String LABEL_QTY = null;		// 출력 수
			String OPTION = null;		// 출력 타입
			
			String BARTENDER_LOCATION = null;
			String BARTENDER_LOCATION2 = null;
			String LABEL_LOCATION = null;
			
			// 출력할 대상 라벨 명
			if (request.getParameter("LabelName") != null) {
				LABEL_NAME = (request.getParameter("LabelName")).replaceAll(" ", "");
			}
			
			System.out.print("LABEL_NAME : ");
			System.out.println(LABEL_NAME);
			
			// 라벨 출력 수
			if (request.getParameter("LabelCnt") != null) {
				LABEL_QTY = "/C=" + request.getParameter("LabelCnt");
			}
			
			// 라벨 출력 옵션 (dt: 직접출력 / btd: 바텐더로 출력)
			if (request.getParameter("LabelOption") != null) {
				OPTION = request.getParameter("LabelOption");
			}
			
			if (request.getParameter("BartenderLocation") != null) {
				BARTENDER_LOCATION = request.getParameter("BartenderLocation");
			}
			
			if (request.getParameter("LabelLocation") != null) {
				LABEL_LOCATION = request.getParameter("LabelLocation");
			}
			
			if (BARTENDER_LOCATION.equals("") == true) {
				// 따로 변경하는 바텐더 설치 위치가 없으면 디폴트 값으로 셋팅
				BARTENDER_LOCATION = "C:\\Program Files\\Seagull\\BarTender Suite\\bartend.exe";
				BARTENDER_LOCATION2 = "C:\\Program Files\\Seagull\\BarTender Suite";
			} else {
				// 변경하는 바텐더 설치 위치가 있으면 해당 위치로 값 세팅
				BARTENDER_LOCATION2 = BARTENDER_LOCATION;
				BARTENDER_LOCATION = BARTENDER_LOCATION + "\\bartend.exe";
			}
			
			if (LABEL_LOCATION.equals("") == true) {
				// 따로 변경하는 라벨 파일 위치가 없으면 디폴트 값으로 셋팅
				LABEL_LOCATION = "d:\\docs\\DONGBANG\\bartender\\";
			}
			
			// 최종 라벨 파일 위치는 파일명까지 붙어야한다.
			LABEL_LOCATION += LABEL_NAME;
			
			System.out.println("OPTION -------------------");
			System.out.println(OPTION);
			System.out.println("------------------------------");
			
//			Process oProcess = new ProcessBuilder("cmd", "/c", "C:\\Program Files\\Seagull\\BarTender Suite\\bartend.exe", "d:\\docs\\DONGBANG\\bartender\\갈릭소스-H  속지.btw", "/P").directory(new File("C:\\Program Files\\Seagull\\BarTender Suite")).start();
			if (OPTION.equals("dt")) {
				// 직접 출력 = 바텐더 실행 안함
//				Process oProcess = new ProcessBuilder("cmd", "/c", "C:\\Program Files\\Seagull\\BarTender Suite\\bartend.exe", REAL_LOCATION, "/P", "/X", LABEL_QTY).directory(new File("C:\\Program Files\\Seagull\\BarTender Suite")).start();				
				Process oProcess = new ProcessBuilder("cmd", "/c", BARTENDER_LOCATION, LABEL_LOCATION, "/P", "/X", LABEL_QTY).directory(new File(BARTENDER_LOCATION2)).start();				
			
				BufferedReader stdOut   = new BufferedReader(new InputStreamReader(oProcess.getInputStream()));
			    BufferedReader stdError = new BufferedReader(new InputStreamReader(oProcess.getErrorStream()));
			    while ((s =   stdOut.readLine()) != null) System.out.println(s);
			    while ((s = stdError.readLine()) != null) System.err.println(s);
			    
				System.out.println("");
			} else {
				// 바텐더로 출력 = 바텐더 실행
//				Process oProcess = new ProcessBuilder("cmd", "/c", "C:\\Program Files\\Seagull\\BarTender Suite\\bartend.exe", REAL_LOCATION, "/P", LABEL_QTY).directory(new File("C:\\Program Files\\Seagull\\BarTender Suite")).start();				
				Process oProcess = new ProcessBuilder("cmd", "/c", BARTENDER_LOCATION, LABEL_LOCATION, "/P", LABEL_QTY).directory(new File(BARTENDER_LOCATION2)).start();				

				BufferedReader stdOut   = new BufferedReader(new InputStreamReader(oProcess.getInputStream()));
			    BufferedReader stdError = new BufferedReader(new InputStreamReader(oProcess.getErrorStream()));
			    while ((s =   stdOut.readLine()) != null) System.out.println(s);
			    while ((s = stdError.readLine()) != null) System.err.println(s);
			    
				System.out.println(LABEL_LOCATION);
			}
		} catch (IOException e) {
			
			System.out.println("---------- BarTender Failure --------------");
			e.printStackTrace();
		}
    }
}