<%@ page contentType="text/html; charset=utf-8" pageEncoding="utf-8" %>
<%@ page import="java.util.*" %>
<%@ page import="com.report.model.SA.WSA510.*" %>
<%@ taglib prefix="c"  uri = "http://java.sun.com/jsp/jstl/core" %>
<%@ taglib prefix="fmt" uri="http://java.sun.com/jsp/jstl/fmt" %>
<%@ page import="java.text.NumberFormat" %>
<jsp:useBean id="dao" class="com.report.service.SA.WSA510.WSA519Service" />

<!DOCTYPE html
  PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
<html xmlns="http://www.w3.org/1999/xhtml">

<head>
  <meta http-equiv="Content-Type" content="text/html; charset=utf-8" />
  <link rel="stylesheet" href="https://use.fontawesome.com/releases/v5.0.13/css/all.css"
    integrity="sha384-DNOHZ68U8hZfKXOrtjWvjxusGo9WQnrNx2sqG0tfsghAvtVlRW3tvkXWZh58N9jp" crossorigin="anonymous">
  <title>품목별 매출원장</title>
  <style type="text/css">
    @import url('https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@300;400;500&display=swap');
s
    body {
      width: 100%;
      height: 100%;
      margin: 0;
      padding: 0;
      font: 12px 'Noto Sans KR', sans-serif, "맑은 고딕", Malgun Gothic, Tahoma;
    }

    * {
      box-sizing: border-box;
      -moz-box-sizing: border-box;
      margin: 0;
      padding: 0;
    }

    .page {
      width: 21cm;
      min-height: 29.7cm;
      padding: 1.2cm;
      margin: 1cm auto;
      border-radius: 5px;
      box-shadow: 0 0 5px rgba(0, 0, 0, 0.1);
    }

    @page {
      size: A4;
      margin: 0mm;
    }

    @media print {

      html,
      body {
        width: 210mm;
        height: 287mm;
      }

      table {
        page-break-inside: auto;
      }

      tr {
        page-break-inside: avoid;
        page-break-after: auto;
      }

      .page {
        padding-top: 0.7cm;
        border: initial;
        min-height: initial;
        border-radius: initial;
        width: initial;
        box-shadow: initial;
        background: initial;
      }
    }


    ul li {
      list-style: none;
    }

    .tit {
      margin-top: 25px;
    }

    .tit h1 {
      text-align: center;
      font-size: 22px;
      position: relative;
      line-height: 10px;
      width: 100%;
      font-weight: 500;
    }

    .tit h2 {
      text-align: left;
      font-size: 12px;
      margin-top: 25px;
      width: 100%;
      font-weight: 500;
      color: blue;
    }


    .tit table {
      width: 32%;
      border-top: 1px solid #333;
      border-right: 1px solid #666;
    }

    .tit th {
      border-left: 1px solid #333;
      border-bottom: 1px solid #333;
      color: #000;
      font-size: 11px;
      background: #ece9e6;
      height: 18px;
      font-weight: 400;
    }

    .tit td {
      border-left: 1px solid #333;
      width: 70px;
      border-bottom: 1px solid #333;
      font-size: 11px;
      height: 50px;
    }

    .base_table {
      margin-top: 10px;
    }

    .base_table table {
      border-collapse: collapse;
      table-layout: fixed;
      border-right: none;
      border-left: none;
      border-right: none;
      border: solid 1px #333;
    }

    .base_table th {
      border-left: 1px solid #666;
      background-color: #dcdcdc;
      border-bottom: 1px solid #666;
      padding: 4px 1px;
      vertical-align: middle;
      letter-spacing: -0.5px;
      font-size: 12px;
      font-weight: 400;
      line-height: 14px;
      color: #000;
      word-break: break-all;
    }

    .base_table td {
      height: 30px;
      border-left: 1px solid #666;
      border-bottom: 1px solid #666;
      font-size: 11px;
      padding: 0px 3px;
      line-height: 30px;
      height: 10px;
      vertical-align: middle;
      overflow: hidden;
      table-layout: fixed;
      color: #000;
      text-align: left;
	  white-space: normal; 
      word-break: break-word;
    }

    .align02 td:nth-child(1),
    .align02 td:nth-child(2),
    .align02 td:nth-child(4),
    .align02 td:nth-child(5) {
      text-align: center;
    }

    .align02 td:nth-child(6),
    .align02 td:nth-child(7),
    .align02 td:nth-child(8),
    .align02 td:nth-child(9) {
      text-align: right;
    }

    .btn button {
      background: #333;
      border: 1px solid #000;
      color: #FFF;
      font-size: 15px;
      padding: 5px 10px;
    }

    .btn a:hover button {
      background: #999;
      border: 1px solid #666;
      color: #FFF;
      font-size: 15px;
      padding: 5px 10px;
    }


    .base_table .hie {
      height: 737px;
    }

    .top_ar {
      display: flex;
    }

    .top_ar div {
      flex: 1;
    }

    .top_ar div .left {
      width: 21%;
      display: inline-block;
      margin-bottom: 3px;
      font-size: 12px;
    }

    .top_ar div .right {
      width: 65%;
      display: inline-block;
      padding-left: 12px;
      font-size: 12px;
    }
    
     @media print {
      .page {
        margin: 0;
        padding-top: 70px;
        border: initial;
        border-radius: initial;
        width: initial;
        min-height: initial;
        box-shadow: initial;
        background: initial;
        page-break-inside: auto; /* ✅ 추가 */
   	/*  page-break-after: auto;   /* ✅ 변경 */ */
        
      }
      
      
        .no-print-page {
    	display: none !important;
  	}
      
    }


      /* 추가된 열 너비 고정 스타일 */
    .base_table td:nth-child(1) { width: 100px; line-height: 20px;}
    .base_table td:nth-child(2) { width: 50px; line-height: 20px;}
    .base_table td:nth-child(3) { width: 230px; line-height: 20px;}
    .base_table td:nth-child(4) { width: 60px; line-height: 20px;}
    .base_table td:nth-child(5) { width: 60px; line-height: 20px;}
    .base_table td:nth-child(6) { width: 100px; line-height: 20px;}
    .base_table td:nth-child(7) { width: 100px; line-height: 20px;}
    .base_table td:nth-child(8) { width: 100px; line-height: 20px;}
    .base_table td:nth-child(9) { width: 110px; line-height: 20px;}
    .base_table td:nth-child(10) { width: 150px; line-height: 20px;}
    
    
      .base_table td:nth-child(10) {
      white-space: normal; /* 줄바꿈 허용 */
      overflow: hidden;
      text-overflow: ellipsis;
    }
    
  </style>
</head>
<%
  ServletContext sc = this.getServletContext(); 
  WSA519Model mainModel = dao.WSA519_01_MainService(request, sc);
  ArrayList<WSA519Model> detailList = dao.WSA519_02_MainService(request, sc);
	
  if (mainModel == null || detailList == null || detailList.size() == 0) {
%>
  <script type="text/javascript">
      alert("데이터가 존재하지 않습니다. <br> 계속 문제가 있을 경우 관리자에게 문의해주세요.");
      self.close();
  </script>
<%
      return;
  }
  int firstPageSize = 19;
  int otherPageSize = 23;
  int totalSize = detailList.size();

  // 첫 페이지 분리 계산
  int firstPageCount = Math.min(firstPageSize, totalSize);
  int remainingCount = totalSize - firstPageCount;
  int otherPages = (int) Math.ceil((double) remainingCount / otherPageSize);
  NumberFormat formatter = NumberFormat.getInstance();

  String FROM_DATE = request.getParameter("FROM_DATE");
  String TO_DATE = request.getParameter("TO_DATE");

%>
   
<%
  /*       return;

    int pageSize = 30;
    int totalSize = detailList.size();
    int totalPages = (int) Math.ceil((double) totalSize / pageSize); */
%>
   <%
  String formattedFromDate = (FROM_DATE != null && FROM_DATE.length() == 8) ? FROM_DATE.substring(0,4) + "-" + FROM_DATE.substring(4,6) + "-" + FROM_DATE.substring(6,8) : FROM_DATE;
  String formattedToDate = (TO_DATE != null && TO_DATE.length() == 8) ? TO_DATE.substring(0,4) + "-" + TO_DATE.substring(4,6) + "-" + TO_DATE.substring(6,8) : TO_DATE;


  String bizNo = mainModel.getBUSINESS_NO();
  String formattedBizNo = "";
  if (bizNo != null && bizNo.trim().length() == 10) {
      formattedBizNo = bizNo.substring(0,3) + "-" + bizNo.substring(3,5) + "-" + bizNo.substring(5);
  } 

%>

<div class="page">

<div class="btn no-print-page">
  <a onclick="print()"><button>인쇄</button></a>
  <a onclick="javascript:self.close()"><button>닫기</button></a>
</div>
  <div class="tit">
    <h1>품목별 매출원장</h1>
  
     <h2>< 조회기간 : <%= formattedFromDate %> ~ <%= formattedToDate %> ></h2>
  </div>
  <div class="base_table">
    <table style="height: 40px; margin-bottom: -1px;">
      <colgroup>
        <col style="width: 100px;"><col style="width: 400px;">
        <col style="width: 100px;"><col style="width: 400px;">
      	</colgroup>
      <tr><th>거래처명</th>
      <td><%=mainModel.getCUSTOMER_NAME()%></td>
      <th>사업자번호</th>
      <td><%= formattedBizNo %></td>
      <tr><th>업태</th>
      <td><%=mainModel.getBUSINESS_STATUS_1()%></td>
      <th>전화번호</th>
      <td><%=mainModel.getTELEPHONE_NO()%></td></tr>
      <tr><th>업종</th>
      <td><%=mainModel.getBUSINESS_ITEM_1()%></td>
      <th>팩스</th>
      <td><%=mainModel.getFACSIMILE_NO()%></td></tr>
      <tr><th>주소</th><td colspan="3"><%=mainModel.getADDRESS()%></td></tr>
    </table>
  </div>
  <div class="base_table align02">
    <table>
      <colgroup>
        <col style="width: 80px;">
        <col style="width: 50px;">
        <col style="width: 230px;">
        <col style="width: 60px;">
        <col style="width: 60px;">
        <col style="width: 100px;">
        <col style="width: 100px;">
        <col style="width: 100px;">
        <col style="width: 110px;">
        <col style="width: 1px;">
      </colgroup>
      <thead>
        <tr>
          <th>일자</th>
          <th>구분</th>
          <th>품목명</th>
          <th>수량</th>
          <th>단가</th>
          <th>공급가액</th><th>매출금액</th>
          <th>수금금액</th>
          <th>잔액</th>
          <th>비고</th>
        </tr>
      </thead>
      <tbody style="<%= (totalSize <= firstPageSize) ? "min-height: 400px;" : "height: 737px;" %>">
<% for (int i = 0; i < firstPageSize; i++) {
     boolean isEmpty = i >= firstPageCount;
     WSA519Model detail = isEmpty ? new WSA519Model() : detailList.get(i);

     String trDateRaw = detail.getTRDATE();
     String trDateFormatted = (trDateRaw != null && trDateRaw.length() == 8)
         ? trDateRaw.substring(0,4) + "." + trDateRaw.substring(4,6) + "." + trDateRaw.substring(6,8)
         : "";

     String remark = detail.getREMARK();
     String displayRemark = (remark != null && remark.startsWith("거래명세표번호:"))
         ? "거래명세표번호<br>: " + remark.substring(8)
         : (remark != null ? remark : "");

     boolean isTotalRow = "월계".equals(detail.getGUBUN());
%>
          <tr>
        
          	   	   <tr style="height: <%= isEmpty ? "38px" : "38px" %>; <%= isTotalRow ? "font-weight:bold; background:#f0f0f0;" : "" %>">
          <td style="height: 32px;"><%= isEmpty ? "" : trDateFormatted %></td>
          <td style="height: 32px;"><%= isEmpty ? "" : detail.getGUBUN() %></td>
          <td style="height: 32px;"><%= isEmpty ? "" : detail.getITEM_NAME() %></td>
          <td style="height: 32px;"><%= isEmpty || ("이월".equals(detail.getGUBUN()) || "수금".equals(detail.getGUBUN()) || "매출".equals(detail.getGUBUN()) || "월계".equals(detail.getGUBUN())) && detail.getQTY() == 0 ? "" : formatter.format(detail.getQTY()) %></td>
          <td style="height: 32px;"><%= isEmpty || ("이월".equals(detail.getGUBUN()) || "수금".equals(detail.getGUBUN()) || "매출".equals(detail.getGUBUN()) || "월계".equals(detail.getGUBUN())) && detail.getUPRICE() == 0 ? "" : formatter.format(detail.getUPRICE()) %></td>
          <td style="height: 32px;"><%= isEmpty || ("이월".equals(detail.getGUBUN()) || "수금".equals(detail.getGUBUN()) || "매출".equals(detail.getGUBUN()) || "월계".equals(detail.getGUBUN())) && detail.getAMT() == 0 ? "" : formatter.format(detail.getAMT()) %></td>
          <td style="height: 32px;"><%= isEmpty || ("이월".equals(detail.getGUBUN()) || "수금".equals(detail.getGUBUN()) || "매출".equals(detail.getGUBUN()) || "월계".equals(detail.getGUBUN())) && detail.getMAECHUL() == 0 ? "" : formatter.format(detail.getMAECHUL()) %></td>
          <td style="height: 32px;"><%= isEmpty || ("이월".equals(detail.getGUBUN()) || "수금".equals(detail.getGUBUN()) || "매출".equals(detail.getGUBUN()) || "월계".equals(detail.getGUBUN())) && detail.getIPGEUM() == 0 ? "" : formatter.format(detail.getIPGEUM()) %></td>
          <td style="height: 32px;"><%= isEmpty || ("이월".equals(detail.getGUBUN()) || "수금".equals(detail.getGUBUN()) || "매출".equals(detail.getGUBUN()) || "월계".equals(detail.getGUBUN())) && detail.getBALANCE() == 0 ? "" : formatter.format(detail.getBALANCE()) %></td>
          <td style="height: 32px;"><div><%= isEmpty ? "" : displayRemark %></div></td>
        </tr>                
        <% } %>
         
        <% for (int i = firstPageCount; i < firstPageSize; i++) { %>
        <% } %>
        
      </tbody>
    </table>
    <div style="margin-top: 5px;">
      <span style="display: inline-block; width: 100%; text-align: right;">삼우전자정밀(주)</span>
    </div> 
  </div>
</div>
<%-- 이후 장들: 헤더 없이 detail 출력만 --%>
<% for (int pg = 0; pg < otherPages; pg++) {
  int start = firstPageCount + pg * otherPageSize;
  int end = Math.min(start + otherPageSize, totalSize); %>
<div class="page">
  <div class="base_table align02">
    <table>
      <thead>
        <tr>
          <th>일자</th>
          <th>구분</th>
          <th>품목명</th>
          <th>수량</th>
          <th>단가</th>
          <th>공급가액</th>
          <th>매출금액</th>
          <th>수금금액</th>
          <th>잔액</th>
          <th>비고</th>
        </tr>
      </thead>
       <tbody class="hie">
        <% for (int i = start; i < start + otherPageSize; i++) {
          boolean isEmpty = i >= end;
          WSA519Model detail = isEmpty ? new WSA519Model() : detailList.get(i);

          String trDateRaw = detail.getTRDATE();
          String trDateFormatted = (trDateRaw != null && trDateRaw.length() == 8)
            ? trDateRaw.substring(0,4) + "." + trDateRaw.substring(4,6) + "." + trDateRaw.substring(6,8)
            : "";

          String remark = detail.getREMARK();
          String displayRemark = "";

          if (remark != null && remark.startsWith("거래명세표번호:")) {
              String number = remark.substring("거래명세표번호:".length());
              displayRemark = "거래명세표번호<br>: " + number;
          } else {
              displayRemark = remark != null ? remark : "";
          }

          boolean isTotalRow = "월계".equals(detail.getGUBUN());
        %>
       	  <tr style="height: 32px; <%= isTotalRow ? "font-weight:bold; background:#f0f0f0;" : "" %>">
          <td style="height: 32px;"><%= isEmpty ? "" : trDateFormatted %></td>
          <td style="height: 32px;"><%= isEmpty ? "" : detail.getGUBUN() %></td>
          <td style="height: 32px;"><%= isEmpty ? "" : detail.getITEM_NAME() %></td>
          <td style="height: 32px;"><%= isEmpty || ("이월".equals(detail.getGUBUN()) || "수금".equals(detail.getGUBUN()) || "매출".equals(detail.getGUBUN()) || "월계".equals(detail.getGUBUN())) && detail.getQTY() == 0 ? "" : formatter.format(detail.getQTY()) %></td>
          <td style="height: 32px;"><%= isEmpty || ("이월".equals(detail.getGUBUN()) || "수금".equals(detail.getGUBUN()) || "매출".equals(detail.getGUBUN()) || "월계".equals(detail.getGUBUN())) && detail.getUPRICE() == 0 ? "" : formatter.format(detail.getUPRICE()) %></td>
          <td style="height: 32px;"><%= isEmpty || ("이월".equals(detail.getGUBUN()) || "수금".equals(detail.getGUBUN()) || "매출".equals(detail.getGUBUN()) || "월계".equals(detail.getGUBUN())) && detail.getAMT() == 0 ? "" : formatter.format(detail.getAMT()) %></td>
          <td style="height: 32px;"><%= isEmpty || ("이월".equals(detail.getGUBUN()) || "수금".equals(detail.getGUBUN()) || "매출".equals(detail.getGUBUN()) || "월계".equals(detail.getGUBUN())) && detail.getMAECHUL() == 0 ? "" : formatter.format(detail.getMAECHUL()) %></td>
          <td style="height: 32px;"><%= isEmpty || ("이월".equals(detail.getGUBUN()) || "수금".equals(detail.getGUBUN()) || "매출".equals(detail.getGUBUN()) || "월계".equals(detail.getGUBUN())) && detail.getIPGEUM() == 0 ? "" : formatter.format(detail.getIPGEUM()) %></td>
          <td style="height: 32px;"><%= isEmpty || ("이월".equals(detail.getGUBUN()) || "수금".equals(detail.getGUBUN()) || "매출".equals(detail.getGUBUN()) || "월계".equals(detail.getGUBUN())) && detail.getBALANCE() == 0 ? "" : formatter.format(detail.getBALANCE()) %></td>
          <td style="height: 32px;"><div><%= isEmpty ? "" : displayRemark %></div></td>
        </tr>                
        <% } %>
      </tbody>
    </table>
    <div style="margin-top: 5px;">
      <span style="display: inline-block; width: 100%; text-align: right;">삼우전자정밀(주)</span>
    </div>
  </div>
</div>
<% } %>
</body>

</html>