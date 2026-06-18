
Ext.define('iPlusERP.store.SA.WSA500.WSA501_WIN02_ST', {
	extend: 'Ext.app.ViewModel',
	alias: 'viewmodel.WSA501_WIN02_ST',
	
	stores: {
		cboStore_BUSINESS_KIND1: { //거래처대분류
        	autoLoad: false,
			proxy: {
				type: 'ajax',
				url: Ext.manifest.api_url + '/com/CO/WCO200/jvWCO201_01_LIST',
				reader: {
					type: 'json',
					rootProperty: 'data'
				}
			}
        },
		gridStore_Customer: {
			fields: [
				{name: 'SELECT', type: 'bool'},
				{name: 'DELETE', type: 'bool'}
			],
			autoLoad: false,
			proxy: {
				type: 'ajax',
				api: {
					read: Ext.manifest.api_url + '/com/SA/WSA500/jvWSA501_05_LIST'
				},
	        	extraParams: {
	        		ITEM_GBN: '',
	        	},
				reader: {
					type: 'json',
					rootProperty: 'data',
					totalProperty: 'totalCount'
				},
				writer: {
					type: 'json',
					writeAllFields: true,
					encode : true,
					rootProperty: 'data'
				}
			}
	    },
	    gridStore_SelectCustomer: {
	    	fields: [
				{name: 'SELECT', type: 'bool'},
				{name: 'DELETE', type: 'bool'}
			],
			autoLoad: false,
			proxy: {
				type: 'ajax',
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
