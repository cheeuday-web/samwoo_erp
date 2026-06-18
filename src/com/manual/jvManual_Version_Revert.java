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

@WebServlet("/com/manual/jvManual_Version_Revert")
public class jvManual_Version_Revert extends GenericServlet {
  private static final long serialVersionUID = 1L;

  @Override
  public void service(ServletRequest request, ServletResponse response)
      throws ServletException, IOException {
    HttpServletResponse httpResponse = (HttpServletResponse) response;

    try {
      httpResponse.setContentType("application/json; charset=UTF-8");
      request.setCharacterEncoding("UTF-8");

      String versionId = request.getParameter("VERSION_ID");
      String userId = request.getParameter("USR_ID");

      versionId = versionId == null ? "" : versionId.trim();
      userId = userId == null ? "" : userId.trim();

      if (versionId.isEmpty() || userId.isEmpty()) {
        httpResponse.setStatus(400);
        writeError(httpResponse, "VERSION_ID and USR_ID are required");
        return;
      }

      ServletContext sc = this.getServletContext();
      Class.forName(sc.getInitParameter("driver")).newInstance();

      JSONArray result = new JSONArray();

      try (Connection conn = DriverManager.getConnection(
          sc.getInitParameter("url"),
          sc.getInitParameter("username"),
          sc.getInitParameter("password"));
          PreparedStatement pstmt = conn.prepareStatement("EXEC SP_WEB_MANUAL_VERSION_REVERT ?, ?")) {

        pstmt.setString(1, versionId);
        pstmt.setString(2, userId);

        int updated = pstmt.executeUpdate();

        JSONObject status = new JSONObject();
        status.put("UPDATED", String.valueOf(updated));
        result.add(status);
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
