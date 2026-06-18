/***************************************************************************
 * 프로그램명 : 구매자재>자재입고관리>매입집계현황
 * 파  일  명 : WMA362_CT.js
 * 작  성  자 : 손다연
 * 작  성  일 : 2019.05.16
 * 수정이력 
 *    1. 2019.05.16
 *       - 수정자   : 손다연
 *       - 수정내역 : 
 * 설      명 : 매입집계현황 조회 및 변경하는 controller
 ***************************************************************************/

/*=========================================================================
 * 주요 이벤트 
 *-------------------------------------------------------------------------
 *	1) onView()
 *		- 조회버튼 클릭
 *	2) onReg()
 *		- 입력 또는 수정된 작업실 데이터 저장
 *=========================================================================*/

Ext.define('iPlusERP.controller.MA.WMA360.WMA362_CT', {
	extend: 'Ext.app.ViewController',

    alias: 'controller.WMA362_CT',
    
	init: function() {
		this.control(
			{
				'WMA362_VW': {
					show: this.onInit
				},
				'WMA362_VW combo': {
					render: this.onRender,
					change: this.onChange,
				},
				'WMA362_VW textfield': {
					change: this.onChange
				},
				'WMA362_VW button': {
					click: this.onClick_Btn
				},
				'WMA362_VW button': {
					click: 'onBtnClick'
				},
				'WMA362_VW fieldset textfield': {
					change: this.onChange
				},
				'WMA362_VW textfield ': {
					keyup : this.onKeyUp
				}
			}
		);
		
//		onSetCommonCombo(this, 'storeCombo_Plant', '132'); // 사업장 콤보
//		onSetCommonCombo(this, 'storeCombo_Unit', '518'); // 금액단위 콤보
		this.onSet_cboStore_WareHouse_Out(); 	// 창고 콤보
		this.onInit();
		
	},
	
	/*-------------------------------------------------------------------------
	 * 이벤트명 : onKeyUp()
	 * 내용설명 : 
	 *-------------------------------------------------------------------------*/
	onKeyUp: function(field, event, eOpts) {
		var me = this;

		if(event.getKey() == event.ENTER){

			switch (field.itemId){
				case 'tfCustName':
					var win;
					if (!win) {
						win = Ext.create('iPlusERP.view.common.window.FrmCO203_Window');
						win.getController().pCtrl = me;
						win.getController().pLocation = field;	// field(=textfield전체)를 위치를 win창에 보내기
						win.getController().pParam1 = field.getValue();
						win.getController().pParam2 = '';

						win.getController().onView();
					}
					win.show();
					
					break;
				case 'tf_Search' :
					me.onView();
					break;
			}
		}
	},	
	onInit: function() {
		var me = this;
		
		me.onView();
//		me.getView().down('#cboPlant').setValue(gPlantCode);
		
//		this.keyMap = new Ext.util.KeyMap({
//			target: this.getView().getEl(),
//			key: 'n',
//			handler: this.onGridReload,
//			scope: this
//		});
	},
	/*-------------------------------------------------------------------------
	 * 이벤트명 : onOpenWindow()
	 * 내용설명 : 
	 *-------------------------------------------------------------------------*/	
	onOpenWindow: function(c) {
		var me = this;
		
		if(c.itemId == 'tfCustName'){
			var win;
			if (!win) {
				win = Ext.create('iPlusERP.view.common.window.AddCustomer');
				win.getController().pCtrl = me;
				win.getController().pLocation = c;	// field(=textfield전체)를 위치를 win창에 보내기
				win.getController().pParam1 = '';
				win.getController().pParam2 = '';
				win.getController().onView();
			}
			win.show();
		}
	},	
	/*-------------------------------------------------------------------------
	 * 이벤트명 : onSet_CUSTOMER()
	 * 내용설명 : 구매처 선택후 세팅
	 *-------------------------------------------------------------------------*/		
	onSetSingleCustomer: function(location, record) {	// 더블클릭시 거래처명 및 코드 셋팅(FrmCO203_Window_CT.js  onItemdblclick에서 호출하는 함수)
		var me = this;
		
		if (location.xtype == 'textfield') {
			
			if(location.itemId == 'tfCustName') {
				
				me.getView().down('#tfCustCode').setValue(record.get('CUSTOMER_CODE').trim());
				me.getView().down('#tfCustName').setValue(record.get('CUSTOMER_NAME').trim());					

			}
			
		}else if(location.xtype == 'gridpanel'){

			var sm = location.getSelectionModel().getSelection()[0];
			sm.set('CUSTOMER_CODE', record.get('CUSTOMER_CODE'));
			sm.set('CUSTOMER_NAME', record.get('CUSTOMER_NAME'));
		
		}

	},
	/*-------------------------------------------------------------------------
	 * 이벤트명 : onBtnClick()
	 * 내용설명 : 
	 *-------------------------------------------------------------------------*/
	onBtnClick: function(btn) {
		var me = this;

		
		switch (btn.itemId) {
			case 'btn_Move_WMA301': {	
				me.onBtn_Move_WMA301(btn); // 수주등록으로 이동
				break;
			}
			
			case 'btn_Apply': 	
			case 'btn_Apply2': 	
			case 'btn_Apply3': 	
			case 'btn_Apply4': {	
				me.onBtn_Menu_Click(btn); // 날짜 적용
				break;
			}
			case 'btn_Search': {	
				me.onView_SearchField(btn); // 검색어로 조회
				break;
			}
			case 'btn_SearchReset': {	
				me.onReset_SearchField(btn); // 검색어 초기화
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
		
//		var opt1 = me.getView().down('#cbo_MaterialFlag').getValue()
		var	opt1 = me.getView().down('#cbo_WareHouse').getValue()		
		,	opt2= me.getView().down('#cboPlant').getValue()
		;
		
		if (opt1) {	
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
		me.getView().down('#cboPlant').setValue(null);
		me.getView().down('#cbo_MaterialFlag').setValue(null);
		me.getView().down('#cbo_WareHouse').setValue(null);		

	},
	onReset_SearchField: function(btn) {
		var me = this;

		btn.up('button').setText('검색어');

		me.getView().down('#searchOrderNo').setValue('');
		me.getView().down('#searchInputNo').setValue('');
		me.getView().down('#searchInputVcNo').setValue('');

	},
	onView_SearchField: function(btn) {
		var me = this;

		var search1 = me.getView().down('#searchOrderNo').getValue()
			, search2 = me.getView().down('#searchInputNo').getValue()
			, search3 = me.getView().down('#searchInputVcNo').getValue()
			;
		
		if (search1 || search2 || search3 ) {			
			btn.up('button').setText('검색어 설정됨');
		} else {
			btn.up('button').setText('검색어');
		}
		
		var menu = btn.up('toolbar').ownerCt;
		menu.hide();

		me.onView();
	},
	
	onBtn_Menu_Click: function(menu) {
		var me = this;

		var btn = menu.up('button');
		
		if (btn.itemId == 'btn_SearchDate01' || btn.itemId == 'btn_SearchDate04') { // 접수일 검색
			me.onSet_BtnText(btn, '회계일', menu); 
		} else if (btn.itemId == 'btn_SearchDate02') { // 반출일 검색
			me.onSet_BtnText(btn, '납기일', menu); 
		} 
	},

	onSet_BtnText: function(btn, defaultText, menu) {
		var me = this;
		
		var settingDate = getServerDateSync()
		,	fromDate = getServerDateSync()
		,	toDate = getServerDateSync()
		,	gubun = menu.gubun; 
			
		console.log(gubun);
		if (gubun == '00') {
			settingText = defaultText;
			fromDate.setMonth(fromDate.getMonth() - 1);
			
			if (btn.itemId == 'btn_SearchDate02' || btn.itemId == 'btn_SearchDate03') {
				fromDate = null;
				toDate = null;
			}		
			me.getView().down('#' + btn.dfLink + '_FromDate').setValue(fromDate);
			me.getView().down('#' + btn.dfLink + '_ToDate').setValue(toDate);
		} else {
			if (gubun == '01') {
				fromDate.setDate(fromDate.getDate() - 1);
			} else if (gubun == '02') { 
				fromDate.setDate(fromDate.getDate() - 7);
			} else if (gubun == '03') {
				fromDate.setMonth(fromDate.getMonth() - 1);
			} else if (gubun == '04') {
				fromDate.setFullYear(fromDate.getFullYear() - 1);
			} else if (gubun == '05') {
				fromDate = me.getView().down('#' + btn.dfLink + '_FromDate').getValue();
				toDate = me.getView().down('#' + btn.dfLink + '_ToDate').getValue();
				menu.ownerCt.hide();
			}
			
			me.getView().down('#' + btn.dfLink + '_FromDate').setValue(fromDate);
			me.getView().down('#' + btn.dfLink + '_ToDate').setValue(toDate);

			fromDate = me.getView().down('#' + btn.dfLink + '_FromDate').getValue();
			toDate = me.getView().down('#' + btn.dfLink + '_ToDate').getValue();

			settingText = defaultText + ' ' + Ext.util.Format.date(fromDate, 'Y/m/d') + '~' + Ext.util.Format.date(toDate, 'Y/m/d');
		} 
		
		btn.setText(settingText);

		if (btn.itemId == 'btn_SearchDate04') {
			if (me.rRecord) {
				me.onView_TCS2();
			}
			return;
		}	
		
		me.onView();
	},	

	
	onSet_cboStore_WareHouse_Out: function() {
		var me = this,
			store = this.getViewModel().getStore('panelStore_WareHouse_01');
		
		store.load();
	},
	
	onGridReload: function() {
		showToast('알림', '컨트롤러에서 테스트');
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

		var LS_PROD_DEPT = window.localStorage.getItem("WMA362_VW");
		
		if(LS_PROD_DEPT != "" && LS_PROD_DEPT != null) {
			me.getView().down('#cboPlant').setValue(LS_PROD_DEPT);
		}
	},
	// 로컬스토리지 저장 끝
	onView: function() {
		var me = this;
		
		var cboPlant = me.getView().down('#cboPlant').getValue();
		
		
		me.onView_tab01();
//		me.onView_tab02();
//		me.onView_tab03();
	},
	
	onView_tab01: function() {
		var me = this;
		
		var grid = me.getView().down('#grid_01');
		var store = me.getViewModel().getStore('gridStore_01');
		
		var cboPlant = me.getView().down('#cboPlant').getValue();
		var ACCOUNT_DATE_FR = Ext.util.Format.date( me.getView().down('#df_Search01_FromDate').getValue(), 'Ymd');
		var ACCOUNT_DATE_TO = Ext.util.Format.date( me.getView().down('#df_Search01_ToDate').getValue(), 'Ymd');
		var ORDER_NO = me.getView().down('#searchOrderNo').getValue();
		var INPUT_NO = me.getView().down('#searchInputNo').getValue();
		var INPUT_VC_NO = me.getView().down('#searchInputVcNo').getValue();
		var PLANT_CODE = (me.getView().down('#cboPlant').getValue()) ? me.getView().down('#cboPlant').getValue().toString() : '';
		var WAREHOUSE_CODE = (me.getView().down('#cbo_WareHouse').getValue()) ? me.getView().down('#cbo_WareHouse').getValue().toString() : '';
		var SEARCH_ITEM_NAME = me.getView().down('#tf_Search').getValue();
		var CUSTOMER_CODE = me.getView().down('#tfCustCode').getValue();
		
		store.load({
			params: {
				FACTORY_CODE: gFactoryCode,
				ACCOUNT_DATE_TO : ACCOUNT_DATE_TO,
				ACCOUNT_DATE_FR : ACCOUNT_DATE_FR,
				ORDER_NO : ORDER_NO,
				INPUT_NO : INPUT_NO,
				INPUT_VC_NO : INPUT_VC_NO,
				PLANT_CODE : '',
				WAREHOUSE_CODE : WAREHOUSE_CODE,
				CUSTOMER_CODE : CUSTOMER_CODE,
				SEARCH_ITEM_NAME : SEARCH_ITEM_NAME,
				OPMAN_CODE: gUserId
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
				window.localStorage.setItem("WMA362_VW", value);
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
		grid_tab01.excelTitle = cboPlantName + ' 거래처 월/분기별 매출 집계 현황';
		
		var grid_tab02 = me.getView().down('#grid_02');
		var store_tab02 = grid_tab02.getStore();
		grid_tab02.excelTitle = cboPlantName + ' 품목 월/분기별 매출 집계 현황';
		
		var grid_tab03 = me.getView().down('#grid_03');
		var store_tab03 = grid_tab03.getStore();
		grid_tab03.excelTitle = cboPlantName + ' 거래처/품목 월/분기별 매출 집계 현황';
		
//		if (store_tab01.getCount() < 1 && store_tab02.getCount() < 1 && store_tab03.getCount() < 1) {
//			Ext.Msg.alert('알림', '데이터가 없습니다.');
//			return;
//		}
		
		excelArray.push(grid_tab01);
		excelArray.push(grid_tab02);
		excelArray.push(grid_tab03);
		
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
	/*-------------------------------------------------------------------------
	 * 이벤트명 : onChange()
	 * 내용설명 : 
	 *-------------------------------------------------------------------------*/	    
	onChange: function(field, value) {
		var me = this;
		
		switch (field.itemId) {
			case 'tfCustName': {
				if (value.length > 0) {
					field.getTrigger('search').hide();
				} else {
					field.getTrigger('search').show();
					
					me.onRemove_FieldValue(field);
				}
				break;
			}

		}
	},
	/*-------------------------------------------------------------------------
	 * 이벤트명 : onClearTrigger()
	 * 내용설명 : 
	 *-------------------------------------------------------------------------*/
	onClearTrigger: function(field) {
    	var me = this;
    	
    	var grid = field.up('grid');
    	
		switch (field.itemId) {
			case 'tfCustName': { 

		    	field.setValue('');
		    	me.getView().down('#tfCustName').setValue('');
		    	me.getView().down('#tfCustCode').setValue('');
		    	field.getTrigger('clear').hide();

				break;
			}
		}
    },
	/*-------------------------------------------------------------------------
	 * 이벤트명 : onRemove_FieldValue()
	 * 내용설명 : 
	 *-------------------------------------------------------------------------*/
	onRemove_FieldValue: function(field) {
		var me = this;
	

		if (field.itemId == 'tdCustName') {
			me.getView().down('#tdCustCode').setValue('');
		}
    	field.setValue('');
	},	
});