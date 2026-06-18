Ext.define('iPlusERP.store.SA.WSA320.WSA324_ST', {
	extend: 'Ext.app.ViewModel',
	alias: 'viewmodel.WSA324_ST',

	stores: {
		gridStore_Order: {
			autoLoad: false,
			proxy: {
				type: 'ajax',
				api: {
					read: Ext.manifest.api_url + '/com/SA/WSA320/jvWSA324_01_LIST'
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
				listeners: {
					exception: function (proxy, response, operation) {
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