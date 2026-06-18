Ext.define('iPlusERP.store.GW.WGW000.FrmEA113_ST', {
	extend: 'Ext.app.ViewModel',
	alias: 'viewmodel.FrmEA113',

	stores: {
		storeFrmEA113_01: {
			autoLoad: false,
			fields: [
				{ name: 'TWF_DATE', type: 'date', dateReadFormat: 'Ymd' },
				{ name: 'REPORT_DATE', type: 'date', dateReadFormat: 'Ymd' },
				{ name: 'SETTLE_PLAN_DATE', type: 'date', dateReadFormat: 'Ymd' },
				{ name: 'AFTER_TWF_DATE', type: 'date', dateReadFormat: 'Ymd' },
			],
			proxy: {
				type: 'ajax',
				url: Ext.manifest.api_url + '/com/GroupWare/W0081/jvFrmEA113_02_LIST',
				reader: {
					type: 'json',
					rootProperty: 'data'
				}
			}
		},
		storeFrmEA113_02: {
			autoLoad: false,
			proxy: {
				type: 'ajax',
				url: Ext.manifest.api_url + '/com/GroupWare/W0081/jvFrmEA111_04_LIST',
				reader: {
					type: 'json',
					rootProperty: 'data'
				}
			}
		},
		cboStore_OWNER_FLAG: {
			data: [
				{ CODE_ID: '1', CODE_NAME: '기안자' },
				{ CODE_ID: '2', CODE_NAME: '결재자' },
				{ CODE_ID: '3', CODE_NAME: '모두보기' }
			]
		},

		storeCombo_Plant: {
			autoLoad: true,
			proxy: {
				type: 'ajax',
				url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
				extraParams: {
					CODE_ID1: '132',
				},
				reader: {
					type: 'json',
					rootProperty: 'data',
				},
			},
		},

		storeCombo_WorkGbn: {
			autoLoad: true,
			proxy: {
				type: 'ajax',
				url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetWorkGbn',
				extraParams: {
					WORK_CODE: '',
					SEARCH_NAME: ''
				},
				reader: {
					type: 'json',
					rootProperty: 'data',
				},
			},
		},
	}
})