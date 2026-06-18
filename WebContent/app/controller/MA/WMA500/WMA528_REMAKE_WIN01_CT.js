Ext.define('iPlusERP.controller.MA.WMA500.WMA528_REMAKE_WIN01_CT', {
	extend: 'Ext.app.ViewController',
 
    alias: 'controller.WMA528_REMAKE_WIN01_CT',
    
    pCtrl: false, // 호출한 부모 컨트롤
    pLocation: false, // 호출한 부모에서 뿌려줄 곳
    pSingleFlag: false, // 싱글선택유무
    pParam1: false, // 파라미터1
    pParam2: false, // 파라미터2
    pParam3: false, // 파라미터2
    pParam4: false, // 파라미터2

//	win.getController().pParam1 = me.rRecord.get('MATERIAL_CODE');
//	win.getController().pParam2 = ''; // 창고코드
//	win.getController().pParam3 = gPlantCode; // 사업장
//	win.getController().pParam4 = '3'; // 창고구분	

	init: function() {
		this.control(
			{
				'WMA528_REMAKE_WIN01': {

				},
				'WMA528_REMAKE_WIN01 combo': {
					change: this.onView
				},
				'WMA528_REMAKE_WIN01 button': {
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
				SEARCH_ITEM_NAME: me.pParam1,
				WAREHOUSE_CODE : me.pParam2,
				PLANT_CODE : me.pParam3,
				TYPE_FLAG : me.pParam4,
				ZERO_FALG : '1'
				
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