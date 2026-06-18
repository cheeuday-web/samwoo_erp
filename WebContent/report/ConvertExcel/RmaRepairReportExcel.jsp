<%
 request.setCharacterEncoding("utf-8");
 response.setContentType("application/vnd.ms-excel");
 response.setCharacterEncoding("utf-8");
 response.setHeader("Content-Disposition", "attachment; filename=\"RmaRepairReport.xls\"");
 response.setHeader("Pragma", "no-cache");
 response.setHeader("Cache-Control", "no-cache");
 out.print("<meta http-equiv=\"Content-Type\" content=\"application/vnd.ms-excel; charset=utf-8\">");
%>
<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:x="urn:schemas-microsoft-com:office:excel" xmlns="http://www.w3.org/TR/REC-html40">
<head>
<style type="text/css">
body {
	width: 100%;
	height: 100%;
	margin: 0;
	padding: 0;
	font: 11px "맑은 고딕", Malgun Gothic, Tahoma;
}

* {
	box-sizing: border-box;
	-moz-box-sizing: border-box;
	margin: 0;
	padding: 0;
}

.clear {
	clear: both;
}

table tr td {
	padding: 1px;
}

table {
	border-collapse: collapse;
}

.page {
	width: 23cm;
	min-height: 29.7cm;
	padding: 1cm;
	margin: 1cm auto;
	border-radius: 5px;
	box-shadow: 0 0 5px rgba(0, 0, 0, 0.1);
}

@page {
	size: A4;
	margin: 0;
}

.subpage {
	padding: 0.5cm;
	/* height: 276mm; */
}



.ttitle {
	width: 100%;
	text-align: center;
	font-size: 24px;
	border: 1px solid #999;
	background:#ffff99;
	margin-top: 5px;
	padding: 3px 0px;
	margin-bottom: 10px;
	position: relative;
}

.ttitle td{font-weight:600; text-align:center; height:50px;}



.ft03_s {
	text-align: center;
	margin-bottom: 10px;
}

.ft04_s {
	text-align: left;
	margin-bottom: 5px;
}

.ft05_s {
	text-align: right;
	margin-bottom: 5px;
	font-weight: 600;
}

.ft07_s {
	padding-top: 15px;
}

.fl14 {
	line-height: 14px;
}

.fl16 {
	line-height: 16px;
}



.base_table table {
	border-collapse: collapse;
	table-layout: fixed;
	margin-bottom: 15px;
	border: 1px solid #999;
}

.base_table th {
	border-left: 1px solid #999;
	border-bottom: 1px solid #999;
	border-right: 1px solid #999;
	padding: 5px 10px;
	height:24px;
	text-align: left;
	vertical-align: middle;
	font-size: 11px;
	line-height: 12px;
	font-weight: 500;
	color: #000;
}



.base_table td {
	padding: 5px 10px;height:24px;
	font-size: 11px;
	line-height: 12px;
	vertical-align: middle;
	color: #000;
	font-weight: 300;
	border: 1px solid #999;
}



.base_table02 table {
	border-collapse: collapse;
	table-layout: fixed;
	margin-bottom: 5px;
	border: none;
}

.base_table02 th {
	border: 1px solid #999;
	background-color: #f0d3b9;
	padding: 5px 10px;
	text-align: center;
	height:24px;
	vertical-align: middle;
	font-size: 11px;
	line-height: 12px;
	font-weight: 500;
	color: #000;
}

.base_table02 td {
	height:24px;
	 border: 1px solid #999;
	padding: 5px 10px;
	font-size: 11px;
	text-align: center;
	line-height: 12px;
	vertical-align: middle;
	color: #000;
	font-weight: 300;
}


.input_v_c input {
	vertical-align: -2px;
}

.mg_1p {
	margin-bottom: 1%;
}

.bg_g {
	background: #e3e3e3;
}

}

.tr {
	text-align: right;
}

.bol {
	display: block;
}

.tl {
	text-align: left;
}

.tc {
	text-align: center;
}

.fw6 {
	font-weight: 600;
}

.fs10 {
	font-size: 10px;
}

.pd_f10 {
	padding-left: 10px;
}

.wd_15 {
	width: 13px;
	display: inline-block;
}

.wd_16 {
	width: 45px;
	display: inline-block;
}

.ft08_s {
	text-align: right;
	padding-right: 100px;
	font-weight: 600;
	padding-bottom: 20px;
	margin-top: 24px;
}

.ft09_s {
	text-align: right;
	padding-right: 70px;
	padding-bottom: 20px;
}

.logo {
	position: relative;
	overflow: visible !important;
	display: both;
}

.logo img {
	position: absolute;
	right: 3px;
	margin-top: 10px;
}

.foot02 {
	font-size: 9px;
	height: 25px;
}

.foot03 {
	float: left;
	width: 33%;
	font-size: 11px;
}

.foot04 {
	float: left;
	width: 33%;
	text-align: center;
	font-size: 11px;
}

.foot05 {
	float: right;
	width: 33%;
	text-align: right;
	font-size: 11px;
}

.btn {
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

h3 {
	display: block;
	padding-bottom: 10px;
 font-size:13px;
}

.txt_post {
	overflow: hidden;
	text-overflow: ellipsis;
	display: -webkit-box;
	-webkit-line-clamp: 3;
	-webkit-box-orient: vertical;
	overflow: hidden;
	word-wrap: break-word;
	line-height: 1.2em;
	height: 130px;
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

.top {
	width: 100%;
	border-top: 2px solid #999;
	margin-bottom: 20px;
	padding-top: 110px;
}
</style>
</head>

<body>
<% out.print(request.getParameter("excel_data")); %>
</body>
</html>