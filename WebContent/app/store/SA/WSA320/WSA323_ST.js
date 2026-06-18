/***************************************************************************
 * 프로그램명 : 영업관리>매출관리>월/분기별 수주 집계
 * 파  일  명 : WSA323_ST.js
 * 작  성  자 : 손다연
 * 작  성  일 : 2019.04.30
 * 수정이력 
 *    1. 2019.04.30
 *       - 수정자   : 손다연
 *       - 수정내역 : 
 * 설      명 : 월/분기별 수주 집계 화면 store
 ***************************************************************************/
Ext.define('iPlusERP.store.SA.WSA320.WSA323_ST', {
	extend: 'Ext.app.ViewModel',
	alias: 'viewmodel.WSA323_ST',
	
	stores: {
		gridStore_01: {
			fields: [
				{name: 'TOTAL_QTY', type: 'float',
					convert: function (value) {
						return (value > 0) ? parseFloat(value) : null;
					}
				},
				{name: 'TOTAL_AMT', type: 'float',
					convert: function (value) {
						return (value > 0) ? parseFloat(value) : null;
					}
				},
				{name: 'Q1_QTY', type: 'float',
					convert: function (value) {
						return (value > 0) ? parseFloat(value) : null;
					}
				},
					{name: 'Q1_AMT', type: 'float',
					convert: function (value) {
						return (value > 0) ? parseFloat(value) : null;
					}
				},
					{name: 'Q2_QTY', type: 'float',
					convert: function (value) {
						return (value > 0) ? parseFloat(value) : null;
					}
				},
					{name: 'Q2_AMT', type: 'float',
					convert: function (value) {
						return (value > 0) ? parseFloat(value) : null;
					}
				},
					{name: 'Q3_QTY', type: 'float',
					convert: function (value) {
						return (value > 0) ? parseFloat(value) : null;
					}
				},
					{name: 'Q3_AMT', type: 'float',
					convert: function (value) {
						return (value > 0) ? parseFloat(value) : null;
					}
				},
					{name: 'Q4_QTY', type: 'float',
					convert: function (value) {
						return (value > 0) ? parseFloat(value) : null;
					}
				},
					{name: 'Q4_AMT', type: 'float',
					convert: function (value) {
						return (value > 0) ? parseFloat(value) : null;
					}
				},
					{name: 'MONTH1_QTY', type: 'float',
					convert: function (value) {
						return (value > 0) ? parseFloat(value) : null;
					}
				},
					{name: 'MONTH1_AMT', type: 'float',
					convert: function (value) {
						return (value > 0) ? parseFloat(value) : null;
					}
				},
					{name: 'MONTH2_QTY', type: 'float',
					convert: function (value) {
						return (value > 0) ? parseFloat(value) : null;
					}
				},
					{name: 'MONTH2_AMT', type: 'float',
					convert: function (value) {
						return (value > 0) ? parseFloat(value) : null;
					}
				},
					{name: 'MONTH3_QTY', type: 'float',
					convert: function (value) {
						return (value > 0) ? parseFloat(value) : null;
					}
				},
					{name: 'MONTH3_AMT', type: 'float',
					convert: function (value) {
						return (value > 0) ? parseFloat(value) : null;
					}
				},
					{name: 'MONTH4_QTY', type: 'float',
					convert: function (value) {
						return (value > 0) ? parseFloat(value) : null;
					}
				},
					{name: 'MONTH4_AMT', type: 'float',
					convert: function (value) {
						return (value > 0) ? parseFloat(value) : null;
					}
				},
					{name: 'MONTH5_QTY', type: 'float',
					convert: function (value) {
						return (value > 0) ? parseFloat(value) : null;
					}
				},
					{name: 'MONTH5_AMT', type: 'float',
					convert: function (value) {
						return (value > 0) ? parseFloat(value) : null;
					}
				},
					{name: 'MONTH6_QTY', type: 'float',
					convert: function (value) {
						return (value > 0) ? parseFloat(value) : null;
					}
				},
					{name: 'MONTH6_AMT', type: 'float',
					convert: function (value) {
						return (value > 0) ? parseFloat(value) : null;
					}
				},
					{name: 'MONTH7_QTY', type: 'float',
					convert: function (value) {
						return (value > 0) ? parseFloat(value) : null;
					}
				},
					{name: 'MONTH7_AMT', type: 'float',
					convert: function (value) {
						return (value > 0) ? parseFloat(value) : null;
					}
				},
					{name: 'MONTH8_QTY', type: 'float',
					convert: function (value) {
						return (value > 0) ? parseFloat(value) : null;
					}
				},
					{name: 'MONTH8_AMT', type: 'float',
					convert: function (value) {
						return (value > 0) ? parseFloat(value) : null;
					}
				},
					{name: 'MONTH9_QTY', type: 'float',
					convert: function (value) {
						return (value > 0) ? parseFloat(value) : null;
					}
				},
					{name: 'MONTH9_AMT', type: 'float',
					convert: function (value) {
						return (value > 0) ? parseFloat(value) : null;
					}
				},
					{name: 'MONTH10_QTY', type: 'float',
					convert: function (value) {
						return (value > 0) ? parseFloat(value) : null;
					}
				},
					{name: 'MONTH10_AMT', type: 'float',
					convert: function (value) {
						return (value > 0) ? parseFloat(value) : null;
					}
				},
					{name: 'MONTH11_QTY', type: 'float',
					convert: function (value) {
						return (value > 0) ? parseFloat(value) : null;
					}
				},
					{name: 'MONTH11_AMT', type: 'float',
					convert: function (value) {
						return (value > 0) ? parseFloat(value) : null;
					}
				},
					{name: 'MONTH12_QTY', type: 'float',
					convert: function (value) {
						return (value > 0) ? parseFloat(value) : null;
					}
				},
					{name: 'MONTH12_AMT', type: 'float',
					convert: function (value) {
						return (value > 0) ? parseFloat(value) : null;
					}
				}
			],
			autoLoad: false,
			proxy: {
				type: 'ajax',
				api: {
					read: Ext.manifest.api_url + '/com/SA/WSA320/jvWSA323_01_LIST'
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
			fields: [
				{name: 'TOTAL_QTY', type: 'float',
					convert: function (value) {
						return (value > 0) ? parseFloat(value) : null;
					}
				},
				{name: 'TOTAL_AMT', type: 'float',
					convert: function (value) {
						return (value > 0) ? parseFloat(value) : null;
					}
				},
				{name: 'Q1_QTY', type: 'float',
					convert: function (value) {
						return (value > 0) ? parseFloat(value) : null;
					}
				},
					{name: 'Q1_AMT', type: 'float',
					convert: function (value) {
						return (value > 0) ? parseFloat(value) : null;
					}
				},
					{name: 'Q2_QTY', type: 'float',
					convert: function (value) {
						return (value > 0) ? parseFloat(value) : null;
					}
				},
					{name: 'Q2_AMT', type: 'float',
					convert: function (value) {
						return (value > 0) ? parseFloat(value) : null;
					}
				},
					{name: 'Q3_QTY', type: 'float',
					convert: function (value) {
						return (value > 0) ? parseFloat(value) : null;
					}
				},
					{name: 'Q3_AMT', type: 'float',
					convert: function (value) {
						return (value > 0) ? parseFloat(value) : null;
					}
				},
					{name: 'Q4_QTY', type: 'float',
					convert: function (value) {
						return (value > 0) ? parseFloat(value) : null;
					}
				},
					{name: 'Q4_AMT', type: 'float',
					convert: function (value) {
						return (value > 0) ? parseFloat(value) : null;
					}
				},
					{name: 'MONTH1_QTY', type: 'float',
					convert: function (value) {
						return (value > 0) ? parseFloat(value) : null;
					}
				},
					{name: 'MONTH1_AMT', type: 'float',
					convert: function (value) {
						return (value > 0) ? parseFloat(value) : null;
					}
				},
					{name: 'MONTH2_QTY', type: 'float',
					convert: function (value) {
						return (value > 0) ? parseFloat(value) : null;
					}
				},
					{name: 'MONTH2_AMT', type: 'float',
					convert: function (value) {
						return (value > 0) ? parseFloat(value) : null;
					}
				},
					{name: 'MONTH3_QTY', type: 'float',
					convert: function (value) {
						return (value > 0) ? parseFloat(value) : null;
					}
				},
					{name: 'MONTH3_AMT', type: 'float',
					convert: function (value) {
						return (value > 0) ? parseFloat(value) : null;
					}
				},
					{name: 'MONTH4_QTY', type: 'float',
					convert: function (value) {
						return (value > 0) ? parseFloat(value) : null;
					}
				},
					{name: 'MONTH4_AMT', type: 'float',
					convert: function (value) {
						return (value > 0) ? parseFloat(value) : null;
					}
				},
					{name: 'MONTH5_QTY', type: 'float',
					convert: function (value) {
						return (value > 0) ? parseFloat(value) : null;
					}
				},
					{name: 'MONTH5_AMT', type: 'float',
					convert: function (value) {
						return (value > 0) ? parseFloat(value) : null;
					}
				},
					{name: 'MONTH6_QTY', type: 'float',
					convert: function (value) {
						return (value > 0) ? parseFloat(value) : null;
					}
				},
					{name: 'MONTH6_AMT', type: 'float',
					convert: function (value) {
						return (value > 0) ? parseFloat(value) : null;
					}
				},
					{name: 'MONTH7_QTY', type: 'float',
					convert: function (value) {
						return (value > 0) ? parseFloat(value) : null;
					}
				},
					{name: 'MONTH7_AMT', type: 'float',
					convert: function (value) {
						return (value > 0) ? parseFloat(value) : null;
					}
				},
					{name: 'MONTH8_QTY', type: 'float',
					convert: function (value) {
						return (value > 0) ? parseFloat(value) : null;
					}
				},
					{name: 'MONTH8_AMT', type: 'float',
					convert: function (value) {
						return (value > 0) ? parseFloat(value) : null;
					}
				},
					{name: 'MONTH9_QTY', type: 'float',
					convert: function (value) {
						return (value > 0) ? parseFloat(value) : null;
					}
				},
					{name: 'MONTH9_AMT', type: 'float',
					convert: function (value) {
						return (value > 0) ? parseFloat(value) : null;
					}
				},
					{name: 'MONTH10_QTY', type: 'float',
					convert: function (value) {
						return (value > 0) ? parseFloat(value) : null;
					}
				},
					{name: 'MONTH10_AMT', type: 'float',
					convert: function (value) {
						return (value > 0) ? parseFloat(value) : null;
					}
				},
					{name: 'MONTH11_QTY', type: 'float',
					convert: function (value) {
						return (value > 0) ? parseFloat(value) : null;
					}
				},
					{name: 'MONTH11_AMT', type: 'float',
					convert: function (value) {
						return (value > 0) ? parseFloat(value) : null;
					}
				},
					{name: 'MONTH12_QTY', type: 'float',
					convert: function (value) {
						return (value > 0) ? parseFloat(value) : null;
					}
				},
					{name: 'MONTH12_AMT', type: 'float',
					convert: function (value) {
						return (value > 0) ? parseFloat(value) : null;
					}
				}
			],
			autoLoad: false,
			proxy: {
				type: 'ajax',
				api: {
					read: Ext.manifest.api_url + '/com/SA/WSA320/jvWSA323_02_LIST'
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
		gridStore_03: {
			fields: [
				{name: 'TOTAL_QTY', type: 'float',
					convert: function (value) {
						return (value > 0) ? parseFloat(value) : null;
					}
				},
				{name: 'TOTAL_AMT', type: 'float',
					convert: function (value) {
						return (value > 0) ? parseFloat(value) : null;
					}
				},
				{name: 'Q1_QTY', type: 'float',
					convert: function (value) {
						return (value > 0) ? parseFloat(value) : null;
					}
				},
					{name: 'Q1_AMT', type: 'float',
					convert: function (value) {
						return (value > 0) ? parseFloat(value) : null;
					}
				},
					{name: 'Q2_QTY', type: 'float',
					convert: function (value) {
						return (value > 0) ? parseFloat(value) : null;
					}
				},
					{name: 'Q2_AMT', type: 'float',
					convert: function (value) {
						return (value > 0) ? parseFloat(value) : null;
					}
				},
					{name: 'Q3_QTY', type: 'float',
					convert: function (value) {
						return (value > 0) ? parseFloat(value) : null;
					}
				},
					{name: 'Q3_AMT', type: 'float',
					convert: function (value) {
						return (value > 0) ? parseFloat(value) : null;
					}
				},
					{name: 'Q4_QTY', type: 'float',
					convert: function (value) {
						return (value > 0) ? parseFloat(value) : null;
					}
				},
					{name: 'Q4_AMT', type: 'float',
					convert: function (value) {
						return (value > 0) ? parseFloat(value) : null;
					}
				},
					{name: 'MONTH1_QTY', type: 'float',
					convert: function (value) {
						return (value > 0) ? parseFloat(value) : null;
					}
				},
					{name: 'MONTH1_AMT', type: 'float',
					convert: function (value) {
						return (value > 0) ? parseFloat(value) : null;
					}
				},
					{name: 'MONTH2_QTY', type: 'float',
					convert: function (value) {
						return (value > 0) ? parseFloat(value) : null;
					}
				},
					{name: 'MONTH2_AMT', type: 'float',
					convert: function (value) {
						return (value > 0) ? parseFloat(value) : null;
					}
				},
					{name: 'MONTH3_QTY', type: 'float',
					convert: function (value) {
						return (value > 0) ? parseFloat(value) : null;
					}
				},
					{name: 'MONTH3_AMT', type: 'float',
					convert: function (value) {
						return (value > 0) ? parseFloat(value) : null;
					}
				},
					{name: 'MONTH4_QTY', type: 'float',
					convert: function (value) {
						return (value > 0) ? parseFloat(value) : null;
					}
				},
					{name: 'MONTH4_AMT', type: 'float',
					convert: function (value) {
						return (value > 0) ? parseFloat(value) : null;
					}
				},
					{name: 'MONTH5_QTY', type: 'float',
					convert: function (value) {
						return (value > 0) ? parseFloat(value) : null;
					}
				},
					{name: 'MONTH5_AMT', type: 'float',
					convert: function (value) {
						return (value > 0) ? parseFloat(value) : null;
					}
				},
					{name: 'MONTH6_QTY', type: 'float',
					convert: function (value) {
						return (value > 0) ? parseFloat(value) : null;
					}
				},
					{name: 'MONTH6_AMT', type: 'float',
					convert: function (value) {
						return (value > 0) ? parseFloat(value) : null;
					}
				},
					{name: 'MONTH7_QTY', type: 'float',
					convert: function (value) {
						return (value > 0) ? parseFloat(value) : null;
					}
				},
					{name: 'MONTH7_AMT', type: 'float',
					convert: function (value) {
						return (value > 0) ? parseFloat(value) : null;
					}
				},
					{name: 'MONTH8_QTY', type: 'float',
					convert: function (value) {
						return (value > 0) ? parseFloat(value) : null;
					}
				},
					{name: 'MONTH8_AMT', type: 'float',
					convert: function (value) {
						return (value > 0) ? parseFloat(value) : null;
					}
				},
					{name: 'MONTH9_QTY', type: 'float',
					convert: function (value) {
						return (value > 0) ? parseFloat(value) : null;
					}
				},
					{name: 'MONTH9_AMT', type: 'float',
					convert: function (value) {
						return (value > 0) ? parseFloat(value) : null;
					}
				},
					{name: 'MONTH10_QTY', type: 'float',
					convert: function (value) {
						return (value > 0) ? parseFloat(value) : null;
					}
				},
					{name: 'MONTH10_AMT', type: 'float',
					convert: function (value) {
						return (value > 0) ? parseFloat(value) : null;
					}
				},
					{name: 'MONTH11_QTY', type: 'float',
					convert: function (value) {
						return (value > 0) ? parseFloat(value) : null;
					}
				},
					{name: 'MONTH11_AMT', type: 'float',
					convert: function (value) {
						return (value > 0) ? parseFloat(value) : null;
					}
				},
					{name: 'MONTH12_QTY', type: 'float',
					convert: function (value) {
						return (value > 0) ? parseFloat(value) : null;
					}
				},
					{name: 'MONTH12_AMT', type: 'float',
					convert: function (value) {
						return (value > 0) ? parseFloat(value) : null;
					}
				}
			],
			autoLoad: false,
			proxy: {
				type: 'ajax',
				api: {
					read: Ext.manifest.api_url + '/com/SA/WSA320/jvWSA323_03_LIST'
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
		  // form => 수주구분 (cbo)
		  cboStoreOrderGbn: {
            autoLoad: true,
            proxy: {
                type: 'ajax',
                url: Ext.manifest.api_url + '/com/SA/WSA300/jvWSA312_01_COMBO_LIST',
                reader: {
                    type: 'json',
                    rootProperty: 'data',
                },
            },
        },
		   //수주구분
			cboStore_GBN6: {
				autoLoad: true,
				proxy: {
					type: 'ajax',
					url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
					extraParams: {
						CODE_ID1: '522',
					},
					reader: {
						type: 'json',
						rootProperty: 'data',
					},
				},
			},
		gridStore_04: {
			fields: [
				{name: 'TOTAL_QTY', type: 'float',
					convert: function (value) {
						return (value > 0) ? parseFloat(value) : null;
					}
				},
				{name: 'TOTAL_AMT', type: 'float',
					convert: function (value) {
						return (value > 0) ? parseFloat(value) : null;
					}
				},
				{name: 'Q1_QTY', type: 'float',
					convert: function (value) {
						return (value > 0) ? parseFloat(value) : null;
					}
				},
					{name: 'Q1_AMT', type: 'float',
					convert: function (value) {
						return (value > 0) ? parseFloat(value) : null;
					}
				},
					{name: 'Q2_QTY', type: 'float',
					convert: function (value) {
						return (value > 0) ? parseFloat(value) : null;
					}
				},
					{name: 'Q2_AMT', type: 'float',
					convert: function (value) {
						return (value > 0) ? parseFloat(value) : null;
					}
				},
					{name: 'Q3_QTY', type: 'float',
					convert: function (value) {
						return (value > 0) ? parseFloat(value) : null;
					}
				},
					{name: 'Q3_AMT', type: 'float',
					convert: function (value) {
						return (value > 0) ? parseFloat(value) : null;
					}
				},
					{name: 'Q4_QTY', type: 'float',
					convert: function (value) {
						return (value > 0) ? parseFloat(value) : null;
					}
				},
					{name: 'Q4_AMT', type: 'float',
					convert: function (value) {
						return (value > 0) ? parseFloat(value) : null;
					}
				},
					{name: 'MONTH1_QTY', type: 'float',
					convert: function (value) {
						return (value > 0) ? parseFloat(value) : null;
					}
				},
					{name: 'MONTH1_AMT', type: 'float',
					convert: function (value) {
						return (value > 0) ? parseFloat(value) : null;
					}
				},
					{name: 'MONTH2_QTY', type: 'float',
					convert: function (value) {
						return (value > 0) ? parseFloat(value) : null;
					}
				},
					{name: 'MONTH2_AMT', type: 'float',
					convert: function (value) {
						return (value > 0) ? parseFloat(value) : null;
					}
				},
					{name: 'MONTH3_QTY', type: 'float',
					convert: function (value) {
						return (value > 0) ? parseFloat(value) : null;
					}
				},
					{name: 'MONTH3_AMT', type: 'float',
					convert: function (value) {
						return (value > 0) ? parseFloat(value) : null;
					}
				},
					{name: 'MONTH4_QTY', type: 'float',
					convert: function (value) {
						return (value > 0) ? parseFloat(value) : null;
					}
				},
					{name: 'MONTH4_AMT', type: 'float',
					convert: function (value) {
						return (value > 0) ? parseFloat(value) : null;
					}
				},
					{name: 'MONTH5_QTY', type: 'float',
					convert: function (value) {
						return (value > 0) ? parseFloat(value) : null;
					}
				},
					{name: 'MONTH5_AMT', type: 'float',
					convert: function (value) {
						return (value > 0) ? parseFloat(value) : null;
					}
				},
					{name: 'MONTH6_QTY', type: 'float',
					convert: function (value) {
						return (value > 0) ? parseFloat(value) : null;
					}
				},
					{name: 'MONTH6_AMT', type: 'float',
					convert: function (value) {
						return (value > 0) ? parseFloat(value) : null;
					}
				},
					{name: 'MONTH7_QTY', type: 'float',
					convert: function (value) {
						return (value > 0) ? parseFloat(value) : null;
					}
				},
					{name: 'MONTH7_AMT', type: 'float',
					convert: function (value) {
						return (value > 0) ? parseFloat(value) : null;
					}
				},
					{name: 'MONTH8_QTY', type: 'float',
					convert: function (value) {
						return (value > 0) ? parseFloat(value) : null;
					}
				},
					{name: 'MONTH8_AMT', type: 'float',
					convert: function (value) {
						return (value > 0) ? parseFloat(value) : null;
					}
				},
					{name: 'MONTH9_QTY', type: 'float',
					convert: function (value) {
						return (value > 0) ? parseFloat(value) : null;
					}
				},
					{name: 'MONTH9_AMT', type: 'float',
					convert: function (value) {
						return (value > 0) ? parseFloat(value) : null;
					}
				},
					{name: 'MONTH10_QTY', type: 'float',
					convert: function (value) {
						return (value > 0) ? parseFloat(value) : null;
					}
				},
					{name: 'MONTH10_AMT', type: 'float',
					convert: function (value) {
						return (value > 0) ? parseFloat(value) : null;
					}
				},
					{name: 'MONTH11_QTY', type: 'float',
					convert: function (value) {
						return (value > 0) ? parseFloat(value) : null;
					}
				},
					{name: 'MONTH11_AMT', type: 'float',
					convert: function (value) {
						return (value > 0) ? parseFloat(value) : null;
					}
				},
					{name: 'MONTH12_QTY', type: 'float',
					convert: function (value) {
						return (value > 0) ? parseFloat(value) : null;
					}
				},
					{name: 'MONTH12_AMT', type: 'float',
					convert: function (value) {
						return (value > 0) ? parseFloat(value) : null;
					}
				}
			],
			autoLoad: false,
			proxy: {
				type: 'ajax',
				api: {
					read: Ext.manifest.api_url + '/com/SA/WSA320/jvWSA323_04_LIST'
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
	   // 선택사항 => 사업장 cbo
	   cboStorePlantCode: {
		autoLoad: true,
		proxy: {
			type: 'ajax',
			url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
			extraParams: {
				CODE_ID1: '132', //301
			},
			reader: {
				type: 'json',
				rootProperty: 'data',
			},
		},
	},

       storeCombo_Unit: {
			autoLoad: true,
			proxy: {
				type: 'ajax',
				url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
				extraParams: {
					CODE_ID1: '518'
				},
				reader: {
					type: 'json',
					rootProperty: 'data'
				}
			}
        },
    }
});