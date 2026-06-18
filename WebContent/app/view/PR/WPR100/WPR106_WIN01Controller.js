/***************************************************************************
 * 프로그램명 : 생산관리>기초정보>불량항목등록 
 * 파  일  명 : WPR106_WIN01_CT.js
 * 작  성  자 : 김창영
 * 작  성  일 : 2019.10.08
 * 수정이력 
 *    1. 
 *       - 수정자   : 
 *       - 수정내역 : 

 * 설      명 : 불량항목을 등록하는 Window Controller
 ***************************************************************************/
var iExeSeq
,	lastFilterValue = "";

Ext.define('iPlusERP.view.PR.WPR100.WPR106_WIN01Controller', {
    extend: 'Ext.app.ViewController',

    alias: 'controller.WPR106_WIN01_CT',
    
    pCtrl: false,
    pLocation: false,
    pParam1: false,
    pParam2: false,
    
	init: function() {
		this.control(
			{
				'WPR106_WIN01': {
					show: this.onShow
				},
				'WPR106_WIN01 #tf_Search': {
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
		var me = this;
		
		var store = me.getViewModel().getStore('store_01');
		
		store.load({
			params: {
				FACTORY_CODE: gFactoryCode
			},
			callback: function(records, op, success) {
				if (success) {
					
				}
			}
		});
	},
	
	onItemdblclick: function(view, record, item, index, e, eOpts) {
		var me = this;

		me.pCtrl.onSet_GubunText(me.pLocation, record); 	
		me.getView().close();
	},
	
	onRenderer_GubunText: function(value, meta, record) {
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
	
	onChange: function(field, value) {
    	var me = this;
    	var value = field.getValue();
    	var grid = me.getView().down('#grid_01');
    	var store = me.getViewModel().getStore('store_01');
    	
    	grid.getSelectionModel().deselect(me.rSelect);
    	me.rSelect = 0;
    	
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
	                     return item.get('WORKER_NAME').toLowerCase().indexOf(value.toLowerCase()) > -1;
	                 }
	             })
	        ];
	        store.filter(filters);
	    }
	},
	
	onClearTriggerClick: function(field) {
    	var me = this;
    	
    	field.setValue('');
    }
});