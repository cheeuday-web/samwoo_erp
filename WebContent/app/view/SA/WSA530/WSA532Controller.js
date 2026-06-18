/***************************************************************************
 * 프로그램명 : 영업관리 > 수금관리 > 수금등록
 * 파  일  명 : WSA532Controller
 * 작  성  자 : 고혜미
 * 작  성  일 : 2026.03.27
 * 테  이  블 :
 * 참조 테이블:
 * 수정이력
 *    1.
 *       - 수정자   :
 *       - 수정내역 :
 * 설      명 : 수금등록 WSA532Controller
 ***************************************************************************/
Ext.define('iPlusERP.view.SA.WSA530.WSA532Controller', {
	extend: 'Ext.app.ViewController',
	alias: 'controller.WSA532',

	init: function () {
		this.control(
			{
				'WSA532 button': {
					click: 'onBtnClick'
				}
			}
		);

	},

	onKeyUp_Search: function (field, event, options) {
		if (event.getKey() == event.ENTER) {
			this.onView();
		}
	},

	onView: function () {
		var me = this;

		var grid = me.getView().down('#WSA532_VW_grid_01');
		var store = me.getViewModel().getStore('store_01');

		store.load({
			params: {
				CUSTOMER_NAME: (me.getView().down('#WSA532_VW_tf_Customer').getValue() ? me.getView().down('#WSA532_VW_tf_Customer').getValue() : ''),
				SEARCH_DATE: Ext.util.Format.date(me.getView().down('#WSA532_VW_yymm').getValue(), 'Ymd'),
				BIGO: (me.getView().down('#WSA532_VW_tf_BIGO').getValue() ? me.getView().down('#WSA532_VW_tf_BIGO').getValue() : ''),
				OPMAN_CODE: gUserId
			},
			callback: function (records, op, success) {
				if (success) {


				}
			}
		});

	},

	onReg: function () {
		var me = this;

		var grid = me.getView().down('#WSA532_VW_grid_01');
		var store = grid.getStore();

		var modifiedRecords = store.getModifiedRecords(); //수정여부 확인
		var removedRecords = store.getRemovedRecords(); //삭제여부 확인    
		if (modifiedRecords.length == 0 && removedRecords.length == 0) {
			Ext.Msg.alert('알림', '변경된 내역이 없습니다.');
			return;
		}

		for (var i = 0; i < store.getCount(); i++) {
			var record = store.getAt(i);

			if (!record.get('CUSTOMER_NAME')) {
				onCellEditFocus2(i, 'CUSTOMER_NAME', grid);
				return;
			}

			if (!record.get('REPAY_DATE')) {
				onCellEditFocus2(i, 'REPAY_DATE', grid);
				return;
			}

			if (record.dirty) {
				record.set('FACTORY_CODE', gFactoryCode);
				record.set('OPMAN_CODE', gUserId);
				record.set('IUD', 'IU');
			}
		}

		store.sync({
			success: function () {
				showToast('알림', '저장 하였습니다.');
				me.onView();
			},
			callback: function () {

			}
		});
	},

	onBtnClick: function (btn) {
		var me = this;

		switch (btn.itemId) {
			case 'BtnNew': {
				me.onBtnNew(btn);
				break;
			}
			case 'BtnDelete': {
				me.onBtnDelete(btn);
				break;
			}
			case 'WSA532_VW_Previous': {
				me.onArrowLeft(btn);
				break;
			}
			case 'WSA532_VW_Next': {
				me.onArrowRight(btn);
				break;
			}
		}
	},

	onBtnNew: function (btn) {
		var me = this;

		var grid = btn.up('grid');
		var store = grid.getStore();

		var record = {
			FACTORY_CODE: gFactoryCode,
			COLLECT_NO: '',
			CUSTOMER_CODE: '',
			CUSTOMER_NAME: '',
			REPAY_DATE: '',
			IWOL_AMOUNT: 0,
			CASH_AMOUNT: 0,
			BILL_AMOUNT: 0,
			AMOUNT: 0,
			BLLBCNO: '',
			COLLECT_MEMO: '',
			REGISTER: gBaseName,
			REGISTER_CODE: gUserId,
			TAXBILL_NO: '',
			ORDER_NO: '',
			BASE_NAME: '',
			OPMAN_CODE: '',
			IUD: 'IU',
		};

		store.add(record);
		onCellEditFocus2(store.getCount() - 1, 'CUSTOMER_NAME', grid);
	},

	onBtnDelete: function (btn) {
		var me = this;

		var grid = btn.up('grid');
		var store = grid.getStore();
		var sm = grid.getSelectionModel().getSelection()[0];

		if (!sm) {
			Ext.Msg.alert('알림', '삭제할 대상을 선택하세요.');
			return;
		}

		Ext.Msg.confirm('확인', '삭제하시겠습니까?', function (choice) {
			if (choice === 'yes') {
				sm.set('OPMAN_CODE', gUserId);
				sm.set('IUD', 'D');
				store.remove(sm);

				store.sync({
					success: function () {
						showToast('알림', '삭제 하였습니다.');
						me.onView();
					},
					failure: function () {
						Ext.Msg.alert('오류', '삭제 중 오류가 발생했습니다.');
						me.onView();
					}
				});
			}
		});
	},

	// 검색필드 생산일자 화살표 시작
	onArrowLeft: function (btn) {
		var me = this;

		me.onSet_WorkDT_DATE(btn, 'l');
	},

	onArrowRight: function (btn) {
		var me = this;

		me.onSet_WorkDT_DATE(btn, 'r');
	},

	onSet_WorkDT_DATE: function (btn, inr) {
		var me = this;

		switch (btn.itemId) {
			case 'WSA532_VW_Previous':
			case 'WSA532_VW_Next': {
				var date = new Date(me.getView().down('#WSA532_VW_yymm').getValue());

				date.setDate(date.getDate() + (inr == 'r' ? 1 : -1));

				var newDate = parseInt(
					date.getFullYear()
					+ String(date.getMonth() + 1).padStart(2, '0')
					+ String(date.getDate()).padStart(2, '0')
				);

				me.getView().down('#WSA532_VW_yymm').setValue(newDate);
				me.onView();
				break;
			}
		}
	},

	// 거래처명(column) win(1)
	onSearchCustomer: function (field) {
		var me = this;

		const win = Ext.create('iPlusERP.view.SA.WSA530.WSA532_Customer');
		win.getController().pCtrl = me;
		win.getController().pLocation = field;
		win.getController().rWinApplyFlag = true;
		win.getController().onSetSearchName(field.getValue());
		win.setTitle('거래처 선택');
		win.show();
	},

	// 거래처명(column) win(1) single
	onSetSingleCustomer: function (field, record) {
		var me = this;

		var grid = field.up('grid'); // 판매 단가 grid
		var store = grid.getStore();
		var sm = grid.getSelectionModel().getSelection()[0];

		const findRecord = store.findRecord(
			'CUSTOMER_CODE',
			record.get('CUSTOMER_CODE').trim(),
			0,
			false,
			false,
			true
		);

		if (!findRecord) {
			sm.set('CUSTOMER_CODE', record.get('CUSTOMER_CODE').trim());
			sm.set('CUSTOMER_NAME', record.get('CUSTOMER_NAME').trim());
		}
	},

	onKeyUpCustomer: function (field, event) {
		var me = this;

		if (event.getKey() == event.ENTER) {
			me.onSearchCustomer(field);
		}
	},

	onSetAddrMan: function (field, cName, empCode, empName) {
		var me = this;

		var grid = field.up('grid');
		var sm = grid.getSelectionModel().getSelection()[0];

		if (sm) {
			sm.set('REGISTER_CODE', empCode);
			sm.set('REGISTER', empName);
		}
	},

	onRenderer_Edit: function (editor, context, eOpts) {
		var me = this;

		var record = context.record;

		switch (context.field) {
			case 'CUSTOMER_NAME':
			case 'REPAY_DATE': {
				if (record.get('CUSTOMER_NAME') && record.get('REPAY_DATE')) {
					me.onIWOL(record);
				}
				break;
			}
			case 'CASH_AMOUNT':
			case 'BILL_AMOUNT': {
				if (record.get('CASH_AMOUNT') || record.get('BILL_AMOUNT')) {
					var CASH_AMOUNT = record.get('CASH_AMOUNT');
					var BILL_AMOUNT = record.get('BILL_AMOUNT');
					var IWOL_AMOUNT = record.get('IWOL_AMOUNT');

					record.set('AMOUNT', IWOL_AMOUNT - (CASH_AMOUNT + BILL_AMOUNT));

				}
				break;
			}
		}

	},

	onIWOL: function (record) {
		var me = this;
		var store = me.getViewModel().getStore('store_02');

		store.load({
			params: {
				CUSTOMER_CODE: record.get('CUSTOMER_CODE'),
				COLLECT_DATE: Ext.util.Format.date(record.get('REPAY_DATE'), 'Ymd'),
				OPMAN_CODE: gUserId
			},
			callback: function (records, op, success) {
				if (success) {

					if (records.length == 0) {

						return;
					}
					record.set('IWOL_AMOUNT', records[0].get('IWOL_AMOUNT'));
				}
			}
		});
	},

	onExcel: function (btn) {
		var me = this;

		var grid = me.getView().down('#WSA532_VW_grid_01');
		var store = grid.getStore();

		if (store.getCount() > 0) {
			grid.saveDocumentAs({
				type: 'xlsx',
				title: '수금등록 리스트',
				fileName: '수금등록 리스트.xlsx',
				includeSummary: true
			});
		}
	}

});