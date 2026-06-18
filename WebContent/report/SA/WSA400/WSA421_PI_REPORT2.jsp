<%@ page contentType="text/html; charset=utf-8" pageEncoding="utf-8" %>
<%@ page import="java.util.*" %>
<%@ page import="com.report.model.SA.WSA400.*" %>
<%@ taglib prefix="c"  uri = "http://java.sun.com/jsp/jstl/core" %>
<%@ taglib prefix="fmt" uri="http://java.sun.com/jsp/jstl/fmt" %>
<jsp:useBean id="dao" class="com.report.service.SA.WSA400.WSA421Service" />

<!DOCTYPE html
  PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
<html xmlns="http://www.w3.org/1999/xhtml">

<head>
  <meta http-equiv="Content-Type" content="text/html; charset=utf-8" />
  <link rel="stylesheet" href="../../resources/css/report.css" /> 
   <script src="../../resources/js/report.js"></script>
  <link rel="stylesheet" href="https://use.fontawesome.com/releases/v5.0.13/css/all.css"
    integrity="sha384-DNOHZ68U8hZfKXOrtjWvjxusGo9WQnrNx2sqG0tfsghAvtVlRW3tvkXWZh58N9jp" crossorigin="anonymous">
  <title>Proforma Invoice</title>
  <style type="text/css">
    @import url('https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@300;400;500&display=swap');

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

    .no-print {
      display: table-cell;
    }

    @media print {
      .no-print {
        display: none !important;
      }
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
      margin-bottom: 20px;
      margin-top: 40px;
    }

    .tit h1 {
      text-align: left;
      font-size: 32px;
      position: relative;
      line-height: 10px;
      width: 100%;
      margin-top: -80px;
    }

    .tit table {
      width: 32%;
      border-top: 2px solid #333;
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
      border-left: 1px solid #666;
      font-size: 11px;
      padding: 0px 3px;
      line-height: 20px;
      border-bottom: 1px solid #666;
      vertical-align: middle;
      overflow-wrap: break-word;
      color: #000;
      text-align: left;
    }
    .base_table02 table {
      border-collapse: collapse;
      table-layout: fixed;
      border-right: none;
      border-left: none;
      border-right: none;
      border: solid 1px #333;
    }

    .base_table02 th {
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

    .base_table02 td {
      height: 21px;
      border-left: 1px solid #666;
      border-bottom: 1px solid #666;
      font-size: 11px;
      padding: 0px 3px;
      line-height: 11px;
      height: 24px;
      vertical-align: middle;
      overflow-wrap: break-word;
      color: #000;
      text-align: left;
    }


    .base_table td:nth-child(1),
    .base_table td:nth-child(6),
    .base_table td:nth-child(7),
    .base_table td:nth-child(8) {
      text-align: center;
    }

    .base_table td:nth-child(3),
    .base_table td:nth-child(4),
    .base_table td:nth-child(5) {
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

    .fee-control {
      margin: 12px 0 10px;
      padding: 10px 12px;
      border: 1px solid #999;
      background: #f7f7f7;
    }

    .fee-control.is-hidden {
      display: none;
    }

    .fee-control strong {
      display: block;
      margin-bottom: 6px;
      font-size: 12px;
    }

    .fee-control .fee-fields {
      display: flex;
      align-items: center;
      gap: 8px;
      flex-wrap: wrap;
    }

    .fee-control label {
      font-size: 12px;
      font-weight: 600;
    }

    .fee-control input[type='number'] {
      width: 140px;
      height: 28px;
      padding: 0 6px;
      border: 1px solid #999;
      background: #fff;
      text-align: right;
    }

    .fee-control .fee-help {
      font-size: 11px;
      color: #333;
    }

    .conform {
      clear: both;
      margin-top: -30px;
      width: 100%;

    }

    .conform table {
      width: 250px;
      border-right: none;
    }

    .conform table th {
      font-size: 20px;
      height: 45px;
      font-weight: 600;
      border-right: 1px solid #333;
    }

    .conform table td {
      width: 250px;
      height: 20px;
      padding: 2px 10px;
      border: none;
    }

    .base_table .hie {
      height: 400px;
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
        padding-top: 60px;
        border: initial;
        border-radius: initial;
        width: initial;
        min-height: initial;
        box-shadow: initial;
        background: initial;
        page-break-after: always;
      }
    }
  </style>
</head>

 <%       
         ServletContext sc = this.getServletContext(); 
         ArrayList<WSA421Model> mainList = dao.WSA421_01_MainService(request, sc); // 메인
         WSA421Model model = mainList.isEmpty() ? null : mainList.get(0);
          
         ArrayList<WSA421Model> detailList = dao.WSA421_02_DetailList(request, sc); // 디테일
     	
		    if (detailList == null || detailList.size() == 0) {
		%>
		    <script type="text/javascript">
		        alert("데이터가 존재하지 않습니다. \n계속 문제가 있을 경우 관리자에게 문의해주세요.");
		        self.close();
		    </script>
		<%
		        return;
		    }
          int pageSize = 10;
         int totalMainSize = mainList.size(); // 메인
         int totalSize = detailList.size(); //디테일
          int totalPages =(int) Math.ceil((double) totalSize / pageSize);
          //WSA421Model WSA421_MODEL = detailList.get(0);
          
         // for(int i = 0; i<totalMainSize; i++){
        	  
             //WSA421Model WSA421_Main = mainList.get(i);
             WSA421Model WSA421_Main = mainList.get(0);
             String  matchCustoemr = WSA421_Main.getCUSTOMER_CODE().equals(WSA421_Main.getCONSIGNEE_CODE()) ? "Y" :"N";
             request.setAttribute("matchCustomer", matchCustoemr);
             
             String  bank = WSA421_Main.getBANK();
             request.setAttribute("bank", bank);
             
             
     %>

<div class="page">

   <%    
     // if (i == 0) {
   %>
        <div class="btn no-print-page">
             <a onclick="printDiv('printableArea')"><button>인쇄</button></a>
               <a onclick="javascript:self.close()"><button>닫기</button></a>
         </div>
        <div id="smallOrderFeeControl" class="fee-control no-print is-hidden">
          <strong>Small order fee</strong>
          <div class="fee-fields">
            <label for="smallOrderFeeAmount">Amount (<%=WSA421_Main.getCURRENCY_NAME()%>)</label>
            <input type="number" id="smallOrderFeeAmount" min="0" step="0.001" placeholder="0.000" />
            <span class="fee-help" id="smallOrderFeeMessage"></span>
          </div>
        </div>
   <%
     // } 
   %>
   
  <div class="tit">
    <div class="conform" align="right">
      <table border="0" cellspacing="0" cellpadding="0">
        <tr>
          <th colspan="2"> Proforma Invoice </th>
        </tr>
        <tr>
          <td style="text-align: right;"> Invoice# :</td>
          <td> <%=WSA421_Main.getPI_NO() %> </td>
        </tr>
        <tr>
          <td style="text-align: right;"> Date :</td>
          <td> <%=WSA421_Main.getSHIP_ORDER_DATE_K().substring(0, 4) %>-<%=WSA421_Main.getSHIP_ORDER_DATE_K().substring(4, 6) %>-<%=WSA421_Main.getSHIP_ORDER_DATE_K().substring(6, 8) %>         
          
          </td>
        </tr>
      </table>
    </div>
      <h1 style="padding-bottom: 5px;"><img style="width: 150px;"src="../../../resources/images/samwoo_logo.png"></h1>
    <b>148, Gongdan 1-daero 196 beon-gil, Siheung-si <br>
      Gyeonggi-do, 15098, Republic of Korea Tel: +82-31-432-0035
    </b>
  </div>
  <div class="top_ar">
    <div class="base_table02" style="margin-right: 20px;">
      <table  style ="width:100%">
      	<colgroup>
	        <col style="width: 80px;">
	        <col style="width: 260px;">
        <colgroup>
          <tr>
           <th colspan="2" style="font-weight: bold; text-align: left;">
           
           <%= (matchCustoemr.equals("TRUE") ? "Bill From" : "Bill To") %></th>
          </tr>  
	          <td>Name </td>
	          <td ><%=WSA421_Main.getCUSTOMER_ENG_NAME() %></td>
	        </tr>
	        <tr>
	          <td>Address</td>
	          <td>
			   <%=WSA421_Main.getCUSTOMER_ENG_ADDRESS() %>
			  </td>
	        </tr>
	       <tr>
	          <td>Attn </td>
	          <td><%=WSA421_Main.getCUSTOMER_CHARGE() %>
	          </td>
	        </tr>
	        <tr>
	          <td>Mail </td>
	          <td><%=WSA421_Main.getCUSTOMER_MAIL() %>
	          </td>
	        </tr>
	        <tr>
	          <td>Tel </td>
	          <td><%=WSA421_Main.getCUSTOMER_TEL() %>
	          </td>
          </tr>
      </table>
    </div>
     <div class="base_table02">
      <table  style ="width:100%">
      	<colgroup>
	        <col style="width: 80px;">
	        <col style="width: 260px;">
        <colgroup>
        <tr>
          <th colspan="2" style="font-weight: bold; text-align: left;">
          	  <%= (matchCustoemr.equals("TRUE") ? "Bill To" : "Ship To") %>
          </th>
        </tr>
         <tr>
            <td>Name </td>
            <td>
           <%= (matchCustoemr.equals("TRUE") ? WSA421_Main.getCUSTOMER_ENG_NAME() : WSA421_Main.getCONSIGNEE_ENG_NAME()) %> </td>
          </tr>
          <tr>
            <td>Address</td>
            <td>
           <%= (matchCustoemr.equals("TRUE") ?WSA421_Main.getCUSTOMER_ENG_ADDRESS() :WSA421_Main.getCONSIGNEE_ENG_ADDRESS()) %> </td>
          </tr>
          <tr>
            <td>Attn </td>
            <td>
           <%= (matchCustoemr.equals("TRUE") ?WSA421_Main.getCUSTOMER_CHARGE() :WSA421_Main.getCONSIGNEE_CHARGE() ) %>
            </td>
        </tr>
          <tr>
            <!-- <td>Fax </td> -->
             <td>Mail </td>
            <td>
           <%= (matchCustoemr.equals("TRUE") ? WSA421_Main.getCUSTOMER_MAIL() : WSA421_Main.getCONSIGNEE_MAIL()) %>
            </td>

          </tr>
          <tr>
            <td>Tel </td>
            <td>
           <%= (matchCustoemr.equals("TRUE") ? WSA421_Main.getCUSTOMER_TEL(): WSA421_Main.getCONSIGNEE_TEL()) %>
            </td>
          </tr>
        </table>
      </div>

  </div>

  <div class="base_table">
    <table >
      <colgroup>
        <col style="width: 100px;">
        <col style="width: 230px;">
        <col style="width: 70px;">
        <col style="width: 90px;">
        <col style="width: 135px;">
        <!-- <col style="width: 125px;">  -->
        <col style="width: 100px;">
        <col style="width: 30px;">
        <colgroup>
        <tr>
          <th style="font-weight: bold;">Client's PO# </th>
          <th style="font-weight: bold;">Part Name </th>
          <th style="font-weight: bold;">Q'ty </th>
          <th style="font-weight: bold;">Unit Price </th>
          <!-- <th style="font-weight: bold;">Amount (USD) </th> -->
          <th style="font-weight: bold;">Amount (<%=WSA421_Main.getCURRENCY_NAME()%>) </th>
          <!-- <th style="font-weight: bold;">Incoterms </th> -->
          <th style="font-weight: bold;">Delivery date </th>
          <th class="no-print" style="font-weight: bold;"></th>
        </tr>

      <tbody class="hie">

        
         <%
            int iRow = 0;
         	int dSize = 10;
         	//int startIdx = i * pageSize;
         	int startIdx = 0 * pageSize;
           // int endIdx = Math.min((i + 1) * pageSize, totalSize);
           int endIdx = Math.min((0 + 1) * pageSize, totalSize);
         
            ArrayList<WSA421Model> detailModel1 = dao.WSA421_02_DetailList(request, sc);
            WSA421Model WSA421_02Model = null;
            
            for(int j = startIdx; j < endIdx; j++) {
              WSA421_02Model = detailList.get(j);
          %>
          
        <tr data-type="detail" data-order-qty="<%= WSA421_02Model.getORDER_QTY() %>" data-amount="<%= WSA421_02Model.getF_AMOUNT() %>">
          <td> <%= WSA421_02Model.getCUST_ORDER_NO() %></td>
          <td style ="font-size:9px"><%= WSA421_02Model.getMATERIAL_NAME() %></td>
          <td ><fmt:formatNumber value="<%= WSA421_02Model.getORDER_QTY() %>" pattern="#,##0" /></td>
          <td ><fmt:formatNumber value="<%= WSA421_02Model.getF_UPRICE() %>" pattern="#,##0.000" /></td>
          <td ><fmt:formatNumber value="<%= WSA421_02Model.getF_AMOUNT() %>" pattern="#,##0.000" /></td>
          <%-- <td><%= WSA421_02Model.getINCOTERMS() %></td> --%>
          <td><%= WSA421_02Model.getSHIP_REQ_DATE().substring(4, 6) %>/<%= WSA421_02Model.getSHIP_REQ_DATE().substring(6, 8) %></td>
          <td class="no-print">
            <button type="button" onclick="removeRow(this)" style="cursor: pointer;">X</button>
          </td>
        </tr>
 <%
          }
            int remainingRows = pageSize - (endIdx - startIdx);
            for (int q = 0; q < remainingRows; q++) {
         %>
           <tr class="js-empty-row" style="height: 100% !important;">
	          <td></td>
	          <td></td>
	          <td></td>
	          <td></td>
	          <td></td>
	          <!-- <td></td> -->
	          <td></td>
	          <td class="no-print"></td>
        	</tr>
          <%
             }
         %>
         
      
        <tr data-type="total" style="border-top: 1px solid #333; border-bottom: 2px solid #333;">
          <td colspan="2"  style="font-weight: bold;">Total </td>
          <td style="font-weight: bold;text-align: right;"><span class="js-detail-total-qty"><fmt:formatNumber value="<%= WSA421_02Model.getSUM_ORDER_QTY() %>" pattern="#,##0" /></span></td>
          <td></td>
          <td style="font-weight: bold;text-align: right;"><span class="js-detail-total-amount"><fmt:formatNumber value="<%= WSA421_02Model.getSUM_F_AMOUNT() %>" pattern="#,##0.000" /></span></td>
          <!-- <td></td> -->
          <td></td>
          <td class="no-print"></td>
        </tr>
      </tbody>
      <tr style="height: 60px;">
        <td  style="font-weight: bold;">Remark
        </td> 
        <td style="text-align: left; vertical-align: top; padding: 5px; line-height: 14px;" colspan="5">
        <span style="font-size: 12px; font-weight: 600;"> Incoterms : <%= WSA421_02Model.getINCOTERMS()%></span> <br><br>
        <span style="font-size: 12px; font-weight: 600;"> PayMent : <%= WSA421_02Model.getPAYMENT()%></span> <br><br>
        
		         
        
		  <c:choose>
		    <c:when test="${bank eq '0'}"> <!-- 0:  하나은행  -->
		     	  <span style="font-size: 12px; font-weight: 600;"> Payment To : </span> <br>
		         	■ Wire Transter information<br>
					Beneficiary: SAM WOO ELECTRONICS CO., LTD.<br>
					Account No: 386-890008-13238<br>
					Beneficiary Bank Name: HANA BANK SIHWA GONG DAN BRANCH<br>
					Beneficiary Bank Address: 226, MAYU-RO, SIHEUNG-SI, GYEONGGI-DO, KOREA<br>
					SWIFT code: KOEXKRSE<br>
					*Bank charge : Please use SHA (local charges borne by remitter & overseas charge by beneficiary)<br><br>
					
					■ Paypal information<br>
					Account No : info@isamwoo.com
		    </c:when>
		    <c:when test="${bank eq '1'}"> <!-- 1: 기업은행  -->
			      
		     	  <span style="font-size: 12px; font-weight: 600;"> Payment To : </span> <br>
					■ Wire Transter information<br>
					Beneficiary: SAM WOO ELECTRONICS CO., LTD.<br>
					Account No: 378-007180-56-00013<br>
					Beneficiary Bank Name: INDUSTRIAL BANK OF KOREA SIHWA GONG DAN BRANCH<br>
					Beneficiary Bank Address: 226, GONGDAN 1-DAERO, SIHEUNG-SI, GYEONGGI-DO, KOREA 15079<br>
					SWIFT code: IBKOKRSE<br>
					*Bank charge : Please use SHA (local charges borne by remitter & overseas charge by beneficiary)<br><br>
					
					■ Paypal information<br>
					Account No : info@isamwoo.com
		    </c:when>
		    <c:otherwise> <!-- 2: 신한은행  -->
		     	  <span style="font-size: 12px; font-weight: 600;"> Payment To : </span> <br>
					■ Wire Transter information<br>
					Beneficiary: SAM WOO ELECTRONICS CO., LTD.<br>
					Account No: 180-007-086888<br>
					Beneficiary Bank Name: SHINHAN BANK OF KOREA SIHWA GONG DAN BANKING CENTER<br>
					Beneficiary Bank Address: 204, GONGDAN 1-DAERO, SIHEUNG-SI, GYEONGGI-DO, 15090, KOREA<br>
					SWIFT code: SHBKKRSE<br>
					*Bank charge : Please use SHA (local charges borne by remitter & overseas charge by beneficiary)<br><br>
					
					■ Paypal information<br>
					Account No : info@isamwoo.com

          
		    </c:otherwise>
		  </c:choose>
		  
		  


        </td>
      </tr>
    </table>
    <div style="margin-top: 20px; text-align: right; width: 100%; padding-left:70%;">
      <span style="display:block;  text-align: center; border-bottom: 1px solid #999; padding-bottom: 2px;">
        <img style="width: 120px;" src="../../../resources/images/samwoo_si.gif"></span>
      <span style="display: block;  text-align: center;">
        Sang Jun Bang / President
      </span>
    </div>
  </div>
</div>
   <% //} %>

<script>
  var SMALL_ORDER_THRESHOLD = 1000;

  function parseNumber(value) {
    if (value === undefined || value === null || value === '') {
      return 0;
    }
    var parsed = parseFloat(value);
    return isNaN(parsed) ? 0 : parsed;
  }

  function formatNumber(value, decimals) {
    var safeValue = isFinite(value) ? value : 0;
    return new Intl.NumberFormat('en-US', {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals
    }).format(safeValue);
  }

  function isRowVisible(row) {
    if (!row) {
      return false;
    }
    return window.getComputedStyle(row).display !== 'none';
  }

  function getDetailTable() {
    return document.querySelector('.base_table table');
  }

  function getFeeControl() {
    return document.getElementById('smallOrderFeeControl');
  }

  function getFeeInput() {
    return document.getElementById('smallOrderFeeAmount');
  }

  function getFeeMessage() {
    return document.getElementById('smallOrderFeeMessage');
  }

  function getVisibleDetailSummary(table) {
    var qtySum = 0;
    var amountSum = 0;
    var detailRows = table.querySelectorAll('tr[data-type="detail"]');

    detailRows.forEach(function(row) {
      if (!isRowVisible(row)) {
        return;
      }
      qtySum += parseNumber(row.dataset.orderQty);
      amountSum += parseNumber(row.dataset.amount);
    });

    return {
      qtySum: qtySum,
      amountSum: amountSum
    };
  }

  function getFeeRow(table) {
    return table.querySelector('tr[data-type="fee"]');
  }

  function updateEmptyRows(table, hasFeeRow) {
    var emptyRows = table.querySelectorAll('.js-empty-row');
    var hiddenCount = 0;

    emptyRows.forEach(function(row) {
      if (row.dataset.feeHidden === 'true') {
        row.style.display = '';
        row.dataset.feeHidden = 'false';
      }
    });

    if (!hasFeeRow) {
      return;
    }

    emptyRows.forEach(function(row) {
      if (hiddenCount > 0 || !isRowVisible(row)) {
        return;
      }
      row.style.display = 'none';
      row.dataset.feeHidden = 'true';
      hiddenCount += 1;
    });
  }

  function removeFeeRow(table) {
    var feeRow = getFeeRow(table);
    if (feeRow) {
      feeRow.remove();
    }
    updateEmptyRows(table, false);
  }

  function ensureFeeRow(table) {
    var feeRow = getFeeRow(table);

    if (feeRow) {
      return feeRow;
    }

    var totalRow = table.querySelector('tr[data-type="total"]');
    if (!totalRow) {
      return null;
    }

    feeRow = document.createElement('tr');
    feeRow.setAttribute('data-type', 'fee');
    feeRow.setAttribute('data-order-qty', '1');
    feeRow.setAttribute('data-amount', '0');
    feeRow.innerHTML = '' +
      '<td></td>' +
      '<td style="font-size:9px">Small order fee</td>' +
      '<td class="js-fee-qty" style="text-align:right;">1</td>' +
      '<td class="js-fee-unit-price" style="text-align:right;"></td>' +
      '<td class="js-fee-amount" style="text-align:right;"></td>' +
      '<td></td>' +
      '<td class="no-print"></td>';

    totalRow.parentNode.insertBefore(feeRow, totalRow);
    return feeRow;
  }

  function syncFeeRow(table, feeAmount) {
    if (feeAmount <= 0) {
      removeFeeRow(table);
      return 0;
    }

    var feeRow = ensureFeeRow(table);
    if (!feeRow) {
      return 0;
    }

    feeRow.dataset.amount = String(feeAmount);
    feeRow.querySelector('.js-fee-unit-price').textContent = formatNumber(feeAmount, 3);
    feeRow.querySelector('.js-fee-amount').textContent = formatNumber(feeAmount, 3);
    updateEmptyRows(table, true);
    return 1;
  }

  function setFeeControlState(detailAmount) {
    var feeControl = getFeeControl();
    var feeInput = getFeeInput();
    var feeMessage = getFeeMessage();
    var canApplyFee = detailAmount <= SMALL_ORDER_THRESHOLD;

    if (!feeControl || !feeInput || !feeMessage) {
      return canApplyFee;
    }

    if (canApplyFee) {
      feeControl.classList.remove('is-hidden');
      feeInput.disabled = false;
      feeMessage.textContent = 'Current item amount: ' + formatNumber(detailAmount, 3) + ' / fee can be added up to USD 1,000 item total.';
    } else {
      feeControl.classList.add('is-hidden');
      feeInput.value = '';
      feeInput.disabled = true;
      feeMessage.textContent = 'Current item amount exceeds USD 1,000.';
    }

    return canApplyFee;
  }

  function recalcDetailTotals() {
    var table = getDetailTable();
    if (!table) {
      return;
    }

    var summary = getVisibleDetailSummary(table);
    var canApplyFee = setFeeControlState(summary.amountSum);
    var feeInput = getFeeInput();
    var feeAmount = canApplyFee && feeInput ? parseNumber(feeInput.value) : 0;
    var feeQty = syncFeeRow(table, feeAmount);
    var qtySum = summary.qtySum + feeQty;
    var amountSum = summary.amountSum + feeAmount;

    var qtyEl = table.querySelector('.js-detail-total-qty');
    if (qtyEl) {
      qtyEl.textContent = formatNumber(qtySum, 0);
    }

    var amountEl = table.querySelector('.js-detail-total-amount');
    if (amountEl) {
      amountEl.textContent = formatNumber(amountSum, 3);
    }
  }

  function removeRow(btn) {
    var tr = btn && btn.closest('tr');
    if (tr) {
      tr.style.display = 'none';
      recalcDetailTotals();
    }
  }

  window.addEventListener('DOMContentLoaded', function() {
    var feeInput = getFeeInput();
    if (feeInput) {
      feeInput.addEventListener('input', recalcDetailTotals);
    }
    recalcDetailTotals();
  });
</script>
</body>

</html>