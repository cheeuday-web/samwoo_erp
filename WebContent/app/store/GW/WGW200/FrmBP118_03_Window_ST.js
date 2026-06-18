Ext.define('iPlusERP.store.GW.WGW200.FrmBP118_03_Window_ST', {
	extend: 'Ext.app.ViewModel',
	alias: 'viewmodel.FrmBP118_03_Window_ST',
	
	stores: {
		// 통제자
		GetTDO704T_03: {
            autoLoad: false,
            proxy: {
                type: 'ajax',
                url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTDO704T_03',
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
})