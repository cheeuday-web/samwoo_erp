/***************************************************************************
 * 프로그램명 : 생산관리>자산관리>자산등록 점검이력 탭 점검항목설정 도움화면
 * 파  일  명 : WPR156_WIN01_CT.js
 * 작  성  자 : 손다연
 * 작  성  일 : 2020.02.27
 * 수정이력 
 *    1. 2020.02.27
 *       - 수정자   : 손다연
 *       - 수정내역 : 

 * 설      명 : 자산등록 점검이력 탭 점검항목설정 도움화면 controller
 ***************************************************************************/

Ext.define('iPlusERP.controller.PR.WPR150.WPR156_WIN01_CT', {
	extend: 'Ext.app.ViewController',

    alias: 'controller.WPR156_WIN01_CT',
    
    pCtrl: false, 		// 부모 컨트롤
    pLocation: false,	// field
    pParam1: false,		// 관리코드
    pParam2: false,		// 관리번호
    pParam3: false,		// 품명
    
	init: function() {
		this.control(
			{
				'WPR156_WIN01': {
					show: this.onShow
				},
				'WPR156_WIN01 button': {
					click: this.onBtnClick
				}
			}
		);
	},
	
	onShow: function() {
		var me = this;
		
		me.getView().down('#EQUIP_SYS_CD').setValue(me.pParam1);
		me.getView().down('#EQUIP_CD').setValue(me.pParam2);
		me.getView().down('#EQUIP_NM').setValue(me.pParam3);
	},
	
	// 조회버튼 클릭
	onView: function() {
		var me = this,
			grid = me.getView().down('#grid_01'),
			store = me.getViewModel().getStore('gridStore_01');
		
		store.load({
			params: {
				EQUIP_SYS_CD: me.pParam1
			}
		});
	},
	
	onAddRow: function(btn) {
		var me = this,
			grid = me.getView().down('#grid_01'),
			store = grid.getStore(),
			new_record = {
				EQUIP_SYS_CD: me.pParam1,
				COL_SEQ: '',
				INSPECT_SCOPE: '',
				INSPECT_NAME: '',
				DELETE_FLAG: '0',
				VIEW_SEQ: '',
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
			i, rec, select_cnt = 0;
		
		if (store.getCount() < 1) {
			Ext.Msg.alert('알림', '삭제할 대상이 없습니다.');
			return;
		}
		
		for (i=0; i<store.getCount(); i++) {
			rec = store.getAt(i);
			
			if (rec.get('SELECT_FLAG')) {
				select_cnt += 1;
				
				rec.set('DELETE_FLAG', '1');
				rec.set('OPMAN_CODE', gUserId);
				rec.set('IUD', 'D');
			}
		}
		
		if (parseInt(select_cnt) == 0) {
			Ext.Msg.alert('알림', '삭제할 대상을 선택하세요.');
		}
		
		store.sync({
			success: function() {
				showToast('알림', '삭제 하였습니다.');
				me.onView();
			},
			failure: function(error) {
				Ext.Msg.alert('알림', '이미지를 등록하는데 문제가 발생 하였습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.');
            	return;
			}
		});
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
			
			if (rec.get('INSPECT_SCOPE') && rec.get('INSPECT_SCOPE').trim() == '') {
				Ext.Msg.alert('알림', '점검부분을 입력하세요.');
				onCellEditFocus2(i, 'INSPECT_SCOPE', grid);
				return;
			}
			
			if (rec.get('INSPECT_NAME') && rec.get('INSPECT_NAME').trim() == '') {
				Ext.Msg.alert('알림', '점검항목을 입력하세요.');
				onCellEditFocus2(i, 'INSPECT_NAME', grid);
				return;
			}
			
			if (rec.dirty) {
				rec.set('SELECT_FLAG', '1');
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
				Ext.Msg.alert('알림', '점검항목을 등록하는데 실패 하였습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.');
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
			case 'btn_onSetting': {
				me.onSetting();
				break;
			}
		}
	},
	
	onSetting: function() {
		var me = this,
			grid = me.getView().down('#grid_01'),
			store = grid.getStore(),
			i, rec, select_cnt = 0;
		
		if (store.getCount() < 1) {
			Ext.Msg.alert('알림', '적용 대상이 없습니다.');
			return;
		}
		
		for (i=0; i<store.getCount(); i++) {
			rec = store.getAt(i);
			
			if (rec.get('SELECT_FLAG')) {
				if (!rec.get('COL_SEQ') || rec.get('COL_SEQ') == '') {
					Ext.Msg.alert('알림', '미등록된 점검항목이 있습니다.<br>저장 후 적용하시기 바랍니다.');
					return;
				}
				select_cnt += 1;
			}
		}
		
		if (parseInt(select_cnt) < 1) {
			Ext.Msg.alert('알림', '선택된 적용 대상이 없습니다.');
			return;
		}
		
		me.pCtrl.onSet_InspectList(store);
		me.getView().close();
		return;
	},
	
//	onCommitChanges: function() {
//		var me = this,
//			grid = me.getView().down('#grid_01'),
//			store = grid.getStore();
//		
//		store.commitChanges();
//	},
//	
//	onBeforeClose: function() {
//		var me = this,
//			modifiedCheck = me.onModifiedCheck();
//		
//		if (modifiedCheck) {
//			Ext.MessageBox.show({
//				title: '알림',
//				msg: '변경된 내역이 있습니다.<br>저장하시겠습니까?',
//				buttons: Ext.Msg.YESNO,
//				icon: Ext.MessageBox.INFO,
//				buttonText: {
//					yes: '예(Yes)',
//					no: '아니요(No)',
//					cancel: '취소(Cancel)'
//				},
//				fn: function(btn) {
//					if (btn == 'yes') {
//						me.onReg();
//					} else if (btn == 'no') {
//						me.onCommitChanges();
//						me.getView().close();
//					}
//				}
//			});
//			return false;
//		} else {
//			me.getView().close();
//		}
//	}
});