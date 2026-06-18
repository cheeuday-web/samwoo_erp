Ext.define('iPlusERP.store.GW.WGW000.FrmEA125_ST', {
	extend: 'Ext.app.ViewModel',
	alias: 'viewmodel.FrmEA125',

	stores: {
		storeFrmEA125_01: {
			// groupField: ['STATUS_GBN_NAME'],
			autoLoad: false,
			fields: [
				{ name: 'TWF_DATE', type: 'date', dateReadFormat: 'Ymd' } // 기안일
			],
			proxy: {
				type: 'ajax',
				url: Ext.manifest.api_url + '/com/GroupWare/W0001/jvFrmEA125_01_LIST',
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
		storeFrmEA125_02: {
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
		cboStore_OWNER_FLAG: {
			data: [
				{ CODE_ID: '1', CODE_NAME: '기안자' },
				{ CODE_ID: '2', CODE_NAME: '결재자' }
			]
		}
	}
})