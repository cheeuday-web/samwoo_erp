Ext.define('iPlusERP.store.HR.WHR300.WHR302_ST', {
	extend: 'Ext.app.ViewModel',
	alias: 'viewmodel.WHR302_ST',
	
	stores: {
		store_01: {

			autoLoad: false,
			proxy: {
				type: 'ajax',
				api: {
					create: Ext.manifest.api_url + '/com/HR/WHR300/jvWHR302_01_IUD',
					update: Ext.manifest.api_url + '/com/HR/WHR300/jvWHR302_01_IUD',
					destroy: Ext.manifest.api_url + '/com/HR/WHR300/jvWHR302_01_IUD',
					read: Ext.manifest.api_url + '/com/HR/WHR300/jvWHR302_01_LIST'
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
//					create: Ext.manifest.api_url + '/com/HR/WHR300/jvWHR302_IUD',
//					update: Ext.manifest.api_url + '/com/HR/WHR300/jvWHR302_IUD',
//					destroy: Ext.manifest.api_url + '/com/HR/WHR300/jvWHR302_IUD',
					read: Ext.manifest.api_url + '/com/HR/WHR300/jvWHR302_02_LIST'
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
				}
			}
        },
		store_03: {
        	fields: [
        		{name: 'DS_AMOUNT', type: 'number'}
        	],
			autoLoad: false,
			proxy: {
				type: 'ajax',
				api: {
					create: Ext.manifest.api_url + '/com/HR/WHR300/jvWHR302_03_IUD',
					update: Ext.manifest.api_url + '/com/HR/WHR300/jvWHR302_03_IUD',
					destroy: Ext.manifest.api_url + '/com/HR/WHR300/jvWHR302_03_IUD',
					read: Ext.manifest.api_url + '/com/HR/WHR300/jvWHR302_03_LIST'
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
					read: Ext.manifest.api_url + '/com/common/jvStoreCombo_TCO101'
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
        cboStore_PayType: {
			autoLoad: false,
			proxy: {
				type: 'ajax',
				api: {
					read: Ext.manifest.api_url + '/com/common/jvStoreCombo_TIN518'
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
        storeCombo_AD_GBN: {
        	data: [
				{CODE : '01', CODE_NAME: '가(+)'},
				{CODE : '02', CODE_NAME: '감(-)'}
        	]
        },
        storeCombo_WAY_CAL: {        	
        	data: [
				{CODE : '01', CODE_NAME: '기준대상 * 분자/분모'},
				{CODE : '02', CODE_NAME: '일정금액'}
        	]
        },
       storeCombo_HM_GIJUN: {        	

			autoLoad: false,
			proxy: {
				type: 'ajax',
				api: {
					read: Ext.manifest.api_url + '/com/HR/WHR300/jvWHR302_WIN02_LIST'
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
        
//    	data: [
//		{CODE : '01', CODE_NAME: '기본일급'},
//		{CODE : '02', CODE_NAME: '기본시급'},
//		{CODE : '03', CODE_NAME: '통상일급'},
//		{CODE : '04', CODE_NAME: '통상시급'}
//	]
        },
        storeCombo_GroupName: {        	
        	data: [

				{CODE : '003', CODE_NAME: '부서별'},
				{CODE : '004', CODE_NAME: '직급별'},
				{CODE : '005', CODE_NAME: '직위별'},
				{CODE : '006', CODE_NAME: '직책별'},
				{CODE : '007', CODE_NAME: '직무별'},
				{CODE : '008', CODE_NAME: '남녀별'},
				{CODE : '009', CODE_NAME: '전체일정금'}
        	]
      
        }
	}
});