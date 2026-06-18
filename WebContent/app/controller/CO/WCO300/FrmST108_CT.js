Ext.define('iPlusERP.controller.CO.WCO300.FrmST108_CT', {
	extend: 'Ext.app.ViewController',

	alias: 'controller.FrmST108_CT',

	rSelect: 0,
	rGroupCode: '',

	init: function () {
		this.control(
			{
				'FrmST108': {

				},
				'FrmST108 grid': {
					select: this.onSelect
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
					}

					// 조회 관련 버튼 권한을 부여
					if (records[0].get('DEFAULT_CHECK02_FLAG') == '1' && records[0].get('DEFAULT_CHECK02') == '1') {
						me.getView().down('#onView').setHidden(false);
					}

					// 저장 관련 버튼 권한을 부여
					if (records[0].get('DEFAULT_CHECK03_FLAG') == '1' && records[0].get('DEFAULT_CHECK03') == '1') {
						me.getView().down('#onReg').setHidden(false);
						me.getView().down('#btn_AddUsers').setHidden(false);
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

	onView: function () {
		var me = this;

		me.onGridView_01(); // 권한 그룹 리스트
	},

	onGridView_01: function () {
		var me = this;

		var grid = this.getView().down('#grid_Group');
		var store = this.getViewModel().getStore('store_01');
		store.load({
			callback: function (records, op, success) {
				if (success) {
					if (records.length == 0) {
						return;
					}

					grid.getSelectionModel().select(me.rSelect);
				}
			}
		});
	},

	onSelect: function (grid, record, index, eOpts) {
		var me = this;

		if (grid.view.ownerGrid.itemId == 'grid_Group') {
			me.rSelect = index;

			me.rGroupCode = record.get('GROUP_CODE');

			me.onGridView_02(me.rGroupCode);
		}
	},

	onGridView_02: function (groupCode) {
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

	onReg: function () {
		var me = this;

		var grid = me.getView().down('#grid_GroupInUser');
		var store = grid.getStore();

		var modifiedRecords = store.getModifiedRecords(); //수정여부 확인
		var removedRecords = store.getRemovedRecords(); //삭제여부 확인    
		if (modifiedRecords.length == 0 && removedRecords.length == 0) {
			Ext.Msg.alert(replaceLocale('알림'), replaceLocale('변경된 내역이 없습니다.'));
			return;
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

	onChange: function (field, value) {
		var me = this;

		var grid = field.up('grid');
		var store = grid.getStore();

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

	onBtn_AddUser: function (btn) {
		var me = this;

		if (me.rGroupCode == '') {
			return;
		}

		var win = Ext.create('iPlusERP.view.common.window.AddUsers');
		win.show();
		win.getController().pCtrl = me;
		win.getController().pLocation = btn.up('grid');
	},

	onSetMultiUser: function (grid, pStore) {
		var me = this;

		var store = grid.getStore();

		let arraysItems = [];
		pStore.each(function (record, index) {
			const findRecord = store.findRecord('EMPLOYEE_NO', record.get('EMPLOYEE_NO'));
			if (!findRecord) {
				record.set('GROUP_CODE', me.rGroupCode);
				record.set('OPMAN_CODE', gUserId);
				record.set('IUD', 'IU');

				arraysItems.push(record.copy(null));
			}
		});

		store.add(arraysItems);
		store.sync({
			success: function () {
				showToast(replaceLocale('알림'), replaceLocale('사용자을 추가 하였습니다.'));
				store.reload();
			},
			callback: function () {
			}
		});
	},

	onUserRemove: function (grid, rowIndex, colIndex) {
		var me = this;

		grid.getSelectionModel().select(rowIndex);

		var sm = grid.getSelectionModel().getSelection()[0];

		var store = grid.getStore();

		if (sm) {
			sm.set('OPMAN_CODE', gUserId);
			sm.set('IUD', 'D');
			store.remove(sm);
		}
	}
});