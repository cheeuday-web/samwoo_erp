Ext.define('iPlusERP.store.PR.WPR500.WPR501_WIN02_ST', {
	extend: 'Ext.app.ViewModel',
	alias: 'viewmodel.WPR501_WIN02_ST',
	
	stores: {
		getMaxLotNo: {
			fields: [
				{ name: 'PRINT_FLAG', type: 'bool' },
				{ name: 'INPUT_QTY',  type: 'number' }
			],
			autoLoad: false,
			proxy: {
				type: 'ajax',
				api: {
					read: Ext.manifest.api_url + '/com/PR/WPR500/jvWPR501_WIN02_getMaxLotNo'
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
        gridStore_01: {
        	fields: [
				{ name: 'PRINT_FLAG', type: 'bool' },
				{ name: 'INPUT_QTY',  type: 'number' }
			],
        	autoLoad: false,
        	proxy: {
        		type: 'ajax',
        		api: {
        			create: Ext.manifest.api_url + '/com/PR/WPR500/jvWPR501_WIN02_IUD',
        			read: Ext.manifest.api_url + '/com/PR/WPR500/jvWPR501_WIN02_LIST',
					update: Ext.manifest.api_url + '/com/PR/WPR500/jvWPR501_WIN02_IUD',
					destroy: Ext.manifest.api_url + '/com/PR/WPR500/jvWPR501_WIN02_IUD'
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
        }
    }
});