/***************************************************************************
 * 프로그램명 : 영업관리 > 수금관리 > 채권잔액(월별)
 * 파  일  명 : WSA534Controller
 * 작  성  자 : 고혜미
 * 작  성  일 : 2026.03.27
 * 테  이  블 :
 * 참조 테이블:
 * 수정이력
 *    1.
 *       - 수정자   :
 *       - 수정내역 :
 * 설      명 : 채권잔액(월별) WSA534Controller
 ***************************************************************************/
Ext.define('iPlusERP.view.SA.WSA530.WSA534Controller', {
	extend: 'Ext.app.ViewController',
	alias: 'controller.WSA534',

	init: function () {
		this.control(
			{
				'WSA534': {
					boxready: 'onBoxReady'
				},
				'WSA534 combo': {
					change: this.onChange,
				},
				'WSA534 button': {
					click: this.onClick_Btn
				}
			}
		);
	},

	onBoxReady: function () {
		var me = this;
		me.getView().down('#WSA534_VW_cboFactory').setValue(gFactoryCode);
		me.onShow();
	},

	onShow: function () {
		var me = this,
			grid = me.getView().down('#WSA534_VW_grid_01'),
			search_year = Ext.util.Format.date(me.getView().down('#WSA534_VW_yymm').getValue(), 'Y');

		me.getView().down('#WSA534_VW_cboFactory').setValue(gFactoryCode);
		grid.columnManager.getHeaderByDataIndex('AMOUNT1').ownerCt.setText(search_year + '년');

		me.onView();
	},

	onView: function () {
		var me = this,
			factory = me.getView().down('#WSA534_VW_cboFactory').getValue();

		if (!factory || factory == '') {
			Ext.Msg.alert('알림', '회사명을 선택하세요.');
			return;
		}

		me.onView_grid01();
	},

	onView_grid01: function () {
		var me = this,
			store = this.getViewModel().getStore('gridStore_01'),
			factory_code = me.getView().down('#WSA534_VW_cboFactory').getValue(),
			search_year = Ext.util.Format.date(me.getView().down('#WSA534_VW_yymm').getValue(), 'Y'),
			search_cust = me.getView().down('#WSA534_VW_tf_Customer').getValue();

		store.load({
			params: {
				FACTORY_CODE: factory_code,
				SEARCH_YEAR: search_year,
				CUSTOMER: search_cust
			}
		});
	},

	onClick_Btn: function (btn) {
		var me = this;

		switch (btn.itemId) {
			case 'WSA534_VW_Previous': {
				me.onSet_WorkDT_DATE(btn, 'l');
				break;
			}
			case 'WSA534_VW_Next': {
				me.onSet_WorkDT_DATE(btn, 'r');
				break;
			}
		}
	},

	onChange: function (field, value) {
		var me = this;

		switch (field.itemId) {
			case 'WSA534_VW_cboFactory':
				me.onView();
				break;
		}
	},

	onKeyUp_Search: function (field, event, options) {
		if (event.getKey() == event.ENTER) {
			this.onView();
		}
	},

	// 검색필드 조회년도
	onSet_WorkDT_DATE: function (btn, inr) {
		var me = this,
			search_year = Number(me.getView().down('#WSA534_VW_yymm').getValue()),
			grid = me.getView().down('#WSA534_VW_grid_01'),
			text_year = '';

		if (inr == 'l') {
			search_year = search_year - 1;
		} else if (inr == 'r') {
			search_year = search_year + 1;
		}

		me.getView().down('#WSA534_VW_yymm').setValue(search_year);

		grid.columnManager.getHeaderByDataIndex('AMOUNT1').ownerCt.setText(search_year + '년');

		me.onView();
	},

	// 숫자 Format renderer
	onRenderer_Number: function (value, meta, record, rowIndex, colIndex, store) {
		var me = this,
			first = !rowIndex || record.get('CUSTOMER_NAME') !== store.getAt(rowIndex - 1).get('CUSTOMER_NAME'),
			last = rowIndex >= store.getCount() - 1 || record.get('CUSTOMER_NAME') !== store.getAt(rowIndex + 1).get('CUSTOMER_NAME');

		if (last) {
			meta.css += ' row-full-lcgray';
		}

		if (record.get('CUSTOMER_NAME') == '총계') {
			meta.tdStyle = 'font-weight:bold;';

			if (record.get('GBN') == '결재') {
				meta.tdStyle = 'color:blue;font-weight:bold';
			} else if (record.get('GBN') == '미결재') {
				meta.tdStyle = 'color:red;font-weight:bold';
			}
		}

		if (parseInt(value) == 0) {
			value = '';
		} else {
			value = Ext.util.Format.number(value, '0,000.0');
		}

		return value;
	},

	// 엑셀 다운로드
	// onExcel: function () {
	// 	var me = this,
	// 		grid = me.getView().down('#WSA534_VW_grid_01'),
	// 		store = grid.getStore(),
	// 		factory_code = me.getView().down('#WSA534_VW_cboFactory').getValue(),
	// 		factory_name = me.getView().down('#WSA534_VW_cboFactory').rawValue,
	// 		excelArray = [], win;

	// 	if (!factory_code || factory_code == '') {
	// 		Ext.Msg.alert('알림', '사업장을 선택하세요.');
	// 		return;
	// 	}

	// 	if (store.getCount() < 1) {
	// 		Ext.Msg.alert('알림', '데이터가 없습니다.');
	// 		return;
	// 	}

	// 	grid.excelTitle = factory_name + ' 월 기준 채권잔액(월별) 현황';
	// 	excelArray.push(grid);

	// 	if (!win) {
	// 		win = Ext.create('iPlusERP.view.common.window.FrmSY112_Window');
	// 		win.getController().pCtrl = me;
	// 		win.getController().pLocation = '';
	// 		win.getController().pParam1 = excelArray;
	// 		win.getController().pParam2 = '';
	// 		win.getController().onSetExcel();
	// 	}
	// 	win.show();
	// }
});