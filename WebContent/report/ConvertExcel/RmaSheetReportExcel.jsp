<%
 request.setCharacterEncoding("utf-8");
 response.setContentType("application/vnd.ms-excel");
 response.setCharacterEncoding("utf-8");
 response.setHeader("Content-Disposition", "attachment; filename=\"RmaSheetReport.xls\"");
 response.setHeader("Pragma", "no-cache");
 response.setHeader("Cache-Control", "no-cache");
 out.print("<meta http-equiv=\"Content-Type\" content=\"application/vnd.ms-excel; charset=utf-8\">");
%>
<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:x="urn:schemas-microsoft-com:office:excel" xmlns="http://www.w3.org/TR/REC-html40">
<head>

<style type="text/css">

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
	width: 297mm;
	/* height: 210mm; */
	padding: 20mm;
	margin: 15mm auto;
	border: 1px #D3D3D3 solid;
	border-radius: 5px;
	background: white;
	box-shadow: 0 0 5px rgba(0, 0, 0, 0.1);
}

@page {
	size: A4;
	margin: 0;
}
           
.ttile{
	width: 100%;
	text-align: center;
	font-size: 16px;
	border-top: 1px solid #999;
	border-bottom: 1px solid #999;
	font-family: 'Play', sans-serif;
	margin-top: 5px; font-weight:600;
	padding: 3px 0px; height:40px;
	margin-bottom: 10px;
	position: relative;
	height:45px;
}

.fl14 {
	line-height: 14px;
}

.fl16 {
	line-height: 16px;
}



.base_table02 table {
	border-collapse: collapse;
	table-layout: fixed;
	margin-bottom: 5px;
	border: 1px solid #999;
}

.base_table02 th {
	border: 1px solid #b3b3b3;
	background-color: #f9ebde;
	padding: 5px;
	text-align: center;
	font-family: 'Play', sans-serif;
	vertical-align: middle;
	font-size: 10px;
	line-height: 10px;
	font-weight: 500;
	color: #000;
	height:30px;
}

.base_table02 th:last-child {
	border-right: 1px solid #b3b3b3;
}

.base_table02 td {
	height:30px;
	border: 1px solid #b3b3b3;
	padding: 5px;
	font-size: 10px;
	text-align: center;
	line-height: 12px;
	vertical-align: middle;
	color: #000;
	font-weight: 300;
}


.input_v_c input {
	vertical-align: -2px;
}

.fs10 {
	font-size: 10px;
}
</style>
</head>

<body>
<% out.print(request.getParameter("excel_data")); %>
</body>
</html>