Ext.define('iPlusERP.store.SA.WSA200.WSA201_ST', {
	extend: 'Ext.app.ViewModel',
	alias: 'viewmodel.WSA201_ST',
	
	stores: {
		gridStore_Product: {
			fields: [
				{ name: 'DELETE', type: 'bool' },
				{ name: 'SALE_QTY', type: 'float' },
				{ name: 'UPRICE', type: 'float' },
				{ name: 'AMT', type: 'float' },
				{ name: 'AMT2', type: 'float' },
				{ name: 'TOTAL_AMT', type: 'float' },
				{ name: 'ORGIN_AMT', type: 'float' },
				{ name: 'MAT_COST', type: 'float' },
				{ name: 'CURRENCY_RATE', type: 'float' },
				{ name: 'OPTIME', type: 'date', dateReadFormat: 'YmdHi', dateWriteFormat: 'YmdHi' },
				
			],
			autoLoad: false,
			proxy: {
				type: 'ajax',
				api: {
					create: Ext.manifest.api_url + '/com/SA/WSA200/jvWSA201_02_IUD',
					read: Ext.manifest.api_url + '/com/SA/WSA200/jvWSA201_02_LIST',
					update: Ext.manifest.api_url + '/com/SA/WSA200/jvWSA201_02_IUD',
					destroy: Ext.manifest.api_url + '/com/SA/WSA200/jvWSA201_02_IUD'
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
		gridStore_PlanY: {
			fields: [
				{name: 'SUM_AMT', type: 'float', convert: function (value) { return (value > 0) ? parseFloat(value) : null; }},
				{name: 'SUM_QTY', type: 'float', convert: function (value) { return (value > 0) ? parseFloat(value) : null; }},
				{name: 'AMT1', type: 'float', convert: function (value) { return (value > 0) ? parseFloat(value) : null; }},
				{name: 'AMT2', type: 'float', convert: function (value) { return (value > 0) ? parseFloat(value) : null; }},
				{name: 'AMT3', type: 'float', convert: function (value) { return (value > 0) ? parseFloat(value) : null; }},
				{name: 'AMT4', type: 'float', convert: function (value) { return (value > 0) ? parseFloat(value) : null; }},
				{name: 'AMT5', type: 'float', convert: function (value) { return (value > 0) ? parseFloat(value) : null; }},
				{name: 'AMT6', type: 'float', convert: function (value) { return (value > 0) ? parseFloat(value) : null; }},
				{name: 'AMT7', type: 'float', convert: function (value) { return (value > 0) ? parseFloat(value) : null; }},
				{name: 'AMT8', type: 'float', convert: function (value) { return (value > 0) ? parseFloat(value) : null; }},
				{name: 'AMT9', type: 'float', convert: function (value) { return (value > 0) ? parseFloat(value) : null; }},
				{name: 'AMT10', type: 'float', convert: function (value) { return (value > 0) ? parseFloat(value) : null; }},
				{name: 'AMT11', type: 'float', convert: function (value) { return (value > 0) ? parseFloat(value) : null; }},
				{name: 'AMT12', type: 'float', convert: function (value) { return (value > 0) ? parseFloat(value) : null; }},
				{name: 'QTY1', type: 'float', convert: function (value) { return (value > 0) ? parseFloat(value) : null; }},
				{name: 'QTY2', type: 'float', convert: function (value) { return (value > 0) ? parseFloat(value) : null; }},
				{name: 'QTY3', type: 'float', convert: function (value) { return (value > 0) ? parseFloat(value) : null; }},
				{name: 'QTY4', type: 'float', convert: function (value) { return (value > 0) ? parseFloat(value) : null; }},
				{name: 'QTY5', type: 'float', convert: function (value) { return (value > 0) ? parseFloat(value) : null; }},
				{name: 'QTY6', type: 'float', convert: function (value) { return (value > 0) ? parseFloat(value) : null; }},
				{name: 'QTY7', type: 'float', convert: function (value) { return (value > 0) ? parseFloat(value) : null; }},
				{name: 'QTY8', type: 'float', convert: function (value) { return (value > 0) ? parseFloat(value) : null; }},
				{name: 'QTY9', type: 'float', convert: function (value) { return (value > 0) ? parseFloat(value) : null; }},
				{name: 'QTY10', type: 'float', convert: function (value) { return (value > 0) ? parseFloat(value) : null; }},
				{name: 'QTY11', type: 'float', convert: function (value) { return (value > 0) ? parseFloat(value) : null; }},
				{name: 'QTY12', type: 'float', convert: function (value) { return (value > 0) ? parseFloat(value) : null; }}
			],
			autoLoad: false,
			proxy: {
				type: 'ajax',
				api: {
					read: Ext.manifest.api_url + '/com/SA/WSA200/jvWSA201_03_LIST',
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
		gridStore_Product2: {
			fields: [
				{ name: 'DELETE', type: 'bool' },
				{ name: 'SALE_QTY', type: 'float' },
				{ name: 'UPRICE', type: 'float' },
				{ name: 'AMT', type: 'float' },
				{ name: 'AMT2', type: 'float' },
				{ name: 'TOTAL_AMT', type: 'float' },
				{ name: 'ORGIN_AMT', type: 'float' },
				{ name: 'MAT_COST', type: 'float' },
				{ name: 'CURRENCY_RATE', type: 'float' },
				{ name: 'OPTIME', type: 'date', dateReadFormat: 'YmdHi', dateWriteFormat: 'YmdHi' },
				
			],
			autoLoad: false,
			proxy: {
				type: 'ajax',
				api: {
					create: Ext.manifest.api_url + '/com/SA/WSA200/jvWSA201_02_IUD',
					read: Ext.manifest.api_url + '/com/SA/WSA200/jvWSA201_02_LIST',
					update: Ext.manifest.api_url + '/com/SA/WSA200/jvWSA201_02_IUD',
					destroy: Ext.manifest.api_url + '/com/SA/WSA200/jvWSA201_02_IUD'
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
		gridStore_PlanY2: {
			fields: [
				{name: 'SUM_AMT', type: 'float', convert: function (value) { return (value > 0) ? parseFloat(value) : null; }},
				{name: 'SUM_QTY', type: 'float', convert: function (value) { return (value > 0) ? parseFloat(value) : null; }},
				{name: 'AMT1', type: 'float', convert: function (value) { return (value > 0) ? parseFloat(value) : null; }},
				{name: 'AMT2', type: 'float', convert: function (value) { return (value > 0) ? parseFloat(value) : null; }},
				{name: 'AMT3', type: 'float', convert: function (value) { return (value > 0) ? parseFloat(value) : null; }},
				{name: 'AMT4', type: 'float', convert: function (value) { return (value > 0) ? parseFloat(value) : null; }},
				{name: 'AMT5', type: 'float', convert: function (value) { return (value > 0) ? parseFloat(value) : null; }},
				{name: 'AMT6', type: 'float', convert: function (value) { return (value > 0) ? parseFloat(value) : null; }},
				{name: 'AMT7', type: 'float', convert: function (value) { return (value > 0) ? parseFloat(value) : null; }},
				{name: 'AMT8', type: 'float', convert: function (value) { return (value > 0) ? parseFloat(value) : null; }},
				{name: 'AMT9', type: 'float', convert: function (value) { return (value > 0) ? parseFloat(value) : null; }},
				{name: 'AMT10', type: 'float', convert: function (value) { return (value > 0) ? parseFloat(value) : null; }},
				{name: 'AMT11', type: 'float', convert: function (value) { return (value > 0) ? parseFloat(value) : null; }},
				{name: 'AMT12', type: 'float', convert: function (value) { return (value > 0) ? parseFloat(value) : null; }},
				{name: 'QTY1', type: 'float', convert: function (value) { return (value > 0) ? parseFloat(value) : null; }},
				{name: 'QTY2', type: 'float', convert: function (value) { return (value > 0) ? parseFloat(value) : null; }},
				{name: 'QTY3', type: 'float', convert: function (value) { return (value > 0) ? parseFloat(value) : null; }},
				{name: 'QTY4', type: 'float', convert: function (value) { return (value > 0) ? parseFloat(value) : null; }},
				{name: 'QTY5', type: 'float', convert: function (value) { return (value > 0) ? parseFloat(value) : null; }},
				{name: 'QTY6', type: 'float', convert: function (value) { return (value > 0) ? parseFloat(value) : null; }},
				{name: 'QTY7', type: 'float', convert: function (value) { return (value > 0) ? parseFloat(value) : null; }},
				{name: 'QTY8', type: 'float', convert: function (value) { return (value > 0) ? parseFloat(value) : null; }},
				{name: 'QTY9', type: 'float', convert: function (value) { return (value > 0) ? parseFloat(value) : null; }},
				{name: 'QTY10', type: 'float', convert: function (value) { return (value > 0) ? parseFloat(value) : null; }},
				{name: 'QTY11', type: 'float', convert: function (value) { return (value > 0) ? parseFloat(value) : null; }},
				{name: 'QTY12', type: 'float', convert: function (value) { return (value > 0) ? parseFloat(value) : null; }}
			],
			autoLoad: false,
			proxy: {
				type: 'ajax',
				api: {
					read: Ext.manifest.api_url + '/com/SA/WSA200/jvWSA201_03_LIST',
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
		cboStore_OrderGubun1: {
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
		cboStore_OrderGubun2: {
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
		cboStore_OrderGubun3: {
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
		cboStore_CNFRM_DEGREE: {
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
		cboStore_OrderGbn: {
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
		cboStore_Plant: {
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
		storeCombo_Currency: { // 외화통화
			autoLoad: false,
			proxy: {
				type: 'ajax',
				url: Ext.manifest.api_url + '/com/CO/WCO100/jvWCO110_01_LIST' ,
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
		functionStore_Product: {
			fields: [
				{ name: 'DELETE', type: 'bool' },
				{ name: 'SALE_QTY', type: 'float' },
				{ name: 'UPRICE', type: 'float' },
				{ name: 'AMT', type: 'float' },
				{ name: 'AMT2', type: 'float' },
				{ name: 'TOTAL_AMT', type: 'float' },
				{ name: 'ORGIN_AMT', type: 'float' },
				{ name: 'MAT_COST', type: 'float' },
				{ name: 'CURRENCY_RATE', type: 'float' },
				{ name: 'OPTIME', type: 'date', dateReadFormat: 'YmdHi', dateWriteFormat: 'YmdHi' },
				
			],
			autoLoad: false,
			proxy: {
				type: 'ajax',
				api: {
					create: Ext.manifest.api_url + '/com/SA/WSA200/jvWSA201_02_IUD',
					read: Ext.manifest.api_url + '/com/SA/WSA200/jvWSA201_02_LIST',
					update: Ext.manifest.api_url + '/com/SA/WSA200/jvWSA201_02_IUD',
					destroy: Ext.manifest.api_url + '/com/SA/WSA200/jvWSA201_02_IUD'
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
    }
});