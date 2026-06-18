/***************************************************************************
 * 프로그램명 : 구매자재 > 수불관리 > 기초수불등록
 * 파  일  명 : WMA636_ST.js
 * 작  성  자 : 손다연
 * 작  성  일 : 2020.03.04
 * 수정이력 
 *    1. 2020.03.04
 *       - 수정자   : 손다연
 *       - 수정내역 : 

 * 설      명 : 기초수불등록 
 ***************************************************************************/
Ext.define('iPlusERP.store.MA.WMA600.WMA636_ST', {
	extend: 'Ext.app.ViewModel',
	alias: 'viewmodel.WMA636_ST',
	
	stores: {
		gridStore_01: {
			fields: [
				{ 	name: 'INVOICE_QTY', 		type: 'float',
					convert: function (value) {
						return (value > 0) ? parseFloat(value) : null;
					}
				},
				{ 	name: 'INVOICE_UPRICE', 	type: 'float',
					convert: function (value) {
						return (value > 0) ? parseFloat(value) : null;
					}
				},
				{ 	name: 'INVOICE_PRICE',		type: 'float',
					convert: function (value) {
						return (value > 0) ? parseFloat(value) : null;
					}
				}
			],
			autoLoad: false,
			proxy: {
				type: 'ajax',
				api: {
					create: Ext.manifest.api_url + '/com/MA/WMA600/jvWMA636_01_IUD',
					read: Ext.manifest.api_url + '/com/MA/WMA600/jvWMA636_01_LIST',
					update: Ext.manifest.api_url + '/com/MA/WMA600/jvWMA636_01_IUD',
					destroy: Ext.manifest.api_url + '/com/MA/WMA600/jvWMA636_01_IUD'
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
        
        cboStore_Warehouse: {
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
        
        cboStore_MaterialFlag: {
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
        
        cboStore_ZeroFlag: {
        	data: [
        		{CODE_ID: '1', CODE_NAME: '기초재고수량 0 제외'},
        		{CODE_ID: '0', CODE_NAME: '기초재고수량 0 포함'}
        	]
        }
	}
});