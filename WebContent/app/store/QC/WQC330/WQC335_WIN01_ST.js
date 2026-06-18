Ext.define('iPlusERP.store.QC.WQC330.WQC335_WIN01_ST', {
	extend: 'Ext.app.ViewModel',
	alias: 'viewmodel.WQC335_WIN01_ST',
	
	stores: {
		gridStore_INCON_GBN1: { //상위코드
			autoLoad: false,
			proxy: {
				type: 'ajax',
				api: {
					create: Ext.manifest.api_url + '/com/QC/WQC330/jvWQC335_WIN01_01_IUD',
					read: Ext.manifest.api_url + '/com/QC/WQC330/jvWQC335_WIN01_01_LIST',
					update: Ext.manifest.api_url + '/com/QC/WQC330/jvWQC335_WIN01_01_IUD',
					destroy: Ext.manifest.api_url + '/com/QC/WQC330/jvWQC335_WIN01_01_IUD'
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
        gridStore_INCON_GBN2: { //하위코드
			autoLoad: false,
			proxy: {
				type: 'ajax',
				api: {
					create: Ext.manifest.api_url + '/com/QC/WQC330/jvWQC335_WIN01_02_IUD',
					read: Ext.manifest.api_url + '/com/QC/WQC330/jvWQC335_WIN01_02_LIST',
					update: Ext.manifest.api_url + '/com/QC/WQC330/jvWQC335_WIN01_02_IUD',
					destroy: Ext.manifest.api_url + '/com/QC/WQC330/jvWQC335_WIN01_02_IUD'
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