/***************************************************************************
 * 프로그램명 : 영업정보 - 업종 win controller
 * 파  일  명 : WSA321Controller_WIN02
 * 작  성  자 : 김유진
 * 작  성  일 : 2023.09.20
 * 테  이  블 :
 * 참조 테이블: 
 * 수정이력 
 *    1. 
 *       - 수정자   : 
 *       - 수정내역 : 

 * 설      명 : 영업정보 - 업종 win controller
 ***************************************************************************/
Ext.define('iPlusERP.controller.SA.WSA310.WSA321Controller_WIN02', {
	extend: 'Ext.app.ViewController',
	alias: 'controller.WSA312_WIN02',

	rSelectRecord: false,
	rClickRecord: false,
	pOverapFlag: false,   // 중복가능 true
	rCustomerCode: false,

	init: function () {
		this.control(
			{
				'WSA312_WIN02': {
					boxready: 'onBoxReady'
				},
				'WSA312_WIN02 button': {
					click: 'onBtnClick'
				},
				'WSA312_WIN02 #gridCustItemList': {
					cellclick: 'onCellClickCodeID'
				}
			}
		);
	},

	onBoxReady: function () {
		var me = this;

		me.onView();  // 조회
	},

	// grid 전체 업종 List
	onView: function () {
		var me = this;

		const grid = me.getView().down('#gridCustItemList'); // 전체 업종 List
		const store = me.getViewModel().getStore('storeCustItemList');

		store.load({
			callback: function (records, op, success) {
				if (success) {
					if (records.length == 0) {
						return;
					}
					me.onViewCustItem(); // 영업 업종
				}
			}
		});
	},

	// grid 영업 -업종
	onViewCustItem: function () {
		var me = this;

		const grid = me.getView().down('#gridCustItem');
		const store = me.getViewModel().getStore('storeCustItem');

		store.load({
			params: {   // 날짜 값 확인하기
				CUSTOMER_CODE: me.rCustomerCode,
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

	// 수주정보 세팅
	onSetOrder: function () {
		var me = this;

		me.getView().down('#tf_OREDER_NO').setValue(me.rSelectRecord ? me.rSelectRecord.get('ORDER_NO') : me.rClickRecord.get('ORDER_NO')); 	   			// 수주번호
		me.getView().down('#ORDER_HISTNO').setValue(me.rSelectRecord ? me.rSelectRecord.get('ORDER_HISTNO') : me.rClickRecord.get('ORDER_HISTNO'));
		me.getView().down('#ORDER_SEQNO').setValue(me.rClickRecord.get('ORDER_SEQNO') ? me.rClickRecord.get('ORDER_SEQNO') : '');
		me.getView().down('#tf_CUSTOMER_NAME').setValue(me.rSelectRecord ? me.rSelectRecord.get('M_CUSTOMER_NAME') : me.rClickRecord.get('CONSIGNEE_NAME'));// 거래처
		me.getView().down('#tf_CUSTOMER_CODE').setValue(me.rSelectRecord ? me.rSelectRecord.get('M_CUSTOMER_CODE') : me.rClickRecord.get('CONSIGNEE_CODE'));// 거래처 코드
		me.getView().down('#tf_MATERIAL_CODE').setValue(me.rClickRecord.get('ITEM_CODE'));		// 품목코드
		me.getView().down('#tf_MATERIAL_NAME').setValue(me.rClickRecord.get('MATERIAL_NAME')); 		// 품목명
		me.getView().down('#tf_MATERIAL_SPEC').setValue(me.rClickRecord.get('MATERIAL_SPEC'));		// 규격
	},

	onBtnClick: function (btn) {
		var me = this;

		switch (btn.itemId) {
			case 'btn_Right': {
				me.onBtn_Right(btn);
				break;
			}
			case 'btn_DoubleRight': {
				me.onBtn_DoubleRight(btn);
				break;
			}
			case 'btn_Left': {
				me.onBtn_Left(btn);
				break;
			}
			case 'btn_DoubleLeft': {
				me.onBtn_DoubleLeft(btn);
				break;
			}
			case 'btn_Apply': {
				me.onBtn_Apply(btn);
				break;
			}
			case 'BtnNew': {
				me.onBtn_New(btn); // 행추가
				break;
			}
			case 'BtnDelete': {
				me.onBtn_Delete(btn); // 전체 영업정보 List행삭제
				break;
			}
			case 'BtnDeleteCustItem': {
				me.onBtn_DeleteCustItem(btn); // 영업정보 GRID 행삭제
				break;
			}
		}
	},

	onCellClickCodeID: function (view, td, cellIndex, record, tr, rowIndex, e, eOpts) {
		var me = this;

		const dataIndex = view.headerCt.getGridColumns()[cellIndex].dataIndex;
		if (dataIndex == 'CODE_ID2') {

			const selectStore = this.getViewModel().getStore('storeCustItem');
			if (me.pOverapFlag) {
				selectStore.add(record.copy(null));
			} else {
				if (!selectStore.findRecord('CODE_ID2', record.get('CODE_ID2'), 0, false, false, true)) {
					const cpRecord = record.copy(null);
					cpRecord.set('NEW_FLAG', '1');
					selectStore.add(cpRecord);

					//selectStore.add(record);
				}
			}
		}
	},

	// 행추가 기능 (btn)
	onBtn_New: function (btn) {
		var me = this;

		var grid = me.getView().down('#gridCustItemList'); // grid 전체 업종 List
		var store = grid.getStore();

		var record = {
			CODE_ID2: '',
			CODE_NAME_FULL: '',
			IUD: 'IU'
		};
		store.add(record);
	},

	// 행삭제 기능 (btn)
	onBtn_Delete: function (btn) {
		var me = this;

		let isThere = false;
		let delItems = [];
		let items = [];

		const store = me.getViewModel().getStore('storeCustItemList'); // 전체업종 List

		store.each(function (record) {
			if (record.get('SELECT')) {
				isThere = true;
				record.set('IUD', 'D');

				delItems.push(record);
				items.push(record.data);
			}
		});

		if (!isThere) {
			Ext.Msg.alert(TITLE_INFO, MESSAGE_SELECT_COUNT_GRID); // 공통JS => 대상 선택 알림
			return;
		}

		Ext.MessageBox.show({
			title: replaceLocale(TITLE_INFO),
			msg: replaceLocale(MESSAGE_DELETE_GRID),
			buttons: Ext.Msg.YESNO,
			icon: Ext.MessageBox.INFO,
			fn: function (mag) {
				if (mag == 'yes') {
					me.onTCO101_DELETE();
				}
			}
		});
	},

	// 삭제 기능
	onTCO101_DELETE: function () {
		var me = this;

		me.getView().getEl().mask(replaceLocale('데이터 처리중..'));

		Ext.Ajax.request({
			method: 'POST',
			url: Ext.manifest.api_url + '/com/SA/WSA300/jvWSA312_WIN02_01_IUD',
			params: {
				TCO101VO: Ext.encode(me.onItemsTCO101_D()),
			},
			success: function (response) {

				me.getView().getEl().unmask();

				var obj = response.responseText ? Ext.JSON.decode(response.responseText) : response.responseJson;
				if (obj && obj.success == 'false') {
					Ext.MessageBox.show({
						title: TITLE_ERROR,
						msg: obj.message,
						icon: Ext.MessageBox.ERROR,
						buttons: Ext.Msg.OK
					});
					return;
				}
				showToast(TITLE_INFO, MESSAGE_DELETE);
				me.onView();
			},
			failure: function () {
				me.getView().getEl().unmask();
			},
		});
	},

	// 삭제 [param]
	onItemsTCO101_D: function () {
		var me = this;

		let items = [];

		var grid = me.getView().down('#gridCustItemList');
		var store = grid.getStore();

		for (var i = 0; i < store.getCount(); i++) {
			const record = store.getAt(i);
			if (record.dirty) {
				record.set('IUD', 'D');

				items.push(record.data);
			}
		}
		return items;
	},



	// 행삭제 기능 (btn)
	onBtn_DeleteCustItem: function (btn) {
		var me = this;

		let isThere = false;
		let delItems = [];
		let items = [];

		const store = me.getViewModel().getStore('storeCustItem'); // 전체업종 List

		store.each(function (record) {
			if (record.get('DELETE')) {
				isThere = true;
				record.set('IUD', 'D');

				delItems.push(record);
				items.push(record.data);
			}
		});

		if (!isThere) {
			Ext.Msg.alert(TITLE_INFO, MESSAGE_SELECT_COUNT_GRID); // 공통JS => 대상 선택 알림
			return;
		}

		Ext.MessageBox.show({
			title: replaceLocale(TITLE_INFO),
			msg: replaceLocale(MESSAGE_DELETE_GRID),
			buttons: Ext.Msg.YESNO,
			icon: Ext.MessageBox.INFO,
			fn: function (mag) {
				if (mag == 'yes') {
					me.onTCO601E_DELETE();
				}
			}
		});
	},

	// 삭제 기능
	onTCO601E_DELETE: function () {
		var me = this;

		me.getView().getEl().mask(replaceLocale('데이터 처리중..'));

		Ext.Ajax.request({
			method: 'POST',
			url: Ext.manifest.api_url + '/com/SA/WSA300/jvWSA312_WIN02_02_IUD',
			params: {
				TCO601EVO: Ext.encode(me.onItemsTCO601E_D()),
			},
			success: function (response) {

				me.getView().getEl().unmask();

				var obj = response.responseText ? Ext.JSON.decode(response.responseText) : response.responseJson;
				if (obj && obj.success == 'false') {
					Ext.MessageBox.show({
						title: TITLE_ERROR,
						msg: obj.message,
						icon: Ext.MessageBox.ERROR,
						buttons: Ext.Msg.OK
					});
					return;
				}
				showToast(TITLE_INFO, MESSAGE_DELETE);
				me.onView();
			},
			failure: function () {
				me.getView().getEl().unmask();
			},
		});
	},

	// 영업정보 GRID 삭제 [param]
	onItemsTCO601E_D: function () {
		var me = this;

		let items = [];

		var grid = me.getView().down('#gridCustItem');
		var store = grid.getStore();

		for (var i = 0; i < store.getCount(); i++) {
			const record = store.getAt(i);
			if (record.dirty) {
				record.set('IUD', 'D');
				record.set('CUSTOMER_CODE', me.rCustomerCode);
				record.set('OPMAN_CODE', gUserId);
				items.push(record.data);
			}
		}
		return items;
	},

	onBtn_Right: function (btn) {
		var me = this;

		let isThare = false;

		const mainStore = me.getViewModel().getStore('storeCustItemList'); // 전체 업종 List
		const selectStore = me.getViewModel().getStore('storeCustItem'); // 영업 업종

		mainStore.each(function (record) {
			if (record.get('SELECT')) {
				isThare = true;
			}
		});

		if (!isThare) {
			Ext.Msg.alert(replaceLocale(TITLE_INFO), replaceLocale('대상을 선택하세요.'));
			return;
		}

		var records = [];
		mainStore.each(function (record) {
			if (record.get('SELECT')) {
				record.set('SELECT', false);
				if (me.pOverapFlag || me.pOverapFlag == '1') {
					records.push(record.copy(null));
				} else {
					if (!selectStore.findRecord('CODE_ID2', record.get('CODE_ID2').trim(), 0, false, false, true)) {
						const cpRecord = record.copy(null);
						cpRecord.set('NEW_FLAG', '1');
						records.push(cpRecord);
					}
				}
			}
		});

		selectStore.add(records);
	},

	onBtn_DoubleRight: function (btn) {
		var me = this;

		const mainStore = me.getViewModel().getStore('storeCustItemList');
		const selectStore = me.getViewModel().getStore('storeCustItem');

		if (mainStore.getCount() == 0) {
			Ext.Msg.alert(replaceLocale(TITLE_INFO), replaceLocale('대상이 없습니다.'));
			return;
		}

		var records = [];
		mainStore.each(function (record) {
			if (me.pOverapFlag || me.pOverapFlag == '1') {
				records.push(record.copy(null));
			} else {
				if (!selectStore.findRecord('CODE_ID2', record.get('CODE_ID2').trim(), 0, false, false, true)) {
					records.push(record.copy(null));
				}
			}
		});

		selectStore.add(records);
	},

	onBtn_Left: function (btn) {
		var me = this;

		var isThare = false;

		const selectStore = me.getViewModel().getStore('storeCustItem');

		selectStore.each(function (record) {
			if (record.get('DELETE')) {
				isThare = true;
			}
		});

		if (!isThare) {
			Ext.Msg.alert(replaceLocale(TITLE_INFO), replaceLocale('대상을 선택하세요.'));
			return;
		}

		var records = [];
		selectStore.each(function (record) {
			if (record.get('DELETE')) {
				records.push(record);
			}
		});

		selectStore.remove(records);
	},

	onBtn_DoubleLeft: function (btn) {
		var me = this;

		const selectStore = me.getViewModel().getStore('storeCustItem');

		if (selectStore.getCount() == 0) {
			Ext.Msg.alert(replaceLocale(TITLE_INFO), replaceLocale('대상이 없습니다.'));
			return;
		}

		var records = [];
		selectStore.each(function (record) {
			records.push(record);
		});

		selectStore.remove(records);
	},

	// 저장 
	onBtn_Apply: function (btn) {
	var me = this;

	console.log("버튼 클릭됨");

	if (!me.onCheckTCO101()) {
		console.warn("유효성 검사 실패");
		return;
	}

	const tco101 = me.onItemsTCO101();
	const tco601e = me.onItemsTCO601E();

	console.log("TCO101VO:", tco101);
	console.log("TCO601EVO:", tco601e);

	me.getView().getEl().mask(replaceLocale('데이터 처리중..'));

	Ext.Ajax.request({
		method: 'POST',
		url: Ext.manifest.api_url + '/com/SA/WSA300/jvWSA312_WIN02_01_IUD',
		params: {
			TCO101VO: Ext.encode(tco101),
			TCO601EVO: Ext.encode(tco601e),
		},
		success: function (response) {
			me.getView().getEl().unmask();
			console.log("서버 응답:", response.responseText);

			try {
				var obj = Ext.JSON.decode(response.responseText);
				console.log("파싱된 응답:", obj);

				if (obj && obj.success === false) {
					Ext.MessageBox.show({
						title: TITLE_ERROR,
						msg: obj.message,
						icon: Ext.MessageBox.ERROR,
						buttons: Ext.Msg.OK
					});
					return;
				}

				showToast(TITLE_INFO, MESSAGE_REG);
				me.onView();

			} catch (e) {
				console.error("응답 파싱 에러:", e);
			}
		},
		failure: function () {
			me.getView().getEl().unmask();
			console.error("서버 통신 실패");
		},
	});
},

	// 전체 업종 List [params]
	onItemsTCO101: function () {
		var me = this;

		let items = [];

		const store = me.getViewModel().getStore('storeCustItemList');
		console.log(store);

		for (var i = 0; i < store.getCount(); i++) {
			const record = store.getAt(i);

			if (record.dirty) {
				record.set('IUD', 'IU');
				items.push(record.data);
			}
		}

		return items;
	},

	// 선택한 영업업종 
	onItemsTCO601E: function () {
		var me = this;

		let items = [];
		var defaulFlag = '';
		var grid = me.getView().down('#gridCustItem');
		const store = me.getViewModel().getStore('storeCustItem');

		for (var i = 0; i < store.getCount(); i++) {
			const record = store.getAt(i);

			if (record.get('DEFAULT_FLAG')) {
				defaulFlag = '1';
			}
			else {
				defaulFlag = '0';
			}

			// if (record.dirty) { //수정된 레코드건만 저장이 되어야되는데 전체건은 수정된 레코드가 아니라 저장
				record.set('OPMAN_CODE', gUserId);
				record.set('IUD', 'I');
				record.set('CUSTOMER_CODE', me.rCustomerCode)
				record.set('DEFAULT_FLAG', defaulFlag)
				items.push(record.data);
			// }
		}

		return items;
	},

	// tab => 수주품목 grid 조회
	onCheckTCO101: function () {
		var me = this;
		let isThere = true;

		const grid = me.getView().down('#gridCustItemList');
		const store = me.getViewModel().getStore('storeCustItemList');

		for (var i = 0; i < store.getCount(); i++) {
			var record = store.getAt(i);

			if (!record.get('CODE_NAME_FULL')) {	// 항목명
				onCellEditFocusAlert(i, 'CODE_NAME_FULL', grid);
				return;
			}
		}

		return isThere;
	},


});

