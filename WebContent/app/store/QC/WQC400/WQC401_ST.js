Ext.define('iPlusERP.store.QC.WQC400.WQC401_ST', {
	extend: 'Ext.app.ViewModel',
	alias: 'viewmodel.WQC401',

	stores: {
		gridStoreCorrective: {
			fields: [
				{ name: 'SELECT', type: 'bool' },
				{ name: 'LOT_QTY', type: 'number' },
				{ name: 'NON_GOOD_QTY', type: 'number' },
				{ name: 'F_COST_AMT', type: 'number' },
				{ name: 'RECEIVE_DATE', type: 'date', dateReadFormat: 'Ymd', dateWriteFormat: 'Ymd' },
				{ name: 'REPORT_DATE', type: 'date', dateReadFormat: 'Ymd', dateWriteFormat: 'Ymd' },
				{ name: 'SETTLE_PLAN_DATE', type: 'date', dateReadFormat: 'Ymd', dateWriteFormat: 'Ymd' },
				{ name: 'AFTER_TWF_DATE', type: 'date', dateReadFormat: 'Ymd', dateWriteFormat: 'Ymd' },
				{ name: 'ANSWER_TIME_SCM', type: 'date', dateReadFormat: 'YmdHi', dateWriteFormat: 'Ymd' },
				{ name: 'OPTIME2', type: 'date', dateReadFormat: 'YmdHi', dateWriteFormat: 'Ymd' },
			],
			proxy: {
				type: 'ajax',
				api: {
					create: Ext.manifest.api_url + '/com/QC/WQC400/jvWQC401_01_IUD',
					read: Ext.manifest.api_url + '/com/QC/WQC400/jvWQC401_01_LIST',
					update: Ext.manifest.api_url + '/com/QC/WQC400/jvWQC401_01_IUD',
					destroy: Ext.manifest.api_url + '/com/QC/WQC400/jvWQC401_01_IUD'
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
		storeCombo_NGGbn: {
			autoLoad: true,
			data: [
				{ CODE_ID: '0', CODE_NAME: '경부적합' },
				{ CODE_ID: '1', CODE_NAME: '중부적합' },
				{ CODE_ID: '2', CODE_NAME: '전체' },
			]
		},
	}
});