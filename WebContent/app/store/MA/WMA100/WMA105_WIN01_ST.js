/***************************************************************************
 * 프로그램명 : 구매자재>구매등록>구매확정 도움폼 조회
 * 파  일  명 : WMA104_WIN01_ST.js
 * 작  성  자 : 최종윤
 * 작  성  일 : 2018.11.21
 * 수정이력 
 *    1. 2018.11.21
 *       - 수정자   : 최종윤
 *       - 수정내역 : 

 * 설      명 : 구매확정화면 store
 ***************************************************************************/
Ext.define('iPlusERP.store.MA.WMA100.WMA105_WIN01_ST', {
	extend: 'Ext.app.ViewModel',
	alias: 'viewmodel.WMA105_WIN01_ST',
	
	stores: {
		storeCombo_01: {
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
        storeCombo_02: {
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
        gridStore_01: { 
        	fields : [
    			{name: 'PLAN_DATE', type: 'date', dateReadFormat: 'Ymd', dateWriteFormat: 'Ymd'},
    			{name: 'NOT_INPUT_QTY', type: 'float'},
    			{name: 'NOT_OUTPUT_QTY', type: 'float'},
    			{name: 'SAFE_INVOICE', type: 'float'},
    		],
        	autoLoad: false,	
        	proxy: {
        		type: 'ajax',
        		api: {
        			read: Ext.manifest.api_url + '/com/MA/WMA100/jvWMA105_WIN01_LIST'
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
        
        gridStore_02: {  
        	fields : [
				{name: 'ORDER_DATE', type: 'date', dateReadFormat: 'Ymd', dateWriteFormat: 'Ymd'},
				{name: 'DELIVERY_DATE', type: 'date', dateReadFormat: 'Ymd', dateWriteFormat: 'Ymd'},
				{name: 'MAX_INPUT_DATE', type: 'date', dateReadFormat: 'Ymd', dateWriteFormat: 'Ymd'},
			],
        	autoLoad: false,	
        	proxy: {
        		type: 'ajax',
        		api: {
        			read: Ext.manifest.api_url + '/com/MA/WMA100/jvWMA105_WIN02_LIST'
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
        
        gridStore_03: { 
        	fields : [
    			{name: 'OUT_DATE', type: 'date', dateReadFormat: 'Ymd', dateWriteFormat: 'Ymd'},
    			{name: 'REQ_DATE', type: 'date', dateReadFormat: 'Ymd', dateWriteFormat: 'Ymd'},
    		],
        	autoLoad: false,	
        	proxy: {
        		type: 'ajax',
        		api: {
        			read: Ext.manifest.api_url + '/com/MA/WMA100/jvWMA105_WIN03_LIST'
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
        }
    }
});