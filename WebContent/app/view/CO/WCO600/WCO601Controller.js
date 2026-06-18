Ext.define('iPlusERP.view.CO.WCO600.WCO601Controller', {	
    extend: 'Ext.app.ViewController',
	alias: 'controller.WCO601',
	
	rRecord: false,

	init: function () {
        this.control(
			{
				'WCO601': {
					
				}
			}
		);	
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

	onView: function () {
		var me = this;

		const grid = me.getView().down('#grid_RC');	
		const store = me.getViewModel().getStore('gridStore_RC');		
		store.load({
			params: {
				SYS_ID: gSysId,
				COMP_CD: gCompCd,
				LANG_CD: window.localStorage.getItem('lang')
			},
			callback: function(records, operation, success) {
				if (success) {
					if (records.length == 0) {
						return;
					}
				}
			}
		});
	},

	onNew: function (btn) {
		var me = this;
		
		const grid = me.getView().down('#grid_RC');	
		const store = me.getViewModel().getStore('gridStore_RC');	

		let record = {
			RC_CODE: '',
			RC_NAME: '',
			RC_ETC: '',
			USE_YN: true
		}
		
		store.add(record);

		grid.getView().focusRow(store.getCount() - 1);
		grid.getSelectionModel().select(store.getCount() - 1);
	},

	onReg: function () {
		var me = this;

		const grid = me.getView().down('#grid_RC');
		const store = grid.getStore();

		var modifiedRecords = store.getModifiedRecords(); //수정여부 확인
		var removedRecords = store.getRemovedRecords(); //삭제여부 확인    
		if(modifiedRecords.length == 0 && removedRecords.length == 0){   
			Ext.Msg.alert('알림', '변경된 내역이 없습니다.');
			return ;
		}

		for (var i=0; i<store.getCount(); i++) {
			var record = store.getAt(i);
			
			if (!record.get('RC_NAME')) {
				onCellEditFocus2(i, 'RC_NAME', grid); 
				return;
			}

			if (record.dirty) {
				record.set('SYS_ID', gSysId),
				record.set('OPMAN_CODE', gUserId);
				record.set('IUD', record.get('DELETE') ? 'D' : 'IU');
			}
		}

		store.sync({
			success: function() {
				showToast('알림', '저장 하였습니다.');
				me.onView();
			}
		});
	}
});
