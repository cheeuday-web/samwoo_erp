Ext.define('iPlusERP.store.CO.WCO100.WCO101_ST', {
	extend: 'Ext.app.ViewModel',
	alias: 'viewmodel.WCO101',
	
	stores: {
		store_01: {
			fields: [
				{name: 'AUTOSEQ_FLAG', type: 'bool'},
				{name: 'CODE_FIX_FLAG', type: 'bool'}
			],
			autoLoad: false,
			proxy: {
				type: 'ajax',
				api: {
					create: Ext.manifest.api_url + '/com/CO/WCO100/jvWCO_101_01_IUD',
					read: Ext.manifest.api_url + '/com/CO/WCO100/jvF_CO_101_01_LIST',
					update: Ext.manifest.api_url + '/com/CO/WCO100/jvWCO_101_01_IUD',
					destroy: Ext.manifest.api_url + '/com/CO/WCO100/jvWCO_101_01_IUD'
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
        store_02: {
			fields: [
				{name: 'USE_YN', type: 'bool'},
				{name: 'TAT', type: 'number'},
				{name: 'DELETE', type: 'bool'},
			],        	
			autoLoad: false,
			proxy: {
				type: 'ajax',
				api: {
					create: Ext.manifest.api_url + '/com/CO/WCO100/jvWCO_101_01_IUD',
					read: Ext.manifest.api_url + '/com/CO/WCO100/jvF_CO_101_02_LIST',
					update: Ext.manifest.api_url + '/com/CO/WCO100/jvWCO_101_01_IUD',
					destroy: Ext.manifest.api_url + '/com/CO/WCO100/jvWCO_101_01_IUD'
				},
				reader: {
					type: 'json',
					rootProperty: 'data'
				},
				writer: {
					type: 'json',
					writeAllFields: true,
					encode : true,
					rootProperty: 'TCO101VO_DETAIL'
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
        },
        cboStore_Lang: {
        	data: [
        		{CODE_ID: 'ko_KR', CODE_NAME: '한국'},
        		{CODE_ID: 'en_US', CODE_NAME: '영어'},
        		{CODE_ID: 'zh_CN', CODE_NAME: '중국'},
        		{CODE_ID: 'vi_VN', CODE_NAME: '베트남'},
        		{CODE_ID: 'th_TH', CODE_NAME: '태국'}
        	]
        }
    }
});