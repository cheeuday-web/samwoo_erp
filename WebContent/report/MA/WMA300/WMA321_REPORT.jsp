
<%@ page language="java" contentType="text/html; charset=UTF-8"
	pageEncoding="UTF-8"%>
<%@ page import="java.util.*"%>
<%@ page import="java.text.*"%>
<%@ page import="org.json.simple.*"%>
<%@ page import="org.json.simple.parser.JSONParser"%>
<%@ page import="com.report.model.MA.WMA300.*"%>
<jsp:useBean id="WMA321_REPORT" class="com.report.service.MA.WMA300.WMA321_REPORT" />


<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
<html xmlns="http://www.w3.org/1999/xhtml">
<head>
<meta charset="utf-8">
<link rel="shortcut icon" type="image/x-icon" href="../../../resources/img/icon.ico" />
<link rel="stylesheet" href="https://use.fontawesome.com/releases/v5.0.13/css/all.css" integrity="sha384-DNOHZ68U8hZfKXOrtjWvjxusGo9WQnrNx2sqG0tfsghAvtVlRW3tvkXWZh58N9jp" crossorigin="anonymous">
<link rel="shortcut icon" type="image/x-icon" href="../resources/img/icon.ico" />
<script src="../../html.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/jquery/3.2.1/jquery.min.js"></script>
<script src="../../../resources/js/jquery-barcode.js"></script>

<style type="text/css">
body {width:100%; height:100%; margin:0; padding:0;	background-color:#FAFAFA; font:24px "맑은 고딕",Malgun Gothic, Tahoma;}
* {box-sizing:border-box; -moz-box-sizing:border-box; margin:0; padding:0;}
.clear {clear:both;}
.page {width:210mm;	height:130mm; padding:10mm;	margin:10mm auto; border:1px #D3D3D3 solid;	border-radius:5px; background: white; box-shadow:0 0 5px rgba(0, 0, 0, 0.1);}
@page {size:A4; margin:0;}
table tr th {padding:5px 10px; height:80px;}
table tr td {padding:5px 10px; height:80px;}
.base_table table {border-top:2px solid #999; border-right:2px solid #999; border-left:1px solid #999; border-bottom:1px solid #999; text-align:center;}
.base_table th {border-left:1px solid #999; border-bottom:1px solid #999;}
.base_table td {border-left:1px solid #999; border-bottom:1px solid #999; letter-spacing:-1px;}

@media print {
	/*@page {
		size: landscape;
	}*/
	html, body {width:350px; height:300px; font:12px "맑은 고딕",Malgun Gothic, Tahoma; background-color:#fff;}
	table tr th {padding:1px 2px; height:30px;}
	table tr td {padding:1px 2px; height:30px;}
	
	.page {
		width: 350px;
		height: 300px;
		margin:0; 
		border:initial; 
		border-radius:initial; 
		width:initial; 
		min-height:initial; 
		box-shadow:initial; 
		background: #fff; 
		page-break-after:always;}
	.page-divide {
		page-break-after: always;
	}
	.no-print-page {
		display: none;
	}
	.footer {
		position: fixed;
		bottom: 0;
	}
	.content-block, p {
		page-break-inside: avoid;
	}
}

.btn {
   margin: -20px 0 5px 0;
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
		DecimalFormat df = new DecimalFormat("###,###");
		
		String FACTORY_CODE = request.getParameter("FACTORY_CODE");
		String INPUT_NO = request.getParameter("INPUT_NO");
		String OPMAN_CODE = request.getParameter("OPMAN_CODE");
		ServletContext sc = this.getServletContext();
		ArrayList<WMA321_MODEL> SP_WMA321_OUTPUT_LABEL = null;	
		SP_WMA321_OUTPUT_LABEL = WMA321_REPORT.SP_WMA321_PRT_LABEL(FACTORY_CODE, INPUT_NO, OPMAN_CODE, sc);		
 		WMA321_MODEL WMA321_MODEL_LABEL = SP_WMA321_OUTPUT_LABEL.get(0);
 			

	%>
	
	<div class="page top">
		<div class="btn no-print-page">
			<a onclick="printDiv('printableArea')"><button>인쇄</button></a>
			<a onclick="javascript:self.close()"><button>닫기</button></a>
		</div>
		
		<div class="base_table">
		
			<table width="100%" height="100%" border="0" cellspacing="0" cellpadding="0">

				<tr>
					<th>품 목 명</th>
			    	<th colspan="3"><%=WMA321_MODEL_LABEL.getMATERIAL_NAME() %></th>
			    </tr>
				<tr>
			    	<th>규 격</th>
			    	<th colspan="3"><%=WMA321_MODEL_LABEL.getMATERIAL_SPEC() %></th>
			    </tr>
				<tr>
					<th>수 량</th>
			    	<th><%=WMA321_MODEL_LABEL.getINPUT_QTY() %></th>
    				<th>단 위</th>
			    	<th><%=WMA321_MODEL_LABEL.getUNIT_NAME() %></th>
				</tr>
				<tr>
			    	<th>제 조 일</th>
			    	<th><%=WMA321_MODEL_LABEL.getMANUFACTURE_DATE() %></th>
			    	<th>유통기한</th>
			    	<th><%=WMA321_MODEL_LABEL.getEXPIRE_DATE() %></th>
			  	</tr>
			  	<tr>
<!-- 			    	<td colspan="4" style="height:1.2cm;">바코드 들어갈 곳</td> -->
			    	<td colspan="4" align="center"><img src="http://bwipjs-api.metafloor.com/?bcid=code128&scale=1&text=<%=WMA321_MODEL_LABEL.getEXPIRE_DATE() %>"></td>
			    </tr>
			</table>
		
		</div>	
	</div> 
</body>
</html>
