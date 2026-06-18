<%
 request.setCharacterEncoding("utf-8");
 response.setContentType("application/vnd.ms-excel");
 response.setCharacterEncoding("utf-8");
 response.setHeader("Content-Disposition", "attachment; filename=\"PartInvoiceReport.xls\"");
 response.setHeader("Pragma", "no-cache");
 response.setHeader("Cache-Control", "no-cache");
 out.print("<meta http-equiv=\"Content-Type\" content=\"application/vnd.ms-excel; charset=utf-8\">");
%>
<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:x="urn:schemas-microsoft-com:office:excel" xmlns="http://www.w3.org/TR/REC-html40">
<head>



<style type="text/css">
@import url('https://fonts.googleapis.com/css2?family=Roboto:wght@300;400;500;700&display=swap');
body {width:100%; height:100%;  margin:0; padding:0; font:11px "Roboto", Tahoma; font-weight: 300;}
* {box-sizing:border-box; -moz-box-sizing:border-box; margin:0; padding:0;}
.clear {clear:both;}
table tr td {padding:1px; }
table{border-collapse: collapse;}
.page {  width: 21cm;
  min-height: 29.7cm;
  padding: 1cm;
  margin: 1cm auto;
  border-radius: 5px;
  box-shadow: 0 0 5px rgba(0, 0, 0, 0.1);}
  
  
@page {size:A4; margin:0;}

.subpage {
  padding: 0.5cm;
  /* height: 276mm; */
}


.tit {width:100%;  margin-top:20px;  display: block; height: 70px;}
.title {width:100%; text-align:center; font-size:22px; border-top:1px solid #999; border-bottom:1px solid #999;  padding:2px 0px;  position:relative;}

.tit_left {float: left; width:45%; padding-left: 45px;}

.font01{text-align:left; font-size:11px; line-height: 18px;}
.tit_right {float: right; text-align:right; width:35%; padding-top: 40px; }


.tit_right .font00{width:240px; text-align:right; padding:3px; height:15px; font-size:11px;}
.ft03_s {text-align: left; clear: both; font-size:10px;}
.ft04_s {text-align: left;  margin-left:36px; padding: 5px 0px; border-top: 1px solid #ececec;border-bottom: 1px solid #ececec;}
.ft05_s {text-align: right; margin-bottom: 5px; font-weight: 500; font-size:10px;}
.ft07_s {padding-top: 15px;}

.tit_right .font01{width:250px; text-align:left; padding:3px; height:16px;font-size:10px; font-weight:500; }
.tit_right .font02{width:250px; text-align:left; padding:3px; height:20px;font-size:10px; font-weight:500; }

.base_table02 table {border-collapse: collapse; table-layout: fixed; margin-bottom: 5px; border:1px solid #999;}
.base_table02 th {border:1px solid #b3b3b3; background-color: #f0d3b9; padding:3px; text-align:LEFT;  vertical-align:middle; font-size:10px;  line-height:12px; font-weight:500; color:#000;}
.base_table02 td {border:1px solid #b3b3b3; padding:3px; font-size:10px; text-align:left;  line-height:12px; vertical-align:middle; color:#000; font-weight:300;}

.input_v_c input {vertical-align:-2px;}
.mg_1p {margin-bottom:1%;}

.tr{text-align: right;}
.bol{display: block;}
.tl{text-align: left;}
.tc{text-align: center;}
.fw6{font-weight: 500;}
.fw5{font-weight: 500;}

.fs10{font-size: 11px;}


.logo {position:relative; overflow:visible !important; display: both; }
.logo img {position:absolute; right:3px;margin-top:0px;}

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

.ft10_s{text-align: left;  padding-right: 100px; padding-bottom: 5px; font-size: 12px; border-bottom: 1px solid #999;}
.ft11_s{text-align: right;  padding-bottom: 5px; font-size: 12px; margin-top: 5px;  width:200px; text-align:center; margin-left:360px;}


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

.top{width: 100%; margin-bottom: 10px; padding-top: 10px; line-height: 14px;}
.st01{width: 90px; display: inline-block; font-size: 11px;}
.st02{width: 125px; display: inline-block;}
.ft09{display: block; float: left; width:640px;  line-height: 16px; margin-top: 10px;font-size: 11px;padding: 10px 0px; border-top: 1px solid #ececec;  background-color:#999;
border-bottom: 1px solid #ececec; margin-bottom: 15px;}
</style>


</head>

<body>
<% out.print(request.getParameter("excel_data")); %>
</body>
</html>