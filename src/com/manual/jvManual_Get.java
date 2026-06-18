package com.manual;

import java.io.IOException;
import java.io.PrintWriter;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.ResultSetMetaData;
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

@WebServlet("/com/manual/jvManual_Get")
public class jvManual_Get extends GenericServlet {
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
      moduleCode = moduleCode == null ? "" : moduleCode.trim();

      if (moduleCode.isEmpty()) {
        httpResponse.setStatus(400);
        writeError(httpResponse, "MODULE_CODE is required");
        return;
      }

      JSONArray itemList = new JSONArray();

      try (Connection conn = DriverManager.getConnection(
          sc.getInitParameter("url"),
          sc.getInitParameter("username"),
          sc.getInitParameter("password"));
          PreparedStatement pstmt = conn.prepareStatement("EXEC SP_WEB_MANUAL_GET ?")) {

        pstmt.setString(1, moduleCode);

        try (ResultSet rs = pstmt.executeQuery()) {
          ResultSetMetaData rm = rs.getMetaData();

          while (rs.next()) {
            JSONObject tempJson = new JSONObject();
            for (int nCount = 1; nCount <= rm.getColumnCount(); nCount++) {
              tempJson.put(rm.getColumnName(nCount), rs.getString(rm.getColumnName(nCount)));
            }
            itemList.add(tempJson);
          }
        }
      }

      PrintWriter out = httpResponse.getWriter();
      out.print(itemList);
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
