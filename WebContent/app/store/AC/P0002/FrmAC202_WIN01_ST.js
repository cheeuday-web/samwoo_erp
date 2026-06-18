Ext.define('iPlusERP.store.AC.P0002.FrmAC202_WIN01_ST', {
	extend: 'Ext.app.ViewModel',
	alias: 'viewmodel.FrmAC202_WIN01_ST',
	
	stores: {
        store_01: {
            proxy: {
                type: 'ajax',
                api: {
                	create: Ext.manifest.api_url + '/com/AC/P0002/jvFrmAC202_WIN01_IUD',
                	read: Ext.manifest.api_url + '/com/AC/P0002/jvFrmAC202_WIN01_LIST',
                	update: Ext.manifest.api_url + '/com/AC/P0002/jvFrmAC202_WIN01_IUD',
                	destroy: Ext.manifest.api_url + '/com/AC/P0002/jvFrmAC202_WIN01_IUD'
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
})