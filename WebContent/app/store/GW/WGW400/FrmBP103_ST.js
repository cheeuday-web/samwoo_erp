Ext.define('iPlusERP.store.GW.WGW400.FrmBP103_ST', {
	extend: 'Ext.app.ViewModel',
	alias: 'viewmodel.FrmBP103_VM',
	
	stores: {
		store_01: {
			fields: [
				{name: 'POPUP_VIEW', type: 'bool'}
			],
			autoLoad: false,
			proxy: {
				type: 'ajax',
				api: {
					read: Ext.manifest.api_url + '/com/GroupWare/W0014/jvFrmBP103_01_LIST'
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
		storeCombo_NOTICE_GBN: {
            autoLoad: true,
            proxy: {
                type: 'ajax',
				url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
				extraParams: {
					SYS_ID: window.localStorage.getItem('sysId'),
					LANG_CD: window.localStorage.getItem('lang'),
					CODE_ID1: '',
					GUBUN: '2'
				},
				reader: {
					type: 'json',
					rootProperty: 'data'
				}
            }
		}
    }
})