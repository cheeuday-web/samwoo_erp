<%-- <%@page import="com.sun.tools.javac.code.Attribute.Array"%> --%>
<%@ page contentType="text/html; charset=utf-8" pageEncoding="utf-8"%>
<%@ page import="java.util.*"%>
<%@ page import="com.report.model.SRM.*"%>
<%@ taglib prefix="c" uri="http://java.sun.com/jsp/jstl/core" %>
<%@ taglib prefix="fmt" uri="http://java.sun.com/jsp/jstl/fmt"%>
<jsp:useBean id="SrmDealBarcodeService" class="com.report.service.SRM.SrmDealBarcodeService" />

<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<title>납품서 팔레트</title>
<link rel="shortcut icon" type="image/x-icon" href="../resources/images/icon/report.ico" />
<link rel="stylesheet" href="../resources/css/report.css" />
<script src="../resources/js/report.js"></script>
<style type="text/css">
	@import url('https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@300;400;500;700&display=swap');

	body,
    pre {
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
      padding: 0.5cm;
      margin: 1cm auto;
      border-radius: 5px;
      box-shadow: 0 0 5px rgba(0, 0, 0, 0.1);
      display: flex;
      flex-direction:row;
      flex-wrap: wrap;
      align-items: center;
      justify-content: center;
      align-content:flex-start;
    }

	.page_in {
      width: 745px;
      display: flex;
      flex-direction:row;
      flex-wrap: wrap;
      align-items: center;
      justify-content: left;
      align-content:flex-start;
    }
    
    .base_table { 
     flex-shrink: 0;
     margin: 1.5mm;
    }
   

    .base_table table {
      width: 9.5cm; 
      border-collapse: collapse;
      table-layout: fixed;
      border: solid 2px #333;
    }


    .base_table th {
      border-left: 1px solid #666;
      border-bottom: 1px solid #666;
      background-color: #f5f5f5;
      vertical-align: middle;
      letter-spacing: -0.5px;
      font-size: 11px;
      font-weight: 600;
      color: #000;
      word-break: break-all;
    }

    .base_table td {
      border-left: 1px solid #666;
      border-bottom: 1px solid #666;
      height: 0.5cm;
      font-size: 13px;
      padding: 0px 3px;
      vertical-align: middle;
      line-height: 14px;
      overflow-wrap: break-word;
      color: #000;
      text-align: center;
    }


    @page {
      size: A4;
      margin: 7mm 0mm 3mm 0mm;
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
      }
      
	  .page-divide {
		page-break-after: always;  
	  }
    }

	.btn {
	   width: 100%;
	   margin: 0 0 10px 0;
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
</style>
</head>

<body>
<%
  	request.setCharacterEncoding("utf-8");

	ServletContext sc = this.getServletContext();
  	ArrayList<SrmDealBarcodeModel> subList1 = SrmDealBarcodeService.SrmDealPalletService(request, sc);
  	
  	if (subList1.size() == 0) {		
%>
		<script>alert("테이터가 없습니다."); window.close();</script>
<%
		return; 
	}

%>
	<fmt:setLocale value="ko" /> 
	
<%
	int afterPageCnt = 8;
	for (int i=0; i<subList1.size(); i++) {
		if (i == 0) {
%>
			<div class="page">
			 	<div class="btn no-print-page">
					<a onclick="printDiv('printableArea')"><button>인쇄</button></a> 
					<a onclick="javascript:self.close()"><button>닫기</button></a>
				</div>	
				
				<div class="page_in">
				<div class="base_table">
			      <table>
			        <colgroup>
			          <col style="width: 20mm;">
			          <col style="width: 9mm;">
			          <col style="width: 20mm;">
			          <col style="width: 23mm;">
			          <col style="width: 5mm;">
			          <col style="width: 18mm;">
			        </colgroup>
			          <tr style="height: 2cm;">
			            <td><img src="http://bwipjs-api.metafloor.com/?bcid=qrcode&scale=1&text=<%=subList1.get(i).getBoxBarcode() %>"></td>
			            <td style="text-align: left;" colspan="5">
			           <div style="font-size: 18px; height:1.2cm; text-align: center; font-weight: 600; padding: 4mm 1mm;">Tracking Tag</div>     
			            <div style="display: -webkit-box !important; overflow: hidden; -webkit-line-clamp: 1; -webkit-box-orient: vertical;text-align:center;">
			            <%=subList1.get(i).getBoxBarcode() %></div>
			            </td>
			          </tr>
			        <tr>
			          <th>P/No</th>
			          <td colspan="3"><%=subList1.get(i).getpNo() %></td>
			          <td rowspan="4"></td>
			          <td rowspan="4"></td>
			        </tr>
			        <tr>
			          <th>P/name</th>
			          <td colspan="3"><%=subList1.get(i).getpName() %></td>
			        </tr>
			        <tr>
			          <th>Quantity</th>
			          <td colspan="3"><%=subList1.get(i).getQuantity() %></td>
			        </tr>
			        <tr>
			          <th colspan="2">Delivery Date</th>
					  <fmt:parseDate value="<%=subList1.get(i).getDelDate() %>" var="delDate" pattern="yyyyMMdd"/>
			          <td colspan="2"><fmt:formatDate  value="${delDate}" dateStyle="short" /></td>
			        </tr>
			        <tr>
			          <th colspan="2">Supplier/Code</th>
			          <td colspan="4"><%=subList1.get(i).getVdNm() %> / <%=subList1.get(i).getVdCd() %></td>
			        </tr>
			        <tr>
			          <th colspan="2">Production Date</th>
			          <td><%=subList1.get(i).getProdDate() %></td>
			          <th colspan="2">Inspection Date</th>
					  <fmt:parseDate value="<%=subList1.get(i).getInspectDate() %>" var="inspectDate" pattern="yyyyMMdd"/>
			          <td><fmt:formatDate  value="${inspectDate}" dateStyle="short" /></td>
			        </tr>
			        <tr style="height: 1cm;">
			          <td style="text-align: left; padding-left: 3mm;" colspan="6"> <img style="width: 2.6cm;" src="../resources/images/logo_korens.png"></td>
			        </tr>
			        </table>
			    </div>
<%
		} else {
%>
			<div class="base_table">
		      <table>
		        <colgroup>
		          <col style="width: 20mm;">
		          <col style="width: 9mm;">
		          <col style="width: 20mm;">
		          <col style="width: 23mm;">
		          <col style="width: 5mm;">
		          <col style="width: 18mm;">
		        </colgroup>
		          <tr style="height: 2cm;">
		            <td><img src="http://bwipjs-api.metafloor.com/?bcid=qrcode&scale=1&text=<%=subList1.get(i).getBoxBarcode() %>"></td>
		            <td style="text-align: left;" colspan="5">
		           <div style="font-size: 18px; height:1.2cm; text-align: center; font-weight: 600; padding: 4mm 1mm;">Tracking Tag</div>     
		            <div style="display: -webkit-box !important; overflow: hidden; -webkit-line-clamp: 1; -webkit-box-orient: vertical;text-align:center;">
		            <%=subList1.get(i).getBoxBarcode() %></div>
		            </td>
		          </tr>
		        <tr>
		          <th>P/No</th>
		          <td colspan="3"><%=subList1.get(i).getpNo() %></td>
		          <td rowspan="4"></td>
		          <td rowspan="4"></td>
		        </tr>
		        <tr>
		          <th>P/name</th>
		          <td colspan="3"><%=subList1.get(i).getpName() %></td>
		        </tr>
		        <tr>
		          <th>Quantity</th>
		          <td colspan="3"><%=subList1.get(i).getQuantity() %></td>
		        </tr>
		        <tr>
		          <th colspan="2">Delivery Date</th>
				  <fmt:parseDate value="<%=subList1.get(i).getDelDate() %>" var="delDate" pattern="yyyyMMdd"/>
		          <td colspan="2"><fmt:formatDate  value="${delDate}" dateStyle="short" /></td>
		        </tr>
		        <tr>
		          <th colspan="2">Supplier/Code</th>
		          <td colspan="4"><%=subList1.get(i).getVdNm() %> / <%=subList1.get(i).getVdCd() %></td>
		        </tr>
		        <tr>
		          <th colspan="2">Production Date</th>
		          <td><%=subList1.get(i).getProdDate() %></td>
		          <th colspan="2">Inspection Date</th>
				  <fmt:parseDate value="<%=subList1.get(i).getInspectDate() %>" var="inspectDate" pattern="yyyyMMdd"/>
		          <td><fmt:formatDate  value="${inspectDate}" dateStyle="short" /></td>
		        </tr>
		        <tr style="height: 1cm;">
		          <td style="text-align: left; padding-left: 3mm;" colspan="6"> <img style="width: 2.6cm;" src="../resources/images/logo_korens.png"></td>
		        </tr>
		        </table>
		    </div>
<%
			double remainder = 0;
			remainder = (i+1) % afterPageCnt;
			if (remainder == 0) {
%>
<%
				if ((i+1) != subList1.size()) {
%>
					</div>
					</div>
					<div class="page">
						<div class="page_in">
<%
				} else {
%>
			</div>
				</div>
<%
				}
			}
		}
	}
%>
	
</body>
</html>
