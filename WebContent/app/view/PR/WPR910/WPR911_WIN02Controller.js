Ext.define('iPlusERP.controller.PR.WPR910.WPR911_WIN02Controller', {
	extend: 'Ext.app.ViewController',

    alias: 'controller.WPR911_WIN02',
    rSelect: 0,
    rRecord : false,
    pCtrl: false, // 호출한 부모 컨트롤
    pParam1: false, // 파라미터1 G_YEAR
    pParam2: false, // 파라미터2 SESS_GBN
    pParam3: false, // 파라미터3 SESS1
    pParam4: false, // 파라미터4 SESS2
    pParam5: false, // 파라미터5 PROD_DEPT_CODE
	
	init: function() {
		this.control(
			{
				'WPR911_WIN02': {
				},
				'WPR911_WIN02 button': {
					click: 'onBtnClick'
				},
			}
		);
	},
	
	onBtnClick: function(btn) {
		var me = this;
		
		
		switch (btn.itemId) {
			case 'onClose': {
				me.onClose();
				break;
			}
		}
	},
	onView: function() {
		var me = this;
		
		var grid = me.getView().down('#grid_01');
		var store = me.getViewModel().getStore('gridStore_01');

		store.load({
			params: {
				G_YEAR			: me.pParam1,
				SESS_GBN		: me.pParam2,
				SESS1			: me.pParam3,
				SESS2			: me.pParam4,
				PROD_DEPT_CODE	: me.pParam5,
				PACKING_EQUIP_CD : me.rRecord.get('PACKING_EQUIP_CD')
			},
			callback: function(records, operation, success) {
				if (success) {
//					grid.store.sorters.clear();	//조회시 정렬 초기화
				}
			}
		});
	},
	
	onClose: function() {
		var me = this;
		
		me.getView().close();
	},
	
});