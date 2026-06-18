<%@ page contentType="text/html; charset=utf-8" pageEncoding="utf-8" %>
<%@ page import="java.util.*" %>
<%@ taglib prefix="c"  uri = "http://java.sun.com/jsp/jstl/core" %>
<%@ taglib prefix="fmt" uri="http://java.sun.com/jsp/jstl/fmt" %>
<%@ page import="org.json.JSONObject" %>
<%@ page import="com.report.model.MA.WMA500.*" %>
<%@ page import="java.text.DecimalFormat" %>
<jsp:useBean id="dao" class="com.report.service.MA.WMA500.WMA512_service" />

<!DOCTYPE html
  PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
<html xmlns="http://www.w3.org/1999/xhtml">

<head>
	<meta http-equiv="Content-Type" content="text/html; charset=utf-8" />
	<link rel="stylesheet" href="../../resources/css/report.css" />
	<script src="../../resources/js/report.js"></script> 
	<title>라벨</title>
	<style type="text/css">
    body,
    pre {
		font: 12px 'Noto Sans KR', sans-serif, "맑은 고딕", Malgun Gothic, Tahoma;
		display: flex;
		align-items: center;
		justify-content: center;
		margin: 0px;
		padding: 0px;
    }

	* {
		box-sizing: border-box;
		-moz-box-sizing: border-box;
	}

    .page {
      width: 9cm;
      display: flex;
      justify-content: center;
      align-items: center;
      border-radius: 5px;
      background: white;
 
    }


    @media print {
	html,
	body {
		font: 12px "맑은 고딕", Malgun Gothic, Tahoma;
        display: flex;
        align-items: center;
        justify-content: center;
	}

	.button005 {display: none;}
      
	@page {
		width: 9cm;
	}

      /*인쇄시바코드 폰트조절은 base_table td span div 로!!*/


      .page-divide {
        page-break-after: always;
      }

      .no-print-page {
        display: none;
      }

      .content-block,
      p {
        page-break-inside: avoid;
      }
    }

    .base_table{
      display: flex;
      flex-direction: column;
      align-items: center;
      align-content: space-around;
      height: 5cm;
      page-break-before:always;
    }

    .base_table table {
      border-collapse: collapse;
      table-layout: fixed;
      border: solid 1px #333;
      width: 98%;
      height:5cm;
    }

    .base_table th {
      border-left: 1px solid #666;
      border-bottom: 1px solid #666;
      vertical-align: middle;
      letter-spacing: -0.5px;
      font-size: 10px;
      font-weight: 600;
      color: #000;
      font:bolder;
      word-break: break-all;
    }

	.base_table td {
		border-left: 1px solid #666;
		border-bottom: 1px solid #666;
		font-size: 10px;
		font:bolder;
      font-weight: 600;
      vertical-align: middle;
      line-height: 10px;
      height: 10px;
      overflow-wrap: break-word;
      color: #000;
      text-align: center;
	}

		span {
			padding: 5px;  display: block; font-size:18px; 
		}

		.button005 {
			padding-top: 30px; margin-bottom: 10px; height:50px; text-align: right; width:9cm;
		}

	</style>

</head>

<body>

  <div class="page">
  
    <div style="margin: 0px; padding: 0px;">  
   <div class="btn no-print-page" style="margin-top: 5px; ">
		<a onclick="printDiv('printableArea')"><button>인쇄</button></a>
		<a onclick="javascript:self.close()"><button>닫기</button></a>
   </div>    
<%
	DecimalFormat formatter = new DecimalFormat("#,###");
	String EMPLOYEE_NO = request.getParameter("EMPLOYEE_NO");
	ServletContext sc = this.getServletContext(); 
	ArrayList<WMA512_MODEL> detailList = dao.SP_MA_BARCODE_LIST(EMPLOYEE_NO, sc);
	
	System.out.println("row count : " + detailList.size());
	
	int totalSize = detailList.size();
	
	WMA512_MODEL  rec = null;
	for(int i = 0 ; i < totalSize ; i++){
		rec = detailList.get(i) ;
		int totalQty = rec.getLOT_QTY();
		int inboxQty = rec.getIN_BOX_QTY();
		String totalValue = formatter.format(rec.getLOT_QTY());
		// 1. 출력count = 전체 수량 / in_box_qty + 1
		int printCnt =totalQty / inboxQty;
		// 2. 나머지 계산 = 전체수량 % in_box_qty
		int remainder = totalQty % inboxQty;
		
		if(remainder != 0){
			printCnt = printCnt + 1;
		}
		System.out.println("printCnt : " + printCnt);
		System.out.println("remainder : " + remainder);
		
		for(int j = 0;j<printCnt ; j ++){
%>  
    <div class="base_table">

      <table>
        <colgroup>
          <col style="width: 10%;">
          <col style="width: 30%;">
          <col style="width: 10%;">
          <col style="width: 30%;">
        </colgroup>
        <tr>  
          <td style="height:3px; border-top: 1px solid #fff !important;border-right: 1px solid #fff !important; border-left: 1px solid #fff !important; " colspan="4"></td>
        </tr>
        <tr> 
<%
	  if(rec.getLOT_NO().equals("")){
%>        
			<td colspan="4"> <span></span>		
<%
	  } else{

%>
			<td colspan="4"> <span> <img src="http://bwipjs-api.metafloor.com/?bcid=code128&scale=1&text=<%= rec.getLOT_NO()%>" style="width:125px;height: 20px">  </span>
<%
	  }
%>
            <font style="font-size: 11px;"> <%= rec.getLOT_NO()%> </font></td> </td>
        </tr>
        <tr>
          <th>Lot No</th>
          <td><%= rec.getSERIAL_NO()%></td>
          <th>Lot 수량</th>
          <td><%= totalValue%></td>
        </tr>
        <tr>
          <th>품목명</th>
          <td colspan="3"><%= rec.getMATERIAL_NAME()%></td>
        </tr>
        <tr>
          <th>규격</th>
          <td colspan="3"><%= rec.getMATERIAL_SPEC()%></td>
        </tr>
<%
		String inboxQtyValue = formatter.format(rec.getIN_BOX_QTY());
%>
		<tr>
          <th>포장수량</th>
<%
	//마지막 출력물 판단
	if( j == printCnt - 1 ){
%>          
<%
		//나머지 있는경우 나머지를 출력
		if(remainder != 0){
%>
			<td colspan="3"><%= remainder%></td>
<%		
		}else{
			//나머지 없는경우 내포장 수량 출력
%>
			<td colspan="3"><%= inboxQtyValue%></td>
<%
		}
	}else{
%>
		<td colspan="3"><%= inboxQtyValue%></td>
<%
	} 
%>  
        </tr>
		<tr>
			<th>업체명</th>
			<td style = "white-space: nowrap;overflow: hidden;;text-overflow: ellipsis;">
  				<%= rec.getMANUFACTORY_CUSTOMER_NAME()%>
			</td>

          <th>제조사</th>
          <td><%= rec.getMANUFACTORY()%></td>
        </tr>
		<tr>
          <th>비고</th>
          <td colspan="3">  </td>
        </tr>
      </table>
      <span style="clear: both; width: 100%; font-size: 12px; text-align: center; margin-top: 0px; padding: 2px !important;"> Sam Woo Electronics co., Ltd</span>
    </div>
<%
		}
	} 
%>
    </div>
    </div>
  </div>

</body>
</html>

<%-- 
<head>
	<meta http-equiv="Content-Type" content="text/html; charset=utf-8" />
	<link rel="stylesheet" href="../../resources/css/report.css" />
	<script src="../../resources/js/report.js"></script> 
	<title>라벨</title>
	<style type="text/css">
    body,
    pre {
		font: 12px 'Noto Sans KR', sans-serif, "맑은 고딕", Malgun Gothic, Tahoma;
		display: flex;
		align-items: center;
		justify-content: center;
		margin: 0px;
		padding: 0px;
    }

	* {
		box-sizing: border-box;
		-moz-box-sizing: border-box;
	}

    .page {
      width: 9cm;
      display: flex;
      justify-content: center;
      align-items: center;
      border-radius: 5px;
      background: white;
 
    }


    @media print {
	html,
	body {
		font: 12px "맑은 고딕", Malgun Gothic, Tahoma;
        display: flex;
        align-items: center;
        justify-content: center;
	}

	.button005 {display: none;}
      
	@page {
		width: 9cm;
	}

      /*인쇄시바코드 폰트조절은 base_table td span div 로!!*/


      .page-divide {
        page-break-after: always;
      }

      .no-print-page {
        display: none;
      }

      .content-block,
      p {
        page-break-inside: avoid;
      }
    }

    .base_table{
      display: flex;
      flex-direction: column;
      align-items: center;
      align-content: space-around;
      height: 5cm;
    }

    .base_table table {
      border-collapse: collapse;
      table-layout: fixed;
      border: solid 1px #333;
      width: 98%;
      height:3.6cm;
    }

    .base_table th {
      border-left: 1px solid #666;
      border-bottom: 1px solid #666;
      vertical-align: middle;
      letter-spacing: -0.5px;
      font-size: 12px;
      font-weight: 600;
      color: #000;
      font:bolder;
      word-break: break-all;
    }

	.base_table td {
		border-left: 1px solid #666;
		border-bottom: 1px solid #666;
		font-size: 12px;
		font:bolder;
      font-weight: 600;
      vertical-align: middle;
      line-height: 14px;
      height: 10px;
      overflow-wrap: break-word;
      color: #000;
      text-align: center;
	}

		span {
			padding: 5px;  display: block; font-size:18px; 
		}

		.button005 {
			padding-top: 30px; margin-bottom: 10px; height:50px; text-align: right; width:9cm;
		}

	</style>

</head>

<body>

  <div class="page">
    <div style="margin: 0px; padding: 0px;">  
   
   <div class="btn no-print-page" style="margin-top: 5px; ">
		<a onclick="printDiv('printableArea')"><button>인쇄</button></a>
		<a onclick="javascript:self.close()"><button>닫기</button></a>
   </div>
   
<%
	
	String EMPLOYEE_NO = request.getParameter("EMPLOYEE_NO");
	ServletContext sc = this.getServletContext(); 
	ArrayList<WMA512_MODEL> detailList = dao.SP_MA_BARCODE_LIST(EMPLOYEE_NO);
	
	System.out.println("row count : " + detailList.size());
	
	int totalSize = detailList.size();
	
	WMA512_MODEL  rec = null;
	for(int i = 0 ; i < totalSize ; i++){
		rec = detailList.get(i) ;
%>
    <div class="base_table">
      <table>
        <colgroup>
          <col style="width: 20%;">
          <col style="width: 30%;">
          <col style="width: 20%;">
          <col style="width: 30%;">
        </colgroup>
		<tr>  
			<td style="height:5px; border-top: 1px solid #fff !important;border-right: 1px solid #fff !important; border-left: 1px solid #fff !important; " colspan="4"></td>
        </tr>
		<tr> 
<%
			if(rec.getLOT_NO().equals("")){
%>        
				<td colspan="4"> <span></span>		
<%
			} else{
%>
				<td colspan="4"> <span> <img src="http://bwipjs-api.metafloor.com/?bcid=code128&scale=1&text=<%= rec.getLOT_NO()%>" style="width:125px;height: 26px">  </span>
<%
			}
%>
            <font style="font-size: 11px;"> <%=rec.getLOT_NO()%> </font></td> </td>
        </tr>
        <tr>
          <th>Lot No</th>
			<td><%=rec.getSERIAL_NO()%></td>
          <th>Lot 수량</th>
			<td><%=rec.getLOT_QTY()%></td>
        </tr>
        <tr>
          <th>품목명</th>
          <td colspan="3"><%= rec.getMATERIAL_NAME() %></td>
        </tr>
        <tr>
          <th>비고</th>
          <td colspan="3">  </td>
        </tr>
      </table>

      <span style="clear: both; width: 100%; font-size: 12px; text-align: center; margin-top: 10px;"> Sam Woo Electronics co., Ltd</span>
    </div>
<%} %>
    </div>
  </div>

</body>
</html> 
--%>

