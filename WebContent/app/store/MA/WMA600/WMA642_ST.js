Ext.define('iPlusERP.store.MA.WMA600.WMA642_ST', {
	extend: 'Ext.app.ViewModel',
	alias: 'viewmodel.WMA642_ST',
	
	stores: {
		store_01:{
			autoLoad: false,
			fields:[
				{ name: 'VALUE_01', type: 'float' },
				{ name: 'VALUE_02', type: 'float' },
				{ name: 'VALUE_03', type: 'float' },
				{ name: 'VALUE_04', type: 'float' },
				{ name: 'VALUE_05', type: 'float' },
				{ name: 'VALUE_06', type: 'float' },
				{ name: 'VALUE_07', type: 'float' },
				{ name: 'VALUE_08', type: 'float' },
				{ name: 'VALUE_09', type: 'float' },
				{ name: 'VALUE_10', type: 'float' },
				{ name: 'VALUE_11', type: 'float' },
				{ name: 'VALUE_12', type: 'float' }
			],
			proxy: {
				type: 'ajax',
				api: {
					create: Ext.manifest.api_url + '/com/MA/WMA600/jvWMA642_01_IUD',
					read: Ext.manifest.api_url + '/com/MA/WMA600/jvWMA642_01_LIST',
					update: Ext.manifest.api_url + '/com/MA/WMA600/jvWMA642_01_IUD',
					destroy: Ext.manifest.api_url + '/com/MA/WMA600/jvWMA642_01_IUD'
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
		cboStore_Factory: {
			autoLoad: false,
			proxy: {
				type: 'ajax',
				api: {
					read: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101'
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
		panelStore_MaterialFlag: {
        	autoLoad: false,
			proxy: {
				type: 'ajax',
				url: Ext.manifest.api_url + '/com/CO/WCO300/jvWCO302_01_COMBO',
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
        panelStore_WareHouse: {
        	autoLoad: false,
			proxy: {
				type: 'ajax',
				url: Ext.manifest.api_url + '/com/CO/WCO100/jvWCO103_01_LIST',
//				url: Ext.manifest.api_url + '/com/MA/WMA600/jvWMA634_GET_WAREHOUSE',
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