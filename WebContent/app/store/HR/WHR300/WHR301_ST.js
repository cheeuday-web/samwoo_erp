Ext.define('iPlusERP.store.HR.WHR300.WHR301_ST', {
	extend: 'Ext.app.ViewModel',
	alias: 'viewmodel.WHR301_ST',
	
	stores: {
		store_01: {
			fields: [
				{name: 'JI_FLAG', type: 'bool'},
				{name: 'R_ABSENCE', type: 'bool'},
				{name: 'GBN_1', type: 'bool'},
				{name: 'GBN_2', type: 'bool'},
				{name: 'GBN_3', type: 'bool'},
				{name: 'GBN_4', type: 'bool'},
				{name: 'GBN_5', type: 'bool'}
			],
			autoLoad: false,
			proxy: {
				type: 'ajax',
				api: {
					create: Ext.manifest.api_url + '/com/HR/WHR300/jvWHR301_IUD',
					update: Ext.manifest.api_url + '/com/HR/WHR300/jvWHR301_IUD',
					destroy: Ext.manifest.api_url + '/com/HR/WHR300/jvWHR301_IUD',
					read: Ext.manifest.api_url + '/com/HR/WHR300/jvWHR301_LIST'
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
				},
				//DB와 JAVA Servlet에서 오류 발생시 오류 메세지 처리----------------------------------------
				listeners: {
					exception: function(proxy, response, operation){
						var obj = Ext.JSON.decode(response.responseText);
						Ext.MessageBox.show({
							title: '에러',
							msg: obj.message,
							icon: Ext.MessageBox.ERROR,
							buttons: Ext.Msg.OK
						});		
					}
				}
			}
        },
        storeCombo_01: {
        	data: [
        		{CODE_ID: '0', CODE_NAME: '시간'},
        		{CODE_ID: '1', CODE_NAME: '일'}
        	]
        },
        cboStore_Factory: {
        	autoLoad: true,
            proxy: {
                type: 'ajax',
                url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',

                extraParams: {
                    SYS_ID: window.localStorage.getItem('sysId'),
                    LANG_CD: window.localStorage.getItem('lang'),
                    CODE_ID1: '131',
                },
                reader: {
                    type: 'json',
                    rootProperty: 'data',
                },
                writer: {
                    type: 'json',
                    writeAllFields: true,
                    encode: true,
                    rootProperty: 'data',
                },
            },
        }

    }
});