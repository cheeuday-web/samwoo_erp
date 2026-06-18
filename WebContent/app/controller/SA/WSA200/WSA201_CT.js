Ext.define('iPlusERP.controller.SA.WSA200.WSA201_CT', {
	extend: 'Ext.app.ViewController',

	alias: 'controller.WSA201_CT',
	
	rProductKey: false,
	rProductKey2: false,
    
	init: function() {
		this.control(
			{
				'WSA201_VW': {
					
				},
				'WSA201_VW button': {
					click: this.onBtn_Click
				},
				'WSA201_VW #grid_Product': {
					beforeedit: this.onBeforeEdit,
					edit: this.onEdit
				},
				'WSA201_VW #grid_Product2': {
					beforeedit: this.onBeforeEdit,
					edit: this.onEdit
				},	
				'WSA201_VW textfield': { 
					change: this.onChange,
				},
			}
		);
		
		onSetCommonCombo(this, 'cboStore_OrderGubun1', '520'); // 수주구분(대)
		onSetCommonCombo(this, 'cboStore_OrderGubun2', '521'); // 수주구분(중)
		onSetCommonCombo(this, 'cboStore_OrderGubun3', '522', '1'); // 수주구분(소)
		onSetCommonCombo(this, 'cboStore_CNFRM_DEGREE', '523'); // 확도
		onSetCommonCombo(this, 'cboStore_OrderGbn', '504'); // 회계구분		
		onSetCommonCombo(this, 'cboStore_Plant', '132'); // 사업장

		this.onSetCombo_Currency(); // 외화통화

		this.setField();

		// this.onView();
	},
	onChange: function(field, value) {
		var me = this;
		switch (field.itemId) {		
			case 'tf_SalesManDept': { 				
				field.getTrigger('search')[(value && value.length > 0) ? 'hide' : 'show']();
				field.getTrigger('clear')[(value && value.length > 0) ? 'show' : 'hide']();
				break;
			} 			
			
		}
	},
	onSetCombo_Currency: function () {
		var me = this;

		var store = me.getViewModel().getStore('storeCombo_Currency');
		store.load({
			params: {
				CUR_FLAG: '1'
			},
			callback: function (records, op, success) {
				if (success) {
					store.insert(0, { CURRENCY_CODE: '000001', CURRENCY_NAME: 'WON' });
				}
			}
		});
	},

	setField: function () {
		var me = this;

		me.getView().down('#cbo_Plant').setValue('');
		me.getView().down('#tf_SalesMan').setValue(gBaseName);
		me.getView().down('#tf_SalesManCode').setValue(gUserId);
		me.getView().down('#tf_SalesManCode').tagfield = gDeptCode;
		me.getView().down('#tf_SalesManDept').setValue('');
		me.getView().down('#tf_SalesManDeptCode').setValue('');
		me.getView().down('#cbo_PlantYear').setValue('');
		me.getView().down('#cbo_PlantYear2').setValue('');
		me.getView().down('#tf_SalesManYear').setValue(gBaseName);
		me.getView().down('#tf_SalesManYear2').setValue(gBaseName);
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
			case 'btn_AddProduct': {
				// var win;		
				// if (!win) {
				// 	win = Ext.create('iPlusERP.view.common.window.FrmCO304_Window');
				// 	win.getController().pCtrl = me;
				// 	win.getController().pLocation = me.getView().down('#grid_Product');
				// 	win.getController().pOverapFlag = true;
				// 	win.getController().pCustomerFlag = true;
				// 	win.getController().pParam1 = '';
				// 	win.getController().pParam2 = '';
				// 	win.getController().pParam3 = '';
				// }
				// win.show();
				// win.down('#tf_Customer').setHidden(false);
				// var store = me.getViewModel().getStore('gridStore_Product');
				// if (store.getCount() > 0) {
				// 	var reocrd = store.getAt(store.getCount()-1);
				// 	win.down('#tf_Customer').tagCode = reocrd.get('CUSTOMER_CODE');
				// 	win.down('#tf_Customer').setValue(reocrd.get('CUSTOMER_NAME'));
				// }
				// win.getController().onView2();


				var win;
				if (!win) {
					win = Ext.create('iPlusERP.view.common.window.FrmCO203_Window');
					win.getController().pCtrl = me;
					win.getController().pLocation = btn.up('grid');
					win.getController().pSingleFlag = '2'; // 멀티
					win.getController().pParam1 = '';
					win.getController().pParam2 = '';
					win.down('#grid_Customer').columnManager.getHeaderByDataIndex('SELECT').setHidden(false);
					win.down('#panel_BtnAll').setHidden(false);
					win.down('#grid_SelectCustomer').setHidden(false);
				}
				win.show();
				win.getController().onView();

				// me.onBtn_AddProduct(btn);
				break;
			}
			case 'btn_AddProduct2': {
				var win;
				if (!win) {
					win = Ext.create('iPlusERP.view.common.window.FrmCO203_Window');
					win.getController().pCtrl = me;
					win.getController().pLocation = btn.up('grid');
					win.getController().pSingleFlag = '2'; // 멀티
					win.getController().pParam1 = '';
					win.getController().pParam2 = '';
					win.down('#grid_Customer').columnManager.getHeaderByDataIndex('SELECT').setHidden(false);
					win.down('#panel_BtnAll').setHidden(false);
					win.down('#grid_SelectCustomer').setHidden(false);
				}
				win.show();
				win.getController().onView();

				// me.onBtn_AddProduct(btn);
				break;
			}
			case 'btn_ArrowLeft_Year': {
				me.onArrowLeft(btn);
				break;
			}
			case 'btn_ArrowRight_Year': {
				me.onArrowRight(btn);
				break;
			}
			case 'btn_ArrowLeft_Year2': {
				me.onArrowLeft(btn);
				break;
			}
			case 'btn_ArrowRight_Year2': {
				me.onArrowRight(btn);
				break;
			}
			case 'btn_preMonth_Product': {
				me.onBtn_PreMonth_Product(btn);
				break;
			}
			case 'btn_preMonth_Product2': {
				me.onBtn_PreMonth_Product2(btn);
				break;
			}
		}
	},

	onBtn_PreMonth_Product: function (btn) {
		var me = this;

		const grid = btn.up('grid');
		const gridStore = grid.getStore();

		const store = me.getViewModel().getStore('functionStore_Product');
		store.load({
			params: {
				FACTORY_CODE: gFactoryCode,
				PLANT_CODE: me.getView().down('#cbo_Plant').getValue(),
				PLAN_YM: Ext.util.Format.date(Ext.Date.add(me.getView().down('#df_PlanYm').getValue(), Ext.Date.MONTH, -1), 'Ym'),
				GBN_CODE: '1',
				EMP_CODE: me.getView().down('#tf_SalesManCode').getValue(),
				DEPT_CODE: me.getView().down('#tf_SalesManDeptCode').getValue()
			},
			callback: function (records, op, success) {
				if (success) {
					if (records.length == 0) {
						Ext.Msg.alert('알림', '등록된 전월판매계획이 없습니다.');
						return;
					}

					const arrayRecords = [];
					store.each(function (record, index) {
						record.set('COL_SEQ', null)
						record.set('OPMAN_NAME', '');
						record.set('OPTIME', '');
						arrayRecords.push(record);
					});
					gridStore.add(arrayRecords);
				}
			}
		});
	},

	onBtn_PreMonth_Product2: function (btn) {
		var me = this;

		const grid = btn.up('grid');
		const gridStore = grid.getStore();

		const store = me.getViewModel().getStore('functionStore_Product');
		store.load({
			params: {
				FACTORY_CODE: gFactoryCode,
				PLANT_CODE: me.getView().down('#cbo_Plant').getValue(),
				PLAN_YM: Ext.util.Format.date(Ext.Date.add(me.getView().down('#df_PlanYm').getValue(), Ext.Date.MONTH, -1), 'Ym'),
				GBN_CODE: '2',
				EMP_CODE: me.getView().down('#tf_SalesManCode').getValue(),
				DEPT_CODE: me.getView().down('#tf_SalesManDeptCode').getValue()
			},
			callback: function (records, op, success) {
				if (success) {
					if (records.length == 0) {
						Ext.Msg.alert('알림', '등록된 전월판매계획이 없습니다.');
						return;
					}

					const arrayRecords = [];
					store.each(function (record, index) {
						record.set('COL_SEQ', null)
						record.set('OPMAN_NAME', '');
						record.set('OPTIME', '');
						arrayRecords.push(record);
					});
					gridStore.add(arrayRecords);
				}
			}
		});
	},

	onSet_CUSTOMER_Multi : function(grid, pStore) {
    	var me = this;
    	
    	var store = grid.getStore();
		
		var records = [];
		pStore.each(function (record, index) {    			
			record.set('ITEM_KIND_CODE1', '');
			record.set('ITEM_KIND_NAME1', '');
			record.set('ITEM_KIND_CODE2', '');
			record.set('ITEM_KIND_NAME2', '');
			record.set('MATERIAL_CODE', '');
			record.set('MATERIAL_NAME', '');
			record.set('MATERIAL_SPEC', '');
			record.set('ORDER_GUBUN_CODE1', '001');
			record.set('ORDER_GUBUN_CODE2', '002');
			record.set('ORDER_GUBUN_CODE3', '002');
			record.set('CNFRM_DEGREE_CODE', '001');
			record.set('ORDER_GBN', '1');
			record.set('SALE_QTY', 0);
			record.set('UPRICE', 0);
			record.set('AMT', 0);
			record.set('AMT2', 0);
			record.set('CURRENCY_CODE', '000001');
			record.set('CURRENCY_RATE', 0);
			record.set('TOTAL_AMT', 0);
			record.set('ORGIN_AMT', 0);
			record.set('MAT_COST', 0);
			record.set('BIGO', '');
			
			records.push(record.copy(null));
		});
		
		store.add(records);
    },

	onBtn_AddProduct: function (btn) {
		var me = this;

		var grid = btn.up('grid');
		var store = grid.getStore();

		var record = {
			CUSTOMER_CODE: '',
			CUSTOMER_NAME: '',
			ITEM_KIND_CODE1: '',
			ITEM_KIND_NAME1: '',
			ITEM_KIND_CODE2: '',
			ITEM_KINDE_NAME2: '',			
			ORDER_GUBUN_CODE1: '001',
			ORDER_GUBUN_CODE2: '002',
			ORDER_GUBUN_CODE3: '002',
			ORDER_GBN: '1',
			CNFRM_DEGREE_CODE: '001',
			CURRENCY_CODE: '000001',
			CURRENCY_RATE: 0,
			SALE_QTY: 0,
			UPRICE: 0,
			AMT: 0,
			AMT2: 0,
			TOTAL_AMT: 0,
			ORGIN_AMT: 0,
			MAT_COST: 0,
			BIGO: '',
		}

		store.add(record);
		onCellEditFocus2(store.getCount()-1, 'CUSTOMER_CODE', grid);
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
				var WORKDT_DATE = me.getView().down('#df_PlanYm').getValue();
				
				if (inr == 'l') {
					WORKDT_DATE.setMonth(WORKDT_DATE.getMonth()-1);
				} else if (inr == 'r') {
					WORKDT_DATE.setMonth(WORKDT_DATE.getMonth()+1);
				}
				me.getView().down('#df_PlanYm').setValue(WORKDT_DATE);
				me.onView();
				break;
			}
			case 'btn_ArrowLeft_Year':
			case 'btn_ArrowRight_Year': {
				var WORKDT_DATE = me.getView().down('#df_PlanY').getValue();
				
				if (inr == 'l') {
					WORKDT_DATE.setFullYear(WORKDT_DATE.getFullYear()-1);
				} else if (inr == 'r') {
					WORKDT_DATE.setFullYear(WORKDT_DATE.getFullYear()+1);
				}
				me.getView().down('#df_PlanY').setValue(WORKDT_DATE);
				me.onView_PlanY();
				break;
			}		
			case 'btn_ArrowLeft_Year2':
			case 'btn_ArrowRight_Year2': {
				var WORKDT_DATE = me.getView().down('#df_PlanY2').getValue();
				
				if (inr == 'l') {
					WORKDT_DATE.setFullYear(WORKDT_DATE.getFullYear()-1);
				} else if (inr == 'r') {
					WORKDT_DATE.setFullYear(WORKDT_DATE.getFullYear()+1);
				}
				me.getView().down('#df_PlanY2').setValue(WORKDT_DATE);
				me.onView_PlanY2();
				break;
			}		
		}
	},

	onSet_Material: function(grid, pStore) {
		var me = this;

		var store = grid.getStore();

		var arrayRecords = [];
		pStore.each(function (record, index) {			
			var findRecord = store.findRecord('SEARCH_KEY', record.get('CUSTOMER_CODE') + '/' + record.get('MATERIAL_CODE'));

			if (!findRecord) {
				record.set('SEARCH_KEY', record.get('CUSTOMER_CODE') + '/' + record.get('MATERIAL_CODE'));	
				record.set('ORDER_GUBUN_CODE1', '001');
				record.set('ORDER_GUBUN_CODE2', '002');
				record.set('ORDER_GUBUN_CODE3', '002');
				record.set('CNFRM_DEGREE_CODE', '001');
				record.set('ORDER_GBN', '1');
				record.set('SALE_QTY', 0);
				record.set('UPRICE', 0);
				record.set('AMT', 0);
				record.set('BIGO', '');
				arrayRecords.push(record.copy(null));
			}
		});
		store.add(arrayRecords);

		grid.getView().refresh();
	},
	
	onRenderer_OrderGubun1: function(value) {
		var me = this;

		var store = this.getViewModel().getStore('cboStore_OrderGubun1');		
		if (value) {
			var record = store.findRecord('CODE_ID2', value);
			if (record) {
				return record.get('CODE_NAME_FULL');
			}
		}
	},
	
	onRenderer_OrderGubun2: function(value) {
		var me = this;

		var store = this.getViewModel().getStore('cboStore_OrderGubun2');		
		if (value) {
			var record = store.findRecord('CODE_ID2', value);
			if (record) {
				return record.get('CODE_NAME_FULL');
			}
		}
	},
	
	onRenderer_OrderGubun3: function(value) {
		var me = this;

		var store = this.getViewModel().getStore('cboStore_OrderGubun3');		
		if (value) {
			var record = store.findRecord('CODE_ID2', value);
			if (record) {
				return record.get('CODE_NAME_FULL');
			}
		}
	},
	
	onRenderer_CNFRM_DEGREE: function(value) {
		var me = this;

		var store = this.getViewModel().getStore('cboStore_CNFRM_DEGREE');		
		if (value) {
			var record = store.findRecord('CODE_ID2', value);
			if (record) {
				return record.get('CODE_NAME_FULL');
			}
		}
	},
	
	onRenderer_OrderGbn: function(value) {
		var me = this;

		var store = this.getViewModel().getStore('cboStore_OrderGbn');		
		if (value) {
			var record = store.findRecord('CODE_ID2', value);
			if (record) {
				return record.get('CODE_NAME_FULL');
			}
		}
	},

	onOpenWindow_Grid: function(field) {
		var me = this;
		
		var grid = field.up('grid');
		var sm = grid.getSelectionModel().getSelection()[0];
		
		switch (field.dataIndex) {
			case 'CUSTOMER_CODE': {
				var win;
				if (!win) {
					win = Ext.create('iPlusERP.view.common.window.FrmCO203_Window');
					win.getController().pCtrl = me;
					win.getController().pLocation = sm;
					win.getController().pParam1 = '';
					win.getController().pParam2 = '';
					win.getController().onView();				
				}
				win.show();
				break;
			}
			case 'MATERIAL_CODE': {
				var win;
				if (!win) {
					win = Ext.create('iPlusERP.view.common.window.FrmCO304_Window');
					win.getController().pCtrl = me;
					win.getController().pLocation = sm;
					win.getController().pSingleFlag = '1';
					win.getController().pParam1 = '';
					win.getController().pParam2 = '';
				}
				win.show();
				win.down('#grid_Material').columnManager.getHeaderByDataIndex('SELECT').setHidden(true);
				win.down('#panel_BtnAll').setHidden(true);
				win.down('#grid_SelectMaterial').setHidden(true);
				win.getController().onView2();
				break;
			}
			case 'ITEM_KIND_NAME1': {
				var win;
				if (!win) {
					win = Ext.create('iPlusERP.view.SA.WSA200.WSA201_WIN01');
					win.getController().pCtrl = me;
					win.getController().pLocation = sm;
					win.getController().pSingleFlag = '1';
					win.getController().pParam1 = '';
					win.getController().pParam2 = '';
				}
				win.show();
				break;
			}		
		}
	},

	onSet_ITEM_KIND: function (record, pRecord) {
		var me = this;

		record.set('ITEM_KIND_CODE1', pRecord.get('ITEM_KIND1'));
		record.set('ITEM_KIND_NAME1', pRecord.get('ITEM_KIND_NAME1'));
		record.set('ITEM_KIND_CODE2', pRecord.get('ITEM_KIND2'));
		record.set('ITEM_KIND_NAME2', pRecord.get('ITEM_KIND_NAME2'));
	},
	
	onRenderer_PlanY_Sum: function(value) {
		var me = this;

		return value == 0 ? '' : Ext.util.Format.number(value, '0,000.0');
	},

	onSet_Material_Single: function(sm, record) {
		var me = this;
		
		sm.set('MATERIAL_CODE', record.get('MATERIAL_CODE'));
		sm.set('MATERIAL_NAME', record.get('MATERIAL_NAME'));
		sm.set('MATERIAL_SPEC', record.get('MATERIAL_SPEC'));
		sm.set('PART_NO', record.get('PART_NO'));
		sm.set('MANUFACTORY', record.get('MANUFACTORY'));
	},
	
	onSet_CUSTOMER: function(sm, record) {
		var me = this;

		sm.set('CUSTOMER_CODE', record.get('CUSTOMER_CODE'));
		sm.set('CUSTOMER_NAME', record.get('CUSTOMER_NAME'));
	},

	onReg: function () {
		var me = this;
		
		var tabpanel = me.getView().down('tabpanel');		
		if (tabpanel.getActiveTab().getItemId() == 'tabpanel_01') {
			if(!me.onChk_StoreProduct2()) { 
				return;
			}

			if (me.getView().down('#tf_SalesManCode').getValue() != gUserId) {
				Ext.MessageBox.show({
					title:'알림',
					msg: '선택한 영업담당자와 로그인한 사용자가 다릅니다.<br>그래도 저장하시겠습니까?',
					buttons: Ext.Msg.YESNO,
					icon: Ext.MessageBox.WARNING, 
					buttonText:{ 
						yes: '예(Y)', 
						no: '아니요(N)' 
					},
					fn: function(btn){
						if (btn == 'yes') {
							me.onReg_Main2();
						}
					}
				});
			} else {
				me.onReg_Main2();
			} 
		} else if (tabpanel.getActiveTab().getItemId() == 'tabpanel_02') {
			if(!me.onChk_StoreProduct()) { 
				return;
			}

			if (me.getView().down('#tf_SalesManCode').getValue() != gUserId) {
				Ext.MessageBox.show({
					title:'알림',
					msg: '선택한 영업담당자와 로그인한 사용자가 다릅니다.<br>그래도 저장하시겠습니까?',
					buttons: Ext.Msg.YESNO,
					icon: Ext.MessageBox.WARNING, 
					buttonText:{ 
						yes: '예(Y)', 
						no: '아니요(N)' 
					},
					fn: function(btn){
						if (btn == 'yes') {
							me.onReg_Main();
						}
					}
				});
			} else {
				me.onReg_Main();
			} 
		} 
	},
	onClearTriggerClick: function(field) {
    	var me = this;  
    	var form = field.up('form').getForm();
    	
    	switch (field.itemId) {
			case 'tf_SalesManDept': {					
				me.getView().down('#tf_SalesManDeptCode').setValue('');
				me.getView().down('#tf_SalesManDept').setValue('');
				field.getTrigger('clear')[(field.getValue()) ? 'show' : 'hide']();				
				break;
			}		
		}
    },
	
	onReg_Main: function() {
		var me = this;
		var form = me.getView().down('#form_Main').getForm(),
		values = form.getFieldValues();		
//		form.submit({
//			url: Ext.manifest.api_url + '/com/SA/WSA200/jvWSA201_01_IUD',
//			params: {
//				FACTORY_CODE: gFactoryCode,
//				PLANT_CODE: me.getView().down('#cbo_Plant').getValue(),
//				GBN_CODE: '1', // 판매
//				OPMAN_CODE: gUserId,
//				IUD: 'IU'
//			},
//			waitMsg: '판매계획 저장중...',
//			success: function(fp, res) {
//				var obj = JSON.parse(res.response.responseText);
//	
//				me.rProductKey = obj.PRODUCT_KEY;
//	
//				me.onReg_OutDetail(me.rProductKey, form); // 디테일 저장
//			},
//			failure: function(response, request) {
//				Ext.Msg.alert('시스템', '판매계획을 등록하는 중에 문제가 발생했습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.');
//				return;
//			}
//		});
		me.onReg_OutDetail(me.rProductKey, form); // 디테일 저장
	},

	onReg_Main2: function() {
		var me = this;			
		var form = me.getView().down('#form_Main').getForm();
		values = form.getFieldValues();	

		
//		form.submit({
//		
//			url: Ext.manifest.api_url + '/com/SA/WSA200/jvWSA201_01_IUD',
//			params: {
//				FACTORY_CODE: gFactoryCode,
//				PLANT_CODE: me.getView().down('#cbo_Plant').getValue(),
//				GBN_CODE: '2', // 판매
//				OPMAN_CODE: gUserId,
//				IUD: 'IU'
//			},
//			waitMsg: '사업계획 저장중...',
//			success: function(fp, res) {
//				console.log(fp);
//				console.log(res);
//				var obj = JSON.parse(res.response.responseText);
//	
//				me.rProductKey2 = obj.PRODUCT_KEY;
//	
//				
//			},
//			failure: function(response, request) {
//				Ext.Msg.alert('시스템', '사업계획을 등록하는 중에 문제가 발생했습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.');
//				return;
//			}
//		});		
		me.onReg_OutDetail2(me.rProductKey2, form); // 디테일 저장
	},

	onReg_OutDetail: function (mainKey) {
		var me = this;

		var grid = me.getView().down('#grid_Product');
		var store = grid.getStore();

		for (var i=0; i<store.getCount(); i++) {
			var rec = store.getAt(i);

			if (rec.dirty) {
				rec.set('FACTORY_CODE', gFactoryCode);
				rec.set('PLANT_CODE', rec.get('PLANT_CODE'));
				rec.set('PLAN_YM', Ext.util.Format.date(me.getView().down('#df_PlanYm').getValue(), 'Ym'));
				rec.set('GBN_CODE', '1');
				rec.set('COL_SEQ', rec.get('COL_SEQ') ? rec.get('COL_SEQ') : 0);
				rec.set('OPMAN_CODE', gUserId);
				rec.set('IUD', 'IU');
				rec.set('EMP_CODE', me.getView().down('#tf_SalesManCode').getValue());
				rec.set('DEPT_CODE',rec.get('SALES_DEPT_CODE'));
			}
		}

		store.sync({
			success: function() {
				showToast('알림', '저장 하였습니다.');

				me.onView();
				me.onView_PlanY();
			},
			callback: function() {
			}
		});
	},

	onReg_OutDetail2: function (mainKey) {
		var me = this;

		var grid = me.getView().down('#grid_Product2');
		var store = grid.getStore();

		for (var i=0; i<store.getCount(); i++) {
			var rec = store.getAt(i);

			if (rec.dirty) {
				rec.set('FACTORY_CODE', gFactoryCode);
				rec.set('PLANT_CODE', rec.get('PLANT_CODE'));
				rec.set('PLAN_YM', Ext.util.Format.date(me.getView().down('#df_PlanYm').getValue(), 'Ym'));
				rec.set('GBN_CODE', '2');
				rec.set('COL_SEQ', rec.get('COL_SEQ') ? rec.get('COL_SEQ') : 0);
				rec.set('OPMAN_CODE', gUserId);
				rec.set('IUD', 'IU');
				rec.set('EMP_CODE', me.getView().down('#tf_SalesManCode').getValue());
				rec.set('DEPT_CODE',rec.get('SALES_DEPT_CODE'));
			}
		}

		store.sync({
			success: function() {
				showToast('알림', '저장 하였습니다.');

				me.onView();
				// me.onView_PlanY();
			},
			callback: function() {
			}
		});
	},

	onView: function () {
		var me = this;

		me.onView_Main1(); // 판매계획
		me.onView_Main2(); // 사업계획

		me.onView_PlanY(); // 판매계획
		me.onView_PlanY2(); // 사업계획
	},

	onView_Main1: function () {
		var me = this;
		
		var store = me.getViewModel().getStore('gridStore_Product');
		store.load({
			params: {
				FACTORY_CODE: gFactoryCode,
				PLANT_CODE: me.getView().down('#cbo_Plant').getValue(),
				PLAN_YM: Ext.util.Format.date(me.getView().down('#df_PlanYm').getValue(), 'Ym'),
				GBN_CODE: '1',
				EMP_CODE: me.getView().down('#tf_SalesManCode').getValue(),
				DEPT_CODE: me.getView().down('#tf_SalesManDeptCode').getValue()
			},
			callback: function (records, op, success) {
				if (success) {
					if (records.length == 0) {
						me.rProductKey = false;
						return;
					}

					me.rProductKey = records[0].get('PRODUCT_KEY');
				}
			}
		});
	},

	onView_Main2: function () {
		var me = this;
		
		var store = me.getViewModel().getStore('gridStore_Product2');
		store.load({
			params: {
				FACTORY_CODE: gFactoryCode,
				PLANT_CODE: me.getView().down('#cbo_Plant').getValue(),
				PLAN_YM: Ext.util.Format.date(me.getView().down('#df_PlanYm').getValue(), 'Ym'),
				GBN_CODE: '2',
				EMP_CODE: me.getView().down('#tf_SalesManCode').getValue(),
				DEPT_CODE: me.getView().down('#tf_SalesManDeptCode').getValue()
			},
			callback: function (records, op, success) {
				if (success) {
					if (records.length == 0) {
						me.rProductKey2 = false;
						return;
					}

					me.rProductKey2 = records[0].get('PRODUCT_KEY');
				}
			}
		});
	},
	
	onView_PlanY: function() {
		var me = this;
		
		var store = me.getViewModel().getStore('gridStore_PlanY');

		store.load({
			params: {
				FACTORY_CODE: gFactoryCode,
				PLANT_CODE: me.getView().down('#cbo_Plant').getValue(),
				PLAN_Y: Ext.util.Format.date(me.getView().down('#df_PlanY').getValue(), 'Y'),
				GBN_CODE: '1',
				EMP_CODE: me.getView().down('#tf_SalesManCode').getValue(),
				DEPT_CODE: me.getView().down('#tf_SalesManDeptCode').getValue()
			},
			callback: function (records, op, success) {
				if (success) {
					if (records.length == 0) {
						return;
					}
				}
			}
		});
	},

	onView_PlanY2: function() {
		var me = this;
		
		var store = me.getViewModel().getStore('gridStore_PlanY2');

		store.load({
			params: {
				FACTORY_CODE: gFactoryCode,
				PLANT_CODE: me.getView().down('#cbo_Plant').getValue(),
				PLAN_Y: Ext.util.Format.date(me.getView().down('#df_PlanY2').getValue(), 'Y'),
				GBN_CODE: '2',
				EMP_CODE: me.getView().down('#tf_SalesManCode').getValue(),
				DEPT_CODE: me.getView().down('#tf_SalesManDeptCode').getValue()
			},
			callback: function (records, op, success) {
				if (success) {
					if (records.length == 0) {
						return;
					}
				}
			}
		});
	},

	onChk_StoreProduct: function () {
		var me = this;

		var grid = me.getView().down('#grid_Product');
		var store = grid.getStore();

		var modifiedRecords = store.getModifiedRecords(); //수정여부 확인
		var removedRecords = store.getRemovedRecords(); //삭제여부 확인    
		if(modifiedRecords.length == 0 && removedRecords.length == 0){   
		   Ext.Msg.alert('알림', '변경된 내역이 없습니다.');      
		   return ;
		}
		
		for (var i=0; i<store.getCount(); i++) {
			var rec = store.getAt(i);
			
			if (!rec.get('CUSTOMER_CODE')) {
				onCellEditFocus2(i, 'CUSTOMER_CODE', grid); 
				return;
			}
			
			if (!rec.get('ITEM_KIND_NAME1')) {
				onCellEditFocus2(i, 'ITEM_KIND_NAME1', grid); 
				return;
			}

			if (!rec.get('CURRENCY_CODE')) {
				onCellEditFocus2(i, 'CURRENCY_CODE', grid); 
				return;
			}

			if (!rec.get('SALE_QTY')) {
				onCellEditFocus2(i, 'SALE_QTY', grid); 
				return;
			}
		}		
		return true;
	},

	onChk_StoreProduct2: function () {
		var me = this;

		var grid = me.getView().down('#grid_Product2');
		var store = grid.getStore();

		var modifiedRecords = store.getModifiedRecords(); //수정여부 확인
		var removedRecords = store.getRemovedRecords(); //삭제여부 확인    
		if(modifiedRecords.length == 0 && removedRecords.length == 0){   
		   Ext.Msg.alert('알림', '변경된 내역이 없습니다.');      
		   return ;
		}
		
		for (var i=0; i<store.getCount(); i++) {
			var rec = store.getAt(i);
			
			if (!rec.get('CUSTOMER_CODE')) {
				onCellEditFocus2(i, 'CUSTOMER_CODE', grid); 
				return;
			}
			
			if (!rec.get('ITEM_KIND_NAME1')) {
				onCellEditFocus2(i, 'ITEM_KIND_NAME1', grid); 
				return;
			}

			if (!rec.get('CURRENCY_CODE')) {
				onCellEditFocus2(i, 'CURRENCY_CODE', grid); 
				return;
			}

			if (!rec.get('SALE_QTY')) {
				onCellEditFocus2(i, 'SALE_QTY', grid); 
				return;
			}
		}		
		return true;
	},

	onDelete: function () {
		var me = this;

		if (me.getView().down('#tf_SalesManCode').getValue() != gUserId) {
			Ext.MessageBox.show({
				title:'알림',
				msg: '선택한 영업담당자와 로그인한 사용자가 다릅니다.<br>그래도 삭제를 진행하시겠습니까?',
				buttons: Ext.Msg.YESNO,
				icon: Ext.MessageBox.WARNING, 
				buttonText:{ 
					yes: '예(Y)', 
					no: '아니요(N)' 
				},
				fn: function(btn){
					if (btn == 'yes') {
						me.onDelete_Do();
					}
				}
			});
		} else {
			me.onDelete_Do();
		} 		
	},
	
	onDelete_Do: function() {
		var me = this;
		
		var tabpanel = me.getView().down('tabpanel')
		,	grid
		,	checkKey = me.rProductKey;		
		if (tabpanel.getActiveTab().getItemId() == 'tabpanel_01') {
			grid = me.getView().down('#grid_Product2');
			checkKey = me.rProductKey2;		
		} else if (tabpanel.getActiveTab().getItemId() == 'tabpanel_02') {
			grid = me.getView().down('#grid_Product');
		}

		var store = grid.getStore();
		
		var isThere = false;
		var sCnt = 0;
		for (var i=0; i<store.getCount(); i++) {
			var rec = store.getAt(i);

			if (rec.get('DELETE')) {
				sCnt += 1;
				isThere = true;
			}
		}

		if (!isThere) {
			Ext.Msg.alert('알림', '삭제 대상을 선택하세요.');
			return;
		}

		if (!checkKey) {
			var records = [];
			for (var i=0; i<store.getCount(); i++) {
				var rec = store.getAt(i);

				if (rec.get('DELETE')) {
					rec.set('OPMAN_CODE', gUserId);
					rec.set('IUD', 'D');

					records.push(rec);
				} 
			}

			store.remove(records);
			return;
		}

		Ext.MessageBox.show({
			title:'알림',
			msg: '선택한 ' + sCnt + '건의 판매계획을 삭제할까요?',
			buttons: Ext.Msg.YESNO,
			icon: Ext.MessageBox.WARNING, 
			buttonText:{ 
				yes: '예(Y)', 
				no: '아니요(N)' 
			},
			fn: function(btn){
				if (btn == 'yes') {
					
					var records = [];
					var records2 = [];
					for (var i=0; i<store.getCount(); i++) {
						var rec = store.getAt(i);

						if (rec.get('DELETE')) {
							rec.set('OPMAN_CODE', gUserId);
							rec.set('IUD', 'D');
							records.push(rec.data);
							records2.push(rec);
						}
					}

					Ext.Ajax.request({
						url: Ext.manifest.api_url + '/com/SA/WSA200/jvWSA201_02_IUD',
						method: 'POST',
						params: { 
							data: Ext.util.JSON.encode(records)
						},
						success : function(response) {
							showToast('알림', '삭제 하였습니다.');
							store.remove(records2);
						},
						failure : function(){
							Ext.Msg.alert('알림', '판매계획을 삭제하는데 실패 하였습니다.<br>계속 문제가 발생할 경우 관리자에게 문의하세요.');
							return;
						}
					});
				}
			}
		});
	},

	onBeforeEdit: function (editor, context, eOpts) {
		var me = this;

		const dataIndex = context.field;
		const record = context.record;

		if (dataIndex == 'CURRENCY_RATE') {
			if (record.get('CURRENCY_CODE') == '000001') { // 원화일경우 입력못함
				return false;
			}
		}
	},

	onEdit: function (editor, context) {
		var me = this;

		const dataIndex = context.field;
		const record = context.record;

		if (dataIndex == 'ORDER_GUBUN_CODE1') { // 수주구분(대)
			if (record.get('ORDER_GUBUN_CODE1') == '001') { // 국내
				record.set('CURRENCY_CODE', '000001');
			} else { // 해외
				if (record.get('CURRENCY_CODE') == '000001') {
					record.set('CURRENCY_CODE', '');
				}
			}
		}
	
		if (dataIndex == 'CURRENCY_CODE') {
			if (record.get('ORDER_GUBUN_CODE1') == '001') { // 국내일 경우 원화만 가능
				if (record.get('CURRENCY_CODE') != '000001') {
					Ext.Msg.alert('알림', '수주구분(대)가 국내일 경우 외화통화를 선택할 수 없습니다.');
					record.set('CURRENCY_CODE', '000001');
				}
			} else { // 해외일 경우 원화 불가능
				if (record.get('CURRENCY_CODE') == '000001') {
					Ext.Msg.alert('알림', '수주구분(대)가 해외일 경우 원화를 선택할 수 없습니다.');
					record.set('CURRENCY_CODE', record.getPrevious('CURRENCY_CODE'));
				}
			}
		}

		if (record.get('CURRENCY_CODE') == '000001') {
			record.set('CURRENCY_RATE', 0);
			record.set('AMT', 0);
			record.set('TOTAL_AMT', 0);
			record.set('ORGIN_AMT', 0);

			record.set('AMT2', record.get('SALE_QTY') * record.get('UPRICE'));
			record.set('TOTAL_AMT', record.get('SALE_QTY') * record.get('UPRICE'));
			record.set('ORGIN_AMT', record.get('TOTAL_AMT') - record.get('TOTAL_AMT') * (record.get('MAT_COST') / 100));
		} else {
			record.set('AMT2', 0);
			record.set('TOTAL_AMT', 0);
			record.set('ORGIN_AMT', 0);

			record.set('AMT', record.get('SALE_QTY') * record.get('UPRICE'));
			record.set('TOTAL_AMT', record.get('CURRENCY_RATE') * record.get('AMT'));
			record.set('ORGIN_AMT', record.get('TOTAL_AMT') - record.get('TOTAL_AMT') * (record.get('MAT_COST') / 100));
		}
	},

	onRenderer_CURRENCY: function (value, meta, record) {
		var me = this;

		var store = this.getViewModel().getStore('storeCombo_Currency');		
		if (value) {
			var record = store.findRecord('CURRENCY_CODE', value);
			if (record) {
				return record.get('CURRENCY_NAME');
			}
		}
	},

	onCopy_Product: function (grid, rowIndex, colIndex) {
		var me = this;

		grid.getSelectionModel().select(rowIndex);
		
		const store = grid.getStore();
		const record = store.getAt(rowIndex);

		if (record.get('CUSTOMER_CODE') == '') {
			Ext.Msg.alert('알림', '거래처를 먼저 선택하세요.');
			return;
		}

		const cRecord = record.copy(null);
		cRecord.set('COL_SEQ', null);
		
		store.insert(rowIndex+1, cRecord);
		onCellEditFocus2(rowIndex+1, 'CUSTOMER_CODE', grid.ownerGrid); 
	},
	onRenderer_02: function(value) {
		var me = this;
		
		var searchString = Ext.getCmp('tfF_IN_101_01').getValue();

        if (searchString.length > 0) {
            return me.strMarkRedPlus(searchString, value);
        }
        return value;
	},	
	
	onOpenWindow: function(field) {
		var me = this;
		switch(field.itemId) {
			case 'tf_SalesMan': {
				var win;
				if (!win) {
					win = Ext.create('iPlusERP.view.common.window.FrmHR107_Window');
					win.getController().onSetView(me, field, '');
					win.getController().onView();
				}
				win.show();
				break;
			}
			case 'tf_SalesManDept': {			
			}
			case 'grid_SalesManDept': {
				var win;
				if (!win) {
					win = Ext.create('iPlusERP.view.common.window.FrmHR108_Window2');
					win.getController().onSetView(me, field, '');
				}
				win.show();
				break;
			}
			case 'grid_SalesManDept2': {
				var win;
				if (!win) {
					win = Ext.create('iPlusERP.view.common.window.FrmHR108_Window2');
					win.getController().onSetView(me, field, '');
				}
				win.show();
				break;
			}	
		}
	},
	onSetAddrMan: function(field, cName, empCode, empName, deptCode, deptName, record) {
		var me = this;
		
		switch(field.itemId) {
			case 'tf_SalesMan': {
				me.getView().down('#tf_SalesMan').setValue(empName);
				me.getView().down('#tf_SalesManCode').setValue(empCode);
				me.getView().down('#tf_SalesManCode').tagfield = deptCode;
				me.getView().down('#tf_SalesManYear').setValue(empName);	
				me.getView().down('#tf_SalesManYear2').setValue(empName);	
				me.getView().down('#tf_SalesManDept').setValue('');
				me.getView().down('#tf_SalesManDeptCode').setValue('');
				me.getView().down('#cbo_Plant').setValue(record.get(''));
				me.getView().down('#cbo_PlantYear').setValue(record.get('PLANT_CODE'));
				
				me.onView();
				break;
			}
		}
	},
	onSetAddrDept: function(field, cName, deptCode, deptName, record) {
		var me = this;	
		
		switch(field.itemId) {
		case 'tf_SalesManDept': {
			me.getView().down('#tf_SalesManDept').setValue(deptName);
			me.getView().down('#tf_SalesManDeptCode').setValue(deptCode);			
			me.onView();
			break;
		}
		case 'grid_SalesManDept' :{
			var grid = field.up('grid');
			var sm = grid.getSelectionModel().getSelection()[0];			
			sm.set('SalesManDept', deptName);
			sm.set('SALES_DEPT_CODE', deptCode);
			break;
		}
		case 'grid_SalesManDept2' :{
			var grid = field.up('grid');
			var sm = grid.getSelectionModel().getSelection()[0];			
			sm.set('SalesManDept', deptName);
			sm.set('SALES_DEPT_CODE', deptCode);
			break;
		}
	}		
	},
	onExcel: function () {
		var me = this;

		var excelArray = [];
		excelArray.push(me.getView().down('#grid_PlanY2')); // 사업계획
		excelArray.push(me.getView().down('#grid_PlanY')); // 실행계획
		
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
	onRenderer_storePlant: function(value, meta, rec) {
		var me = this;

		var store = this.getViewModel().getStore('cboStore_Plant');		
		if (value) {
			var record = store.findRecord('CODE_ID2', value);
			if (record) {
				return record.get('CODE_NAME_FULL');
			}
		}
	},
});