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

			window.open('test.html', '_blank');
		}
	} else if (userAgent.indexOf("firefox") > -1) {
		return "firefox";
	} else {
		// return "ie";
		return userAgent;
	}
}

function printOpt() {
	var modal = document.getElementById('myModal');

	// Get the button that opens the modal
	var btn = document.getElementById("myBtn");

	// Get the <span> element that closes the modal
	var span = document.getElementsByClassName("close")[0];

	// When the user clicks on the button, open the modal
	modal.style.display = "block";

	// When the user clicks on <span> (x), close the modal
	span.onclick = function() {
		modal.style.display = "none";
	}

	// When the user clicks anywhere outside of the modal, close it
	window.onclick = function(event) {
		if (event.target == modal) {
			modal.style.display = "none";
		}
	}
}

function printOpt2() {
	var modal = document.getElementById('myModal');

	// Get the button that opens the modal
	var btn = document.getElementById("myBtn");

	// Get the <span> element that closes the modal
	var span = document.getElementsByClassName("close")[0];

	// When the user clicks on the button, open the modal
	modal.style.display = "block";

	// When the user clicks on <span> (x), close the modal
	span.onclick = function() {
		modal.style.display = "none";
	}

	// When the user clicks anywhere outside of the modal, close it
	window.onclick = function(event) {
		if (event.target == modal) {
			modal.style.display = "none";
		}
	}
}

function applyOpt() {
	var modal = document.getElementById('myModal');
	
	var chk_title = document.getElementById("chk_title");	
	if (chk_title.checked) {
		document.getElementById("title").style.display = "block";
	} else {
		document.getElementById("title").style.display = "none";
	}
	
	var chk_approve = document.getElementById("chk_approve");	
	if (chk_approve.checked) {
		document.getElementById("approve").style.display = "block";
	} else {
		document.getElementById("approve").style.display = "none";
	}
	
	var chk_content = document.getElementById("chk_content");	
	if (chk_content.checked) {
		document.getElementById("content").style.display = "block";
	} else {
		document.getElementById("content").style.display = "none";
	}
	
	var chk_statement = document.getElementById("chk_statement");	
	if (chk_statement.checked) {
		document.getElementById("statement").style.display = "block";
	} else {
		document.getElementById("statement").style.display = "none";
	}
	
	modal.style.display = "none";
}

function applyOpt2() {
	var modal = document.getElementById('myModal');
	
	var radio_01 = document.getElementById("radio_01");	
	if (radio_01.checked) {
		for (var i=0;i<document.getElementsByName('idNoPrint').length;i++){
		    document.getElementsByName('idNoPrint')[i].className = "";
		}
		for (var i=0;i<document.getElementsByName('idPageDivide').length;i++){
		    document.getElementsByName('idPageDivide')[i].className = "";
		}
		for (var i=0;i<document.getElementsByName('nameSector').length;i++){
		    document.getElementsByName('nameSector')[i].className = "sector";
		}
		document.getElementById('idBody').style.width = "900px";
		document.getElementById('ss1').disabled = true;
		document.getElementById('ss2').disabled = false;
		
		localStorage.setItem('barcodeOpt', '1');
	} 
	
	var radio_02 = document.getElementById("radio_02");	
	if (radio_02.checked) {
		for (var i=0;i<document.getElementsByName('idNoPrint').length;i++){
		    document.getElementsByName('idNoPrint')[i].className = "no-print-page";
		}
		for (var i=0;i<document.getElementsByName('idPageDivide').length;i++){
		    document.getElementsByName('idPageDivide')[i].className = "page-divide";
		}
		for (var i=0;i<document.getElementsByName('nameSector').length;i++){
		    document.getElementsByName('nameSector')[i].className = "sector2";
		}
		document.getElementById('idBody').style.width = "360px";
		document.getElementById('ss1').disabled = false;
		document.getElementById('ss2').disabled = true;
		
		localStorage.setItem('barcodeOpt', '2');
	}
	
	modal.style.display = "none";
}

function closeOpt() {
	var modal = document.getElementById('myModal');

	var btn2 = document.getElementById("btnClose");
	modal.style.display = "none";
}

function viewKorean(num) {
	var hanA = new Array("", "일", "이", "삼", "사", "오", "육", "칠", "팔", "구", "십");
	var danA = new Array("", "십", "백", "천", "", "십", "백", "천", "", "십", "백",
			"천", "", "십", "백", "천");
	var result = "";
	for (i = 0; i < num.length; i++) {
		str = "";
		han = hanA[num.charAt(num.length - (i + 1))];
		if (han != "")
			str += han + danA[i];
		if (i == 4)
			str += "만";
		if (i == 8)
			str += "억";
		if (i == 12)
			str += "조";
		result = str + result;
	}
	if (num != 0)
		result = result + "원";
	return result;
}

function inputNumberFormat(obj) { 
	var totQty = 0;
	var lotQty = 0;
	
	lotQty = Number(document.getElementsByName("Lot" + obj.name)[0].value.replace(",", ""));
	
	for (var i=0;i<document.getElementsByName(obj.name).length;i++){
		totQty = totQty + Number(document.getElementsByName(obj.name)[i].value.replace(",", ""));
	}
	
	if (Number(totQty) > lotQty) {
		obj.value = "";
		alert('LOT수량을 초과하여 입력할 수 없습니다.');
		return;
	}
	
	var index; 
	var elements = document.getElementsByName(obj.name);
	for (var i=0; i<elements.length; i++) { 
		if (elements[i] == obj) { 
			index = i;
			break; 
		} 
	} 
	
	obj.value = comma(uncomma(obj.value)); 
	document.getElementsByName("namePackingQty" + obj.name)[index].value = obj.value;
} 

function comma(str) { 
    str = String(str); 
    return str.replace(/(\d)(?=(?:\d{3})+(?!\d))/g, '$1,'); 
} 

function uncomma(str) { 
    str = String(str); 
    return str.replace(/[^\d]+/g, ''); 
}

function onLoad() {	
	var barcodeOpt = localStorage.getItem('barcodeOpt');
    if (barcodeOpt == "1") {
    	document.getElementById("radio_01").checked = true;
    	document.getElementById("barcodeOpt").style.display = "none";
    } else if (barcodeOpt == "2") {
    	document.getElementById("radio_02").checked = true;
    	document.getElementById("barcodeOpt").style.display = "block";
    }
    
    applyOpt2();
}