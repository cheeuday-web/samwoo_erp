/***************************************************************************
 * 프로그램명 : 기준정보>제품관리>제품분류 등록 
 * 파  일  명 : WCO301_CT.js
 * 작  성  자 : 김기형
 * 작  성  일 : 2018.10.19
 * 수정이력 
 *    1. 2018.10.19
 *       - 수정자   : 김기형
 *       - 수정내역 : 

 * 설      명 : 제품별 분류를 등록하는 controller
 ***************************************************************************/

Ext.define('iPlusERP.controller.CO.WCO300.WCO301_CT', {
	extend: 'Ext.app.ViewController',

    alias: 'controller.WCO301_CT',
    
    rSelect01: 0,
    rSelect02: 0,
    rSelect03: 0,
	
	init: function() {
		this.control(
			{
				'WCO301': {
					
				},
				'WCO301_VW grid': {
					select: this.onSelect
				},
				'WCO301_VW button': {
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
		console.log('onRe__g');
		var isThare = false;

		var grid = this.getView().down('#grid_ITEM_KIND1');
		var store = grid.getStore();
		
		for (var i=0; i<store.getCount(); i++) {
			var record = store.getAt(i);
			
			if (record.get('ITEM_KIND_NAME1').trim() == '') {
				onCellEditFocus2(i, 1, grid);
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
		console.log('onReg_ITEM_KINDE2__');
		var grid = this.getView().down('#grid_ITEM_KIND2');
		var store = grid.getStore();
		
		for (var i=0; i<store.getCount(); i++) {
			var record = store.getAt(i);
			
			if (record.get('ITEM_KIND_NAME2').trim() == '') {
				onCellEditFocus2(i, 1, grid);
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
		console.log('onReg_ITEM_KINDE3__');
		var grid = this.getView().down('#grid_ITEM_KIND3');
		var store = grid.getStore();
		
		for (var i=0; i<store.getCount(); i++) {
			var record = store.getAt(i);
			
			if (record.get('ITEM_KIND_NAME3').trim() == '') {
				
				return;
			}
			
			if (record.dirty) {
				record.set('OPMAN_CODE', gUserId);
				record.set('IUD', 'IU');
			}
		}
		console.log('onReg_ITEM_KINDE3__1111');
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
				console.log('onReg_ITEM_KINDE3__callback');
				store.reload();
			}
		});
	},
	
	onView_ITEM_KIND1: function() {
		var me = this;
		
		var grid = this.getView().down('#grid_ITEM_KIND1');
		var store = this.getViewModel().getStore('gridStore_ITEM_KIND1');
		store.load({
			callback: function(records, op, success) {
				if (success) {
					
					if (records.length == 0) {
						me.onView_ITEM_KIND2();
						me.rSelect01 = 0;
					}
				}
				
				grid.getView().refresh();
				grid.getSelectionModel().select(me.rSelect01);
			}
		});
	},
	
	onView_ITEM_KIND2: function(record) {
		var me = this;
		console.log('onView_ITEM_KIND2__');
		console.log(record.get('ITEM_KIND1'));
		
		var grid = this.getView().down('#grid_ITEM_KIND2');
//		var store = this.getViewModel().getStore('gridStore_ITEM_KIND2');
		var store = grid.getStore();
		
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
//					
					grid.getView().refresh();
					grid.getSelectionModel().select(me.rSelect02);
				}
			}
		});
	},
	
	onView_ITEM_KIND3: function(record) {
		var me = this;
		
		var grid = this.getView().down('#grid_ITEM_KIND3');
		var store = grid.getStore();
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
			ITEM_GBN: 'A',
			ITEM_KIND1: '',
			ITEM_KIND_NAME1: '',
			OPMAN_CODE: gUserId,
			IUD : 'IU'
		}

		for(var i=0; i<store_01.getCount(); i++){
			
			var rec = store_01.getAt(i);
			if(rec.get('ITEM_KIND1') == ''){
				onCellEditFocusAlert(store_01.getCount()-1, 'ITEM_KIND1', grid_01);
				return;
			}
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
			ITEM_GBN: 'A',
			ITEM_KIND1: sm.get('ITEM_KIND1'),
			ITEM_KIND2: '',
			ITEM_KIND_NAME2: '',
			PROD_RATIO		:	0,
			OPMAN_CODE: gUserId,
			IUD : 'IU'
		}
		store_02.add(record);
//		onCellEditFocus2(store_02.getCount()-1, 1, grid_02);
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
		console.log('onBtnAdd03__');
		console.log(store_03.getCount());

		var record = {
			ITEM_GBN: 'A',
			ITEM_KIND1: sm.get('ITEM_KIND1'),
			ITEM_KIND2: sm.get('ITEM_KIND2'),
			ITEM_KIND3: '',
			ITEM_KIND_NAME3: '',
			OPMAN_CODE: gUserId,
			IUD : 'IU'
		}
		store_03.add(record);
//		onCellEditFocus2(store_03.getCount()-1, 1, grid_03);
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
	},
	
	onRefresh: function(grid) {
		var me = this;
		
		var columns = grid.columns;
	        view = grid.getView();
	        store = grid.getStore();
	        rowCount = store.getCount();
	        column = columns[0];
	        console.log(column);
	        dataIndex = column.dataIndex;
            console.log(dataIndex);
	        
	        spanCell = null;
	        spanCount = null;
	        spanValue = null;
	        columnCount = 2;
	    for (var row = 0; row < rowCount; ++row) {
	          
	            var cell = view.getCellByPosition({ row: row, column: 1 }).dom;
	            record = store.getAt(row);
	            value = record.get(dataIndex);//3m co
	        
	        if (spanValue != value) {
	            if (spanCell !== null) {
	                spanCell.rowSpan = spanCount;
	            }
	            
	            Ext.fly(cell).setStyle('display', '');
	            spanCell = cell;
	            spanCount = 1;
	            spanValue = value;
	        } else {
	            spanCount++;
	            Ext.fly(cell).setStyle('display', 'none');
	        }
	        
	    }
	    
	    if (spanCell !== null) {
	        spanCell.rowSpan = spanCount;
	    }
	}
});