var lastFilterValue = "";
Ext.define('iPlusERP.controller.common.window.FrmSY102_01_Window_CT', {
	extend: 'Ext.app.ViewController',

    alias: 'controller.FrmSY102_01_Window_CT',
	
	init: function() {
		this.control(
			{
				'FrmSY102_01_Window': {
					show: this.onShow,
					afterrender: this.onAfterrender
				}
			}
		);
	},

	onShow: function() {
		var me = this;
		
		this.getView().down('textfield').focus();
	},
	
	onAfterrender: function() {
		var me = this;
		
		me.onView();
	},
	
	onKeyPress: function(textfield, event, options) {
		if(event.getKey() == event.ENTER){
            this.onView();
        }
	},
	
	onView: function() {
		var me = this;
		
		var grid = this.getView().down('grid');
		var store = this.getViewModel().getStore('store_01');
		store.load({
			params: {
				MOCODE: gMocode
			},
			callback: function(records, operation, success) {
				if (success) {
					grid.setStore(store);					
			    	me.filterStore('');
				}
			}
		});
	},
	
	onitemdblclick: function(grid, record, item, index, e, eOpts) {
		var me = this;
		
		var view = Ext.ComponentQuery.query('FrmSY102_Window')[0];
		
		view.fireEvent('onSetField', record);
		this.getView().close();
	},
	
	onKeyup_01: function(field, event, eOpts) {
    	var me = this;
    	
        var value = field.getValue();

        if (value == '') {
            field.getTrigger('clear').hide();
            me.filterStore(value);
            lastFilterValue = value;
        } else if (value && value !== lastFilterValue) {
            field.getTrigger('clear')[(value.length > 0) ? 'show' : 'hide']();
            me.filterStore(value);
            lastFilterValue = value;
        }        
        buffer: 300
    },
    
    filterStore: function() {
		var me = this;
		
		var textfield = this.getView().down('textfield');
		
		var store = this.getView().lookup('grid').getStore();
		
		store.clearFilter();
	    var searchValue = textfield.getValue();
	    if (!!searchValue) {
	        var filters = [
	             new Ext.util.Filter({
	                 filterFn: function (item) {
	                     return item.get('PNAME').toLowerCase().indexOf(searchValue.toLowerCase()) > -1;
	                 }
	             })
	        ];
	        store.filter(filters);
	    }
	},
	
	onRednerer_01: function(value) {
		var me = this;
		
		var searchString = this.getView().down('textfield').getValue();

        if (searchString.length > 0) {
            return me.strMarkRedPlus(searchString, value);
        }
        return value;
	},
	
    strMarkRedPlus: function(search, subject) {
        return subject.replace(new RegExp('(' + search + ')', "gi"), "<span style='color:red;'><b>$1</b></span>");
    },
    
    onClearTriggerClick: function() {
    	var me = this;
    	
    	var textfield = this.getView().down('textfield');
    	var store = this.getView().lookup('grid').getStore();	
    	textfield.setValue();
    	store.clearFilter();
        textfield.getTrigger('clear').hide();
    }
});