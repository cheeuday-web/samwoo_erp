<%@ page contentType="text/html; charset=utf-8" pageEncoding="utf-8" %>
<%@ page import="java.util.*" %>
<%@ page import="com.report.model.SA.WSA300.*" %>
<%@ taglib prefix="c"  uri = "http://java.sun.com/jsp/jstl/core" %>
<%@ taglib prefix="fmt" uri="http://java.sun.com/jsp/jstl/fmt" %>
<jsp:useBean id="dao" class="com.report.service.SA.WSA300.WSA311Service" />
<!DOCTYPE html
  PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
<html xmlns="http://www.w3.org/1999/xhtml">

<head>
  <meta http-equiv="Content-Type" content="text/html; charset=utf-8" />
  <link rel="stylesheet" href="../../resources/css/report.css" />
  <script src="../../resources/js/report.js"></script>
  <title>거래명세서</title>

  <style type="text/css">
    @import url('https://fonts.googleapis.com/css2?family=Nanum+Myeongjo:wght@700&display=swap');

    body {
      width: 100%;
      height: 100%;
      margin: 0;
      padding: 0;
      font:  "굴림", Malgun Gothic, Tahoma;
      font-size: 12px;
    }

    * {
      box-sizing: border-box;
      -moz-box-sizing: border-box;
      margin: 0;
      padding: 0;

    }
s
    ul li {
      list-style: none;
    }

    .clear {
      clear: both;
    }

    .base_table table,  .base_table_blue table {
      border-collapse: collapse;
      table-layout: fixed;
      margin-bottom: 0px;
      width: 100%;
    }

    .base_table04 table, .base_table04_blue table{
      border-collapse: collapse;
      table-layout: fixed;
      margin-bottom: 4px;
    }

    .base_table table {
      border: 1px solid #c36f6f;
    }


    .base_table_blue table {
      border: 1px solid #2116ff !important;
    }


    .base_table th,.base_table_blue th {
      border-bottom: 1px solid #c36f6f;
      padding: 0px;
      text-align: center;
      vertical-align: middle;
      font-size: 12px;
      font-weight: 500;
      color: #a92424;
    }


    .base_table_blue th {
      border-bottom: 1px solid #2116ff !important;
      color: #2116ff !important;
    }


    .base_table td,  .base_table_blue td  {
      border-bottom: none;
      padding: 0px 2px;
      height: 16px;
      font-size: 12px;
      vertical-align: middle;
      color: #000;
    }

    .wt02 table,  .wt04 table{
      border: none !important;
    }

    .wt02 td, .wt02 th{
      border-bottom: 1px solid #c36f6f;
      border-right: 1px solid #c36f6f;
      border-left: 1px solid #c36f6f;
    }

    .wt04 td, .wt04 th{
      border-bottom: 1px solid #2116ff !important;
      border-right: 1px solid #2116ff !important;
      border-left: 1px solid #2116ff !important;
    }

    .base_table04 th, .base_table04_blue th {
      border: 1px solid #c36f6f;
      padding: 0px 1px;
      text-align: center;
      vertical-align: middle;
      font-size: 11px;
      line-height: 12px;
      font-weight: 500;
      color: #a92424;
    }


    .base_table04_blue th {
      border: 1px solid #2116ff;
      color: #2116ff;
    }



    .base_table04 td,  .base_table04_blue td {
      border: 1px solid #c36f6f;
      text-align: left;
      padding: 0px 5px;
      text-align: center;
      font-size: 12px;
      line-height: 14px;
      vertical-align: middle;
      color: #a92424;
      font-weight: 400;
    }


    .base_table04_blue td {
      border: 1px solid #2116ff;
      color: #2116ff;
    }



    .wt01 td:nth-child(4),
    .wt01 td:nth-child(5),
    .wt01 td:nth-child(3),   
    .wt01 th:nth-child(4),
    .wt01 th:nth-child(5),
    .wt01 th:nth-child(3),    
    .wt03 td:nth-child(4),
    .wt03 td:nth-child(5),
    .wt03 td:nth-child(3),   
    .wt03 th:nth-child(4),
    .wt03 th:nth-child(5),
    .wt03 th:nth-child(3)
     {
      text-align: right !important;
    }


    .wt01 th:nth-child(1),
    .wt01 th:nth-child(2),   
    .wt03 th:nth-child(1),
    .wt03 th:nth-child(2)
     {
      text-align: left !important;
    }


    .wt01 td:nth-child(5), .wt01 th:nth-child(5) ,   .wt01 td:nth-child(1), .wt01 th:nth-child(1),   .wt03 td:nth-child(5), .wt03 th:nth-child(5) ,   .wt03 td:nth-child(1), .wt03 th:nth-child(1)
     {
     padding-right: 10px; padding-left: 10px;
    }

    .wt02 td:nth-child(2),
    .wt02 td:nth-child(3),
    .wt02 td:nth-child(4),
    .wt02 td:nth-child(5),
    .wt04 td:nth-child(2),
    .wt04 td:nth-child(3),
    .wt04 td:nth-child(4),
    .wt04 td:nth-child(5) {
      text-align: right !important;
    }

    .wt02 td:nth-child(1) , .wt04 td:nth-child(1) {
      text-align: left;
    }


    .page {
      width: 21cm;
      min-height: 29.7cm;
      padding: 1.25cm;
      margin: 1cm auto;
      border-radius: 5px;
      box-shadow: 0 0 5px rgba(0, 0, 0, 0.1);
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
        page-break-after: always;
         padding: 2cm 1cm 0.5cm 0.8cm !important;
      }
    }



    @page {
      size: A4;
      margin: 0;
    }
  </style>
</head>

<body>
		<%
		    ServletContext sc = this.getServletContext(); 
		    WSA311Model mainModel = dao.WSA311_01_MainService(request, sc);
		    ArrayList<WSA311Model> detailList = dao.WSA311_02_DetailList(request, sc);
		
		    if (mainModel == null || detailList == null || detailList.size() == 0) {
		%>
		    <script type="text/javascript">
		        alert("데이터가 존재하지 않습니다.");
		        self.close();
		    </script>
		<%
		        return;
		    }
		 	int pageSize =10;
		 	int totalSize = detailList.size();
		 	int totalPages =(int) Math.ceil((double) totalSize / pageSize);
		 	
		 	WSA311Model WSA311_MODEL = detailList.get(0);
		 	for(int i = 0; i<totalPages; i++){
		 	
		%>

  <div class="page">
  	<%    
		if (i == 0) {
	%>	
  		<div class="btn no-print-page">
			    <a onclick="printDiv('printableArea')"><button>인쇄</button></a>
			   	<a onclick="javascript:self.close()"><button>닫기</button></a>
			</div>
	<%
		} 
	%>
    <div style="margin-bottom:8mm;">
      <div class="base_table04 mg_1p clear">
        <table>
          <tr>
            <th style="border:none; border-right: none !important; width: 300px;" rowspan="4" rowspan="4">
              <h1 style="height: 23px; border-bottom: 1px solid #a92424;"> <font style="font-family: 'Nanum Myeongjo', serif;"> 거 래 명 세 서   </font><span style="font-size: 10px;">[공급자용]</span> </h1>
          <div style="border-bottom: 1px solid #a92424; height: 23px; padding: 5px; padding-top: 5px; line-height: 1.2; text-align: left;"> (공급받는자)   <span style="color: #000; padding-left: -1px;  font-size: 14px"><%=mainModel.getCUSTOMER_NAME() %></span></div>

              <div style="border-bottom: 1px solid #a92424; height: 23px; padding: 5px; padding-top: 5px; line-height: 1.2; text-align: left; "> (거래&nbsp;&nbsp; 일자) <span style="color: #000; padding-left: 1px;  font-size: 14px"><%=mainModel.getTRANS_DATE() %></span>  &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span style="color: #000; padding-left: 31px; font-size: 14px"><%=mainModel.getBUSINESS_NO() %></span></div>
            </th>

            <th style="width: 3px;border-top: none; border-left: none; border-bottom: none;" rowspan="4"></th>
            <th style="width: 16px;" rowspan="4">공<br><br>급<br><br>자</th>
            <th>사업자번호</th>
            <td colspan="3">109-81-32545</td>
          </tr>
          <tr>
            <th style="width:60px;">상호</td>
            <td  style="width: 150px;">삼우전자정밀 (주)</td>
            <th style="width: 28px;">성명</th>
            <td style="width: 150px;">방상준  <div style="position: relative;">  <div style="position: absolute; top: -30px; right: -10px;">  <img width="50px" src="../../../resources/images/stamp.png"></img> </div></div> </td>
          </tr>
          <tr>
            <th>주소</th>
            <td style="font-size: 9px;" colspan="3">경기도 시흥시 공단1대로 196번길 148, 2마동 608호(정왕동 시화공단)</td>
          </tr>
          <tr>
            <th>업태</th>
            <td>제조</td>
            <th>종목</th>
            <td>전자통신기부품</td>
          </tr>
        </table>
      </div>

      <div class="base_table wt01">
        <table>
          <colgroup>
             <col style="width: 80px;">
            <col style="width: 100px;">
            <col style="width: 20px;">
            <col style="width: 50px;">
            <col style="width: 60px;">
            <col style="width: 70px;">
          </colgroup>

          <tr>
            <th>[품목코드]</th>
            <th>[품목명]</th>
            <th></th>
            <th>[수량]</th>
            <th>[단가]</th>
            <th>[금액]</th>
          </tr>
          <tbody style="height: 312px;">  
          <%
          		int iRow = 0;
				int dSize = 10;
				int startIdx = i * pageSize;
	            int endIdx = Math.min((i + 1) * pageSize, totalSize);
	            WSA311Model  WSA311_02Model = null;
	            

	    		int sumOrderQty = 0;
	    		long sumOrderAmount = 0;
	    		long sumVat= 0;
	    		long sumOrderTotalAmount = 0;
	    		
          		for(int j = startIdx; j < endIdx; j++) {
          			 WSA311_02Model = detailList.get(j);
          			 

     				sumOrderQty += WSA311_02Model.getORDER_QTY(); // 총 수량
     				sumOrderAmount +=  WSA311_02Model.getORDER_AMOUNT(); // 총 금액
     				sumVat += WSA311_02Model.getVAT_AMOUNT();
     				
     				sumOrderTotalAmount = sumOrderAmount + sumVat;
          %>
          <tr>
            <td style = "font-size: 14px"><%= WSA311_02Model.getITEM_CODE() %></td>
          <%--   <td><%= WSA311_02Model.getMATERIAL_NAME() %></td> --%>
            <td style="font-size:11px"> <%-- 두줄 처리 방지를 위해 사용 --%>
             <%
		      if (WSA311_02Model.getMATERIAL_NAME().length() > 30) {
      
   			 %>
            	<%= WSA311_02Model.getMATERIAL_NAME().substring(0, 30) + "..."%> 
            
         	<%     
               	} else {
    	 	%>
    	 		<%= WSA311_02Model.getMATERIAL_NAME() %>
    	 	<%    
               	} 
    	 	%>
    	
            </td>
            <td style = "font-size: 14px"><%= WSA311_02Model.getDIVIDED() %></td>
            <td style = "font-size: 14px"><fmt:formatNumber value="<%= WSA311_02Model.getORDER_QTY() %>" pattern="#,###" /></td>
            <td style = "font-size: 14px"><fmt:formatNumber value="<%= WSA311_02Model.getORDER_PRICE() %>" pattern="#,###" /></td>
            <td style="text-align: right; font-size: 14px"><fmt:formatNumber value="<%= WSA311_02Model.getORDER_AMOUNT() %>" pattern="#,###" /></td>
          </tr>
        <%
          		}
        %>
        <%
            int remainingRows = pageSize - (endIdx - startIdx);
            for (int q = 0; q < remainingRows; q++) {
        %>
           <tr>
              <td style="height: 16px;"></td>
              <td></td>
              <td></td>
              <td></td>
              <td></td>
              <td></td>
            </tr>
         <%
             }
         %>
        </tbody>  
       
        </table>
      </div>
<%
    boolean showData = (i == totalPages - 1); //맨마지막장
%>
  <div class="base_table wt02"> 
             
        <table>
          <colgroup>
            <col style="width: 40px;">
            <col style="width: 80px;">
            <col style="width: 40px;">
            <col style="width: 80px;">
            <col style="width: 50px;">
            <col style="width: 80px;">
            <col style="width: 40px;">
            <col style="width: 60px;">
            <col style="width: 35px;">
            <col style="width: 35px;">
            <col style="width: 35px;">
            <col style="width: 35px;">
            <col style="width: 35px;">
          </colgroup>
          <tr>
             <td style="border-right:0 !important;height: 20px;" colspan="9"> <span style="color: #a92424; padding-left:250px;">(합계)</span>  
            <span style="padding-left: 140px; font-size: 14px;">  
            <%= showData 
            ? new java.text.DecimalFormat("#,###").format(WSA311_02Model.getSUM_ORDER_QTY())
            : "" %></span>  </td>
             <td colspan="4" style="border-left:0 !important;text-align: right;font-size: 14px;"><%= showData 
            ? new java.text.DecimalFormat("#,###").format(WSA311_02Model.getSUM_ORDER_TOTAL_AMOUNT())
            : "" %></td>
          </tr>
          <tr>
            <th>매출액</th>
            <td style = "font-size: 14px"><%= showData 
            ? new java.text.DecimalFormat("#,###").format(WSA311_02Model.getSUM_ORDER_TOTAL_AMOUNT())
            : "" %></td>
            <th>전잔금</th>
            <td></td>
            <th colspan="4">위 와&nbsp;&nbsp; 같 이 &nbsp;&nbsp;납 품 &nbsp;&nbsp;하 나 이  다.</th>
            <th>담당</th>
            <th>과장</th>
            <th>부장</th>
            <th>이사</th>
            <th>사장</th>
          </tr>

          <tr>
            <th>세액</th>
            <td style = "font-size: 14px"><%= showData 
            ? new java.text.DecimalFormat("#,###").format(WSA311_02Model.getVAT_AMOUNT())
            : "" %></td>
            <th>당일계</th>
            <td></td>
            <th rowspan="2">차량번호<br>배송번호</th>
            <th rowspan="2"></th>
            <th rowspan="2">인수자</th>
            <th rowspan="2"></th>
            <th rowspan="2"></th>
            <th rowspan="2"></th>
            <th rowspan="2"></th>
            <th rowspan="2"></th>
            <th rowspan="2"></th>
          </tr>
          <tr>
            <th>합계</th>
            <td style = "font-size: 14px"><%= showData 
            ? new java.text.DecimalFormat("#,###").format(WSA311_02Model.getSUM())
            : "" %></td>
            <th>총계</th>
            <td></td>
          </tr>
        </table>
      </div>
    </div>
    <div>
      <div class="base_table04_blue mg_1p clear">
        <table>
          <tr>
            <th style="border:none; border-right: none !important; width: 300px;" rowspan="4" rowspan="4">
              <h1 style="height: 23px; border-bottom: 1px solid #2116ff; color: #2116ff;"><font style="font-family: 'Nanum Myeongjo', serif;"> 거 래 명 세 서</font> <span style="font-size: 10px;">[공급받는자용]</span> </h1>
              <%-- <div style="border-bottom: 1px solid #2116ff; height: 23px; padding: 5px; padding-top: 9px; line-height: 1.2; text-align: left;"> (공급받는자)   <span style="color: #000; padding-left: 10px; font-size: 14px;"><%=mainModel.getCUSTOMER_NAME() %></span><span style="color: #000; padding-left: 10px; font-size: 14px;"><%=mainModel.getBUSINESS_NO() %></span></div> --%>
            <div style="border-bottom: 1px solid #2116ff; height: 23px; padding: 5px; padding-top: 5px; line-height: 1.2; text-align: left;"> (공급받는자)   <span style="color: #000; padding-left: -1px;  font-size: 14px"><%=mainModel.getCUSTOMER_NAME() %></span></div>
              <div style="border-bottom: 1px solid #2116ff; height: 23px; padding: 5px; padding-top: 5px; line-height: 1.2; text-align: left; "> (거래&nbsp;&nbsp; 일자) <span style="color: #000; padding-left: 1px;  font-size: 14px"><%=mainModel.getTRANS_DATE() %></span>  &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span style="color: #000; padding-left: 31px; font-size: 14px"><%=mainModel.getBUSINESS_NO() %></span></div>
            </th>
            <th style="width: 3px;border-top: none; border-left: none; border-bottom: none;" rowspan="4"></th>
            <th style="width: 16px;" rowspan="4">공<br><br>급<br><br>자</th>
            <th>사업자번호</th>
            <td colspan="3">109-81-32545</td>
          </tr>
          <tr>
            <th style="width:60px;">상호</td>
            <td  style="width: 150px;">삼우전자정밀 (주)</td>
            <th style="width: 28px;">성명</th>
            <td style="width: 150px;">방상준  <div style="position: relative;">  <div style="position: absolute; top: -30px; right: -10px;">  <img width="50px" src="../../../resources/images/stamp.png"></img> </div></div> </td>
          </tr>
          <tr>
            <th>주소</th>
            <td style="font-size: 9px;" colspan="3">경기도 시흥시 공단1대로 196번길 148, 2마동 608호(정왕동 시화공단)</td>
          </tr>
          <tr>
            <th>업태</th>
            <td>제조</td>
            <th>종목</th>
            <td>전자통신기부품</td>
          </tr>
        </table>
      </div>

      <div class="base_table_blue wt03">
        <table>
          <colgroup>
            <col style="width: 80px;">
            <col style="width: 100px;">
            <col style="width: 20px;">
            <col style="width: 50px;">
            <col style="width: 60px;">
            <col style="width: 70px;">
          </colgroup>
          <tr>
            <th>[품목코드]</th>
            <th>[품목명]</th>
            <th></th>
            <th>[수량]</th>
            <th>[단가]</th>
            <th>[금액]</th>
          </tr>

          <tbody style="height: 312px;">  
          <%
	    		
          		for(int j = startIdx; j < endIdx; j++) {
          			WSA311_02Model = detailList.get(j);
          %>
          <tr>
            <td style = "font-size: 14px"><%= WSA311_02Model.getITEM_CODE() %></td>
           <td style="font-size:11px"> <%-- 두줄 처리 방지를 위해 사용 --%>
             <%
		      if (WSA311_02Model.getMATERIAL_NAME().length() > 30) {
      
   			 %>
            	<%= WSA311_02Model.getMATERIAL_NAME().substring(0, 30) + "..."%> 
            
         	<%    
               	} else {
    	 	%>
    	 		<%= WSA311_02Model.getMATERIAL_NAME() %>
    	 	<%    
               	} 
    	 	%>
            <td style= "font-size: 14px;"><%= WSA311_02Model.getDIVIDED() %></td>
            <td style= "font-size: 14px;"> <fmt:formatNumber value="<%= WSA311_02Model.getORDER_QTY() %>" pattern="#,###" /></td>
            <td style= "font-size: 14px;"><fmt:formatNumber value="<%= WSA311_02Model.getORDER_PRICE() %>" pattern="#,###" /></td>
            <td style="text-align: right; font-size: 14px;"><fmt:formatNumber value="<%= WSA311_02Model.getORDER_AMOUNT() %>" pattern="#,###" /></td>
          </tr>
		  
           <%
          		}
          %>
         <%
           
            for (int q = 0; q < remainingRows; q++) {
          %>
           <tr>
              <td style="height: 16px;"></td>
              <td></td>
              <td></td>
              <td></td>
              <td></td>
              <td></td>
            </tr>
         <%
             }
         %>
        </tbody>
        </table>
      </div>
<%
    boolean showData2 = (i == totalPages - 1); //맨마지막장
%>
      <div class="base_table_blue wt04">
        <table>
          <colgroup>
            <col style="width: 40px;">
            <col style="width: 80px;">
            <col style="width: 40px;">
            <col style="width: 80px;">
            <col style="width: 50px;">
            <col style="width: 80px;">
            <col style="width: 40px;">
            <col style="width: 60px;">
            <col style="width: 35px;">
            <col style="width: 35px;">
            <col style="width: 35px;">
            <col style="width: 35px;">
            <col style="width: 35px;">
          </colgroup>
          <tr>
           <td style="border-right:0 !important; height:20px;" colspan="9"> <span style="color: #2116ff; padding-left:250px; ">(합계)</span>  
            <span style="padding-left: 140px; font-size: 14px;">  <%= showData2
        ? new java.text.DecimalFormat("#,###")
            .format(WSA311_02Model.getSUM_ORDER_QTY())
        : "" %></span>   
          </td>
          <td colspan="4" style="border-left:0 !important;text-align: right; font-size: 14px;">
        <%= showData2
        ? new java.text.DecimalFormat("#,###")
            .format(WSA311_02Model.getSUM_ORDER_TOTAL_AMOUNT())
        : "" %>
          </td>
          
          </tr>
          <tr>
            <th>매출액</th>
            <td style = "font-size: 14px"><%= showData2
        ? new java.text.DecimalFormat("#,###")
            .format(WSA311_02Model.getSUM_ORDER_TOTAL_AMOUNT())
        : "" %></td>
            <th>전잔금</th>
            <td></td>
            <th colspan="4">위 와&nbsp;&nbsp; 같 이 &nbsp;&nbsp;납 품 &nbsp;&nbsp;하 나 이  다.</th>
            <th>담당</th>
            <th>과장</th>
            <th>부장</th>
            <th>이사</th>
            <th>사장</th>
          </tr>

          <tr>
            <th>세액</th>
            <td style = "font-size: 14px"><%= showData2
        ? new java.text.DecimalFormat("#,###")
            .format(WSA311_02Model.getVAT_AMOUNT())
        : "" %></td>
            <th>당일계</th>
            <td></td>
            <th rowspan="2">차량번호<br>배송번호</th>
            <th rowspan="2"></th>
            <th rowspan="2">인수자</th>
            <th rowspan="2"></th>
            <th rowspan="2"></th>
            <th rowspan="2"></th>
            <th rowspan="2"></th>
            <th rowspan="2"></th>
            <th rowspan="2"></th>
          </tr>

          <tr>
            <th>합계</th>
            <td style = "font-size: 14px"><%= showData2
        ? new java.text.DecimalFormat("#,###")
            .format(WSA311_02Model.getSUM())
        : "" %></td>
            <th>총계</th>
            <td></td>

          </tr>
        </table>
      </div>
    </div>
  </div>
 <% } %>
</body>

</html>