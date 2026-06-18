Ext.define('iPlusERP.controller.AC.P0002.FrmAC202_WIN01_CT', {
	extend: 'Ext.app.ViewController',

    alias: 'controller.FrmAC202_WIN01_CT',
    
    pCtrl: false,
    pParma1: false,

	init: function() {
		this.control(
			{
				'FrmAC202_WIN01': {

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
	
	onView: function(tree, pkind) {
		var me = this;
		
		var sm = me.pParam1;
		
		var grid = this.getView().down('grid');
		
		var store = this.getViewModel().getStore('store_01');
		store.load({
			params: {
				ACT_CODE: sm.get('ACT_CODE')
			},
			callback: function(records, op, success) {
				if (success) {
					grid.setStore(store);
				}
			}
		});
	},
	
	ondrop: function() {
		var me = this;
		
		var grid = this.getView().down('grid');
		var store = grid.getStore();
		
		store.each(function(record, index) {
			record.set('VIEW_SEQ', index + 1);
			record.set('OPMAN_CODE', gUserId);
		});
	},
	
	onReg: function() {
		var me = this;
		
		var isThare = false;
		
		var grid = me.getView().down('grid');
		var store = grid.getStore();
		
		for (var i=0; i<store.getCount(); i++) {
			var rec = store.getAt(i);
			
			if (rec.dirty) {
				isThare = true;
			}
		}
		
		if (!isThare) {
			Ext.Msg.alert('알림', '변경된 내역이 없습니다.');
			return;
		}
		
		store.sync({
			success: function() {
				me.pCtrl.onView();
				me.onClose();
			}
		})
	},
	
	onClose: function() {
		var me = this;
			
		this.getView().close();
	}
});