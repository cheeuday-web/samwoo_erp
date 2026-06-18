Ext.define('iPlusERP.view.PR.WPR100.WPR108_WIN01Controller', {
	extend: 'Ext.app.ViewController',

    alias: 'controller.WPR108_WIN01Controller',
	
    pCtrl: false, 		// 호출한 부모 컨트롤
    pLocation: false, 	// 호출한 부모 위치
    pParam1: false,		// 사업장코드
    pParam2: false,		// 공정코드
    
	init: function() {
		this.control(
			{
				'WPR108_WIN01': {
					show: this.onShow
				},
				'WPR108_WIN01 #tf_Search': {
					focus: this.onChange,
					change: this.onChange
				}
			}
		);
		
	},
	
	onShow: function() {
		var me = this;
		
		me.getView().down('#tf_Search').focus();
		me.onView();
	},
	
	onView: function() {
		var me = this,
			store = this.getViewModel().getStore('gridStore_01');
		
		store.load({
			params: {
				FACTORY_CODE: gFactoryCode,
			    WORK_NAME : me.getView().down('#tf_Search').getValue()
			}
		});
	},
	onkeypress: function (textfield, event, options) {
	    if (event.getKey() == event.ENTER) {
	      this.onView();
	    }
	},
	onItemDblClick: function(view, record, item, index, e, eOpts) {
		var me = this;
		
		me.pCtrl.onWorkCodeSet(me.pLocation, record);		
		me.getView().close();
	},
	
	onChange: function(field) {
		var me = this,
			value = field.getValue(),
			grid = me.getView().down('#grid_01'),
			store = this.getViewModel().getStore('gridStore_01');
				
		grid.getSelectionModel().deselectAll();
		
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
		var me = this,
			filters;
		
		store.clearFilter();
		if (!!value) {
			filters = [
				new Ext.util.Filter({
					filterFn: function(item) {
						return item.get('SEARCH_ITEM_NAME').toLowerCase().indexOf(value.toLowerCase()) > -1;
					}
				})
			];
			
			store.filter(filters);
		}
	},
	
	onClearTrigger: function(field) {
		var me = this;
		
		field.setValue('');
	}
});