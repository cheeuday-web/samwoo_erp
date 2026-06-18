Ext.define('iPlusERP.store.EIS.WEIS300.WEIS314_ST', {
	extend : 'Ext.app.ViewModel',
	alias : 'viewmodel.WEIS314',

	stores : {
		Store_Customer_Cnt : {
			data : [ {
				CODE : '10',
				CODENAME : '10'
			}, {
				CODE : '100',
				CODENAME : '100'
			}]
		},

		cboStore_SessionGbn : {
			data : [ {
				SESS_GBN : 'GBN_M',
				GBN_NAME : '월'
			}, {
				SESS_GBN : 'GBN_Q',
				GBN_NAME : '분기'
			}, {
				SESS_GBN : 'GBN_H',
				GBN_NAME : '반기'
			}, {
				SESS_GBN : 'GBN_Y',
				GBN_NAME : '년'
			}, ]
		},

		gridStore_Month : {
			/*
			 * fields: [ {name: 'SUM_RESULT', type: 'float', convert: function
			 * (value) { return (value > 0) ? parseFloat(value) : null; }},
			 * {name: 'Q1', type: 'float', convert: function (value) { return
			 * (value > 0) ? parseFloat(value) : null; }}, {name: 'Q2', type:
			 * 'float', convert: function (value) { return (value > 0) ?
			 * parseFloat(value) : null; }}, {name: 'Q3', type: 'float',
			 * convert: function (value) { return (value > 0) ?
			 * parseFloat(value) : null; }}, {name: 'Q4', type: 'float',
			 * convert: function (value) { return (value > 0) ?
			 * parseFloat(value) : null; }}, {name: 'MONTH1', type: 'float',
			 * convert: function (value) { return (value > 0) ?
			 * parseFloat(value) : null; }}, {name: 'MONTH2', type: 'float',
			 * convert: function (value) { return (value > 0) ?
			 * parseFloat(value) : null; }}, {name: 'MONTH3', type: 'float',
			 * convert: function (value) { return (value > 0) ?
			 * parseFloat(value) : null; }}, {name: 'MONTH4', type: 'float',
			 * convert: function (value) { return (value > 0) ?
			 * parseFloat(value) : null; }}, {name: 'MONTH5', type: 'float',
			 * convert: function (value) { return (value > 0) ?
			 * parseFloat(value) : null; }}, {name: 'MONTH6', type: 'float',
			 * convert: function (value) { return (value > 0) ?
			 * parseFloat(value) : null; }}, {name: 'MONTH7', type: 'float',
			 * convert: function (value) { return (value > 0) ?
			 * parseFloat(value) : null; }}, {name: 'MONTH8', type: 'float',
			 * convert: function (value) { return (value > 0) ?
			 * parseFloat(value) : null; }}, {name: 'MONTH9', type: 'float',
			 * convert: function (value) { return (value > 0) ?
			 * parseFloat(value) : null; }}, {name: 'MONTH10', type: 'float',
			 * convert: function (value) { return (value > 0) ?
			 * parseFloat(value) : null; }}, {name: 'MONTH11', type: 'float',
			 * convert: function (value) { return (value > 0) ?
			 * parseFloat(value) : null; }}, {name: 'MONTH12', type: 'float',
			 * convert: function (value) { return (value > 0) ?
			 * parseFloat(value) : null; }} ],
			 */
			autoLoad : false,
			proxy : {
				type : 'ajax',
				api : {
					read : Ext.manifest.api_url + '/com/EIS/WEIS300/jvWEIS314_01_LIST'
				},
				reader : {
					type : 'json',
					rootProperty : 'data',
				},
				writer : {
					type : 'json',
					writeAllFields : true,
					encode : true,
					rootProperty : 'data'
				},
				listeners : {
					exception : function(proxy, response, operation) {
						var obj = Ext.JSON.decode(response.responseText);
						Ext.MessageBox.show({
							title : '에러',
							msg : obj.message,
							icon : Ext.MessageBox.ERROR,
							buttons : Ext.Msg.OK
						});
					}
				}
			}
		},

		cboStore_FactoryInfo : { // 사업장
			autoLoad : false,
			proxy : {
				type : 'ajax',
				url : Ext.manifest.api_url + '/com/common/jvStoreFunction_Get_FactoryInfo',
				reader : {
					type : 'json',
					rootProperty : 'data'
				},
				writer : {
					type : 'json',
					writeAllFields : true,
					encode : true,
					rootProperty : 'data'
				}
			}
		},
		cboStore_ProdDept : { // 생산부서
			autoLoad : true,
			proxy : {
				type : 'ajax',
				url : Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
				extraParams: {
					SYS_ID: window.localStorage.getItem('sysId'),
					LANG_CD: window.localStorage.getItem('lang'),
					CODE_ID1: '134'
				},
				reader : {
					type : 'json',
					rootProperty : 'data'
				},
				writer : {
					type : 'json',
					writeAllFields : true,
					encode : true,
					rootProperty : 'data'
				}
			}
		},

		chartStore_EquipQty : {
			autoLoad : false,
			proxy : {
				type : 'ajax',
				api : {
					read : Ext.manifest.api_url + '/com/EIS/WEIS300/jvWEIS314_02_LIST',
				},
				reader : {
					type : 'json',
					rootProperty : 'data',
				},
				writer : {
					type : 'json',
					writeAllFields : true,
					encode : true,
					rootProperty : 'data'
				},
				listeners : {
					exception : function(proxy, response, operation) {
						var obj = Ext.JSON.decode(response.responseText);
						Ext.MessageBox.show({
							title : '에러',
							msg : obj.message,
							icon : Ext.MessageBox.ERROR,
							buttons : Ext.Msg.OK
						});
					}
				}
			}
		},

		Store_Customer_Info : {
			fields: [
				{name: 'PROD_QTY01', type: 'float'},
				{name: 'PROD_QTY02', type: 'float'},
				{name: 'LAST_YEAR', type: 'float'},
				{name: 'CUR_YEAR', type: 'float'},
				{name: 'DIST', type: 'float'},
				{name: 'DECR', type: 'float'},
				{name: 'RANKING2', type: 'float'},
				{name: 'RANK', type: 'float'},
				{name: 'SUM_RESULT', type: 'float'},
				
			],
			autoLoad : false,
			proxy : {
				type : 'ajax',
				api : {
					read : Ext.manifest.api_url + '/com/EIS/WEIS300/jvWEIS314_01_LIST'
				},
				reader : {
					type : 'json',
					rootProperty : 'data',
				},
				writer : {
					type : 'json',
					writeAllFields : true,
					encode : true,
					rootProperty : 'data'
				},
				listeners : {
					exception : function(proxy, response, operation) {
						var obj = Ext.JSON.decode(response.responseText);
						Ext.MessageBox.show({
							title : '에러',
							msg : obj.message,
							icon : Ext.MessageBox.ERROR,
							buttons : Ext.Msg.OK
						});
					}
				}
				
			}
		},

		record : {
			fields : [ {
				name : 'sparklineline', type: 'float' 
			}, 
			'sequence', ],
			autoLoad : false,
			proxy : {
				type : 'ajax',
				api : {
					read : Ext.manifest.api_url + '/com/EIS/WEIS300/jvWEIS314_03_LIST'
				},
				reader : {
					type : 'json',
					rootProperty : 'data',
				},
				writer : {
					type : 'json',
					writeAllFields : true,
					encode : true,
					rootProperty : 'data'
				},
				listeners : {
					exception : function(proxy, response, operation) {
						var obj = Ext.JSON.decode(response.responseText);
						Ext.MessageBox.show({
							title : '에러',
							msg : obj.message,
							icon : Ext.MessageBox.ERROR,
							buttons : Ext.Msg.OK
						});
					}
				}
			}

		},

		cboStore_SessionGbn : {
			data : [ {
				SESS_GBN : 'GBN_M',
				GBN_NAME : '월'
			}, {
				SESS_GBN : 'GBN_Q',
				GBN_NAME : '분기'
			}, {
				SESS_GBN : 'GBN_H',
				GBN_NAME : '반기'
			}, {
				SESS_GBN : 'GBN_Y',
				GBN_NAME : '년'
			}, ]
		},

		cboStore_Session_Temp : { // 기간구분에 따라 cboStore_Session에서 가져옴
			data : [

			{
				SESS : '01',
				SESS_NAME : '1월'
			}, {
				SESS : '02',
				SESS_NAME : '2월'
			}, {
				SESS : '03',
				SESS_NAME : '3월'
			}, {
				SESS : '04',
				SESS_NAME : '4월'
			}, {
				SESS : '05',
				SESS_NAME : '5월'
			}, {
				SESS : '06',
				SESS_NAME : '6월'
			}, {
				SESS : '07',
				SESS_NAME : '7월'
			}, {
				SESS : '08',
				SESS_NAME : '8월'
			}, {
				SESS : '09',
				SESS_NAME : '9월'
			}, {
				SESS : '10',
				SESS_NAME : '10월'
			}, {
				SESS : '11',
				SESS_NAME : '11월'
			}, {
				SESS : '12',
				SESS_NAME : '12월'
			}, ]
		},
		cboStore_UnitGbn: { //기간구분에 따라 cboStore_Session에서 가져옴 
			data: [

				{CODE: '0', CODENAME: '원'},
				{CODE: '1', CODENAME: '십원'},
				{CODE: '2', CODENAME: '백원'},
				{CODE: '3', CODENAME: '천원'},
				{CODE: '4', CODENAME: '만원'},
				{CODE: '5', CODENAME: '십만원'},
				{CODE: '6', CODENAME: '백만원'},
				{CODE: '7', CODENAME: '천만원'},
				{CODE: '8', CODENAME: '억원'},
			]
		},
		cboStore_Session : {
			data : [ {
				SESS : 'Q1',
				SESS_NAME : '1분기'
			}, {
				SESS : 'Q2',
				SESS_NAME : '2분기'
			}, {
				SESS : 'Q3',
				SESS_NAME : '3분기'
			}, {
				SESS : 'Q4',
				SESS_NAME : '4분기'
			}, {
				SESS : 'H1',
				SESS_NAME : '상반기'
			}, {
				SESS : 'H2',
				SESS_NAME : '하반기'
			}, {
				SESS : 'M1',
				SESS_NAME : '1월'
			}, {
				SESS : 'M2',
				SESS_NAME : '2월'
			}, {
				SESS : 'M3',
				SESS_NAME : '3월'
			}, {
				SESS : 'M4',
				SESS_NAME : '4월'
			}, {
				SESS : 'M5',
				SESS_NAME : '5월'
			}, {
				SESS : 'M6',
				SESS_NAME : '6월'
			}, {
				SESS : 'M7',
				SESS_NAME : '7월'
			}, {
				SESS : 'M8',
				SESS_NAME : '8월'
			}, {
				SESS : 'M9',
				SESS_NAME : '9월'
			}, {
				SESS : 'M10',
				SESS_NAME : '10월'
			}, {
				SESS : 'M11',
				SESS_NAME : '11월'
			}, {
				SESS : 'M12',
				SESS_NAME : '12월'
			}, ]
		},
	}
});
