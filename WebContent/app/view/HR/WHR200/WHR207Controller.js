/***************************************************************************
 * 프로그램명 : 인사급여>인사현황>인사증명서발부현황
 * 파  일  명 : WHR207_Controller.js
 * 작  성  자 : 조예찬
 * 작  성  일 : 2024.04.12
 ***************************************************************************/

/*=========================================================================
 * 주요 이벤트 
 *-------------------------------------------------------------------------
 *	1) onView()
 *		- 조회버튼 클릭
 *
 *=========================================================================*/

Ext.define('iPlusERP.view.HR.WHR200.WHR207Controller', {
	extend: 'Ext.app.ViewController',
	alias: 'controller.WHR207',

	init: function () {
		this.control(
			{
				'WHR207_VW': {
					afterrender: this.onAfterrender
				},
				'WHR207_VW combo': {
					change: this.onChange
				},
				'WHR207_VW textfield': {
					keypress: this.onKeyPress
				},
				'WHR207_VW button': {
					click: this.onBtn_Click
				}
			}
		);
	},

	onBtn_Click: function (btn) {
		var me = this;

		switch (btn.itemId) {
			case 'btn_Apply': {
				me.onBtn_Menu_Click(btn); // 수주일 적용
				break;
			}
			case 'btn_Apply2': {
				me.onBtn_Menu_Click(btn); // 납기일 적용
				break;
			}
			case 'btn_Search': {
				me.onView_SearchField(btn); // 검색어로 조회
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
			case 'btn_Move_WSA312': {
				me.onBtn_Move_WSA312(btn); // Order 등록으로 이동
				break;
			}
		}
	},
	onAfterrender: function () {
		var me = this;
		me.getView().down('#test1').getMenu().down('#cbo_Plant').setValue(gFactoryCode);
	},

	onView_OptionField: function (btn) {
		var me = this;

		var opt1 = me.getView().down('#cbo_Plant').getValue()
			, opt2 = me.getView().down('#cbo_Gubun').getValue();

		if (opt1 || opt2) {
			btn.up('button').setText('선택사항 설정됨');
		} else {
			btn.up('button').setText('선택사항');
		}
		var menu = btn.up('toolbar').ownerCt;
		menu.hide();

		me.onView();
	},




	onBtn_Menu_Click: function (menu) {
		var me = this;

		var btn = menu.up('button');

		if (btn.itemId == 'btn_SearchDate01') {
			me.onSet_BtnText(btn, '발급일자', menu);
		}
	},

	onSet_BtnText: function (btn, defaultText, menu) {
		var me = this;


		var settingDate = new Date(),
			toDate = new Date(),
			fromDate = new Date(),
			gubun = menu.gubun;


		if (gubun == '00') {
			settingText = defaultText;
			toDate.setMonth(toDate.getMonth() - 1);

			if (btn.itemId == 'btn_SearchDate02' || btn.itemId == 'btn_SearchDate03') {
				toDate = null;
				fromDate = null;
			}
			me.getView()
				.down('#' + btn.dfLink + '_ToDate')
				.setValue(toDate);
			me.getView()
				.down('#' + btn.dfLink + '_FromDate')
				.setValue(fromDate);
		} else {
			if (gubun == '01') {
				toDate.setDate(toDate.getDate() - 1);
			} else if (gubun == '02') {
				toDate.setDate(toDate.getDate() - 7);
			} else if (gubun == '03') {
				toDate.setMonth(toDate.getMonth() - 1);
			} else if (gubun == '04') {
				toDate.setFullYear(toDate.getFullYear() - 1);
			} else if (gubun == '05') {
				toDate = me
					.getView()
					.down('#' + btn.dfLink + '_ToDate')
					.getValue();
				fromDate = me
					.getView()
					.down('#' + btn.dfLink + '_FromDate')
					.getValue();
				menu.ownerCt.hide();
			}

			me.getView()
				.down('#' + btn.dfLink + '_ToDate')
				.setValue(toDate);
			me.getView()
				.down('#' + btn.dfLink + '_FromDate')
				.setValue(fromDate);

			toDate = me
				.getView()
				.down('#' + btn.dfLink + '_ToDate')
				.getValue();
			fromDate = me
				.getView()
				.down('#' + btn.dfLink + '_FromDate')
				.getValue();

			settingText = defaultText + ' ' + Ext.util.Format.date(toDate, 'Y/m/d') + '~' + Ext.util.Format.date(fromDate, 'Y/m/d');
		}

		btn.setText(settingText);

		me.onView();
	},

	// 조회버튼 클릭
	onView: function () {
		var me = this;

		var grid = me.getView().down('#grid_01');
		grid.store.sorters.clear();
		var store = this.getViewModel().getStore('gridStore_01');
		store.load({
			params: {
				FACTORY_CODE: gFactoryCode,
				DATE_FROM: Ext.util.Format.date(me.getView().down('#df_Search01_ToDate').getValue(), 'Ymd'),
				CER_GBN: me.getView().down('#cbo_Gubun').getValue() ? me.getView().down('#cbo_Gubun').getValue() : '',
				SEARCH: me.getView().down('#tf_Search').getValue() ? me.getView().down('#tf_Search').getValue() : '',
				OPMAN_CODE: gUserId
			},
			callback: function (records, op, success) {
				if (success) {
				}
			}
		});
	},

	onChange: function (field, value) {
		var me = this;

		switch (field.itemId) {
			case 'cbo_CER_GBN': {
				field.getTrigger('clear')[(field.getValue()) ? 'show' : 'hide']();
				break;
			}
		}
	},

	onKeyPress: function (textfield, event, options) {
		var me = this;

		switch (textfield.itemId) {
			case 'tf_Search': {
				if (event.getKey() == event.ENTER) {
					me.onView();
				}
				break;
			}
		}
	},

	onClearTrigger: function (field) {
		var me = this;

		field.setValue('');
	},

	onExcel: function () {
		var me = this;

		var excelArray = [];

		var grid = me.getView().down('#grid_01');
		var cboPlantName = me.getView().down('#cboPlant').rawValue;

		if (!cboPlantName) {
			cboPlantName = '';
		}

		grid.excelTitle = cboPlantName + ' 인사증명서 발부현황';

		var store = grid.getStore();
		if (store.getCount() < 1) {
			Ext.Msg.alert('알림', '데이터가 없습니다.');
			return;
		}

		excelArray.push(grid);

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