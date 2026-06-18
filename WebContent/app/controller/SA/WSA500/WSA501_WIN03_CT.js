/***************************************************************************
 * 프로그램명 : 영업관리 > 매출관리 > 세금계산서발행
 * 파  일  명 : WSA501_WIN03_CT.js
 * 작  성  자 : 김남기
 * 작  성  일 : 2020.07.02
 * 수정이력 
 *    1. 2020.07.02
 *       - 수정자   : 김남기
 *       - 수정내역 : 

 * 설      명 : 세금계산서발행에서 전자세금계산서 발행 담당자 선택 Controller
 ***************************************************************************/
Ext.define('iPlusERP.controller.SA.WSA500.WSA501_WIN03_CT', {
	extend: 'Ext.app.ViewController',

	alias: 'controller.WSA501_WIN03_CT',

	pCtrl: false, // 호출한 부모 컨트롤
	pLocation: false, // 호출한 부모에서 뿌려줄 곳
	pSingleFlag: false, // 싱글선택유무
	pParam1: false, // 파라미터1
	pParam2: false, // 파라미터2
	pSales_CD: '',
	pFactoryCode: '',

	init: function () {
		this.control(
			{
				'WSA501_WIN03': {
					boxready: 'onBoxReady'
				},
				'WSA501_WIN03 button': {
					click: 'onBtnClick'
				},
				'WSA501_WIN03 grid': {

				}
			}
		);
	},

	onBoxReady: function () {
		var me = this;
		me.onView();
	},

	onView: function () {
		var me = this;

		var grid = me.getView().down('#grid_01');
		var store = me.getViewModel().getStore('store_01');
		

		store.load({
			params: {
				FACTORY_CODE: me.pFactoryCode,
				CUSTOMER_CODE: me.pSales_CD
			},
			callback: function (records, op, success) {
				if (success) {
					if (records.length == 0) {
						return;
					}
					
					me.getView().down('#tf_Email').setValue(records[0].get('TAX_EMAIL_ADDRESS'))
					me.getView().down('#tf_ChargeMan').setValue(gBaseName)
				}
			}
		});
	},

	onBtnClick: function (btn) {
		var me = this;

		switch (btn.itemId) {
			case 'btnApply': {
				me.onApply();
				break;
			}
			case 'btnClose': {
				me.onClose();
				break;
			}
		}
	},

	// 적용
	onApply: function () {
		var me = this;
		var grid = me.getView().down('#grid_01');
		var store = me.getViewModel().getStore('store_01');

		var modifiedRecords = store.getModifiedRecords(); //메인스프레드수정여부 확인

		if (modifiedRecords.length == 0) {
			showToast('알림', '변경된 내역이 없습니다.');
			return;
		}

		var useCheckFlag = false;
		store.each(function (record, index) {
			if (record.get('CUST_DEFAULT') == true) {
				useCheckFlag = true;
			}
		})
		if (!useCheckFlag) {
			Ext.Msg.alert('알림', '기본사용으로 체크된 담당자가 없습니다.<br>담당자를 선택하세요.');
			return;
		}

		for (var i = 0; i < store.getCount(); i++) {
			var record = store.getAt(i);
			if (record.dirty) {
				record.set('OPMAN_CODE', gUserId);
				record.set('IUD', 'IU');
			}
		}

		store.sync({
			success: function () {
				showToast('알림', '전자세금계산서 담당자가<br>적용 되었습니다.');
				store.reload();
				me.onClose();
			},
			callback: function () {

			}
		});
	},

	onClose: function () {
		var me = this;

		me.getView().close();
	},

	oncheckchange: function (checkcolumn, rowIndex, checked, record, e, eOpts) {
		var me = this;

		var view = checkcolumn.view;
		var store = view.getStore();

		store.each(function (record, index) {
			if (index != rowIndex) {
				record.set('CUST_DEFAULT', false);
			}
		})
	},
});