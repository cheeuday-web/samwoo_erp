/***************************************************************************
 * 프로그램명 : 생산관리>자산관리>자산등록 중분류 도움화면
 * 파  일  명 : WPR152_WIN08_CT.js
 * 작  성  자 : 손다연
 * 작  성  일 : 2020.02.26
 * 수정이력 
 *    1. 2020.02.26
 *       - 수정자   : 손다연
 *       - 수정내역 : 

 * 설      명 : 자산등록 중분류 도움화면 controller
 ***************************************************************************/

Ext.define('iPlusERP.controller.PR.WPR150.WPR152_WIN08_CT', {
	extend: 'Ext.app.ViewController',

    alias: 'controller.WPR152_WIN08_CT',
    
    pCtrl: false, 		// 부모 컨트롤
    pLocation: false,	// field
    pParam1: false,		// 대분류
    pParam2: false,		// 대분류명
    pParam3: false,		// 중분류
    pParam4: false,		// 중분류명     
	init: function() {
		this.control(
			{
				'WPR152_WIN08 #grid_01': {
					itemdblclick: this.onitemdblclick
				},
				'WPR152_WIN08 button': {
					click: this.onBtnClick
				}
			}
		);
	},
	
	// 조회버튼 클릭
	onView: function() {
		var me = this,
			grid = me.getView().down('#grid_01'),
			store = me.getViewModel().getStore('gridStore_01');
		
		store.load({
			params: {
				ITEM_KIND1: me.pParam1,
				ITEM_KIND2: me.pParam3
			}
		});
	},
	
	onAddRow: function(btn) {
		var me = this,
			grid = me.getView().down('#grid_01'),
			store = grid.getStore(),
			new_record = {
				ITEM_KIND1: me.pParam1,
				ITEM_KIND_NAME1: me.pParam2,
				ITEM_KIND2: me.pParam3,
				ITEM_KIND_NAME2: me.pParam4,
				ITEM_KIND3: '',
				ITEM_KIND_NAME3: '',
				VIEW_SEQ: 0,
				DELETE_FLAG: '0',
				IUD: 'IU',
				OPMAN_CODE: gUserId
			};
		
		store.add(new_record);
		onCellEditFocus2(store.getCount()-1, 2, grid);
	},
	
	onDeleteRow: function(btn) {
		var me = this,
			grid = me.getView().down('#grid_01'),
			store = grid.getStore(),
			sm = grid.getSelectionModel().getSelection()[0];
		
		if (!sm) {
			Ext.Msg.alert('알림', '삭제할 대상을 선택하세요.');
			return;
		}
		
		sm.set('IUD', 'D');
		sm.set('OPMAN_CODE', gUserId);
		store.remove(sm);
	},
	
	onModifiedCheck: function() {
		var me = this,
			grid = me.getView().down('#grid_01'),
			store = grid.getStore(),
			modifiedRecords = store.getModifiedRecords(),
			removedRecords = store.getRemovedRecords();
		
		if (modifiedRecords.length == 0 && removedRecords.length == 0) {
			return false;
		}
		
		return true;
	},
	
	onReg: function() {
		var me = this,
			grid = me.getView().down('#grid_01'),
			store = grid.getStore(),
			modifiedCheck = me.onModifiedCheck(),
			i, rec;
		
		if (!modifiedCheck) {
			Ext.Msg.alert('알림', '변경된 내역이 없습니다.');
			return;
		}
		
		for (i=0; i<store.getCount(); i++) {
			rec = store.getAt(i);
			
			if (rec.get('ITEM_KIND_NAME2') && rec.get('ITEM_KIND_NAME2').trim() == '') {
				Ext.Msg.alert('알림', '중분류 항목명을 입력하세요.');
				onCellEditFocus2(i, 'ITEM_KIND_NAME2', grid);
				return;
			}
			
			if (rec.dirty) {
				rec.set('OPMAN_CODE', gUserId);
				rec.set('IUD', 'IU');
			}
		}
		
		store.sync({
			success: function() {
				showToast('알림', '저장 하였습니다.');
				me.onView();
			},
			failure: function() {
				Ext.Msg.alert('알림', '대분류를 등록하는데 실패 하였습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.');
				return;
			}
		});
	},
	
	onBtnClick: function(btn) {
		var me = this;
		
		switch (btn.itemId) {
			case 'btn_addRow': {
				me.onAddRow(btn);
				break;
			}
			case 'btn_deleteRow': {
				me.onDeleteRow(btn);
				break;
			}
			case 'btn_onReg': {
				me.onReg();
				break;
			}
			case 'btn_onClose': {
				me.onBeforeClose();
				break;
			}
		}
	},
	
	onitemdblclick: function(view, record, item, index, e, eOpts) {
		var me = this;
		
		me.pCtrl.onSet_PopValue(me.pLocation, record);
		me.getView().close();
		return;
	},
	
	onCommitChanges: function() {
		var me = this,
			grid = me.getView().down('#grid_01'),
			store = grid.getStore();
		
		store.commitChanges();
	},
	
	onBeforeClose: function() {
		var me = this,
			modifiedCheck = me.onModifiedCheck();
		
		if (modifiedCheck) {
			Ext.MessageBox.show({
				title: '알림',
				msg: '변경된 내역이 있습니다.<br>저장하시겠습니까?',
				buttons: Ext.Msg.YESNO,
				icon: Ext.MessageBox.INFO,
				buttonText: {
					yes: '예(Yes)',
					no: '아니요(No)',
					cancel: '취소(Cancel)'
				},
				fn: function(btn) {
					if (btn == 'yes') {
						me.onReg();
					} else if (btn == 'no') {
						me.onCommitChanges();
						me.getView().close();
					}
				}
			});
			return false;
		} else {
			me.getView().close();
		}
	}
});