package com.util.domain;

import java.io.IOException;
import java.util.ArrayList;
import java.util.StringTokenizer;
import java.util.regex.Pattern;

import javax.servlet.Filter;
import javax.servlet.FilterChain;
import javax.servlet.FilterConfig;
import javax.servlet.ServletException;
import javax.servlet.ServletRequest;
import javax.servlet.ServletResponse;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import javax.servlet.http.HttpSession;

public class SimpleCORSFilter implements Filter {
    private ArrayList<String> urlList;

    // 도메인(허용할 FQDN) 패턴을 입력하세요.
    private static final Pattern ALLOWED_HOST = Pattern.compile("^(www\\.scm.isamwoo\\.com|scm.isamwoo\\.com)$");
    
    @Override
    public void doFilter(ServletRequest req, ServletResponse res, FilterChain chain) throws IOException, ServletException {
        HttpServletRequest request = (HttpServletRequest) req;
        HttpServletResponse response = (HttpServletResponse) res;
        
        // CORS 헤더는 항상 추가
        response.setHeader("Access-Control-Allow-Origin", "*");
        response.setHeader("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
        response.setHeader("Access-Control-Max-Age", "3600");
        response.setHeader("Access-Control-Allow-Headers", "content-type,x-requested-with");

        // OPTIONS preflight 처리 (세션 체크, Host 체크 등 없이 무조건 OK)
        if ("OPTIONS".equalsIgnoreCase(request.getMethod())) {
            response.setStatus(HttpServletResponse.SC_OK);
            return;
        }

        // 개발 환경에서 Host 체크 우회(127.0.0.1, ::1도 추가)
        String serverName = request.getServerName();
        if ("localhost".equals(serverName) || "127.0.0.1".equals(serverName) || "::1".equals(serverName)) {
            chain.doFilter(request, response);
            return;
        }
        
        if (request instanceof HttpServletRequest) {
            String hostHeader = ((HttpServletRequest) request).getHeader("Host");
            if (hostHeader != null && !ALLOWED_HOST.matcher(hostHeader).matches()) {
                ((HttpServletResponse) response).sendError(HttpServletResponse.SC_FORBIDDEN, "해당 시스템은 IP 접근이 제한 되었습니다.");
                return;
            }
        }

        // URL 검사 및 세션 체크
        String[] url = request.getServletPath().split("/");
        String splitUrl = "/" + url[1] + "/" + url[2];
        if (urlList.contains(splitUrl)) {
            chain.doFilter(request, response);
        } else {
            HttpSession session = request.getSession(false);
            if (session == null || session.getAttribute("isLogOn") == null) {
                response.setStatus(999);
                response.sendRedirect(request.getContextPath() + "/login/sessionClose.jsp");
                return;
            }
            chain.doFilter(request, response);
        }
    }

    @Override
    public void init(FilterConfig config) throws ServletException {
        String urls = config.getInitParameter("excludedUrls");
        StringTokenizer token = new StringTokenizer(urls, ",");
        urlList = new ArrayList<>();

        while (token.hasMoreTokens()) {
            urlList.add(token.nextToken());
        }
    }

    @Override
    public void destroy() {
    }
}
