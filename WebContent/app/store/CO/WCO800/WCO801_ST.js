Ext.define('iPlusERP.store.CO.WCO800.WCO801_ST', {
	extend: 'Ext.app.ViewModel',
	alias: 'viewmodel.WCO801_ST',
	
	stores: {
        store_01: {
			autoLoad: false,
			fields: [
            	{name: 'OPTIME', type: 'date', dateReadFormat: 'YmdHi', dateWriteFormat: 'YmdHi'},
            ],
			proxy: {
				type: 'ajax',
				api: {
					read: Ext.manifest.api_url + '/com/CO/WCO800/jvWCO801_01_LIST'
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
//        store_02: {
//
//			autoLoad: false,
//			proxy: {
//				type: 'ajax',
//				api: {
//					create: Ext.manifest.api_url + '/com/CO/WCO800/jvWCO801_01_IUD',
//					update: Ext.manifest.api_url + '/com/CO/WCO800/jvWCO801_01_IUD',
//					destroy: Ext.manifest.api_url + '/com/CO/WCO800/jvWCO801_01_IUD'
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
//        }
    }
})