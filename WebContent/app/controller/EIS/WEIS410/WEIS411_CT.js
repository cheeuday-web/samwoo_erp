Ext.define('iPlusERP.controller.EIS.WEIS410.WEIS411_CT', {
	extend: 'Ext.app.ViewController',
    alias: 'controller.WEIS411_CT',
    rSelect: 0,
    isThere: true,
    rSRecord : false,
    
	init: function() {
		this.control(
			{
				'WEIS411_VW': {
					
				},
				'WEIS411_VW button': {
					click: this.onBtn_Click
				},
				'WEIS411_VW combobox': {
					select : 'onComboChange',
				}
			}
		);

		this.onInit()
	},
	
	onInit: function() {
		var me = this;
		console.log("**onInit**");
		me.onSetCombo_Factory();
		me.getView().down('#cboUnit').setValue('2');
//		me.onView();
		
	},
	
	/*-------------------------------------------------------------------------
	 * 이벤트명 : onComboChange()
	 * 내용설명 : 
	 *-------------------------------------------------------------------------*/
	onComboChange : function(field){
		var me = this;
		
		switch(field.itemId){
		
			case 'cboUnit' :
			case 'cbo_Session1' : 
			case 'cbo_Session2' : 
//				me.onHeaderSet_01();
//				me.onHeaderSet_02();
				break;
		}
	},
	onBtn_Click: function (btn) {
		var me = this;

		switch (btn.itemId) {
			case 'btn_ArrowLeft': {
				me.onArrowLeft(btn);
				break;
			}
			case 'btn_ArrowRight': {
				me.onArrowRight(btn);
				break;
			}
		}
	},

	// 검색필드 생산일자 화살표 시작
	onArrowLeft: function(btn) {
		var me = this;
		
		me.onSet_WorkDT_DATE(btn, 'l');
	},

	onArrowRight: function(btn) {
		var me = this;
		
		me.onSet_WorkDT_DATE(btn, 'r');
	},
	onSet_WorkDT_DATE: function(btn, inr) {
		var me = this;
		
		switch (btn.itemId) {
			case 'btn_ArrowLeft':
			case 'btn_ArrowRight': {
				var WORKDT_DATE = me.getView().down('#serchYear').getValue();
				
				if (inr == 'l') {
					WORKDT_DATE.setFullYear(WORKDT_DATE.getFullYear()-1);
				} else if (inr == 'r') {
					WORKDT_DATE.setFullYear(WORKDT_DATE.getFullYear()+1);
				}
				me.getView().down('#serchYear').setValue(WORKDT_DATE);
				me.onView();
				break;
			}
		}
	},
	onSetCombo_Factory: function() {
		var me = this;

		var store = this.getViewModel().getStore('storeCombo_Factory');
		store.load({
			params: {
				SYS_ID: window.localStorage.getItem('sysId'),
				LANG_CD: window.localStorage.getItem('lang'),
				CODE_ID1: '131'
			},
			callback: function(records, operation, success) {
				if (success) {
					console.log(store);
					console.log(store.getAt(0));
					me.getView().down('#cboFactory').setStore(store);
					me.getView().down('#cboFactory').setValue(store.getAt(0));
					me.onSetCombo_Unit();

				}
			}
		});
	},
	onSetCombo_Unit: function() {
		var me = this;
		
		var store = this.getViewModel().getStore('storeCombo_Unit');
		store.load({
			params: {
				SYS_ID: window.localStorage.getItem('sysId'),
				LANG_CD: window.localStorage.getItem('lang'),
				CODE_ID1: '518'
			},
			callback: function(records, operation, success) {
				if (success) {
					me.getView().down('#cboUnit').setStore(store);
					me.getView().down('#cboUnit').setValue(store.getAt(0));
					
					me.onView();
				}
			}
		});
	},
	onKeyPress: function(textfield, event, options) {
		if(event.getKey() == event.ENTER){

            this.onView();
        }
	},

	onView: function() {
		var me = this;

		me.onView_grid01();
		me.onView_grid02();
	},
	
	onView_grid01: function() {
		var me = this;
//		var chart = me.getView().down('#chart_01');
		
		var FACTORY_CODE	= me.getView().down('#cboFactory').getValue();
		var nYear			= Ext.util.Format.date( me.getView().down('#serchYear').getValue(), 'Y');
		var nMonth1			= me.getView().down('#cbo_Session1').getValue();
		var nMonth2			= me.getView().down('#cbo_Session2').getValue();
		var UNIT			= me.getView().down('#cboUnit').getValue();
		
//		chart.series[0].setTitle([((String)((Number(nYear) - 1))) + '년', nYear + '년'])
		
		var store 				= this.getViewModel().getStore('store_01');
		store.load({
			params: {
				FACTORY_CODE : FACTORY_CODE,
				YEAR : nYear,
				MONTH_FR : nMonth1,
				MONTH_TO : nMonth2,
				UNIT : UNIT
			},
			callback: function(records, op, success) {
				if (success) {
					if (records.length == 0) {
						return;
					}
					
//					
				}
			}
		});
	},
	onView_chart01: function() {
		var me = this;

		var FACTORY_CODE 	= me.getView().down('#cboFactory').getValue();
		var nYear			= Ext.util.Format.date( me.getView().down('#serchYear').getValue(), 'Y');
		var nMonth1			= me.getView().down('#cbo_Session1').getValue();
		var nMonth2			= me.getView().down('#cbo_Session2').getValue();
		var UNIT			= me.getView().down('#cboUnit').getValue();
		var store 			= this.getViewModel().getStore('chartStore_01');
		
		store.load({
			params: {
				FACTORY_CODE : FACTORY_CODE,
				YEAR : nYear,
				MONTH_FR : nMonth1,
				MONTH_TO : nMonth2,
				UNIT : UNIT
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

	onView_grid02: function(pMaterial_code,pCustomer_code) {
		var me = this;
		
		var FACTORY_CODE 	= me.getView().down('#cboFactory').getValue();
		var nYear			= Ext.util.Format.date( me.getView().down('#serchYear').getValue(), 'Y');
		var nMonth1			= me.getView().down('#cbo_Session1').getValue();
		var nMonth2			= me.getView().down('#cbo_Session2').getValue();
		var UNIT			= me.getView().down('#cboUnit').getValue();

		var store 			= this.getViewModel().getStore('store_02');
		var store_chart		= this.getViewModel().getStore('chartStore_01');
		store.load({
			params: {
				FACTORY_CODE : FACTORY_CODE,
				YEAR : nYear,
				MONTH_FR : nMonth1,
				MONTH_TO : nMonth2,
				UNIT : UNIT
				
			},
			callback: function(records, op, success) {
				if (success) {
					if (records.length == 0) {
						store_chart.removeAll();
						store_chart.clearData();
						return;
					}
					me.onView_chart01();
				}
			}
		});
	},
	
	onReg: function() {
		var me = this;

	},
	onNew: function() {
		var me = this;
		

	},
	onDelete: function() {	
		var me = this;
		var isThare = false;

	},
	onAxisLabelRender: function (axis, label, layoutContext) {
		var me = this;
		return Ext.util.Format.number(label, '0,000.0');
	},
	onBarTipRender: function (tooltip, record, item) {
		var me = this;
		console.log(record);
		console.log(item);
		var fieldIndex = Ext.Array.indexOf(item.series.getYField(), item.field),
			title = item.series.getTitle()[fieldIndex];

		tooltip.setHtml(title + ' ' +
			record.get('IMONTH') + '<br>' +
			Ext.util.Format.number(record.get(item.field), '0,000.0'));
	},

//	onExcel : function() {
//		var me = this;
//
//		var excelArray = [];
//		var grid_tab01 = me.getView().down('#grid_01');
//		var store_tab01 = grid_tab01.getStore();
//		grid_tab01.excelTitle = '단가인상인하현황';
//		
//		var grid_tab02 = me.getView().down('#grid_02');
//		var store_tab02 = grid_tab02.getStore();
//		grid_tab02.excelTitle = '단가인상인하현황[집계]';
//		
//		excelArray.push(grid_tab01);
//		excelArray.push(grid_tab02);
//		
//		var win;
//		if (!win) {
//			win = Ext.create('iPlusERP.view.common.window.FrmSY112_Window');
//			win.getController().pCtrl = me;
//			win.getController().pLocation = '';
//			win.getController().pParam1 = excelArray;
//			win.getController().pParam2 = '';
//			win.getController().onSetExcel();
//		}
//		win.show();
//	},
	
	onExcel: function() {
		var me = this;
		
		var grid = me.getView().down('#grid_01');
		var store = grid.getStore();
		
		if (store.getCount() > 0) {
			grid.saveDocumentAs({
				type: 'xlsx',
				title: '단가인상인하현황',
				fileName: '단가인상인하현황.xlsx',
				includeSummary: true
			});
		}
	},
	
});