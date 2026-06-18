const ipAddr = '../';
function openWin() {
  var popupWidth = 600;
  var popupHeight = 400;

  var popupX = window.screen.width / 2 - popupWidth / 2; // 만들 팝업창 width 크기의 1/2 만큼 보정값으로 빼주었음
  var popupY = window.screen.height / 2 - popupHeight / 2; // 만들 팝업창 height 크기의 1/2 만큼 보정값으로 빼주었음

  window.open(
    'info_search.html',
    '_blank',
    'status=no, height=' +
      popupHeight +
      ', width=' +
      popupWidth +
      ', left=' +
      popupX +
      1 +
      ', top=' +
      popupY
  );
}

function moveFocus(next) {
  if (event.keyCode == 13) {
    document.getElementById(next).focus();
  }
}

function caps_lock(e) {
  var keyCode = 0;
  var shiftKey = false;
  keyCode = e.keyCode;
  shiftKey = e.shiftKey;
  if (
    (keyCode >= 65 && keyCode <= 90 && !shiftKey) ||
    (keyCode >= 97 && keyCode <= 122 && shiftKey)
  ) {
    show_caps_lock();
    setTimeout('hide_caps_lock()', 3500);
  } else {
    hide_caps_lock();
  }
}

function show_caps_lock() {
  document.getElementById('capslock').style.display = 'block';
}

function hide_caps_lock() {
  document.getElementById('capslock').style.display = 'none';
}

// AES 암호화
function calAES(pw) {
  var keySize = 128;
  var iterations = (iterationCount = 10000);
  var iv = 'F27D5C9927726BCEFE7510B1BDD3D137';
  var salt = '3FF2EC019C627B945225DEBAD71A01B6985FE84C95A70EB132882F88C0A59A55';
  var passPhrase = 'passPhrase passPhrase aes encoding algorithm';
  var plainText = 'AES ENCODING ALGORITHM PLAIN TEXT';

  var aesUtil = new AesUtil(keySize, iterationCount);

  return aesUtil.encrypt(salt, iv, passPhrase, pw);
}

function Login() {
  var userID = document.getElementById('userID').value;
  var userPW = document.getElementById('userPW').value;
  var LocalSave = document.getElementById('login_save').checked;

  var agent = navigator.userAgent.toLowerCase();
  var browser;
  if (agent.indexOf('msie') > -1) {
    browser = 'ie' + agent.match(/msie (\d+)/)[1];
  } else if (agent.indexOf('trident') > -1) {
    browser = 'ie11';
  } else if (agent.indexOf('edge') > -1) {
    browser = 'edge';
  } else if (agent.indexOf('firefox') > -1) {
    browser = 'firefox';
  } else if (agent.indexOf('opr') > -1) {
    browser = 'opera';
  } else if (agent.indexOf('chrome') > -1) {
    browser = 'chrome';
  } else if (agent.indexOf('safari') > -1) {
    browser = 'safari';
  }

  if (browser.indexOf('ie') !== -1) {
    alert(
      'SRM 시스템은\n크로미움(chrome, edge 등) 기반 브라우저에 최적화 되었습니다.\n최적화 브라우저에서 로그인 해주세요.\n감사합니다.'
    );
    return;
  }

  var userLang = navigator.language || navigator.userLanguage;
  if (userID == '') {
    alert(
      userLang == 'ko' || userLang == 'ko-KR'
        ? '아이디를 입력해주세요!'
        : 'Chcked Id'
    );
    document.getElementById('userID').focus();
    return;
  }

  if (userPW == '') {
    alert(
      userLang == 'ko' || userLang == 'ko-KR'
        ? '비밀번호를 입력해주세요!'
        : 'Chcked Password'
    );
    document.getElementById('userPW').focus();
    return;
  }

  const requestBody = {
    USERID: userID,
    USERPASS: calAES(userPW),
  };

  fetch(ipAddr + 'com/login/jvLogin02', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      // or 'Content-Type': 'application/x-www-form-urlencoded' if your backend expects form data
    },
    body: JSON.stringify(requestBody),
    // For form data format, use: body: new URLSearchParams(requestBody)
  })
    .then((e) => e.json())
    .then((e) => {
      if (e.success == 'false' || e.success == false) {
        alert(e.message);
        return;
      }

      if (e.data.length == 0) {
        var userLang = navigator.language || navigator.userLanguage;
        alert(
          userLang == 'ko' || userLang == 'ko-KR'
            ? '아이디 또는 패스워드를 확인하세요.'
            : 'Chcked Id or Password'
        );
        return;
      }

      var userLang = navigator.language || navigator.userLanguage;

      if (userLang == 'ko' || userLang.substring(0, 2) == 'ko') {
        // 한국어
        userLang = 'ko_KR';
      } else if (userLang == 'en' || userLang.substring(0, 2) == 'en') {
        // 영어
        userLang = 'en_US';
      } else if (userLang == 'zh' || userLang.substring(0, 2) == 'zh') {
        // 중국어
        userLang = 'zh_CN';
      } else if (userLang == 'vi' || userLang.substring(0, 2) == 'vi') {
        // 베트남
        userLang = 'vi_VN';
      } else if (userLang == 'th' || userLang.substring(0, 2) == 'th') {
        // 태국어
        userLang = 'th_TH';
      } else {
        userLang = 'en_US';
      }

      window.localStorage.setItem('sysId', 'TEST');
      window.localStorage.setItem('compCd', 'C100');
      window.localStorage.setItem('lang', userLang);
      window.sessionStorage.setItem('loginFlagUser', userID);
      window.sessionStorage.setItem('viewFlag', '01');

      if (LocalSave == 1) {
        window.localStorage.setItem('sUserID', userID);
      } else if (LocalSave == 0) {
        window.localStorage.setItem('sUserID', '');
        window.localStorage.setItem('sUserPW', '');
      }
      window.location.replace('../');
    });
}

function onLoad() {
  if (window.localStorage.getItem('sUserID')) {
    document.getElementById('userID').value =
      window.localStorage.getItem('sUserID');
    document.getElementById('userPW').focus();
    document.getElementById('login_save').checked = true;
  } else {
    document.getElementById('userID').focus();
  }
  window.sessionStorage.removeItem('loginFlagUser');
}
