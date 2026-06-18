Ext.define('iPlusERP.store.QC.WQC400.WQC402_ST', {
	extend: 'Ext.app.ViewModel',
	alias: 'viewmodel.WQC402',

	stores: {
		chartStoreCorrectiveGbn: {
			fields: [
				{ name: 'TOTAL', type: 'number' },
				{ name: 'MM01_R_QTY', type: 'number' },
				{ name: 'MM01_W_QTY', type: 'number' },
				{ name: 'MM02_R_QTY', type: 'number' },
				{ name: 'MM02_W_QTY', type: 'number' },
				{ name: 'MM03_R_QTY', type: 'number' },
				{ name: 'MM03_W_QTY', type: 'number' },
				{ name: 'MM04_R_QTY', type: 'number' },
				{ name: 'MM04_W_QTY', type: 'number' },
				{ name: 'MM05_R_QTY', type: 'number' },
				{ name: 'MM05_W_QTY', type: 'number' },
				{ name: 'MM06_R_QTY', type: 'number' },
				{ name: 'MM06_W_QTY', type: 'number' },
				{ name: 'MM07_R_QTY', type: 'number' },
				{ name: 'MM07_W_QTY', type: 'number' },
				{ name: 'MM08_R_QTY', type: 'number' },
				{ name: 'MM08_W_QTY', type: 'number' },
				{ name: 'MM09_R_QTY', type: 'number' },
				{ name: 'MM09_W_QTY', type: 'number' },
				{ name: 'MM10_R_QTY', type: 'number' },
				{ name: 'MM10_W_QTY', type: 'number' },
				{ name: 'MM11_R_QTY', type: 'number' },
				{ name: 'MM11_W_QTY', type: 'number' },
				{ name: 'MM12_R_QTY', type: 'number' },
				{ name: 'MM12_W_QTY', type: 'number' },
				{ name: 'TOTAL_R_QTY', type: 'number' },
				{ name: 'TOTAL_W_QTY', type: 'number' },
			],
			proxy: {
				type: 'ajax',
				url: Ext.manifest.api_url + '/com/QC/WQC400/jvWQC402_01_LIST',
				reader: {
					type: 'json',
					rootProperty: 'data'
				}
			}
		},
		gridStoreCorrectiveGbn: {
			fields: [
				{ name: 'TOTAL', type: 'number' },
				{ name: 'MM01_R_QTY', type: 'number' },
				{ name: 'MM01_W_QTY', type: 'number' },
				{ name: 'MM02_R_QTY', type: 'number' },
				{ name: 'MM02_W_QTY', type: 'number' },
				{ name: 'MM03_R_QTY', type: 'number' },
				{ name: 'MM03_W_QTY', type: 'number' },
				{ name: 'MM04_R_QTY', type: 'number' },
				{ name: 'MM04_W_QTY', type: 'number' },
				{ name: 'MM05_R_QTY', type: 'number' },
				{ name: 'MM05_W_QTY', type: 'number' },
				{ name: 'MM06_R_QTY', type: 'number' },
				{ name: 'MM06_W_QTY', type: 'number' },
				{ name: 'MM07_R_QTY', type: 'number' },
				{ name: 'MM07_W_QTY', type: 'number' },
				{ name: 'MM08_R_QTY', type: 'number' },
				{ name: 'MM08_W_QTY', type: 'number' },
				{ name: 'MM09_R_QTY', type: 'number' },
				{ name: 'MM09_W_QTY', type: 'number' },
				{ name: 'MM10_R_QTY', type: 'number' },
				{ name: 'MM10_W_QTY', type: 'number' },
				{ name: 'MM11_R_QTY', type: 'number' },
				{ name: 'MM11_W_QTY', type: 'number' },
				{ name: 'MM12_R_QTY', type: 'number' },
				{ name: 'MM12_W_QTY', type: 'number' },
				{ name: 'TOTAL_R_QTY', type: 'number' },
				{ name: 'TOTAL_W_QTY', type: 'number' },
			],
			proxy: {
				type: 'ajax',
				url: Ext.manifest.api_url + '/com/QC/WQC400/jvWQC402_02_LIST',
				reader: {
					type: 'json',
					rootProperty: 'data'
				}
			}
		},
		chartStoreCorrectiveCust: {
			fields: [
				{ name: 'TOTAL', type: 'number' },
				{ name: 'MM01_R_QTY', type: 'number' },
				{ name: 'MM01_W_QTY', type: 'number' },
				{ name: 'MM02_R_QTY', type: 'number' },
				{ name: 'MM02_W_QTY', type: 'number' },
				{ name: 'MM03_R_QTY', type: 'number' },
				{ name: 'MM03_W_QTY', type: 'number' },
				{ name: 'MM04_R_QTY', type: 'number' },
				{ name: 'MM04_W_QTY', type: 'number' },
				{ name: 'MM05_R_QTY', type: 'number' },
				{ name: 'MM05_W_QTY', type: 'number' },
				{ name: 'MM06_R_QTY', type: 'number' },
				{ name: 'MM06_W_QTY', type: 'number' },
				{ name: 'MM07_R_QTY', type: 'number' },
				{ name: 'MM07_W_QTY', type: 'number' },
				{ name: 'MM08_R_QTY', type: 'number' },
				{ name: 'MM08_W_QTY', type: 'number' },
				{ name: 'MM09_R_QTY', type: 'number' },
				{ name: 'MM09_W_QTY', type: 'number' },
				{ name: 'MM10_R_QTY', type: 'number' },
				{ name: 'MM10_W_QTY', type: 'number' },
				{ name: 'MM11_R_QTY', type: 'number' },
				{ name: 'MM11_W_QTY', type: 'number' },
				{ name: 'MM12_R_QTY', type: 'number' },
				{ name: 'MM12_W_QTY', type: 'number' },
				{ name: 'TOTAL_R_QTY', type: 'number' },
				{ name: 'TOTAL_W_QTY', type: 'number' },
			],
			proxy: {
				type: 'ajax',
				url: Ext.manifest.api_url + '/com/QC/WQC400/jvWQC402_03_LIST',
				reader: {
					type: 'json',
					rootProperty: 'data'
				}
			}
		},
		gridStoreCorrectiveCust: {
			fields: [
				{ name: 'TOTAL', type: 'number' },
				{ name: 'MM01_R_QTY', type: 'number' },
				{ name: 'MM01_W_QTY', type: 'number' },
				{ name: 'MM02_R_QTY', type: 'number' },
				{ name: 'MM02_W_QTY', type: 'number' },
				{ name: 'MM03_R_QTY', type: 'number' },
				{ name: 'MM03_W_QTY', type: 'number' },
				{ name: 'MM04_R_QTY', type: 'number' },
				{ name: 'MM04_W_QTY', type: 'number' },
				{ name: 'MM05_R_QTY', type: 'number' },
				{ name: 'MM05_W_QTY', type: 'number' },
				{ name: 'MM06_R_QTY', type: 'number' },
				{ name: 'MM06_W_QTY', type: 'number' },
				{ name: 'MM07_R_QTY', type: 'number' },
				{ name: 'MM07_W_QTY', type: 'number' },
				{ name: 'MM08_R_QTY', type: 'number' },
				{ name: 'MM08_W_QTY', type: 'number' },
				{ name: 'MM09_R_QTY', type: 'number' },
				{ name: 'MM09_W_QTY', type: 'number' },
				{ name: 'MM10_R_QTY', type: 'number' },
				{ name: 'MM10_W_QTY', type: 'number' },
				{ name: 'MM11_R_QTY', type: 'number' },
				{ name: 'MM11_W_QTY', type: 'number' },
				{ name: 'MM12_R_QTY', type: 'number' },
				{ name: 'MM12_W_QTY', type: 'number' },
				{ name: 'TOTAL_R_QTY', type: 'number' },
				{ name: 'TOTAL_W_QTY', type: 'number' },
			],
			proxy: {
				type: 'ajax',
				url: Ext.manifest.api_url + '/com/QC/WQC400/jvWQC402_04_LIST',
				reader: {
					type: 'json',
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
	}
});