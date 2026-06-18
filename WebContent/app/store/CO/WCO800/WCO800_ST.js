Ext.define('iPlusERP.store.CO.WCO800.WCO800_ST', {
	extend: 'Ext.app.ViewModel',
	alias: 'viewmodel.WCO800_ST',
	
	stores: {
        store_01: {
        	fields: [
        		{name: 'OPTIME', type: 'date', dateReadFormat: 'YmdHi', dateWriteFormat: 'YmdHi'}
        	],
			autoLoad: false,
			proxy: {
				type: 'ajax',
				api: {
					create: Ext.manifest.api_url + '/com/CO/WCO800/jvWCO800_01_IUD',
					read: Ext.manifest.api_url + '/com/CO/WCO800/jvWCO800_01_LIST',
					update: Ext.manifest.api_url + '/com/CO/WCO800/jvWCO800_01_IUD',
					destroy: Ext.manifest.api_url + '/com/CO/WCO800/jvWCO800_01_IUD'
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
})