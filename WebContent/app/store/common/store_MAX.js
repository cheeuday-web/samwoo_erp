Ext.define('iPlusERP.store.common.store_MAX', {
	extend: 'Ext.data.Store',
	autoLoad: false,
	config: {
		proxy: {
			type: 'ajax',
			api: {
				read: Ext.manifest.api_url + '/com/common/jvStoreMax_01'
			},
			reader: {
				type: 'json',
				rootProperty: 'data'
			},
			writer: {
				type: 'json',
				//그리드 row의 모든값 전송
				writeAllFields: true,
				//필수속성값
				encode: true,
				//server (request param id)
				rootProperty: 'data'
			}
		}
	}
})