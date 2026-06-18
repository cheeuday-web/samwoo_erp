Ext.define('iPlusERP.controller.common.window.FrmSY114_Window_CT', {
	extend: 'Ext.app.ViewController',

    alias: 'controller.FrmSY114_Window_CT',
    
    pCtrl: false, // 호출한 부모 컨트롤
    pLocation: false, // 호출한 부모에서 뿌려줄 곳
    pSingleFlag: false, // 싱글선택유무
    pParam1: false, // 사업장
    pParam2: false, // 창고코드
    pParam3: '', //TYPE_FLAG
    pParam4: '', //TYPE_FLAG
    
    lastFilterValue: '',
	
	init: function() {
		this.control(
			{
				'FrmSY114_Window': {

				},
				'FrmSY114_Window grid': {
					itemdblclick: this.onitemdblclick,
					cellclick: this.onCellclick
				},
				'FrmSY114_Window #tf_Search': {
					change: this.onChange,
					keydown: this.onKeyDown
				},
				'FrmSY114_Window #grid_01': {
					cellkeydown: this.onCellKeyDown
				},
				'FrmSY114_Window combo': {
					change: this.onView
				},
				'FrmSY114_Window button': {
					click: this.onBtnClick
				}
			}
		);
	},

	onView: function() {
		var me = this;
		
		var grid = me.getView().down('#grid_01');
		var store = me.getViewModel().getStore('store_01');
		store.load({
			params: {
				SEARCH_ITEM_NAME: me.getView().down('#tf_Search').getValue(),
				WAREHOUSE_CODE: (me.pParam1) ? me.pParam1 : '',
				PLANT_CODE: (me.pParam2) ? me.pParam2 : '',
				TYPE_FLAG: (me.pParam3) ? me.pParam3 : '',
				ZERO_FLAG: (me.pParam4) ? me.pParam4 : ''
			},
			callback: function(records, op, success) {
				if (success) {
					if (records.length == 0) {
						return;
					}					
					grid.getSelectionModel().select(0);
				}
			}
		});
	},
	
	onCellclick: function (view, td, cellIndex, record, tr, rowIndex, e, eOpts) {
		var me = this;
		
		var grid = view.ownerGrid;
		var dataIndex = grid.columnManager.getColumns()[cellIndex].dataIndex;
		if (dataIndex == 'SELECT_QTY') {
			
			//POP에만 필요한 화면.
//			var win;		
//			if (!win) {
//				win = Ext.create('iPlusPOP.view.common.window.WPOP_COMMON_WIN04');
//				win.getController().pCtrl = me;
//				win.getController().pLocation = record;
//				win.getController().pLoginFlag = '1'; // 싱글
//				win.getController().pParam1 = '3';
//				win.getController().pParam2 = '';
//			}
//			win.show();
		}
	},

	onitemdblclick: function(view, record, item, index, e, eOpts) {
		var me = this;
		
		me.rSelect = index;
		
		if (me.pSingleFlag == '1') {
			me.pCtrl.onSet_Lot_Single(me.pLocation, record);
			me.getView().close();
			return;
		}	
	},

	onBtnClick: function(btn) {
		var me = this;
		
		switch (btn.itemId) {
			case 'btn_Apply': {
				me.onBtn_Apply(btn);
				break;
			}
			case 'btn_View': {
				me.onView(btn);
				break;
			}
			case 'btn_Close': {
				me.onBtn_Close(btn);
				break;
			}
		}
	},
	
	onBtn_Apply: function(btn) {
		var me = this;
		
		var grid = me.getView().down('#grid_01');
		var store = grid.getStore();
		
		var isThare = false;
		store.each(function(record) {
			if (record.get('SELECT')) {
				isThare = true;
			}
		});
		
		if (!isThare) {
			Ext.Msg.alert('알림', 'Lot를 선택해주세요.');
			return;
		}
		
		me.pCtrl.onSet_Lot(me.pLocation, store);
		me.getView().close();
	},
	
	onKeyDown: function(field, event, options) {
		var me = this;
		
    	var grid = field.up('grid');
    	var sm = grid.getSelectionModel().getSelection()[0];
    	var store = grid.getStore();
    	
		if (event.getKey() == 38 || event.getKey() == 40) {
        	grid.getView().focusRow(me.rSelect);
        	grid.getSelectionModel().select(me.rSelect);
        } else if (event.getKey() == event.ENTER) {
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
//            field.getTrigger('clear').hide();
//            me.filterStore(field, value, store);
//            me.lastFilterValue = value;
        } else if (value && value !== me.lastFilterValue) {
//            field.getTrigger('clear')[(value.length > 0) ? 'show' : 'hide']();
//            me.filterStore(field, value, store);
//            me.lastFilterValue = value;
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
    	
    	me.onView();
    },

    onCellKeyDown: function(grid, td, cellIndex, record, tr, rowIndex, e, eOpts) {
		var me = this;

		if(e.getKey() == e.ENTER || e.getKey() == 32){
			me.onitemdblclick(grid, record, td, rowIndex);
        } 
	},
	
	onSelect_Check: function(grid, rowIndex, colIndex) {
		var me = this;
		
		me.rSelect = rowIndex;
		
		grid.getSelectionModel().select(me.rSelect);
		
		var store = grid.getStore();
		
		var record = store.getAt(me.rSelect);
		
		record.set('SELECT', !record.get('SELECT'));
	},
	
	onBtn_Close: function() {
		var me = this;
		
		me.getView().close();
	}
});