Ext.define('iPlusERP.store.CO.WCO500.WCO501_WIN01_ST', {
	extend: 'Ext.app.ViewModel',
	alias: 'viewmodel.WCO501_WIN01_ST',
	
	stores: {
		store_01: {
			fields: [
				{name: 'DELETE', type: 'bool'},
				{name: 'DELETE_FLAG', type: 'bool'},
				{name: 'OUTORDER_FLAG', type: 'bool'},
				{name: 'PUR_OUTORDER_FLAG', type: 'bool'},
				{name: 'INSPECT_FLAG', type: 'bool'},
				{name: 'PACKING_FLAG', type: 'bool'},
				{name: 'STOCK_USE_FLAG', type: 'bool'},
				{name: 'PRE_WORK_STOCK_OUT', type: 'bool'},
				{name: 'LAST_WORK_FLAG', type: 'bool'},
				{name: 'PLAN_EQUIP_FLAG', type: 'bool'},
				{name: 'RESULT_EQUIP_FLAG', type: 'bool'}
			],
			autoLoad: false,
			proxy: {
				type: 'ajax',
				api: {
					create: Ext.manifest.api_url + '/com/PR/WPR100/jvWPR101_01_IUD',
					read: Ext.manifest.api_url + '/com/PR/WPR100/jvWPR101_01_LIST',
					update: Ext.manifest.api_url + '/com/PR/WPR100/jvWPR101_01_IUD',
					destroy: Ext.manifest.api_url + '/com/PR/WPR100/jvWPR101_01_IUD'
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
        store_02: {
			fields: [
				{name: 'DELETE', type: 'bool'},
				{name: 'DELETE_FLAG', type: 'bool'},
				{name: 'OUTORDER_FLAG', type: 'bool'},
				{name: 'PUR_OUTORDER_FLAG', type: 'bool'},
				{name: 'INSPECT_FLAG', type: 'bool'},
				{name: 'PACKING_FLAG', type: 'bool'},
				{name: 'STOCK_USE_FLAG', type: 'bool'},
				{name: 'PRE_WORK_STOCK_OUT', type: 'bool'},
				{name: 'LAST_WORK_FLAG', type: 'bool'},
				{name: 'PLAN_EQUIP_FLAG', type: 'bool'},
				{name: 'RESULT_EQUIP_FLAG', type: 'bool'}
			],
			autoLoad: false,
			proxy: {
				type: 'ajax',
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
        }
    }
});