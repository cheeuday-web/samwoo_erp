
Ext.define('iPlusERP.store.PR.WPR910.WPR911_WIN02_ST', {
	extend: 'Ext.app.ViewModel',
	alias: 'viewmodel.WPR911_WIN02',
	
	stores: {
		gridStore_01: {
			autoLoad: false,
			fields : [
        		{name: 'G_QTY', type: 'float'},
			],
			proxy: {
				type: 'ajax',
				api: {
					read: Ext.manifest.api_url + '/com/PR/WPR910/jvWPR911_WIN02_LIST',
				},
				reader: {
					type: 'json',
					rootProperty: 'data'
				},
				writer: {
					type: 'json',
					writeAllFields: true,
					encode: true,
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
		
	}
});