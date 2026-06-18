/***************************************************************************
 * 프로그램명 : 인사급여>인사정보>인사명령코드 등록
 * 파  일  명 : WHR901_CT.js
 * 작  성  자 : 손다연
 * 작  성  일 : 2019.06.28
 * 수정이력 
 *    1. 2019.06.28
 *       - 수정자   : 손다연
 *       - 수정내역 : 
 *    2. 2024.04.16
 *       - 수정자   : 김유진
 *       - 수정내역 : 
 * 
 * 설      명 : 인사명령코드 등록
 ***************************************************************************/

/*=========================================================================
 * 주요 이벤트 
 *-------------------------------------------------------------------------
 *	1) onView()
 *		- 조회버튼 클릭
 *	2) onReg()
 *		- 입력 또는 수정된 작업실 데이터 저장
 *=========================================================================*/

Ext.define('iPlusERP.controller.HR.WHR900.WHR901Controller', {
	extend: 'Ext.app.ViewController',

	alias: 'controller.WHR901',
	/*-------------------------------------------------------------------------
	 * 이벤트명 : init()
	 * 내용설명 : 최초 화면 로드 처리(이벤트 선언 / 화면로드시 기본셋팅)
	 *-------------------------------------------------------------------------*/
	init: function () {
		this.control(
			{
				'WHR901_VW': {
					boxready: 'onBoxReady',
					//beforeclose: this.onBeforeClose
				},
				'WHR901_VW combo': {
					change: this.onChange
				},
				'WHR901_VW button': {
					click: this.onBtnClick
				},
				'WHR901_VW #grid_01': {
					beforeedit: 'onBeforeEdit'
				},
			}
		);
	},

	onBoxReady: function () {
		var me = this;
		me.getView().down('#cboPlant').setValue(gFactoryCode);
	},
	/*-------------------------------------------------------------------------
	 * 이벤트명 : onView()
	 * 내용설명 : 등록된 검사 일지 데이터 조회
	 *-------------------------------------------------------------------------*/
	onView: function () {
		var me = this;

		var grid = me.getView().down('#grid_01');
		var store = grid.getStore();

		store.load({
			params: {
				FACTORY_CODE: me.getView().down('#cboPlant').getValue(),
				OPMAN_CODE: gUserId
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

	// 신규 
	onNew_Row: function () {
		var me = this;

		var grid = me.getView().down('#grid_01');
		var store = grid.getStore();


		var record = {
			//			RCD_CODE: newRcd,
			RCD_CODE: '',
			RCD_NAME: '',
			STATUS_CODE: '',
			STATUS_NAME: '',
			CH_ITEM: '',
			CH_ITEM_NAME: '',
			REL_TYPE: '',
			REL_TABLE: '',
			REL_TABLE_NAME: '',
			REL_D_CODE: '',
			REL_D_CODE_NAME: '',
			DONT_DELETE_FLAG: '0',
			DELETE_FLAG: '0',
			NEW_YN: true
		}

		store.insert(store.getCount() + 1, record);
		grid.getSelectionModel().select(store.getCount() - 1);
	},

	// 삭제
	onDelete_Row: function () {
		var me = this;
		var grid = me.getView().down('#grid_01');
		var store = grid.getStore();
		var items = [];

		store.each(function (rec) {
			if (rec.get('DELETE_FLAG')) {
				isThere = true;
				rec.set('FACTORY_CODE', gFactoryCode);
				rec.set('OPMAN_CODE', gUserId);
				rec.set('IUD', 'D');

				items.push(rec.data);
			}
		});

		if (!isThere) {
			Ext.Msg.alert(TITLE_INFO, MESSAGE_SELECT_COUNT_GRID);
			return;
		}
		//삭제할 데이터중 변경불가 대상인지 확인
		for (var i = 0; i < items.length; i++) {
			if (items[i].DONT_DELETE_FLAG) {
				Ext.Msg.alert('알림', '변경불가 대상은 삭제할 수 없습니다.');
				return;
			}
		}

		var cboPlant = me.getView().down('#cboPlant').getValue();

		Ext.MessageBox.show({
			title: replaceLocale(TITLE_INFO),
			msg: replaceLocale(MESSAGE_DELETE_GRID),
			buttons: Ext.Msg.YESNO,
			icon: Ext.MessageBox.INFO,
			fn: function (btn) {
				if (btn == 'yes') {

					me.getView().getEl().mask('데이터 처리중..');

					Ext.Ajax.request({
						method: 'POST',
						url: Ext.manifest.api_url + '/com/HR/WHR900/jvWHR901_01_IUD',
						params: {
							TIN535VO: Ext.encode(items),
						},
						success: function (response) {
							me.getView().getEl().unmask();

							var obj = response.responseText ? Ext.JSON.decode(response.responseText) : response.responseJson;
							if (obj && obj.success == 'false') {
								Ext.MessageBox.show({
									title: TITLE_ERROR,
									msg: obj.message,
									icon: Ext.MessageBox.ERROR,
									button: Ext.Msg.OK,
								});
								return;
							}

							showToast(TITLE_INFO, MESSAGE_DELETE);
							me.onView();
						},
						failure: function () {
							me.getView().getEl().unmask();
						}
					});
				}
			}
		});

	},

	onModifiedCheck: function () {
		var me = this;

		var grid = me.getView().down('#grid_01');
		var store = grid.getStore();

		var modifiedRecords = store.getModifiedRecords();
		var removedRecords = store.getRemovedRecords();

		if (modifiedRecords.length == 0 && removedRecords.length == 0) {
			return false;
		}

		return true;
	},

	onReg: function () {
		var me = this;

		var grid = me.getView().down('#grid_01');
		var store = grid.getStore();

		//그리드 유효성 체크! 
		if (!me.onCheckTIN535()) {
			return;
		}

		var cboPlant = me.getView().down('#cboPlant').getValue();


		Ext.Ajax.request({
			method: 'POST',
			url: Ext.manifest.api_url + '/com/HR/WHR900/jvWHR901_01_IUD',
			params: {
				TIN535VO: Ext.encode(me.onItemsTIN535()),
			},
			success: function (response) {
				me.getView().getEl().unmask();
				var obj = response.responseText ? Ext.JSON.decode(response.responseText) : response.responseJson;
				if (obj && obj.success == 'false') {
					Ext.MessageBox.show({
						title: TITLE_ERROR,
						msg: obj.message,
						icon: Ext.MessageBox.ERROR,
						buttons: Ext.Msg.OK,
					});
					return;
				}
				showToast(TITLE_INFO, MESSAGE_REG);
				me.onView();
			},
			failure: function () {
				me.getView().getEl().unmask();
			},
		});
	},

	// 그리드 유효성 검사
	onCheckTIN535: function () {
		var me = this;
		var isThere = true;

		var grid = me.getView().down('#grid_01');
		var store = grid.getStore();

		var modifiedRecords = store.getModifiedRecords(); //수정여부 확인
		if (modifiedRecords.length == 0) {
			Ext.Msg.alert('알림', '변경된 내역이 없습니다.');
			return;
		}

		for (var i = 0; i < store.getCount(); i++) {
			var rec = store.getAt(i);

			if (rec.get('OLD_DONT_DELETE_FLAG') == null || rec.get('OLD_DONT_DELETE_FLAG') != true) {
				if (rec.get('RCD_NAME') == '') {
					onCellEditFocusAlert(i, 'RCD_NAME', grid);
					return;
				}

				if (rec.get('CH_ITEM_NAME') == '') {
					onCellEditFocusAlert(i, 'CH_ITEM_NAME', grid);
					return;
				} else {
					if (rec.get('CH_ITEM') == '') {
						onCellEditFocusAlert(i, 'CH_ITEM', grid);
						return;
					}
				}

				if (rec.get('REL_TYPE') == '') {
					onCellEditFocusAlert(i, 'REL_TYPE', grid);
					return;
				}

			}
		}

		return isThere;
	},

	onItemsTIN535: function () {
		var me = this;

		let items = [];

		const store = me.getViewModel().getStore('gridStore_01');

		for (var i = 0; i < store.getCount(); i++) {
			const record = store.getAt(i);

			if (record.dirty) {
				record.set('FACTORY_CODE', gFactoryCode);
				record.set('OPMAN_CODE', gUserId);
				record.set('IUD', 'IU');

				items.push(record.data);
			}
		}

		return items;
	},


	/*-------------------------------------------------------------------------
	 * 이벤트명 : onBtnClick()
	 * 내용설명 : 버튼 이벤트
	 *-------------------------------------------------------------------------*/
	onBtnClick: function (btn) {
		var me = this;

		switch (btn.itemId) {
			case 'btnAdd': { // 행추가
				me.onNew_Row();
				break;
			}
			case 'btnDelete': { //행삭제
				me.onDelete_Row();
				break;
			}
		}
	},

	onChange: function (field, value) {
		var me = this;

		var grid = me.getView().down('#grid_01');
		var sm = grid.getSelectionModel().getSelection()[0];

		switch (field.itemId) {
			case 'cboPlant': { // 사업장
				me.onView();
				break;
			}
			case 'edit_STATUS': { // 근무상태
				if (sm) {
					sm.set('STATUS_NAME', value);
				}
				break;
			}
			case 'edit_CH_ITEM': { // 변경항목
				if (sm) {
					sm.set('CH_ITEM', value);
					sm.set('CH_ITEM_NAME2', field.rawValue);
				}
				break;
			}
			case 'edit_REL_TABLE_NAME': { // TABLE
				if (sm) {
					sm.set('REL_TABLE', value);
				}
				break;
			}
			case 'edit_REL_D_CODE': { // 세부코드
				if (sm) {
					sm.set('REL_D_CODE', value);
				}
				break;
			}
		}
	},

	onBeforeEdit: function (editor, context, eOpts) {
		var me = this;

		var oldFlag = context.record.data['OLD_DONT_DELETE_FLAG'];

		if (oldFlag) {
			if (oldFlag == '1') {
				return false;
			}
		}
	},

	onBeforeCheckChange: function (checkcolumn, rowIndex, checked, record, e, eOpts) {
		var me = this;

		switch (checkcolumn.dataIndex) {
			case 'DONT_DELETE_FLAG': { // 변경불가 활성화/비활성화 처리
				if (record.data['OLD_DONT_DELETE_FLAG'] == true && record.data['NEW_YN'] == null) {
					return false;
				} else {
					return true;
				}
				break;
			}
		}
	},

	// 근무상태
	onRenderer_STATUS: function (value, metaData, record) {
		var me = this;

		var store = this.getViewModel().getStore('cboStore_STATUS');

		if (value) {
			var record = store.findRecord('CODE_ID', value);

			if (record) {
				return record.get('CODE_NAME');
			}
		}
	},

	// 변경항목
	onRenderer_CH_ITEM: function (value, metaData, record) {
		var me = this;

		var store = this.getViewModel().getStore('cboStore_CH_ITEM');

		if (value) {
			var record = store.findRecord('CODE_ID', value);

			if (record) {
				return record.get('CODE_NAME');
			}
		}
	},

	// 출현Type
	onRenderer_REL_TYPE: function (value, metaData, record) {
		var me = this;

		var store = this.getViewModel().getStore('cboStore_REL_TYPE');

		if (value) {
			var record = store.findRecord('CODE_ID', value);

			if (record) {
				return record.get('CODE_NAME');
			}
		}
	},

	// TABLE
	onRenderer_REL_TABLE: function (value, metaData, record) {
		var me = this;

		var store = this.getViewModel().getStore('cboStore_REL_TABLE');

		if (value) {
			var record = store.findRecord('CODE_ID', value);

			if (record) {
				return record.get('CODE_NAME');
			}
		}
	},

	// 세부코드
	onRenderer_REL_D_CODE: function (value, metaData, record) {
		var me = this;

		var store = this.getViewModel().getStore('cboStore_REL_D_CODE');

		if (value) {
			var record = store.findRecord('CODE_ID', value);

			if (record) {
				return record.get('CODE_NAME');
			}
		}
	},

	onCommitChanges: function () {
		var me = this;

		var grid = me.getView().down('#grid_01');
		var store = grid.getStore();

		store.commitChanges();
	},

	onBeforeClose: function () {
		var me = this;

		var isModified = me.onModifiedCheck();

		if (isModified) {
			Ext.MessageBox.show({
				title: '알림',
				msg: '변경된 내역이 있습니다.<br/>저장하시겠습니까?',
				buttons: Ext.Msg.YESNO,
				icon: Ext.MessageBox.INFO,
				buttonText: {
					yes: '예(Y)',
					no: '아니요(N)'
				},
				fn: function (btn) {
					if (btn == 'yes') {
						me.onReg();
					} else if (btn == 'no') {
						me.onCommitChanges();
						me.getView().up('tabpanel').getTabBar().closeTab(me.getView().tab);	// 상위 탭패널을 찾아서 닫아줌
					}
				}
			});
			return false;
		}
	}
});