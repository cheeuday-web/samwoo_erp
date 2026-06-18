/***************************************************************************
 * 프로그램명 : 생산 CPAA현황 WIN
 * 파  일  명 : WSA321Controller_WIN01
 * 작  성  일 : 2023.09.14
 * 수정이력 
 *    1. 
 *       - 수정자   : 
 *       - 수정내역 : 

 * 설      명 : 생산 CPAA현황 WIN
 ***************************************************************************/
Ext.define('iPlusERP.controller.SA.WSA320.WSA321Controller_WIN01', {
	extend: 'Ext.app.ViewController',
	alias: 'controller.WSA321_WIN01',

	init: function () {
		this.control(
			{
				'WSA321_WIN01_VW': {
					boxready: 'onBoxReady'
				},
			}
		);
		
		this.getView().down('#cboPlant').setValue(['001', '002', '003']); // 사업장
	},

	onBoxReady: function () {
		var me = this;

		me.onView();
	},

	// Order현황 조회
	onView: function () {
		var me = this;

		const grid = me.getView().down('#gridCapaList');
		const store = me.getViewModel().getStore('storeCapaList');

		store.load({
			params: {   // 날짜 값 확인하기
				PROD_DATE_FROM: Ext.util.Format.date(me.getView().down('#df_Search01_ToDate').getValue(), 'Ymd'),
				PROD_DATE_TO: Ext.util.Format.date(me.getView().down('#df_Search01_FromDate').getValue(), 'Ymd'),
				PLANT_CODE: me.getView().down('#cboPlant').getValue().toString(),
			},
			callback: function (records, op, success) {
				if (success) {
					if (records.length == 0) {
						return;
					}

				}
			}
		});

	},

});

