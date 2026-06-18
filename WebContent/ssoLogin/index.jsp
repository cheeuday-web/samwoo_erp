<%@ page contentType="text/html; charset=utf-8" pageEncoding="utf-8"%>
<%@ page import="java.util.*"%>
<%@ page import = "javax.crypto.IllegalBlockSizeException" %>
<jsp:useBean id="AESCipher" class="com.etc.AESCipher" />

<!DOCTYPE HTML>
<html manifest="">

<head>
<meta http-equiv="X-UA-Compatible" content="IE=edge">
<meta charset="UTF-8">
<meta name="viewport"
content="width=device-width, initial-scale=1, maximum-scale=10, user-scalable=yes">
<link href="loader.css" rel="stylesheet" type="text/css" />
<script type="text/javascript" src="../resources/js/AesUtil.js"></script>
<script type="text/javascript" src="../resources/js/aes.js"></script>
<script type="text/javascript" src="../resources/js/pbkdf2.js"></script>
<script type="text/javascript" src="../resources/js/var.js"></script>

<title>HCARBON SRM</title>
</head>
<%
	request.setCharacterEncoding("utf-8");

	if (request.getParameter("emp") == null) {
%>
		<script>alert('유효한 로그인 정보가 아닙니다.'); window.close(); window.location.replace('../login');</script>
<%
		return;
	}
	
	String param = request.getParameter("emp");
	
	String user = null;
	try {
		user = AESCipher.decrypt(param); 
	} catch (IllegalBlockSizeException e) {
%>
		<script>alert('유효한 로그인 정보가 아닙니다.'); window.close(); window.location.replace('../login');</script>
<%
		return;
	}
%>

<input type="text" id="uuid" value=<%=user %> style="display:none;">

<script>
    function init() {
        const user = document.querySelector('#uuid').value;

        var xhr = new XMLHttpRequest();
        xhr.onreadystatechange = function () {
            if (xhr.readyState === 4) {
                if (xhr.status === 200) {

                    var userLang = navigator.language || navigator.userLanguage;    
                    
                    var obj = JSON.parse(xhr.responseText);
    				
    				if (obj.success == 'false' || obj.success == false) {
    				  alert(obj.message);
    					window.close();
    					window.location.replace('../login');
    					return;
    				}
    	
                    if (obj.data.length == 0) {
                        alert('유효한 로그인 정보가 아닙니다.');
                        window.close();
                        window.location.replace('../login');
                        return;
                    }
                    
                    if (userLang == 'ko' || userLang.substring(0,2) == 'ko') {
    	                    userLang = 'ko_KR';
    	            } else if (userLang == 'en' || userLang.substring(0,2) == 'en') {
    	                    userLang = 'en_US';
    	            } else if (userLang == 'zh' || userLang.substring(0,2) == 'zh') { 
    	                    userLang = 'zh_CN';
    	            } else if (userLang == 'vi' || userLang.substring(0,2) == 'vi') { 
    	                    userLang = 'vi_VN';
    	            } else if (userLang == 'th' || userLang.substring(0,2) == 'th') { 
    	                    userLang = 'th_TH';
    	            } else {          
    	                    userLang = 'en_US';
    	            }

                    window.localStorage.setItem('lang', userLang);
                    window.sessionStorage.setItem('loginFlagUser', obj.data[0].USER_ID);
                    window.sessionStorage.setItem('viewFlag', '01');

                    window.location.replace('../');
                }
            }
        };

        const query = 'USERID=' + user + '&USERPASS=' + encodeURIComponent(calAES(pw));
        xhr.open("GET", "../com/login/jvLogin02?" + query, true);
        xhr.send(null);

        history.replaceState({}, null, location.pathname);
    }

    function calAES(pw) {
        var keySize = 128;
        var iterations = iterationCount = 10000; 
        var iv = "F27D5C9927726BCEFE7510B1BDD3D137";
        var salt = "3FF2EC019C627B945225DEBAD71A01B6985FE84C95A70EB132882F88C0A59A55";
        var passPhrase = "passPhrase passPhrase aes encoding algorithm"; 
        var plainText = "AES ENCODING ALGORITHM PLAIN TEXT";
        
        var aesUtil = new AesUtil(keySize, iterationCount)

        return aesUtil.encrypt(salt, iv, passPhrase, pw);
    }
</script>

<body onLoad="init()">
    <div id="loadingSplash">
        <div id="loadingSplashTop"></div>
        <div id="loadingSplashBottom"></div>
        <div class="loading-fading-circle" id="loadingSplashCircles">
            <div class="loading-circle-1 loading-circle"></div>
            <div class="loading-circle-2 loading-circle"></div>
            <div class="loading-circle-3 loading-circle"></div>
            <div class="loading-circle-4 loading-circle"></div>
            <div class="loading-circle-5 loading-circle"></div>
            <div class="loading-circle-6 loading-circle"></div>
            <div class="loading-circle-7 loading-circle"></div>
            <div class="loading-circle-8 loading-circle"></div>
            <div class="loading-circle-9 loading-circle"></div>
            <div class="loading-circle-10 loading-circle"></div>
            <div class="loading-circle-11 loading-circle"></div>
            <div class="loading-circle-12 loading-circle"></div>
        </div>
    </div>
</body>

</html>
