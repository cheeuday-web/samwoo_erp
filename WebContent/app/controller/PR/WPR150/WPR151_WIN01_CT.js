/***************************************************************************
 * 프로그램명 : 생산관리>자산관리>설비등록 - 상태 도움화면
 * 파  일  명 : WPR151_WIN01_CT.js
 * 작  성  자 : 손다연
 * 작  성  일 : 2019.04.08
 * 수정이력 
 *    1. 2019.04.08
 *       - 수정자   : 손다연
 *       - 수정내역 : 
 * 설      명 : 설비등록 - 상태 도움화면 내역 조회하는 controller
 ***************************************************************************/

/*=========================================================================
 * 주요 이벤트 
 *-------------------------------------------------------------------------
 *	1) onView()
 *		- 조회버튼 클릭
 *	2) onReg()
 *		- 입력 또는 수정된 작업실 데이터 저장
 *=========================================================================*/

Ext.define('iPlusERP.controller.PR.WPR150.WPR151_WIN01_CT', {
	extend: 'Ext.app.ViewController',

    alias: 'controller.WPR151_WIN01_CT',
    
    pCtrl: false, // 부모 컨트롤
    pSingleFlag: false, // 싱글선택유무
    pParent: '', // 부모 타입
    pParam1: '', // 공통코드
    
	init: function() {
		this.control(
			{
				'WPR151_WIN01 #grid_01': {
					itemdblclick: this.onitemdblclick
				},
				'WPR151_WIN01 textfield': {
					change: this.onChange,
					keydown: this.onKeyDown
				}
			}
		);
	},
	
	// 조회버튼 클릭
	onView: function() {
		var me = this;
		
		var grid = me.getView().down('#grid_01');
		var store = me.getViewModel().getStore('gridStore_01');
		
		store.load({
			params: {
				CODE_ID1: me.pParam1,
				GBN: (me.pParent == 'WORKCENTER') ? '02' : '01',
				OPMAN_CODE: gUserId
			},
			callback: function(records, op, success) {
				if (success) {
//					console.log(records);
				}
			}
		});
	},
	
	onitemdblclick: function(view, record, item, index, e, eOpts) {
		var me = this;
		
		if (me.pSingleFlag == '1') {
			me.pCtrl.onSet_PopValue(record, me.pParent);
			
			me.getView().close();
			return;
		}
	},
	
	onChange: function(field, value) {
		var me = this;
		
		var grid = field.up('grid');
		var store = grid.getStore();
		
		if (value == '') {
			field.getTrigger('clear').hide();
			me.filterStore(field, value, store);
			lastFilterValue = value;
		} else if (value && value !== lastFilterValue) {
			field.getTrigger('clear')[(value.length >0) ? 'show' : 'hide']();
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
//	                	 console.log(item);
	                     return item.get('CODE_NAME_FULL').toLowerCase().indexOf(value.toLowerCase()) > -1;
	                 }
	             })
	        ];
	        store.filter(filters);
	    }
	},
	
	onClearTriggerClick: function(field) {
		var me = this;
		
		var store = field.up('grid').getStore();
		field.setValue();
		store.clearFilter();
		field.getTrigger('clear').hide();
		
		me.onView();
	},
	
	onKeyDown: function(textfield, event, options) {
		var me = this;
		
		var grid = textfield.up('grid');
		
		if(event.getKey() == event.ENTER){
            this.onView();
        } else if (event.getKey() == 40) {
        	grid.getView().focusRow(0);
        	grid.getSelectionModel().select(0);
        }
	}
});