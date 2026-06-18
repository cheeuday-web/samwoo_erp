Ext.define('iPlusERP.controller.CO.WCO300.FrmST110_CT', {
	extend: 'Ext.app.ViewController',

	alias: 'controller.FrmST110_CT',

	rSelect: 0,
	rRecord: false,
	systemAuthFlag: false,

	init: function () {
		this.control(
			{
				'FrmST110_VW': {

				},
				'FrmST110_VW grid': {
					select: 'onItemClick'
				},
				'FrmST110_VW treepanel': {
					checkchange: this.onCheckChange
				},
				'FrmST110_VW combo': {
					select: 'onSelect'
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

		me.onView();
	},

	onView: function () {
		var me = this;

		me.onGridView();
		//		me.onTreeView(gUserId);
	},

	onReg: function () {
		var me = this;

		var isThare = false;

		var store_User = me.getViewModel().getStore('store_02');

		var treepanel = me.getView().down('treepanel');
		var store = treepanel.getStore();

		var modifiedRecords = store.getModifiedRecords(); //수정여부 확인       
		if (modifiedRecords.length == 0) {
			Ext.Msg.alert('알림', '변경된 내역이 없습니다.');
			return;
		}

		var arrayItems = []
			, arrayItems2 = [];
		for (var i = 0; i < store.getCount(); i++) {
			var record = store.getAt(i);

			if (record.dirty) {
				isThare = true;

				if (record.get('depth') == 2) {
					for (var j = 0; j < 6; j++) {
						var rec = {
							GROUP_CODE: record.get('GROUP_CODE').trim(),
							MOCODE: record.get('MOCODE'),
							MYCODE: record.get('MYCODE'),
							CODE_GBN: '01',
							CODE_ID: pad(j + 1, 2),
							CODE_ID_TYPE: '00',
							USE_FLAG: record.get('DEFAULT_CHECK' + pad(j + 1, 2)),
							AUTH_FLAG: '0',
							OPMAN_CODE: gUserId,
							IUD: 'IU'
						}
						arrayItems.push(rec);

						// store_User.each(function(rec) {
						// 	var rec = {
						// 		EMPLOYEE_NO: rec.get('EMPLOYEE_NO').trim(),
						// 		MOCODE: record.get('MOCODE'),
						// 		MYCODE: record.get('MYCODE'),
						// 		CODE_GBN: '01',
						// 		CODE_ID: pad(j+1, 2),
						// 		CODE_ID_TYPE: '00',
						// 		USE_FLAG: record.get('DEFAULT_CHECK' + pad(j+1, 2)),
						// 		AUTH_FLAG: '0',
						// 		OPMAN_CODE: gUserId,
						// 		IUD: 'IU'
						// 	}					
						// 	arrayItems2.push(rec);
						// });
					}

					for (var j = 0; j < 5; j++) {
						var rec = {
							GROUP_CODE: record.get('GROUP_CODE').trim(),
							MOCODE: record.get('MOCODE'),
							MYCODE: record.get('MYCODE'),
							CODE_GBN: '02',
							CODE_ID: pad(j + 1, 2),
							CODE_ID_TYPE: '00',
							USE_FLAG: record.get('OPTION_CHECK' + pad(j + 1, 2)),
							AUTH_FLAG: '0',
							OPMAN_CODE: gUserId,
							IUD: 'IU'
						}
						arrayItems.push(rec);

						// store_User.each(function(rec) {
						// 	var rec = {
						// 		EMPLOYEE_NO: rec.get('EMPLOYEE_NO').trim(),
						// 		MOCODE: record.get('MOCODE'),
						// 		MYCODE: record.get('MYCODE'),
						// 		CODE_GBN: '01',
						// 		CODE_ID: pad(j+1, 2),
						// 		CODE_ID_TYPE: '00',
						// 		USE_FLAG: record.get('DEFAULT_CHECK' + pad(j+1, 2)),
						// 		AUTH_FLAG: '0',
						// 		OPMAN_CODE: gUserId,
						// 		IUD: 'IU'
						// 	}					
						// 	arrayItems2.push(rec);
						// });
					}
				}
			}
		}

		Ext.Ajax.request({
			url: Ext.manifest.api_url + '/com/GroupWare/W0115/jvFrmST110_02_IUD',
			method: 'POST',
			params: {
				data: Ext.util.JSON.encode(arrayItems)
			},
			success: function (response) {
				store.reload({
					callback: function (records, op, success) {
						if (success) {
							showToast('알림', '저장 하였습니다.');
							treepanel.getRootNode().expand(true);
						}
					}
				});

				// Ext.Ajax.request({
				// 	url: Ext.manifest.api_url + '/com/GroupWare/W0115/jvFrmST106_02_IUD',
				// 	method: 'POST',
				// 	params: { 
				// 		data: Ext.util.JSON.encode(arrayItems2)
				// 	},
				// 	success: function (response) {
				// 		store.reload({
				// 			callback: function(records, op, success) {
				// 				if (success) {	
				// 					showToast('알림', '저장 하였습니다.');
				// 					treepanel.getRootNode().expand(true);	
				// 				}
				// 			}
				// 		});
				// 	},
				// 	failure : function(){
				// 		Ext.Msg.alert('알림', '그룹별 인원 권한 저장중에 문제가 발생하였습니다. <br>계속 문제가 발생할 경우 관리자에게 문의하세요.');
				// 		return;
				// 	}
				// });
			},
			failure: function () {
				Ext.Msg.alert('알림', replaceLocale('기능 저장중에 문제가 발생하였습니다.') + '<br>' + replaceLocale('계속 문제가 발생할 경우 관리자에게 문의하세요.'));
				return;
			}
		});
	},

	onSelect: function (combo, nValue, oValue) {
		var me = this;

		var grid = me.getView().down('grid');
		var sm = grid.getSelectionModel().getSelection()[0];

		me.onTreeView(sm.get('GROUP_CODE').trim());
	},

	onGroupInUser: function (groupCode) {
		var me = this;

		var store = this.getViewModel().getStore('store_02');
		store.load({
			params: {
				GROUP_CODE: groupCode,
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

	onGridView: function () {
		var me = this;

		var grid = me.getView().down('grid');
		var store = this.getViewModel().getStore('store_01');
		store.load({
			params: {
				BASE_NAME: '',
				EMPLOYEE_NO: '',
				DEPT_NAME: ''
			},
			callback: function (records, operation, success) {
				if (success) {
					if (records.length > 0) {
						grid.getSelectionModel().select(me.rSelect);

						if (me.rRecord) {
							me.onTreeView(me.rRecord.get('GROUP_CODE').trim());
						}

						me.getView().down('#searchField').focus();
					} else {
						me.rRecord = false;
					}
				}
			}
		});
	},

	onTreeView: function (GROUP_CODE) {
		var me = this;

		var treepanel = me.getView().down('treepanel');

		var store = Ext.create('Ext.data.TreeStore', {
			loadFlag: true,
			autoLoad: false,
			autoSync: false,
			fields: [
				{ name: 'checked', type: 'bool' },
				{ name: 'AUTH_FLAG', type: 'bool' },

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
					read: Ext.manifest.api_url + '/com/GroupWare/W0115/jvFrmST110_02_LIST?GROUP_CODE=' + GROUP_CODE + '&MOCODE=' + me.getView().down('#combo_01').getValue(),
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

	onItemClick: function (grid, record, index, e) {
		var me = this;

		me.rSelect = index;
		me.rRecord = record;

		me.onGroupInUser(record.get('GROUP_CODE').trim());
		me.onTreeView(record.get('GROUP_CODE').trim());
	},

	onChange: function (field, event, eOpts) {
		var me = this;

		var grid = field.up('grid');
		var store = grid.getStore();
		var value = field.getValue();

		if (value == '') {
			me.filterStore(value, store);
		} else if (value) {
			me.filterStore(value, store);
		}
	},

	filterStore: function (value, store) {
		var me = this;

		store.clearFilter();
		if (!!value) {
			var filters = [
				new Ext.util.Filter({
					filterFn: function (item) {
						return item.get('GROUP_NAME').toLowerCase().indexOf(value.toLowerCase()) > -1;
					}
				})
			];
			store.filter(filters);
		}
	},

	onRenderer: function (value) {
		var me = this;

		var searchString = me.getView().down('#searchField').getValue();

		if (searchString.length > 0) {
			return me.strMarkRedPlus(searchString, value);
		}
		return value;
	},

	strMarkRedPlus: function (search, subject) {
		return subject.replace(new RegExp('(' + search + ')', "gi"), "<span style='color:red;'><b>$1</b></span>");
	},

	onClearTriggerClick: function (field) {
		var me = this;

		var grid = field.up('grid');
		var store = grid.getStore();

		field.setValue();
		store.clearFilter();
		field.getTrigger('clear').hide();
	},

	onAllCheck: function (btn) {
		var me = this;

		var treepanel = btn.up('treepanel');
		var store = treepanel.getStore();

		store.each(function (record) {
			if (record.get('depth') == 2) {
				if (record.get('DEFAULT_CHECK01_FLAG') == '1') {
					record.set('DEFAULT_CHECK01', true);
				}

				if (record.get('DEFAULT_CHECK02_FLAG') == '1') {
					record.set('DEFAULT_CHECK02', true);
				}

				if (record.get('DEFAULT_CHECK03_FLAG') == '1') {
					record.set('DEFAULT_CHECK03', true);
				}

				if (record.get('DEFAULT_CHECK04_FLAG') == '1') {
					record.set('DEFAULT_CHECK04', true);
				}

				if (record.get('DEFAULT_CHECK05_FLAG') == '1') {
					record.set('DEFAULT_CHECK05', true);
				}

				if (record.get('DEFAULT_CHECK06_FLAG') == '1') {
					record.set('DEFAULT_CHECK06', true);
				}

				if (record.get('OPTION_CHECK01_FLAG') == '1') {
					record.set('OPTION_CHECK01', true);
				}

				if (record.get('OPTION_CHECK02_FLAG') == '1') {
					record.set('OPTION_CHECK02', true);
				}

				if (record.get('OPTION_CHECK03_FLAG') == '1') {
					record.set('OPTION_CHECK03', true);
				}

				if (record.get('OPTION_CHECK04_FLAG') == '1') {
					record.set('OPTION_CHECK04', true);
				}

				if (record.get('OPTION_CHECK05_FLAG') == '1') {
					record.set('OPTION_CHECK05', true);
				}
			}
		});
	},

	onAllNoCheck: function (btn) {
		var me = this;

		var treepanel = btn.up('treepanel');
		var store = treepanel.getStore();

		store.each(function (record) {
			if (record.get('depth') == 2) {
				if (record.get('DEFAULT_CHECK01_FLAG') == '1') {
					record.set('DEFAULT_CHECK01', false);
				}

				if (record.get('DEFAULT_CHECK02_FLAG') == '1') {
					record.set('DEFAULT_CHECK02', false);
				}

				if (record.get('DEFAULT_CHECK03_FLAG') == '1') {
					record.set('DEFAULT_CHECK03', false);
				}

				if (record.get('DEFAULT_CHECK04_FLAG') == '1') {
					record.set('DEFAULT_CHECK04', false);
				}

				if (record.get('DEFAULT_CHECK05_FLAG') == '1') {
					record.set('DEFAULT_CHECK05', false);
				}

				if (record.get('DEFAULT_CHECK06_FLAG') == '1') {
					record.set('DEFAULT_CHECK06', false);
				}

				if (record.get('OPTION_CHECK01_FLAG') == '1') {
					record.set('OPTION_CHECK01', false);
				}

				if (record.get('OPTION_CHECK02_FLAG') == '1') {
					record.set('OPTION_CHECK02', false);
				}

				if (record.get('OPTION_CHECK03_FLAG') == '1') {
					record.set('OPTION_CHECK03', false);
				}

				if (record.get('OPTION_CHECK04_FLAG') == '1') {
					record.set('OPTION_CHECK04', false);
				}

				if (record.get('OPTION_CHECK05_FLAG') == '1') {
					record.set('OPTION_CHECK05', false);
				}
			}
		});
	},

	onbeforecheckchange: function (checkcolumn, rowIndex, checked, eOpts) {
		var me = this;

		var treepanel = checkcolumn.view;
		var store = treepanel.getStore();
		var record = store.getAt(rowIndex);

		treepanel.getSelectionModel().select(rowIndex);

		if (record.get(checkcolumn.dataIndex + '_FLAG') == '0') {
			return false;
		}

		if (record.get('depth') == 0 || record.get('depth') == 1) {
			return false;
		}
	},

	onCheckChange: function (node, checked, e, eOpts) {
		var me = this;

		for (var i = 0; i < 6; i++) {
			if (node.get('depth') == 2) {
				if (node.get('DEFAULT_CHECK' + pad(i + 1, 2) + '_FLAG') == '1') {
					node.set('DEFAULT_CHECK' + pad(i + 1, 2), checked);
				}

				if (node.get('OPTION_CHECK' + pad(i + 1, 2) + '_FLAG') == '1') {
					node.set('OPTION_CHECK' + pad(i + 1, 2), checked);
				}
			}
		}
	},

	onBtn_CopyAuth: function (btn) {
		var me = this;

		var isThare = false;

		var grid = me.getView().down('grid');
		var store = grid.getStore();

		store.each(function (record) {
			if (record.get('SELECT')) {
				isThare = true;
			}
		});

		if (!isThare) {
			Ext.Msg.alert('알림', '권한을 부여할 사용자을 선택하세요.');
			return;
		}

		var win;
		if (!win) {
			win = Ext.create('iPlusERP.view.common.window.FrmHR107_Window');
			win.getController().onSetView(me, grid, '');
		}
		win.show();
	},

	onSetAddrMan: function (grid, cName, empCode, empName) {
		var me = this;

		var arrayItems = [];

		var store = grid.getStore();
		store.each(function (record) {
			if (record.get('SELECT')) {
				var myObj = {
					EMPLOYEE_NO: record.get('EMPLOYEE_NO'), // 권한복사대상
					EMPLOYEE_NO2: empCode, // 권한복사할사용자
					OPMAN_CODE: gUserId,
					IUD: 'IU'
				}
				arrayItems.push(myObj);
			}
		});

		Ext.Ajax.request({
			url: Ext.manifest.api_url + '/com/GroupWare/W0115/jvFrmST106_COPY_AUTH_USER',
			method: 'POST',
			params: {
				data: Ext.util.JSON.encode(arrayItems)
			},
			success: function (response) {
				showToast('알림', '선택하신 사용자에게 새로운 권한이 부여 되었습니다.');
				me.onView();
			},
			failure: function () {
				Ext.Msg.alert('알림', replaceLocale('사용자 권한 복사중에 문제가 발생하였습니다.') + '<br><br>' + replaceLocale('계속 문제가 발생할 경우 관리자에게 문의하세요.'));
				return;
			}
		});
	}
});