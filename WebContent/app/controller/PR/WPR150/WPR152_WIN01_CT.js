/***************************************************************************
 * 프로그램명 : 생산관리>자산관리>자산등록 도움화면
 * 파  일  명 : WPR152_WIN01_CT.js
 * 작  성  자 : 손다연
 * 작  성  일 : 2020.02.24
 * 수정이력 
 *    1. 2020.02.24
 *       - 수정자   : 손다연
 *       - 수정내역 : 

 * 설      명 : 설자산등록 도움화면 controller
 ***************************************************************************/

Ext.define('iPlusERP.controller.PR.WPR150.WPR152_WIN01_CT', {
	extend: 'Ext.app.ViewController',

    alias: 'controller.WPR152_WIN01_CT',
    
    pCtrl: false, 		// 부모 컨트롤
    pLocation: false,	// field
    pParam1: false,		// 항목구분
    pParam2: false,
    
	init: function() {
		this.control(
			{
				'WPR152_WIN01 #grid_01': {
					itemdblclick: this.onitemdblclick
				},
				'WPR152_WIN01 textfield': {
					change: this.onChange,
					keydown: this.onKeyDown
				}
			}
		);
	},
	
	// 조회버튼 클릭
	onView: function() {
		var me = this,
			grid = me.getView().down('#grid_01'),
			store = me.getViewModel().getStore('gridStore_01'),
			search = (me.getView().down('#tf_Search')) ? me.getView().down('#tf_Search').getValue() : '';
		
		store.load({
			params: {
				SEARCH: search,
				OPMAN_CODE: gUserId
			}
		});
	},
	
	onitemdblclick: function(view, record, item, index, e, eOpts) {
		var me = this;
		
		me.pCtrl.onSet_PopValue(me.pLocation, record);
		me.getView().close();
		return;
	},
	
	onChange: function(field, value) {
		var me = this;
		
		field.getTrigger('clear')[(value.length >0) ? 'show' : 'hide']();
	},
	
	onClearTriggerClick: function(field) {
		var me = this,
			store = field.up('grid').getStore();
		
		field.setValue();
		field.getTrigger('clear').hide();
		
		me.onView();
	},
	
	onKeyDown: function(textfield, event, options) {
		var me = this,
			grid = textfield.up('grid');
		
		if(event.getKey() == event.ENTER){
            this.onView();
        
		} else if (event.getKey() == 40) {
        	grid.getView().focusRow(0);
        	grid.getSelectionModel().select(0);
        }
	}
});