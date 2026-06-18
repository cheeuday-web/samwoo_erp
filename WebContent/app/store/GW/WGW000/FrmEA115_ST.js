/***************************************************************************
 * 프로그램명 : 그룹웨어 > 결재문서 현황 > 개인별 근태종합집계
 * 파  일  명 : FrmEA115_ST
 * 작  성  자 : 고혜미
 * 작  성  일 : 2026.02.24
 * 테  이  블 :
 * 참조 테이블:
 *
 * 설      명 : 개인별 근태종합집계 store
 ***************************************************************************/
Ext.define('iPlusERP.store.GW.WGW000.FrmEA115_ST', {
	extend: 'Ext.app.ViewModel',
	alias: 'viewmodel.FrmEA115',
	
	stores: {
		store_01: {
			autoLoad: false,
			proxy: {
				type: 'ajax',
				api: {
//					create: Ext.manifest.api_url + '/com/HR/WHR300/jvWHR328_01_IUD',
//					update: Ext.manifest.api_url + '/com/HR/WHR300/jvWHR328_01_IUD',
//					destroy: Ext.manifest.api_url + '/com/HR/WHR300/jvWHR328_01_IUD',
					read: Ext.manifest.api_url + '/com/HR/WHR300/jvWHR328_01_LIST'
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
        
        store_02: {
			autoLoad: false,
			proxy: {
				type: 'ajax',
				api: {
					read: Ext.manifest.api_url + '/com/HR/WHR300/jvWHR328_02_LIST'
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
        
        store_03: {
        	
			autoLoad: false,
			proxy: {
				type: 'ajax',
				api: {
					read: Ext.manifest.api_url + '/com/HR/WHR300/jvWHR328_03_LIST'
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
        }
	}
});