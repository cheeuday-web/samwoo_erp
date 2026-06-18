Ext.define('iPlusERP.view.CO.WCO200.WCO203Controller', {	
    extend: 'Ext.app.ViewController',
	alias: 'controller.WCO203',
	
	rRecord: false,

	init: function () {
        this.control(
			{
				'WCO203': {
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

					}
					
					// 조회 관련 버튼 권한을 부여
					if (records[0].get('DEFAULT_CHECK02_FLAG') == '1' && records[0].get('DEFAULT_CHECK02') == '1') {
						me.getView().down('#onView').setHidden(false); 
					} 
					
					// 저장 관련 버튼 권한을 부여
					if (records[0].get('DEFAULT_CHECK03_FLAG') == '1' && records[0].get('DEFAULT_CHECK03') == '1') {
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

		const store = me.getViewModel().getStore('gridStore_MetaList');
		store.load({
			params: {
				SYS_ID: gSysId,
				SEARCH_NAME: me.getView().down('#searchField').value
			},
			callback: function (records, op, success) {
				if (success) {

				}
			}
		});
	},

	onKeyUp_Search: function (field, event, options) {
		if(event.getKey() == event.ENTER){
            this.onView();
        }
	}
});
