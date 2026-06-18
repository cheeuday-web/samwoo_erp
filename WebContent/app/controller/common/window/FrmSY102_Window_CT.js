Ext.define('iPlusERP.controller.common.window.FrmSY102_Window_CT', {
	extend: 'Ext.app.ViewController',

	alias: 'controller.FrmSY102_Window_CT',

	rRegFlag: '1',

	init: function () {
		this.control(
			{
				'FrmSY102_Window': {
					onSetField: 'onSetField',
					onSys_Sub_Folder_New: 'onSys_Sub_Folder_New',
					onSys_Sub_Folder_New2: 'onSys_Sub_Folder_New2',
					onSys_Menu_New: 'onSys_Menu_New',
					onSys_Menu_Update: 'onSys_Menu_Update',
					onSys_Menu_Update2: 'onSys_Menu_Update2'
				},
				'#onReg': {
					click: this.onReg,
					render: function (btn) {
						btn.setDisabled(false);
					}
				},
				'#onClose': {
					click: this.onClose,
					render: function (btn) {
						btn.setDisabled(false);
					}
				}
			}
		);
	},

	onSys_Sub_Folder_New: function (tree) {
		var me = this;

		me.getView().setHeight(310);

		me.getView().lookup('field_04').setReadOnly(true);
		me.getView().lookup('field_05').setReadOnly(true);
		me.getView().lookup('field_05').allowBlank = true;

		me.getView().lookup('field_01').setValue(tree.getStore().getAt(0).get('text'));
		me.getView().lookup('field_02').setValue(gMocode);
		me.getView().lookup('field_04').setValue(gMocode);
		me.getView().lookup('field_08').setValue('0'); // 메뉴 생성
		me.getView().lookup('field_09').setValue(gMocode);

		me.getView().lookup('cbg_01').setHidden(true);
		me.getView().lookup('cbg_02').setHidden(true);
	},

	onSys_Sub_Folder_New2: function (tree) {
		var me = this;

		me.rRegFlag = '2';

		me.getView().setHeight(310);

		me.getView().lookup('field_04').setReadOnly(true);
		me.getView().lookup('field_05').setReadOnly(true);
		me.getView().lookup('field_05').allowBlank = true;

		me.getView().lookup('field_01').setValue(tree.getStore().getAt(0).get('text'));
		me.getView().lookup('field_02').setValue(gMocode);
		me.getView().lookup('field_04').setValue(gMocode);
		me.getView().lookup('field_08').setValue('0'); // 메뉴 생성
		me.getView().lookup('field_09').setValue(gMocode);

		me.getView().lookup('cbg_01').setHidden(true);
		me.getView().lookup('cbg_02').setHidden(true);
	},

	onSys_Menu_New: function (tree) {
		var me = this;

		var sm = tree.getSelectionModel().getSelection()[0];

		me.getView().lookup('field_04').setReadOnly(true);

		me.getView().lookup('field_01').setValue(tree.getStore().getAt(0).get('text'));
		me.getView().lookup('field_02').setValue(gMocode);
		me.getView().lookup('field_04').setValue(sm.get('id'));
		me.getView().lookup('field_08').setValue('1'); // 메뉴 생성
		me.getView().lookup('field_09').setValue(sm.get('id'));

		me.getView().lookup('cbg_01').setHidden(false);
		me.getView().lookup('cbg_02').setHidden(false);
	},

	onSys_Menu_Update: function (tree) {
		var me = this;

		var sm = tree.getSelectionModel().getSelection()[0];

		if (sm.get('depth') == 1) {
			me.getView().setHeight(310);

			me.getView().down('#fc_text').setFieldLabel('폴더명');
			me.getView().lookup('field_04').setReadOnly(true);
			me.getView().lookup('field_05').setReadOnly(true);
			me.getView().lookup('field_05').allowBlank = true;

			me.getView().lookup('cbg_01').setHidden(true);
			me.getView().lookup('cbg_02').setHidden(true);
		} else {
			me.getView().lookup('field_05').allowBlank = false;

			me.getView().lookup('cbg_01').setHidden(false);
			me.getView().lookup('cbg_02').setHidden(false);

			me.onGetViewAuth(sm.get('MOCODE'), sm.get('id')); // 화면별 기능이 정의된 내역을 가져온다.
		}

		me.getView().lookup('field_01').setValue(tree.getStore().getAt(0).get('text'));
		me.getView().lookup('field_02').setValue(gMocode);
		me.getView().lookup('field_03').setValue(sm.get('text'));
		me.getView().lookup('field_04').setValue(sm.get('MOCODE'));
		me.getView().lookup('field_05').setValue(sm.get('viewType'));
		me.getView().lookup('field_06').setValue(sm.get('id'));
		me.getView().lookup('field_07').setValue(sm.get('PETC'));
		me.getView().lookup('field_08').setValue('2'); // 수정
		me.getView().lookup('field_09').setValue(sm.get('MOCODE'));
		me.getView().lookup('field_10').setValue(sm.get('text_en'));
	},

	onSys_Menu_Update2: function (tree) {
		var me = this;

		me.rRegFlag = '2';

		var sm = tree.getSelectionModel().getSelection()[0];

		if (sm.get('depth') == 1) {
			me.getView().setHeight(310);

			me.getView().down('#fc_text').setFieldLabel('폴더명');
			me.getView().lookup('field_04').setReadOnly(true);
			me.getView().lookup('field_05').setReadOnly(true);
			me.getView().lookup('field_05').allowBlank = true;

			me.getView().lookup('cbg_01').setHidden(true);
			me.getView().lookup('cbg_02').setHidden(true);
		} else {
			me.getView().lookup('field_05').allowBlank = false;

			me.getView().lookup('cbg_01').setHidden(false);
			me.getView().lookup('cbg_02').setHidden(false);

			me.onGetViewAuth(sm.get('MOCODE'), sm.get('id')); // 화면별 기능이 정의된 내역을 가져온다.
		}

		me.getView().lookup('field_01').setValue(tree.getStore().getAt(0).get('text'));
		me.getView().lookup('field_02').setValue(gMocode);
		me.getView().lookup('field_03').setValue(sm.get('text'));
		me.getView().lookup('field_04').setValue(sm.get('MOCODE'));
		me.getView().lookup('field_05').setValue(sm.get('viewType'));
		me.getView().lookup('field_06').setValue(sm.get('id'));
		me.getView().lookup('field_07').setValue(sm.get('PETC'));
		me.getView().lookup('field_08').setValue('2'); // 수정
		me.getView().lookup('field_09').setValue(sm.get('MOCODE'));
		me.getView().lookup('field_10').setValue(sm.get('text_en'));
	},

	onGetViewAuth: function (MOCODE, MYCODE) {
		var me = this;

		const store = Ext.create('Ext.data.Store', {
			autoLoad: false,
			proxy: {
				type: 'ajax',
				url: Ext.manifest.api_url + '/com/common/window/jvFrmSY102_GET_VIEW_AUTH',
				reader: {
					type: 'json',
					rootProperty: 'data'
				}
			}
		});
		store.load({
			url: Ext.manifest.api_url + '/com/common/window/jvFrmSY102_GET_VIEW_AUTH',
			params: {
				USERID: gUserId,
				MOCODE: MOCODE,
				MYCODE: MYCODE,
			},
			callback: function (records, op, success) {
				if (success) {

					if (records.length == 0) {
						return;
					}

					var arryAuth = [];
					arryAuth.push('00');
					for (var i = 0; i < 6; i++) {
						var record = store.getAt(0);

						if (record.get('DEFAULT_CHECK' + pad(i + 1, 2)) == '1') {
							arryAuth.push(pad(i + 1, 2));
						}
					}
					me.getView().lookup('cbg_01').setValue({
						rb: arryAuth
					});

					arryAuth = [];
					arryAuth.push('00');
					for (var i = 0; i < 5; i++) {
						var record = store.getAt(0);

						if (record.get('OPTION_CHECK' + pad(i + 1, 2)) == '1') {
							arryAuth.push(pad(i + 1, 2));
						}
					}
					me.getView().lookup('cbg_02').setValue({
						rb: arryAuth
					});
				}
			}
		});
	},

	onReg: function () {
		var me = this;

		var field_03 = me.getView().lookup('field_03').getValue().trim();
		var field_05 = me.getView().lookup('field_05').getValue().trim();
		var field_08 = me.getView().lookup('field_08').getValue().trim();

		var tree = Ext.ComponentQuery.query('Tree')[0];
		var sm = tree.getSelectionModel().getSelection()[0];

		var form = this.getView().down('form');
		if (sm.get('depth') == 0 || sm.get('depth') == 1) {
			if (field_03 == '') {
				me.getView().lookup('field_03').focus();
				if (field_08 == '0' || field_08 == '1') { // 서브폴더, 메뉴 생성
					Ext.Msg.alert('알림', '화면메뉴명을 입력하세요.');
				} else if (field_08 == '2' || field_08 == '3') { // 수정
					Ext.Msg.alert('알림', '서브폴더명을 입력하세요.');
				}
			} else if (field_08 == '1') { // 메뉴 생성
				if (field_05 == '') {
					me.getView().lookup('field_05').focus();
					Ext.Msg.alert('알림', 'Form ID를 입력하세요.');
				}
			}
		} else {
			if (field_03 == '') {
				me.getView().lookup('field_03').focus();
				Ext.Msg.alert('알림', '화면메뉴명을 입력하세요.');
			} else if (field_05 == '') {
				me.getView().lookup('field_05').focus();
				Ext.Msg.alert('알림', 'Form ID를 입력하세요.');
			}
		}

		if (form.isValid()) {
			if (field_08 == '0' || field_08 == '1') { // 서브폴더, 메뉴 생성
				if (me.rRegFlag == '1') { me.oninsert_TCO301_302(tree); } else { me.oninsert_TCO301_302_2(tree); }
			} else if (field_08 == '2' || field_08 == '3') { // 수정
				if (me.rRegFlag == '1') { me.onupdate_TCO301_302(tree); } else { me.onupdate_TCO301_302_2(tree); }
			}
		}
	},

	oninsert_TCO301_302: function (tree) {
		var me = this;

		var sm = tree.getSelectionModel().getSelection()[0];
		var store = tree.getStore();

		const storeMax = Ext.create('Ext.data.Store', {
			autoLoad: false,
			proxy: {
				type: 'ajax',
				url: Ext.manifest.api_url + '/com/common/jvStoreMax_15',
				reader: {
					type: 'json',
					rootProperty: 'data'
				}
			}
		});
		storeMax.load({
			url: Ext.manifest.api_url + '/com/common/jvStoreMax_15',
			params: {
				MOCODE: sm.get('id').trim()
			},
			callback: function (records, operation, success) {
				if (success) {
					if (records.length == 0) {
						return;
					}

					sm.expand(false, function (oChildren) {
						sm.appendChild({
							MOCODE: sm.get('id').trim(),
							MYCODE: records[0].get('MAX_CODE'),
							id: records[0].get('MAX_CODE'),
							text: me.getView().lookup('field_03').getValue().trim(),
							PNAME: me.getView().lookup('field_03').getValue().trim(),
							PNAME_EN: me.getView().lookup('field_10').getValue().trim(),
							PKIND: me.getView().lookup('field_08').getValue().trim(),
							PETC: me.getView().lookup('field_07').getValue().trim(),
							viewType: me.getView().lookup('field_05').getValue().trim(),
							SEQ: oChildren.length + 1,
							WORK_FLAG: '0',
							USE_FLAG: '1',
							GROUP_FLAG: '0',
							OPMAN_CODE: gUserId,
							leaf: (me.getView().lookup('field_08').getValue().trim() == '0') ? false : true,
							cls: '',
							iconCls: (me.getView().lookup('field_08').getValue().trim() == '0') ? '' : 'x-fa fa-minus',
							IUD: 'IU'
						});

						store.proxy.api.create = me.rRegFlag == '2' ? Ext.manifest.api_url + '/com/common/window/jvFrmSY102_Window_IUD2' : Ext.manifest.api_url + '/com/common/window/jvFrmSY102_Window_IUD';
						store.sync({
							success: function () {
								me.onTAU101D_IUD(sm.get('id').trim(), records[0].get('MAX_CODE'));
							},
							callback: function () {
								me.onClose();
							}
						});
					});
				}
			}
		});
	},

	oninsert_TCO301_302_2: function (tree) {
		var me = this;

		var sm = tree.getSelectionModel().getSelection()[0];
		var store = tree.getStore();

		const storeMax = Ext.create('Ext.data.Store', {
			autoLoad: false,
			proxy: {
				type: 'ajax',
				url: Ext.manifest.api_url + '/com/common/jvStoreMax_15',
				reader: {
					type: 'json',
					rootProperty: 'data'
				}
			}
		});
		storeMax.load({
			// url: me.rRegFlag == '2' ? Ext.manifest.api_url + '/com/common/jvStoreMax_23' : Ext.manifest.api_url + '/com/common/jvStoreMax_15',
			params: {
				FACTORY_CODE: gFactoryCode,
				EMPLOYEE_NO: gUserId,
				MOCODE: sm.get('id').trim()
			},
			callback: function (records, operation, success) {
				if (success) {
					if (records.length == 0) {
						return;
					}

					sm.expand(false, function (oChildren) {
						sm.appendChild({
							FACTORY_CODE: gFactoryCode,
							MOCODE: sm.get('id').trim(),
							id: records[0].get('MAX_CODE'),
							text: me.getView().lookup('field_03').getValue().trim(),
							PNAME: me.getView().lookup('field_03').getValue().trim(),
							PNAME_EN: me.getView().lookup('field_10').getValue().trim(),
							PKIND: me.getView().lookup('field_08').getValue().trim(),
							PETC: me.getView().lookup('field_07').getValue().trim(),
							viewType: me.getView().lookup('field_05').getValue().trim(),
							SEQ: oChildren.length + 1,
							WORK_FLAG: '0',
							USE_FLAG: '1',
							GROUP_FLAG: '0',
							OPMAN_CODE: gUserId,
							EMPLOYEE_NO: gUserId,
							leaf: (me.getView().lookup('field_08').getValue().trim() == '0') ? false : true,
							cls: '',
							iconCls: (me.getView().lookup('field_08').getValue().trim() == '0') ? '' : 'x-fa fa-minus',
							IUD: 'IU'
						});

						store.proxy.api.create = me.rRegFlag == '2' ? Ext.manifest.api_url + '/com/common/window/jvFrmSY102_Window_IUD2' : Ext.manifest.api_url + '/com/common/window/jvFrmSY102_Window_IUD';
						store.sync({
							success: function () {
								// me.onTAU101D_IUD(sm.get('id').trim(), records[0].get('MAX_CODE'));
							},
							callback: function () {
								me.onClose();
							}
						});
					});
				}
			}
		});
	},

	onupdate_TCO301_302: function (tree) {
		var me = this;

		var selecter;

		var field_03 = me.getView().lookup('field_03').getValue().trim();
		var field_04 = me.getView().lookup('field_04').getValue().trim();
		var field_05 = me.getView().lookup('field_05').getValue().trim();
		var field_07 = me.getView().lookup('field_07').getValue().trim();
		var field_08 = me.getView().lookup('field_08').getValue().trim();
		var field_09 = me.getView().lookup('field_09').getValue().trim();
		var field_10 = me.getView().lookup('field_10').getValue().trim();

		var sm = tree.getSelectionModel().getSelection()[0];
		var store = tree.getStore();

		sm.set('text', field_03);
		sm.set('text_en', field_10);
		sm.set('PNAME', field_03);
		sm.set('PNAME_EN', field_10);
		sm.set('MOCODE2', field_09);
		sm.set('MOCODE', field_04);
		sm.set('viewType', field_05);
		sm.set('PETC', field_07);
		sm.set('FACTORY_CODE', gFactoryCode);
		sm.set('IUD', 'IU');
		sm.set('OPMAN_CODE', gUserId);

		selecter = sm;

		store.proxy.api.create = me.rRegFlag == '2' ? Ext.manifest.api_url + '/com/common/window/jvFrmSY102_Window_IUD2' : Ext.manifest.api_url + '/com/common/window/jvFrmSY102_Window_IUD';
		store.sync({
			success: function () {
				me.onTAU101D_IUD(field_04, sm.get('id').trim());
				//				if (field_08 == '3') {					
				//					store.reload({
				//						callback: function(records, operation, success) {
				//							var node = store.getNodeById(selecter.parentNode.id);
				//							node.expand(true);
				//						}
				//					});
				//				}
			},
			callback: function () {
				me.onClose();
			}
		});
	},

	onupdate_TCO301_302_2: function (tree) {
		var me = this;

		var selecter;

		var field_03 = me.getView().lookup('field_03').getValue().trim();
		var field_04 = me.getView().lookup('field_04').getValue().trim();
		var field_05 = me.getView().lookup('field_05').getValue().trim();
		var field_07 = me.getView().lookup('field_07').getValue().trim();
		var field_08 = me.getView().lookup('field_08').getValue().trim();
		var field_09 = me.getView().lookup('field_09').getValue().trim();
		var field_10 = me.getView().lookup('field_10').getValue().trim();

		var sm = tree.getSelectionModel().getSelection()[0];
		var store = tree.getStore();

		sm.set('text', field_03);
		sm.set('text_en', field_10);
		sm.set('PNAME', field_03);
		sm.set('PNAME_EN', field_10);
		sm.set('MOCODE2', field_09);
		sm.set('MOCODE', field_04);
		sm.set('viewType', field_05);
		sm.set('PETC', field_07);
		sm.set('FACTORY_CODE', gFactoryCode);
		sm.set('IUD', 'IU');
		sm.set('OPMAN_CODE', gUserId);

		selecter = sm;

		store.proxy.api.create = me.rRegFlag == '2' ? Ext.manifest.api_url + '/com/common/window/jvFrmSY102_Window_IUD2' : Ext.manifest.api_url + '/com/common/window/jvFrmSY102_Window_IUD';
		store.sync({
			success: function () {
				// me.onTAU101D_IUD(field_04, sm.get('id').trim());
			},
			callback: function () {
				me.onClose();
			}
		});
	},

	// 기본기능, 항목기능을 저장
	onTAU101D_IUD: function (MOCODE, MYCODE) {
		var me = this;

		var cbg_01 = me.getView().lookup('cbg_01').getValue().rb;
		for (var j = 0; j < 6; j++) {
			var rec = {
				MOCODE: MOCODE,
				MYCODE: MYCODE,
				CODE_GBN: '01',
				CODE_ID: pad(j + 1, 2),
				CODE_ID_TYPE: '00',
				USE_FLAG: (include(cbg_01, pad(j + 1, 2))) ? true : false,
				EMPLOYEE_NO: gUserId,
				IUD: 'IU'
			}

			Ext.Ajax.request({
				url: Ext.manifest.api_url + '/com/GroupWare/W0115/jvFrmST105_01_IUD',
				method: 'POST',
				//    			async: false,
				params: {
					data: Ext.util.JSON.encode(rec)
				},
				success: function (response) {

				},
				failure: function () {
					Ext.Msg.alert('알림', replaceLocale('기본기능 저장중에 문제가 발생하였습니다.') + '<br>' + replaceLocale('계속 문제가 발생할 경우 관리자에게 문의하세요.'));
					return;
				}
			});
		}

		var cbg_02 = me.getView().lookup('cbg_02').getValue().rb;
		for (var j = 0; j < 5; j++) {
			var rec = {
				MOCODE: MOCODE,
				MYCODE: MYCODE,
				CODE_GBN: '02',
				CODE_ID: pad(j + 1, 2),
				CODE_ID_TYPE: '00',
				USE_FLAG: (include(cbg_02, pad(j + 1, 2))) ? true : false,
				EMPLOYEE_NO: gUserId,
				IUD: 'IU'
			}

			Ext.Ajax.request({
				url: Ext.manifest.api_url + '/com/GroupWare/W0115/jvFrmST105_01_IUD',
				method: 'POST',
				//    			async: false,
				params: {
					data: Ext.util.JSON.encode(rec)
				},
				success: function (response) {

				},
				failure: function () {
					Ext.Msg.alert('알림', replaceLocale('항목기능 저장중에 문제가 발생하였습니다.') + '<br>' + replaceLocale('계속 문제가 발생할 경우 관리자에게 문의하세요.'));
					return;
				}
			});
		}
	},

	onSetField: function (record) {
		var me = this;

		me.getView().lookup('field_04').setValue(record.get('MYCODE').trim());
		me.getView().lookup('field_08').setValue('3');
	},

	onOpenWindow: function () {
		var me = this;

		var win;
		if (!win) {
			win = Ext.create('iPlusERP.view.common.window.FrmSY102_01_Window');
		}
		win.show();
	},

	onChange: function (cbg, nValue) {
		var me = this;

		var tree = Ext.ComponentQuery.query('Tree')[0];
		var sm = tree.getSelectionModel().getSelection()[0];

		sm.set(cbg.reference, nValue);
	},

	onClose: function () {
		var me = this;

		this.getView().close();
	}
});