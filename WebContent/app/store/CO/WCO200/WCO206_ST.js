Ext.define('iPlusERP.store.CO.WCO200.WCO206_ST', {
	extend: 'Ext.app.ViewModel',
	alias: 'viewmodel.WCO206',
	
	stores: {
		gridStore_PriceList: {			
			fields: [
				{name: 'USE_YN', type: 'bool'},
				{name: 'PRICE_KRW', type: 'number'},
				{name: 'PRICE_USD', type: 'number'},
				{name: 'PRICE_EUR', type: 'number'}
			],
			autoLoad: false,
			proxy: {
				type: 'ajax',
				api: {
					create: Ext.manifest.api_url + '/com/CO/WCO200/jvWCO206_01_IUD',
					read: Ext.manifest.api_url + '/com/CO/WCO200/jvWCO206_01_LIST',
					update: Ext.manifest.api_url + '/com/CO/WCO200/jvWCO206_01_IUD',
					destroy: Ext.manifest.api_url + '/com/CO/WCO200/jvWCO206_01_IUD'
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
		gridStore_PriceManager: {			
			fields: [
				{ name: 'DELETE', type: 'bool' },
				{ name: 'USE_YN', type: 'bool' },
				{ name: 'PRICE', type: 'number' },
				{ name: 'CTP', type: 'number' },
				{ name: 'LVL_AMT', type: 'number' }
				
			],
			autoLoad: false,
			proxy: {
				type: 'ajax',
				api: {
					create: Ext.manifest.api_url + '/com/CO/WCO200/jvWCO205_02_IUD',
					read: Ext.manifest.api_url + '/com/CO/WCO200/jvWCO205_02_LIST',
					update: Ext.manifest.api_url + '/com/CO/WCO200/jvWCO205_02_IUD',
					destroy: Ext.manifest.api_url + '/com/CO/WCO200/jvWCO205_02_IUD'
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