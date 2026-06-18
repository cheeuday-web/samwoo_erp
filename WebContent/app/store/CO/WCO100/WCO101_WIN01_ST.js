Ext.define('iPlusERP.store.CO.WCO100.WCO101_WIN01_ST', {
	extend: 'Ext.app.ViewModel',
	alias: 'viewmodel.WCO101_WIN01_ST',
	
	stores: {
		store_01: {
			autoLoad: false,
			proxy: {
				type: 'ajax',
				api: {
					create: Ext.manifest.api_url + '/com/CO/WCO100/jvWCO101_WIN01_IUD',
					read: Ext.manifest.api_url + '/com/CO/WCO100/jvWCO101_WIN01_LIST',
					update: Ext.manifest.api_url + '/com/CO/WCO100/jvWCO101_WIN01_IUD',
					destroy: Ext.manifest.api_url + '/com/CO/WCO100/jvWCO101_WIN01_IUD'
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
        storeCOMBO_01: {
        	data: [
        		{CODE_ID: '1', CODE_NAME: '공통'},
        		{CODE_ID: '2', CODE_NAME: '인사급여'},
        		{CODE_ID: '3', CODE_NAME: '생산'},
        		{CODE_ID: '4', CODE_NAME: '자재'},
        		{CODE_ID: '5', CODE_NAME: '영업'},
        		{CODE_ID: '6', CODE_NAME: '회계'},
        		{CODE_ID: '7', CODE_NAME: '원가'},
        		{CODE_ID: '8', CODE_NAME: '무역'},
        		{CODE_ID: '9', CODE_NAME: '설비'},
        		{CODE_ID: '0', CODE_NAME: '전체'}
        	]
        }
    }
});