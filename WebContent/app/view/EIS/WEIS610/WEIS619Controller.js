/***************************************************************************
 * 프로그램명 : 경영자정보>영업팀>매출그룹별 매출내역
 * 파  일  명 : WEIS619_CT.js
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
Ext.define('iPlusERP.controller.EIS.WEIS610.WEIS619Controller', {
	extend: 'Ext.app.ViewController',

    alias: 'controller.WEIS619',
    
    rSelect: 0,
	
	init: function() {
		this.control(
			{
				'WEIS619': {
//					show : this.onViewShow
				},
				'WEIS619 textfield': {
					keypress: this.onKeyPress,
				},
				'WEIS619 combobox': {
					change: this.onComboChange,
				},
			}
		);
		
		this.onSetCombo_FactoryCode(); // 사업장 콤보 
//		onSetCommonCombo(this, 'cboStore_Agg_Cust', '520'); //매출집계거래처
	},
	
	onComboChange: function( Field, newValue, oldValue, eOpts){
		var me = this;
		console.log(Field.name);
		if(Field.name == 'AGG_CUSTOMER'){
			me.onView();
		}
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
		
		me.onList_Grid();
		

	},
	
	// 조회
	onList_Grid: function() {
		var me = this;
		
		var grid = me.getView().down('#grid_01');
		var store = me.getViewModel().getStore('store_01');
		
		var dtFromdate   = Ext.util.Format.date(me.getView().down('#dtFromdate').getValue(), 'Ymd');
		var dtTodate	 = Ext.util.Format.date(me.getView().down('#dtTodate').getValue(), 'Ymd');

		var aggCustomer	= me.getView().down('#cboAGG_CUSTOMER').getValue() ? me.getView().down('#cboAGG_CUSTOMER').getValue() : '';	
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
				AGG_CUTTOMER: aggCustomer,
				SEARCH_ITEM: SearchItem,
				CHKEXT_FLAG: chkExtFlag
			},
			callback: function(records, op, success) {
				if (success) {
					
					
				}
			}
		});
	},	
	
	onKeyPress: function(field, event, options) {
		var me = this;
		
		switch (field.itemId) {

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
	
	onClearTriggerClick: function(field) {
    	var me = this;
    	
    	field.setValue('');
    },
});