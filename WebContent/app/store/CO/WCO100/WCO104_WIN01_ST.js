Ext.define('iPlusERP.store.CO.WCO100.WCO104_WIN01_ST', {
	extend: 'Ext.app.ViewModel',
	alias: 'viewmodel.WCO104_WIN01_ST',
	
	stores: {
		store_01: {
			fields: [
				{name: 'DELETE', type: 'bool'},
				{name: 'DONT_DELETE_FLAG', type: 'bool'},
				{name: 'NOT_USE_FLAG', type: 'bool'},
				{name: 'NOW_QTY_FLAG', type: 'bool'},
				{name: 'SUBUL_FLAG', type: 'bool'},
				{name: 'SAFE_INVOICE_CALL_FLAG', type: 'bool'},
				{name: 'DEFAULT_CHK', type: 'bool'}
			],
			autoLoad: false,
			proxy: {
				type: 'ajax',
				api: {
					create: Ext.manifest.api_url + '/com/CO/WCO100/jvWCO103_01_IUD',
					read: Ext.manifest.api_url + '/com/CO/WCO100/jvWCO103_01_LIST',
					update: Ext.manifest.api_url + '/com/CO/WCO100/jvWCO103_01_IUD',
					destroy: Ext.manifest.api_url + '/com/CO/WCO100/jvWCO103_01_IUD'
				},
				reader: {
					type: 'json',
					rootProperty: 'data'
				},
				writer: {
					type: 'json',
					//그리드 row의 모든값 전송
					writeAllFields: true,
					//필수속성값
					encode : true,
					//server (request param id)
					rootProperty: 'data'
				}
			}
        },
        store_02: {
			fields: [
				{name: 'DELETE', type: 'bool'},
				{name: 'DONT_DELETE_FLAG', type: 'bool'},
				{name: 'NOT_USE_FLAG', type: 'bool'},
				{name: 'NOW_QTY_FLAG', type: 'bool'},
				{name: 'SUBUL_FLAG', type: 'bool'},
				{name: 'SAFE_INVOICE_CALL_FLAG', type: 'bool'},
				{name: 'DEFAULT_CHK', type: 'bool'}
			],
			autoLoad: false,
			proxy: {
				type: 'ajax',
				api: {
					create: Ext.manifest.api_url + '/com/CO/WCO100/jvWCO103_01_IUD',
					read: Ext.manifest.api_url + '/com/CO/WCO100/jvWCO103_01_LIST',
					update: Ext.manifest.api_url + '/com/CO/WCO100/jvWCO103_01_IUD',
					destroy: Ext.manifest.api_url + '/com/CO/WCO100/jvWCO103_01_IUD'
				},
				reader: {
					type: 'json',
					rootProperty: 'data'
				},
				writer: {
					type: 'json',
					//그리드 row의 모든값 전송
					writeAllFields: true,
					//필수속성값
					encode : true,
					//server (request param id)
					rootProperty: 'data'
				}
			}
        },
        storeCombo_01: {
        	data: [
        		{CODE_ID: '1', CODE_NAME: '제품창고'},
        		{CODE_ID: '2', CODE_NAME: '생산현장창고'},
        		{CODE_ID: '3', CODE_NAME: '자재창고'},
        		{CODE_ID: '4', CODE_NAME: '외부창고'},
        		{CODE_ID: '5', CODE_NAME: '사급창고'}
        	]
        },
        storeCombo_02: {
			autoLoad: true,
			proxy: {
				type: 'ajax',
				api: {
					read: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101'
				},
				extraParams: {
					SYS_ID: window.localStorage.getItem('sysId'),
					LANG_CD: window.localStorage.getItem('lang'),
					CODE_ID1: '132'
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