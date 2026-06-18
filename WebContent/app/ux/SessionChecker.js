Ext.define('iPlusERP.ux.SessionChecker', { 
	alternateClassName: 'SessionChecker',
	singleton : true, 
	
	// 세션종료 경고메시지 및 제목 
	SESSION_EXPIRE_WARN_MSG : window.localStorage.getItem('lang') == 'ko_KR' ? '엘엔에프 SRM 시스템이 종료되기 1분전입니다. <br><br>유지하시려면 "예"를 클릭하세요.' : 'One minute before the KMW SRM system shuts down. <br><br>Click "Yes" to keep.', 
	SESSION_EXPIRE_WARN_TITLE : window.localStorage.getItem('lang') == 'ko_KR' ? '보안' : 'security', 
	
	//세선종료 메시지G 제목 	
	SESSION_KILL_TITLE : '세션이 종료되었습니다.', 
	SESSION_KILL_MSG : '세션이 종료되어 로그인페이지로 이동됩니다.', 
	
	//세션 유지 URL 및 종료 URL 
	SESSION_KILL_URL : 'kill.html' , 
	SESSION_REMAIN_URL : 'remain.html', 
	
	//파라미터로 넘어온 세션 유지시간 바탕으로 유지시간, 경고메시지시간, 종료시간 설정. 
	init: function (sessionExpireMin) { 
		var me = SessionChecker; 
		me.SESSION_EXPIRE_MIN = sessionExpireMin; 
		me.SESSION_EXPIRE_INTERVAL_MIN = me.SESSION_EXPIRE_MIN-1; 
		me.SESSION_EXPIRE_BEFORE_MIN = me.SESSION_EXPIRE_MIN - me.SESSION_EXPIRE_INTERVAL_MIN; 
	}, 
	
	//Ajax Request가 완료되면 이벤트로 인한 세션체크 시작 
	start : function(url){ 
		var me = SessionChecker; 
		if(url != me.SESSION_KILL_URL){ 
			//Ajax Request의 URL이 세션종료 URL이 아니라면 
			//세션종료 경고메시지 테스크 시작 
			me.sessionCheckConfirmTask.delay(me.toMilliseconds(me.SESSION_EXPIRE_INTERVAL_MIN)); 
			
			//진행중이던 세션종료 테스크는 종료 console.log('start - 진행중이던 sessionKillTask 종료'); 
			me.sessionKillTask.cancel(); 
		} else { 
			//Ajax Request의 URL이 세션종료 URL이라면 
			
			//세션종료 알림띄우고 로그인페이지로 이동. 
			Ext.Msg.alert(me.SESSION_KILL_TITLE, me.SESSION_KILL_MSG,function(btn){ 
				if(btn == 'ok'){ 
					// console.log('로그인페이지로 이동.'); 
					window.sessionStorage.removeItem('loginFlagUser');
					if (gMolCls == 'AS') {
						window.location.replace('aslogin'); 
					} else {
						window.location.replace('login'); 
					}
				} 
			}); 
		} 
	}, 
	
	//세션종료 경고메시지 테스크 
	sessionCheckConfirmTask : new Ext.util.DelayedTask(function(){ 
		var me = SessionChecker; 
		
		Ext.MessageBox.show({
			title: me.SESSION_EXPIRE_WARN_TITLE,
			msg: me.SESSION_EXPIRE_WARN_MSG,
			buttons: Ext.Msg.YESNO,
			icon: Ext.MessageBox.WARNING,
			fn: function(btn){
				if(btn == 'yes'){ 
					// 세션유지에 동의할경우 
					me.remainSession(); 
				} else { 
					// 세션유지에 동의하지 않을경우 
					me.killSession(); 
				}
			}
		});
		// console.log('sessionCheckConfirmTask - sessionKillTask 시작'); 
		me.sessionKillTask.delay(me.toMilliseconds(me.SESSION_EXPIRE_BEFORE_MIN)); 
	}),
	//세션종료 테스크 
	sessionKillTask : new Ext.util.DelayedTask(function(){ 
		var me = SessionChecker;

		var myObj = {
			REG_SEQ: 0,
			MOCODE: 'SESSIONOUT',
			MONAME: '세션아웃',
			MYCODE: 'SESSIONOUT',
			PNAME: '세션아웃',
			FORMNAME: '세션아웃', 
			OPEN_FLAG: '00',
			VIEW_FLAG: '1', // 그룹웨어에서 접근
			OPMAN_CODE: gUserId,
			IUD: 'IU'
		}
		
		Ext.Ajax.request({
			url: Ext.manifest.api_url + '/com/common/jvStoreFunction_OpenFormLog_IUD',
			method: 'POST',
			params: { 
				data: Ext.util.JSON.encode(myObj)
			},
			success : function(response) { 
				me.killSession(); 
			},
			failure : function(){
				Ext.Msg.alert('알림', '사용자 로그를 기록하지 못했습니다. <br>계속 문제가 발생할 경우 관리자에게 문의하세요.');
			}
		});
	}),
	
	//밀리세컨드 환산 메소드 
	toMilliseconds : function(minute){ 
		return minute * 1000 * 60; 
	}, 
	
	//세션을 종료 URL호출 Ajax 
	killSession : function(){ 
		// console.log('killSession - 세션종료'); 
		var me = SessionChecker; 

		window.sessionStorage.removeItem('loginFlagUser');
		if (gMolCls == 'AS') {
			window.location.replace('aslogin'); 
		} else {
			window.location.replace('login'); 
		}
	}, 
	
	//세션을 유지 URL호출 Ajax 
	remainSession : function(){ 
		var me = SessionChecker; 
		
		var para = document.location.href;
			
		me.start(para);
		
		// Ext.Ajax.request({ 
			// url : me.SESSION_REMAIN_URL, 
			// success : Ext.emptyFn, 
			// failure : Ext.emptyFn 
		// }); 
	}	
});

