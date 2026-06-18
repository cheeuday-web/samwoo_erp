Ext.define('iPlusERP.store.MA.WMA360.WMA361_ST', {
	extend: 'Ext.app.ViewModel',
	alias: 'viewmodel.WMA361_ST',

	stores: {
		store_01: {

			autoLoad: false,
			fields: [
				{ name: 'INPUT_VC_FLAG', type: 'bool' },
				{ name: 'SETTLE_AMOUNT', type: 'number' },
				{ name: 'INPUT_AMOUNT', type: 'number' },

			],
			proxy: {
				type: 'ajax',
				api: {
					read: Ext.manifest.api_url + '/com/MA/WMA360/jvWMA361_01_LIST'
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
					encode: true,
					//server (request param id)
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
		store_02: {

			autoLoad: false,
			fields: [
				{ name: 'CHECK_FLAG', type: 'bool' },
				{ name: 'INPUT_VC_FLAG', type: 'bool' },
				{ name: 'INPUT_CLOSING_FLAG', type: 'bool' },
				{ name: 'INPUT_DATE', type: 'date', dateWriteFormat: 'Ymd', dateReadFormat: 'Ymd' },
				{ name: 'EXPIRE_DATE', type: 'date', dateWriteFormat: 'Ymd', dateReadFormat: 'Ymd' },
				{ name: 'MANUFACTURE_DATE', type: 'date', dateWriteFormat: 'Ymd', dateReadFormat: 'Ymd' },
				{ name: 'VC_REQ_MONTH', type: 'date', dateWriteFormat: 'Ym', dateReadFormat: 'Ym' },
				{ name: 'INPUT_QTY', type: 'number' },
				{ name: 'OLD_INPUT_QTY', type: 'number' },
				{ name: 'INPUT_UPRICE', type: 'number' },
				{ name: 'INPUT_AMOUNT', type: 'number' },
				{ name: 'INPUT_VAT_AMT', type: 'number' },
				{ name: 'INSPECT_QTY', type: 'number' },
				{ name: 'SETTLE_UNIT_QTY', type: 'number' },
				{ name: 'SUM_QTY', type: 'number' }
			],
			proxy: {
				type: 'ajax',
				api: {

					read: Ext.manifest.api_url + '/com/MA/WMA360/jvWMA361_02_LIST'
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
					encode: true,
					//server (request param id)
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
		store_03: {

			autoLoad: false,
			fields: [

				{ name: 'VC_REQ_MONTH', type: 'date', dateWriteFormat: 'Ym', dateReadFormat: 'Ym' },
				{ name: 'INPUT_DATE', type: 'date', dateWriteFormat: 'Ymd', dateReadFormat: 'Ymd' },
				{ name: 'ACC_DATE', type: 'date', dateWriteFormat: 'Ymd', dateReadFormat: 'Ymd' },
				{ name: 'JIC_DATE', type: 'date', dateWriteFormat: 'Ymd', dateReadFormat: 'Ymd' },
				{ name: 'INPUT_AMOUNT', type: 'number' },

				{ name: 'SETTLE_PRICE', type: 'number' },
				{ name: 'VAT_PRICE', type: 'number' },
				{ name: 'TOT_PRICE', type: 'number' },
				{ name: 'SETTLE_TOTAL_AMT', type: 'number' },


			],
			proxy: {
				type: 'ajax',
				api: {
					create: Ext.manifest.api_url + '/com/MA/WMA360/jvWMA361_02_IUD',
					update: Ext.manifest.api_url + '/com/MA/WMA360/jvWMA361_02_IUD',
					destroy: Ext.manifest.api_url + '/com/MA/WMA360/jvWMA361_02_IUD',
					read: Ext.manifest.api_url + '/com/MA/WMA360/jvWMA361_03_LIST'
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
					encode: true,
					//server (request param id)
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
		store_04: {

			autoLoad: false,
			fields: [

				{ name: 'VC_REQ_MONTH', type: 'date', dateWriteFormat: 'Ym', dateReadFormat: 'Ym' },
				{ name: 'INPUT_DATE', type: 'date', dateWriteFormat: 'Ymd', dateReadFormat: 'Ymd' },
				{ name: 'ACC_DATE', type: 'date', dateWriteFormat: 'Ymd', dateReadFormat: 'Ymd' },
				{ name: 'JIC_DATE', type: 'date', dateWriteFormat: 'Ymd', dateReadFormat: 'Ymd' },
				{ name: 'INPUT_AMOUNT', type: 'number' },
				{ name: 'SETTLE_AMOUNT', type: 'number' },



			],
			proxy: {
				type: 'ajax',
				api: {
					read: Ext.manifest.api_url + '/com/MA/WMA360/jvWMA361_04_LIST'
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
					encode: true,
					//server (request param id)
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
		cboStore_Factory: {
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
					encode: true,
					rootProperty: 'data'
				}
			}
		},
		cboStore_InputRegType: {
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
					encode: true,
					rootProperty: 'data'
				}
			}
		},
	}
});