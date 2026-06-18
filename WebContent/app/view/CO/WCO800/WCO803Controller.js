Ext.define('iPlusERP.controller.CO.WCO800.WCO803Controller', {
	extend: 'Ext.app.ViewController',
    alias: 'controller.WCO803',
	init: function() {
		this.control(
			{
				'WCO803': {
					boxready: 'onBoxReady'
				},
				'WCO803 button': {
					click: this.onButtonClick
				}
			}
		);
		
	},
	/*초기화면기능셋업*/
	onBoxReady: function () {
		var me = this;

//		me.onView();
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
		
		var MARQUEE_NO = me.getView().down('#searchMngNo').getValue();	
		var BASE_NAME = me.getView().down('#searchBaseName').getValue();
		var MARQUEE_MEMO_CNT = me.getView().down('#searchTitle').getValue();
		var TV_SEQ = me.getView().down('#cbo_TV').getValue().toString();

		var store = this.getViewModel().getStore('store_01');
		store.load({
			params: {
				TV_SEQ : TV_SEQ,
				MARQUEE_MEMO_CNT : MARQUEE_MEMO_CNT,
				BASE_NAME : BASE_NAME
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
		
		var grid = me.getView().down('#grid_01');
		var store = grid.getStore(); 
		
		var modifiedRecords = store.getModifiedRecords(); //수정여부 확인       
		if(modifiedRecords.length == 0){   
		   Ext.Msg.alert('알림', '변경된 내역이 없습니다.');      
		   return ;
		}
		   
		for (var i=0; i<store.getCount(); i++) {
			var record = store.getAt(i);

			if (record.get('MARQUEE_MEMO_CNT').trim() == '') {
				onCellEditFocus2(i, 1, grid);
				return;
			}
			
			if (record.dirty) {
				record.set('EMPLOYEE_NO', gUserId);
				record.set('IUD', 'IU');
			}
		}
		
		store.sync({
			success: function() {
				showToast('알림', '저장 하였습니다.');
			},
			callback: function() {
				store.reload();
			}
		});
	},
	
	onBtnAddRow: function() {
		var me = this;
		
		var grid = me.getView().down('#grid_01');
		var store = grid.getStore();
		var rec = {
				MARQUEE_MEMO_NO: '',
				MARQUEE_MEMO_CNT: '',
				BASE_NAME: '',
				OPTIME: '',
				DELETE: false
			}
		
		store.add(rec);
		
	},
	
	onButtonClick: function(btn) {
		var me = this;
		
		switch (btn.itemId) {

			case 'btn_OptionApply': {	
				me.onView_OptionField(btn); // 선택사항 적용
				break;
			}
			case 'btn_OptionReset': {	
				me.onReset_OptionField(btn); // 선택사항 초기화
				break;
			}
		}
		
	},

	onView_OptionField: function(btn) {
		var me = this;
		
		var opt1 = me.getView().down('#cbo_TV').getValue()
		;
		
		if (opt1) {	
			btn.up('button').setText('선택사항 설정됨');
		} else {
			btn.up('button').setText('선택사항');
		}
		
		var menu = btn.up('toolbar').ownerCt;
		menu.hide();
		
		me.onView();
	},
	
	onReset_OptionField: function(btn) {
		var me = this;
		
		btn.up('button').setText('선택사항');
		me.getView().down('#cbo_TV').setValue(null);

	},
});