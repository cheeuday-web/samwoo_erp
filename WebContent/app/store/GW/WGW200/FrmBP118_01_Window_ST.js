Ext.define('iPlusERP.store.GW.WGW200.FrmBP118_01_Window_ST', {
	extend: 'Ext.app.ViewModel',
	alias: 'viewmodel.FrmBP118_01_Window_ST',
	
	stores: {
		// 분류명 콤보박스 세팅
		GetDocuStdCboSet: {
            autoLoad: true,
            proxy: {
                type: 'ajax',
                url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetDocuStdCboSet2',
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
        },
        Set_Docu_Info: {
            autoLoad: false,
            proxy: {
                type: 'ajax',
                url: Ext.manifest.api_url + '/com/GroupWare/W0017/jvFrmBP118_01_Window_LIST',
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