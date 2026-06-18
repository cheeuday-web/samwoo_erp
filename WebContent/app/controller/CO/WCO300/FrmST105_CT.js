Ext.define('iPlusERP.controller.CO.WCO300.FrmST105_CT', {
	extend: 'Ext.app.ViewController',

	alias: 'controller.FrmST105_CT',

	systemAuthFlag: false,

	init: function () {
		this.control(
			{
				'FrmST105': {

				},
				'FrmST105 combo': {
					change: 'onChange'
				},
				'#onNew': {
					render: function (btn) {
						btn.setHidden(true);
					}
				},
				'#onDelete': {
					render: function (btn) {
						btn.setHidden(true);
					}
				}
			}
		);

		this.onInit();
	},

	onInit: function () {
		var me = this;

		me.getView().down('#combo_01').setValue('W0000');
	},

	onView: function () {
		var me = this;

		me.onTreeView();
	},

	onReg: function () {
		var me = this;

		var isThare = false;

		var treepanel = me.getView().down('treepanel');
		var store = treepanel.getStore();

		var modifiedRecords = store.getModifiedRecords(); //수정여부 확인       
		if (modifiedRecords.length == 0) {
			Ext.Msg.alert(replaceLocale('알림'), replaceLocale('변경된 내역이 없습니다.'));
			return;
		}

		for (var i = 0; i < store.getCount(); i++) {
			var record = store.getAt(i);

			if (record.dirty) {
				isThare = true;

				for (var j = 0; j < 6; j++) {
					var rec = {
						MOCODE: record.get('MOCODE'),
						MYCODE: record.get('MYCODE'),
						CODE_GBN: '01',
						CODE_ID: pad(j + 1, 2),
						CODE_ID_TYPE: '00',
						USE_FLAG: record.get('DEFAULT_CHECK' + pad(j + 1, 2)),
						EMPLOYEE_NO: gUserId,
						IUD: 'IU'
					}

					Ext.Ajax.request({
						url: Ext.manifest.api_url + '/com/GroupWare/W0115/jvFrmST105_01_IUD',
						method: 'POST',
						//		    			async: false,
						params: {
							data: Ext.util.JSON.encode(rec)
						},
						success: function (response) {

						},
						failure: function () {
							Ext.Msg.alert(replaceLocale('알림'), replaceLocale('기본기능 저장중에 문제가 발생하였습니다.') + '<br>' + replaceLocale('계속 문제가 발생할 경우 관리자에게 문의하세요.'));
							return;
						}
					});
				}

				for (var j = 0; j < 5; j++) {
					var rec = {
						MOCODE: record.get('MOCODE'),
						MYCODE: record.get('MYCODE'),
						CODE_GBN: '02',
						CODE_ID: pad(j + 1, 2),
						CODE_ID_TYPE: '00',
						USE_FLAG: record.get('OPTION_CHECK' + pad(j + 1, 2)),
						EMPLOYEE_NO: gUserId,
						IUD: 'IU'
					}

					Ext.Ajax.request({
						url: Ext.manifest.api_url + '/com/GroupWare/W0115/jvFrmST105_01_IUD',
						method: 'POST',
						//		    			async: false,
						params: {
							data: Ext.util.JSON.encode(rec)
						},
						success: function (response) {

						},
						failure: function () {
							Ext.Msg.alert(replaceLocale('알림'), replaceLocale('항목기능 저장중에 문제가 발생하였습니다.') + '<br>' + replaceLocale('계속 문제가 발생할 경우 관리자에게 문의하세요.'));
							return;
						}
					});
				}
			}
		}

		store.reload({
			callback: function (records, op, success) {
				if (success) {
					showToast(replaceLocale('알림'), replaceLocale('저장 하였습니다.'));
					treepanel.getRootNode().expand(true);
				}
			}
		});
	},

	onChange: function (combo, nValue, oValue) {
		var me = this;

		me.onTreeView();
	},

	onTreeView: function () {
		var me = this;

		var treepanel = me.getView().down('treepanel');

		var store = Ext.create('Ext.data.TreeStore', {
			loadFlag: true,
			autoLoad: false,
			autoSync: false,
			fields: [
				{ name: 'DEFAULT_CHECK01', type: 'bool' },
				{ name: 'DEFAULT_CHECK02', type: 'bool' },
				{ name: 'DEFAULT_CHECK03', type: 'bool' },
				{ name: 'DEFAULT_CHECK04', type: 'bool' },
				{ name: 'DEFAULT_CHECK05', type: 'bool' },
				{ name: 'DEFAULT_CHECK06', type: 'bool' },

				{ name: 'OPTION_CHECK01', type: 'bool' },
				{ name: 'OPTION_CHECK02', type: 'bool' },
				{ name: 'OPTION_CHECK03', type: 'bool' },
				{ name: 'OPTION_CHECK04', type: 'bool' },
				{ name: 'OPTION_CHECK05', type: 'bool' }
			],
			root: {
				id: me.getView().down('#combo_01').getValue(),
				text: me.getView().down('#combo_01').getDisplayValue(),
				expanded: true
			},
			proxy: {
				type: 'ajax',
				api: {
					create: Ext.manifest.api_url + '/com/GroupWare/W0115/jvFrmST105_01_IUD',
					read: Ext.manifest.api_url + '/com/GroupWare/W0115/jvFrmST105_01_LIST?USERID=' + gUserId + '&MOCODE=' + me.getView().down('#combo_01').getValue(),
					update: Ext.manifest.api_url + '/com/GroupWare/W0115/jvFrmST105_01_IUD',
					destroy: Ext.manifest.api_url + '/com/GroupWare/W0115/jvFrmST105_01_IUD',
				},
				reader: {
					type: 'json',
					rootProperty: 'data'
				},
				writer: {
					type: 'json',
					writeAllFields: true,
					encode: true,
					rootProperty: 'data'
				}
			}
		});

		treepanel.setStore(store);
		treepanel.getRootNode().expand(true);
	},

	onbeforecheckchange: function (checkcolumn, rowIndex, checked, eOpts) {
		var me = this;

		var treepanel = checkcolumn.view;
		var store = treepanel.getStore();
		var record = store.getAt(rowIndex);

		treepanel.getSelectionModel().select(rowIndex);

		if (record.get('depth') == 0 || record.get('depth') == 1) {
			return false;
		}
	}
});