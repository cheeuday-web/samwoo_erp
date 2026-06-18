Ext.define('iPlusERP.controller.MA.WMA100.WMA105_WIN01_CT', {
	extend: 'Ext.app.ViewController',
	alias: 'controller.WMA105_WIN01_CT',

	rSelect: 0,
	rSRecord: false,
	isThere: true,


	init: function () {
		this.control(
			{
				'WMA105_WIN01': {
					//					show: this.onShow
				},
				'WMA105_WIN01 #grid_01 ': {
					select: this.onSelect,
				},
				'WMA105_WIN01 button': {
					click: 'onBtnClick'
				},
				'WMA105_WIN01  textfield': {
					keyup: this.onKeyUp
				}
			}
		);
		this.onInit()
	},

	onInit: function () {
		var me = this;
	},

	// 윈도우를 열 때 호출되는 함수
	showWindow: function (materialName, materialCode, materialSpec, leadTime, safeInvoice, nowQty, fromDate, toDate) {
		var me = this;
		var view = this.getView();

		// 품목명 텍스트 필드 세팅
		var txtMaterialName = view.down('#txtMaterialName');
		if (txtMaterialName) {
			txtMaterialName.setValue(materialName);
		}
		// 품목코드 텍스트 필드 세팅
		var txtMaterialCode = view.down('#txtMaterialCode');
		if (txtMaterialCode) {
			txtMaterialCode.setValue(materialCode);
		}
		// 규격 텍스트 필드 세팅
		var txtMaterialSpec = view.down('#txtMaterialSpec');
		if (txtMaterialSpec) {
			txtMaterialSpec.setValue(materialSpec);
		}
		// 구매소요일 텍스트 필드 세팅
		var txtLeadTime = view.down('#txtLeadTime');
		if (txtLeadTime) {
			txtLeadTime.setValue(leadTime);
		}
		// 안전재고량 텍스트 필드 세팅
		var txtSafeInvoice = view.down('#txtSafeInvoice');
		if (txtSafeInvoice) {
			txtSafeInvoice.setValue(safeInvoice);
		}
		// 현재고 텍스트 필드 세팅
		var txtNowQty = view.down('#txtNowQty');
		if (txtNowQty) {
			txtNowQty.setValue(nowQty);
		}
		console.log("fromDate: ", fromDate);
		console.log("toDate: ", toDate);

		if (fromDate) me.getView().down('#df_Search01_FromDate').setValue(fromDate);
		if (toDate) me.getView().down('#df_Search01_ToDate').setValue(toDate);
		// me.onView();
	},

	onKeyUp: function (textfield, event, options) {
		var me = this;

		if (event.getKey() == event.ENTER) {
			me.onView();
		}

	},

	onView: function () {
		var me = this;

		me.onView_Main();
	},

	onView_Main: function () {
		var me = this;

		var FROM_DATE = Ext.util.Format.date(me.getView().down('#df_Search01_FromDate').getValue(), 'Ymd');
		var TO_DATE = Ext.util.Format.date(me.getView().down('#df_Search01_ToDate').getValue(), 'Ymd');
		var MATERIAL_CODE = me.getView().down('#txtMaterialCode').getValue();

		var grid = me.getView().down('#grid_01');
		var store = me.getViewModel().getStore('gridStore_01');

		store.load({
			params: {
				FACTORY_CODE: gFactoryCode,
				FROM_DATE: FROM_DATE,
				TO_DATE: TO_DATE,
				MATERIAL_CODE: MATERIAL_CODE
			},
			callback: function (records, op, success) {
				if (success) {
					if (records.length == 0) {
						return;
					}
					grid.getSelectionModel().select(me.rSelect);
				}
			}
		});
	},

	onView_grid02: function () {
		var me = this;

		var grid = me.getView().down('#grid_02');
		var store = me.getViewModel().getStore('gridStore_02');

		var PLAN_DATE = Ext.util.Format.date(me.rSRecord.get('PLAN_DATE'), 'Ymd');
		var MATERIAL_CODE = me.getView().down('#txtMaterialCode').getValue();

		store.load({
			params: {
				FACTORY_CODE: gFactoryCode,
				PLAN_DATE: PLAN_DATE,
				MATERIAL_CODE: MATERIAL_CODE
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

	onView_grid03: function () {
		var me = this;

		var grid = me.getView().down('#grid_03');
		var store = me.getViewModel().getStore('gridStore_03');

		var PLAN_DATE = Ext.util.Format.date(me.rSRecord.get('PLAN_DATE'), 'Ymd');
		var MATERIAL_CODE = me.getView().down('#txtMaterialCode').getValue();

		store.load({
			params: {
				FACTORY_CODE: gFactoryCode,
				PLAN_DATE: PLAN_DATE,
				MATERIAL_CODE: MATERIAL_CODE
			},
			callback: function (records, op, success) {
				if (success) {
					if (records.length == 0) {
						console.log(records);
						return;
					}
				}
			}
		});
	},
	/*-------------------------------------------------------------------------
	 * 이벤트명 : onSelect()
	 * 내용설명 : 
	 *-------------------------------------------------------------------------*/
	onSelect: function (grid, record, index, eOpts) {
		var me = this;

		me.rSelect = index;
		me.rSRecord = record;

		me.onView_grid02();
		me.onView_grid03();
	},

	onBtnClick: function (btn) {
		var me = this;

		switch (btn.itemId) {
			case 'btn_Apply': {
				me.onBtn_Menu_Click(btn);
				break;
			}
			case 'btn_Search': {
				me.onView();
				break;
			}
			case 'btn_Close': {
				me.getView().close();
				break;
			}
		}
	},

	onReset_SearchField: function (btn) {
		var me = this;

		btn.up('button').setText('검색어');

		me.getView().down('#searchPurchaseReqName').setValue('');

	},
	onBtn_Menu_Click: function (menu) {
		var me = this;

		var btn = menu.up('button');

		if (btn.itemId == 'btn_SearchDate01' || btn.itemId == 'btn_SearchDate04') { // 접수일 검색
			me.onSet_BtnText(btn, '조회기준일', menu);
		}
	},
	onSet_BtnText: function (btn, defaultText, menu) {
		var me = this;

		var settingDate = getServerDateSync()
			, fromDate = getServerDateSync()
			, toDate = getServerDateSync()
			, gubun = menu.gubun;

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
});