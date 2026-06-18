Ext.define('iPlusERP.store.CO.WCO500.WCO602', {
	extend: 'Ext.app.ViewModel',
	alias: 'viewmodel.WCO602',
	
	stores: {
		gridStore_RC: {
			fields: [
				{ name: 'DELETE', type: 'bool' },
				{ name: 'USE_YN', type: 'bool' }
			],
			autoLoad: false,
			proxy: {
				type: 'ajax',
				api: {
					create: Ext.manifest.api_url + '/com/CO/WCO600/jvWCO601_01_IUD',
					read: Ext.manifest.api_url + '/com/CO/WCO600/jvWCO601_01_LIST',
					update: Ext.manifest.api_url + '/com/CO/WCO600/jvWCO601_01_IUD',
					destroy: Ext.manifest.api_url + '/com/CO/WCO600/jvWCO601_01_IUD',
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
		gridStore_RcUser: {
			autoLoad: false,
			proxy: {
				type: 'ajax',
				api: {
					create: Ext.manifest.api_url + '/com/CO/WCO600/jvWCO602_01_IUD',
					read: Ext.manifest.api_url + '/com/CO/WCO600/jvWCO602_01_LIST',
					update: Ext.manifest.api_url + '/com/CO/WCO600/jvWCO602_01_IUD',
					destroy: Ext.manifest.api_url + '/com/CO/WCO600/jvWCO602_01_IUD',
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