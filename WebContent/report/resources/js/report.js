document.oncontextmenu = function(e) {
	alert("오른쪽버튼을 이용할 수 없습니다.");
	return false;
}

function printDiv(divName) {
//	window.print();

	var userAgent = navigator ? navigator.userAgent.toLowerCase() : "other";
	if (userAgent.indexOf("chrome") > -1) {
		window.print();
	} else if (userAgent.indexOf("safari") > -1) {
		return "safari";
	} else if (userAgent.indexOf("msie") > -1 || navigator.appVersion.indexOf('Trident/') > 0) {
		try {
			// 참고로 IE 5.5 이상에서만 동작함

			// 웹 브라우저 컨트롤 생성
			var webBrowser = '<OBJECT ID="previewWeb" WIDTH=0 HEIGHT=0 CLASSID="CLSID:8856F961-340A-11D0-A96B-00C04FD705A2"></OBJECT>';

			// 웹 페이지에 객체 삽입
			document.body.insertAdjacentHTML('beforeEnd', webBrowser);

			// ExexWB 메쏘드 실행 (7 : 미리보기 , 8 : 페이지 설정 , 6 : 인쇄하기(대화상자))
			previewWeb.ExecWB(7, 1);

			// 객체 해제
			previewWeb.outerHTML = "";
		} catch (e) {
//			alert("- 도구 > 인터넷 옵션 > 보안 탭 > 신뢰할 수 있는 사이트 선택\n   1. 사이트 버튼 클릭 > 이 영역에 있는 모든 사이트에 대해 서버 검증 체크 X > 사이트 추가\n  2. 사용자 지정 수준 클릭 > 스크립팅하기 안전하지 않은 것으로 표시된 ActiveX 컨트롤 (사용)으로 체크\n\n※ 위 설정은 프린트 기능을 사용하기 위함임");

			window.open('ieManual.html', '_blank');
		}
	} else if (userAgent.indexOf("firefox") > -1) {
		return "firefox";
	} else {
		// return "ie";
		return userAgent;
	}
}

// 출력물 엑셀 변환
function exportHtml(exportGbn) {

	var form = document.createElement('form');
	form.setAttribute("style", "display:none;");
	form.method = "POST";
	
	form.action = '../ConvertExcel/' + exportGbn + 'Excel.jsp';

	var input = document.createElement('textarea');
	input.setAttribute("type", "hidden");
	input.setAttribute("name", "excel_data");
	input.value = document.querySelector('.subpage').innerHTML;
	
	form.appendChild(input);
	
	document.body.appendChild(form);
	
	form.submit();
	
	document.body.removeChild(form);
}