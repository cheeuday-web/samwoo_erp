Ext.define('iPlusERP.controller.common.window.FrmSY113_Window_CT', {
	extend: 'Ext.app.ViewController',

	alias: 'controller.FrmSY113_Window_CT',

	pCtrl: false, // 호출한 부모 컨트롤
	pLocation: false, // 호출한 부모에서 뿌려줄 곳
	pSingleFlag: false, // 싱글선택유무
	pParam1: false, // 파라미터1
	pParam2: false, // 파라미터2

	init: function () {
		this.control(
			{
				'FrmSY113_Window': {
					show: this.onShow
				},
				'FrmSY113_Window #onReg': {
					click: this.onReg
				},
				'FrmSY113_Window #onClose': {
					click: this.onClose
				},
				'FrmSY113_Window grid': {
					itemdblclick: this.onItemdblclick,
					cellkeydown: this.onCellKeyDown
				},
				'FrmSY113_Window #tf_Search': {
					change: this.onChange,
					keydown: this.onKeyDown
				},
				'FrmSY113_Window button': {
					click: this.onBtn_Click
				}
			}
		);
	},

	onShow: function () {
		var me = this;

		this.getView().down('#tf_Search').focus(true);
	},

	onView: function () {
		var me = this;

		var grid = me.getView().down('grid');
		var store = me.getViewModel().getStore('store_01');
		store.load({
			params: {
				CODE_ID1: me.pParam1, // 공정코드
				CODE_NAME: me.getView().down('#tf_Search').getValue()
			},
			callback: function (records, op, success) {
				if (success) {
					if (records.length == 0) {
						if (me.getView().down('#tf_Search').getValue().length > 0) {
							me.getView().close();
						}
						return;
					} else if (records.length == 1) {
						if (records[0].get('CODE_NAME') == me.getView().down('#tf_Search').getValue()) {
							me.onItemdblclick(grid, records[0]);
						}
						return;
					}
					grid.getSelectionModel().select(0);
				}
			}
		});
	},

	onItemdblclick: function (view, record, item, index, e, eOpts) {
		var me = this;

		if (record.get('VIEW_SEQ') == 0) {
			Ext.Msg.alert(replaceLocale('알림'), replaceLocale('저장 후 선택하세요.'));
			return;
		}

		me.pCtrl.onSet_GubunText(me.pLocation, record);
		me.getView().close();
	},

	onKeyDown: function (textfield, event, options) {
		var me = this;

		var grid = textfield.up('grid');

		if (event.getKey() == event.ENTER) {
			this.onView();
		} else if (event.getKey() == 40) {
			grid.getView().focusRow(0);
			grid.getSelectionModel().select(0);
		}
	},

	onChange: function (field, value) {
		var me = this;

		var grid = field.up('grid');
		var store = grid.getStore();

		if (value == '') {
			// field.getTrigger('clear').hide();
			me.filterStore(field, value, store);
			lastFilterValue = value;
		} else if (value && value !== lastFilterValue) {
			// field.getTrigger('clear')[(value.length > 0) ? 'show' : 'hide']();
			me.filterStore(field, value, store);
			lastFilterValue = value;
		}
	},

	filterStore: function (field, value, store) {
		var me = this;

		store.clearFilter();
		if (!!value) {
			var filters = [
				new Ext.util.Filter({
					filterFn: function (item) {
						return item.get('CODE_NAME').toLowerCase().indexOf(value.toLowerCase()) > -1;
					}
				})
			];
			store.filter(filters);
		}
	},

	onRenderer_GubunText: function (value, meta, record) {
		var me = this;

		var searchString = me.getView().down('#tf_Search').getValue();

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

		var store = field.up('grid').getStore();
		field.setValue();
		store.clearFilter();
		field.getTrigger('clear').hide();

		me.onView();
	},

	onCellKeyDown: function (grid, td, cellIndex, record, tr, rowIndex, e, eOpts) {
		var me = this;

		if (e.getKey() == e.ENTER) {
			me.onItemdblclick(grid, record);
			grid.getSelectionModel().deselect(rowIndex);
		}
	},

	onReg: function () {
		var me = this;

		var grid = this.getView().down('grid');
		var store = grid.getStore();

		var modifiedRecords = store.getModifiedRecords(); //수정여부 확인
		var removedRecords = store.getRemovedRecords(); //삭제여부 확인    
		if (modifiedRecords.length == 0 && removedRecords.length == 0) {
			Ext.Msg.alert(replaceLocale('알림'), replaceLocale('변경된 내역이 없습니다.'));
			return;
		}

		for (var i = 0; i < store.getCount(); i++) {
			var record = store.getAt(i);

			if (!record.get('CODE_NAME')) {
				onCellEditFocus2(i, 'CODE_NAME', grid);
				return;
			}

			if (record.dirty) {
				record.set('EMPLOYEE_NO', gUserId);
				record.set('IUD', !record.get('IUD') ? 'IU' : 'D');
			}
		}

		store.sync({
			success: function () {
				showToast(replaceLocale('알림'), replaceLocale('저장하였습니다.'));
				store.reload();
			},
			callback: function () {
			}
		});
	},

	onClose: function () {
		var me = this;

		me.getView().close();
	},

	onBtn_Click: function (btn) {
		var me = this;

		switch (btn.itemId) {
			case 'btn_Add': {
				me.onBtn_Add(btn); // 항목추가
				break;
			}
		}
	},

	onBtn_Add: function (btn) {
		var me = this;

		me.getView().down('#tf_Search').setValue('');

		var grid = btn.up('grid');
		var store = grid.getStore();

		var maxCode = 0;
		for (var i = 0; i < store.getCount(); i++) {
			var record = store.getAt(i);

			if (maxCode < Number(record.get('CODE_ID2'))) {
				maxCode = Number(record.get('CODE_ID2'))
			}
		}

		var record = {
			CODE_ID1: me.pParam1,
			CODE_ID2: pad(maxCode + 1, 3),
			ORGIN_CODE_ID2: pad(maxCode + 1, 3),
			CODE_NAME_ABBR: '',
			CODE_NAME: '',
			UP_LEVEL_CODE2: '',
			UP_LEVEL_NAME2: '',
			UP_LEVEL_FLAG: '',
			VIEW_SEQ: 0,
			ETC: ''
		}

		store.add(record);
		onCellEditFocus2(store.getCount() - 1, 'CODE_NAME', grid);
	},

	onCodeRemove: function (grid, rowIndex, colIndex) {
		var me = this;

		grid.getSelectionModel().select(rowIndex);

		var sm = grid.getStore().getAt(rowIndex);

		var store = grid.getStore();

		if (sm) {
			Ext.MessageBox.show({
				title: replaceLocale('알림'),
				msg: replaceLocale('선택하신 항목을 삭제하시겠습니까?'),
				buttons: Ext.Msg.YESNO,
				icon: Ext.MessageBox.WARNING,
				buttonText: {
					yes: replaceLocale('예'),
					no: replaceLocale('아니요')
				},
				fn: function (btn) {
					if (btn == 'yes') {
						sm.set('EMPLOYEE_NO', gUserId);
						sm.set('IUD', 'D');
						store.remove(sm);

						me.onReg();
					}
				}
			});
		}
	}
});