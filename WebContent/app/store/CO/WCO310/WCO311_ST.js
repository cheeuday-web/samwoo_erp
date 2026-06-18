Ext.define('iPlusERP.store.CO.WCO310.WCO311_ST', {
	extend: 'Ext.app.ViewModel',
	alias: 'viewmodel.WCO311_ST',

	stores: {
		gridStore_ITEM_KIND1: { // 대분류
			autoLoad: false,
			fields: [
				{ name: 'CODE_ID', type: 'string' },
				{ name: 'CODE_NAME', type: 'string' },
				{ name: 'ITEM_GBN', type: 'string' },
				{ name: 'ITEM_KIND1', type: 'string' },
				{ name: 'ITEM_KIND_NAME1', type: 'string' }
			],
			proxy: {
				type: 'ajax',
				api: {
					create: Ext.manifest.api_url + '/com/CO/WCO310/jvWCO311_01_IUD',
					read: Ext.manifest.api_url + '/com/CO/WCO310/jvWCO312_02_COMBO',
					update: Ext.manifest.api_url + '/com/CO/WCO310/jvWCO311_01_IUD',
					destroy: Ext.manifest.api_url + '/com/CO/WCO310/jvWCO311_01_IUD'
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
		gridStore_ITEM_KIND2: { // 중분류
			autoLoad: false,
			fields: [
				{ name: 'CODE_ID', type: 'string' },
				{ name: 'CODE_NAME', type: 'string' },
				{ name: 'ITEM_GBN', type: 'string' },
				{ name: 'ITEM_KIND1', type: 'string' },
				{ name: 'ITEM_KIND2', type: 'string' },
				{ name: 'ITEM_KIND_NAME2', type: 'string' }
			],
			proxy: {
				type: 'ajax',
				api: {
					create: Ext.manifest.api_url + '/com/CO/WCO310/jvWCO311_02_IUD',
					read: Ext.manifest.api_url + '/com/CO/WCO310/jvWCO312_03_COMBO',
					update: Ext.manifest.api_url + '/com/CO/WCO310/jvWCO311_02_IUD',
					destroy: Ext.manifest.api_url + '/com/CO/WCO310/jvWCO311_02_IUD'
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
		gridStore_ITEM_KIND3: { // 소분류
			autoLoad: false,
			fields: [
				{ name: 'CODE_ID', type: 'string' },
				{ name: 'CODE_NAME', type: 'string' },
				{ name: 'ITEM_GBN', type: 'string' },
				{ name: 'ITEM_KIND1', type: 'string' },
				{ name: 'ITEM_KIND2', type: 'string' },
				{ name: 'ITEM_KIND3', type: 'string' },
				{ name: 'ITEM_KIND_NAME3', type: 'string' }
			],
			proxy: {
				type: 'ajax',
				api: {
					create: Ext.manifest.api_url + '/com/CO/WCO310/jvWCO311_03_IUD',
					read: Ext.manifest.api_url + '/com/CO/WCO310/jvWCO312_04_COMBO',
					update: Ext.manifest.api_url + '/com/CO/WCO310/jvWCO311_03_IUD',
					destroy: Ext.manifest.api_url + '/com/CO/WCO310/jvWCO311_03_IUD'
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
		gridStore_ITEM_ALL: { // 전체
			autoLoad: false,
			groupers: ['GROUPERS1', 'GROUPERS2'],
			proxy: {
				type: 'ajax',
				api: {
					create: Ext.manifest.api_url + '/com/CO/WCO310/jvWCO311_04_IUD',
					read: Ext.manifest.api_url + '/com/CO/WCO310/jvWCO311_04_LIST',
					update: Ext.manifest.api_url + '/com/CO/WCO310/jvWCO311_04_IUD',
					destroy: Ext.manifest.api_url + '/com/CO/WCO310/jvWCO311_04_IUD'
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
		}
	}
});