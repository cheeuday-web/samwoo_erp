<%@ page contentType="text/html; charset=utf-8" pageEncoding="utf-8" %>
<%@ page import="java.util.*" %>
<%@ page import="com.report.model.SA.WSA300.*" %>
<%@ taglib prefix="c"  uri = "http://java.sun.com/jsp/jstl/core" %>
<%@ taglib prefix="fmt" uri="http://java.sun.com/jsp/jstl/fmt" %>
<jsp:useBean id="dao" class="com.report.service.SA.WSA300.WSA311Service" />

<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
<html xmlns="http://www.w3.org/1999/xhtml">
<head>
  <meta http-equiv="Content-Type" content="text/html; charset=utf-8" />
    <link rel="stylesheet" href="../../resources/css/report.css" />
    <script src="../../resources/js/report.js"></script>
  <title>거래명세서</title>
  <style type="text/css">
     @import url('https://fonts.googleapis.com/css2?family=Nanum+Myeongjo:wght@700&display=swap');

    /* 용지 기본 설정 */
    @page { size: A4; margin: 0; }
    * { box-sizing: border-box; -moz-box-sizing: border-box; margin: 0; padding: 0; }
    body { width: 100%; height: 100%; font-family: "굴림", Malgun Gothic; font-size: 12px; background-color: #eee; }

    /* 페이지와 구역 나눔 */
    .page {
      width: 21cm;
      height: 29.7cm;
      margin: 1cm auto;
      background: #fff;
      display: flex;
      flex-direction: column;
      padding: 1cm;
      box-shadow: 0 0 5px rgba(0,0,0,0.1);
    }

    .section-wrapper {
      width: 100%;
      height: 50%;
      position: relative;
      overflow: hidden;
    }

    .base_table table, .base_table_blue table { border-collapse: collapse; table-layout: fixed; width: 100%; }
    .base_table th, .base_table td { border: 1px solid transparent; font-size: 12px; }
    .base_table04 th, .base_table04 td { border: 1px solid transparent; text-align: center; }
    .red { color: #a92424; }
    .blue { color: #2116ff; }
    
   .text-limit-2lines {
  font-size: 12px;
  line-height: 1.4em;       /* 줄 간격을 적당히 줄임 (1.4 ~ 1.5 권장) */
  max-height: 2.8em;        /* line-height(1.4) * 2줄 = 2.8em (정확히 일치) */
  display: -webkit-box;
  -webkit-line-clamp: 2;    /* 2줄까지만 표시 */
  -webkit-box-orient: vertical;
  overflow: hidden;
  text-overflow: ellipsis;  /* 두 줄이 넘어가면 ... 처리 */
  word-break: break-all;    /* 한글/영문 섞여도 단어 단위가 아닌 글자 단위로 줄바꿈 */
}

     @media print {
      .page {
        margin: 0;
        border: initial;
        border-radius: initial;
        width: initial;
        min-height: initial;
        box-shadow: initial;
        background: initial;
        page-break-after: always;
       padding: 1cm 1cm 0.5cm 0.8cm !important;
      }
      
      	.no-print-page {
		display: none;
	}
    }
  </style>
</head>

<body>
<div class="btn no-print-page" style="text-align: center;margin-top: 10px;"> 
	 <a onclick="printDiv('printableArea')"><button>인쇄</button></a>
     <a onclick="javascript:self.close()"><button>닫기</button></a>
</div>
<%
    ServletContext sc = this.getServletContext(); 
	  ArrayList<WSA311Model> detailList = dao.WSA311_02_DetailList(request, sc);
    
    if (detailList == null || detailList.size() == 0) {
%>
    <script type="text/javascript">alert("데이터가 없습니다."); self.close();</script>
<%
        return;
    }

    int pageSize = 11;
    int totalSize = detailList.size();
    int totalPages = (int) Math.ceil((double) totalSize / pageSize);
    WSA311Model WSA311_MODEL = detailList.get(0);

    for(int i = 0; i < totalPages; i++) {
        int startIdx = i * pageSize;
        int endIdx = Math.min((i + 1) * pageSize, totalSize);
        int remainingRows = pageSize - (endIdx - startIdx);
        
        // [수정] row 변수를 j 루프 밖에서 선언하여 하단 영역에서도 참조 가능하게 함
        WSA311Model row = null; 
%>

<div class="page">
    <% if (i == 0) { %>
<!--      <div class="btn no-print-page" style="text-align: center;margin-top: 10px;"> 
	 <a onclick="printDiv('printableArea')"><button>인쇄</button></a>
     <a onclick="javascript:self.close()"><button>닫기</button></a>
</div> --%> -->
    <% } %>

     <div class="section-wrapper" style="border-bottom: 1px dashed transparent;">
        <div class="base_table04 mg_1p clear">
            <h2 class="red" style="text-align:center; padding: 10px 0; visibility: hidden;">거 래 명 세 서 (공급자용)</h2>
            <table>
                <colgroup><col width="300"><col width="*"></colgroup>
                <tr>
                    <td style="text-align: left; vertical-align: top; font-size: 12px; font-weight: bold; padding-top: 0px; line-height: 1.4;">
                        <div style="position: relative; top: -6px; left: 90px; line-height: 1.6;"> <%=WSA311_MODEL.getCUSTOMER_NAME() %><br/>
                            <span style="font-size: 12px;">
                                <%=WSA311_MODEL.getTRANS_DATE() %>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<%=WSA311_MODEL.getBUSINESS_NO() %>
                            </span>
                        </div>
                    </td>
                </tr>
            </table>
        </div>

        <div class="base_table wt01" style="margin-top:10px;">
            <table>
                <colgroup>
                    <col style="width: 30px;"><col style="width: 120px;"><col style="width: 20px;">
                    <col style="width: 40px;"><col style="width: 60px;"><col style="width: 60px;">
                </colgroup>
                <thead>
                    <tr class="red" style= "visibility: hidden;"><th>품목코드</th><th>품목명</th><th>단위</th><th>수량</th><th>단가</th><th>금액</th></tr>
                </thead>
                <tbody>
                <% 
            	int sumOrderQty = 0;
	    		long sumOrderAmount = 0;
	    		long sumVat= 0;
	    		long sumOrderTotalAmount = 0;
                
                
                for(int j = startIdx; j < endIdx; j++) { 
                    row = detailList.get(j); 
                    
                    sumOrderQty += row.getORDER_QTY(); // 총 수량
      				sumOrderAmount +=  row.getORDER_AMOUNT(); // 총 금액
      				sumVat += row.getVAT_AMOUNT();
      				
      				sumOrderTotalAmount = sumOrderAmount + sumVat;
                    
                    %>
                <tr style="height: 25px;">
                    <td style="text-align:center; padding: 5px;"><%= row.getITEM_CODE() %></td>
                    <td style="padding: 5px;"><div class="text-limit-2lines" style="line-height: 1em;"><%= row.getMATERIAL_NAME() %></div></td>
                    <td style="padding: 5px; text-align: center;"><%= row.getDIVIDED() %></td>
                    <td style="text-align:right; padding-right: 8px;"><fmt:formatNumber value="<%= row.getORDER_QTY() %>" pattern="#,###" /></td>
                    <td style="text-align:right; padding-right: 8px;"><fmt:formatNumber value="<%= row.getORDER_PRICE() %>" pattern="#,###" /></td>
                    <td style="text-align:right; padding-right: 8px;"><fmt:formatNumber value="<%= row.getORDER_AMOUNT() %>" pattern="#,###" /></td>
                </tr>
                <% } %>
                <% for (int q = 0; q < remainingRows; q++) { %>
                <tr style="height: 35px;"><td></td><td></td><td></td><td></td><td></td><td></td></tr>
                <% } %>
                </tbody>
            </table>
        </div>

        <div class="base_table wt02" style="position: absolute; bottom: 40px; width: 100%; <%= (i == totalPages - 1) ? "" : "visibility:hidden;" %>">
            <table style="border: none;">
                <colgroup>
                    <col style="width: 50px;"><col style="width: 85px;"><col style="width: 40px;"><col style="width: 80px;">
                    <col style="width: 50px;"><col style="width: 80px;"><col style="width: 40px;"><col style="width: 60px;">
                    <col style="width: 35px;"><col style="width: 35px;"><col style="width: 35px;"><col style="width: 35px;"><col style="width: 35px;">
                </colgroup>
                     <tbody>
    <tr style="line-height: 1.2;">
        <td colspan="7" style="border: none; visibility: hidden;">(중간합계)</td>
        <td style="border: none; text-align: left; padding: 2px 5px; font-size: 13px;">
             <fmt:formatNumber value="<%= row != null ? row.getSUM_ORDER_QTY() : 0 %>" pattern="#,###" />
           
        </td>
        <td colspan="5" style="border: none; text-align: right; padding: 2px 5px; font-size: 13px;">
             <fmt:formatNumber value="<%= row != null ? row.getSUM_ORDER_TOTAL_AMOUNT() : 0 %>" pattern="#,###" />
        </td>
    </tr>
    
    <tr style="line-height: 1;">
        <th style="border: none; visibility: hidden;">매출액</th>
        <td style="border: none; text-align: right; padding: 2px 5px; font-size: 12px;">
          <fmt:formatNumber value="<%= row != null ? row.getSUM_ORDER_TOTAL_AMOUNT() : 0 %>" pattern="#,###" />
        </td>
        <th style="border: none; visibility: hidden;">전잔금</th><td style="border: none;"></td>
        <th colspan="4" style="border: none; visibility: hidden;">위와 같이 납품하나이다.</th>
        <th style="border: none; visibility: hidden;">담당</th><th style="border: none; visibility: hidden;">과장</th>
        <th style="border: none; visibility: hidden;">부장</th><th style="border: none; visibility: hidden;">이사</th><th style="border: none; visibility: hidden;">사장</th>
    </tr>

    <tr style="line-height: 1;">
        <th style="border: none; visibility: hidden;">세액</th>
        <td style="border: none; text-align: right; padding: 2px 5px; font-size: 12px;">
            <fmt:formatNumber value="<%= row != null ? row.getVAT_AMOUNT() : 0 %>" pattern="#,###" />
          
        </td>
        <th style="border: none; visibility: hidden;">당일계</th><td style="border: none;"></td>
        <th rowspan="2" style="border: none; visibility: hidden; vertical-align: middle;">차량/배송</th>
        <td rowspan="2" style="border: none;"></td>
        <th rowspan="2" style="border: none; visibility: hidden; vertical-align: middle;">인수자</th>
        <td rowspan="2" style="border: none; visibility: hidden; vertical-align: bottom;">(인)</td>
        <td rowspan="2" colspan="5" style="border: none; height: 30px;"></td> 
    </tr>

    <tr style="line-height: 1;">
        <th style="border: none; visibility: hidden;">합계</th>
        <td style="border: none; text-align: right; padding: 0px 5px; font-size: 12px;">
           <fmt:formatNumber value="<%= row != null ? row.getSUM() : 0 %>" pattern="#,###" />
           
        </td>
        <th style="border: none; visibility: hidden;">총계</th><td style="border: none;"></td>
    </tr>
</tbody>
            </table>
        </div>
    </div>

    <div class="section-wrapper">
        <div class="base_table04_blue mg_1p clear">
            <h2 class="blue" style="text-align:center; padding: 10px 0; margin-top: 20px; visibility: hidden;">거 래 명 세 서 (공급받는자용)</h2>
            <table>
                <colgroup><col width="300"><col width="*"></colgroup>
                <tr>
                    <td style="text-align: left; vertical-align: bottom; font-size: 12px; font-weight: bold;">
                     <!--  <div style="position: relative; top: -18px; left: 40px; line-height: 1.6;"> -->
                      <div style="position: relative; top: -30px; left: 90px; line-height: 1.6;">
                        <%=WSA311_MODEL.getCUSTOMER_NAME() %><br/>
                        <%=WSA311_MODEL.getTRANS_DATE() %>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<%=WSA311_MODEL.getBUSINESS_NO() %>
                       </div>
                    </td>
                </tr>
            </table>
        </div>

       <div class="base_table_blue wt03" style="margin-top: -20px;">
            <table>
                <colgroup>
                    <col style="width: 40px;"><col style="width: 160px;"><col style="width: 20px;">
                    <col style="width: 40px;"><col style="width: 60px;"><col style="width: 60px;">
                </colgroup>
                <thead>
                    <tr class="blue" style= "visibility: hidden;"><th>코드</th><th>품목명</th><th>단위</th><th>수량</th><th>단가</th><th>금액</th></tr>
                </thead>
                <tbody>
                    <% for(int j = startIdx; j < endIdx; j++) { 
                        row = detailList.get(j); %>
                    <tr style="height: 25px;">
                         <td style="text-align:center; padding: 5px;"><%= row.getITEM_CODE() %></td>
                         <td style="padding: 5px;"><div class="text-limit-2lines"><%= row.getMATERIAL_NAME() %></div></td>
                        <td><%= row.getDIVIDED() %></td>
                        <td style="text-align:right;"><fmt:formatNumber value="<%= row.getORDER_QTY() %>" pattern="#,###" /></td>
                        <td style="text-align:right;"><fmt:formatNumber value="<%= row.getORDER_PRICE() %>" pattern="#,###" /></td>
                        <td style="text-align:right;"><fmt:formatNumber value="<%= row.getORDER_AMOUNT() %>" pattern="#,###" /></td>
                    </tr>
                    <% } %>
                    <% for (int q = 0; q < remainingRows; q++) { %>
                    <tr style="height: 20px;"><td></td><td></td><td></td><td></td><td></td><td></td></tr>
                    <% } %>
                </tbody>
            </table>
        </div>

        <div class="base_table wt02" style="position: absolute; bottom: 50px; width: 100%; <%= (i == totalPages - 1) ? "" : "visibility:hidden; " %>">
            <table style="border: none;">
                <colgroup>
                    <col style="width: 50px;"><col style="width: 85px;"><col style="width: 40px;"><col style="width: 80px;">
                    <col style="width: 50px;"><col style="width: 80px;"><col style="width: 40px;"><col style="width: 60px;">
                    <col style="width: 35px;"><col style="width: 35px;"><col style="width: 35px;"><col style="width: 35px;"><col style="width: 35px;">
                </colgroup>
              <tbody>
    <tr style="line-height: 1.2;">
        <td colspan="7" style="border: none; visibility: hidden;">(중간합계)</td>
        <td style="border: none; text-align: center; padding: 2px 5px; font-size: 13px;">
             <fmt:formatNumber value="<%= row != null ? row.getSUM_ORDER_QTY() : 0 %>" pattern="#,###" />
        </td>
        <td colspan="5" style="border: none; text-align: right; padding: 2px 5px; font-size: 13px;">
              <fmt:formatNumber value="<%= row != null ? row.getSUM_ORDER_TOTAL_AMOUNT() : 0 %>" pattern="#,###" />
        </td>
    </tr>
    
    <tr style="line-height: 1;">
        <th style="border: none; visibility: hidden;">매출액</th>
        <td style="border: none; text-align: right; padding: 2px 5px; font-size: 12px;">
             <fmt:formatNumber value="<%= row != null ? row.getSUM_ORDER_TOTAL_AMOUNT() : 0 %>" pattern="#,###" />
        </td>
        <th style="border: none; visibility: hidden;">전잔금</th><td style="border: none;"></td>
        <th colspan="4" style="border: none; visibility: hidden;">위와 같이 납품하나이다.</th>
        <th style="border: none; visibility: hidden;">담당</th><th style="border: none; visibility: hidden;">과장</th>
        <th style="border: none; visibility: hidden;">부장</th><th style="border: none; visibility: hidden;">이사</th><th style="border: none; visibility: hidden;">사장</th>
    </tr>

    <tr style="line-height: 1;">
        <th style="border: none; visibility: hidden;">세액</th>
        <td style="border: none; text-align: right; padding: 2px 5px; font-size: 12px;">
             <fmt:formatNumber value="<%= row != null ? row.getVAT_AMOUNT() : 0 %>" pattern="#,###" />
        </td>
        <th style="border: none; visibility: hidden;">당일계</th><td style="border: none;"></td>
        <th rowspan="2" style="border: none; visibility: hidden; vertical-align: middle;">차량/배송</th>
        <td rowspan="2" style="border: none;"></td>
        <th rowspan="2" style="border: none; visibility: hidden; vertical-align: middle;">인수자</th>
        <td rowspan="2" style="border: none; visibility: hidden; vertical-align: bottom;">(인)</td>
        <td rowspan="2" colspan="5" style="border: none; height: 30px;"></td> 
    </tr>

    <tr style="line-height: 1;">
        <th style="border: none; visibility: hidden;">합계</th>
        <td style="border: none; text-align: right; padding: 0px 5px; font-size: 12px;">
            <fmt:formatNumber value="<%= row != null ? row.getSUM() : 0 %>" pattern="#,###" />
        </td>
        <th style="border: none; visibility: hidden;">총계</th><td style="border: none;"></td>
    </tr>
</tbody>
            </table>
        </div>
    </div>
</div>
<% } %>
</body>
</html>