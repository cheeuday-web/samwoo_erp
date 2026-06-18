/***************************************************************************
 * 프로그램명 : 영업관리 > 수주관리 > 수주현황
 * 파  일  명 : WSA322_ST
 * 작  성  자 : 박선희
 * 작  성  일 : 2019.04.25
 * 수정이력 
 *    1. 2019.04.25
 *       - 수정자   : 박선희
 *       - 수정내역 : 

 * 설      명 : 수주현황 store
 ***************************************************************************/
Ext.define('iPlusERP.store.MA.WMA100.WMA110_ST', {
	extend: 'Ext.app.ViewModel',
	alias: 'viewmodel.WMA110_ST',	
	stores: {
        store_01: {
        	fields : [
				{name : 'CF_DATE', type: 'date', dateWriteFormat: 'Ymd', dateReadFormat: 'Ymd'},
				{name : 'ORDER_DELIVERY_DATE', type: 'date', dateWriteFormat: 'Ymd', dateReadFormat: 'Ymd'},
				{name : 'CNFRM_DELIVERY_DATE', type: 'date', dateWriteFormat: 'Ymd', dateReadFormat: 'Ymd'},
				{name : 'DELIVERY_DATE', type: 'date', dateWriteFormat: 'Ymd', dateReadFormat: 'Ymd'},
				{name : 'REQ_DATE', type: 'date', dateWriteFormat: 'Ymd', dateReadFormat: 'Ymd'},
				{name : 'CNFRM_DATE', type: 'date', dateWriteFormat: 'Ymd', dateReadFormat: 'Ymd'},
				{name : 'INPUT_DATE', type: 'date', dateWriteFormat: 'Ymd', dateReadFormat: 'Ymd'},
				{name: 'REQ_QTY', type: 'float'},
				{name: 'PURCHASE_QTY', type: 'float'},
				{name: 'INPUT_QTY', type: 'float'},
				{name: 'NOT_INPUT_QTY', type: 'float'},
				{name: 'ORDER_QTY', type: 'float'}
			],
			autoLoad: false,
			proxy: {
				type: 'ajax',
				api: {
					read: Ext.manifest.api_url + '/com/MA/WMA100/jvWMA110_01_LIST'
				},
				reader: {
					type: 'json',
					rootProperty: 'data'
				},
				writer: {
					type: 'json',
					writeAllFields: true,
					encode : true,
					rootProperty: 'data'
				},
				//DB와 JAVA Servlet에서 오류 발생시 오류 메세지 처리----------------------------------------
				listeners: {
					exception: function(proxy, response, operation){
						var obj = Ext.JSON.decode(response.responseText);
						Ext.MessageBox.show({
							title: '에러',
							msg: obj.message,
							icon: Ext.MessageBox.ERROR,
							buttons: Ext.Msg.OK
						});		
					}
				}
			}
		},		
		storeCombo_Plant: {
			autoLoad: true,
			proxy: {
				type: 'ajax',
				url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
				extraParams: {
					SYS_ID: window.localStorage.getItem('sysId'),
					LANG_CD: window.localStorage.getItem('lang'),
					CODE_ID1: '132'
				},
				reader: {
					type: 'json',
					rootProperty: 'data'
				}
			}
        },
    }
});