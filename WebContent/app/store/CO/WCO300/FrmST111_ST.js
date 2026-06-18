/***************************************************************************
 * 프로그램명 : 기준정보>시스템관리>사업장권한설정 
 * 파  일  명 : FrmST111_ST.js
 * 작  성  자 : 박선희
 * 작  성  일 : 2018.12.28
 * 수정이력 
 *    1. 2018.12.28
 *       - 수정자   : 박선희
 *       - 수정내역 : 

 * 설      명 : 사업장권한설정 store
 ***************************************************************************/
Ext.define('iPlusERP.store.CO.WCO300.FrmST111_ST', {
	extend: 'Ext.app.ViewModel',
	alias: 'viewmodel.FrmST111_ST',
	
	stores: {
        store_01: {
    		fields: [
    			{name: 'SELECT', type: 'bool'}
    		],
			autoLoad: false,
			proxy: {
				type: 'ajax',
				api: {
					create: Ext.manifest.api_url + '/com/CO/WCO300/jvFrmST111_01_IUD',
					read: Ext.manifest.api_url + '/com/CO/WCO300/jvFrmST111_01_LIST',
					update: Ext.manifest.api_url + '/com/CO/WCO300/jvFrmST111_01_IUD',
					destroy: Ext.manifest.api_url + '/com/CO/WCO300/jvFrmST111_01_IUD'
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
        },
        store_02: {
    		fields: [
    			{name: 'SELECT2', type: 'bool'}
    		],
			autoLoad: false,
			proxy: {
				type: 'ajax',
				api: {
					create: Ext.manifest.api_url + '/com/CO/WCO300/jvFrmST111_01_IUD',
					read: Ext.manifest.api_url + '/com/CO/WCO300/jvFrmST111_02_LIST',
					update: Ext.manifest.api_url + '/com/CO/WCO300/jvFrmST111_01_IUD',
					destroy: Ext.manifest.api_url + '/com/CO/WCO300/jvFrmST111_01_IUD'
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
})