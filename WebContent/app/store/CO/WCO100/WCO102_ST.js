Ext.define('iPlusERP.store.CO.WCO100.WCO102_ST', {
	extend: 'Ext.app.ViewModel',
	alias: 'viewmodel.WCO102',

	stores: {
		store_Grid_Main: {
			fields: [
				{ name: 'DELETE', type: 'bool' },
				{ name: 'MES_YN', type: 'bool' },
				{ name: 'IMPORT_YN', type: 'bool' },
				{ name: 'USE_YN', type: 'bool' },
				{ name: 'REG_DT', type: 'date', dateReadFormat: 'YmdHis' },
				{ name: 'MOD_DT', type: 'date', dateReadFormat: 'YmdHis' }
			],
			autoLoad: false,
			proxy: {
				type: 'ajax',
				api: {
					create: Ext.manifest.api_url + '/com/CO/WCO100/jvWCO102_01_IUD',
					read: Ext.manifest.api_url + '/com/CO/WCO100/jvWCO102_01_LIST',
					update: Ext.manifest.api_url + '/com/CO/WCO100/jvWCO102_01_IUD',
					destroy: Ext.manifest.api_url + '/com/CO/WCO100/jvWCO102_01_IUD'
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
		store_Grid_Detail: {
			fields: [
				{ name: 'DELETE', type: 'bool' },
				{ name: 'MES_YN', type: 'bool' },
				{ name: 'IMPORT_YN', type: 'bool' },
				{ name: 'USE_YN', type: 'bool' },
				{ name: 'REG_DT', type: 'date', dateReadFormat: 'YmdHis' },
				{ name: 'MOD_DT', type: 'date', dateReadFormat: 'YmdHis' }
			],
			autoLoad: false,
			proxy: {
				type: 'ajax',
				api: {
					create: Ext.manifest.api_url + '/com/CO/WCO100/jvWCO102_02_IUD',
					read: Ext.manifest.api_url + '/com/CO/WCO100/jvWCO102_02_LIST',
					update: Ext.manifest.api_url + '/com/CO/WCO100/jvWCO102_02_IUD',
					destroy: Ext.manifest.api_url + '/com/CO/WCO100/jvWCO102_02_IUD'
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
		cboStore_P114: {
			autoLoad: true,
			proxy: {
				type: 'ajax',
				url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
				extraParams: {
					SYS_ID: window.localStorage.getItem('sysId'),
					LANG_CD: window.localStorage.getItem('lang'),
					CODE_ID1: 'P114'
				},
				reader: {
					type: 'json',
					rootProperty: 'data'
				}
			}
		}

	}
});