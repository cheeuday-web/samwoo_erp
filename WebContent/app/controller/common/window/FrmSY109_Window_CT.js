Ext.define('iPlusERP.controller.common.window.FrmSY109_Window_CT', {
	extend: 'Ext.app.ViewController',

    alias: 'controller.FrmSY109_Window_CT',
	
	init: function() {
		this.control(
			{
				'FrmSY109_Window': {
					onSetView: this.onSetView,
					onSetView_02: this.onSetView_02,
					onSetView_03: this.onSetView_03
				}
			}
		);
	},

	// 결재업무 첨부열람
	onSetView: function(view, EABUS_NO, EA_EXE_ID, DOCU_CODE) {
		var me = this;
		
		me.onView(EABUS_NO, EA_EXE_ID, DOCU_CODE);
	},
	
	// 게시판 첨부열람
	onSetView_02: function(view, MAIN_NO, SUB_NO, DOCU_CODE) {
		var me = this;
		
		me.onView_02(MAIN_NO, SUB_NO, DOCU_CODE);
	},
	
	// 수주통보 첨부열람
	onSetView_03: function(view, MAIN_NO, SUB_NO, DOCU_CODE) {
		var me = this;
		
		me.onView_03(MAIN_NO, SUB_NO, DOCU_CODE);
	},
	
	// 제품, 자재 첨부열람
	onSetView_04: function(view, MAIN_NO, SUB_NO, DOCU_CODE) {
		var me = this;
		
		me.onView_04(MAIN_NO, SUB_NO, DOCU_CODE);
	},
	
	// (신)규정서식
	onSetView_05: function(view, DOCU_CODE, VERSION) {
		var me = this;
		
		me.onView_05(DOCU_CODE, VERSION);
	},
	
	onView: function(EABUS_NO, EA_EXE_ID, DOCU_CODE) {
		var me = this;

		var store = this.getViewModel().getStore('store_01');
		store.load({
			params: {
				EABUS_NO: EABUS_NO,
				EA_EXE_ID: EA_EXE_ID,
				DOCU_CODE: DOCU_CODE,
			},
			callback: function(records, operation, success) {
				if (success) {
					me.getView().lookup('grid').setStore(store);
				}
			}
		});
	},
	
	onView_02: function(MAIN_NO, SUB_NO, DOCU_CODE) {
		var me = this;

		var store = this.getViewModel().getStore('store_01');
		store.load({
			url: Ext.manifest.api_url + '/com/common/window/jvFrmSY109_Window_LIST2',
			params: {
				MAIN_NO: MAIN_NO,
				SUB_NO: SUB_NO,
				DOCU_CODE: DOCU_CODE,
			},
			callback: function(records, operation, success) {
				if (success) {
					me.getView().lookup('grid').setStore(store);
				}
			}
		});
	},
	
	onView_03: function(MAIN_NO, SUB_NO, DOCU_CODE) {
		var me = this;

		var store = this.getViewModel().getStore('store_01');
		store.load({
			url: Ext.manifest.api_url + '/com/common/window/jvFrmSY109_Window_LIST3',
			params: {
				MAIN_NO: MAIN_NO,
				SUB_NO: SUB_NO,
				DOCU_CODE: DOCU_CODE,
			},
			callback: function(records, operation, success) {
				if (success) {
					me.getView().lookup('grid').setStore(store);
				}
			}
		});
	},
	
	onView_04: function(MAIN_NO, SUB_NO, DOCU_CODE) {
		var me = this;

		var store = this.getViewModel().getStore('store_01');
		store.load({
			url: Ext.manifest.api_url + '/com/common/window/jvFrmSY109_Window_LIST4',
			params: {
				MAIN_NO: MAIN_NO,
				DOCU_CODE: DOCU_CODE,
			},
			callback: function(records, operation, success) {
				if (success) {
					me.getView().lookup('grid').setStore(store);
				}
			}
		});
	},
	
	onView_05: function(DOCU_CODE, VERSION) {
		var me = this;

		var store = this.getViewModel().getStore('store_01');
		store.load({
			url: Ext.manifest.api_url + '/com/common/window/jvFrmSY109_Window_LIST5',
			params: {
				DOCU_CODE: DOCU_CODE,
				VERSION: VERSION
			},
			callback: function(records, operation, success) {
				if (success) {
					me.getView().lookup('grid').setStore(store);
				}
			}
		});
	},
	
	onrenderer_01: function(value, meta, record) {
		var me = this;
		
		value = value.substring(0,4) + '-' + value.substring(4,6) + '-' + value.substring(6,8) + ' ' + value.substring(8,10) + ':' + value.substring(10,12);
		
		return value;
	}
});