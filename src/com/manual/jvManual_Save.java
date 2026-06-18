package com.manual;

import java.io.IOException;
import java.io.PrintWriter;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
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

@WebServlet("/com/manual/jvManual_Save")
public class jvManual_Save extends GenericServlet {
  private static final long serialVersionUID = 1L;

  @Override
  public void service(ServletRequest request, ServletResponse response)
      throws ServletException, IOException {
    try {
      HttpServletResponse httpResponse = (HttpServletResponse) response;

      httpResponse.setContentType("application/json; charset=UTF-8");
      request.setCharacterEncoding("UTF-8");

      ServletContext sc = this.getServletContext();

      Class.forName(sc.getInitParameter("driver")).newInstance();
      String moduleCode = request.getParameter("MODULE_CODE");
      String title = request.getParameter("TITLE");
      String contentHtml = request.getParameter("CONTENT_HTML");
      String userId = request.getParameter("USR_ID");

      moduleCode = moduleCode == null ? "" : moduleCode.trim();
      title = title == null ? "" : title.trim();
      userId = userId == null ? "" : userId.trim();

      if (moduleCode.isEmpty() || userId.isEmpty()) {
        String errorMsg = "MODULE_CODE and USR_ID are required";
        httpResponse.setStatus(400);
        writeError(httpResponse, errorMsg);
        return;
      }

      JSONArray result = new JSONArray();

      try (Connection conn = DriverManager.getConnection(
          sc.getInitParameter("url"),
          sc.getInitParameter("username"),
          sc.getInitParameter("password"));
          PreparedStatement pstmt = conn.prepareStatement("EXEC SP_WEB_MANUAL_SAVE ?, ?, ?, ?")) {

        pstmt.setString(1, moduleCode);
        pstmt.setString(2, title);
        pstmt.setString(3, contentHtml);
        pstmt.setString(4, userId);

        int updated = pstmt.executeUpdate();

        JSONObject status = new JSONObject();
        status.put("success", updated > 0);
        status.put("UPDATED", String.valueOf(updated));
        result.add(status);
      } catch (SQLException sqlEx) {
        throw sqlEx;
      }

      PrintWriter out = httpResponse.getWriter();
      out.print(result);
      out.flush();
    } catch (SQLException e) {
      HttpServletResponse httpResponse = (HttpServletResponse) response;
      httpResponse.setStatus(500);
      writeError(httpResponse, "Database error");
    } catch (Exception e) {
      HttpServletResponse httpResponse = (HttpServletResponse) response;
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
