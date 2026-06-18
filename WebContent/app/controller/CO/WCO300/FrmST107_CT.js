Ext.define('iPlusERP.controller.CO.WCO300.FrmST107_CT', {
	extend: 'Ext.app.ViewController',

	alias: 'controller.FrmST107_CT',

	init: function () {
		this.control(
			{
				'FrmST107': {

				},
				'FrmST107 grid': {
					drop: 'ondrop',
					beforeedit: function (editor, context, eOpts) {
						const record = context.record;
						if (context.field == 'GROUP_CODE' || context.field == 'GROUP_NAME') {
							if (record.data.GUBUN == '1'
								|| record.data.DELETE_FLAG) {
								return false;
							}
						}
					}
				}
			}
		);

		this.onInit();
	},

	onInit: function () {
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

					if (Number(records[0].get('AUTH_CNT')) > 0) {
						me.getView().down('#onAuthChk').setValue(true);
					}

					// 신규 관련 버튼 권한을 부여
					if (records[0].get('DEFAULT_CHECK01_FLAG') == '1' && records[0].get('DEFAULT_CHECK01') == '1') {
						me.getView().down('#onNew').setHidden(false);
					}

					// 조회 관련 버튼 권한을 부여
					if (records[0].get('DEFAULT_CHECK02_FLAG') == '1' && records[0].get('DEFAULT_CHECK02') == '1') {
						me.getView().down('#onView').setHidden(false);
					}

					// 저장 관련 버튼 권한을 부여
					if (records[0].get('DEFAULT_CHECK03_FLAG') == '1' && records[0].get('DEFAULT_CHECK03') == '1') {
						me.getView().down('#onReg').setHidden(false);
					}

					// 삭제 관련 버튼 권한을 부여
					if (records[0].get('DEFAULT_CHECK04_FLAG') == '1' && records[0].get('DEFAULT_CHECK04') == '1') {
						me.getView().down('#onDelete').setHidden(false);
					}

					// 인쇄 관련 버튼 권한을 부여
					if (records[0].get('DEFAULT_CHECK05_FLAG') == '1' && records[0].get('DEFAULT_CHECK05') == '1') {
						me.getView().down('#onPrint').setHidden(false);
					}

					// 엑셀 관련 버튼 권한을 부여
					if (records[0].get('DEFAULT_CHECK06_FLAG') == '1' && records[0].get('DEFAULT_CHECK06') == '1') {
						me.getView().down('#onExcel').setHidden(false);
					}
				}
			}
		});
	},

	onNew: function () {
		var me = this;

		var grid = me.getView().down('grid');
		var store = grid.getStore();

		var rec = {
			GROUP_CODE: '',
			GROUP_NAME: '',
			GROUP_ETC: '',
			GROUP_SEQ: 0,
			GROUP_CREATE_REGMAN_NAME: '',
			GROUP_CREATE_DATE: ''
		}

		store.add(rec);
	},

	onView: function () {
		var me = this;

		var store = this.getViewModel().getStore('store_01');
		store.load({
			callback: function (records, op, success) {
				if (success) {
					if (records.length == 0) {
						return;
					}


				}
			}
		});
	},

	onReg: function () {
		var me = this;

		var grid = me.getView().down('grid');
		var store = grid.getStore();

		var modifiedRecords = store.getModifiedRecords(); //수정여부 확인       
		if (modifiedRecords.length == 0) {
			Ext.Msg.alert(replaceLocale('알림'), replaceLocale('변경된 내역이 없습니다.'));
			return;
		}

		for (var i = 0; i < store.getCount(); i++) {
			var record = store.getAt(i);

			if (record.get('GROUP_CODE').trim() == '') {
				onCellEditFocusAlert(i, 'GROUP_CODE', grid);
				return;
			}

			if (record.get('GROUP_NAME').trim() == '') {
				onCellEditFocusAlert(i, 'GROUP_NAME', grid);
				return;
			}

			if (record.dirty) {
				record.set('EMPLOYEE_NO', gUserId);
				record.set('IUD', 'IU');
			}
		}

		store.sync({
			success: function () {
				showToast(replaceLocale('알림'), replaceLocale('저장 하였습니다.'));
			},
			callback: function () {
				store.reload();
			}
		});
	},

	onDelete: function () {
		var me = this;

		var isThare = false;

		var grid = me.getView().down('grid');
		var store = grid.getStore();

		store.each(function (record) {
			if (record.get('DELETE')) {
				isThare = true;
			}
		});

		if (!isThare) {
			Ext.Msg.alert(replaceLocale('알림'), replaceLocale('삭제할 대상을 선택하세요.'));
			return;
		}

		store.each(function (record) {
			if (record.get('DELETE')) {
				record.set('EMPLOYEE_NO', gUserId);
				record.set('IUD', 'D');
				store.remove(record);
			}
		});

		store.sync({
			success: function () {
				showToast(replaceLocale('알림'), replaceLocale('삭제 하였습니다.'));
			},
			callback: function () {
				store.reload();
			}
		});
	},

	ondrop: function (node, data, overModel, dropPosition) {
		var me = this;

		var view = data.view;
		var store = view.getStore();

		store.each(function (record, index) {
			record.set('GROUP_SEQ', index + 1);
		});
	}
});