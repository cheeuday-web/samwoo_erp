Ext.define('iPlusERP.store.SA.WSA200.WSA207_ST', {
	extend: 'Ext.app.ViewModel',
	alias: 'viewmodel.WSA207_ST',
	
	stores: {
		chartStore_Bar: {
			fields: [
				{name: 'PLAN_AMOUNT', type: 'float', convert: function (value) { return (value > 0) ? parseFloat(value) : null; }},
				{name: 'ORDER_AMOUNT', type: 'float', convert: function (value) { return (value > 0) ? parseFloat(value) : null; }},
				{name: 'SHIPPING_AMOUNT', type: 'float', convert: function (value) { return (value > 0) ? parseFloat(value) : null; }}
			],
			autoLoad: false,
			proxy: {
				type: 'ajax',
				api: {
					create: Ext.manifest.api_url + '/com/SA/WSA200/jvWSA207_01_IUD',
					read: Ext.manifest.api_url + '/com/SA/WSA200/jvWSA207_01_LIST',
					update: Ext.manifest.api_url + '/com/SA/WSA200/jvWSA207_01_IUD',
					destroy: Ext.manifest.api_url + '/com/SA/WSA200/jvWSA207_01_IUD'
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
		gridStore_All: {
			fields: [
				{name: 'SUM_RESULT', type: 'float', convert: function (value) { return (value > 0) ? parseFloat(value) : null; }},
				{name: 'Q1', type: 'float', convert: function (value) { return (value > 0) ? parseFloat(value) : null; }},
				{name: 'Q2', type: 'float', convert: function (value) { return (value > 0) ? parseFloat(value) : null; }},
				{name: 'Q3', type: 'float', convert: function (value) { return (value > 0) ? parseFloat(value) : null; }},
				{name: 'Q4', type: 'float', convert: function (value) { return (value > 0) ? parseFloat(value) : null; }},
				{name: 'MONTH1', type: 'float', convert: function (value) { return (value > 0) ? parseFloat(value) : null; }},
				{name: 'MONTH2', type: 'float', convert: function (value) { return (value > 0) ? parseFloat(value) : null; }},
				{name: 'MONTH3', type: 'float', convert: function (value) { return (value > 0) ? parseFloat(value) : null; }},
				{name: 'MONTH4', type: 'float', convert: function (value) { return (value > 0) ? parseFloat(value) : null; }},
				{name: 'MONTH5', type: 'float', convert: function (value) { return (value > 0) ? parseFloat(value) : null; }},
				{name: 'MONTH6', type: 'float', convert: function (value) { return (value > 0) ? parseFloat(value) : null; }},
				{name: 'MONTH7', type: 'float', convert: function (value) { return (value > 0) ? parseFloat(value) : null; }},
				{name: 'MONTH8', type: 'float', convert: function (value) { return (value > 0) ? parseFloat(value) : null; }},
				{name: 'MONTH9', type: 'float', convert: function (value) { return (value > 0) ? parseFloat(value) : null; }},
				{name: 'MONTH10', type: 'float', convert: function (value) { return (value > 0) ? parseFloat(value) : null; }},
				{name: 'MONTH11', type: 'float', convert: function (value) { return (value > 0) ? parseFloat(value) : null; }},
				{name: 'MONTH12', type: 'float', convert: function (value) { return (value > 0) ? parseFloat(value) : null; }}
			],
			autoLoad: false,
			proxy: {
				type: 'ajax',
				api: {
					create: Ext.manifest.api_url + '/com/SA/WSA200/jvWSA207_02_IUD',
					read: Ext.manifest.api_url + '/com/SA/WSA200/jvWSA207_02_LIST',
					update: Ext.manifest.api_url + '/com/SA/WSA200/jvWSA207_02_IUD',
					destroy: Ext.manifest.api_url + '/com/SA/WSA200/jvWSA207_02_IUD'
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
		}
    }
});