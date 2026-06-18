Ext.define('iPlusERP.store.EIS.WEIS300.WEIS311_ST', {
	extend: 'Ext.app.ViewModel',
	alias: 'viewmodel.WEIS311',
	
	stores: {
		gridStore_Month: {
//			fields: [
//				{name: 'PLAN_AMOUNT', type: 'float', convert: function (value) { return (value > 0) ? parseFloat(value) : null; }},
//				{name: 'ORDER_AMOUNT', type: 'float', convert: function (value) { return (value > 0) ? parseFloat(value) : null; }},
//				{name: 'SHIPPING_AMOUNT', type: 'float', convert: function (value) { return (value > 0) ? parseFloat(value) : null; }}
//			],
			autoLoad: false,
			proxy: {
				type: 'ajax',
				api: {
					read: Ext.manifest.api_url + '/com/EIS/WEIS300/jvWEIS311_01_LIST'
				},
				reader: {
					type: 'json',
					rootProperty: 'data',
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
		chartStore_Month: {
//			fields: [
//				{name: 'SUM_RESULT', type: 'float', convert: function (value) { return (value > 0) ? parseFloat(value) : null; }},
//				{name: 'Q1', type: 'float', convert: function (value) { return (value > 0) ? parseFloat(value) : null; }},
//				{name: 'Q2', type: 'float', convert: function (value) { return (value > 0) ? parseFloat(value) : null; }},
//				{name: 'Q3', type: 'float', convert: function (value) { return (value > 0) ? parseFloat(value) : null; }},
//				{name: 'Q4', type: 'float', convert: function (value) { return (value > 0) ? parseFloat(value) : null; }},
//				{name: 'MONTH1', type: 'float', convert: function (value) { return (value > 0) ? parseFloat(value) : null; }},
//				{name: 'MONTH2', type: 'float', convert: function (value) { return (value > 0) ? parseFloat(value) : null; }},
//				{name: 'MONTH3', type: 'float', convert: function (value) { return (value > 0) ? parseFloat(value) : null; }},
//				{name: 'MONTH4', type: 'float', convert: function (value) { return (value > 0) ? parseFloat(value) : null; }},
//				{name: 'MONTH5', type: 'float', convert: function (value) { return (value > 0) ? parseFloat(value) : null; }},
//				{name: 'MONTH6', type: 'float', convert: function (value) { return (value > 0) ? parseFloat(value) : null; }},
//				{name: 'MONTH7', type: 'float', convert: function (value) { return (value > 0) ? parseFloat(value) : null; }},
//				{name: 'MONTH8', type: 'float', convert: function (value) { return (value > 0) ? parseFloat(value) : null; }},
//				{name: 'MONTH9', type: 'float', convert: function (value) { return (value > 0) ? parseFloat(value) : null; }},
//				{name: 'MONTH10', type: 'float', convert: function (value) { return (value > 0) ? parseFloat(value) : null; }},
//				{name: 'MONTH11', type: 'float', convert: function (value) { return (value > 0) ? parseFloat(value) : null; }},
//				{name: 'MONTH12', type: 'float', convert: function (value) { return (value > 0) ? parseFloat(value) : null; }}
//			],
			autoLoad: false,
			proxy: {
				type: 'ajax',
				api: {
					read: Ext.manifest.api_url + '/com/EIS/WEIS300/jvWEIS311_02_LIST'
				},
				reader: {
					type: 'json',
					rootProperty: 'data',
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
		
		chartStore_EquipQty: {
			autoLoad: false,
			proxy: {
				type: 'ajax',
				api: {
					read: Ext.manifest.api_url + '/com/SA/WSA200/jvWPR911_03_LIST'
				},
				reader: {
					type: 'json',
					rootProperty: 'data',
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
		gridStore_EquipQty: {
			autoLoad: false,
			proxy: {
				type: 'ajax',
				api: {
					read: Ext.manifest.api_url + '/com/SA/WSA200/jvWPR911_04_LIST'
				},
				reader: {
					type: 'json',
					rootProperty: 'data',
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
		gridStore_EquipQty_Columns: {
			autoLoad: false,
			proxy: {
				type: 'ajax',
				api: {
					read: Ext.manifest.api_url + '/com/SA/WSA200/jvWPR911_04_LIST2'
				},
				reader: {
					type: 'json',
					rootProperty: 'data',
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
		
		chartStore_EquipRatio: {
			autoLoad: false,
			proxy: {
				type: 'ajax',
				api: {
					read: Ext.manifest.api_url + '/com/SA/WSA200/jvWPR911_07_LIST'
				},
				reader: {
					type: 'json',
					rootProperty: 'data',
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
		gridStore_EquipRatio: {
			autoLoad: false,
			proxy: {
				type: 'ajax',
				api: {
					read: Ext.manifest.api_url + '/com/SA/WSA200/jvWPR911_08_LIST'
				},
				reader: {
					type: 'json',
					rootProperty: 'data',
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
		gridStore_EquipRatio_Columns: {
			autoLoad: false,
			proxy: {
				type: 'ajax',
				api: {
					read: Ext.manifest.api_url + '/com/SA/WSA200/jvWPR911_08_LIST2'
				},
				reader: {
					type: 'json',
					rootProperty: 'data',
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
		
		chartStore_EquipWeight: {
			autoLoad: false,
			proxy: {
				type: 'ajax',
				api: {
					read: Ext.manifest.api_url + '/com/SA/WSA200/jvWPR911_09_LIST'
				},
				reader: {
					type: 'json',
					rootProperty: 'data',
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
		gridStore_EquipWeight: {
			autoLoad: false,
			proxy: {
				type: 'ajax',
				api: {
					read: Ext.manifest.api_url + '/com/SA/WSA200/jvWPR911_10_LIST'
				},
				reader: {
					type: 'json',
					rootProperty: 'data',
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
		gridStore_EquipWeight_Columns: {
			autoLoad: false,
			proxy: {
				type: 'ajax',
				api: {
					read: Ext.manifest.api_url + '/com/SA/WSA200/jvWPR911_10_LIST2'
				},
				reader: {
					type: 'json',
					rootProperty: 'data',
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
		
		chartStore_QtyRatio: {
			autoLoad: false,
			proxy: {
				type: 'ajax',
				api: {
					read: Ext.manifest.api_url + '/com/SA/WSA200/jvWPR911_05_LIST'
				},
				reader: {
					type: 'json',
					rootProperty: 'data',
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
		gridStore_QtyRatio: {
			autoLoad: false,
			proxy: {
				type: 'ajax',
				api: {
					read: Ext.manifest.api_url + '/com/SA/WSA200/jvWPR911_06_LIST'
				},
				reader: {
					type: 'json',
					rootProperty: 'data',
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
		
		cboStore_FactoryInfo: { // 사업장
        	autoLoad: true,
			proxy: {
				type: 'ajax',
				url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
//				extraParams: {
//					SYS_ID: window.localStorage.getItem('sysId'),
//					LANG_CD: window.localStorage.getItem('lang'),
//					CODE_ID1: '301' // 사업장 코드
//				},
				extraParams: {
					CODE_ID1: '132',
					GUBUN: '99'
				},
				reader: {
					type: 'json',
					rootProperty: 'data'
				}
			}
        },
        cboStore_ProdDept: {
        	autoLoad: true,
			proxy: {
				type: 'ajax',
				url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
				extraParams: {
					CODE_ID1: '132',
					GUBUN: '99'
				},
				reader: {
					type: 'json',
					rootProperty: 'data'
				}
			}
        },
		cboStore_SessionGbn: {
			data: [
				{SESS_GBN: 'GBN_M', GBN_NAME: '월'},
				{SESS_GBN: 'GBN_Q', GBN_NAME: '분기'},
				{SESS_GBN: 'GBN_H', GBN_NAME: '반기'},
				{SESS_GBN: 'GBN_Y', GBN_NAME: '년'},
			]
		},        
		
		cboStore_Session_Temp: { //기간구분에 따라 cboStore_Session에서 가져옴 
			data: [
//				{SESS: 'Q1', SESS_NAME: '1분기'},
//				{SESS: 'Q2', SESS_NAME: '2분기'},
//				{SESS: 'Q3', SESS_NAME: '3분기'},
//				{SESS: 'Q4', SESS_NAME: '4분기'},
				{SESS: 'H1', SESS_NAME: '상반기'}, //기간구분 초기설정에 해당하는 항목만 시작값으로 담아둠
				{SESS: 'H2', SESS_NAME: '하반기'},
//				{SESS: 'M1', SESS_NAME: '1월'},
//				{SESS: 'M2', SESS_NAME: '2월'},
//				{SESS: 'M3', SESS_NAME: '3월'},
//				{SESS: 'M4', SESS_NAME: '4월'},
//				{SESS: 'M5', SESS_NAME: '5월'},
//				{SESS: 'M6', SESS_NAME: '6월'},
//				{SESS: 'M7', SESS_NAME: '7월'},
//				{SESS: 'M8', SESS_NAME: '8월'},
//				{SESS: 'M9', SESS_NAME: '9월'},
//				{SESS: 'M10', SESS_NAME: '10월'},
//				{SESS: 'M11', SESS_NAME: '11월'},
//				{SESS: 'M12', SESS_NAME: '12월'},
			]
		},        
		cboStore_Session: {
			data: [
				{SESS: 'Q1', SESS_NAME: '1분기'},
				{SESS: 'Q2', SESS_NAME: '2분기'},
				{SESS: 'Q3', SESS_NAME: '3분기'},
				{SESS: 'Q4', SESS_NAME: '4분기'},
				{SESS: 'H1', SESS_NAME: '상반기'},
				{SESS: 'H2', SESS_NAME: '하반기'},
				{SESS: 'M1', SESS_NAME: '1월'},
				{SESS: 'M2', SESS_NAME: '2월'},
				{SESS: 'M3', SESS_NAME: '3월'},
				{SESS: 'M4', SESS_NAME: '4월'},
				{SESS: 'M5', SESS_NAME: '5월'},
				{SESS: 'M6', SESS_NAME: '6월'},
				{SESS: 'M7', SESS_NAME: '7월'},
				{SESS: 'M8', SESS_NAME: '8월'},
				{SESS: 'M9', SESS_NAME: '9월'},
				{SESS: 'M10', SESS_NAME: '10월'},
				{SESS: 'M11', SESS_NAME: '11월'},
				{SESS: 'M12', SESS_NAME: '12월'},
			]
		},        
    }
});
