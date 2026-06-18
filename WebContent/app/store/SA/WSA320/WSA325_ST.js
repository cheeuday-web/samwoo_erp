Ext.define('iPlusERP.store.SA.WSA320.WSA325_ST', {
	extend: 'Ext.app.ViewModel',
	alias: 'viewmodel.WSA325_ST',
	stores: {
		gridStore_SalesMan: {
			autoLoad: false,
			proxy: {
				type: 'ajax',
				api: {
					read: Ext.manifest.api_url + '/com/SA/WSA320/jvWSA325_01_LIST'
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
					exception: function (proxy, response, operation) {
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
		gridStore_Order: {
			fields: [
				{ name: 'M_ORDER_DATE', type: 'date', dateWriteFormat: 'Ymd', dateReadFormat: 'Ymd' },
				{ name: 'M_DELIVERY_DATE', type: 'date', dateWriteFormat: 'Ymd', dateReadFormat: 'Ymd' },
				{ name: 'DELIVERY_DATE', type: 'date', dateWriteFormat: 'Ymd', dateReadFormat: 'Ymd' },
				{ name: 'DELIVERY_DATE', type: 'date', dateWriteFormat: 'Ymd', dateReadFormat: 'Ymd' },
				{ name: 'OPTIME', type: 'date', dateReadFormat: 'YmdHi', dateWriteFormat: 'Ymd' },
				{ name: 'ORDER_UNIT_QTY', type: 'float' },
				{ name: 'BOXCAN_QTY', type: 'float' },
				{ name: 'PALLETE_QTY', type: 'float' },
				{ name: 'KG_QTY', type: 'float' },
				{ name: 'ORDER_UPRICE_QTY', type: 'float' },
				{ name: 'ORDER_PRICE', type: 'float' },
				{ name: 'ORDER_AMOUNT', type: 'float' },
				{ name: 'VAT_AMOUNT', type: 'float' },
				{ name: 'TOTAL_AMOUNT', type: 'float' },
				{ name: 'striSAVE_TIME_STOCK_QTYng', type: 'float' },
				{ name: 'SHIPPING_QTY', type: 'float' }
			],
			autoLoad: false,
			proxy: {
				type: 'ajax',
				api: {
					read: Ext.manifest.api_url + '/com/SA/WSA320/jvWSA325_02_LIST'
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
					exception: function (proxy, response, operation) {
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
			autoLoad: true,
			proxy: {
				type: 'ajax',
				url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
				extraParams: {
					CODE_ID1: '132'
				},
				reader: {
					type: 'json',
					rootProperty: 'data'
				}
			}
		},
		cboStoreOrderGbn: {
			autoLoad: true,
			proxy: {
				type: 'ajax',
				url: Ext.manifest.api_url + '/com/SA/WSA300/jvWSA312_01_COMBO_LIST',
				reader: {
					type: 'json',
					rootProperty: 'data'
				}
			}
		},
	}
});