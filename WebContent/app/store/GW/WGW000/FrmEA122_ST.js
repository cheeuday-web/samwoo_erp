Ext.define('iPlusERP.store.GW.WGW000.FrmEA122_ST', {
	extend: 'Ext.app.ViewModel',
	alias: 'viewmodel.FrmEA122',

	stores: {
		storeFrmEA122_01: {
			// groupField: ['STATUS_GBN_NAME'],
			fields: [
				{ name: 'EXE_TIME', type: 'date', dateReadFormat: 'YmdHi' }, // 처리일시
				{ name: 'TWF_DATE', type: 'date', dateReadFormat: 'Ymd' } // 기안일
			],
			autoLoad: false,
			proxy: {
				type: 'ajax',
				url: Ext.manifest.api_url + '/com/GroupWare/W0001/jvFrmEA122_01_LIST',
				reader: {
					type: 'json',
					rootProperty: 'data'
				}
			}
		},
		storeFrmEA122_02: {
			fields: [
				{ name: 'OPEN_TIME', type: 'date', dateReadFormat: 'YmdHi' }, // 최초열람일시
				{ name: 'EXE_TIME', type: 'date', dateReadFormat: 'YmdHi' } // 결재일시
			],
			autoLoad: false,
			proxy: {
				type: 'ajax',
				url: Ext.manifest.api_url + '/com/GroupWare/W0001/jvFrmEA121_02_LIST',
				reader: {
					type: 'json',
					rootProperty: 'data'
				}
			}
		},
		cboStore_EABUS_NO: {
			autoLoad: true,
			proxy: {
				type: 'ajax',
				url: Ext.manifest.api_url + '/com/GroupWare/Cmn/jvStoreFunction_TEA121_LIST',
				reader: {
					type: 'json',
					rootProperty: 'data'
				}
			}
		},
		cboStore_STATUS_GBN1: {
			data: [
				{ STATUS_GBN: '0', STATUS_GBN_NAME: '기결' },
				{ STATUS_GBN: '1', STATUS_GBN_NAME: '예결' },
				{ STATUS_GBN: '2', STATUS_GBN_NAME: '전체' },
			]
		},
		cboStore_STATUS_GBN2: {
			data: [
				{ STATUS_GBN: '0', STATUS_GBN_NAME: '반송건 포함' },
				{ STATUS_GBN: '1', STATUS_GBN_NAME: '반송건 제외' },
			]
		}
	}
});