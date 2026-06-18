/***************************************************************************
 * 프로그램명 : 생산관리>자산관리>자산등록 회계자산구분 도움화면
 * 파  일  명 : WPR152_WIN02_CT.js
 * 작  성  자 : 손다연
 * 작  성  일 : 2020.02.26
 * 수정이력 
 *    1. 2020.02.26
 *       - 수정자   : 손다연
 *       - 수정내역 : 

 * 설      명 : 자산등록 회계자산구분 도움화면 controller
 ***************************************************************************/

Ext.define('iPlusERP.controller.PR.WPR150.WPR152_WIN02_CT', {
	extend: 'Ext.app.ViewController',

    alias: 'controller.WPR152_WIN02_CT',
    
    pCtrl: false, 		// 부모 컨트롤
    pLocation: false,	// field
    pParam1: false,		// 항목구분
    pParam2: false,
    
	init: function() {
		this.control(
			{
				'WPR152_WIN02 #grid_01': {
					itemdblclick: this.onitemdblclick
				}
			}
		);
	},
	
	// 조회버튼 클릭
	onView: function() {
		var me = this,
			grid = me.getView().down('#grid_01'),
			store = me.getViewModel().getStore('gridStore_01');
		
		store.load();
	},
	
	onitemdblclick: function(view, record, item, index, e, eOpts) {
		var me = this;
		
		me.pCtrl.onSet_PopValue(me.pLocation, record);
		me.getView().close();
		return;
	}
});