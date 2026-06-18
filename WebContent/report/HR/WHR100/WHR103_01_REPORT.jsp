<%@ page language="java" contentType="text/html; charset=UTF-8"
	pageEncoding="UTF-8"%>
<%@ page import="java.util.*"%>
<%@ page import="java.text.*"%>
<%@ page import="org.json.simple.*"%>
<%@ page import="org.json.simple.parser.JSONParser"%>
<%@ page import="com.report.model.HR.WHR100.*"%>
<jsp:useBean id="WHR103_REPORT" class="com.report.service.HR.WHR100.WHR103_REPORT" />

<!-- <!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd"> -->
<!DOCTYPE html PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN" "http://www.w3.org/TR/html4/loose.dtd">
<!-- <html xmlns="http://www.w3.org/1999/xhtml">  -->
<html>
<head>
<!-- <meta http-equiv="Content-Type" content="text/html; charset=utf-8" />  -->
<meta charset="utf-8">
<link rel="shortcut icon" type="image/x-icon" href="../../../resources/img/icon.ico" />
<link rel="stylesheet" href="https://use.fontawesome.com/releases/v5.0.13/css/all.css" integrity="sha384-DNOHZ68U8hZfKXOrtjWvjxusGo9WQnrNx2sqG0tfsghAvtVlRW3tvkXWZh58N9jp" crossorigin="anonymous">
<link rel="shortcut icon" type="image/x-icon" href="../resources/img/icon.ico" />


<link rel="stylesheet" href="../../resources/css/report.css" />
<script src="../../resources/js/report.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/jquery/3.2.1/jquery.min.js"></script>
<script src="../../../resources/js/jquery-barcode.js"></script>

<style type="text/css">
body {width:100%; height:100%; margin:0; padding:0;	background-color:#FAFAFA; font:20px "맑은 고딕",Malgun Gothic, Tahoma;}
* {box-sizing:border-box; -moz-box-sizing:border-box; margin:0; padding:0;}
ul li {list-style:none;}
.clear {clear:both;}
table tr td {padding:1px;}
.page {width:210mm;	height:297mm; padding:10mm;	margin:10mm auto; border:1px #D3D3D3 solid;	border-radius:5px; background: white; box-shadow:0 0 5px rgba(0, 0, 0, 0.1);}
@page {size:A4; margin:0;}
.tit {height:15.0%;}
.tit h1 {float:left; text-align:center; font-size:40px; padding-top:15px; margin-left:235px; border-bottom:1px solid #000;}
.tit span {border-bottom:1px solid #000; margin-bottom:2px; display:inline-block;}
.tit h1 span {border-bottom:1px solid #000; margin-bottom:2px; display:inline-block;}
.tit table {float:right; width:33%; border-top:1px solid #999;}
.tit td {border-left:1px solid #999; border-bottom:1px solid #999; height:60px;}
.check_txt li {float:left; width:33.3%;}
.base_table table {text-align:center;}
.base_table th {border-top:2px solid #999;}
.base_table td {border-top:2px solid #999; border-left:2px solid #999; height:80px;}
.input_v_c input {vertical-align:-2px;}
.mg_1p {margin-bottom:1%;}
.mg_2p {margin-top:3%; font-size:19.5px;}
.bg_g {background:#e3e3e3;}
.bd_t2 {border-top:2px solid #999;}
.bd_l2 {border-left:2px solid #999 !important;}
.bd_r2 {border-right:2px solid #999;}
.bd_b2 {border-bottom:2px solid #999 !important;}
.bd_l3 {border-left:none !important;}

.footer {margin-right:10mm; text-align:right;}


@media print {
html, body {width:210mm; height:297mm;}
.page {margin:0; border:initial; border-radius:initial; width:initial; min-height:initial; box-shadow:initial; background: initial; page-break-after:always;}
.no-print-page {
	   display: none;
	}	
}
</style>

<title>재직 증명서</title>
</head>

<body>
	<%
		ServletContext sc=this.getServletContext(); 
		ArrayList<WHR103_MODEL> SP_WHR103_OUTPUT_LIST_MAIN = null;
		SP_WHR103_OUTPUT_LIST_MAIN = WHR103_REPORT.SP_WHR103_01_RPT(request, sc);
		
		WHR103_MODEL WHR103_MODEL_MAIN = SP_WHR103_OUTPUT_LIST_MAIN.get(0);
		
		int tSize = 1;
		int emptySize = 0;
		
		for (int i=0; i<tSize; i++) {
	%>
			<div class="page">
	<%
			if (i == 0) {
	%>
				<div class="btn no-print-page">
					<a onclick="printDiv('printableArea')"><button>인쇄</button></a> <a
						onclick="javascript:self.close()"><button>닫기</button></a>
				</div>
	<%
			}
	%>
		  <div style="border:2px solid #999; width:100%; height:100%">
			  <div class="tit">
			  	<!-- <div class="mg_2p"><span>제 20180920-01호</span></div> -->
			    <div class="mg_2p"><span><%=WHR103_MODEL_MAIN.getCER_NO() %></span></div>
			    <h1><span>재 직 증 명 서</span></h1>
			  </div>
				<div class="base_table mg_1p">
			    	<table width="100%" border="0" cellspacing="0" cellpadding="0">
			          <tr>
			            <td width="25%" class="bg_g bd_l3">성 명</td>
			            <!-- <td width="25%">&nbsp;</td> -->
			            <td width="25%"><%=WHR103_MODEL_MAIN.getEMPLOYEE_NAME() %></td>
			            <td width="25%" class="bg_g">주민등록번호</td>
			            <!-- <td width="25%">&nbsp;</td> -->
			          	<td width="25%"><%=WHR103_MODEL_MAIN.getIDENTIFICATION_NO() %></td>
			          </tr>
			          <tr>
			            <td class="bg_g bd_l3">주 소</td>
			            <!-- <td colspan="3">&nbsp;</td> -->
			          	<td colspan="3"><%=WHR103_MODEL_MAIN.getADDRESS() %></td>
			          </tr>
			          <tr>
			            <td class="bg_g bd_l3">소 속</td>
			            <!-- <td>&nbsp;</td> -->
			            <td><%=WHR103_MODEL_MAIN.getDEPARTMENT_NAME() %></td>
			            <td class="bg_g">직 위</td>
			            <!-- <td>&nbsp;</td> -->
			          	<td><%=WHR103_MODEL_MAIN.getLEVEL_NAME() %></td>
			          </tr>
			          <tr>
			            <td class="bg_g bd_l3">근무기간</td>
			            <!-- <td colspan="3">&nbsp;</td> -->
			          	<td colspan="3"><%=WHR103_MODEL_MAIN.getWORK_CONTRACT_DATE() %></td>
			          </tr>
			          <tr>
			            <td class="bg_g bd_b2 bd_l3">용 도</td>
			            <!-- <td class="bd_b2">&nbsp;</td> -->
			            <td class="bd_b2"><%=WHR103_MODEL_MAIN.getCER_USE() %></td>
			            <td class="bg_g bd_b2">제출처</td>
			            <!-- <td class="bd_b2">&nbsp;</td> -->
			            <td class="bd_b2"><%=WHR103_MODEL_MAIN.getCER_PLACE() %></td>
			          </tr>
			        </table>
			    </div>
			    	
			        <div style="height:22%">위 사실이 틀림없음을 증명합니다.</div>
			    <div>
			    	<!-- <div style="text-align:center"> 2018년 12월 07일</div> -->
			        <div style="text-align:center"><%=WHR103_MODEL_MAIN.getCER_DATE() %></div>
			        <div class="mg_2p footer" style="font-Styl">주소 : <%=WHR103_MODEL_MAIN.getFACTORY_ADDRESS() %></div>
			        <div class="mg_2p footer">회사명 : <%=WHR103_MODEL_MAIN.getFACTORY_NAME() %></div>
			        <div class="mg_2p footer" style="font-size:25px;">대표이사 : <%=WHR103_MODEL_MAIN.getPRESIDENT_NAME() %> (인)</div>
			    </div>
			    
				</div>
		    
		</div>
	   
	    
	<%
		}
	%>

</body>
</html>
