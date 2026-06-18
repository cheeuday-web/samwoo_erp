Ext.define('iPlusERP.store.GW.WGW200.FrmBP107_01_Window_ST', {
	extend: 'Ext.app.ViewModel',
	alias: 'viewmodel.FrmBP107_01_Window',

	stores: {
		// 분류명 콤보박스 세팅
		GetDocuStdCboSet: {
			autoLoad: true,
			proxy: {
				type: 'ajax',
				url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetDocuStdCboSet',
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
		Set_Docu_Info: {
			autoLoad: false,
			proxy: {
				type: 'ajax',
				url: Ext.manifest.api_url + '/com/GroupWare/W0017/jvFrmBP107_01_Window_LIST',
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

		gridStore_AuthVd: {
			autoLoad: false,
			proxy: {
				type: 'ajax',
				api: {
					create: Ext.manifest.api_url + '/com/GroupWare/W0017/jvFrmBP107_01_CreateAuthVd',
					read: Ext.manifest.api_url + '/com/GroupWare/W0017/jvFrmBP107_01_AuthVdList',
					update: Ext.manifest.api_url + '/com/GroupWare/W0017/jvFrmBP107_01_CreateAuthVd',
					destroy: Ext.manifest.api_url + '/com/GroupWare/W0017/jvFrmBP107_01_CreateAuthVd',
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
		gridStore_Vd: {
			autoLoad: false,
			proxy: {
				type: 'ajax',
				url: Ext.manifest.api_url + '/com/CO/WCO300/jvWCO301_01_LIST',
				extraParams: {
					USR_CLS: 'S',
					COMP_CD: 'ALL',
					USE_FLAG: 'ALL',
					MOL_CLS: 'ALL',
					SEARCH_NAME: '',
					SEARCH_GBN: '02'
				},
				reader: {
					type: 'json',
					rootProperty: 'data'
				}
			}
		}
	}
})