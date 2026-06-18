Ext.define('iPlusERP.controller.CO.WCO300.WCO302_WIN02_CT', {
	extend: 'Ext.app.ViewController',

    alias: 'controller.WCO302_WIN02_CT',
    
    rSelect: 0,
    
    pCtrl: false, // 호출한 부모 컨트롤
    pLocation: false, // 호출한 부모에서 뿌려줄 곳
    pSingleFlag: false, // 싱글선택유무
    pParam1: false, // 파라미터1 제품인지 자재인지
    pParam2: false, // 파라미터2 품목계정 111,222
    pParam3: false, // 파라미터3 자기코드
    
	init: function() {
		this.control(
			{
				'WCO302_WIN02': {
					show: this.onShow
				},
				'WCO302_WIN02 #tf_Search': {
					change: this.onChange,
					keydown: this.onKeyDown
				},
				'WCO302_WIN02 #grid_Material': {
					cellkeydown: this.onCellKeyDown
				},
				'WCO302_WIN02 grid checkcolumn': {
					beforecheckchange: this.onbeforecheckchange
				},
				'WCO302_WIN02 button': {
					click: this.onBtnClick
				}
			}
		);
	},
	
	onShow: function() {
		var me = this;
		
		this.getView().down('#tf_Search').focus();
	},
	
	onView: function() {
		var me = this;
		
		var grid = me.getView().down('#grid_Material');
		var store = me.getViewModel().getStore('gridStore_Material');
//		var store = Ext.getStore('common.store_Material');
	
//		grid.setStore(store);
		store.load({
			params: {
				ITEM_GBN: me.pParam1,
				MAT_FLAG: me.pParam2,
//				SEARCH_ITEM_NAME: me.getView().down('#tf_Search').getValue(), 
				MATERIAL_CODE: (me.pParam3) ? me.pParam3 : '',
				OPMAN_CODE: gUserId
			},
			callback: function(records, op, success) {
				if (success) {
					if (records.length == 0) {
						return;
					}
				}
			}
		});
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
			me.pCtrl.onSet_Material_Single(me.pLocation, record);
			me.getView().close();
			return;
		}
		
		if (view.grid.itemId == 'grid_Material') {
			var store = this.getViewModel().getStore('gridStore_SelectMaterial');
			store.add(record.copy(null));
			
			this.getView().down('#tf_Search').focus();
		} else if (view.grid.itemId == 'grid_SelectMaterial') {
			var store = this.getViewModel().getStore('gridStore_SelectMaterial');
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
		
		var grid = btn.up('grid');
		var store = grid.getStore();
		
		me.pCtrl.onSet_Material(me.pLocation, store);
		me.getView().close();
	},
	
	onBtn_Right: function(btn) {
		var me = this;

		var isThare = false;
		
		var grid_Material = me.getView().down('#grid_Material');
		var store_Material = grid_Material.getStore();
		var sm = grid_Material.getSelectionModel().getSelection()[0];
		
		var grid_SelectMaterial = me.getView().down('#grid_SelectMaterial');
		var store_SelectMaterial = grid_SelectMaterial.getStore();
		
		store_Material.each(function(record) {
			if (record.get('SELECT')) {
				isThare = true;
			}
		});
		
		if (!isThare) {
			Ext.Msg.alert('알림', '품목을 선택하세요.');
			return;
		}

		var records = [];
		store_Material.each(function(record) {
			if (record.get('SELECT')) {
				record.set('SELECT', false);
				records.push(record.copy(null));
			}
		});
		store_SelectMaterial.add(records);
	},
	
	onBtn_DoubleRight: function(btn) {
		var me = this;
		
		var grid_Material = me.getView().down('#grid_Material');
		var store_Material = grid_Material.getStore();
		
		var grid_SelectMaterial = me.getView().down('#grid_SelectMaterial');
		var store_SelectMaterial = grid_SelectMaterial.getStore();
		
		var records = [];
		store_Material.each(function(record) {
			records.push(record.copy(null));
		});
		store_SelectMaterial.add(records);
	},
	
	onBtn_Left: function(btn) {
		var me = this;
		
		var isThare = false;
		
		var grid = me.getView().down('#grid_SelectMaterial');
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
		
		var grid = me.getView().down('#grid_SelectMaterial');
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
//        	me.onView();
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
		
        return subject.replace(new RegExp('(' + search + ')', "gi"), "<span style='color:red;'><b>$1</b></span>");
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