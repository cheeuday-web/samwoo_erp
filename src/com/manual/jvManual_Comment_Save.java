package com.manual;

import java.io.IOException;
import java.io.PrintWriter;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;

import javax.servlet.GenericServlet;
import javax.servlet.ServletContext;
import javax.servlet.ServletException;
import javax.servlet.ServletRequest;
import javax.servlet.ServletResponse;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServletResponse;

import org.json.simple.JSONArray;
import org.json.simple.JSONObject;

@WebServlet("/com/manual/jvManual_Comment_Save")
public class jvManual_Comment_Save extends GenericServlet {
  private static final long serialVersionUID = 1L;

  @Override
  public void service(ServletRequest request, ServletResponse response)
      throws ServletException, IOException {
    HttpServletResponse httpResponse = (HttpServletResponse) response;

    try {
      httpResponse.setContentType("application/json; charset=UTF-8");
      request.setCharacterEncoding("UTF-8");

      String moduleCode = request.getParameter("MODULE_CODE");
      String commentText = request.getParameter("COMMENT_TEXT");
      String userId = request.getParameter("USR_ID");

      moduleCode = moduleCode == null ? "" : moduleCode.trim();
      commentText = commentText == null ? "" : commentText.trim();
      userId = userId == null ? "" : userId.trim();

      if (moduleCode.isEmpty() || commentText.isEmpty() || userId.isEmpty()) {
        String errorMsg = "MODULE_CODE, COMMENT_TEXT and USR_ID are required";
        httpResponse.setStatus(400);
        writeError(httpResponse, errorMsg);
        return;
      }

      ServletContext sc = this.getServletContext();
      Class.forName(sc.getInitParameter("driver")).newInstance();

      JSONArray result = new JSONArray();
      String baseName = userId;

      try (Connection conn = DriverManager.getConnection(
          sc.getInitParameter("url"),
          sc.getInitParameter("username"),
          sc.getInitParameter("password"))) {
        
        // TIN114에서 employee_no로 base_name 조회
        try (PreparedStatement selectStmt = conn.prepareStatement(
            "SELECT BASE_NAME FROM TIN114 WHERE EMPLOYEE_NO = ?")) {
          selectStmt.setString(1, userId);
          try (ResultSet rs = selectStmt.executeQuery()) {
            if (rs.next()) {
              String name = rs.getString("BASE_NAME");
              if (name != null && !name.trim().isEmpty()) {
                baseName = name;
              }
            }
          }
        }

        // 댓글 저장
        try (PreparedStatement pstmt = conn.prepareStatement("EXEC SP_WEB_MANUAL_COMMENT_SAVE ?, ?, ?, ?")) {
          pstmt.setString(1, moduleCode);
          pstmt.setString(2, commentText);
          pstmt.setString(3, userId);
          pstmt.setString(4, baseName);

          int updated = pstmt.executeUpdate();

          JSONObject status = new JSONObject();
          status.put("success", updated > 0);
          status.put("UPDATED", String.valueOf(updated));
          result.add(status);
        }
      } catch (SQLException sqlEx) {
        throw sqlEx;
      }

      PrintWriter out = httpResponse.getWriter();
      out.print(result);
      out.flush();
    } catch (SQLException e) {
      httpResponse.setStatus(500);
      writeError(httpResponse, "Database error");
    } catch (Exception e) {
      httpResponse.setStatus(500);
      writeError(httpResponse, "Server error");
    }
  }

  private void writeError(ServletResponse response, String message) throws IOException {
    JSONArray result = new JSONArray();
    JSONObject status = new JSONObject();
    status.put("ERROR", message);
    result.add(status);
    PrintWriter out = response.getWriter();
    out.print(result);
    out.flush();
  }
}
