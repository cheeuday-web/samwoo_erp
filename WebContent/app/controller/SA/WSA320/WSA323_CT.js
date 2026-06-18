/***************************************************************************
 * 프로그램명 : 영업관리>매출관리>월/분기별 수주 집계
 * 파  일  명 : WSA323_CT.js
 * 작  성  자 : 손다연
 * 작  성  일 : 2019.04.30
 * 수정이력 
 *    1. 2019.04.30
 *       - 수정자   : 손다연
 *       - 수정내역 : 
 * 설      명 : 월/분기별 수주 집계 조회 및 변경하는 controller
 ***************************************************************************/

/*=========================================================================
 * 주요 이벤트 
 *-------------------------------------------------------------------------
 *	1) onView()
 *		- 조회버튼 클릭
 *	2) onReg()
 *		- 입력 또는 수정된 작업실 데이터 저장
 *=========================================================================*/

Ext.define('iPlusERP.controller.SA.WSA320.WSA323_CT', {
	extend: 'Ext.app.ViewController',

    alias: 'controller.WSA323_CT',
    
    searchIndexArr: [], //계정명 검색에 사용되는 변수. index 배열
	searchStr: '',		//검색한 문자열

	init: function() {
		this.control(
			{
				'WSA323_VW': {
					
				},
				'WSA323_VW tabpanel': {
					// beforetabchange: this.onBeforeTabChange
				},
				'WSA323_VW combo': {
					render: this.onRender,
					change: this.onChange,
				},
				'WSA323_VW textfield': {
					change: this.onChange
				},
				'WSA323_VW #tf_Search': {
					keyup: this.onKeyUp
				},
				'WSA323_VW button': {
					click: this.onClick_Btn
				}
			}
		);

	//	this.onInit();
	},
	
	onInit: function() {
		var me = this;
		
		me.getView().down('#cboPlant').setValue(gFactoryCode);
		me.getView().down('#cboUnit').setValue('0');
	},
	
	// 로컬스토리지 저장 시작
	onRender: function(field) {
		var me = this;
		
		switch (field.itemId) {
			case 'cboPlant': {
				me.onSet_LocalStorage(field);
				break;
			}
		}
	},
	onSet_LocalStorage: function(field) {
		var me = this;

		var LS_PROD_DEPT = window.localStorage.getItem("WSA323_VW");
		
		if(LS_PROD_DEPT != "" && LS_PROD_DEPT != null) {
			me.getView().down('#cboPlant').setValue(LS_PROD_DEPT);
		}
	},
	// 로컬스토리지 저장 끝
	
	onKeyUp: function(field, event, options) {
		var me = this;

		if(event.getKey() != event.ENTER){ //Enter일 경우에만 동작
			return;
		}

		var tabpanel = me.getView().down('#tabpanel_Main')
			, grid
			, store;
		
		if (tabpanel.getActiveTab().getItemId() == 'tabpanel_01') {
			grid = me.getView().down('#grid_01');

			var store = grid.getStore();

			store.clearFilter();
			if (!!field.getValue()) {
				var filters = [
					new Ext.util.Filter({
						filterFn: function (record) {
							return record.get('CUSTOMER_NAME').toLowerCase().indexOf(field.getValue().toLowerCase()) > -1
						}
					})
				];
				store.filter(filters);
			}
		} else if (tabpanel.getActiveTab().getItemId() == 'tabpanel_02') {
			grid = me.getView().down('#grid_02');

			var store = grid.getStore();

			store.clearFilter();
			if (!!field.getValue()) {
				var filters = [
					new Ext.util.Filter({
						filterFn: function (record) {
							return record.get('ITEM_CODE').toLowerCase().indexOf(field.getValue().toLowerCase()) > -1
								|| record.get('MATERIAL_NAME').toLowerCase().indexOf(field.getValue().toLowerCase()) > -1
								|| record.get('MATERIAL_SPEC').toLowerCase().indexOf(field.getValue().toLowerCase()) > -1
								|| record.get('PART_NO').toLowerCase().indexOf(field.getValue().toLowerCase()) > -1
								|| record.get('MANUFACTORY').toLowerCase().indexOf(field.getValue().toLowerCase()) > -1
						}
					})
				];
				store.filter(filters);
			}
		} else if (tabpanel.getActiveTab().getItemId() == 'tabpanel_03') {
			grid = me.getView().down('#grid_03');
			
			var store = grid.getStore();

			store.clearFilter();
			if (!!field.getValue()) {
				var filters = [
					new Ext.util.Filter({
						filterFn: function (record) {
							return record.get('CUSTOMER_NAME').toLowerCase().indexOf(field.getValue().toLowerCase()) > -1
								|| record.get('ITEM_CODE').toLowerCase().indexOf(field.getValue().toLowerCase()) > -1
								|| record.get('MATERIAL_NAME').toLowerCase().indexOf(field.getValue().toLowerCase()) > -1
								|| record.get('MATERIAL_SPEC').toLowerCase().indexOf(field.getValue().toLowerCase()) > -1
								|| record.get('PART_NO').toLowerCase().indexOf(field.getValue().toLowerCase()) > -1
								|| record.get('MANUFACTORY').toLowerCase().indexOf(field.getValue().toLowerCase()) > -1
						}
					})
				];
				store.filter(filters);
			}
		}
	},

	strMarkRedPlus: function(search, subject) {
        return subject.replace(new RegExp('(' + search + ')', "gi"), "<span style='color:red;'><b>$1</b></span>");
	},
	
	onRenderer_Search: function (value, meta, record) {
		var me = this;

		var searchString = me.getView().down('#tf_Search').getValue();
		
		if (searchString.length > 0) {			
			return me.strMarkRedPlus(searchString, value);
		}
		
		return value;
	},

	onView: function() {
		var me = this;
		
		var cboPlant = me.getView().down('#cboPlant').getValue();
		
		if (!cboPlant) {
			Ext.Msg.alert('알림', '사업장을 선택하세요.');
			return;
		}
		
		me.onView_tab01();
		me.onView_tab02();
		me.onView_tab03();
		me.onView_tab04();
	},
	
	onView_tab01: function() {
		var me = this;
		
		var grid = me.getView().down('#grid_01');
		var store = me.getViewModel().getStore('gridStore_01');
		
		var cboPlant = me.getView().down('#cboPlant').getValue() ? me.getView().down('#cboPlant').getValue().toString() : '';
		var ORDER_GBN = me.getView().down('#cboOrderGbn2').getValue() ? me.getView().down('#cboOrderGbn2').getValue().toString() : '';
		var searchYear = Ext.util.Format.date(me.getView().down('#df_year').getValue(), 'Y');
		var cboUnit = me.getView().down('#cboUnit').getValue();
		var date = me.getView().down('#radioGroup').getValue();  		  
		var search_name = me.getView().down('#tf_Search').getValue();  		  
	
		
		store.load({
			params: {
				FACTORY_CODE: gFactoryCode, //회사명
				PLANT_CODE: cboPlant,
				SEARCH_YEAR: searchYear,	//조회년도
				UNIT: cboUnit,	//금액단위
				ORDER_GBN: ORDER_GBN, //수주구분	
				DATE: date, //수주일, 납기일
				SEARCH_NAME: search_name,
				OPMAN_CODE: gUserId //작업자 코드
			},
			callback: function(records, op, success) {
				if (success) {
//					console.log(records);
				}
			}
		});
	},
	
	onView_tab02: function() {
		var me = this;
		
		var grid = me.getView().down('#grid_02');
		var store = me.getViewModel().getStore('gridStore_02');
		
		var cboPlant = me.getView().down('#cboPlant').getValue() ? me.getView().down('#cboPlant').getValue().toString() : '';
		var ORDER_GBN = me.getView().down('#cboOrderGbn2').getValue() ? me.getView().down('#cboOrderGbn2').getValue().toString() : '';
		var searchYear = Ext.util.Format.date(me.getView().down('#df_year').getValue(), 'Y');
		var cboUnit = me.getView().down('#cboUnit').getValue();
		var date = me.getView().down('#radioGroup').getValue();  		   
		var search_name = me.getView().down('#tf_Search').getValue();  		   
	
		
		store.load({
			params: {
				FACTORY_CODE: gFactoryCode, //회사명
				PLANT_CODE: cboPlant,
				SEARCH_YEAR: searchYear,
				UNIT: cboUnit,	//금액단위
				ORDER_GBN: ORDER_GBN, //수주구분	
				DATE: date, //수주일, 납기일		
				SEARCH_NAME: search_name,
				OPMAN_CODE: gUserId //작업자 코드
			},
			callback: function(records, op, success) {
				if (success) {
//					console.log(records);
				}
			}
		});
	},
	
	onView_tab03: function() {
		var me = this;
		
		var grid = me.getView().down('#grid_03');
		var store = me.getViewModel().getStore('gridStore_03');
		
		var cboPlant = me.getView().down('#cboPlant').getValue() ? me.getView().down('#cboPlant').getValue().toString() : '';
		var ORDER_GBN = me.getView().down('#cboOrderGbn2').getValue() ? me.getView().down('#cboOrderGbn2').getValue().toString() : '';
		var searchYear = Ext.util.Format.date(me.getView().down('#df_year').getValue(), 'Y');
		var cboUnit = me.getView().down('#cboUnit').getValue();
		var date = me.getView().down('#radioGroup').getValue();  		   
		var search_name = me.getView().down('#tf_Search').getValue();  		 
		
		store.load({
			params: {
				FACTORY_CODE: gFactoryCode, //회사명
				PLANT_CODE: cboPlant,
				SEARCH_YEAR: searchYear,
				UNIT: cboUnit,	//금액단위
				ORDER_GBN: ORDER_GBN, //수주구분	
				DATE: date, //수주일, 납기일		
				SEARCH_NAME: search_name,
				OPMAN_CODE: gUserId //작업자 코드
			},
			callback: function(records, op, success) {
				if (success) {
//					console.log(records);
				}
			}
		});
	},

	onView_tab04: function() {
		var me = this;
		
		var grid = me.getView().down('#grid_04');
		var store = me.getViewModel().getStore('gridStore_04');
		
		var cboPlant = me.getView().down('#cboPlant').getValue() ? me.getView().down('#cboPlant').getValue().toString() : '';
		var ORDER_GBN = me.getView().down('#cboOrderGbn2').getValue() ? me.getView().down('#cboOrderGbn2').getValue().toString() : '';
		var searchYear = Ext.util.Format.date(me.getView().down('#df_year').getValue(), 'Y');
		var cboUnit = me.getView().down('#cboUnit').getValue();
		var date = me.getView().down('#radioGroup').getValue();  		   
		var search_name = me.getView().down('#tf_Search').getValue();  		  
	
		
		store.load({
			params: {
				FACTORY_CODE: gFactoryCode, //회사명
				PLANT_CODE: cboPlant,
				SEARCH_YEAR: searchYear,
				UNIT: cboUnit,	//금액단위
				ORDER_GBN: ORDER_GBN, //수주구분	
				DATE: date, //수주일, 납기일
				SEARCH_NAME: search_name,		
				OPMAN_CODE: gUserId //작업자 코드
			},
			callback: function(records, op, success) {
				if (success) {
//					console.log(records);
				}
			}
		});
	},
	
	onClick_Btn: function(btn) {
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
	
	onChange: function(field, value) {
		var me = this;
		
		switch (field.itemId) {
			case 'cboPlant': {
				window.localStorage.setItem("WQC532_VW", value);
				me.onView();
				break;
			}
			case 'cboUnit': {
				me.onView();
				break;
			}
		}
	},
	
	onClearTrigger: function(field) {
		var me = this;
		
		field.setValue('');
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
				var WORKDT_DATE = me.getView().down('#df_year').getValue();
				
				if (inr == 'l') {
					WORKDT_DATE.setYear(WORKDT_DATE.getFullYear()-1);
				} else if (inr == 'r') {
					WORKDT_DATE.setYear(WORKDT_DATE.getFullYear()+1);
				}
				me.getView().down('#df_year').setValue(WORKDT_DATE);
				me.onView();
				break;
			}
		}
	},
	// 검색필드 생산일자 화살표 끝
	
	// 엑셀 다운로드
	onExcel: function() {
		var me = this;
		
		var cboPlant = me.getView().down('#cboPlant').getValue();
		var cboPlantName = me.getView().down('#cboPlant').rawValue;
		
		if (!cboPlant || cboPlant == '') {
			Ext.Msg.alert('알림', '사업장을 선택하세요.');
			return;
		}
		
		var excelArray = [];
		var grid_tab01 = me.getView().down('#grid_01');
		var store_tab01 = grid_tab01.getStore();
		grid_tab01.excelTitle = cboPlantName + ' 거래처별 집계';
		
		var grid_tab02 = me.getView().down('#grid_02');
		var store_tab02 = grid_tab02.getStore();
		grid_tab02.excelTitle = cboPlantName + ' 품목별 집계';
		
		var grid_tab03 = me.getView().down('#grid_03');
		var store_tab03 = grid_tab03.getStore();
		grid_tab03.excelTitle = cboPlantName + ' 거래처/품목별 집계';

		
		var grid_tab04 = me.getView().down('#grid_04');
		var store_tab04 = grid_tab04.getStore();
		grid_tab04.excelTitle = cboPlantName + ' 회계구분별 집계';
		
//		if (store_tab01.getCount() < 1 && store_tab02.getCount() < 1 && store_tab03.getCount() < 1) {
//			Ext.Msg.alert('알림', '데이터가 없습니다.');
//			return;
//		}
		
		excelArray.push(grid_tab01);
		excelArray.push(grid_tab02);
		excelArray.push(grid_tab03);
		excelArray.push(grid_tab04);
		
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
	},

	onBeforeTabChange: function (tab, aTab) {
		var me = this;
		
		me.getView().down('#tf_Search').setValue('');
	}
});