/***************************************************************************
 * 프로그램명 : 기준정보>자재관리>자재분류 등록 
 * 파  일  명 : WCO311_CT.js
 * 작  성  자 : 김기형
 * 작  성  일 : 2018.10.22
 * 수정이력 
 *    1. 2018.10.22
 *       - 수정자   : 김기형
 *       - 수정내역 : 

 * 설      명 : 자재별 분류를 등록하는 controller
 ***************************************************************************/

Ext.define('iPlusERP.controller.CO.WCO310.WCO311_CT', {
	extend: 'Ext.app.ViewController',

    alias: 'controller.WCO311_CT',
    
    rSelect01: 0,
    rSelect02: 0,
    rSelect03: 0,
	
	init: function() {
		this.control(
			{
				'WCO311_VW': {

				},
				'WCO311_VW grid': {
					select: this.onSelect
				},
				'WCO311_VW button': {
					click: this.onBtnClick
				}
			}
		);
		
		this.onView();
	},

	onView: function() {
		var me = this;
		
		me.onView_ITEM_KIND1(); // 대분류 조회
		me.onView_ITEM_ALL(); // 전체 내역
	},
	
	onReg: function() {
		var me = this;
		
		var isThare = false;

		var grid = this.getView().down('#grid_ITEM_KIND1');
		var store = grid.getStore();
		
		for (var i=0; i<store.getCount(); i++) {
			var record = store.getAt(i);

			if (record.get('ITEM_KIND_NAME1').trim() == '') {
//				onCellEditFocus2(i, 1, grid);
				return;
			}
			
			if (record.dirty) {
				record.set('OPMAN_CODE', gUserId);
				record.set('IUD', 'IU');
			}
		}
		
		var modifiedRecords = store.getModifiedRecords(); //수정여부 확인
		var removedRecords = store.getRemovedRecords(); //삭제여부 확인    
		if(modifiedRecords.length == 0 && removedRecords.length == 0){   
			me.onReg_ITEM_KINDE2('1');      
			return ;
		}

		store.sync({
			success: function() {
				me.onReg_ITEM_KINDE2('2');
			},
			callback: function() {
				store.reload();
			}
		});
	},
	
	onReg_ITEM_KINDE2: function(gubun) {
		var me = this;
		
		var grid = this.getView().down('#grid_ITEM_KIND2');
		var store = grid.getStore();
		
		for (var i=0; i<store.getCount(); i++) {
			var record = store.getAt(i);
			
			if (record.get('ITEM_KIND_NAME2').trim() == '') {
//				onCellEditFocus2(i, 1, grid);
				return;
			}
			
			if (record.dirty) {
				record.set('OPMAN_CODE', gUserId);
				record.set('IUD', 'IU');
			}
		}
		
		var modifiedRecords = store.getModifiedRecords(); //수정여부 확인
		var removedRecords = store.getRemovedRecords(); //삭제여부 확인    
		if(modifiedRecords.length == 0 && removedRecords.length == 0){   
			if (gubun == '1') {
				me.onReg_ITEM_KINDE3('1'); 
			} else if (gubun == '2') {
				me.onReg_ITEM_KINDE3('2'); 
			} 
			return ;
		}

		store.sync({
			success: function() {
				me.onReg_ITEM_KINDE3('2');
			},
			callback: function() {
				store.reload();
			}
		});
	},
	
	onReg_ITEM_KINDE3: function(gubun) {
		var me = this;
		
		var grid = this.getView().down('#grid_ITEM_KIND3');
		var store = grid.getStore();
		
		for (var i=0; i<store.getCount(); i++) {
			var record = store.getAt(i);
			
			if (record.get('ITEM_KIND_NAME3').trim() == '') {
//				onCellEditFocus2(i, 1, grid);
				return;
			}
			
			if (record.dirty) {
				record.set('OPMAN_CODE', gUserId);
				record.set('IUD', 'IU');
			}
		}
		
		var modifiedRecords = store.getModifiedRecords(); //수정여부 확인
		var removedRecords = store.getRemovedRecords(); //삭제여부 확인    
		if(modifiedRecords.length == 0 && removedRecords.length == 0){   
			if (gubun == '1') {
				Ext.Msg.alert('알림', '변경된 내역이 없습니다.');  
			} else {
				showToast('알림', '저장하였습니다.');
			}
			return ;
		}

		store.sync({
			success: function() {
				showToast('알림', '저장하였습니다.');
			},
			callback: function() {
				store.reload();
			}
		});
	},
	
	onView_ITEM_KIND1: function() {
		var me = this;
		
		var grid = this.getView().down('#grid_ITEM_KIND1');
		var store = this.getViewModel().getStore('gridStore_ITEM_KIND1');
		store.load({
			callback: function(recrods, op, success) {
				if (success) {
					
					grid.getView().refresh();
					grid.getSelectionModel().select(me.rSelect01);
				}
			}
		});
	},
	
	onView_ITEM_KIND2: function(record) {
		var me = this;
		
		var grid = this.getView().down('#grid_ITEM_KIND2');
		var store = this.getViewModel().getStore('gridStore_ITEM_KIND2');
		store.load({
			params: {
				ITEM_KIND1: (record) ? record.get('ITEM_KIND1') : ''
			},
			callback: function(records, op, success) {
				if (success) {
					if (records.length == 0) {
						me.onView_ITEM_KIND3();
						me.rSelect02 = 0;

						me.getView().down('#BtnAdd03').setDisabled(true);
						me.getView().down('#BtnDelete03').setDisabled(true);
						return;
					}
					
					grid.getView().refresh();
					grid.getSelectionModel().select(me.rSelect02);
				}
			}
		});
	},
	
	onView_ITEM_KIND3: function(record) {
		var me = this;
		
		var grid = this.getView().down('#grid_ITEM_KIND3');
		var store = this.getViewModel().getStore('gridStore_ITEM_KIND3');
		store.load({
			params: {
				ITEM_KIND1: (record) ? record.get('ITEM_KIND1') : '',
				ITEM_KIND2: (record) ? record.get('ITEM_KIND2') : ''
			},
			callback: function(records, op, success) {
				if (success) {
					if (records.length == 0) {
						return;
					}
					
					grid.getView().refresh();
					grid.getSelectionModel().select(me.rSelect03);
				}
			}
		});
	},
	
	onView_ITEM_ALL: function() {
		var me = this;
		
		var grid = this.getView().down('#grid_ITEM_ALL');
		var store = this.getViewModel().getStore('gridStore_ITEM_ALL');
		store.load({
			callback: function(recrods, op, success) {
				if (success) {
					grid.getView().refresh();
				}
			}
		});
	},
	
	onSelect: function(rowModel, record, index, eOpts) {
		var me = this;
		
		var grid = rowModel.view.grid;

		if (grid.itemId == 'grid_ITEM_KIND1') {
			if (record.get('ITEM_KIND1').trim() == '') {
				me.getView().down('#BtnAdd02').setDisabled(true);
				me.getView().down('#BtnDelete02').setDisabled(true);
			} else {
				me.getView().down('#BtnAdd02').setDisabled(false);
				me.getView().down('#BtnDelete02').setDisabled(false);
			}
			
			me.rSelect01 = index;
			me.onView_ITEM_KIND2(record);
		} else if (grid.itemId == 'grid_ITEM_KIND2') {
			if (record.get('ITEM_KIND2').trim() == '') {
				me.getView().down('#BtnAdd03').setDisabled(true);
				me.getView().down('#BtnDelete03').setDisabled(true);
			} else {
				me.getView().down('#BtnAdd03').setDisabled(false);
				me.getView().down('#BtnDelete03').setDisabled(false);
			}
			
			me.rSelect02 = index;
			me.onView_ITEM_KIND3(record);
		} else if (grid.itemId == 'grid_ITEM_KIND3') {
			me.rSelect03 = index;
		}
	},
	
	onBtnClick: function(btn) {
		var me = this;
		
		switch (btn.itemId) {
			case 'BtnAdd01': {
				me.onBtnAdd01(btn);
				break;
			}
			case 'BtnDelete01': {
				me.onBtnDelete(btn);
				break;
			}
			case 'BtnAdd02': {
				me.onBtnAdd02(btn);
				break;
			}
			case 'BtnDelete02': {
				me.onBtnDelete(btn);
				break;
			}
			case 'BtnAdd03': {
				me.onBtnAdd03(btn);
				break;
			}
			case 'BtnDelete03': {
				me.onBtnDelete(btn);
				break;
			}
		}
	},
	
	onBtnAdd01 : function(btn){
		var me = this;

		var grid_01 = btn.up('grid');
		var store_01 = grid_01.getStore();

		var record = {
			ITEM_GBN: 'B',
			ITEM_KIND1: '',
			ITEM_KIND_NAME1: '',
			OPMAN_CODE: gUserId,
			IUD : 'IU'
		}
		
		store_01.add(record);
	},
	
	onBtnAdd02 : function(btn){
		var me = this;

		var grid_02 = btn.up('grid');
		var store_02 = grid_02.getStore();
		
		var grid_01 = me.getView().down('#grid_ITEM_KIND1');
		var sm = grid_01.getSelectionModel().getSelection()[0];	
		
		if (!sm) {
			Ext.Msg.alert('알림', '대분류를 선택하세요.');
			return;
		}

		var record = {
			ITEM_GBN: 'B',
			ITEM_KIND1: sm.get('ITEM_KIND1'),
			ITEM_KIND2: '',
			ITEM_KIND_NAME2: '',
			OPMAN_CODE: gUserId,
			IUD : 'IU'
		}
		store_02.add(record);
	},
	
	onBtnAdd03 : function(btn){
		var me = this;

		var grid_03 = btn.up('grid');
		var store_03 = grid_03.getStore();
		
		var grid_02 = me.getView().down('#grid_ITEM_KIND2');
		var sm = grid_02.getSelectionModel().getSelection()[0];	
		
		if (!sm) {
			Ext.Msg.alert('알림', '중분류를 선택하세요.');
			return;
		}

		var record = {
			ITEM_GBN: 'B',
			ITEM_KIND1: sm.get('ITEM_KIND1'),
			ITEM_KIND2: sm.get('ITEM_KIND2'),
			ITEM_KIND3: '',
			ITEM_KIND_NAME3: '',
			OPMAN_CODE: gUserId,
			IUD : 'IU'
		}
		store_03.add(record);
		
	},
	
	onBtnDelete: function(btn) {
		var me = this;
		
		var grid = btn.up('grid');
		var sm = grid.getSelectionModel().getSelection()[0];
		var store = grid.getStore();
		
		if (sm) {
			Ext.MessageBox.show({
				title:'알림',
				msg: '정말로 삭제하시겠습니까?',
				buttons: Ext.Msg.YESNO,
				icon: Ext.MessageBox.WARNING, 
				buttonText:{ 
					yes: '예(Y)', 
					no: '아니요(N)' 
				},
				fn: function(btn){
					if (btn == 'yes'){
						sm.set('OPMAN_CODE', gUserId);
						sm.set('IUD', 'D');
						store.remove(sm);
					    
					    store.sync({
					    	success: function() {
					    		showToast('알림', '삭제 하였습니다.');
					    	},
					    	callback: function() {
					    		store.reload();
					    	}
					    });
					}
				}
			});
		}
	}
});