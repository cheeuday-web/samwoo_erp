Ext.define('iPlusERP.store.QC.WQC330.WQC336_ST', {
	extend: 'Ext.app.ViewModel',
	alias: 'viewmodel.WQC336_ST',

	stores: {
		store_01: {
			autoLoad: false,
			fields: [
				{ name: 'INCOM_FLAG', type: 'bool' },
				{ name: 'ISSUE_QTY', type: 'float' },
				{ name: 'TOT_QTY', type: 'float' },
				{ name: 'NG_PER', type: 'float' },
				{ name: 'REQ_TIME', type: 'date', dateReadFormat: 'Ymd', dateWriteFormat: 'Ymd' },
				{ name: 'ACTION_RECEIVE_DATE', type: 'date', dateReadFormat: 'Ymd', dateWriteFormat: 'Ymd' },
				{ name: 'ACTION_FINAL_DATE', type: 'date', dateReadFormat: 'Ymd', dateWriteFormat: 'Ymd' },
				{ name: 'CLEAR_INPUT_DATE', type: 'date', dateReadFormat: 'Ymd', dateWriteFormat: 'Ymd' },
				{ name: 'ACTION_CONFIRM_DATE', type: 'date', dateReadFormat: 'Ymd', dateWriteFormat: 'Ymd' },
				{ name: 'OPTIME', type: 'date', dateReadFormat: 'YmdHi', dateWriteFormat: 'Ymd' },
				{ name: 'OPTIME2', type: 'date', dateReadFormat: 'YmdHi', dateWriteFormat: 'Ymd' },
				{ name: 'D3OPTIME', type: 'date', dateReadFormat: 'YmdHi', dateWriteFormat: 'Ymd' },
				{ name: 'D3OPTIME2', type: 'date', dateReadFormat: 'YmdHi', dateWriteFormat: 'Ymd' },
				{ name: 'ACTION_OPTIME', type: 'date', dateReadFormat: 'YmdHi', dateWriteFormat: 'Ymd' },
				{ name: 'ACTION_OPTIME2', type: 'date', dateReadFormat: 'YmdHi', dateWriteFormat: 'Ymd' },
				{ name: 'D8OPTIME', type: 'date', dateReadFormat: 'YmdHi', dateWriteFormat: 'Ymd' },
				{ name: 'D8OPTIME2', type: 'date', dateReadFormat: 'YmdHi', dateWriteFormat: 'Ymd' }
			],
			proxy: {
				type: 'ajax',
				api: {
					read: Ext.manifest.api_url + '/com/QC/WQC330/jvWQC336_01_LIST'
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
		cbostore_VatFlag: {//부가세포함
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
		cbostore_VatGbn: { //부가세구분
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