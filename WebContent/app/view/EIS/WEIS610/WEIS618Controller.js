/***************************************************************************
 * 프로그램명 : 경영자정보>영업팀>거래처제품별 단가변동추이 
 * 파  일  명 : WEIS618_CT.js
 * 작  성  자 : 박우재
 * 작  성  일 : 2023.02.27
 * 수정이력 
 *    1. 
 *       - 수정자   : 박우재
 *       - 수정내역 : 2023.02.28
 *    2. 
 *       - 수정자   : 
 *       - 수정내역 : 

 * 설      명 : 거래처제품별 단가변동추이 controller
 ***************************************************************************/
Ext.define('iPlusERP.controller.EIS.WEIS610.WEIS618Controller', {
	extend: 'Ext.app.ViewController',
    alias: 'controller.WEIS618',
    rSelect: 0,
	
	init: function() {
		this.control(
			{
				'WEIS618': {
//					show : this.onViewShow
				},
				'WEIS618 textfield': {
					keypress: this.onKeyPress,
				},
			}
		);
		
		this.onSetCombo_FactoryCode(); // 사업장 콤보 
	},
	
	onViewShow : function(){
		var me = this;
		me.onView();
	},
	
	onSetCombo_FactoryCode: function() {
		var me = this;
		
		var store = this.getViewModel().getStore('cboStore_FactoryInfo');
		store.load({
			params: {
				EMPLOYEE_NO: ''
			},
			callback: function(records, op, success) {
				if (success) {
					me.getView().down('#cbo_FactoryInfo').setValue(gFactoryCode);
				}
			}
		});
	},
	
	// 조회버튼 클릭
	onView: function() {
		var me = this;
		console.log("**onView**");
		me.onList_Grid();
	},
	

	
	// 조회
	onList_Grid: function() {
		var me = this;
		console.log("**onList_Grid**");
		var grid = me.getView().down('#grid_01');
		var store = me.getViewModel().getStore('store_01');
		
		var dtFromdate   = Ext.util.Format.date(me.getView().down('#dtFromdate').getValue(), 'Ymd');
		var dtTodate	 = Ext.util.Format.date(me.getView().down('#dtTodate').getValue(), 'Ymd');
		var SearchOrdCus = me.getView().down('#SearchOrdCus').getValue() ? me.getView().down('#SearchOrdCus').getValue() : '';
		var SearchOrd	 = me.getView().down('#SearchOrd').getValue() ? me.getView().down('#SearchOrd').getValue() : '';
		var SearchItem   = me.getView().down('#SearchItem').getValue() ? me.getView().down('#SearchItem').getValue() : '';
		var chkExtFlag   = me.getView().down('#chkExtFlag').getValue();
		
		if (chkExtFlag) {
			chkExtFlag = '1';
		} else {
			chkExtFlag = '0';
		}
		
		grid.store.sorters.clear();
		store.load({
			params: {
				FACTORY_CODE: gFactoryCode,
				SEARCH_FROM_DATE: dtFromdate,
				SEARCH_TO_DATE: dtTodate,
				SEARCH_ORDCUS: SearchOrdCus,
				SEARCH_ORD: SearchOrd,
				SEARCH_ITEM: SearchItem,
				CHKEXT_FLAG: chkExtFlag
			},
			callback: function(records, op, success) {
				if (success) {
//					grid.getView().refresh();
//					
//					if (records.length > 0) {
//						grid.getSelectionModel().select(me.rSelect);
//					}
				}
			}
		});
	},	
	
	onKeyPress: function(field, event, options) {
		var me = this;
		
		switch (field.itemId) {
			case 'SearchOrdCus': {
				if(event.getKey() == event.ENTER){
		            this.onView();
		        }
				break;
			}
			case 'SearchOrd': {
				if(event.getKey() == event.ENTER){
		            this.onView();
		        }
				break;
			}
			case 'SearchItem': {
				if (event.getKey() == event.ENTER) {
					me.onView();
				}
				break;
			}
		}
	},
	
	onExcel: function(btn) {
		var me = this;
		
		var grid = me.getView().down('#grid_01');
		var store = grid.getStore();
		
		if (store.getCount() > 0) {
			grid.saveDocumentAs({
				type: 'xlsx',
				title: '거래처제품별 단가변동추이',
				fileName: '거래처제품별 단가변동추이 리스트.xlsx',
				includeSummary: true
			});
		}
	},
});