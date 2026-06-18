Ext.define('iPlusERP.view.CO.WCO600.WCO602Controller', {	
    extend: 'Ext.app.ViewController',
	alias: 'controller.WCO602',
	
	rRecord: false,
	rSelect: 0,

	init: function () {
        this.control(
			{
				'WCO602': {
					
				},
				'WCO602 #grid_RC': {
					select: 'onSelect_Rc'
				},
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
					
					grid.getSelectionModel().select(me.rSelect);
				}
			}
		});
	},

	onSelect_Rc: function (rowModel, record, index) {
		var me = this;

		me.rRecord = record;
		me.rSelect = index;
			
		me.onView_RcUser();
	},
	
	onView_RcUser: function () {
		var me = this;

		const grid = me.getView().down('#grid_RcUser');	
		const store = me.getViewModel().getStore('gridStore_RcUser');		
		store.load({
			params: {
				SYS_ID: gSysId,
				COMP_CD: gCompCd,
				LANG_CD: window.localStorage.getItem('lang'),
				RC_CODE: me.rRecord.get('RC_CODE')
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

	onBtn_AddUser: function(btn) {
		var me = this;
		
		if (!me.rRecord) {
			Ext.Msg.alert('알림', '수리업체를 선택하세요.');
			return;
		}
    	
    	var win = Ext.create('iPlusERP.view.common.window.AddUsers');		
		win.show();
		win.getController().pCtrl = me;
		win.getController().pLocation = btn.up('grid');
    },
    
    onSet_Users: function(grid, pStore) {
    	var me = this;
    	
    	var store = grid.getStore();
		
		let arraysItems = [];
		pStore.each(function (record, index) {    		
			const findRecord = store.findRecord('USR_ID', record.get('USR_ID'), 0, false, false, true);
    		if (!findRecord) {
    			record.set('RC_CODE', me.rRecord.get('RC_CODE'));
    			record.set('OPMAN_CODE', gUserId);
				record.set('IUD', 'IU');
				
				arraysItems.push(record.copy(null));
    		}
		});
    	
		store.add(arraysItems);
    	store.sync({
    		success: function() {
    			showToast(replaceLocale('알림'), replaceLocale('사용자를 추가 하였습니다.'));
    			store.reload();
    		}
    	});
	},
	
	onUserRemove: function(grid, rowIndex, colIndex) {
		var me = this;
    	
		grid.getSelectionModel().select(rowIndex);
		
		const store = grid.getStore();
		const record = store.getAt(rowIndex);
        
		if (!record) {
			Ext.Msg.alert('알림', '사용자를 선택하세요.');
			return;
		}
		
		Ext.MessageBox.show({
			title:'알림',
			msg: '사용자 [' + record.get('USR_NM') + ']를(을) 삭제 하시겠습니까?',
			buttons: Ext.Msg.YESNO,
			icon: Ext.MessageBox.INFO,
			buttonText:{ 
				yes: '예', 
				no: '아니요' 
			},
			fn: function(msg){
				if (msg == 'yes') {
					record.set('SYS_ID', gSysId);
					record.set('OPMAN_CODE', gUserId);
					record.set('IUD', 'D');
					store.sync({
						success: function () {
							Ext.Msg.alert('알림', '삭제 하였습니다.');
							store.reload();
						}
					});
				} 
			}
		});
    }
});
