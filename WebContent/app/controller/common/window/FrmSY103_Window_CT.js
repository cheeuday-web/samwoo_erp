Ext.define('iPlusERP.controller.common.window.FrmSY103_Window_CT', {
	extend: 'Ext.app.ViewController',

	alias: 'controller.FrmSY103_Window_CT',
	
	rRegFlag: '1',

	init: function() {
		this.control(
			{
				'FrmSY103_Window': {
					onView: this.onView,
					onView2: this.onView2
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
		
		var sm = tree.getSelectionModel().getSelection()[0];
		
		var grid = this.getView().down('grid');
		
		var store = this.getViewModel().getStore('store_01');
		store.load({
			params: {
				MOCODE: sm.get('id'),
				PKIND: pkind
			},
			callback: function(records, op, success) {
				if (success) {
					grid.setStore(store);
				}
			}
		});
	},

	onView2: function(tree, pkind) {
		var me = this;

		me.rRegFlag = '2';
		
		var sm = tree.getSelectionModel().getSelection()[0];
		
		var grid = this.getView().down('grid');
		
		var store = this.getViewModel().getStore('store_01');
		store.load({
			url: Ext.manifest.api_url + '/com/common/window/jvFrmSY103_Window_LIST2',
			params: {
				FACTORY_CODE: gFactoryCode,
				EMPLOYEE_NO: gUserId,
				MOCODE: sm.get('id'),
				PKIND: pkind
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
			record.set('FACTORY_CODE', gFactoryCode);
			record.set('SEQ', index + 1);
			record.set('IUD', 'U');
			record.set('OPMAN_CODE', gUserId);
		});
	},
	
	onReg: function() {
		var me = this;
		
		var isThare = false;
		
		var tree = Ext.ComponentQuery.query('Tree')[0];
		
		var grid = this.getView().down('grid');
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
		
		store.proxy.api.update = me.rRegFlag == '2' ? Ext.manifest.api_url + '/com/common/window/jvFrmSY102_Window_IUD2' : Ext.manifest.api_url + '/com/common/window/jvFrmSY102_Window_IUD';
		store.sync({
			success: function() {
				tree.fireEvent('onStoreReload', me);
				me.onClose();
			}
		})
	},
	
	onClose: function() {
		var me = this;
			
		this.getView().close();
	}
});