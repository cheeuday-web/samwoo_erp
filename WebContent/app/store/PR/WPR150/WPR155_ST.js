/***************************************************************************
 * 프로그램명 : 생산관리>자산관리>실사이력 
 * 파  일  명 : WPR155_ST.js
 * 작  성  자 : 박우재
 * 작  성  일 : 2023.02.21
 * 수정이력 
 *    1. 0000.00.00
 *       - 수정자   : 
 *       - 수정내역 : 

 * 설      명 : 실사이력 store
 ***************************************************************************/
Ext.define('iPlusERP.store.PR.WPR150.WPR155_ST', {
	extend: 'Ext.app.ViewModel',
	alias: 'viewmodel.WPR155_ST',
	
	stores: {
		gridStore_01: {
			fields: [
				{ name: 'PUR_DATE', type: 'date', dateWriteFormat: 'Ymd',
					convert: function(v, record) {
						return (v != null && v != '' ? new Date(v) : null);
					}
				},
//				{ name: 'USE_FLAG', type: 'bool' },
				{ name: 'FINAL_OPTIME', type: 'date', dateWriteFormat: 'Ymd',
					convert: function(v, record) {
						return (v != null && v != '' ? new Date(v) : null);
					}
				},
				{name : 'PUR_AMOUNT', type : 'float' },
			],
			autoLoad: false,
			proxy: {
				type: 'ajax',
				api: {
					create: Ext.manifest.api_url + '/com/PR/WPR150/jvWPR151_01_IUD',
					read: Ext.manifest.api_url + '/com/PR/WPR150/jvWPR155_01_LIST',
					update: Ext.manifest.api_url + '/com/PR/WPR150/jvWPR151_01_IUD',
					destroy: Ext.manifest.api_url + '/com/PR/WPR150/jvWPR151_01_IUD'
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
				url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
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
        storeCombo_EquipKind: { // 설비종류
        	autoLoad: false,
			proxy: {
				type: 'ajax',
				url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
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
        storeCombo_EquipKind2: { // 설비구분
        	autoLoad: false,
			proxy: {
				type: 'ajax',
				url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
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
        
    	storeCombo_Status: { // 실사이력 탭 실사등록 
			autoLoad: false,
			proxy: {
				type: 'ajax',
				url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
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