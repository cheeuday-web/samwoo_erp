Ext.define('iPlusERP.controller.QC.WQC330.WQC335_WIN01_CT', {
	extend: 'Ext.app.ViewController',

    alias: 'controller.WQC335_WIN01_CT',
    
    pCtrl: false, // 호출한 부모 컨트롤
    pLocation: false, // 호출한 부모에서 뿌려줄 곳
    pSingleFlag: false, // 싱글선택유무
    pParam1: false, // 파라미터1
    pParam2: false, // 파라미터2
    
    rSelect01: 0,
    rSelect02: 0,
    rSelect03: 0,
    
    rINCON_GBN1: '342', //부품군
    rINCON_GBN2: '343', //불량유형
    
	init: function() {
		this.control(
			{
				'WQC335_WIN01': {
					show: this.onShow
				},
				'WQC335_WIN01 grid': {
					select: this.onSelect
				},
				'WQC335_WIN01 #grid_INCON_GBN2': {
					itemdblclick: this.onItemDblClick
				},
				'WQC335_WIN01 button': {
					click: this.onBtn_Click
				},
				'WQC335_WIN01 #onReg': {
					click: this.onReg
				},
				'WQC335_WIN01 #onClose': {
					click: this.onClose
				}
			}
		);
	},
	
	onShow: function() {
		var me = this;
		
		me.onView_ITEM_KIND1(); // 대분류 조회
	},
	
	onView_ITEM_KIND1: function() {
		var me = this;
		
		var grid = me.getView().down('#grid_INCON_GBN1');
		var store01 = me.getViewModel().getStore('gridStore_INCON_GBN1');
		var store02 = me.getViewModel().getStore('gridStore_INCON_GBN2');
		store01.load({
			params: {
				CODE_ID1: me.rINCON_GBN1
			},
			callback: function(records, op, success) {
				if (success) {
					if (records.length == 0) {
						me.getView().down('#BtnAdd02').setDisabled(true);
						
						if (store02.getCount() != 0) {
							store02.removeAll();
						}
						return;
					}
					
					grid.getView().refresh();
					grid.getSelectionModel().select(me.rSelect01);
				}
			}
		});
	},
	
	onView_ITEM_KIND2: function(record) {
		var me = this;
		
		var grid = this.getView().down('#grid_INCON_GBN2');
		var store = this.getViewModel().getStore('gridStore_INCON_GBN2');
		store.load({
			params: {
				CODE_ID1: me.rINCON_GBN2,
				UP_LEVEL_CODE: (record) ? record.get('CODE_ID2') : ''
			},
			callback: function(records, op, success) {
				if (success) {
					if (records.length == 0) {
						me.rSelect02 = 0;
						return;
					}
					
					grid.getView().refresh();
					grid.getSelectionModel().select(me.rSelect02);
				}
			}
		});
	},
	
	onSelect: function(rowModel, record, index, eOpts) {
		var me = this;
		
		var grid = rowModel.view.grid;

		if (grid.itemId == 'grid_INCON_GBN1') {
			if (record.get('CODE_ID2').trim() == '') {
				me.getView().down('#BtnAdd02').setDisabled(true);
			} else {
				me.getView().down('#BtnAdd02').setDisabled(false);
			}
			
			me.rSelect01 = index;
			me.onView_ITEM_KIND2(record);
		} else if (grid.itemId == 'grid_INCON_GBN2') {
			me.rSelect02 = index;
		}
	},
	
	onItemDblClick: function(dv, record, item, index, e) {
		var me = this;
		var parentRecord = me.getView().down('#grid_INCON_GBN1').getSelectionModel().getSelection()[0];
		
		me.pCtrl.onSet_Work(me.pLocation, parentRecord, record);
		me.getView().close();	
	},
	
	onReg: function() {
		var me = this;
		
		var isThare = false;

		var grid = this.getView().down('#grid_INCON_GBN1');
		var store = grid.getStore();
		
		for (var i=0; i<store.getCount(); i++) {
			var record = store.getAt(i);
			
			if (record.get('CODE_NAME').trim() == '') {
				showToast('알림', '부품군의 이름을 입력하세요.');
				onCellEditFocus2(i, 'CODE_NAME', grid);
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
			me.onReg_INCON_GBN2('2');      
			return ;
		}

		store.sync({
			success: function() {
				me.onReg_INCON_GBN2('1');
				store.reload();
			},
			callback: function() {
			}
		});
	},
	
	onReg_INCON_GBN2: function(msgFlag) {
		var me = this;
		
		var grid = this.getView().down('#grid_INCON_GBN2');
		var store = grid.getStore();
		
		for (var i=0; i<store.getCount(); i++) {
			var record = store.getAt(i);
			
			if (record.get('CODE_NAME').trim() == '') {
				showToast('알림', '불량유형의 이름을 입력하세요.');
				onCellEditFocus2(i, 'CODE_NAME', grid);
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
			
			if (msgFlag == '2') {
				Ext.Msg.alert('알림', '변경된 내역이 없습니다.')
				return ;
			} else {
				Ext.Msg.alert('알림', '저장하였습니다.')
				return ;
			}
		}
		
		store.sync({
			success: function() {
				Ext.Msg.alert('알림', '저장하였습니다.')
				store.reload();
			},
			callback: function() {
			}
		});		
	},
	
	onClose: function() {
		var me = this;
		
		me.getView().close();
	},
	
	onBtn_Click: function(btn) {
		var me = this;
		
		switch (btn.itemId) {
			case 'BtnAdd01': {
				me.onBtnAdd01(btn);
				break;
			}
			case 'BtnAdd02': {
				me.onBtnAdd02(btn);
				break;
			}
		}
	},
	
	onBtnAdd01 : function(btn){
		var me = this;

		var grid = btn.up('grid');
		var store = grid.getStore();
		var sm = grid.getSelectionModel().getSelection()[0];	

		var record = {
			CODE_ID1: me.rINCON_GBN1,
			CODE_ID2: '',
			CODE_NAME: '',
			OPMAN_CODE: gUserId,
			IUD : 'IU'
		}
		
		store.add(record);
		onCellEditFocus2(store.getCount()-1, 'CODE_NAME', grid);
	},
	
	onBtnAdd02 : function(btn){
		var me = this;

		var grid_02 = btn.up('grid');
		var store_02 = grid_02.getStore();
		
		var grid_01 = me.getView().down('#grid_INCON_GBN1');
		var sm = grid_01.getSelectionModel().getSelection()[0];	
		
		if (!sm) {
			Ext.Msg.alert('알림', '부품군을 선택하세요.');
			return;
		}

		var record = {
			UP_LEVEL_CODE: sm.get('CODE_ID2'),
			CODE_ID1: me.rINCON_GBN2,
			CODE_ID2: '',
			CODE_NAME: '',
			OPMAN_CODE: gUserId,
			IUD : 'IU'
		}
		
		store_02.add(record);
		onCellEditFocus2(store_02.getCount()-1, 'CODE_NAME', grid_02);
	},
	
	onCodeRemove: function(grid, rowIndex, colIndex) {
		var me = this;
		
		grid.getSelectionModel().select(rowIndex);
		
		var sm = grid.getStore().getAt(rowIndex);
        
		var store = grid.getStore();

		if (sm) {
			Ext.MessageBox.show({
				title:'알림',
				msg: '선택하신 항목을 삭제하시겠습니까?',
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
						
						me.onReg();
					}
				}
			});
		}
	}
});