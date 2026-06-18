Ext.define('iPlusERP.controller.MA.WMA200.WMA202_CT_WIN02', {
	extend: 'Ext.app.ViewController',
    alias: 'controller.WMA202_CT_WIN02',
    
    rSelect: 0,
	
    pCtrl: false, // 호출한 부모 컨트롤
    pLocation: false, // 호출한 부모에서 뿌려줄 곳
    pSingleFlag: false, // 싱글선택유무
    pParam1: false, // 파라미터1
    pParam2: false, // 파라미터2
    
    isThere: true,
    

	init: function() {
		this.control(
			{
				'WMA202_VW_WIN02': {
//					show: this.onShow
				},
				'WMA202_VW_WIN02 grid ': {
					
				},
				'WMA202_VW_WIN02 textfield': {
					keypress: this.onKeyPress
				}
				
			}
		);
		this.onInit()
	},
	
	onInit: function() {
		var me = this;
		
		me.onView();
	},
	onChange: function(field, event, eOpts) {
    	var me = this;
    	
    	var grid = field.up('grid');
    	var store = grid.getStore();
        var value = field.getValue();

        if (value == '') {
            field.getTrigger('clear').hide();
            me.filterStore(value, store);
            lastFilterValue = value;
        } else if (value && value !== lastFilterValue) {
            field.getTrigger('clear')[(value.length > 0) ? 'show' : 'hide']();
            me.filterStore(value, store);
            lastFilterValue = value;
        }        
    },
	onShow: function() {
		var me = this;

	},

	onView: function() {
		var me = this;

		var grid = me.getView().down('#WMA202_VW_grid');
		var store = me.getViewModel().getStore('store_01');
		
		store.load({
			params: {
				FACTORY_CODE : gFactoryCode,
				PARAM	: me.getView().down('#WMA202_VW_WIN02_tfVendor').getValue()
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
	
	
	filterStore: function(field, value, store) {
		var me = this;

		store.clearFilter();
	    if (!!value) {
	        var filters = [
	             new Ext.util.Filter({
	                 filterFn: function (item) {
	                     return item.get('MATERIAL_CODE').toLowerCase().indexOf(value.toLowerCase()) > -1 
	                     || item.get('MATERIAL_NAME').toLowerCase().indexOf(value.toLowerCase()) > -1;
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
        return subject.replace(new RegExp('(' + search + ')', "gi"), "<span style='color:#35BAF6;'><b>$1</b></span>");
    },

    onClearTriggerClick: function(field) {
    	var me = this;
    	
    	var store = field.up('grid').getStore();	
    	field.setValue();
    	store.clearFilter();
    	field.getTrigger('clear').hide();
    },
    
	onKeyPress: function(textfield, event, options) {
		var me = this;
		console.log('keyPress');
		if(event.getKey() == event.ENTER){
            this.onView();
        }
	},
	
	onitemdblclick: function(view, record, item, index, e, eOpts) {
		var me = this;
		
		me.rSelect = index;
		
		me.pCtrl.onSet_Vendor(me.pLocation, record);
		me.getView().close();
		return;


	},
});