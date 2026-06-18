Ext.define('iPlusERP.controller.common.window.FrmSY104_Window_CT', {
	extend: 'Ext.app.ViewController',

	alias: 'controller.FrmSY104_Window_CT',
	
	rRecord: false,

	init: function() {
		this.control(
			{
				'FrmSY104_Window': {
					onView: 'onView',
					onEmpAdd: 'onEmpAdd'
				},
				'#onReg': {
					click: this.onReg,
					render: function(btn) {
						btn.setDisabled(false);
					}
				},
				'#onClose': {
					click: this.onClose,
					render: function(btn) {
						btn.setDisabled(false);
					}
				}
			}
		);
	},
	
	onView: function(view) {
		var me = this;

		var sm = view.getSelectionModel().getSelection()[0];
		
		me.rRecord = sm;

		me.getView().lookup('field_01').setValue(view.getStore().getAt(0).get('text'));
		me.getView().lookup('field_02').setValue(sm.parentNode.get('text'));
		me.getView().lookup('field_03').setValue(sm.get('text'));
		me.getView().lookup('field_04').setValue(sm.get('viewType'));
		
		var grid = this.getView().down('grid');
		var store = this.getViewModel().getStore('store_02');
		store.load({
			params: {
				MOCODE: sm.get('MOCODE'),
				MYCODE: sm.get('id')
			},
			callback: function(records, operation, success) {
				if (success) {
					if (records.length == 0) {
						return;
					}

					grid.setStore(store);
				}
			}
		});
	},
	
	onReg: function() {
		var me = this;

		var tree = Ext.ComponentQuery.query('Tree')[0];
		var sm = tree.getSelectionModel().getSelection()[0];
		
		var grid = this.getView().down('grid');
		var store = grid.getStore();
		
		var modifiedRecords = store.getModifiedRecords(); //수정여부 확인
		var removedRecords = store.getRemovedRecords(); //삭제여부 확인    
		if(modifiedRecords.length == 0 && removedRecords.length == 0){   
			Ext.Msg.alert('알림', '변경된 내역이 없습니다.');
			return ;
		}
		
		store.each(function(record) {
			if (record.dirty) {
				record.set('MOCODE', sm.get('MOCODE'));
				record.set('MYCODE', sm.get('id'));
				record.set('IUD', 'IU');
				record.set('OPMAN_CODE', gUserId);
			}
		});

		store.sync({
			success: function() {
				showToast('알림', '저장하였습니다.');
			}
		});
	},
	
	onEmpAdd: function(view) {
		var me = this;
		
		var addrManName = ''
		,   addrManCode = ''
		,   cnt = 0
		,	isThare;
		
		var tree = Ext.ComponentQuery.query('Tree')[0];
		var sm = tree.getSelectionModel().getSelection()[0];
		
		var grid = this.getView().down('grid');

		var store = view.getView().lookup('grid_02').getStore();
		store.each(function(record) {
			var count = store.getCount();
         
			cnt++;         
         
			var store_02 = grid.getStore();
			var total = store_02.getCount();
			
			isThare = false;
			
			for (var j=0; j<total; j++) {
				var rec = store_02.getAt(j);

				if (record.get('EMPLOYEE_NO').trim() == rec.get('EMPLOYEE_NO').trim()) {
					isThare = true;
					break;
				}
			}

			if (!isThare) {
				total = store_02.getCount();
				
				record.set('MOCODE', sm.get('MOCODE'));
				record.set('MYCODE', sm.get('id'));
				record.set('IUD', 'IU');
				record.set('OPMAN_CODE', gUserId);
				store_02.insert(total+1, record);
			}
         
			if (cnt == count) {
				view.getView().close();
			}
		}); 
	},
	
	onitemcontextmenu: function(dataview, record, item, index, e, eOpts) {
		var me = this;
		
		e.stopEvent();
		
		this.menu = '';
		
		if (!this.menu) {
			this.menu = Ext.create('iPlusERP.view.common.ContextMenu.gridFrmSY104_Window_ContextMenu');
		}
		this.menu.showAt(e.getXY());
	},
	
	onBtn_Add: function() {
		var me = this;
		
		var win;
		if (!win) {
			win = Ext.create('iPlusERP.view.common.window.FrmHR107_Window3');
			win.lookup('tf_04').setValue('FrmSY104_Window');
			win.lookup('tf_05').setValue('002');
		}
		win.show();
	},
	
	onRemove_User: function(grid, rowIndex, colIndex) {
		var me = this;
		
		grid.getSelectionModel().select(rowIndex);
		
		var sm = grid.getSelectionModel().getSelection()[0];
        
		var store = grid.getStore();
		
		if (sm) {
			sm.set('MOCODE', me.rRecord.get('MOCODE'));
			sm.set('MYCODE', me.rRecord.get('id'));
			sm.set('OPMAN_CODE', gUserId);
			sm.set('IUD', 'D');
			store.remove(sm);
		}
	},

	onClose: function() {
		var me = this;
			
		this.getView().close();
	}
});