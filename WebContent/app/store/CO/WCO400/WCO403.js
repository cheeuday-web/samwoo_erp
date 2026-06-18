Ext.define('iPlusERP.store.CO.WCO400.WCO403', {
	extend: 'Ext.app.ViewModel',
	alias: 'viewmodel.WCO403',
	
	stores: {
		gridStore_Language: {
			fields: [
				{ name: 'DELETE', type: 'bool' }
			],
			autoLoad: false, //여기는 false
			proxy: {
				type: 'ajax',
				api: {
					create: Ext.manifest.api_url + '/com/CO/WCO400/jvWCO403_01_IUD',
					read: Ext.manifest.api_url + '/com/CO/WCO400/jvWCO403_01_LIST',
					update: Ext.manifest.api_url + '/com/CO/WCO400/jvWCO403_01_IUD',
					destroy: Ext.manifest.api_url + '/com/CO/WCO400/jvWCO403_01_IUD',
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