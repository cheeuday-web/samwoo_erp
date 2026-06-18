<%@ page language="java" contentType="text/html; charset=UTF-8"	pageEncoding="UTF-8"%>
<%@ page import="java.util.*"%>
<%@ page import="java.text.*"%>
<%@ page import="org.json.simple.*"%>
<%@ page import="org.json.simple.parser.JSONParser"%>
<%@ page import="com.report.model.MA.WMA600.*"%>
<jsp:useBean id="WMA621_LABEL" class="com.report.service.MA.WMA600.RackBarcodeService" />

<!DOCTYPE html>
<html xmlns="http://www.w3.org/1999/xhtml">
<head>

<meta charset="utf-8">
<script src="https://cdnjs.cloudflare.com/ajax/libs/jquery/3.2.1/jquery.min.js"></script>
<script src="../../resources/js/jquery-barcode.js"></script>
<link rel="stylesheet" href="https://use.fontawesome.com/releases/v5.0.13/css/all.css" integrity="sha384-DNOHZ68U8hZfKXOrtjWvjxusGo9WQnrNx2sqG0tfsghAvtVlRW3tvkXWZh58N9jp" crossorigin="anonymous">
<script src="../../resources/js/report.js"></script>
<meta http-equiv="Content-Type" content="text/html; charset=utf-8" />
<title>라벨 출력</title>
<link rel="preconnect" href="https://fonts.gstatic.com">
<link href="https://fonts.googleapis.com/css2?family=Noto+Sans+KR&family=Roboto:ital,wght@0,500;1,900&display=swap" rel="stylesheet">
<style type="text/css">
	body,
    pre {
		font: 12px 'Noto Sans KR', sans-serif, "맑은 고딕", Malgun Gothic, Tahoma;
		align-items: center;
		justify-content: center;
    }

    * {
		box-sizing: border-box;
		-moz-box-sizing: border-box;
    }


    .page {
		width: 8cm;
		height: 2.9cm;
		display: flex;
		justify-content: center;
		align-items: center;
		border-radius: 5px;
		background: white;
		box-shadow: 0 0 5px rgba(0, 0, 0, 0.1);
    }


	@media print {


		html,
		body {
			border: none;
			font: 12px "맑은 고딕", Malgun Gothic, Tahoma;
			align-items: center;
			justify-content: center;
			margin: 0px;
		}
		
		
		@page {
			width: 8cm;
			height: 2.9cm;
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

	.base_table table {
		border-collapse: collapse;
		table-layout: fixed;
		border: solid 2px #333;
		width: 7.5cm;
		height: 2.7cm;
	}
	
	.base_table td {
		border: none;
		font-size: 18px;
		font-weight: 600;
		vertical-align: middle;
		line-height: 18px;
		overflow-wrap: break-word;
		color: #000;
		text-align: center;
	}
	
	span {
		padding: 5px;
		font-size: 18px;
		vertical-align: middle;
	}

    .company_name {
		font-size: 20px;
		margin-bottom: 8px;
    }

    .bacode {
		width: 5.9cm;
		font-size: 26px;
   
}
    
    .bacode_name {
		font-size: 13px;
		float: left;
		margin-left: -33px;
		transform: rotate(-90deg);
		width: max-content;
		padding: 0px;
    }

    .logo_label_img {		
		background: url(../../../resources/img/logo_label_img.png);
		transform: rotate(-90deg);
		z-index: 999;
		position: absolute;
		right: 11px;
		top: 39px;
		width: 50px;
		height: 25px;
    }
    
    .line {
		border-left:2px solid #000;
		position: absolute;
		height:80px;
		z-index: 999;
    }

    .base_table{
		position: relative;
    }
    .bacode_contain {
		padding-left: 0.2cm;
		width: 8cm;
    }
</style>
</head>

<body>

<%	
		request.setCharacterEncoding("utf-8");

		ServletContext sc = this.getServletContext();
		ArrayList<RackBarcodeModel> SP_WMA621_REPORT = WMA621_LABEL.SP_WMA621_PRT_LABEL(request, sc);
		int tSize = 1;
		RackBarcodeModel WMA621_MODEL = null;
		SimpleDateFormat dateFormat = new SimpleDateFormat("yyyy-MM-dd a hh:mm:ss");
		String today = dateFormat.format(new Date());
		System.out.println(SP_WMA621_REPORT.size());
		if (SP_WMA621_REPORT.size() == 0) {
	%>
	<script>
			alert("데이터가 없습니다.")
	</script>
	<%
			return;
		}
		
	
		DecimalFormat df = new DecimalFormat("###,###");
		for (int i=0; i<SP_WMA621_REPORT.size(); i++) {
			WMA621_MODEL = SP_WMA621_REPORT.get(i);
	%>

			<%
				
				if (i == 0) {
    %>
		<div class="btn no-print-page">
		<a onclick="printDiv('printableArea')"><button>인쇄</button></a>
		 <a onclick="javascript:self.close()"><button>닫기</button></a>
	</div>
	<%
    			}
    			%>
	 <div class="page">
 
    <div class="base_table ">
      <span class="line"></span>
      <span class="logo_label_img"></span>
      <table>
        <tr>
          <td>
            <div class="bacode" name="bcTarget<%=i%>" style="padding: 0px; overflow: auto; width:180px; margin:auto; transform: scale(1.0,1.5); z-index: 0;">
            </div>
          </td>
          <td style="width:7mm;">
            
          </td>
          <td style="width:6mm;">
            <span class="bacode_name"><%=WMA621_MODEL.getPLANT_NAME() %> <%=WMA621_MODEL.getWL_NAME()%></span>
          </td>
        </tr>
		<script type="text/javascript">
			$("[name='bcTarget<%=i%>']").barcode("<%= WMA621_MODEL.getBARCODE()%>",  "code128", {barWidth:2, barHeight:120, showHRI: false, fontSize: 10});  
		</script>
      </table>
    </div>
  </div>
  <div class="page-divide"></div>
<%}%>
  </body>

</html>