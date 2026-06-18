Ext.define('iPlusERP.store.HR.WHR300.WHR314_WIN_ST', {
	extend: 'Ext.app.ViewModel',
	alias: 'viewmodel.WHR314_WIN_ST',
	
	stores: {
		store_01: {
			autoLoad: false,
			fields: [
				{name: 'SELECT_FLAG', type: 'bool'}
			],
			proxy: {
				type: 'ajax',
				api: {
					read: Ext.manifest.api_url + '/com/HR/WHR300/jvWHR314_WIN_LIST'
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
					encode : true,
					//server (request param id)
					rootProperty: 'data'
				}
			}
        }
    }
});