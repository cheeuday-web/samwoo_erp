/***************************************************************************
 * 프로그램명 : 품질관리>기준정보>성적서등록
 * 파  일  명 : WQC203_VW
 * 작  성  자 : 김창영
 * 작  성  일 : 2020.08.07
 * 수정이력 
 *    1. 2020.08.07
 *       - 수정자   : 김창영
 *       - 수정내역 : 

 * 설      명 : 성적서양식등록 Store
 ***************************************************************************/

Ext.define('iPlusERP.store.QC.WQC200.WQC203_ST', {
	extend: 'Ext.app.ViewModel',
	alias: 'viewmodel.WQC203_ST',
	
	stores: {
        gridStore_01: {
			fields: [
				{name: 'SELECT', type: 'bool'},
				{name: 'PRINT', type: 'bool'},
				{name: 'ESTIMATE_PRICE', type: 'float'},
				{name: 'NEGO_AMOUNT', type: 'float'},
				{name: 'ORDER_UPRICE_QTY', type: 'float'},
				{name: 'ORDER_PRICE', type: 'float'},
				{name: 'ORDER_AMOUNT', type: 'float'},
				{name: 'VAT_AMOUNT', type: 'float'},
				{name: 'TOTAL_AMOUNT', type: 'float'},
				{name: 'ORDER_FOR_PRICE', type: 'float'},
				{name: 'ORDER_FOR_AMOUNT', type: 'float'},
				{name: 'ORDER_UNIT_QTY', type: 'float'},
				{name: 'SHIP_UNIT_QTY', type: 'float'},
				{name: 'SHIPPING_QTY', type: 'float'},
				{name: 'M_ORDER_DATE', type: 'date', dateReadFormat: 'Ymd', dateWriteFormat: 'Ymd' },
				{name: 'SHIPPLAN_DATE', type: 'date', dateReadFormat: 'Ymd', dateWriteFormat: 'Ymd' },
				{name: 'DELIVERY_DATE', type: 'date', dateReadFormat: 'Ymd', dateWriteFormat: 'Ymd' },
				{name: 'PO_DATE', type: 'date', dateReadFormat: 'Ymd', dateWriteFormat: 'Ymd' },
				{name: 'SHIPPING_DATE', type: 'date', dateReadFormat: 'Ymd', dateWriteFormat: 'Ymd' },
				{name: 'INSPECT_DATE', type: 'date', dateReadFormat: 'Ymd', dateWriteFormat: 'Ymd' },
			],        	
        	autoLoad: false,
        	proxy: {
        		type: 'ajax',
        		api: {
        			read: Ext.manifest.api_url + '/com/QC/WQC200/jvWQC203_01_LIST'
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
        
        gridStore_02: {
        	autoLoad: false,
        	proxy: {
        		type: 'ajax',
        		api: {
        			create: Ext.manifest.api_url + '/com/QC/WQC200/jvWQC203_02_02_IUD',
        			read: Ext.manifest.api_url + '/com/QC/WQC200/jvWQC203_02_LIST',
        			update: Ext.manifest.api_url + '/com/QC/WQC200/jvWQC203_02_02_IUD'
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
     
        
        store_AgreeMent: { // 검사방법
        	data: [
        		{CODE_ID: '001', CODE_NAME: '전체'},
        		{CODE_ID: '002', CODE_NAME: 'Sample'},        		
        	]
        },
       
        get_MaxInspecttNo: {
        	autoLoad: false,
        	proxy: {
        		type: 'ajax',
        		api: {
        			read: Ext.manifest.api_url + '/com/QC/WQC200/jvWQC203_get_MaxInspectNo'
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
        		}
        	}
        },
        
        storeCombo_Total_Result: {
			autoLoad: false,
			proxy: {
				type: 'ajax',
				url: Ext.manifest.api_url + '/com/QC/WQC200/jvWQC203_Combo',
				reader: {
					type: 'json',
					rootProperty: 'data'
				},
				writer: {
					type: 'json',
					writeAllFields: true,
					encode: true,
					rootProperty: 'data'
				}
			}
		},
		
		storeCombo_OrderGbn: {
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
		
		cboStore_GBN5: { // 수주구분 중분류
        	autoLoad: false,
			proxy: {
				type: 'ajax',
				url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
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
        
        cboStore_InspectFlag: {	//	성적서 등록여부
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
		
		storeCombo_Plant: {
			autoLoad: false,
			proxy: {
				type: 'ajax',
				url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
				reader: {
					type: 'json',
					rootProperty: 'data'
				}
			}
        },		
    },
});