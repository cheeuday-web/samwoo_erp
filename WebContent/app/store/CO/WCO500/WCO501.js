Ext.define('iPlusERP.store.CO.WCO500.WCO501', {
	extend: 'Ext.app.ViewModel',
	alias: 'viewmodel.WCO501',
	
	stores: {
		gridStore_PuUser: {
			fields: [
				{ name: 'DELETE', type: 'bool' },
				{ name: 'USE_YN', type: 'bool' }
			],
			autoLoad: false,
			proxy: {
				type: 'ajax',
				api: {
					create: Ext.manifest.api_url + '/com/CO/WCO500/jvWCO501_01_IUD',
					read: Ext.manifest.api_url + '/com/CO/WCO500/jvWCO501_01_LIST',
					update: Ext.manifest.api_url + '/com/CO/WCO500/jvWCO501_01_IUD',
					destroy: Ext.manifest.api_url + '/com/CO/WCO500/jvWCO501_01_IUD',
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

		cboStore_Company: { // Company
			data: [
				{CODE_ID: 'C100', CODE_NAME: '엘엔에프'}
			]
		},
		cboStore_PuType: { // 구매그룹유형
			data: [
				{CODE_ID: '001', CODE_NAME: '구매'}
			]
		}
    }
})