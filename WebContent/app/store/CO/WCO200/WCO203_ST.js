Ext.define('iPlusERP.store.CO.WCO200.WCO203_ST', {
	extend: 'Ext.app.ViewModel',

	alias: 'viewmodel.WCO203_ST',
	
	stores: {		
		storeCustMain: {
			autoLoad: false,
			fields: [
				{name: 'OPENING_DATE', type: 'date', dateReadFormat: 'Ymd', dateWriteFormat: 'Ymd'}
			],
			proxy: {
				type: 'ajax',
				api: {
					read: Ext.manifest.api_url + '/com/CO/WCO200/jvWCO203_01_LIST'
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
        cboStore_BUSINESS_KIND1: { //거래처대분류
        	autoLoad: false,
			proxy: {
				type: 'ajax',
				url: Ext.manifest.api_url + '/com/CO/WCO200/WCO201_01_LIST',
				reader: {
					type: 'json',
					rootProperty: 'data'
				}
			}
        },
        cboStore_BUSINESS_KIND2: { //거래처소분류
        	autoLoad: false,
			proxy: {
				type: 'ajax',
				url: Ext.manifest.api_url + '/com/CO/WCO200/WCO201_02_LIST',
				reader: {
					type: 'json',
					rootProperty: 'data'
				}
			}
        },
        cboStore_DeleteFlag: { //사용여부 선택
        	autoLoad: false,
			proxy: {
				type: 'ajax',
				url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
				reader: {
					type: 'json',
					rootProperty: 'data'
				}
			}
        },
        cboStore_DeleteFlag:{
			autoLoad: true,
			proxy: {
				type: 'ajax',
				url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
				extraParams: {
					CODE_ID1: '122'
				},
				reader: {
					type: 'json',
					rootProperty: 'data'
				}
			}
        }
    }
//	alias: 'viewmodel.WCO203',
//	stores: {
//		gridStore_MetaList: {			
//			fields: [
//				{name: 'GROS_WGT', type: 'number'}
//			],
//			autoLoad: false,
//			proxy: {
//				type: 'ajax',
//				api: {
//					create: Ext.manifest.api_url + '/com/CO/WCO200/jvWCO203_01_IUD',
//					read: Ext.manifest.api_url + '/com/CO/WCO200/jvWCO203_01_LIST',
//					update: Ext.manifest.api_url + '/com/CO/WCO200/jvWCO203_01_IUD',
//					destroy: Ext.manifest.api_url + '/com/CO/WCO200/jvWCO203_01_IUD'
//				},
//				reader: {
//					type: 'json',
//					rootProperty: 'data'
//				},
//				writer: {
//					type: 'json',
//					writeAllFields: true,
//					encode : true,
//					rootProperty: 'data'
//				}
//			}
//		}
//    }
});