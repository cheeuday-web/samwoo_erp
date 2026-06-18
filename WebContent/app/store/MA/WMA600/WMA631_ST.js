Ext.define('iPlusERP.store.MA.WMA600.WMA631_ST', {
	extend: 'Ext.app.ViewModel',
	alias: 'viewmodel.WMA631_ST',
	
	stores: {
		getData: {
			fields: [
				{ name: 'YEAR_MONTH', type: 'date', dateReadFormat: 'Ymd' }
			],
			autoLoad: false,
			proxy: {
				type: 'ajax',
				api: {
					read: Ext.manifest.api_url + '/com/MA/WMA600/jvWMA631_01_LIST'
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
		
        cboStore_Factory: {
			autoLoad: false,
			proxy: {
				type: 'ajax',
				api: {
					read: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101'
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
        
        storeCombo_05: {
        	data: [
//        		{CODE_ID: '1', CODE_NAME: '제품창고'},
//        		{CODE_ID: '2', CODE_NAME: '생산현장창고'},
        		{CODE_ID: '3', CODE_NAME: '자재창고'},
//        		{CODE_ID: '4', CODE_NAME: '외부창고'},
//        		{CODE_ID: '5', CODE_NAME: '사급창고'},
//        		{CODE_ID: '6', CODE_NAME: 'C/S창고'}
        	]
        },
	}
});