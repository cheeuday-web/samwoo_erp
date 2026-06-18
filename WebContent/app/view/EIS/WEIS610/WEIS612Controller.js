/***************************************************************************
 * 프로그램명 : 산관리>생산실적관리>수불예측현황
 * 파  일  명 : WEIS612_CT.js
 * 작  성  자 : 김영식
 * 작  성  일 : 2019.06.15
 * 수정이력 
 *    1. 
 ***************************************************************************/

/*=========================================================================
 * 주요 이벤트 
 *-------------------------------------------------------------------------
 *	1) onView()
 *		- 조회버튼 클릭
 *	2) onReg()
 *		- 입력 또는 수정된 작업실 데이터 저장
 *=========================================================================*/

Ext.define('iPlusERP.controller.EIS.WEIS610.WEIS612Controller', {
	extend: 'Ext.app.ViewController',

    alias: 'controller.WEIS612',
    
    rSelect: 0,
	
	init: function() {
		this.control(
			{
				'WEIS612': {
					show : this.onViewShow
				},
				'WEIS612 grid': {
				},
				'WEIS612 textfield': {
					keypress: this.onKeyPress,
					change: this.onChange
				},
				'WEIS612 combo': {
					change: this.onChange
				},
				'WEIS612 button': {
					click: this.onClick_Btn
				},
				'WEIS612 tabpanel': {
					tabchange: this.onView
				},
			}
		);
		
		this.onSetCombo_FactoryCode(); // 사업장 콤보 
	},
	onSetCombo_FactoryCode: function() {
		var me = this;
		
		var store = this.getViewModel().getStore('cboStore_FactoryInfo');
		store.load({
			params: {
				EMPLOYEE_NO: ''
			},
			callback: function(records, op, success) {
				if (success) {
					me.getView().down('#cbo_FactoryInfo').setValue(gFactoryCode);
				}
			}
		});
	},
	onViewShow : function(){
		var me = this;
		me.onView();
	},
	// 조회버튼 클릭
	onView: function() {
		var me = this;
		me.onList_Grid_Defrost(1,'store_01');
		me.onList_Grid_Defrost(2,'store_02');
	},
	
	// 생산지시 내역 조회
	onList_Grid_Defrost: function(tSearch, tStore) {
		var me = this;
		
		var grid1 = me.getView().down('#grid_01');
		var grid2 = me.getView().down('#grid_02');
		var store = me.getViewModel().getStore(tStore);
		
		var factory = me.getView().down('#cbo_FactoryInfo').getValue() ? me.getView().down('#cbo_FactoryInfo').getValue() : '';
		var nYear			= Ext.util.Format.date(me.getView().down('#df_G_YEAR').getValue(), 'Y');
		var nMonth1			= me.getView().down('#cbo_FactoryInfo').getValue() ? me.getView().down('#cbo_Session1').getValue() : '';
		var nMonth2			= me.getView().down('#cbo_FactoryInfo').getValue() ? me.getView().down('#cbo_Session2').getValue() : '';
		var SearchGbn		= tSearch
		var nUnitGbn		= me.getView().down('#cbo_UnitGbn').getValue() ? me.getView().down('#cbo_UnitGbn').getValue() : '';
		
		grid1.store.sorters.clear();
		grid2.store.sorters.clear();
		
		store.load({
			params: {
				FACTORY_CODE: factory,
				SEARCH_YEAR: nYear,
				SEARCH_MONTH_FROM: nMonth1,
				SEARCH_MONTH_TO: nMonth2,
				SEARCH_GBN: SearchGbn,
				UNIT_GBN: nUnitGbn,
				OPMAN_CODE: gUserId
			},
			callback: function(records, op, success) {
				if (success) {
//					grid.getView().refresh();
//					
//					if (records.length > 0) {
//						grid.getSelectionModel().select(me.rSelect);
//					}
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
	onArrowLeft: function(btn) {
		var me = this;
		
		me.onSet_WorkDT_DATE(btn,'l');
	},
	
	onArrowRight: function(btn) {
		var me = this;
		
		me.onSet_WorkDT_DATE(btn,'r');
	},
	 /*-----------------------------------------------------------------------
	 * 이벤트명 : onSet_WorkDT_DATE()
	 * 내용설명 : 
	 *-------------------------------------------------------------------------*/		
	onSet_WorkDT_DATE: function(btn, inr) {
		var me = this;
		
		switch (btn.itemId) {
			case 'btn_ArrowLeft':
			case 'btn_ArrowRight': {
				var WORKDT_DATE = me.getView().down('#df_G_YEAR').getValue();
				
				if (inr == 'l') {
					WORKDT_DATE.setFullYear(WORKDT_DATE.getFullYear()-1);
				} else if (inr == 'r') {
					WORKDT_DATE.setFullYear(WORKDT_DATE.getFullYear()+1);
				}
				me.getView().down('#df_G_YEAR').setValue(WORKDT_DATE);
				me.onView();
				break;
			}
		}
	},
	/*-------------------------------------------------------------------------
	 * 이벤트명 : onSet_WorkDT_DATE()
	 * 내용설명 : 
	 *-------------------------------------------------------------------------*/		
	onSet_WorkDT_DATE2: function(inr) {
		var me = this;
		
		var WORKDT_DATE = me.getView().down('#df_Search_Month2').getValue();
		if (inr == 'l') {
			WORKDT_DATE.setMonth(WORKDT_DATE.getMonth()-1);
		} else if (inr == 'r') {
			WORKDT_DATE.setMonth(WORKDT_DATE.getMonth()+1);
		} 
		me.getView().down('#df_Search_Month2').setValue(WORKDT_DATE);
		
		me.onView();
	},	
	onSet_LocalStorage: function(field) {
		var me = this;

		var LS_PROD_DEPT = window.localStorage.getItem("WEIS612_VW");
		
		if(LS_PROD_DEPT != "" && LS_PROD_DEPT != null) {
			me.getView().down('#cbo_ProdDept').setValue(LS_PROD_DEPT);
		}
	},
	
	onKeyPress: function(field, event, options) {
		var me = this;
		
		switch (field.itemId) {
			case 'cbo_ProdDept': {
				if(event.getKey() == event.ENTER){
		            this.onView();
		        }
				break;
			}
			case 'tf_MATERIAL_NAME':
			case 'tf_ITEM_NAME': {
				if ((event.getKey() == event.ENTER)) {
					me.onView();
				}
				break;
			}
		}
	},
	
	// 콤보 클릭
	onChange: function(field, value) {
		var me = this;
		
		switch (field.itemId) {
			case 'cbo_ProdDept': { // 생산부서
				window.localStorage.setItem("WEIS612", value);
				me.onView();
				break;
			}
		}
	},
	
	// Clear 트리거 시작
	onClearTrigger: function(field) {
		var me = this;
		
		me.onRemove_FieldValue(field);
	},
	
	onRemove_FieldValue: function(field) {
		var me = this;
		
		switch (field.itemId) {
			case 'tf_MATERIAL_NAME': {
				me.getView().down('#tf_MATERIAL_NAME').setValue('');
				break;
			}
			case 'tf_ITEM_NAME': {
				me.getView().down('#tf_ITEM_NAME').setValue('');
				break;
			}
		}
	},
	// Clear 트리거 종료
	
	onAutoSet: function(edit, context, eOpts) {
		var me = this;
		
		switch (context.field) {
			case 'OUTPUT_TIME': {
				me.onAutoFinishTime(edit, context, eOpts);
				break;
			}
			case 'DEFROST_FINISH_TIME': {
				me.onAutoRealTime(edit, context, eOpts);
				break;
			}
		}
	},
	onLabelPrint: function() {
		var me = this;
		
//		console.log('onLabelPrint (라벨 출력 버튼)');
	},
	
	onExcel: function() {
		
		var me = this;
		
		var grid = me.getView().down('grid');
		var store = grid.getStore();

		if (store.getCount() > 0) {
			grid.saveDocumentAs({
				type: 'xlsx',
				title: '제품수불예측현황',
				fileName: '제품수불예측현황.xlsx',
				includeSummary: true
			});
		}
	},
	
	onCommitChanges: function() {
		var me = this;
		
		var grid = me.getView().down('#grid_Main');
		var store = grid.getStore();
		
		store.commitChanges();
	},
	/*-------------------------------------------------------------------------
	 * 이벤트명 : onSelect()
	 * 내용설명 : 
	 *-------------------------------------------------------------------------*/		
	onSelect : function(grid, record, index, eOpts) {
		var me = this;

		me.rSelect = index;
		me.rSelectRecord = record;
		
	},	
	onOpenWindow: function(field) {
		var me = this;
		
		switch (field.itemId) {
			case 'TEST_CHARGE_NAME':
			case 'REG_CHARGE_NAME':
			case 'txtInputChargeName': {
				var win;
				if (!win) {
					win = Ext.create('iPlusERP.view.common.window.FrmHR107_Window');
					win.getController().onSetView(me, field, '');
					win.lookup('tf_02').setValue(field.getValue());
					win.getController().onView();
					win.on('close', function() {
						var form = me.getView().down('#form_01').getForm();
						
						if (field.name == 'TEST_CHARGE_NAME') { // 실험자 -> 유통기한
							form.findField('df_EXPIRE_DATE').focus();
							
						} else if (field.name == 'REG_CHARGE_NAME') { // 작성자 -> 비고
							form.findField('TEST_MEMO').focus();
							
						} else if (field.name == 'INVEST_CHARGE_NAME') { // 검토자 -> 승인자
							form.findField('APPROVAL_CHARGE_NAME').focus();
						}
					});
				}
				win.show();
				break;
			}
			case 'txtInputWarehouseName': {
				var win;
				if (!win) {
					win = Ext.create('iPlusERP.view.CO.WCO100.WCO104_WIN01');
					win.getController().pCtrl = me;
					win.getController().pLocation = field;
					win.getController().pSingleFlag = '1';
					win.getController().pParam1 = '';
					win.getController().pParam2 = '';
					win.down('#panel_BtnAll').setHidden(true);
					win.down('#grid_02').setHidden(true);
					win.getController().onStoreCombo_02();
				}
				win.show();
				break;
			}
			case 'DOCU_LIST': {
//				if (sm.data['INSPECT_SHEET_NO'] == '') {
//					Ext.Msg.alert('알림', '성적서 양식이 등록된 항목만 첨부할 수 있습니다.');
//					return;
//				}
				
				var win;
				if (!win) {
					win = Ext.create('iPlusERP.view.QC.WQC200.WQC203_WIN01');
					win.getController().pCtrl = me;
					win.getController().pFactoryCode = sm.data['FACTORY_CODE'];
					win.getController().pInspectSheetNo = sm.data['INSPECT_SHEET_NO'];
					win.getController().onView();
				}
				win.show();
				break;
			}
		}
	},
	onOpenWindow_Grid: function(field) {
		var me = this;
		
		switch (field.dataIndex) {
			case 'SHIP_VEHICLE':
			case 'SHIP_VEHICLE_DRIVER': {
				me.onOpen_WSA401_WIN01(field);
				break;
			}
			case 'PARCEL_COMPANY': {
				var win;
				if (!win) {
					win = Ext.create('iPlusERP.view.common.window.FrmCO203_Window');
					win.getController().pCtrl = me;
					win.getController().pLocation = field;
					win.getController().pParam1 = '';
					win.getController().pParam2 = '';
					win.getController().onView();
				}
				win.show();
				break;
			}
			case 'WAREHOUSE_NAME': {
				var win;		
				if (!win) {
					win = Ext.create('iPlusERP.view.CO.WCO100.WCO104_WIN01');
					win.getController().pCtrl = me;
					win.getController().pLocation = field.up('grid');
					win.getController().pSingleFlag = '1';
					win.getController().pParam1 = '';
					win.getController().pParam2 = '';
					win.down('#panel_BtnAll').setHidden(true);
					win.down('#grid_02').setHidden(true);
					win.getController().onStoreCombo_02();

				}
				win.show();
			}
			case 'WL_NAME': {
				var win;	
				var grid = me.getView().down('#grid_Main'); 
				
				if(me.rSelectRecord.get('WAREHOUSE_CODE') == ''){
					showToast('알림', '창고를 선택하여 주시기 바랍니다.');
					return;
				}
					
				if (!win) {
					win = Ext.create('iPlusERP.view.MA.WMA600.WMA662_VW_WIN01');
					win.getController().pCtrl = me;
					win.getController().pLocation = field.up('grid');
					win.getController().pSingleFlag = '2';
					win.getController().pParam1 = me.rSelectRecord.get('INPUT_WAREHOUSE_CODE');
					win.getController().pParam2 = '';
					win.down('#panel_BtnAll').setHidden(true);
					win.down('#grid_02').setHidden(true);
					win.getController().onStoreCombo_02();

				}
				win.show();
			}
		}
	},
	
	/*-------------------------------------------------------------------------
	 * 이벤트명 : onGridEdit()
	 * 내용설명 : 
	 *-------------------------------------------------------------------------*/
	onGridEdit: function(editor, context, eOpts) {
		var me = this;
		
		if (context.grid.itemId == 'grid_Main') {
			
			me.rSelectRecord.set("SELECT_FLAG","1");
			
			if (context.field == 'INPUT_DATE') {
				
				var nDate = me.rSelectRecord.get('INPUT_DATE');
				var year = nDate.getFullYear();
				var month = nDate.getMonth();
				var day = nDate.getDate();
				
				if(me.rSelectRecord.get('EXPIRY_DAY_CNT') != 0 ){
					var C_date = new Date(year,month,eval(day+me.rSelectRecord.get('EXPIRY_DAY_CNT'))); 
					me.rSelectRecord.set('EXPIRATION_DATE',C_date)
				}
				else if(me.rSelectRecord.get('EXPIRY_MONTH_CNT') != 0 ){
					var C_date = new Date(year,eval(month + me.rSelectRecord.get('EXPIRY_DAY_CNT')),day); 
					me.rSelectRecord.set('EXPIRATION_DATE',C_date)
				}
				
				
			}
		}
	}
});