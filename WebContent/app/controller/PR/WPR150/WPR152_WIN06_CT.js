/***************************************************************************
 * 프로그램명 : 생산관리>자산관리>자산등록 설치장소 도움화면
 * 파  일  명 : WPR152_WIN06_CT.js
 * 작  성  자 : 손다연
 * 작  성  일 : 2020.03.04
 * 수정이력 
 *    1. 2020.03.04
 *       - 수정자   : 손다연
 *       - 수정내역 : 

 * 설      명 : 생산관리>자산관리>자산등록 설치장소 도움화면 controller
 ***************************************************************************/

Ext.define('iPlusERP.controller.PR.WPR150.WPR152_WIN06_CT', {
	extend: 'Ext.app.ViewController',

	alias: 'controller.WPR152_WIN06_CT',

	pCtrl: false, 		// 부모 컨트롤
	pLocation: false,	// field
	pParam1: false,		// 
	pParam2: false,		// 
	pParam3: false,		// 

	rSelect01: 0,
	rSelect02: 0,
	rSelect03: 0,

	init: function () {
		this.control(
			{
				'WPR152_WIN06 grid': {
					select: this.onSelect
				},
				'WPR152_WIN06 #grid_03': {
					itemdblclick: this.onItemDblClick
				},
				'WPR152_WIN06 button': {
					click: this.onBtnClick
				}
			}
		);
	},

	// 조회버튼 클릭
	onView: function () {
		var me = this;

		me.onView_grid01();
	},

	onView_grid01: function () {
		var me = this,
			grid = me.getView().down('#grid_01'),
			store = me.getViewModel().getStore('gridStore_01');

		store.load({
			callback: function (records, op, success) {
				if (success) {
					if (records.length > 0) {
						grid.getSelectionModel().select(me.rSelect01);
					}
				}
			}
		});
	},

	onView_grid02: function (parent) {
		var me = this,
			grid = me.getView().down('#grid_02'),
			store = me.getViewModel().getStore('gridStore_02');

		store.load({
			params: {
				SETUP_PLACE_KIND1: (parent) ? parent.get('SETUP_PLACE_KIND1') : ''
			},
			callback: function (records, op, success) {
				if (success) {
					if (records.length > 0) {
						grid.getSelectionModel().select(me.rSelect02);
					} else {
						me.onView_grid03();
						me.rSelect02 = 0;
						me.getView().down('#btn_addRow03').setDisabled(true);
					}
				}
			}
		});
	},

	onView_grid03: function (parent) {
		var me = this,
			grid = me.getView().down('#grid_03'),
			store = me.getViewModel().getStore('gridStore_03');

		store.load({
			params: {
				SETUP_PLACE_KIND1: (parent) ? parent.get('SETUP_PLACE_KIND1') : '',
				SETUP_PLACE_KIND2: (parent) ? parent.get('SETUP_PLACE_KIND2') : ''
			},
			callback: function (records, op, success) {
				if (success) {
					if (records.length > 0) {
						grid.getSelectionModel().select(me.rSelect03);
					}
				}
			}
		});
	},

	onSelect: function (rowModel, record, index, eOpts) {
		var me = this,
			grid = rowModel.view.grid;

		switch (grid.itemId) {
			case 'grid_01': {
				bool = (record.get('SETUP_PLACE_KIND1') == '') ? true : false;

				me.getView().down('#btn_addRow02').setDisabled(bool);
				me.rSelect01 = index;
				me.onView_grid02(record);
				break;
			}
			case 'grid_02': {
				bool = (record.get('SETUP_PLACE_KIND2') == '') ? true : false;

				me.getView().down('#btn_addRow03').setDisabled(bool);
				me.rSelect02 = index;
				me.onView_grid03(record);
				break;
			}
			case 'grid_03': {
				me.rSelect03 = index;
				break;
			}
		}
	},

	onAddRow01: function (btn) {
		var me = this,
			grid = btn.up('grid'),
			store = grid.getStore(),
			new_record = {
				SETUP_PLACE_KIND1: '',
				SETUP_PLACE_NAME1: '',
				VIEW_SEQ: '0',
				DELETE_FLAG: '0',
				IUD: 'IU',
				OPMAN_CODE: gUserId
			};

		store.add(new_record);
	},

	onAddRow02: function (btn) {
		var me = this,
			grid = btn.up('grid'),
			store = grid.getStore(),
			sm = me.getView().down('#grid_01').getSelectionModel().getSelection()[0],
			new_record;

		if (!sm) {
			Ext.Msg.alert('알림', '대분류를 선택하세요.');
			return;
		}

		new_record = {
			SETUP_PLACE_KIND1: sm.get('SETUP_PLACE_KIND1'),
			SETUP_PLACE_KIND2: '',
			SETUP_PLACE_NAME2: '',
			VIEW_SEQ: '0',
			DELETE_FLAG: '0',
			IUD: 'IU',
			OPMAN_CODE: gUserId
		};

		store.add(new_record);
	},

	onAddRow03: function (btn) {
		var me = this,
			grid = btn.up('grid'),
			store = grid.getStore(),
			sm = me.getView().down('#grid_02').getSelectionModel().getSelection()[0],
			new_record;

		if (!sm) {
			Ext.Msg.alert('알림', '중분류를 선택하세요.');
			return;
		}

		new_record = {
			SETUP_PLACE_KIND1: sm.get('SETUP_PLACE_KIND1'),
			SETUP_PLACE_KIND2: sm.get('SETUP_PLACE_KIND2'),
			SETUP_PLACE_KIND3: '',
			SETUP_PLACE_NAME3: '',
			VIEW_SEQ: '0',
			DELETE_FLAG: '0',
			IUD: 'IU',
			OPMAN_CODE: gUserId
		};

		store.add(new_record);
	},

	onDeleteRow: function (grid, rowIndex, colIndex, item, e, record, row) {
		var me = this,
			store = grid.getStore(),
			sm, cust_msg;

		grid.getSelectionModel().select(rowIndex);
		sm = grid.getSelectionModel().getSelection()[0];

		if (grid.itemId == 'grid_01' || grid.itemId == 'grid_02') {
			cust_msg = '하위 설치장소 항목들도 함께 삭제됩니다.<br>정말 삭제하시겠습니까?';
		} else if (grid.itemId == 'grid_03') {
			cust_msg = '정말 삭제하시겠습니까?';
		}

		Ext.MessageBox.show({
			title: '알림',
			msg: cust_msg,
			buttons: Ext.Msg.YESNO,
			icon: Ext.MessageBox.INFO,
			buttonText: {
				yes: '예(Yes)',
				no: '아니요(No)'
			},
			fn: function (btn) {
				if (btn == 'yes') {
					sm.set('IUD', 'D');
					sm.set('DELETE_FLAG', '1');
					sm.set('OPMAN_CODE', gUserId);
					store.remove(sm);

					store.sync({
						success: function () {
							showToast('알림', '설치장소(대분류)가 삭제 되었습니다.');
							me.onView_grid01();
						},
						failure: function (error) {
							Ext.Msg.alert('알림', '설치장소(대분류) 항목을 삭제하는데 실패 하였습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.');
							return;
						}
					});
				}
			}
		});
	},

	onModifiedCheck: function (gridId) {
		var me = this,
			grid = me.getView().down('#' + gridId),
			store = grid.getStore(),
			modifiedRecords = store.getModifiedRecords(),
			removedRecords = store.getRemovedRecords();

		if (modifiedRecords.length == 0 && removedRecords.length == 0) {
			return false;
		}

		return true;
	},

	onReg: function () {
		var me = this,
			grid = me.getView().down('#grid_01'),
			store = grid.getStore(),
			i, rec;

		for (i = 0; i < store.getCount(); i++) {
			rec = store.getAt(i);

			if (rec.get('SETUP_PLACE_NAME1').trim() == '') {
				onCellEditFocus2(i, 'SETUP_PLACE_NAME1', grid);
				return;
			}

			if (rec.dirty) {
				rec.set('OPMAN_CODE', gUserId);
				rec.set('IUD', 'IU');
			}
		}

		if (!me.onModifiedCheck('grid_01')) {
			me.onReg_grid02('1');
			return;
		}

		store.sync({
			success: function () {
				me.onReg_grid02('2');
				store.reload();
			}
		});
	},

	onReg_grid02: function (gubun) {
		var me = this,
			grid = me.getView().down('#grid_02'),
			store = grid.getStore(),
			i, rec;

		for (i = 0; i < store.getCount(); i++) {
			rec = store.getAt(i);

			if (rec.get('SETUP_PLACE_NAME2').trim() == '') {
				onCellEditFocus2(i, 'SETUP_PLACE_NAME2', grid);
				return;
			}

			if (rec.dirty) {
				rec.set('OPMAN_CODE', gUserId);
				rec.set('IUD', 'IU');
			}
		}

		if (!me.onModifiedCheck('grid_02')) {
			me.onReg_grid03(gubun);
			return;
		}

		store.sync({
			success: function () {
				me.onReg_grid03('2');
				store.reload();
			}
		});
	},

	onReg_grid03: function (gubun) {
		var me = this,
			grid = me.getView().down('#grid_03'),
			store = grid.getStore(),
			i, rec;

		for (i = 0; i < store.getCount(); i++) {
			rec = store.getAt(i);

			if (rec.get('SETUP_PLACE_NAME3').trim() == '') {
				onCellEditFocus2(i, 'SETUP_PLACE_NAME3', grid);
				return;
			}

			if (rec.dirty) {
				rec.set('OPMAN_CODE', gUserId);
				rec.set('IUD', 'IU');
			}
		}

		if (!me.onModifiedCheck('grid_03')) {
			if (gubun == '1') {
				Ext.Msg.alert('알림', '변경된 내역이 없습니다.');
			} else {
				showToast('알림', '저장 하였습니다.');
			}
			return;
		}

		store.sync({
			success: function () {
				showToast('알림', '저장 하였습니다.');
				store.reload();
			}
		});
	},

	onBtnClick: function (btn) {
		var me = this;

		switch (btn.itemId) {
			case 'btn_addRow01': {
				me.onAddRow01(btn);
				break;
			}
			case 'btn_addRow02': {
				me.onAddRow02(btn);
				break;
			}
			case 'btn_addRow03': {
				me.onAddRow03(btn);
				break;
			}
			case 'onApply': {
				me.onApply();
				break;
			}
			case 'onReg': {
				me.onReg();
				break;
			}
			case 'onClose': {
				me.onClose();
				break;
			}
		}
	},

	onItemDblClick: function (view, record, item, index, e) {
		var me = this;

		me.pCtrl.onSet_SETUP_PLACE(me.pLocation, record);
		me.getView().close();
	},

	onApply: function () {
		const me = this,
			grid = me.getView().down('#grid_03');

		let sm = grid.getSelectionModel().getSelection()[0];

		if (!sm) {
			Ext.Msg.alert('알림', '소분류를 선택하세요.');
			return;
		}

		me.pCtrl.onSet_SETUP_PLACE(me.pLocation, sm);
		me.getView().close();
	},

	onClose: function () {
		var me = this;

		me.getView().close();
	}
});