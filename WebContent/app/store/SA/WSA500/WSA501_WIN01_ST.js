/***************************************************************************
 * 프로그램명 : 영업관리>매출관리>세금계산서발행
 * 파  일  명 : WSA501_WIN01_ST.js
 * 작  성  자 : 박선희
 * 작  성  일 : 2019.03.14
 * 수정이력 
 *    1. 2019.03.14
 *       - 수정자   : 박선희
 *       - 수정내역 : 

 * 설      명 : 세금계산서발행의 매출전표처리를 위한 window store
 ***************************************************************************/
Ext.define('iPlusERP.store.SA.WSA500.WSA501_WIN01_ST', {
	extend: 'Ext.app.ViewModel',
	alias: 'viewmodel.WSA501_WIN01_ST',
	
	stores: {
		store_01: { //그리드 스토어
			autoLoad: false,
			fields: [
				{name: 'CR_AMT', type: 'float'},
				{name: 'DR_AMT', type: 'float'}
			],
			proxy: {
				type: 'ajax',
				api: {
					create: Ext.manifest.api_url + '/com/SA/WSA500/jvWSA501_WIN01_IUD',
					read: Ext.manifest.api_url + '/com/SA/WSA500/jvWSA501_WIN01_LIST',
					update: Ext.manifest.api_url + '/com/SA/WSA500/jvWSA501_WIN01_IUD',
					destroy: Ext.manifest.api_url + '/com/SA/WSA500/jvWSA501_WIN01_IUD'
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
        store_02: { //그리드 스토어
			autoLoad: false,
			fields: [
				{name: 'CR_AMT', type: 'float'},
				{name: 'DR_AMT', type: 'float'}
			],
			proxy: {
				type: 'ajax',
				api: {
					create: Ext.manifest.api_url + '/com/SA/WSA500/jvWSA501_WIN02_IUD',
					read: Ext.manifest.api_url + '/com/SA/WSA500/jvWSA501_WIN02_LIST',
					update: Ext.manifest.api_url + '/com/SA/WSA500/jvWSA501_WIN02_IUD',
					destroy: Ext.manifest.api_url + '/com/SA/WSA500/jvWSA501_WIN02_IUD'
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
        storeCombo_JeungbingGBN: { // 증빙구분
			autoLoad: false,
			proxy: {
				type: 'ajax',
				api: {
					read: Ext.manifest.api_url + '/com/SA/WSA500/jvWSA501_01_COMBO'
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
        storeCombo_sales_DEPT: { // 매출부서
			autoLoad: false,
			proxy: {
				type: 'ajax',
				api: {
					read: Ext.manifest.api_url + '/com/SA/WSA500/jvWSA501_02_COMBO'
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
        cboStore_ACT_CHA: { // 차변
			autoLoad: false,
			proxy: {
				type: 'ajax',
				api: {
					read: Ext.manifest.api_url + '/com/SA/WSA500/jvWSA501_03_COMBO'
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
        cboStore_ACT_DAE: { // 대변
			autoLoad: false,
			proxy: {
				type: 'ajax',
				api: {
					read: Ext.manifest.api_url + '/com/SA/WSA500/jvWSA501_04_COMBO'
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
        store_SlipNo: {	// 전표번호 생성
			autoLoad: false,
			proxy: {
				type: 'ajax',
				api: {
					read: Ext.manifest.api_url + '/com/SA/WSA500/jvWSA501_WIN01_GET_KEY_TAT201'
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
        cboStore_DcFlag:{ //차대변구분
        	data: [
    	    	{ACT_DC_FLAG: '2', ACT_DC_FLAG_NAME: '차변'},
    	    	{ACT_DC_FLAG: '3', ACT_DC_FLAG_NAME: '대변'}
    		]
        }
    }
});