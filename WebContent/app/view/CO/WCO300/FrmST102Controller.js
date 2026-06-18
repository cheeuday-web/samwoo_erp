/***************************************************************************
 * 프로그램명 : 기준정보 > 전자결재관리 > 기안업무구분등록
 * 파  일  명 : FrmST102Controller
 * 작  성  자 : 김유진
 * 작  성  일 : 2023.07.28
 * 테  이  블 : TSA317	
 * 참조 테이블: TSA317D, TIN114, TEA121
 * 
 * 설      명 : 기안업무구분등록 Controller
 ***************************************************************************/
Ext.define('iPlusERP.view.CO.WCO300.FrmST102Controller', {
	extend: 'Ext.app.ViewController',
	alias: 'controller.FrmST102',

	rSelectRecord: false,

	init: function () {
		this.control(
			{
				'FrmST102': {
					boxready: 'onBoxReady',
				},
				'FrmST102 #gridFrmST102_01': {
					drop: 'onDropGridFrmST102_01'
				},
			}
		);
	},

	onBoxReady: function () {
		var me = this;

		me.onSetCbo();
	},

	// cbo load (1)
	onSetCbo: function () {
		var me = this;
		var store = me.getViewModel().getStore('cboCATA_CODE'); // 분류 combo

		store.load({

			callback: function (records, operation, success) {
				if (success) {
					me.onSetCboEabusNo()
				}
			}
		});
	},
	// cbo load (2)
	onSetCboEabusNo: function () {
		var me = this;
		const store = me.getViewModel().getStore('cboEABUS_NO'); // 사용기안서 combo

		store.load({

			callback: function (records, operation, success) {
				if (success) {
					// 기안업무구분 grid 조회
					me.onView()
				}
			}
		});
	},

	// 신규
	onNew: function () {
		var me = this;

		var grid = me.getView().down('#gridFrmST102_01');
		var store = me.getViewModel().getStore('storeFrmST102_01')

		var newRec = {
			CODE_NAME: '',
			CATA_CODE: '',
			EABUS_NO: '',
			BASE_NAME: '',
			OPMAN_CODE: '',
			OPTIME: ''
		}

		store.add(newRec);
	},

	// 기안업무구분 grid 조회
	onView: function () {
		var me = this;

		var grid = me.getView().down('#gridFrmST102_01')
		var store = me.getViewModel().getStore('storeFrmST102_01');

		store.load({

			callback: function (records, operation, success) {
				if (success) {

					if (records.length == 0) {
						me.rSelectRecord = false;
						return;
					}
				}
			}
		});
	},

	// 저장
	onReg: function () {
		var me = this;

		// 그리드 유효성 검사
		if (!me.onCheckTSA317()) {
			return;
		}

		me.getView().getEl().mask(replaceLocale('데이터 처리중..'));

		// 저장
		me.onSyncFrmST102_01();
	},

	// 그리드 유효성 검사
	onCheckTSA317: function () {
		var me = this;

		let isThere = true;

		const grid = me.getView().down('#gridFrmST102_01');
		const store = me.getViewModel().getStore('storeFrmST102_01');

		for (var i = 0; i < store.getCount(); i++) {
			var record = store.getAt(i);

			if (!record.get('CODE_NAME')) { // 구분명 빈 값일 경우
				onCellEditFocusAlert(i, 'CODE_NAME', grid); // 공통(JS) =>  그리드 값 유효성 체크 알림
				return;
			}

			if (!record.get('CATA_CODE')) { // 분류 빈 값일 경우
				onCellEditFocusAlert(i, 'CATA_CODE', grid); // 공통(JS) =>  그리드 값 유효성 체크 알림
				return;
			}
			if (!record.get('EABUS_NO')) { // 사용기안서 빈 값일 경우
				onCellEditFocusAlert(i, 'EABUS_NO', grid); // 공통(JS) =>  그리드 값 유효성 체크 알림
				return;
			}
			if (record.dirty) {
				record.set('OPMAN_CODE', gUserId);
			}

			for (var j = i + 1; j < store.getCount(); j++) {
				var rec = store.getAt(j)

				if (record.get('CODE_NAME') == rec.get('CODE_NAME')) { // 구분명 중복 체크
					Ext.Msg.alert('알림', '구분명이 중복되었습니다')
					return;
				}
			}
		}

		return isThere;
	},

	// 저장
	onSyncFrmST102_01: function () {
		var me = this;

		const grid = me.getView().down('#gridFrmST102_01');
		const store = me.getViewModel().getStore('storeFrmST102_01');

		Ext.Ajax.request({
			method: 'POST',
			url: Ext.manifest.api_url + '/com/CO/WCO300/jvFrmST102_01_IUD',
			params: {
				items: Ext.encode(me.onItemsTSA317())
			},
			success: function (response, record) {

				me.getView().getEl().unmask();

				var obj = response.responseText ? Ext.JSON.decode(response.responseText) : response.responseJson;
				if (obj && obj.success == 'false') {
					Ext.MessageBox.show({
						title: TITLE_ERROR,
						msg: obj.message,
						icon: Ext.MessageBox.ERROR,
						buttons: Ext.Msg.OK
					});
					store.reload();
					return;
				}

				me.onView();
			},
			failure: function () {
				me.getView().getEl().unmask();
			},
		});
	},

	onItemsTSA317: function () {
		var me = this;

		let items = [];
		const store = me.getViewModel().getStore('storeFrmST102_01');

		for (var i = 0; i < store.getCount(); i++) {
			const record = store.getAt(i);

			if (record.dirty) { // 수정된 상태
				record.set('OPMAN_CODE', gUserId);
				record.set('IUD', 'IU');

				items.push(record.data);
			}
		}

		return items;
	},

	// 삭제
	onDelete: function () {
		var me = this;
		const store = me.getViewModel().getStore('storeFrmST102_01');

		let isThere = false;
		let delItems = [];
		let items = [];

		store.each(function (record) {
			if (record.get('DELETE')) {
				isThere = true;

				record.set('OPMAN_CODE', gUserId);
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

					store.sync({
						success: function (response, response2) {
							me.getView().getEl().unmask();
							showToast(TITLE_INFO, MESSAGE_DELETE);
							store.remove(delItems);
						},
						failure: function () {
							me.getView().getEl().unmask();
						}
					});
				}
			}
		});
	},

	// 분류설정 (윈도우 창) 열기
	onSettingCate: function () {
		var me = this;

		const win = Ext.create('iPlusERP.view.CO.WCO300.FrmST102_01_Window');
		win.show();

		win.on('close', function () {
			// 윈도우창 닫은 후 분류 combo reload
			me.storeCboCATA_CODE()
		});
	},

	// 분류 cbo reload
	storeCboCATA_CODE: function () {
		var me = this;

		const store = me.getViewModel().getStore('cboCATA_CODE');
		store.reload();
	},

	// 분류cbo (CODE_NAME으로 반환)
	onRenderer_CATA_CODE: function (value, meta, record) {
		var me = this;

		const store = me.getViewModel().getStore('cboCATA_CODE');
		if (value) {
			var findRecord = store.findRecord('CODE_ID2', value);
			if (findRecord) {
				return findRecord.get('CODE_NAME_FULL');
			}
		}
	},

	// 사용기안서cbo (CODE_NAME으로 반환)
	onRenderer_EABUS_NO: function (value, meta, record) {
		var me = this;

		const store = me.getViewModel().getStore('cboEABUS_NO');

		if (value) {
			var findRecord = store.findRecord('CODE_ID2', value);
			if (findRecord) {
				return findRecord.get('CODE_NAME_FULL');
			}
		}
	},

	// 드래그 그리드(gridFrmST102_01)
	onDropGridFrmST102_01: function () {
		var me = this;

		var store = me.getViewModel().getStore('storeFrmST102_01');

		store.each(function (record, idx) {
			record.set('VIEW_SEQ', idx + 1);
		})
	},
});