<%@ page contentType="text/html; charset=utf-8" pageEncoding="utf-8" %>
<%@ page import="java.util.*" %>
<%@ page import="com.report.model.SA.WSA400.*" %>
<%@ taglib prefix="c"  uri = "http://java.sun.com/jsp/jstl/core" %>
<%@ taglib prefix="fmt" uri="http://java.sun.com/jsp/jstl/fmt" %>
<jsp:useBean id="dao" class="com.report.service.SA.WSA400.WSA415Service" />

<!DOCTYPE html
  PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
<html xmlns="http://www.w3.org/1999/xhtml">

<head>
  <meta http-equiv="Content-Type" content="text/html; charset=utf-8" />
  <link rel="stylesheet" href="../../resources/css/report.css" />
  <script src="../../resources/js/report.js"></script>
  <title>바코드</title>
  <style type="text/css">
    body,
    pre {
      font: 12px 'Noto Sans KR', sans-serif, "맑은 고딕", Malgun Gothic, Tahoma;
    }

    * {
      box-sizing: border-box;
      -moz-box-sizing: border-box;
      margin: 0;
      padding: 0;
      /* size: landscape; */ /* 가로 방향 설정 */
    }

    .clear {
      clear: both;
    }

    .page {
      width: 90mm;
      min-height: 60mm;
      padding: 6mm 6mm;
      margin: 5mm auto;
      border: 1px #D3D3D3 solid;
      border-radius: 5px;
      background: white;
      box-shadow: 0 0 5px rgba(0, 0, 0, 0.1);
      position: relative;
    }

    @page {
      size: A4;
      margin: 11mm 0mm;
    }


    @media print {
      .footer {
        top: 185mm;
        right: 40px;
      }



      @page {
        size: landscape;
        margin: 3mm 0mm 3mm 0mm;
      }

      body {
        padding-top: 0px;
      }

      .page {
        margin-top: -5px;
        width: 90mm;
        height: 30mm;
        padding: 1mm 3mm;
        border: initial;
        border-radius: initial;
        width: initial;
        min-height: initial;
        box-shadow: initial;
        background: initial;
        page-break-after: always;
      }

    }

    .container {
      display: flex;
      flex-direction: column;
      font-size: 10px;
      font-weight: 600;
    }

    .item {
      display: flex;
    }

    .container01 {
      height: 43mm;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
    }
  </style>
</head>

<body>
	<%
		ServletContext sc=this.getServletContext();
		String packingNos = request.getParameter("PACKING_NO");
		String opman_code = request.getParameter("OPMAN_CODE");
		String[] packingNoArr = null;

		if (packingNos != null && !packingNos.trim().isEmpty()) {
			// 문자열을 쉼표로 분리한 후 Set으로 중복 제거
			Set<String> packingNoSet = new LinkedHashSet<>(Arrays.asList(packingNos.split(",")));
			packingNoArr = packingNoSet.toArray(new String[0]);
		}

		if ( packingNoArr.length == 0) {
			%>
			<script type="text/javascript">
				alert("데이터가 존재하지 않습니다. <br> 계속 문제가 있을 경우 관리자에게 문의해주세요.");
				self.close();
			</script>
			<%
			return;
		}


		ArrayList<WSA415Model> detailList = null;
		int packingNoIndex = 0;
		for (String packingNo : packingNoArr) {
			packingNo = packingNo.trim();
			detailList = dao.WSA415_01_MainList(request, sc, packingNo, opman_code);

			if ( detailList == null || detailList.isEmpty()) {
				%>
				<script type="text/javascript">
					alert(packingNo+" 데이터가 존재하지 않습니다. <br> 계속 문제가 있을 경우 관리자에게 문의해주세요.");
					self.close();
				</script>
				<%
				return;
			}

			int pageSize =4;
			int totalSize = detailList.size();
			int totalPages =(int) Math.ceil((double) totalSize / pageSize);

			WSA415Model WSA415Model = detailList.get(0);

			// 박스 수량 만큼 페이지가 나와야 해서 for문을 추가함.
			for(int m = 0; m<WSA415Model.getMAX_PACKING_SEQNO(); m++){
				for(int i = 0; i<totalPages; i++){

				%>

		<div class="page ">
			<%
				if (packingNoIndex == 0 && m == 0 && i == 0) {
			%>
			<div class="btn no-print-page" style="margin-top: 5px;">
				<a onclick="printDiv('printableArea')"><button>인쇄</button></a>
				<a onclick="javascript:self.close()"><button>닫기</button></a>
			</div>
			<%
				}
			%>
			<div class="container01">
				<div class="container">
					<div class="item">
				<span style="width: 60%; display: inline-block;font-size: 10px;"> <span style="display: block; font-weight: 100;"> Customer
				  </span><%= WSA415Model.getCUSTOMER_NAME() %></span>
						<span style="width: 40%; padding-right :2px; padding-top:3px;">
					<img src="http://bwipjs-api.metafloor.com/?bcid=code128&scale=1&text=<%= WSA415Model.getPACKING_NO() %>" style="width:125px;height: 26px">
				   <span style="font-size: 10px;font-weight: bold;">PK No - <%= WSA415Model.getPACKING_NO() %></span>
				</span>
					</div>
					<div style="margin-top: 5px;" class="item">
						<span style="font-size: 10px;font-weight: 300;">Descripiton</span>
					</div>
					<%
						int iRow = 0;
						int dSize = 4;
						int startIdx = i * pageSize;
						int endIdx = Math.min((i + 1) * pageSize, totalSize);

						WSA415Model  WSA415_02Model = null;
						for(int j = startIdx; j < endIdx; j++) {
							WSA415_02Model = detailList.get(j);
					%>
					<div class="item">
						<span style="width: 80%;font-size: 12.5px;"><%= WSA415_02Model.getMATERIAL_NAME() %></span>
						<span style="width: 20%;font-size: 12.5px;font-weight: bold;text-align: right; padding-right :2px"><fmt:formatNumber value="<%= WSA415_02Model.getPACKING_QTY()%>" pattern="#,###" />PCS</span>
					</div>
					<%
						}
					%>
					<%
						int remainingRows = pageSize - (endIdx - startIdx);
						for (int q = 0; q < remainingRows; q++) {
					%>
					<div class="item">
						<span style="width: 60%;"> </span> <span> </span>
						<span style="width: 60%;"> </span> <span> </span>
						<span style="width: 60%;"> </span> <span> </span>
						<span style="width: 60%;"> </span> <span> </span>
					</div>
					<%
						}
					%>
				</div>

				<div
						style=" font-weight: bold;margin-left: 20px; font-size: 13px;  height: 100%; vertical-align: bottom; display: flex; justify-content: flex-end; flex-direction: column;">
					Sam Woo Electronics co., Ltd
				</div>

			</div>
		</div>
	<%
				}
			}
			packingNoIndex++;
		}
   %>
</body>

</html>