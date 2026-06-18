Ext.define('iPlusERP.store.QC.WQC200.WQC202_WIN02_ST', {
	extend: 'Ext.app.ViewModel',
	alias: 'viewmodel.WQC202_WIN02_ST',
	
	stores: {
		store_01: {
			fields: [
				{name: 'DELETE', type: 'bool'}
			],
			autoLoad: false,
			proxy: {
				type: 'ajax',
				api: {
					create: Ext.manifest.api_url + '/com/QC/WQC200/jvWQC202_WIN02_IUD',
					read: Ext.manifest.api_url + '/com/QC/WQC200/jvWQC202_WIN02_LIST',
					update: Ext.manifest.api_url + '/com/QC/WQC200/jvWQC202_WIN02_IUD',
					destroy: Ext.manifest.api_url + '/com/QC/WQC200/jvWQC202_WIN02_IUD'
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