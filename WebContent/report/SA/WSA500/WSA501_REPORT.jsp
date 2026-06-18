<%@ page contentType="text/html; charset=utf-8" pageEncoding="utf-8" %>
<%@ page import="java.util.*" %>
<%@ page import="com.report.model.SA.WSA500.*" %>
<%@ taglib prefix="c"  uri = "http://java.sun.com/jsp/jstl/core" %>
<%@ taglib prefix="fmt" uri="http://java.sun.com/jsp/jstl/fmt" %>
<jsp:useBean id="dao" class="com.report.service.SA.WSA500.WSA501Service" />

<!DOCTYPE html
  PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
<html xmlns="http://www.w3.org/1999/xhtml">

<head>
  <meta http-equiv="Content-Type" content="text/html; charset=utf-8" />
  <link rel="stylesheet" href="../../resources/css/report.css" />
  <script src="../../resources/js/report.js"></script>
  <title>세금계산서</title>

  <style type="text/css">
    @import url('https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@400;300&display=swap');

    body {
      width: 100%;
      height: 100%;
      margin: 0;
      padding: 0;
      font:  "돋움", Malgun Gothic, Tahoma;
      font-size: 11px;
      font-weight: 300;

    }

    * {
      box-sizing: border-box;
      -moz-box-sizing: border-box;
      margin: 0;
      padding: 0;

    }

    ul li {
      list-style: none;
    }

    .clear {
      clear: both;
    }

    .page {
      width: 21cm;
      min-height: 29.7cm;
      /* padding: 1.2cm 1.5cm; */
      padding: 0.5cm 1.5cm 1.2cm 1.5cm; /* ⬅ 위 여백 증가 */
      margin: 1cm auto;
      border-radius: 5px;
      box-shadow: 0 0 5px rgba(0, 0, 0, 0.1);
    }

    @page {
      size: A4;
      margin: 0;
    }

    .check_txt ul li {
      float: left;
      font-size: 12px;
      width: 100%;
      text-align: center;
      margin-bottom: 10px;
      font-weight: 400
    }


    .tit {
      text-align: center;
      border-left: 1px solid #e10000;
      border-top: 1px solid #e10000;
      border-right: 1px solid #e10000;
      height: 80px;
      margin-bottom: -1px;
    }

    .tit h1 {
      display: inline-block;
      font-size: 18.5px;
      color: #e10000;
      text-align: right;
      margin-left: 70px !important;
      position: relative;
      line-height: 30px;
      margin: auto;
      margin-top:30px;
    }

    .tit h2 {
      display: inline-block;
      font-size: 12px;
      color: #e10000;
      text-align: center;
      position: relative;
      width: 100%;
    }

    .tit02 {
      text-align: center;
      border-left: 1px solid #172fac;
      border-top: 1px solid #172fac;
      border-right: 1px solid #172fac;
      height: 80px;
      margin-bottom: -1px;
    }

    .tit02 h1 {
      display: inline-block;
      font-size: 18.5px;
      margin-left: 70px !important;
      color: #172fac;
      text-align: center;
      position: relative;
      line-height: 30px;
      margin: auto;
      margin-top:30px;
    }

    .tit02 h2 {
      display: inline-block;
      font-size: 12px;
      color: #172fac;
      text-align: center;
      position: relative;
      width: 100%;
    }



    .base_table table,
    .base_table02 table {
      border-collapse: collapse;
      table-layout: fixed;
      margin-bottom: 0px;
      width: 100%;
    }


    .base_table04 table,
    .base_table05 table {
      border-collapse: collapse;
      table-layout: fixed;
    }

    .base_table table {
      border: 1px solid #e10000;
    }

    .base_table th {
      border: 1px solid #e10000;
      padding: 2px 2px;
      letter-spacing: 1px;
      text-align: center;
      vertical-align: middle;
      font-size: 11px;
      line-height: 13px;
      color: #a92424;
      font-weight: 400;
    }


    .base_table02 table {
      border: 1px solid #172fac;
    }

    .base_table02 th {
      border: 1px solid #172fac;
      padding: 2px 2px;
      letter-spacing: 1px;
      text-align: center;
      vertical-align: middle;
      font-size: 11px;
      line-height: 13px;
      font-weight: 400;
      color: #172fac;
    
    }

    .base_table04 th {
      border: 1px solid #e10000;
      padding: 2px 2px;
      letter-spacing: 1px;
      text-align: center;
      vertical-align: middle;
      font-size: 10px;
      line-height: 11px;
      color: #e10000;
      font-weight: 400;
    }


    .base_table04 td {
      border: 1px solid #e10000;
      text-align: left;
      padding: 2px 5px;
      height: 18px; 
      font-size: 10px;
      line-height: 13px;
      vertical-align: middle;
      color: #000;
      font-weight: 400;
    }


    .base_table05 th {
      border: 1px solid #172fac;
      padding: 2px 2px;
      letter-spacing: 1px;
      text-align: center;
      vertical-align: middle;
      font-size: 10px;
      line-height: 11px;
      color: #172fac;
      font-weight: 400;
    }


    .base_table05 td {
      border: 1px solid #172fac;
      text-align: left;
      padding: 2px 5px;
      height: 18px;
      font-size: 10px;
      line-height: 13px;
      vertical-align: middle;
      color: #000;
      font-weight: 400;
    }




    .base_table td {
      border: 1px solid #e10000;
      text-align: center;
      padding: 1px 2px;
      font-size: 11px;
      line-height: 16px;
      height: 24px;
      vertical-align: middle;
      color: #000;
    }


    .base_table02 td {
      border: 1px solid #172fac;
      text-align: center;
      padding: 1px 2px;
      font-size: 11px;
      line-height: 16px;
      height:24px;
      vertical-align: middle;
      color: #000;
      font-weight: 400;
    }

    .wt01 td {
      text-align: center;
    }


    .wt02 td, .wt03 td:nth-child(3) ,.wt03 td:nth-child(2), .wt03 td:nth-child(4), .wt03 td:nth-child(1) {
      text-align: right !important;
    }

    .wt02 td:nth-child(1),  .wt02 td:nth-child(2) {
      text-align: center !important;
    }

    .wt02 td:nth-child(3) , .wt02 td:nth-child(4), .wt02 td:nth-child(9){
      text-align: left !important;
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


    .font-pr {
      font-size: 13px;
      font-weight: 400;
    }

    @media print {
      .page {
        margin: 0;
        padding-top: 30px;
        border: initial;
        border-radius: initial;
        width: initial;
        min-height: initial;
        box-shadow: initial;
        background: initial;
        /* page-break-after: always; */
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
			ServletContext sc=this.getServletContext(); 
	 		WSA501Model mainModel=dao.WSA501_01_MainService(request, sc);
		 	ArrayList<WSA501Model> detailList = dao.WSA501_02_DetailList(request, sc);	
		    if (mainModel == null || detailList == null || detailList.size() == 0) {
		%>
		    <script type="text/javascript">
		        alert("데이터가 존재하지 않습니다.");
		        self.close();
		    </script>
		<%
		        return;
		    }
		 	
		 	int pageSize = 4;
		 	int totalSize = detailList.size();
		 	int totalPages =(int) Math.ceil((double) totalSize / pageSize);
		 	System.out.println();
		 	
		 	WSA501Model WSA501_MODEL = detailList.get(0);
		 /* 	for(int i = 0; i<totalPages; i++){ */
			 int i = 0;
		 	
	%>

  <div class="page">
<%-- 	<%    
		if (i == 0) {
	%>	
  		<div class="btn no-print-page">
			    <a onclick="printDiv('printableArea')"><button>인쇄</button></a>
			   	<a onclick="javascript:self.close()"><button>닫기</button></a>
			</div> --%>
	<%-- <%
		} 
	%> --%>
    <div style="border-bottom: 1px #999 solid; padding-bottom: 30px; margin-bottom: 10px; margin-top:45px;">
      <div style="margin-bottom: 5px;">
        <div style="display: inline-block; width: 50%; color: #a92424;">  [별지 제11호 서식] ( 96.3.30. 개정)</div> 
        <div style="display: inline-block; width: 49%; text-align: right;color: #a92424;">  (적 색)</div> 
      </div>
      <div style="position: relative; " class="tit">
        <h1> 세금계산서 (공급자보관용)</h1>

        <div style="width: 50%; display:inline-block; text-align: right; margin-top: -5px; ">
          <div style="padding-bottom: 2px;">
            <div style="color: #e10000; display: inline-block; width: 70px; text-align: justify;">책 &nbsp; 번  &nbsp; 호 </div>
            <div style="display: inline-block; border: 1px solid #e10000; width: 120px;">
              <span style="display: inline-block; width: 50px;text-align: right; color: #e10000; border-right: 1px solid #e10000;">권</span>
              <span style="display: inline-block; width: 50px;text-align: right; color: #e10000;">호</span>
            </div>
          </div>

          <div style="margin: 10px auto;">
            <div style="color:#e10000;  display: inline-block; width: 70px; text-align: justify;">일 련 번 호 </div>
            <div style="display: inline-block; width:120px; text-align: left;"><%= mainModel.getTAXBILL_NO() %></div>
          </div>
        </div>


      </div>

      <div  class="base_table04 mg_1p clear">
        <table>
          <colgroup>
            <col style="width: 25px;">
            <col style="width: 90px;">
            <col style="width: 20px;">
            <col style="width: 20px;">
            <col style="width: 20px;">
            <col style="width: 20px;">
            <col style="width: 20px;">
            <col style="width: 20px;">
            <col style="width: 20px;">
            <col style="width: 20px;">
            <col style="width: 20px;">
            <col style="width: 20px;">
            <col style="width: 20px;">
            <col style="width: 20px;">

            <col style="width: 5px;">
            <col style="width: 25px;">
            <col style="width: 90px;">
            <col style="width: 20px;">
            <col style="width: 20px;">
            <col style="width: 20px;">
            <col style="width: 20px;">
            <col style="width: 20px;">
            <col style="width: 20px;">
            <col style="width: 20px;">
            <col style="width: 20px;">
            <col style="width: 20px;">
            <col style="width: 20px;">
            <col style="width: 20px;">
            <col style="width: 20px;">
          </colgroup>
          <tr>
            <th style="width: 25px; border-top: none !important;" rowspan="4">공<br><br>급<br><br>자</th>
            <th>등록번호</th>
            <td>1</td>
            <td>0</td>
            <td>9</td>
            <td style="color: red;">-</td>
            <td>8</td>
            <td>1</td>
            <td style="color: red;">-</td>
            <td>3</td>
            <td>2</td>
            <td>5</td>
            <td>4</td>
            <td>5</td>
            <th style="width: 0px;border-top: none; border-bottom: none; border-right: none !important;" rowspan="4"></th>
            <th style="width: 25px; border-left: none !important; border-top: none !important;" rowspan="4">공<br>급<br>받<br>는<br>자<br></th>
            <th>등록번호</th>
            <td><%=mainModel.getBUSINESS_NO().substring(0, 1)%></td>
            <td><%=mainModel.getBUSINESS_NO().substring(1, 2) %></td>
            <td><%=mainModel.getBUSINESS_NO().substring(2, 3) %></td>
            <td style="color: red;">-</td>
            <td><%=mainModel.getBUSINESS_NO().substring(3, 4) %></td>
            <td><%=mainModel.getBUSINESS_NO().substring(4, 5) %></td>
            <td style="color: red;">-</td>
            <td><%=mainModel.getBUSINESS_NO().substring(5, 6) %></td>
            <td><%=mainModel.getBUSINESS_NO().substring(6, 7) %></td>
            <td><%=mainModel.getBUSINESS_NO().substring(7, 8) %></td>
            <td><%=mainModel.getBUSINESS_NO().substring(8, 9) %></td>
            <td><%=mainModel.getBUSINESS_NO().substring(9, 10) %></td>          
          </tr>
          <tr>
            <th>상호(법인명)</th>
            <td colspan="5">삼우전자정밀(주)</td>          
            <th colspan="3">성명<br>(대표자)</th>
            <td colspan="4">방상준 <div style="position: relative;">  <div style="position: absolute; top: -30px; right: -10px;">  <!-- <img width="40px" src="대률도장.png"> --> </div></div> </td>     
            <th>상호(법인명)</th>
            <td colspan="5"><%=mainModel.getCUSTOMER_NAME() %></td>          
            <th colspan="3">성명<br>(대표자)</th>
            <td colspan="4"><%=mainModel.getPRESIDENT_NAME() %></td>       
          </tr>
          <tr>
            <th>사업장 주소</th>
            <td colspan="12">경기도 시흥시 공단1대로 196번길 148,<br> 2마동  608호(정왕동 시화공단)</td>                  
            <th>사업장 주소</th>
            <td colspan="12"><%=mainModel.getADDRESS() %></td> 
          </tr>
          <tr>
            <th>업 태</th>
            <td colspan="5">제조</td>          
            <th colspan="3">종 목</th>
            <td colspan="4">전자통신기</td>          
            <th>업 태</th>
            <td colspan="5"><%=mainModel.getBUSINESS_STATUS() %></td>          
            <th colspan="3">종 목</th>
             <td colspan="4" style="white-space:nowrap; overflow:hidden; text-overflow:ellipsis;"><%=mainModel.getBUSINESS_ITEM() %></td>       
          </tr>
      
        </table>
      </div>


      <div  style="margin-top: -1px;" class="base_table wt01">
        <table>
          <colgroup>
            <col style="width: 20px;">
            <col style="width: 20px;">
            <col style="width: 20px;">
            <col style="width: 45px;">
            <col style="width: 15px;">
            <col style="width: 15px;">
            <col style="width: 15px;">
            <col style="width: 15px;">
            <col style="width: 15px;">
            <col style="width: 15px;">
            <col style="width: 15px;">
            <col style="width: 15px;">
            <col style="width: 15px;">
            <col style="width: 15px;">
            <col style="width: 15px;">
            <col style="width: 15px;">
            <col style="width: 15px;">
            <col style="width: 15px;">
            <col style="width: 15px;">
            <col style="width: 15px;">
            <col style="width: 15px;">
            <col style="width: 15px;">
            <col style="width: 15px;">
            <col style="width: 15px;">
            <col style="width: 15px;">
            <col style="width: 100px;">

          </colgroup>
          <tr>
            <th colspan="3">작성</th>
            <th colspan="12">공 급 가 액</th>
            <th colspan="10">세 액</th>
            <th>비 고</th>
          </tr>

          <tr>
            <th>년</th>
            <th>월</th>
            <th>일</th>
            <th>공란수</th>
            <th>백</th>
            <th>십</th>
            <th>억</th>
            <th>천</th>
            <th>백</th>
            <th>십</th>
            <th>만</th>
            <th>천</th>
            <th>백</th>
            <th>십</th>
            <th>일</th>

            <th>십</th>
            <th>억</th>
            <th>천</th>
            <th>백</th>
            <th>십</th>
            <th>만</th>
            <th>천</th>
            <th>백</th>
            <th>십</th>
            <th>일</th>
            <td rowspan="2"></td>
          </tr>


          <tr>
            <td><%=mainModel.getISSUE_DATE().substring(2,4) %></td>
            <td><%=mainModel.getISSUE_DATE().substring(4,6) %></td>
            <td><%=mainModel.getISSUE_DATE().substring(6,8) %></td>
            <td><%=mainModel.getCOUNT() %></td>
            <td><%=mainModel.getISSUE_AMOUNT().substring(0,1) %></td>
            <td><%=mainModel.getISSUE_AMOUNT().substring(1,2) %></td>
            <td><%=mainModel.getISSUE_AMOUNT().substring(2,3) %></td>
            <td><%=mainModel.getISSUE_AMOUNT().substring(3,4) %></td>
            <td><%=mainModel.getISSUE_AMOUNT().substring(4,5) %></td>
            <td><%=mainModel.getISSUE_AMOUNT().substring(5,6) %></td>
            <td><%=mainModel.getISSUE_AMOUNT().substring(6,7) %></td>
            <td><%=mainModel.getISSUE_AMOUNT().substring(7,8) %></td>
            <td><%=mainModel.getISSUE_AMOUNT().substring(8,9) %></td>
            <td><%=mainModel.getISSUE_AMOUNT().substring(9,10) %></td>
            <td><%=mainModel.getISSUE_AMOUNT().substring(10,11) %></td>

            <td><%=mainModel.getADD_AMOUNT().substring(0,1) %></td>
            <td><%=mainModel.getADD_AMOUNT().substring(1,2) %></td>
            <td><%=mainModel.getADD_AMOUNT().substring(2,3) %></td>
            <td><%=mainModel.getADD_AMOUNT().substring(3,4) %></td>
            <td><%=mainModel.getADD_AMOUNT().substring(4,5) %></td>
            <td><%=mainModel.getADD_AMOUNT().substring(5,6) %></td>
            <td><%=mainModel.getADD_AMOUNT().substring(6,7) %></td>
            <td><%=mainModel.getADD_AMOUNT().substring(7,8) %></td>
            <td><%=mainModel.getADD_AMOUNT().substring(8,9) %></td>
            <td><%=mainModel.getADD_AMOUNT().substring(9,10) %></td>
          </tr>

          
        </table>
      </div>



      <div style="margin-top: -1px;" class="base_table wt02">
        <table>
          <colgroup>
            <col style="width: 25px;">
            <col style="width: 25px;">
            <col style="width: 140px;">
            <col style="width: 80px;">
            <col style="width: 50px;">
            <col style="width: 60px;">
            <col style="width: 70px;">
            <col style="width: 70px;">
            <col style="width: 50px;">
          </colgroup>
          <tr>
            <th>월</th>
            <th>일</th>
            <th>품 목</th>
            <th>규격</th>
            <th>수량</th>
            <th>단가</th>
            <th>공급가액</th>
            <th>세 액</th>
            <th>비 고 </th>
          </tr>
          <%
          int iRow = 0;
          int dSize = 4; // 출력은 최대 4줄만
          int startIdx = i * pageSize;
          int endIdx = Math.min((i + 1) * pageSize, totalSize);

          ArrayList<WSA501Model> detailModel = dao.WSA501_02_DetailList(request, sc);
          WSA501Model WSA501_02Model = null;

          int realSize = detailModel.size();

          for (int j = startIdx; j < startIdx + dSize && j < realSize; j++) {
              WSA501_02Model = detailModel.get(j);

              boolean isLastLine = (j == dSize - 1) && (realSize > dSize);
              String displayItemName = isLastLine
                  ? WSA501_02Model.getITEM_NAME() + " 외 " + (realSize - dSize) + "건"
                  : WSA501_02Model.getITEM_NAME();
    
          %>
          <tr>
            <td><%=mainModel.getISSUE_DATE().substring(4,6) %></td>
            <td><%=mainModel.getISSUE_DATE().substring(6,8) %></td>
            <%-- <td><%=WSA501_02Model.getITEM_NAME() %></td> --%>
             <td style="max-width:200px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;"><%=displayItemName %></td>
         	 <td style="font-size:11px; white-space: nowrap; overflow: hidden; max-width: 150px;">
  			<%= WSA501_02Model.getITEM_SPEC() %></td>
            <td><fmt:formatNumber value="<%= WSA501_02Model.getSALES_QTY() %>" pattern="#,###" /></td>
            <td><fmt:formatNumber value="<%= WSA501_02Model.getSALES_UNIT_UPRICE() %>" pattern="#,###" /></td>
            <td><fmt:formatNumber value="<%= WSA501_02Model.getSALES_SUP_AMOUNT() %>" pattern="#,###" /></td>
            <td><fmt:formatNumber value="<%= WSA501_02Model.getSALES_VAT_AMOUNT() %>" pattern="#,###" /></td>
            <td><%= WSA501_02Model.getBIGO() %></td>
          </tr>
          <%} %>
          <%
            int remainingRows = pageSize - (endIdx - startIdx);
            for (int q = 0; q < remainingRows; q++) {
          %>
            <tr>
             <td></td>
             <td></td>
             <td></td>
             <td></td>
             <td></td>
             <td></td>
             <td></td>
             <td></td>
             <td></td>
          	</tr>
         <%
             }
         %>
        </table>
      </div>
      <div style="margin-top: -1px;" class="base_table wt03">
        <table>
          <colgroup>
            <col style="width: 80px;">
            <col style="width: 70px;">
            <col style="width: 70px;">
            <col style="width: 70px;">
            <col style="width: 70px;">
            <col style="width: 100px;">
        
          </colgroup>
          <tr>
            <th>합계금액</th>
            <th>현 금</th>
            <th>수 표</th>
            <th>어 음</th>
            <th>외상미수금</th>
            <th rowspan="2">  
            <div style="position: relative;">
              <div style="position: absolute; left:15px; top:-7px;">이 금액을</div>
               <div style="position: absolute; left:75px; top:-15px;">영&nbsp; 수 </div>
               <div style="position: absolute; left:75px; top:4px;">청&nbsp; 구</div>
               <div style="position: absolute; left:86px; top:-0px; font-size: 24px; font-weight: 400;">v</div>
              <div style="position: absolute; left:115px; top:-7px;">함</div>
            </div>
              
            </th>
          </tr>
          <tr style="height: 30px;">
            <td><fmt:formatNumber value="<%= mainModel.getTOTAL_AMOUNT() %>" pattern="#,###" /></td>
            <td></td>
            <td></td>
            <td></td>
            <td> <div style="left:86px; top:-0px; font-size: 24px; padding-bottom:5px;  color: #a92424; width: 100%; text-align: center;">v</div>
            </td>

          </tr>
        </table>
      </div>

      <div style="margin-top: 5px;">
        <div style="display: inline-block; width: 50%; color: #a92424;">  222226-28131일 <br> 1996.2.27 개정</div> 
        <div style="display: inline-block; width: 49%; text-align: right;color: #a92424;"> 182mm x 128mm<br>(인쇄용지(특급) 34g/m2)</div> 
      </div>
    </div>

    <div style="padding-bottom: 30px; margin-bottom: 20px;">
      <div style="margin-bottom: 5px;">
        <div style="display: inline-block; width: 100%; text-align: right;color: #172fac">  (청 색)</div> 
      </div>
      <div style="position: relative;" class="tit02">
        <h1> 세금계산서 (공급받는자보관용)</h1>

        <div style="width: 45%; display:inline-block; text-align: right; margin-top: -5px; ">
          <div style="padding-bottom: 2px;">
            <div style="color: #172fac; display: inline-block; width: 70px; text-align: justify;">책 &nbsp; 번  &nbsp; 호 </div>
            <div style="display: inline-block; border: 1px solid #172fac; width: 120px;">
              <span style="display: inline-block; width: 50px;text-align: right; color: #172fac; border-right: 1px solid #172fac;">권</span>
              <span style="display: inline-block; width: 50px;text-align: right; color: #172fac;">호</span>
            </div>
          </div>

          <div style="margin: 10px auto;">
            <div style="color: #172fac;  display: inline-block; width: 70px; text-align: justify;">일 련 번 호 </div>
            <div style="display: inline-block; width:120px; text-align: left;"><%= mainModel.getTAXBILL_NO() %></div>
          </div>
        </div>


      </div>

      <div  class="base_table05 mg_1p clear">
        <table>
          <colgroup>
            <col style="width: 25px;">
            <col style="width: 90px;">
            <col style="width: 20px;">
            <col style="width: 20px;">
            <col style="width: 20px;">
            <col style="width: 20px;">
            <col style="width: 20px;">
            <col style="width: 20px;">
            <col style="width: 20px;">
            <col style="width: 20px;">
            <col style="width: 20px;">
            <col style="width: 20px;">
            <col style="width: 20px;">
            <col style="width: 20px;">

            <col style="width: 5px;">
            <col style="width: 25px;">
            <col style="width: 90px;">
            <col style="width: 20px;">
            <col style="width: 20px;">
            <col style="width: 20px;">
            <col style="width: 20px;">
            <col style="width: 20px;">
            <col style="width: 20px;">
            <col style="width: 20px;">
            <col style="width: 20px;">
            <col style="width: 20px;">
            <col style="width: 20px;">
            <col style="width: 20px;">
            <col style="width: 20px;">
          </colgroup>
          <tr>
            <th style="width: 25px; border-top: none !important;" rowspan="4">공<br><br>급<br><br>자</th>
            <th>등록번호</th>
            <td>1</td>
            <td>0</td>
            <td>9</td>
            <td style="color: blue;">-</td>
            <td>8</td>
            <td>1</td>
            <td style="color: blue;">-</td>
            <td>3</td>
            <td>2</td>
            <td>5</td>
            <td>4</td>
            <td>5</td>
            <th style="width: 0px;border-top: none; border-bottom: none; border-right: none !important;" rowspan="4"></th>
            <th style="width: 25px; border-left: none !important; border-top: none !important;" rowspan="4">공<br>급<br>받<br>는<br>자<br></th>
            <th>등록번호</th>
            <td><%=mainModel.getBUSINESS_NO().substring(0, 1)%></td>
            <td><%=mainModel.getBUSINESS_NO().substring(1, 2) %></td>
            <td><%=mainModel.getBUSINESS_NO().substring(2, 3) %></td>
            <td style="color: blue;">-</td>
            <td><%=mainModel.getBUSINESS_NO().substring(3, 4) %></td>
            <td><%=mainModel.getBUSINESS_NO().substring(4, 5) %></td>
            <td style="color: blue;">-</td>
            <td><%=mainModel.getBUSINESS_NO().substring(5, 6) %></td>
            <td><%=mainModel.getBUSINESS_NO().substring(6, 7) %></td>
            <td><%=mainModel.getBUSINESS_NO().substring(7, 8) %></td>
            <td><%=mainModel.getBUSINESS_NO().substring(8, 9) %></td>
            <td><%=mainModel.getBUSINESS_NO().substring(9, 10) %></td>                  
          </tr>
          <tr>
            <th>상호(법인명)</th>
             <td colspan="5">삼우전자정밀(주)</td>          
            <th colspan="3">성명<br>(대표자)</th>
            <td colspan="4">방상준 <div style="position: relative;">  <div style="position: absolute; top: -30px; right: -10px;"> <!--  <img width="40px" src="대률도장.png"> --> </div></div> </td>     
            <th>상호(법인명)</th>
            <td colspan="5"><%=mainModel.getCUSTOMER_NAME() %></td>          
            <th colspan="3">성명<br>(대표자)</th>
            <td colspan="4"><%=mainModel.getPRESIDENT_NAME() %></td>       
          </tr>
          <tr>
            <th>사업장 주소</th>
            <td colspan="12">경기도 시흥시 공단1대로 196번길 148,<br> 2마동  608호(정왕동 시화공단)</td>                  
            <th>사업장 주소</th>
            <td colspan="12"><%=mainModel.getADDRESS() %></td> 
          </tr>
          <tr>
            <th>업 태</th>
            <td colspan="5">제조</td>          
            <th colspan="3">종 목</th>
            <td colspan="4">전자통신기</td>          
            <th>업 태</th>
            <td colspan="5"><%=mainModel.getBUSINESS_STATUS() %></td>          
            <th colspan="3">종 목</th>
           <td colspan="4" style="white-space:nowrap; overflow:hidden; text-overflow:ellipsis;"><%=mainModel.getBUSINESS_ITEM() %></td>         
          </tr>
      
        </table>
      </div>


      <div style="margin-top: -1px;" class="base_table02 wt01">
        <table>
          <colgroup>
            <col style="width: 20px;">
            <col style="width: 20px;">
            <col style="width: 20px;">
            <col style="width: 45px;">
            <col style="width: 15px;">
            <col style="width: 15px;">
            <col style="width: 15px;">
            <col style="width: 15px;">
            <col style="width: 15px;">
            <col style="width: 15px;">
            <col style="width: 15px;">
            <col style="width: 15px;">
            <col style="width: 15px;">
            <col style="width: 15px;">
            <col style="width: 15px;">
            <col style="width: 15px;">
            <col style="width: 15px;">
            <col style="width: 15px;">
            <col style="width: 15px;">
            <col style="width: 15px;">
            <col style="width: 15px;">
            <col style="width: 15px;">
            <col style="width: 15px;">
            <col style="width: 15px;">
            <col style="width: 15px;">
            <col style="width: 100px;">

          </colgroup>
          <tr>
            <th colspan="3">작성</th>
            <th colspan="12">공 급 가 액</th>
            <th colspan="10">세 액</th>
            <th>비 고</th>
          </tr>

          <tr>
            <th>년</th>
            <th>월</th>
            <th>일</th>
            <th>공란수</th>
            <th>백</th>
            <th>십</th>
            <th>억</th>
            <th>천</th>
            <th>백</th>
            <th>십</th>
            <th>만</th>
            <th>천</th>
            <th>백</th>
            <th>십</th>
            <th>일</th>

            <th>십</th>
            <th>억</th>
            <th>천</th>
            <th>백</th>
            <th>십</th>
            <th>만</th>
            <th>천</th>
            <th>백</th>
            <th>십</th>
            <th>일</th>
            <td rowspan="2"></td>
          </tr>


          <tr>
            <td><%=mainModel.getISSUE_DATE().substring(2,4) %></td>
            <td><%=mainModel.getISSUE_DATE().substring(4,6) %></td>
            <td><%=mainModel.getISSUE_DATE().substring(6,8) %></td>
            <td><%=mainModel.getCOUNT() %></td>
            <td><%=mainModel.getISSUE_AMOUNT().substring(0,1) %></td>
            <td><%=mainModel.getISSUE_AMOUNT().substring(1,2) %></td>
            <td><%=mainModel.getISSUE_AMOUNT().substring(2,3) %></td>
            <td><%=mainModel.getISSUE_AMOUNT().substring(3,4) %></td>
            <td><%=mainModel.getISSUE_AMOUNT().substring(4,5) %></td>
            <td><%=mainModel.getISSUE_AMOUNT().substring(5,6) %></td>
            <td><%=mainModel.getISSUE_AMOUNT().substring(6,7) %></td>
            <td><%=mainModel.getISSUE_AMOUNT().substring(7,8) %></td>
            <td><%=mainModel.getISSUE_AMOUNT().substring(8,9) %></td>
            <td><%=mainModel.getISSUE_AMOUNT().substring(9,10) %></td>
            <td><%=mainModel.getISSUE_AMOUNT().substring(10,11) %></td>

            <td><%=mainModel.getADD_AMOUNT().substring(0,1) %></td>
            <td><%=mainModel.getADD_AMOUNT().substring(1,2) %></td>
            <td><%=mainModel.getADD_AMOUNT().substring(2,3) %></td>
            <td><%=mainModel.getADD_AMOUNT().substring(3,4) %></td>
            <td><%=mainModel.getADD_AMOUNT().substring(4,5) %></td>
            <td><%=mainModel.getADD_AMOUNT().substring(5,6) %></td>
            <td><%=mainModel.getADD_AMOUNT().substring(6,7) %></td>
            <td><%=mainModel.getADD_AMOUNT().substring(7,8) %></td>
            <td><%=mainModel.getADD_AMOUNT().substring(8,9) %></td>
            <td><%=mainModel.getADD_AMOUNT().substring(9,10) %></td>
          </tr>

          
        </table>
      </div>



      <div style="margin-top: -1px;" class="base_table02 wt02">
        <table>
          <colgroup>
            <col style="width: 25px;">
            <col style="width: 25px;">
            <col style="width: 140px;">
            <%-- <col style="width: 100px;"> --%>
              <col style="width: 80px;">
            <col style="width: 50px;">
            <col style="width: 60px;">
            <col style="width: 70px;">
            <col style="width: 70px;">
            <col style="width: 50px;">
          </colgroup>
          <tr>
            <th>월</th>
            <th>일</th>
            <th>품 목</th>
            <th>규격</th>
            <th>수량</th>
            <th>단가</th>
            <th>공급가액</th>
            <th>세 액</th>
            <th>비 고 </th>
          </tr>
           <%
           int PSize = 4; // 최대 4건만 출력
           detailModel = dao.WSA501_02_DetailList(request, sc);
           WSA501_02Model = null;

           int realsize = detailModel.size(); // 실제 품목 수
           int renderCount = Math.min(PSize, realsize); // 출력할 수 있는 줄 수

           for (int j = 0; j < renderCount; j++) {
               WSA501_02Model = detailModel.get(j);

               // 마지막 줄이고, 품목이 더 있을 경우
               boolean isLastLineWithOverflow = (j == PSize - 1) && (realSize > PSize);
               String displayItemName = isLastLineWithOverflow
                   ? WSA501_02Model.getITEM_NAME() + " 외 " + (realSize - dSize) + "건"
                   : WSA501_02Model.getITEM_NAME();
          %>
          <tr>
            <td><%=mainModel.getISSUE_DATE().substring(4,6) %></td>
            <td><%=mainModel.getISSUE_DATE().substring(6,8) %></td>
           <%--  <td><%=WSA501_02Model.getITEM_NAME() %></td> --%>
             <td style="max-width:200px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;"><%=displayItemName %></td>
         <td style="font-size:11px; white-space: nowrap; overflow: hidden; max-width: 150px;">
  <%= WSA501_02Model.getITEM_SPEC() %>
</td>

            <td><fmt:formatNumber value="<%= WSA501_02Model.getSALES_QTY() %>" pattern="#,###" /></td>
            <td><fmt:formatNumber value="<%= WSA501_02Model.getSALES_UNIT_UPRICE() %>" pattern="#,###" /></td>
            <td><fmt:formatNumber value="<%= WSA501_02Model.getSALES_SUP_AMOUNT() %>" pattern="#,###" /></td>
            <td><fmt:formatNumber value="<%= WSA501_02Model.getSALES_VAT_AMOUNT() %>" pattern="#,###" /></td>
            <td><%= WSA501_02Model.getBIGO() %></td>
          </tr>
          <%} %>
          <%
            remainingRows = pageSize - (endIdx - startIdx);
            for (int q = 0; q < remainingRows; q++) {
          %>
            <tr>
             <td></td>
             <td></td>
             <td></td>
             <td></td>
             <td></td>
             <td></td>
             <td></td>
             <td></td>
             <td></td>
          	</tr>
         <%
             }
         %>
        </table>
      </div>



      <div style="margin-top: -1px;" class="base_table02 wt03">
        <table>
          <colgroup>
            <col style="width: 80px;">
            <col style="width: 70px;">
            <col style="width: 70px;
            ">
            <col style="width: 70px;">
            <col style="width: 70px;">
            <col style="width: 100px;">
        
          </colgroup>
          <tr>
            <th>합계금액</th>
            <th>현 금</th>
            <th>수 표</th>
            <th>어 음</th>
            <th>외상미수금</th>
            <th rowspan="2">  
            <div style="position: relative;">
              <div style="position: absolute; left:15px; top:-7px;">이 금액을</div>
               <div style="position: absolute; left:75px; top:-15px;">영&nbsp; 수 </div>
               <div style="position: absolute; left:75px; top:4px;">청&nbsp; 구</div>
               <div style="position: absolute; left:86px; top:-0px; font-size: 24px; font-weight: 400;">v</div>
              <div style="position: absolute; left:115px; top:-7px;">함</div>
            </div>
              
            </th>
          </tr>
          <tr style="height: 30px;">
            <td><fmt:formatNumber value="<%= mainModel.getTOTAL_AMOUNT() %>" pattern="#,###" /></td>
            <td></td>
            <td></td>
            <td></td>
            <td> <div style="left:86px; padding-bottom:5px; font-size: 24px; color: #172fac; width: 100%; text-align: center;">v</div>
            </td>

          </tr>
        </table>
      </div>

      <div style="margin-top: 5px;">
        <div style="display: inline-block; width: 50%; color: #172fac;">  222226-28131일 <br> 1996.2.27 개정</div> 
        <div style="display: inline-block; width: 49%; text-align: right;color: #172fac;"> 182mm x 128mm<br>(인쇄용지(특급) 34g/m2)</div> 
      </div>
    </div>




  </div>
<%-- <% } %> --%>
</body>

</html>