var lastFilterValue = "";

Ext.define('iPlusERP.controller.common.window.FrmSY108_Window_CT', {
	extend: 'Ext.app.ViewController',

    alias: 'controller.FrmSY108_Window_CT',
	
    pView: false,
    pCode: false,
    pLocation: false,
    
	init: function() {
		this.control(
			{
				'FrmSY108_Window': {
					show: this.onShow,
					afterrender: this.onAfterrender,
					setView : this.onSetView
				},
//				'#tfFrmSY108_Window_01': {
//					specialkey: this.onKeyPress
//				}
			}
		);
	},
	
	
	onSetView: function(view, code, location){
		var me = this;

		me.pView = view;
		me.pCode = code;
		me.pLocation = location;
		
		me.onView(me.pCode);
	},
	onShow: function() {
		var me = this;
		
		Ext.getCmp('tfFrmSY108_Window_01').focus();
	},
	
	onAfterrender: function() {
		var me = this;
		
		me.onView(me.pCode);
	},
	
	onKeyPress: function(textfield, event, options) {
		if(event.getKey() == event.ENTER){
            this.onView(me.pCode);
        }
	},
	
	onView: function(Code) {
		var me = this;

//		var store = Ext.getStore('common.window.FrmSY108_Window_ST');
		var store = me.getViewModel().getStore('gridStore_01');
		store.load({
			params: {
				CODE_ID1 : me.pCode
			},
			callback: function(records, operation, success) {
				if (success) {
					me.getView().lookup('grid').setStore(store);
					
			    	me.filterStore('');
				}
			}
		});
	},
	
	onitemdblclick: function(grid, record, item, index, e, eOpts) {
		var me = this;
		
		var grid = Ext.getCmp('hvFrmSY108_Window_01').getValue();
		var gbn = Ext.getCmp('hvFrmSY108_Window_02').getValue();

		if(grid){
			if (gbn == '001') {
				var sm = Ext.getCmp(grid).getSelectionModel().getSelection()[0];
				sm.set('LEVEL_CODE', record.get('CODE_ID2'));
				sm.set('LEVEL_NAME', record.get('CODE_NAME_FULL'));
			} else if (gbn == '002') {
				
			}
			this.getView().close();			
		}	
		
		console.log(me.pCode);
		console.log(me.pView);		
		me.pView.onSetValue(me, record, me.pCode, me.pLocation);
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
		
		var store = this.getView().lookup('grid').getStore();
		
		store.clearFilter();
	    var searchValue = Ext.getCmp("tfFrmSY108_Window_01").getValue();
	    if (!!searchValue) {
	        var filters = [
	             new Ext.util.Filter({
	                 filterFn: function (item) {
	                     return item.get('CODE_NAME_FULL').toLowerCase().indexOf(searchValue.toLowerCase()) > -1;
	                 }
	             })
	        ];
	        store.filter(filters);
	    }
	},
	
	onRednerer_01: function(value) {
		var me = this;
		
		var searchString = Ext.getCmp('tfFrmSY108_Window_01').getValue();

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
    	
    	var textfield = Ext.getCmp('tfFrmSY108_Window_01');
    	var store = this.getView().lookup('grid').getStore();	
    	textfield.setValue();
    	store.clearFilter();
        textfield.getTrigger('clear').hide();
    }
});