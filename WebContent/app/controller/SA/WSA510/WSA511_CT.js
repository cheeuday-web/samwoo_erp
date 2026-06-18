/***************************************************************************
 * 프로그램명 : 영업관리>매출관리>매출마감처리 현황
 * 파  일  명 : WSA511_CT.js
 * 작  성  자 : 박선희
 * 작  성  일 : 2019.04.26
 * 수정이력 
 *    1. 2019.04.26
 *       - 수정자   : 박선희
 *       - 수정내역 : 

 * 설      명 : 매출마감처리 현황 controller
 ***************************************************************************/
Ext.define('iPlusERP.controller.SA.WSA510.WSA511_CT', {
	extend: 'Ext.app.ViewController',
    alias: 'controller.WSA511_CT',
     
	init: function() {
		this.control(
			{
				'WSA511_VW': {
					
				},
				'WSA511_VW textfield': {
					specialkey: this.onKeyPress
				}
			}
		);
		
		this.onSet_cboStore_Factory(); // 사업장
		this.onSet_Factory();
		
	},
	
	onSet_Factory: function() {
		var me = this;
		
		me.getView().down('#FACTORY').setValue(gFactoryCode);
	},
	
	onKeyPress: function(textfield, event, options) {
		var me = this;
		if(event.getKey() == event.ENTER){

			me.onView();				

        }
	},
	
	onSet_cboStore_Factory: function(){	//사업장
		var me = this;
		
		var store = this.getViewModel().getStore('storeCombo_01');
		store.load({
			params: {
				EMPLOYEE_NO : gUserId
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
	
	onView: function() {
		var me = this;
		
		var store = me.getViewModel().getStore('store_01');
		
		
		store.load({
			params: {
				FACTORY	: (me.getView().down('#FACTORY').getValue() ? me.getView().down('#FACTORY').getValue() : ''),
				dtFromdate: Ext.util.Format.date(me.getView().down('#dtFromdate').getValue(), 'Ymd'),
				dtTodate: Ext.util.Format.date(me.getView().down('#dtTodate').getValue(), 'Ymd'),
				SearchOrdCus: me.getView().down('#SearchOrdCus').getValue(),
				SearchItem: me.getView().down('#SearchItem').getValue(),
				OPMAN_CODE: gUserId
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
	
	onExcel: function(btn) {
		var me = this;
		
		var grid = me.getView().down('#grid_01');
		var store = grid.getStore();
		
		if (store.getCount() > 0) {
			grid.saveDocumentAs({
				type: 'xlsx',
				title: '매출마감처리현황 리스트',
				fileName: '매출마감처리현황 리스트.xlsx',
				includeSummary: true
			});
		}
	}
});