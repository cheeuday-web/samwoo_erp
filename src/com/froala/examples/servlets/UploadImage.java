package com.froala.examples.servlets;

import java.io.IOException;
import java.util.HashMap;
import java.util.Map;

import javax.servlet.ServletContext;
import javax.servlet.ServletException;
import javax.servlet.annotation.MultipartConfig;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

import com.froala.editor.Image;
import com.google.gson.Gson;

/**
 * Servlet implementation class UploadImage
 */
@WebServlet("/com/froala/examples/servlets/UploadImage")
@MultipartConfig
public class UploadImage extends HttpServlet {
	private static final long serialVersionUID = 1L;

	/**
	 * @see HttpServlet#HttpServlet()
	 */
	public UploadImage() {
		super();
	}

	/**
	 * @see HttpServlet#doPost(HttpServletRequest request, HttpServletResponse
	 *      response)
	 */
	@Override
	protected void doPost(HttpServletRequest request, HttpServletResponse response)
	        throws ServletException, IOException {

	    // web.xml 정의
	    ServletContext sc = this.getServletContext();
	    String fileRoute = sc.getInitParameter("fileRoute") + "froalaImage\\";

	    ResponseData responseData = new ResponseData();

	    // 비동기 업로드 작업
	    new Thread(() -> {
	        try {
	            Map<Object, Object> data = Image.upload(request, fileRoute); // 동기 호출
	            responseData.setReady(data); // 데이터 준비 완료
	        } catch (Exception e) {
	            e.printStackTrace();
	            Map<Object, Object> errorData = new HashMap<>();
	            errorData.put("error", e.toString());
	            responseData.setReady(errorData); // 에러 데이터 준비 완료
	        }
	    }).start();

	    // 대기
	    synchronized (responseData) {
	        while (!responseData.isReady()) {
	            try {
	                responseData.wait(10000); // 최대 10초 대기
	            } catch (InterruptedException e) {
	                e.printStackTrace();
	                break;
	            }
	        }
	    }

	    // 응답 처리
	    String jsonResponseData = new Gson().toJson(responseData.getData());
	    response.setContentType("application/json");
	    response.setCharacterEncoding("UTF-8");
	    response.getWriter().write(jsonResponseData);
	}

	public class ResponseData {
	    private boolean ready = false;
	    private Map<Object, Object> data;

	    public synchronized boolean isReady() {
	        return ready;
	    }

	    public synchronized void setReady(Map<Object, Object> data) {
	        this.data = data;
	        this.ready = true;
	        notifyAll(); // 대기 중인 스레드를 깨운다.
	    }

	    public synchronized Map<Object, Object> getData() {
	        return data;
	    }
	}
}
