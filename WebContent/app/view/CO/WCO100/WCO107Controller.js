Ext.define('iPlusERP.view.CO.WCO100.WCO107Controller', {
	extend: 'Ext.app.ViewController',
	alias: 'controller.WCO107',
	rSelect: 0,
	rRecord: false,
	mngCode: '',
	init: function () {
		this.control(
			{
				'WCO107': {
					boxready: 'onBoxReady'
				},
				'WCO107 button': {
					click: 'onBtnClick'
				},
			}
		);
	},

	onBoxReady: function () {
		var me = this;

		me.onView();
	},

	onBoxReady_ToolBar: function (toolbar) {
		var me = this;

		var store = Ext.create('Ext.data.Store', {
			proxy: {
				type: 'ajax',
				url: Ext.manifest.api_url + '/com/common/jvStoreFunction_Get_CommonToolbar_Auth',
				reader: {
					type: 'json',
					rootProperty: 'data'
				}
			}
		});

		store.load({
			params: {
				USERID: gUserId,
				MODULE_ID: (me.getViewModel().get('MODULE_ID')) ? me.getViewModel().get('MODULE_ID') : '',
				FORM_ID: (me.getViewModel().get('FORM_ID')) ? me.getViewModel().get('FORM_ID') : ''
			},
			callback: function (records, op, success) {
				if (success) {

					if (records.length == 0) {
						return;
					}

					// 신규 관련 버튼 권한을 부여
					if (records[0].get('DEFAULT_CHECK01_FLAG') == '1' && records[0].get('DEFAULT_CHECK01') == '1') {

					}

					// 조회 관련 버튼 권한을 부여
					if (records[0].get('DEFAULT_CHECK02_FLAG') == '1' && records[0].get('DEFAULT_CHECK02') == '1') {
						me.getView().down('#onView').setHidden(false);
					}

					// 저장 관련 버튼 권한을 부여
					if (records[0].get('DEFAULT_CHECK03_FLAG') == '1' && records[0].get('DEFAULT_CHECK03') == '1') {
					}

					// 삭제 관련 버튼 권한을 부여
					if (records[0].get('DEFAULT_CHECK04_FLAG') == '1' && records[0].get('DEFAULT_CHECK04') == '1') {

					}

					// 인쇄 관련 버튼 권한을 부여
					if (records[0].get('DEFAULT_CHECK05_FLAG') == '1' && records[0].get('DEFAULT_CHECK05') == '1') {

					}

					// 엑셀 관련 버튼 권한을 부여
					if (records[0].get('DEFAULT_CHECK06_FLAG') == '1' && records[0].get('DEFAULT_CHECK06') == '1') {

					}
				}
			}
		});
	},
	/*조회버튼 클릭*/
	onView: function () {
		var me = this;

		const grid = me.getView().down('#grid_01');
		const store = grid.getStore();

		store.load({
			params: {

			},
			callback: function (records, op, success) {
				if (success) {

					if (records.length == 0) {
						me.rSelect = 0;
						me.rRecord = false;
						me.onViewDetail();
						return;
					}

					var findRecord = store.findRecord('MNG_CODE', me.rRecord ? me.rRecord.data.MNG_CODE : '');
					me.rSelect = findRecord ? store.indexOf(findRecord) : 0;
					grid.view.bufferedRenderer.scrollTo(me.rSelect, false);
					grid.getView().focusRow(me.rSelect);
					grid.getSelectionModel().select(me.rSelect);

					me.onSelectCode(grid, me.rSelect);
				}
			}
		});
	},

	/*상세조회버튼*/
	onSelectCode: function (grid, rowIndex) {
		var me = this;

		grid.getSelectionModel().select(rowIndex);

		me.rSelect = rowIndex;
		me.rRecord = grid.getStore().getAt(rowIndex);

		me.onViewDetail(me.rRecord.get('MNG_CODE'));
	},

	/*조회업무선택시 상세조회 클리기능*/
	onSelectCode: function (grid, rowIndex, colIndex) {
		var me = this;
		me.rSelect = rowIndex;
		me.rRecord = grid.getStore().getAt(rowIndex);

		grid.getSelectionModel().select(rowIndex);

		var MNG_CODE = me.rRecord.get('MNG_CODE').trim();

		me.onViewDetail(MNG_CODE);

	},

	/*상세보기기능*/
	onViewDetail: function (Param) {
		var me = this;

		var grid = me.getView().down('#grid_02');
		var store = grid.getStore();
		store.load({
			params: {
				MNG_CODE: Param
			},
			callback: function (records, operation, success) {
				if (success) {

				}
			}
		});
	},

	/*저장버튼기능*/
	onReg: function () {
		var me = this;

		if (me.onItemWCO107_MAIN().length == 0 && me.onItemWCO107_DETAIL().length == 0) {
			showToast(TITLE_INFO, MESSAGE_CHECK_STORE);
			return;
		}

		var grid = me.getView().down('#grid_01');
		var store = grid.getStore();

		me.getView().getEl().mask(replaceLocale('데이터 처리중..'));

		Ext.Ajax.request({

			method: 'POST',
			url: Ext.manifest.api_url + '/com/CO/WCO100/jvWCO107_01_IUD',
			params: {
				WCO107_MAIN: Ext.encode(me.onItemWCO107_MAIN()), //메인VO
				WCO107_DETAIL: Ext.encode(me.onItemWCO107_DETAIL()) //세부VO
			},
			success: function (response) {
				var obj = response.responseText ? Ext.JSON.decode(response.responseText) : response.responseJson;
				if (obj && obj.success == 'false') {
					me.getView().getEl().unmask();
					Ext.MessageBox.show({
						title: TITLE_ERROR,
						msg: obj.message,
						icon: Ext.MessageBox.ERROR,
						buttons: Ext.Msg.OK
					});
					return;
				}
				showToast(TITLE_INFO, MESSAGE_REG);
				me.getView().getEl().unmask();
				me.onView();
			},
			failure: function () {
				me.getView().getEl().unmask();
			}
		});

	},
	/*메인그리드 점검*/
	onItemWCO107_MAIN: function () {
		var me = this;

		var grid = me.getView().down('#grid_01');
		const store = grid.getStore();
		let items = [];

		var modifiedRecords = store.getModifiedRecords();//수정여부확인
		var removedRecords = store.getRemovedRecords();//삭제여부확인

		if (modifiedRecords.length == 0 && removedRecords.length == 0) {
			return items;
		}

		for (var i = 0; i < store.getCount(); i++) {

			var record = store.getAt(i);

			if (record.dirty) {
				record.set('IRU', record.get('DELETE') ? 'D' : 'IU');
				record.set('OPMAN_CODE', gUserId);

				items.push(record.data);
			}
		}

		return items;

	},

	/*상세그리드 점검*/
	onItemWCO107_DETAIL: function () {
		var me = this;

		var grid = me.getView().down('#grid_02');
		const store = grid.getStore();

		let items = [];

		var modifiedRecords = store.getModifiedRecords();//수정여부확인
		var removedRecords = store.getRemovedRecords();//삭제여부확인

		if (modifiedRecords.length == 0 && removedRecords.length == 0) {
			return items;
		}

		for (var i = 0; i < store.getCount(); i++) {
			var record = store.getAt(i);

			if (record.dirty) {
				record.set('MNG_CODE', me.rRecord.get('MNG_CODE'));
				record.set('IRU', record.get('DELETE') ? 'D' : 'IU');
				record.set('OPMAN_CODE', gUserId);

				items.push(record.data);
			}
		}
		return items;
	},
	/*버튼기능*/
	onBtnClick: function (btn) {
		var me = this;

		switch (btn.itemId) {
			case 'onBtnApply': {
				me.onApply(btn);
				break;
			}
		}
	},
	/*조회항목반영*/
	onApply: function (btn) {
		var me = this;

		var myObj = {
			MNG_CODE: me.rRecord.get('MNG_CODE')
		}

		Ext.Ajax.request({
			url: Ext.manifest.api_url + '/com/CO/WCO100/jvWCO107_03_IUD',
			method: 'POST',
			async: false,
			params: {
				data: Ext.util.JSON.encode(myObj)
			},
			success: function (response) {
				Ext.Msg.alert('알림', '조회항목이 반영되었습니다.');
			},
			failure: function () {
				Ext.Msg.alert('알림', '조회항목을 반영하는 중에 문제가 발생 하였습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.');
				return;
			}
		});

	},
});
