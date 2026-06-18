Ext.define('iPlusERP.controller.QC.WQC500.WQC501_CT', {
	extend: 'Ext.app.ViewController',

    alias: 'controller.WQC501_CT',
  
	init: function() {
		this.control(
			{
				'WQC501_VW': {
					boxready: this.onBoxReady
				},
				'WQC501_VW button': {
					click: this.onClick_Btn
				}
			}
		);
	},
	
	onBoxReady: function () {
		var me = this;

		me.onView();
	},

	onView: function () {
		var me = this;

		me.onView_Main();
		me.onView_Main2();
	},
	
	onView_Main: function () {
		var me = this;

		var grid = me.getView().down('#pgrid_01');
		var store = me.getViewModel().getStore('pivotStore_01');

		store.load({
			params: {
				YEAR: Ext.util.Format.date(me.getView().down('#df_year').getValue(), 'Y')
			},
			callback: function (records, op, success) {
				if (success) {
					grid.setStore(store);

					Ext.defer(function () {
						grid.expandCol(grid.getMatrix().keysMap[Ext.util.Format.date(me.getView().down('#df_year').getValue(), 'Y-m')]);
					}, 500)
				}
			}
		});
	},
	
	onView_Main2: function () {
		var me = this;

		var grid = me.getView().down('#pgrid_02');
		var store = me.getViewModel().getStore('pivotStore_02');

		store.load({
			params: {
				YEAR: Ext.util.Format.date(me.getView().down('#df_year').getValue(), 'Y')
			},
			callback: function (records, op, success) {
				if (success) {
					grid.setStore(store);

					Ext.defer(function () {
						grid.expandCol(grid.getMatrix().keysMap[Ext.util.Format.date(me.getView().down('#df_year').getValue(), 'Y-m')]);
					}, 500)
				}
			}
		});
	},

	onClick_Btn: function(btn) {
		var me = this;
		
		switch (btn.itemId) {
			case 'btn_ArrowLeft': {
				me.onSet_WorkDT_DATE(btn, 'l');
				break;
			}
			case 'btn_ArrowRight': {
				me.onSet_WorkDT_DATE(btn, 'r');
				break;
			}
		}
	},

	onSet_WorkDT_DATE: function(btn, inr) {
		var me = this,
			search_year = me.getView().down('#df_year').getValue(),
			grid01 = me.getView().down('#pgrid_01'),
			grid02 = me.getView().down('#pgrid_02'),
			text_year = '';
		
		if (inr == 'l') {
			search_year.setYear(search_year.getFullYear()-1);
		} else if (inr == 'r') {
			search_year.setYear(search_year.getFullYear()+1);
		}
		
		text_year = Ext.util.Format.date(search_year, 'Y');
		
		me.getView().down('#df_year').setValue(search_year);
	
		me.onView();
	},

	onExcel: function () {
		var me = this;

//		var grid = me.getView().down('pivotgrid');
//		var store = grid.getStore();
//		
//		if (store.getCount() > 0) {
//			grid.saveDocumentAs({
//				type: 'xlsx',
//				title: '입출고현황',
//				fileName: '입출고현황.xlsx',
//				includeSummary: true
//			});
//		}
		
		var excelArray = [];
		excelArray.push(me.getView().down('#pgrid_01')); // 거래처-대분류
		excelArray.push(me.getView().down('#pgrid_02')); // 대분류-거래처
		
		var win;		
		if (!win) {
			win = Ext.create('iPlusERP.view.common.window.FrmSY112_Window');
			win.getController().pCtrl = me;
			win.getController().pLocation = '';
			win.getController().pParam1 = excelArray;
			win.getController().pParam2 = '';
			win.getController().onSetExcel();
		}
		win.show();
	}
});