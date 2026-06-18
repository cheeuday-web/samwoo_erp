/***************************************************************************
 * 프로그램명 : 구매자재 > 수불관리 > 기초수불등록
 * 파  일  명 : WMA636_CT.js
 * 작  성  자 : 손다연
 * 작  성  일 : 2020.03.16
 * 수정이력 
 *    1. 2020.03.16
 *       - 수정자   : 손다연
 *       - 수정내역 : 

 * 설      명 : 기초수불등록
 ***************************************************************************/
Ext.define('iPlusERP.controller.MA.WMA600.WMA636_CT', {
	extend: 'Ext.app.ViewController',

    alias: 'controller.WMA636_CT',
    
    rSelect: 0,
    
//  searchIndexArr: [], //계정명 검색에 사용되는 변수. index 배열
//	searchStr: '',		//검색한 문자열
    
	init: function() {
		this.control(
			{
				'WMA636_VW': {
					show: this.onShow
				},
				'WMA636_VW menu': {					
					show: this.onMenu_Show,
					click: this.onMenu_Click,
					mouseover: this.onMenu_MouseOver
				},
				'WMA636_VW grid': {
					beforeedit: this.onBeforeEdit,
					edit: this.onCalcQty
				},
				'WMA636_VW textfield': {
					change: this.onChange,
					keyup: this.onKeyUp
				},
				'WMA636_VW combo': {
					change: this.onChange
				},
				'WMA636_VW button': {
					click: this.onBtnClick
				}
			}
		);
		
//		onSetCommonCombo(this, 'storeCombo_Plant', '131'); // 사업장 콤보
		this.onSetStore_MaterialFlag();
		this.onSetCombo_02();
	},
	
	
	onClearTriggerClick: function(field) {
    	var me = this;
    	
    	field.setValue('');
    },
	
    /*-------------------------------------------------------------------------
	 * 이벤트명 : onSetCombo_02()
	 * 내용설명 : 
	 *-------------------------------------------------------------------------*/	
	onSetCombo_02: function() {
		var me = this;
		
		var store = this.getViewModel().getStore('storeCombo_Plant');
		store.load({
			params: {
				SYS_ID: window.localStorage.getItem('sysId'),
				LANG_CD: window.localStorage.getItem('lang'),
				CODE_ID1: '131'
			},
			callback: function(records, operation, success) {
				if (success) {
					me.getView().down('#cboPlant').setStore(store);
					me.getView().down('#cboPlant').setValue(store.getAt(0));
				}
			}
		});
	},
	
	onShow: function() {
		var me = this;
		
		me.getView().down('#cboPlant').setValue(gFactoryCode);
		me.getView().down('#cboWarehouse').setValue('001');
		me.getView().down('#chk_ZERO_FLAG').setValue('1');
		
		if (me.pJumpParam3) {
			me.getView().down('#cbo_MaterialFlag').setValue(me.pJumpParam3);
		} else {
			me.getView().down('#cbo_MaterialFlag').setValue('1120802');
		}
	},
	
	onView: function() {
		var me = this,
			search_year = Ext.util.Format.date(me.getView().down('#df_year').getValue(), 'Y'),
			factory_code = me.getView().down('#cboPlant').getValue(),
			warehouse_code = me.getView().down('#cboWarehouse').getValue(),
			material_flag = me.getView().down('#cbo_MaterialFlag').getValue(),
			search_material = me.getView().down('#tf_Search').getValue(),
			view_flag = me.getView().down('#chk_ZERO_FLAG').getValue(),
			grid = me.getView().down('#grid_01'),
			store = me.getViewModel().getStore('gridStore_01');
		
		store.load({
			params: {
				SEARCH_YEAR: search_year,
				FACTORY_CODE: factory_code,
				WAREHOUSE_CODE: warehouse_code ? warehouse_code : '',
				MATERIAL_FLAG: material_flag ? material_flag : '',
				SEARCH_MATERIAL: search_material,
				VIEW_FLAG: view_flag
			}
		});
	},
	
	onModifiedCheck: function() {
		var me = this,
			grid = me.getView().down('#grid_01'),
			store = grid.getStore(),
			modifiedRecords = store.getModifiedRecords(),
			removedRecords = store.getRemovedRecords();
		
		if (modifiedRecords.length == 0 && removedRecords.length == 0) {
			return false;
		}
		
		return true;
	},
	
	onCommitChanges: function() {
		var me = this,
			grid = me.getView().down('#grid_01'),
			store = grid.getStore();
		
		store.commitChanges();
	},
	
	onReg: function() {
		var me = this,
			grid = me.getView().down('#grid_01'),
			store = grid.getStore(),
			modifiedCheck = me.onModifiedCheck(),
			i, rec;
		
		if (!modifiedCheck) {
			Ext.Msg.alert('알림', '변경된 내역이 없습니다.');
			return;
		}
		
		for (i=0; i<store.getCount(); i++) {
			rec = store.getAt(i);
			
			if (rec.dirty) {
				rec.set('OPMAN_CODE', gUserId);
				rec.set('IUD', 'IU');
			}
		}
		
		store.sync({
			success: function() {
				showToast('알림', '저장 하였습니다.');
			},
			callback: function() {
				me.onView();
			},
			failure: function() {
				Ext.Msg.alert('시스템', '기초수불정보를 저장하는 중에 문제가 발생했습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.');
				return;
			}
		});
	},
	
	onChange: function(field, value) {
		var me = this;
		
		switch (field.itemId) {
			case 'cboPlant': {
				me.onSetStore_Warehouse();
				break;
			}
			case 'tf_Search': {
				field.getTrigger('clear')[(field.getValue()) ? 'show' : 'hide']();
				break;
			}
		}
	},
		
	onBtnClick: function(btn) {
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
		
		var opt1 = me.getView().down('#cboPlant').getValue()
		,	opt2 = me.getView().down('#cboWarehouse').getValue()
		,	opt3 = me.getView().down('#cbo_MaterialFlag').getValue()
		,	opt4 = me.getView().down('#chk_ZERO_FLAG').getValue();
		
		if (opt1 || opt2 || opt3 || opt4) {			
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
		
		me.getView().down('#cboPlant').setValue(gFactoryCode);
		me.getView().down('#cboWarehouse').setValue(null);
		me.getView().down('#cbo_MaterialFlag').setValue(null);
		me.getView().down('#chk_ZERO_FLAG').setValue('1');
	},
	
	onArrowLeft: function(btn) {
		var me = this,
			year = me.getView().down('#df_year').getValue(),
			new_year;
		
		new_year = Ext.Date.add(year, Ext.Date.YEAR, -1);
		me.getView().down('#df_year').setValue(new_year);
		
		me.onView();
	},
	
	onArrowRight: function(btn) {
		var me = this,
			year = me.getView().down('#df_year').getValue(),
			new_year;
		
		new_year = Ext.Date.add(year, Ext.Date.YEAR, +1);
		me.getView().down('#df_year').setValue(new_year);
		
		me.onView();
	},
	
	onClearTrigger: function(field) {
		var me = this;
		
		switch (field.itemId) {
			case 'tf_Search': 		// 검색필드 품목통합검색
			{
				field.setValue('');
				field.getTrigger('clear').hide();
				break;
			}
		}
	},
	
	onBeforeEdit: function(editor, context, eOpts) {
		var me = this,
			grid = me.getView().down('#grid_01');
		
		grid.getSelectionModel().select(context.rowIdx);
	},
	
	onCalcQty: function(editor, context, eOpts) {
		var me = this,
			sm = me.getView().down('#grid_01').getSelectionModel().getSelection()[0],
			field_id = context.field,
			qty = 0, price = 0, new_uprice = 0;
		
		if (field_id == 'INVOICE_QTY') {
			qty = context.value;
			price = sm.get('INVOICE_PRICE');
		} else if (field_id == 'INVOICE_PRICE') {
			qty = sm.get('INVOICE_QTY');
			price = context.value;
		}
		
		new_uprice = price/qty;
		
		sm.set('INVOICE_UPRICE', new_uprice.toFixed(1));
	},
	
	onSetStore_Warehouse: function() {
		var me = this,
			cboFactory = this.getView().down('#cboPlant').getValue(),
			store = this.getViewModel().getStore('cboStore_Warehouse');
		
		store.load({
			params: {
				FACTORY_CODE: (cboFactory) ? cboFactory : gFactoryCode
			}
		});
	},
	
	onSetStore_MaterialFlag: function() {
		var me = this,
			store = me.getViewModel().getStore('cboStore_MaterialFlag');
		
		store.load({
			params: {
				TAC_CODE: 'A0403',
				DR_CR_FLAG: '0'
			}
		});
	},
	
	onMenu_Show: function (menu, item) {
		var me = this;

		var btn = menu.up('button');
		if (!btn.ytype) {
			return;
		}

		me.rClickField = false;
	},
	
	onMenu_Click: function (menu, item) {
		var me = this;

		var btn = menu.up('button');
		if (!btn.ytype) {
			return;
		}

		if (item) {
			me.rClickField = item;
		}
	},

	onMenu_MouseOver: function (menu, item) {
		var me = this;

		var btn = menu.up('button');
		if (!btn.ytype) {
			return;
		}
		
		if (me.rClickField) {
			me.rClickField.focus();
			return;
		}
	},
	
	onKeyUp: function(field, event, eOpts) {
		var me = this,
			grid = me.getView().down('#grid_01'),
			store = grid.getStore(),
			value, result, tmp;
		
		if (event.getKey() != event.ENTER) { //Enter일 경우에만 동작
			return;
		}
		
		me.onView();
	},
	
	onExcel: function() {
		var me = this,
			grid = me.getView().down('#grid_01'),
			store = grid.getStore(),
			search_year = Ext.util.Format.date(me.getView().down('#df_year').getValue(), 'Y'),
			excelArray = [], win;
		
		if (store.getCount() < 1) {
			Ext.Msg.alert('알림', '데이터가 없습니다.');
			return;
		}
		
		grid.excelTitle = search_year + '년도 기초수불현황';
		excelArray.push(grid);
		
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