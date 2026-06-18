Ext.define('iPlusERP.view.CO.WCO300.WCO301Controller', {
	extend: 'Ext.app.ViewController',
	alias: 'controller.WCO301',

	rRecord: false,

	init: function () {
		this.control(
			{
				'WCO301': {
					boxready: 'onBoxReady'
				},
				'WCO301 #grid_User': {
					cellclick: 'onCellclick_User'
				}
			}
		);
	},

	onBoxReady: function () {
		var me = this;

		me.onView();
	},

	onKeyUp_Search: function (field, event) {
		if (event.getKey() == event.ENTER) {
			this.onView();
		}
	},

	onSelect_Gubun: function (field) {
		var me = this;

		const form = me.getView().down('form').getForm();
		form.findField('DELIVERY_MAIL_FLAG').setHidden(field.getValue() == 'B' ? false : true);

		me.onView();
	},

	onNew: function () {
		var me = this;

		me.rRecord = false;

		const form = me.getView().down('form').getForm();
		form.reset();

		form.findField('MOL_CLS').setReadOnly(false);
		form.findField('USR_ID').setReadOnly(false);
		form.findField('USR_PW').setReadOnly(false);
		form.findField('USR_PW').allowBlank = false;

		me.onLoadGroup();
		// me.onLoadOrg(); // 구매운영조직	
	},

	onView: function () {
		var me = this;

		const grid = me.getView().down('#grid_User');
		const store = me.getViewModel().getStore('gridStore_User');

		store.load({
			params: {
				FACTORY_CODE: gFactoryCode,
				PLANT_CODE: me.getView().down('#cboPlant').getValue(),
				SEARCH_NAME: me.getView().down('#tf_Search').getValue(),
				OPMAN_CODE: gUserId
			},
			callback: function (records, op, success) {
				if (success) {
					if (records.length == 0) {
						me.onNew();
						return;
					}

					var findRecord = store.findRecord('USR_ID', me.rRecord ? me.rRecord.data.USR_ID : '');
					me.rSelect = findRecord ? store.indexOf(findRecord) : -1;
					grid.getView().focusRow(me.rSelect);
					grid.getSelectionModel().select(me.rSelect);
				}
			}
		})
	},

	onReg: function (btn) {
		var me = this;

		const form = me.getView().down('form').getForm();

		if (!form.isValid()) {
			Ext.Msg.alert(replaceLocale('알림'), replaceLocale('기본정보의 필수값을 입력하세요.'));
			return;
		}

		if (form.findField('DELIVERY_MAIL_FLAG').getValue()
			&& form.findField('EMAIL').getValue() == '') {
			Ext.Msg.alert(replaceLocale('알림'), replaceLocale('수신여부(납품)에 체크할 경우 이메일은 필수 입력사항입니다.'));
			return;
		}

		form.submit({
			url: Ext.manifest.api_url + '/com/common/window/jvStoreFunction_SAVE_INFOUSER',
			params: {
				OPMAN_CODE: gUserId,
				IUD: me.rRecord ? 'U' : 'I'
			},
			waitMsg: replaceLocale('사용자 정보 저장중...'),
			success: function (fp, res) {
				showToast(replaceLocale('알림'), replaceLocale('저장 하였습니다.'));
				if (!me.rRecord) {
					me.onNew();
				}
				me.onView();
			},
			failure: function (response, request) {
				Ext.Msg.alert(replaceLocale('알림'), replaceLocale('사용자 정보를 저장하는 중에 문제가 발생했습니다.') + '<br>' + replaceLocale('계속 문제가 발생할 경우 관리자에게 문의하세요.'));
				return;
			}
		});
	},

	onCellclick_User: function (view, td, cellIndex, record, tr, rowIndex, e, eOpts) {
		var me = this;

		me.rRecord = record;

		const dataIndex = view.getGridColumns()[cellIndex].dataIndex;
		if (dataIndex == 'BASE_NAME') {
			me.onSetForm();
			me.onLoadGroup(); // 사용자그룹
			// me.onLoadOrg(); // 구매운영조직	
		}
	},

	onSetForm: function () {
		var me = this;

		const form = me.getView().down('form').getForm();
		form.loadRecord(me.rRecord);

		form.findField('MOL_CLS').setReadOnly(true);
		form.findField('USR_ID').setReadOnly(true);
		form.findField('USR_PW').setReadOnly(true);
		form.findField('USR_PW').allowBlank = true;
	},

	onLoadGroup: function () {
		var me = this;

		const store = me.getViewModel().getStore('gridStore_Group');
		store.load({
			params: {
				USR_ID: me.rRecord ? me.rRecord.data.USR_ID : ''
			},
			callback: function (records, op, success) {
				if (success) {

				}
			}
		});
	},

	onLoadOrg: function () {
		var me = this;

		const store = me.getViewModel().getStore('gridStore_Org');
		store.load({
			params: {
				SYS_ID: gSysId,
				COMP_CD: gCompCd,
				LANG_CD: window.localStorage.getItem('lang'),
				ERP_CD: me.rRecord ? me.rRecord.data.ERP_CD : '',
				USR_ID: me.rRecord ? me.rRecord.data.USR_ID : ''
			},
			callback: function (records, op, success) {
				if (success) {

				}
			}
		});
	},

	onCheckChange_ApplyFlag: function () {
		var me = this;

		var arrayItems = []

		const store = me.getViewModel().getStore('gridStore_Group');
		store.each(function (record) {
			record.set('USR_ID', me.rRecord.data.USR_ID);
			record.set('OPMAN_CODE', gUserId);
			record.set('IUD', record.data.APPLY_FLAG ? 'IU' : 'D');
			arrayItems.push(record.data);
		});

		Ext.Ajax.request({
			url: Ext.manifest.api_url + '/com/CO/WCO300/jvFrmST108_01_IUD',
			method: 'POST',
			params: {
				data: Ext.util.JSON.encode(arrayItems)
			},
			success: function (response) {
				showToast(replaceLocale('알림'), replaceLocale('저장 하였습니다.'));
				me.onView();
				store.reload();
			},
			failure: function () {
				Ext.Msg.alert(replaceLocale('알림'), replaceLocale('사용자그룹 저장중에 문제가 발생하였습니다.') + '<br>' + replaceLocale('계속 문제가 발생할 경우 관리자에게 문의하세요.'));
				return;
			}
		});
	},

	onCheckChange_ApplyFlag2: function () {
		var me = this;

		var arrayItems = []

		const store = me.getViewModel().getStore('gridStore_Org');
		store.each(function (record) {
			record.set('LIFNR', me.rRecord.data.ERP_CD);
			record.set('OPMAN_CODE', gUserId);
			record.set('IUD', record.data.APPLY_FLAG ? 'IU' : 'D');
			arrayItems.push(record.data);
		});

		Ext.Ajax.request({
			url: Ext.manifest.api_url + '/com/CO/WCO300/jvWCO301_03_IUD',
			method: 'POST',
			params: {
				data: Ext.util.JSON.encode(arrayItems)
			},
			success: function (response) {
				showToast(replaceLocale('알림'), replaceLocale('저장 하였습니다.'));
				me.onView();
				store.reload();
			},
			failure: function () {
				Ext.Msg.alert(replaceLocale('알림'), replaceLocale('구매운영조직 저장중에 문제가 발생하였습니다.<br>계속 문제가 발생할 경우 관리자에게 문의하세요.'));
				return;
			}
		});
	}
});