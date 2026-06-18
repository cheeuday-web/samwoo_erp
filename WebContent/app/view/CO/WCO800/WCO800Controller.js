Ext.define('iPlusERP.controller.CO.WCO800.WCO800Controller', {
	extend: 'Ext.app.ViewController',
    alias: 'controller.WCO800',
	init: function() {
		this.control(
			{
				'WCO800': {
					boxready: 'onBoxReady'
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
		
		var store = this.getViewModel().getStore('store_01');
		store.load({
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
		
		var grid = me.getView().down('grid');
		var store = grid.getStore(); 
		
		var modifiedRecords = store.getModifiedRecords(); //수정여부 확인       
		if(modifiedRecords.length == 0){   
		   Ext.Msg.alert('알림', '변경된 내역이 없습니다.');      
		   return ;
		}

		for (var i=0; i<store.getCount(); i++) {
			var record = store.getAt(i);

			if (record.get('TV_NAME').trim() == '') {
				onCellEditFocus2(i, 1, grid);
				return;
			}
			record.set('EMPLOYEE_NO', gUserId);
//			record.set('TV_SEQ', i+1);
			record.set('IUD', 'IU');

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
	
//	onDelete: function() {
//		var me = this;
//		
//		var isThare = false;
//		
//		var grid = me.getView().down('grid');
//		var store = grid.getStore(); 
//		
//		store.each(function(record) {
//			if (record.get('DELETE')) {
//				isThare = true;
//			}
//		});
//		
//		if (!isThare) {
//			Ext.Msg.alert('알림', '삭제할 대상을 선택하세요.');
//			return;
//		}
//		
//		store.each(function(record) {
//			if (record.get('DELETE')) {
//				record.set('EMPLOYEE_NO', gUserId);
//				record.set('IUD', 'D');
//				store.remove(record);
//			}
//		});
//		
//		store.sync({
//			success: function() {
//				showToast('알림', '삭제 하였습니다.');
//			},
//			callback: function() {
//				store.reload();
//			}
//		});
//	},
	
	/*행추가 버튼 기능*/
	onBtnAddRow: function(){
		var me = this;
		var grid = me.getView().down('#grid_01');
		var store = grid.getStore();
		
		var rec = {
			TV_SEQ: 0,
			TV_NAME: '',
			SETUP_LOCATION: '',
			ALAM_FLAG: 0,
			ALAM_MIN : 0,
			BASE_NAME: '',
			LOGO_IMAGE: '',
			OPTIME: '',
			DELETE: false
		}
		
		store.add(rec);
	},
	
	tv_menu_render: function (value, metaData, record, rowIndex, colIndex, store, view) {
		return '<img width="75" src="resources/images/logo.png" />';	
    }
});