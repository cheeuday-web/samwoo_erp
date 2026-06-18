Ext.define('iPlusERP.controller.CO.WCO800.WCO801Controller', {
	extend: 'Ext.app.ViewController',
    alias: 'controller.WCO801',
	init: function() {
		this.control(
			{
				'WCO801': {
					boxready: 'onBoxReady'
				},
				'WCO801 grid': {
					select: this.onSelect,
				}
			}
		);
		
	},
	/*초기화면기능셋업*/
	onBoxReady: function () {
		var me = this;

		me.onView();
	},
	/*버튼기능권한 부여*/
	onBoxReady_ToolBar: function (toolbar) {
		var me = this;

		var store = Ext.create('Ext.data.Store', {		
			proxy: {
				type: 'ajax',
				url: Ext.manifest.api_url + '/com/common/jvStoreFunction_Get_CommonToolbar_Auth',
				reader: {
					type: 'json',
					rootProperty: 'data'
				}
			}
		});
		
		store.load({
			params: {
				USERID: gUserId,
				MODULE_ID: (me.getViewModel().get('MODULE_ID')) ? me.getViewModel().get('MODULE_ID') : '',
				FORM_ID: (me.getViewModel().get('FORM_ID')) ? me.getViewModel().get('FORM_ID') : ''
			},
			callback: function(records, op, success) {
				if (success) {
					
					if (records.length == 0) {
						return;
					}

					// 신규 관련 버튼 권한을 부여
					if (records[0].get('DEFAULT_CHECK01_FLAG') == '1' && records[0].get('DEFAULT_CHECK01') == '1') {
						me.getView().down('#onNew').setHidden(false);		
					}
					
					// 조회 관련 버튼 권한을 부여
					if (records[0].get('DEFAULT_CHECK02_FLAG') == '1' && records[0].get('DEFAULT_CHECK02') == '1') {
						me.getView().down('#onView').setHidden(false);		
						me.onView();
					} 
					
					// 저장 관련 버튼 권한을 부여
					if (records[0].get('DEFAULT_CHECK03_FLAG') == '1' && records[0].get('DEFAULT_CHECK03') == '1') {
						me.getView().down('#onReg').setHidden(false);		

					} 
					
					// 삭제 관련 버튼 권한을 부여
					if (records[0].get('DEFAULT_CHECK04_FLAG') == '1' && records[0].get('DEFAULT_CHECK04') == '1') {
						
					}
					
					// 인쇄 관련 버튼 권한을 부여
					if (records[0].get('DEFAULT_CHECK05_FLAG') == '1' && records[0].get('DEFAULT_CHECK05') == '1') {
						
					}
					
					// 엑셀 관련 버튼 권한을 부여
					if (records[0].get('DEFAULT_CHECK06_FLAG') == '1' && records[0].get('DEFAULT_CHECK06') == '1') {
						
					} 
				}
			}
		});	
	},
	/*조회*/
	onView: function() {
		var me = this;
		
		var SLIDE_NO = me.getView().down('#tfMngNo').getValue();		
		var BASE_NAME = me.getView().down('#tfRegUser').getValue();	
		var SLIDE_TITLE = me.getView().down('#tfTitle').getValue();	
		var TVSEQ = "";
		var SLIDE_TYPE_GBN = "1"; //1사용자 2시스템
		
		var store = this.getViewModel().getStore('store_01');
		store.load({
			params: {
				TV_SEQ : TVSEQ,
				SLIDE_TITLE : SLIDE_TITLE,
				BASE_NAME : BASE_NAME,
				SLIDE_NO : SLIDE_NO,
				SLIDE_TYPE_GBN : SLIDE_TYPE_GBN
			},
			callback: function(records, op, success) {
				if (success) {
					if (records.length == 0) {
						return;
					}
					
					
				}
			}
		});
	},
	/*저장*/
	onReg: function() {
		var me = this;
		var form = me.getView().getForm();

		var SLIDE_CNT = editorWCO801.html.get(true);
		if (SLIDE_CNT == '') {
			Ext.Msg.alert('알림', '내용을 입력하세요.');
			editorWCO801.html.focus();
			return;
		}
		var SLIDE_NO = me.getView().down('#tfSlideNo').getValue();		
		if (SLIDE_NO == undefined) {
			SLIDE_NO =='';
		}
	
		me.getView().getEl().mask(replaceLocale('데이터 처리중..'));

		Ext.Ajax.request({
			method: 'POST',
			url: Ext.manifest.api_url + '/com/CO/WCO800/jvWCO801_01_IUD',
			params: {
				VO: Ext.encode(me.onItemsWCO801()), //저장자료 세팅
			},
			success: function (response) {

				var obj = response.responseText ? Ext.JSON.decode(response.responseText) : response.responseJson;
				if (obj && obj.success == 'false') {
					me.getView().getEl().unmask();
					Ext.MessageBox.show({
						title: TITLE_ERROR,
						msg: obj.message,
						icon: Ext.MessageBox.ERROR,
						buttons: Ext.Msg.OK
					});
					return;
				}
				
				me.getView().getEl().unmask();
				showToast(TITLE_INFO, MESSAGE_REG);
				me.onNew();
				me.onView();
			},
			failure: function () {
				me.getView().getEl().unmask();
			},
		});
		
	},
	/*신규버튼기능*/
	onNew: function(){
		var me= this;
		
		me.getView().reset(); // 전체 초기화
		editorWCO801.html.set('');

		me.onView();
	},
	/*저장내용준비*/
	onItemsWCO801: function(){
		var me = this;
		
		let items = {
			SLIDE_NO: ( me.getView().down('#tfSlideNo').getValue() == '' ? '' : me.getView().down('#tfSlideNo').getValue()),
			SLIDE_TITLE: me.getView().down('#tfSlideTitle').getValue(),
			SLIDE_CNT: editorWCO801.html.get(true),
			EMPLOYEE_NO: gUserId,
			IUD: 'IU'
		};
		return items;
	},
	/*grid선택기능*/
	onSelect: function(rowmodel, record, index, eOpts) {
		var me = this;		
		
		switch (rowmodel.view.grid.itemId) {
			case 'grid_01': {
				
				me.rSelect = index;
				/*폼정보로드*/
				var form = me.getView().down('#formMain').getForm();
				form.reset();				
				form.loadRecord(record);
				/*에디터정보로드*/
				editorWCO801.html.set(record.get('SLIDE_CNT'));
				
				break;
			}
		}		
	},
	
	onDelete : function(grid, rowIndex, colIndex) {
		var me = this;
		var grid = me.getView().down('#grid_01');
    	var store = me.getViewModel().getStore('store_01');
    	
    	var sm = grid.getSelectionModel().getSelection()[0];
    	Ext.MessageBox.show({
			title: '알림',
			msg: '해당 채널을 삭제하시겠습니까?',
			buttons: Ext.Msg.YESNO,
			icon: Ext.MessageBox.WWARNING,
			buttonText: {
				yes: '예(Y)',
				no: '아니요(N)'
			},
			fn: function(btn) {
				if (btn == 'yes') {
					params = {
			        	SLIDE_NO: sm.get('SLIDE_NO'),
			        	SLIDE_TITLE: sm.get('SLIDE_TITLE'),
			        	SLIDE_CNT: sm.get('SLIDE_CNT'),
			        	EMPLOYEE_NO: gUserId,
						IUD: 'D'
					}
					
					Ext.Ajax.request({
						url: Ext.manifest.api_url + '/com/CO/WCO800/jvWCO801_01_IUD',
						method: 'POST',
						params: {
							VO: Ext.util.JSON.encode(params)
						},
						success: function(response) {
							obj = Ext.JSON.decode(response.responseText);
							if(obj.success) {
								showToast('알림', '삭제 하였습니다.');
								me.onView();
							} else {
								Ext.Msg.alert('시스템', '채널 삭제하는 중에 문제가 발생했습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.');
								return;
							}
						},
						failure : function(){
							Ext.Msg.alert('시스템', '채널 삭제하는 중에 문제가 발생했습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.');
							return;
						}
					});
				}
			}
		});
	},
	
//	onDelete2 : function(grid, rowIndex, colIndex) {
//		var me = this;
//		var grid = me.getView().down('#grid_01');
//    	var store = me.getViewModel().getStore('store_01');
//    	var sm = grid.getSelectionModel().getSelection()[0];
//    	
//////		 그리드 유효성 체크!
////		if (!me.onCheckDelete()) {
////			return;
////		}
//		
//    	me.getView().getEl().mask(replaceLocale('데이터 처리중..'));
//		
//		Ext.Ajax.request({
//			
//			method: 'POST',
//			url: Ext.manifest.api_url + '/com/CO/WCO800/jvWCO801_01_IUD',
//			params: {
//				VO: Ext.encode(me.onItemDelete()), 
//			},
//			success: function (response) {
//				showToast(replaceLocale('알림'), replaceLocale('삭제 하였습니다.'));
//				me.getView().getEl().unmask();
//			},
//			failure: function(){
//				Ext.Msg.alert(replaceLocale('알림'), replaceLocale('삭제하는중에 문제가 발생하였습니다.<br>계속 문제가 발생할 경우 관리자에게 문의하세요.'));
//				me.getView().getEl().unmask();
//				return;
//			}
//		});
//	},
//	
//	/*-------------------------------------------------------------------------
//	 * 이벤트명 : onItemDelete()
//	 * 내용설명 : 구매요청 삭제 디테일
//	 *-------------------------------------------------------------------------*/
//	onItemDelete: function () {
//	    var me = this;
//
//	    let items = [];
//
//		var grid = me.getView().down('#grid_01');
//    	var store = me.getViewModel().getStore('store_01');
//    	var sm = grid.getSelectionModel().getSelection()[0];
//	    for (var i = 0; i < store.getCount(); i++) {
//	        var record = store.getAt(i);
//	        if (sm) {
//	        	sm.set('SLIDE_NO', sm.get('SLIDE_NO'));
//	        	sm.set('SLIDE_TITLE', sm.get('SLIDE_TITLE'));
//	        	sm.set('SLIDE_CNT', sm.get('SLIDE_CNT'));
//	        	sm.set('EMPLOYEE_NO', gUserId);
//	        	sm.set('IUD', 'D');
//				
//				items.push(record.data);
//			}
//	    }
//
//	    return items;
//	},
});