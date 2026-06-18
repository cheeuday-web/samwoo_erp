Ext.define('iPlusERP.controller.SA.WSA500.WSA501_WIN02_CT', {
	extend: 'Ext.app.ViewController',

    alias: 'controller.WSA501_WIN02_CT',
    
    rSelect: 0,
    rCloseFlag: '0',
    
    pCtrl: false, // 호출한 부모 컨트롤
    pLocation: false, // 호출한 부모에서 뿌려줄 곳
    pSingleFlag: '1', // 싱글선택유무
    pParam1: false, // 파라미터1
    pParam2: false, // 파라미터2
    pParam3: false, // 파라미터3
    pParam4: false, // 파라미터4
    
	init: function() {
		this.control(
			{
				'WSA501_WIN02': {
					show: this.onShow
				},
				'WSA501_WIN02 #tf_Search': {
					focus: this.onChange,
					change: this.onChange,
					keydown: this.onKeyDown
				},
				'WSA501_WIN02 #grid_Customer': {
					cellkeydown: this.onCellKeyDown
				},
				'WSA501_WIN02 grid checkcolumn': {
					beforecheckchange: this.onbeforecheckchange
				},
				'WSA501_WIN02 button': {
					click: this.onBtnClick
				},
				'WSA501_WIN02 combo': {
					select: this.onComboChange
				}
			}
		);
		
		this.onSetBus1Combo();
	},
	
	onShow: function() {
		var me = this;
		
		this.getView().down('#tf_Search').focus();
	},
	
	onSetBus1Combo: function() {
		var me = this;
		
		var cboBus1ComboStore = me.getViewModel().getStore('cboStore_BUSINESS_KIND1');
		cboBus1ComboStore.load({
			params: {
				GBN : 'A'
			},
			callback: function(records, operation, success) {
				if (success) {					
				}
			}
		});
	},
	
	onView: function() {
		var me = this;
		
		var grid = me.getView().down('#grid_Customer');
		var store = me.getViewModel().getStore('gridStore_Customer');
//		var store = Ext.getStore('common.store_Material');
	
//		grid.setStore(store);
		
		store.load({
			params: {
				FACTORY_CODE : gFactoryCode,
				FROM_DATE : Ext.util.Format.date(me.pParam3, 'Ymd'),
				TO_DATE: Ext.util.Format.date(me.pParam4, 'Ymd')
			},
			callback: function(records, op, success) {
				if (success) {
					
					me.getView().down('#tf_Search').setReadOnly(false);
					me.getView().down('#tf_Search').focus()
					me.getView().down('#tf_Search').setValue((!me.pParam1) ? '' : me.pParam1);

					grid.getSelectionModel().select(0);
					
					if (records.length == 0) {
						return;
					} 
				}
			}
		});
	},
	
	onComboChange: function(combo, record) {
		var me = this;
		
		switch (combo.itemId) {
			case 'cboBUSINESS_KIND1': { 
				me.onView();
				break;
			}
		}
	},
	
	onClearTriggerClick: function(field) {
    	var me = this;
    	
    	field.setValue('');
    },
	
	onbeforecheckchange: function(checkcolumn, rowIndex, checked, eOpts) {
		var me = this;
		
		var grid = checkcolumn.view;
		
		grid.getSelectionModel().select(rowIndex);
		
		if (checkcolumn.dataIndex != 'SELECT' 
			&& checkcolumn.dataIndex != 'DELETE') {
			return false;
		}
	},
	
	onitemdblclick: function(view, record, item, index, e, eOpts) {
		var me = this;
		
		me.rSelect = index;

		if (me.pSingleFlag == '1') {
			me.rCloseFlag = '1';
			me.pCtrl.onSet_CUSTOMER(me.pLocation, record);
			me.getView().close();
			return;
		}
		
		if (view.grid.itemId == 'grid_Customer') {
			var store = this.getViewModel().getStore('gridStore_SelectCustomer');
			store.add(record.copy(null));
			
			this.getView().down('#tf_Search').focus();
		} else if (view.grid.itemId == 'grid_SelectCustomer') {
			var store = this.getViewModel().getStore('gridStore_SelectCustomer');
			store.remove(record);
		}	
	},

	onBtnClick: function(btn) {
		var me = this;
		
		switch (btn.itemId) {
			case 'btn_Right': {
				me.onBtn_Right(btn);
				break;
			}
			case 'btn_DoubleRight': {
				me.onBtn_DoubleRight(btn);
				break;
			}
			case 'btn_Left': {
				me.onBtn_Left(btn);
				break;
			}
			case 'btn_DoubleLeft': {
				me.onBtn_DoubleLeft(btn);
				break;
			}
			case 'btn_Apply': {
				me.onBtn_Apply(btn);
				break;
			}
		}
	},
	
	onBtn_Apply: function(btn) {
		var me = this;
		
		me.rCloseFlag = '1';
		
		var grid = btn.up('grid');
		var store = grid.getStore();
		
		me.pCtrl.onSet_CUSTOMER_Multi(me.pLocation, store);
		me.getView().close();
	},
	
	onBtn_Right: function(btn) {
		var me = this;

		var isThare = false;
		
		var grid = me.getView().down('#grid_Customer');
		var store = grid.getStore();
		var sm = grid.getSelectionModel().getSelection()[0];
		
		var grid_SelectCustomer = me.getView().down('#grid_SelectCustomer');
		var store_SelectCustomer = grid_SelectCustomer.getStore();
		
		store.each(function(record) {
			if (record.get('SELECT')) {
				isThare = true;
			}
		});
		
		if (!isThare) {
			Ext.Msg.alert('알림', '거래처를 선택하세요.');
			return;
		}

		var records = [];
		store.each(function(record) {
			if (record.get('SELECT')) {
				record.set('SELECT', false);
				records.push(record);
			}
		});
		store_SelectCustomer.add(records);
	},
	
	onBtn_DoubleRight: function(btn) {
		var me = this;
		
		var grid = me.getView().down('#grid_Customer');
		var store = grid.getStore();
		
		var grid_SelectCustomer = me.getView().down('#grid_SelectCustomer');
		var store_SelectCustomer = grid_SelectCustomer.getStore();
		
		var records = [];
		store.each(function(record) {
			records.push(record);
		});
		store_SelectCustomer.add(records);
	},
	
	onBtn_Left: function(btn) {
		var me = this;
		
		var isThare = false;
		
		var grid = me.getView().down('#grid_SelectCustomer');
		var store = grid.getStore();
		var sm = grid.getSelectionModel().getSelection()[0];
		
		store.each(function(record) {
			if (record.get('DELETE')) {
				isThare = true;
			}
		});
		
		if (!isThare) {
			Ext.Msg.alert('알림', '삭제할 대상을 선택하세요.');
			return;
		}
		
		var records = [];
		store.each(function(record) {
			if (record.get('DELETE')) {
				record.set('DELETE', false);
				records.push(record);
			}
		});
		store.remove(records);
	},
	
	onBtn_DoubleLeft: function(btn) {
		var me = this;
		
		var grid = me.getView().down('#grid_SelectCustomer');
		var store = grid.getStore();
		
		if (store.getCount() == 0) {
			return;
		}
		
		var records = [];
		store.each(function(record) {
			record.set('DELETE', false);
			records.push(record);
		});
		store.remove(records);
	},
	
	onKeyDown: function(field, event, options) {
		var me = this;

    	var grid = field.up('grid');
    	var sm = grid.getSelectionModel().getSelection()[0];
    	var store = grid.getStore();
    	
    	if (event.getKey() == 38 || event.getKey() == 40) {
    		grid.view.bufferedRenderer.scrollTo(me.rSelect, false);
        	grid.getView().focusRow(me.rSelect);
        	grid.getSelectionModel().select(me.rSelect);
        } else if (event.getKey() == event.ENTER) {
        	me.pParam1 = me.getView().down('#tf_Search').getValue();
        	me.onView();
        }
	},
	
	onChange: function(field, value) {
    	var me = this;
    	
    	var grid = field.up('grid');
    	var store = grid.getStore();
    	
    	grid.getSelectionModel().deselect(me.rSelect);
    	me.rSelect = 0;
    	
    	value = field.getValue();
    	
        if (value == '') {
            field.getTrigger('clear').hide();
            me.filterStore(field, value, store);
            lastFilterValue = value;
        } else if (value && value !== lastFilterValue) {
            field.getTrigger('clear')[(value.length > 0) ? 'show' : 'hide']();
            me.filterStore(field, value, store);
            lastFilterValue = value;
        } 
    },
	
	filterStore: function(field, value, store) {
		var me = this;

		store.clearFilter();
	    if (!!value) {
	        var filters = [
	             new Ext.util.Filter({
	                 filterFn: function (item) {
	                     return item.get('SEARCH_ITEM_NAME').toLowerCase().indexOf(value.toLowerCase()) > -1;
	                 }
	             })
	        ];
	        store.filter(filters);
	    }
	},
	
	onRenderer: function(value, meta, record) {
		var me = this;
		
		var searchString = me.getView().down('#tf_Search').getValue();

        if (searchString.length > 0) {
            return me.strMarkRedPlus(searchString, value);
        }
        return value;
	},
	
	strMarkRedPlus: function(search, subject) {
		if (regExp_escape(search)) {
			return subject; 
		}
		
        return subject.replace(new RegExp('(' + search + ')', "gi"), "<span style='color:#35BAF6;'><b>$1</b></span>");
    },

    onClearTriggerClick: function(field) {
    	var me = this;
    	
    	field.setValue('');
    },
    
    onCellKeyDown: function(grid, td, cellIndex, record, tr, rowIndex, e, eOpts) {
		var me = this;
		
		if(e.getKey() == e.ENTER || e.getKey() == 32){
			me.onitemdblclick(grid, record, td, rowIndex);
//			grid.getSelectionModel().deselect(rowIndex);
        } 
	}
});
