/***************************************************************************
 * 프로그램명 : 생산/개발관리 > RFID 관리 > 파렛트 입출현황
 * 파  일  명 : WPR602Controller
 * 작  성  자 : 김유진
 * 작  성  일 : 2023.06.26
 * 테  이  블 : TMA810	
 * 참조 테이블: TMA823, TCO601 
 * 
 * 설      명 : 파렛트 입출현황 controller
 ***************************************************************************/
Ext.define('iPlusERP.controller.PR.WPR600.WPR602Controller', {
	extend: 'Ext.app.ViewController',
	alias: 'controller.WPR602',

	rSelectRecord: false,

	init: function () {
		this.control(
			{
				'WPR602': {
					boxready: 'onBoxReady'
				},
				'WPR602 #gridWPR602_01': {
					select: 'onSelect'
				}
			}
		);

	},

	onBoxReady: function () {
		var me = this;
	},

	onSelect: function (grid, record, index, eOpts) {
		var me = this;

		me.rSelectRecord = record;
	},

	// 파렛트 입출현황 조회 
	onView: function () {
		var me = this;

		var grid = me.getView().down('#gridWPR602_01')
		var store = me.getViewModel().getStore('storeWPR602_01');

		var select = me.getView().down('#cf_select').getValue();
		if (select) {
			select = '1'
		} else {
			select = '0'
		}

		store.load({
			params: {
				PLANT_CODE: me.getView().down('#tf_PLANT_CODE').getValue(),                                    // 파렛트 번호
				FROMDATE: Ext.util.Format.date(me.getView().down('#df_Search01_FromDate').getValue(), 'Ymd'),  // 등록일
				TODATE: Ext.util.Format.date(me.getView().down('#df_Search01_ToDate').getValue(), 'Ymd'),      // 등록일
				IO_CUSTOMER: me.getView().down('#tf_CUSTOMER_NAME').getCodeValue(),                            // 입출처 (code로 저장)
				SELECT: select
			},

			callback: function (records, operation, success) {
				if (success) {
					if (records.length == 0) {
						me.rSelectRecord = false;
					}

				}
			}
		});
	},

	// 등록일 관련
	onKeyUp_Search: function (field, event) {
		if (event.getKey() == event.ENTER) {
			this.onView();
		}
	},

	// 상세조건 => 입출처 keyup
	onKeyUpCustomer: function (field, event) {
		var me = this;

		if (event.getKey() == event.ENTER) {
			me.onSearchCustomer(field);
		}
	},

	// 상세조건 => 입출처 win(1)
	onSearchCustomer: function (field) {
		var me = this;

		const win = Ext.create('iPlusERP.view.common.window.AddCustomer');
		win.getController().pCtrl = me;
		win.getController().pLocation = field;
		win.getController().onSetSearchName(field.getValue());
		win.show();
	},
	// 상세조건 => 입출처 win(2)
	onSetSingleCustomer: function (field, pRecord) {
		var me = this;

		field.setValue(pRecord.get('CUSTOMER_NAME')); // 
		field.setCodeValue(pRecord.get('CUSTOMER_CODE'));
	},

	// 사업장 (CODE_NAME으로 반환)
	onRenderer_PLANT_CODE: function (value, meta, record) {
		var me = this;

		const store = this.getViewModel().getStore('cboStore_plantCode');
		if (value) {
			var findRecord = store.findRecord('CODE_ID2', value);
			if (findRecord) {
				return findRecord.get('CODE_NAME_FULL');
			}
		}
	},

	// 입출유형
	onRendererIoFlag: function (value, meta, record) {
		var me = this;

		if (value == '1') {
			return '입고';
		} else if (value == '2') {
			return '출고';
		} else {        // 입출유형을 선택하지 않을 경우
			return '';
		}
	},

	// 등록구분 
	onRendererIoType: function (value, meta, record) {
		var me = this;

		if (value == '1') {
			return '자동';
		} else {
			return '수동';
		}
	},

	// 파렛트 사진창 열기
	onOpenImage: function (grid, rowIndex) {
		var me = this;

		const store = grid.getStore();
		const record = store.getAt(rowIndex).get('PALLET_PICTURE');

		var win = Ext.create('Ext.window.Window', {
			title: '사진뷰어',
			width: '50%',
			height: '80%',
			closeToolText: '닫기',
			layout: 'fit',
			modal: true,
			resizable: false,
			scrollable: true,
			monitorResize: true,
			items: [
				{
					xtype: 'image',
					itemId: 'card01-0',
					src: Ext.manifest.ftpImageUrl + record,
					flex: 1,
					height: '100%'
				}
			]
		});
		win.show();
	}
});