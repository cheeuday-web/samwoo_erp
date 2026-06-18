Ext.define('iPlusERP.controller.MA.WMA100.WMA173WindowCtrl', {
	extend: 'Ext.app.ViewController',

    alias: 'controller.WMA173Window',
    
    rSelect: 0,
    rCloseFlag: '0',
//    
    pCtrl: false, // 호출한 부모 컨트롤
    pLocation: false, // 호출한 부모에서 뿌려줄 곳
    pSingleFlag: '1', // 싱글선택유무
    pParam1: false, // 파라미터1
    pParam2: false, // 파라미터2
    pParam3: false, // 파라미터3--거래처구분
    
//    pView: false,
//    pCode: false,
//    pLocation: false,
    
	init: function() {
		this.control(
			{
				'WMA173_Window': {
					show: this.onShow
				},
				'WMA173_Window #tf_Search': {
					focus: this.onChange,
					change: this.onChange,
					keydown: this.onKeyDown
				},
//				'WMA173_Window grid checkcolumn': {
//					beforecheckchange: this.onbeforecheckchange
//				},
//				'WMA173_Window button': {
//					click: this.onBtnClick
//				}
			}
		);
	},
	
	onShow: function() {
		var me = this;
		
//		this.getView().down('#tf_Search').focus();
	},
	
	onView: function() {
		var me = this;
		
		var grid = me.getView().down('#gridStatement');
		var store = me.getViewModel().getStore('gridStore_Statement');

		if (me.pParam1) {
			me.getView().down('#tf_Search').setValue(me.pParam1);
			me.pParam1 = false;
		}

		store.load({
			params: {
//				CUSTOMER_CODE: '',
				tf_Search: me.getView().down('#tf_Search').getValue(),
//				CUST_NAME_ENG: '',
//				CUST_FLAG1: '',
//				CUST_FLAG2: '',
//				BUSINESS_NO: ''
			},
			callback: function(records, op, success) {
				if (success) {					
					me.getView().down('#tf_Search').getTrigger('clear').hideOnReadOnly = false;
					me.getView().down('#tf_Search').setReadOnly(false);
					me.getView().down('#tf_Search').focus();

					grid.getView().refresh();

					if (records.length == 0) {
						return;
					} else if (records.length == 1) {						
						if (records[0].get('TAC_NAME') == me.getView().down('#tf_Search').getValue()) {
							me.pSingleFlag = '1';		
							me.onitemdblclick(grid, records[0]);
						}
					}					
					grid.view.bufferedRenderer.scrollTo(0, false);
				}
			}
		});
	},
	
	onitemdblclick: function(view, record, item, index, e, eOpts) {
		var me = this;
		
		me.rSelect = index;
		
		if (me.pSingleFlag == '1') {
			me.rCloseFlag = '1';
			me.pCtrl.onSetUpTacName(me.pLocation, record, me.pParam2);
			me.getView().close();
			return;
		}
		
		if (view.grid.itemId == 'gridStatement') {
			var store = this.getViewModel().getStore('gridStore_Statement');
			store.add(record.copy(null));
			
			this.getView().down('#tf_Search').focus();
		} else if (view.grid.itemId == 'grid_SelectCustomer') {
			var store = this.getViewModel().getStore('gridStore_SelectCustomer');
			store.remove(record);
		}	
		
	},
	
	onKeyDown: function(field, event, options) {
		var me = this;

    	var grid = field.up('grid');
    	var sm = grid.getSelectionModel().getSelection()[0];
    	var store = grid.getStore();
    	
    	if (event.getKey() == 38 || event.getKey() == 40) {
    		// grid.view.bufferedRenderer.scrollTo(me.rSelect, false);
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
    	
		field.getTrigger('clear')[(value && value.length > 0) ? 'show' : 'hide']();
		// me.filterStore(field, value, store);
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
//			grid.getSelectionModel().deselect(rowIndex);
        } 
	}
});