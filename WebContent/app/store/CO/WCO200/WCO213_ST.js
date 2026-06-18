Ext.define('iPlusERP.store.CO.WCO200.WCO213_ST', {
	extend: 'Ext.app.ViewModel',
	alias: 'viewmodel.WCO213',

	stores: {

		store_01: {
			fields: [
				{ name: 'DELETE', type: 'bool' }
			],
			autoLoad: false,
			proxy: {
				type: 'ajax',
				api: {
					create: Ext.manifest.api_url + '/com/CO/WCO200/WCO213_01_IUD',
					read: Ext.manifest.api_url + '/com/CO/WCO200/WCO213_01_LIST',
					update: Ext.manifest.api_url + '/com/CO/WCO200/WCO213_01_IUD',
					destroy: Ext.manifest.api_url + '/com/CO/WCO200/WCO213_01_IUD'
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
				}
			}
		},
		store_02: {
			fields: [
				{ name: 'DELETE', type: 'bool' }
			],
			autoLoad: false,
			proxy: {
				type: 'ajax',
				api: {
					create: Ext.manifest.api_url + '/com/CO/WCO200/WCO213_02_IUD',
					read: Ext.manifest.api_url + '/com/CO/WCO200/WCO213_02_LIST',
					update: Ext.manifest.api_url + '/com/CO/WCO200/WCO213_02_IUD',
					destroy: Ext.manifest.api_url + '/com/CO/WCO200/WCO213_02_IUD'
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
				}
			}
		},
		store_03: {
			autoLoad: false,
			groupField: 'FOLDER_TYPE_NAME',
			proxy: {
				type: 'ajax',
				api: {
					read: Ext.manifest.api_url + '/com/CO/WCO200/WCO213_03_LIST'
				},
				reader: {
					type: 'json',
					rootProperty: 'data'
				}
			}
		}

	}
});