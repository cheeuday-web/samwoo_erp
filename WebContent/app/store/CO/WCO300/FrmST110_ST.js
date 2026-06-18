Ext.define('iPlusERP.store.CO.WCO300.FrmST110_ST', {
	extend: 'Ext.app.ViewModel',
	alias: 'viewmodel.FrmST110_ST',

	stores: {
		store_01: {
			fields: [
				{ name: 'SELECT', type: 'bool' }
			],
			autoLoad: false,
			proxy: {
				type: 'ajax',
				api: {
					create: Ext.manifest.api_url + '/com/GroupWare/W0115/jvFrmST110_01_IUD',
					read: Ext.manifest.api_url + '/com/GroupWare/W0115/jvFrmST110_01_LIST',
					update: Ext.manifest.api_url + '/com/GroupWare/W0115/jvFrmST110_01_IUD',
					destroy: Ext.manifest.api_url + '/com/GroupWare/W0115/jvFrmST110_01_IUD'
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
		store_02: {
			autoLoad: false,
			proxy: {
				type: 'ajax',
				api: {
					create: Ext.manifest.api_url + '/com/CO/WCO300/jvFrmST108_01_IUD',
					read: Ext.manifest.api_url + '/com/CO/WCO300/jvFrmST108_01_LIST',
					update: Ext.manifest.api_url + '/com/CO/WCO300/jvFrmST108_01_IUD',
					destroy: Ext.manifest.api_url + '/com/CO/WCO300/jvFrmST108_01_IUD'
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
		storeCombo_01: {
			data: [
				{ CODE_SEQ: 'W0000', CODE_NAME: '그룹웨어' },
				{ CODE_SEQ: 'B0000', CODE_NAME: '영업관리' },
				{ CODE_SEQ: 'D0000', CODE_NAME: '구매관리' },
				{ CODE_SEQ: 'C0000', CODE_NAME: '생산관리' },
				{ CODE_SEQ: 'F0000', CODE_NAME: '품질관리' },
				{ CODE_SEQ: 'E0000', CODE_NAME: '인사급여' },
				{ CODE_SEQ: 'A0000', CODE_NAME: '기준정보' },
				{ CODE_SEQ: 'M0000', CODE_NAME: '경영관리' }
			]
		}
	}
});