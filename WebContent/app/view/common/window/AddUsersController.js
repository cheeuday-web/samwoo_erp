Ext.define('iPlusERP.view.common.window.AddUsersController', {
	extend: 'Ext.app.ViewController',
	alias: 'controller.AddUsers',

	rTreeRecord: false,
	rGridRecord: false,

	pCtrl: false, // 호출한 부모 컨트롤
	pLocation: false, // 호출한 부모에서 세틸할곳 메인
	pLocationSub: false, 	// 호출한 부모에서 세팅할곳 서브
	pSingleFlag: false, 	// 싱글선택유무
	pOverapFlag: true, 		// 중복가능 true

	init: function () {
		this.control(
			{
				'AddUsers': {
					boxready: 'onBoxReady'
				},
				'AddUsers button': {
					click: 'onBtnClick'
				},
				'AddUsers #treePanelDept': {
					itemclick: 'onItemClickTree'
				},
				'AddUsers #gridMain': {
					cellclick: 'onCellClickUser'
				}
			}
		);
	},

	onBoxReady: function () {
		var me = this;

		if (me.pSingleFlag == '1' || me.pSingleFlag) {
			me.getView().setWidth('40%');
			me.getView().center();
			me.getView().down('#gridMain').down('[dataIndex=SELECT]').setHidden(true);
			me.getView().down('#gridMain').down('[dataIndex=ROW_NUM]').setHidden(true);
			me.getView().down('#gridMain').down('[dataIndex=USER_IMAGE]').setHidden(false);
			me.getView().down('#multiBtn').setHidden(true);
			me.getView().down('#gridSelect').setHidden(true);
			me.getView().down('#btn_Apply').setHidden(true);
		}

		me.onView();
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
		}
	},

	onKeyUp_Search: function (field, event) {
		if (event.getKey() == event.ENTER) {
			this.onViewUserSearch();
		}
	},

	onView: function () {
		var me = this;

		var store = Ext.create('Ext.data.TreeStore', {
			type: 'tree',
			rootVisible: true,
			root: {
				expanded: true,
				glyph: 'f0e8',
				text: gCompanyName
			},
			autoLoad: true,
			proxy: {
				type: 'ajax',
				url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetDepartment',
				reader: {
					type: 'json',
					rootProperty: 'children'
				}
			},
			listeners: {
				load: function (dataStore, rows, bool) {
					me.getView().down('treepanel').setStore(store);
				},
				scope: this
			}
		});
	},

	onItemClickTree: function (view, record, item, index, e, eOpts) {
		var me = this;

		me.rTreeRecord = record;

		me.onViewUser();
	},

	onCellClickUser: function (view, td, cellIndex, record, tr, rowIndex, e, eOpts) {
		var me = this;

		const dataIndex = view.headerCt.getGridColumns()[cellIndex].dataIndex;
		if (dataIndex == 'BASE_NAME') {

			if (me.pSingleFlag == '1' || me.pSingleFlag) {
				me.pCtrl.onSetSingleUser(me.pLocation, record, me.pLocationSub);
				me.getView().close();
			} else {
				const selectStore = me.getViewModel().getStore('gridStoreSelect');

				if (me.pOverapFlag == '1' || me.pOverapFlag) {
					selectStore.add(record.copy(null));
				} else {
					const findRecord = selectStore.findRecord('EMPLOYEE_NO', record.get('EMPLOYEE_NO'), 0, false, false, true);
					if (!findRecord) {
						selectStore.add(record.copy(null));
					}
				}
			}
		}
	},

	onViewUser: function () {
		var me = this;

		const store = me.getViewModel().getStore('gridStoreMain');
		store.load({
			params: {
				DEPARTMENT_CODE: me.rTreeRecord.get('id'),
				SEARCH_NAME: ''
			},
			callback: function (records, op, success) {
				if (success) {

				}
			}
		})
	},

	onViewUserSearch: function () {
		var me = this;

		const store = me.getViewModel().getStore('gridStoreMain');
		store.load({
			params: {
				DEPARTMENT_CODE: 'root',
				SEARCH_NAME: me.getView().down('#tf_Search').getValue()
			},
			callback: function (records, op, success) {
				if (success) {

				}
			}
		})
	},

	onAdd_Users: function (btn) {
		var me = this;

		const store = btn.up('grid').getStore();
		me.pCtrl.onSet_Users(me.pLocation, store);
		me.getView().close();
	},

	onBtn_Right: function (btn) {
		var me = this;

		let isThare = false;

		const mainStore = me.getViewModel().getStore('gridStoreMain');
		const selectStore = me.getViewModel().getStore('gridStoreSelect');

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
					if (!selectStore.findRecord('EMPLOYEE_NO', record.get('EMPLOYEE_NO'), 0, false, false, true)) {
						records.push(record.copy(null));
					}
				}
			}
		});

		selectStore.add(records);
	},

	onBtn_DoubleRight: function (btn) {
		var me = this;

		const mainStore = me.getViewModel().getStore('gridStoreMain');
		const selectStore = me.getViewModel().getStore('gridStoreSelect');

		if (mainStore.getCount() == 0) {
			Ext.Msg.alert(replaceLocale(TITLE_INFO), replaceLocale('대상이 없습니다.'));
			return;
		}

		var records = [];
		mainStore.each(function (record) {
			if (me.pOverapFlag || me.pOverapFlag == '1') {
				records.push(record.copy(null));
			} else {
				if (!selectStore.findRecord('EMPLOYEE_NO', record.get('EMPLOYEE_NO'), 0, false, false, true)) {
					records.push(record.copy(null));
				}
			}
		});

		selectStore.add(records);
	},

	onBtn_Left: function (btn) {
		var me = this;

		var isThare = false;

		const selectStore = me.getViewModel().getStore('gridStoreSelect');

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

		const selectStore = me.getViewModel().getStore('gridStoreSelect');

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

	onBtn_Apply: function (btn) {
		var me = this;

		const store = me.getViewModel().getStore('gridStoreSelect');
		me.pCtrl.onSetMultiUser(me.pLocation, store);
		me.getView().close();
	},

	onClose: function () {
		var me = this;

		me.getView().close();
	},
});