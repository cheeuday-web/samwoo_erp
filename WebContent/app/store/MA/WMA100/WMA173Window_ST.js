Ext.define('iPlusERP.store.MA.WMA100.WMA173Window_ST', {
	extend: 'Ext.app.ViewModel',
	alias: 'viewmodel.WMA173Window',
	
	stores: {
		gridStore_Statement: {
			autoLoad: false,
			proxy: {
				type: 'ajax',
				api: {
					read: Ext.manifest.api_url + '/com/MA/WMA100/jvWMA173_Window_01_LIST'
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
	}
})