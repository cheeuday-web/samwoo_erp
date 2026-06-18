Ext.define('iPlusERP.store.QC.WQC500.WQC501_ST', {
	extend: 'Ext.app.ViewModel',
	alias: 'viewmodel.WQC501_ST',
	
	stores: {
		pivotStore_01: { 
			autoLoad: false,
			fields: [
				{ name: 'date', type: 'date', dateReadFormat: 'Ymd' },
				{ name: 'value', type: 'float' },
				{
					name: 'YEAR_MONTH',
					calculate: function (data) {
						return Ext.Date.format(data.date, "Y-m");
					}
				},
			],
			proxy: {
				type: 'ajax',
				url: Ext.manifest.api_url + '/com/QC/WQC500/jvWQC501_01_LIST',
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
			},
			// data: [
				
			// 	{ PLANT_NAME: '싱가폴', CUSTOMER_NAME: '거래처1', ITEM_NAME: '대분류1', date: '202001', GUBUN_CODE: '01', value: 100 },
			// 	{ PLANT_NAME: '싱가폴', CUSTOMER_NAME: '거래처1', ITEM_NAME: '대분류1', date: '202001', GUBUN_CODE: '02', value: 1 },
			// 	{ PLANT_NAME: '싱가폴', CUSTOMER_NAME: '거래처1', ITEM_NAME: '대분류1', date: '202001', GUBUN_CODE: '03', value: 4 },
			// 	{ PLANT_NAME: '싱가폴', CUSTOMER_NAME: '거래처1', ITEM_NAME: '대분류1', date: '202001', GUBUN_CODE: '04', value: 5 },
			// 	{ PLANT_NAME: '싱가폴', CUSTOMER_NAME: '거래처1', ITEM_NAME: '대분류1', date: '202001', GUBUN_CODE: '05', value: 12 },
			// 	{ PLANT_NAME: '싱가폴', CUSTOMER_NAME: '거래처1', ITEM_NAME: '대분류2', date: '202001', GUBUN_CODE: '01', value: 100 },
			// 	{ PLANT_NAME: '싱가폴', CUSTOMER_NAME: '거래처1', ITEM_NAME: '대분류2', date: '202001', GUBUN_CODE: '02', value: 1 },
			// 	{ PLANT_NAME: '싱가폴', CUSTOMER_NAME: '거래처1', ITEM_NAME: '대분류2', date: '202001', GUBUN_CODE: '03', value: 4 },
			// 	{ PLANT_NAME: '싱가폴', CUSTOMER_NAME: '거래처1', ITEM_NAME: '대분류2', date: '202001', GUBUN_CODE: '04', value: 5 },
			// 	{ PLANT_NAME: '싱가폴', CUSTOMER_NAME: '거래처1', ITEM_NAME: '대분류2', date: '202001', GUBUN_CODE: '05', value: 12 },

			// 	{ PLANT_NAME: '싱가폴', CUSTOMER_NAME: '거래처2', ITEM_NAME: '대분류1', date: '202001', GUBUN_CODE: '01', value: 100 },
			// 	{ PLANT_NAME: '싱가폴', CUSTOMER_NAME: '거래처2', ITEM_NAME: '대분류1', date: '202001', GUBUN_CODE: '02', value: 3 },
			// 	{ PLANT_NAME: '싱가폴', CUSTOMER_NAME: '거래처2', ITEM_NAME: '대분류1', date: '202001', GUBUN_CODE: '03', value: 1 },
			// 	{ PLANT_NAME: '싱가폴', CUSTOMER_NAME: '거래처2', ITEM_NAME: '대분류1', date: '202001', GUBUN_CODE: '04', value: 8 },
			// 	{ PLANT_NAME: '싱가폴', CUSTOMER_NAME: '거래처2', ITEM_NAME: '대분류1', date: '202001', GUBUN_CODE: '05', value: 1 },

			// 	{ PLANT_NAME: '이천', CUSTOMER_NAME: '거래처1', ITEM_NAME: '대분류1', date: '202001', GUBUN_CODE: '01', value: 100 },
			// 	{ PLANT_NAME: '이천', CUSTOMER_NAME: '거래처1', ITEM_NAME: '대분류1', date: '202001', GUBUN_CODE: '02', value: 10 },
			// 	{ PLANT_NAME: '이천', CUSTOMER_NAME: '거래처1', ITEM_NAME: '대분류1', date: '202001', GUBUN_CODE: '03', value: 10 },
			// 	{ PLANT_NAME: '이천', CUSTOMER_NAME: '거래처1', ITEM_NAME: '대분류1', date: '202001', GUBUN_CODE: '04', value: 10 },
			// 	{ PLANT_NAME: '이천', CUSTOMER_NAME: '거래처1', ITEM_NAME: '대분류1', date: '202001', GUBUN_CODE: '05', value: 10 },

			// 	{ PLANT_NAME: '이천', CUSTOMER_NAME: '거래처2', ITEM_NAME: '대분류1', date: '202001', GUBUN_CODE: '01', value: 200 },
			// 	{ PLANT_NAME: '이천', CUSTOMER_NAME: '거래처2', ITEM_NAME: '대분류1', date: '202001', GUBUN_CODE: '02', value: 4 },
			// 	{ PLANT_NAME: '이천', CUSTOMER_NAME: '거래처2', ITEM_NAME: '대분류1', date: '202001', GUBUN_CODE: '03', value: 4 },
			// 	{ PLANT_NAME: '이천', CUSTOMER_NAME: '거래처2', ITEM_NAME: '대분류1', date: '202001', GUBUN_CODE: '04', value: 4 },
			// 	{ PLANT_NAME: '이천', CUSTOMER_NAME: '거래처2', ITEM_NAME: '대분류1', date: '202001', GUBUN_CODE: '05', value: 4 },

			// 	{ PLANT_NAME: '이천', CUSTOMER_NAME: '거래처3', ITEM_NAME: '대분류1', date: '202001', GUBUN_CODE: '01', value: 200 },
			// 	{ PLANT_NAME: '이천', CUSTOMER_NAME: '거래처3', ITEM_NAME: '대분류1', date: '202001', GUBUN_CODE: '02', value: 1 },
			// 	{ PLANT_NAME: '이천', CUSTOMER_NAME: '거래처3', ITEM_NAME: '대분류1', date: '202001', GUBUN_CODE: '03', value: 1 },
			// 	{ PLANT_NAME: '이천', CUSTOMER_NAME: '거래처3', ITEM_NAME: '대분류1', date: '202001', GUBUN_CODE: '04', value: 1 },
			// 	{ PLANT_NAME: '이천', CUSTOMER_NAME: '거래처3', ITEM_NAME: '대분류1', date: '202001', GUBUN_CODE: '05', value: 1 },

			// 	{ PLANT_NAME: '싱가폴', CUSTOMER_NAME: '거래처1', ITEM_NAME: '대분류1', date: '202002', GUBUN_CODE: '01', value: 100 },
			// 	{ PLANT_NAME: '싱가폴', CUSTOMER_NAME: '거래처1', ITEM_NAME: '대분류1', date: '202002', GUBUN_CODE: '02', value: 1 },
			// 	{ PLANT_NAME: '싱가폴', CUSTOMER_NAME: '거래처1', ITEM_NAME: '대분류1', date: '202002', GUBUN_CODE: '03', value: 4 },
			// 	{ PLANT_NAME: '싱가폴', CUSTOMER_NAME: '거래처1', ITEM_NAME: '대분류1', date: '202002', GUBUN_CODE: '04', value: 5 },
			// 	{ PLANT_NAME: '싱가폴', CUSTOMER_NAME: '거래처1', ITEM_NAME: '대분류1', date: '202002', GUBUN_CODE: '05', value: 12 },
			// 	{ PLANT_NAME: '싱가폴', CUSTOMER_NAME: '거래처1', ITEM_NAME: '대분류2', date: '202002', GUBUN_CODE: '01', value: 100 },
			// 	{ PLANT_NAME: '싱가폴', CUSTOMER_NAME: '거래처1', ITEM_NAME: '대분류2', date: '202002', GUBUN_CODE: '02', value: 1 },
			// 	{ PLANT_NAME: '싱가폴', CUSTOMER_NAME: '거래처1', ITEM_NAME: '대분류2', date: '202002', GUBUN_CODE: '03', value: 4 },
			// 	{ PLANT_NAME: '싱가폴', CUSTOMER_NAME: '거래처1', ITEM_NAME: '대분류2', date: '202002', GUBUN_CODE: '04', value: 5 },
			// 	{ PLANT_NAME: '싱가폴', CUSTOMER_NAME: '거래처1', ITEM_NAME: '대분류2', date: '202002', GUBUN_CODE: '05', value: 12 },

			// 	{ PLANT_NAME: '싱가폴', CUSTOMER_NAME: '거래처2', ITEM_NAME: '대분류1', date: '202002', GUBUN_CODE: '01', value: 100 },
			// 	{ PLANT_NAME: '싱가폴', CUSTOMER_NAME: '거래처2', ITEM_NAME: '대분류1', date: '202002', GUBUN_CODE: '02', value: 3 },
			// 	{ PLANT_NAME: '싱가폴', CUSTOMER_NAME: '거래처2', ITEM_NAME: '대분류1', date: '202002', GUBUN_CODE: '03', value: 1 },
			// 	{ PLANT_NAME: '싱가폴', CUSTOMER_NAME: '거래처2', ITEM_NAME: '대분류1', date: '202002', GUBUN_CODE: '04', value: 8 },
			// 	{ PLANT_NAME: '싱가폴', CUSTOMER_NAME: '거래처2', ITEM_NAME: '대분류1', date: '202002', GUBUN_CODE: '05', value: 1 },

			// 	{ PLANT_NAME: '이천', CUSTOMER_NAME: '거래처1', ITEM_NAME: '대분류1', date: '202002', GUBUN_CODE: '01', value: 100 },
			// 	{ PLANT_NAME: '이천', CUSTOMER_NAME: '거래처1', ITEM_NAME: '대분류1', date: '202002', GUBUN_CODE: '02', value: 10 },
			// 	{ PLANT_NAME: '이천', CUSTOMER_NAME: '거래처1', ITEM_NAME: '대분류1', date: '202002', GUBUN_CODE: '03', value: 10 },
			// 	{ PLANT_NAME: '이천', CUSTOMER_NAME: '거래처1', ITEM_NAME: '대분류1', date: '202002', GUBUN_CODE: '04', value: 10 },
			// 	{ PLANT_NAME: '이천', CUSTOMER_NAME: '거래처1', ITEM_NAME: '대분류1', date: '202002', GUBUN_CODE: '05', value: 10 },

			// 	{ PLANT_NAME: '이천', CUSTOMER_NAME: '거래처2', ITEM_NAME: '대분류1', date: '202002', GUBUN_CODE: '01', value: 200 },
			// 	{ PLANT_NAME: '이천', CUSTOMER_NAME: '거래처2', ITEM_NAME: '대분류1', date: '202002', GUBUN_CODE: '02', value: 4 },
			// 	{ PLANT_NAME: '이천', CUSTOMER_NAME: '거래처2', ITEM_NAME: '대분류1', date: '202002', GUBUN_CODE: '03', value: 4 },
			// 	{ PLANT_NAME: '이천', CUSTOMER_NAME: '거래처2', ITEM_NAME: '대분류1', date: '202002', GUBUN_CODE: '04', value: 4 },
			// 	{ PLANT_NAME: '이천', CUSTOMER_NAME: '거래처2', ITEM_NAME: '대분류1', date: '202002', GUBUN_CODE: '05', value: 4 },

			// 	{ PLANT_NAME: '이천', CUSTOMER_NAME: '거래처3', ITEM_NAME: '대분류1', date: '202002', GUBUN_CODE: '01', value: 200 },
			// 	{ PLANT_NAME: '이천', CUSTOMER_NAME: '거래처3', ITEM_NAME: '대분류1', date: '202002', GUBUN_CODE: '02', value: 1 },
			// 	{ PLANT_NAME: '이천', CUSTOMER_NAME: '거래처3', ITEM_NAME: '대분류1', date: '202002', GUBUN_CODE: '03', value: 1 },
			// 	{ PLANT_NAME: '이천', CUSTOMER_NAME: '거래처3', ITEM_NAME: '대분류1', date: '202002', GUBUN_CODE: '04', value: 1 },
			// 	{ PLANT_NAME: '이천', CUSTOMER_NAME: '거래처3', ITEM_NAME: '대분류1', date: '202002', GUBUN_CODE: '05', value: 1 },
			// ]
        },
        pivotStore_02: { 
			autoLoad: false,
			fields: [
				{ name: 'date', type: 'date', dateReadFormat: 'Ymd' },
				{ name: 'value', type: 'float' },
				{
					name: 'YEAR_MONTH',
					calculate: function (data) {
						return Ext.Date.format(data.date, "Y-m");
					}
				},
			],
			proxy: {
				type: 'ajax',
				url: Ext.manifest.api_url + '/com/QC/WQC500/jvWQC501_02_LIST',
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
			},
        }
    }
});