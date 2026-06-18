Ext.define('iPlusERP.view.CO.WCO200.WCO206Controller', {	
    extend: 'Ext.app.ViewController',
	alias: 'controller.WCO206',
	
	rSelect: 0,
	rRecord: false,

	init: function () {
        this.control(
			{
				'WCO206': {
					boxready: 'onBoxReady'
				}
			}
		);	
	},
	
	onBoxReady: function () {
		var me = this;

		me.onView();
	},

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
						me.getView().down('#onAdd').setHidden(false);
					}
					
					// 조회 관련 버튼 권한을 부여
					if (records[0].get('DEFAULT_CHECK02_FLAG') == '1' && records[0].get('DEFAULT_CHECK02') == '1') {
						me.getView().down('#onView').setHidden(false); 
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

	onView: function () {
		var me = this;

		const grid = me.getView().down('#grid_PriceList');
		const store = me.getViewModel().getStore('gridStore_PriceList');
		store.load({
			params: {
				SYS_ID: gSysId,
				SEARCH_NAME: me.getView().down('#tf_Search').value
			},
			callback: function (records, op, success) {
				if (success) {
					
				}
			}
		});
	},

	onAdd: function (btn) {
		var me = this;

		const grid = me.getView().down('grid');
		const store = grid.getStore();

		const record = {
			CODE: '',
			LABEL: '',
			USE_YN: true,
			PRICE_KRW: 0,
			PRICE_USD: 0,
			PRICE_EUR: 0,
			REM: ''
		}

		store.add(record);
		onCellEditFocus2(store.getCount() - 1, 'CODE', grid);
	},

	onReg: function (btn) {
		var me = this;

		const grid = me.getView().down('grid');
		const store = grid.getStore();

		var modifiedRecords = store.getModifiedRecords(); //수정여부 확인
		var removedRecords = store.getRemovedRecords(); //삭제여부 확인    
		if (modifiedRecords.length == 0 && removedRecords.length == 0) {  
			Ext.Msg.alert(replaceLocale('알림'), replaceLocale('변경한 내역이 없습니다.'));
			return ;
		}

		let records = [];
		for (var i = 0; i < store.getCount(); i++) {
			var record = store.getAt(i);

			if (!record.get('CODE')) {
				onCellEditFocus2(i, 'CODE', grid); 
				return;
			}
			
			if (!record.get('LABEL')) {
				onCellEditFocus2(i, 'LABEL', grid); 
				return;
			}

			if (record.dirty) {
				record.set('SYS_ID', gSysId);
				record.set('OPMAN_CODE', gUserId);
				record.set('IUD', 'IU');
				records.push(record.data);
			}
		}

		store.sync({
			success: function () { 
				showToast(replaceLocale('알림'), replaceLocale(btn.text + ' 하였습니다.'));
				me.onView();
			}
		});
	},

	onKeyUp_Search: function (field, event) {
		var me = this;

		if (event.getKey() == event.ENTER) {
			me.onView();
		}
	}
});
