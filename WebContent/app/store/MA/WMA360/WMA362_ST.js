/***************************************************************************
 * 프로그램명 : 구매자재>자재입고관리>매입집계현황
 * 파  일  명 : WMA362_ST.js
 * 작  성  자 : 손다연
 * 작  성  일 : 2019.05.16
 * 수정이력 
 *    1. 2019.05.16
 *       - 수정자   : 손다연
 *       - 수정내역 : 
 * 설      명 : 매입집계현황 화면 store
 ***************************************************************************/
Ext.define('iPlusERP.store.MA.WMA360.WMA362_ST', {
	extend: 'Ext.app.ViewModel',
	alias: 'viewmodel.WMA362_ST',
	
	stores: {
		gridStore_01: {
			fields: [
				{name: 'TOT_PRICE', type: 'number' },
				{name: 'SETTLE_QTY', type: 'number' },
				{name: 'SETTLE_QTY', type: 'number' },
				{name: 'INPUT_UPRICE', type: 'number' },
				{name: 'SETTLE_PRICE', type: 'number' },
				{name: 'VAT_PRICE', type: 'number' },				
				{name : 'ACCOUNT_DATE', type: 'date', dateWriteFormat: 'Ymd', dateReadFormat: 'Ymd'},
			],
			autoLoad: false,
			proxy: {
				type: 'ajax',
				api: {
					read: Ext.manifest.api_url + '/com/MA/WMA360/jvWMA362_01_LIST'
				},
				reader: {
					type: 'json',
					rootProperty: 'data'
				},
				writer: {
					type: 'json',
					writeAllFields: true,
					encode: true,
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
		storeCombo_Plant: { // 사업장
			autoLoad: false,
			proxy: {
				type: 'ajax',
				api: {
					read: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101'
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
				}
			}
        },
        storeCombo_Unit: { // 사업장
			autoLoad: false,
			proxy: {
				type: 'ajax',
				api: {
					read: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101'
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
				}
			}
        },
        panelStore_MaterialFlag: {
        	autoLoad: false,
			proxy: {
				type: 'ajax',
				url: Ext.manifest.api_url + '/com/CO/WCO300/jvWCO302_01_COMBO',
				reader: {
					type: 'json',
					rootProperty: 'data'
				},
				writer: {
					type: 'json',
					writeAllFields: true,
					encode : true,
					rootProperty: 'data'
				}
				
			}
        },
        panelStore_WareHouse_01: {
        	autoLoad: false,
			proxy: {
				type: 'ajax',
				url: Ext.manifest.api_url + '/com/CO/WCO100/jvWCO103_01_LIST',
				reader: {
					type: 'json',
					rootProperty: 'data'
				},
				writer: {
					type: 'json',
					writeAllFields: true,
					encode : true,
					rootProperty: 'data'
				}
			}
        },        
    }
});