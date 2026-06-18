<%@ page contentType="text/html; charset=utf-8" pageEncoding="utf-8" %>
<%@ page import="java.util.*" %>
<%@ taglib prefix="c"  uri = "http://java.sun.com/jsp/jstl/core" %>
<%@ taglib prefix="fmt" uri="http://java.sun.com/jsp/jstl/fmt" %>
<%@ page import="org.json.JSONObject" %>
<%@ page import="com.report.model.MA.WMA300.*" %>
<%@ page import="java.text.DecimalFormat" %>
<jsp:useBean id="dao" class="com.report.service.MA.WMA300.WMA301_service" />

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
	request.setCharacterEncoding("UTF-8");
	DecimalFormat formatter = new DecimalFormat("#,###");
	String EMPLOYEE_NO = request.getParameter("EMPLOYEE_NO");
	String CUSTOMER_NMAE = request.getParameter("CUSTOMER_NAME");
	ServletContext sc = this.getServletContext(); 
	ArrayList<WMA301_MODEL> detailList = dao.SP_MA_BARCODE_LIST(EMPLOYEE_NO, sc);
	
	int totalSize = detailList.size();
	
	WMA301_MODEL  rec = null;
	for(int i = 0 ; i < totalSize ; i++){
		rec = detailList.get(i) ;
		int totalQty = rec.getLOT_QTY();
		int inboxQty = rec.getIN_BOX_QTY();
		int printCnt = 1;
		int remainder = 0;
		System.out.println("rec.getLOT_QTY() : " + rec.getLOT_QTY());
		System.out.println("rec.getIN_BOX_QTY() : " + rec.getIN_BOX_QTY());
		String totalValue = formatter.format(rec.getLOT_QTY());
		
		if(inboxQty != 0){
			// 1. 출력count = 전체 수량 / in_box_qty + 1
			printCnt = totalQty / inboxQty;
			// 2. 나머지 계산 = 전체수량 % in_box_qty
			remainder = totalQty % inboxQty;
				
		}else{
			/* printCnt = totalQty / totalQty; */
			printCnt = 0;
			remainder = 0;
		}
		
		if(remainder != 0){
			printCnt = printCnt + 1;
		}
		
		for(int j = 0 ; j<printCnt ; j ++){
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
			<td colspan="4"> <span> <img src="http://bwipjs-api.metafloor.com/?bcid=code128&scale=1&text=<%= rec.getLOT_NO()%>" style="width:125px;height: 20px"></span>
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
			<td colspan="3"><%= formatter.format(remainder)%></td>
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
			<!-- <td style = "white-space: nowrap;overflow: hidden;;text-overflow: ellipsis;"> -->
			<td><%=CUSTOMER_NMAE%></td>
 
			<th>제조사</th>
			<td><%= rec.getMANUFACTORY_CUSTOMER_NAME()%></td>
          
        </tr>
		<tr>
          <th>비고</th>
          <td colspan="3"> <%= rec.getBIGO()%></td>
        </tr>
      </table>
      <span style="clear: both; width: 100%; font-size: 12px; text-align: center; margin-top: 0px; padding: 2px !important;"> Sam Woo Electronics co., Ltd</span>
    </div>
<%
		}
		
		//외박스출력
		int outboxQty = rec.getOUT_BOX_QTY();
		int outBoxCnt = 1;
		int outBoxRemainer = 0;
		int tempCnt = 0;
		System.out.println("rec.getOUT_BOX_QTY() : " + rec.getOUT_BOX_QTY());
		System.out.println("outBoxCnt_01 : " + outBoxCnt);
		if(outboxQty != 0){
			
			System.out.println("totalQty : " + totalQty);
			System.out.println("outboxQty : " + outboxQty); 

			// 1. 외박스 수량으로 전체수량을 나누었을때 나머지가 있는지 확인
			tempCnt = totalQty % outboxQty;
			System.out.println("tempCnt : " + tempCnt);
			if(tempCnt == 0){
				
				//2. 나머지가 없으면 전체수량을 외박스수량으로 나누 몫이 외박스수량이 된다.
				outBoxCnt = totalQty / outboxQty;
			}else{
				//3. 나머지가 있으면 전체수량을 외박스 수량을 나눈 몫에 1을 더한다.
				outBoxCnt = totalQty / outboxQty + 1;
			}

			
			System.out.println("totalQty : " + totalQty);
			 System.out.println("outBoxCnt : " + outBoxCnt);

			if(outBoxCnt == 0){
				outBoxRemainer = 0;
			}else{
				outBoxRemainer = totalQty % outboxQty;
				
			}
			// 2. 나머지 계산 = 전체수량 % in_box_qty
			/* outBoxRemainer = totalQty % outBoxCnt; */
			
			/* System.out.println("outBoxCnt : " + outBoxCnt);*/
			System.out.println("outBoxRemainer : " + outBoxRemainer); 
			
		}else{
			// 1. 외박스출력count = 전체 수량 / in_box_qty + 1
			outBoxCnt = 0;
			outBoxRemainer = 0 ;			
		}
		System.out.println("outBoxCnt_02 : " + outBoxCnt);
		for(int j = 0;j<outBoxCnt ; j ++){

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
					<td colspan="4"> <span> <img src="http://bwipjs-api.metafloor.com/?bcid=code128&scale=1&text=<%= rec.getLOT_NO()%>" style="width:125px;height: 20px"></span>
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
				String outboxQtyValue = formatter.format(rec.getOUT_BOX_QTY());
		%>
				<tr>
		          <th>포장수량</th>
		<%
			//마지막 출력물 판단
			System.out.println("--j : " + j);
			System.out.println("--outBoxCnt : " + outBoxCnt);
			if( j == outBoxCnt - 1 ){
		%>          
		<%
				//나머지 있는경우 나머지를 출력
				System.out.println("--outBoxRemainer : " + outBoxRemainer);
				
				if(outBoxRemainer != 0){
		%>
					<td colspan="3"><%= formatter.format(outBoxRemainer) %></td>
		<%		
				}else{
					//나머지 없는경우 내포장 수량 출력
		%>
					<td colspan="3"><%= outboxQtyValue %></td>
		<%
				}
			}else{
		%>
				<td colspan="3"><%= outboxQtyValue%></td>
		<%
			} 
		%>  
		        </tr>
				<tr>
					<th>업체명</th>
					<!-- <td style = "white-space: nowrap;overflow: hidden;;text-overflow: ellipsis;"> -->
					<!-- <td><%= rec.getMANUFACTORY_CUSTOMER_NAME()%></td> -->
					<td><%=CUSTOMER_NMAE%></td>
					
					<th>제조사</th>
					<td><%= rec.getMANUFACTORY_CUSTOMER_NAME()%></td>     
		        </tr>
				<tr>
		          <th>비고</th>
		          <td colspan="3"> <%= rec.getBIGO()%></td>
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


