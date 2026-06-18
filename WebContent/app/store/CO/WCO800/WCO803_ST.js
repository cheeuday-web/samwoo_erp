Ext.define('iPlusERP.store.CO.WCO800.WCO803_ST', {
	extend: 'Ext.app.ViewModel',
	alias: 'viewmodel.WCO803_ST',
	
	stores: {
        store_01: {
        	fields: [
        		{name: 'OPTIME', type: 'date', dateReadFormat: 'YmdHi', dateWriteFormat: 'YmdHi'}
        	],
			autoLoad: false,
			proxy: {
				type: 'ajax',
				api: {
					create: Ext.manifest.api_url + '/com/CO/WCO800/jvWCO803_01_IUD',
					read: Ext.manifest.api_url + '/com/CO/WCO800/jvWCO803_01_LIST',
					update: Ext.manifest.api_url + '/com/CO/WCO800/jvWCO803_01_IUD',
					destroy: Ext.manifest.api_url + '/com/CO/WCO800/jvWCO803_01_IUD'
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
        storeCombo_TV: {
			autoLoad: true,
			proxy: {
                type: 'ajax',
				url: Ext.manifest.api_url + '/com/CO/WCO800/jvWCO800_01_LIST',
				reader: {
					type: 'json',
					rootProperty: 'data'
				},
				writer: {
					type: 'json',
					//그리드 row의 모든값 전송
					writeAllFields: true,
					//필수속성값
					encode : true,
					//server (request param id)
					rootProperty: 'data'
				}
            }
		}
    }
})