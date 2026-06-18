Ext.define('iPlusERP.store.QC.WQC330.WQC335_ST', {
	extend: 'Ext.app.ViewModel',
	alias: 'viewmodel.WQC335_ST',
	
	stores: {
		formStore: {
			fields: [
				{name: 'INCOM_FLAG', type: 'bool'},
				{name: 'ISSUE_QTY', type: 'float'},
				{name: 'TOT_QTY', type: 'float'},
				{name: 'NG_PER', type: 'float'},
				{name: 'REQ_TIME', type: 'date', dateReadFormat: 'Ymd', dateWriteFormat: 'Ymd'},
				{name: 'ACTION_RECEIVE_DATE', type: 'date', dateReadFormat: 'Ymd', dateWriteFormat: 'Ymd'},
				{name: 'ACTION_FINAL_DATE', type: 'date', dateReadFormat: 'Ymd', dateWriteFormat: 'Ymd'},
				{name: 'CLEAR_INPUT_DATE', type: 'date', dateReadFormat: 'Ymd', dateWriteFormat: 'Ymd'},
				{name: 'ACTION_CONFIRM_DATE', type: 'date', dateReadFormat: 'Ymd', dateWriteFormat: 'Ymd'},
				{name: 'OPTIME', type: 'date', dateReadFormat: 'YmdHi', dateWriteFormat: 'Ymd'},
				{name: 'OPTIME2', type: 'date', dateReadFormat: 'YmdHi', dateWriteFormat: 'Ymd'},
				{name: 'D3OPTIME', type: 'date', dateReadFormat: 'YmdHi', dateWriteFormat: 'Ymd'},
				{name: 'D3OPTIME2', type: 'date', dateReadFormat: 'YmdHi', dateWriteFormat: 'Ymd'},
				{name: 'ACTION_OPTIME', type: 'date', dateReadFormat: 'YmdHi', dateWriteFormat: 'Ymd'},
				{name: 'ACTION_OPTIME2', type: 'date', dateReadFormat: 'YmdHi', dateWriteFormat: 'Ymd'},
				{name: 'D8OPTIME', type: 'date', dateReadFormat: 'YmdHi', dateWriteFormat: 'Ymd'},
				{name: 'D8OPTIME2', type: 'date', dateReadFormat: 'YmdHi', dateWriteFormat: 'Ymd'}
			],
			autoLoad: false,
			proxy: {
				type: 'ajax',
				api: {
					read: Ext.manifest.api_url + '/com/QC/WQC330/jvWQC335_01_LIST',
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
		
		gridStore_Docu: { // 첨부파일 스토어
			autoLoad: false,
			fields: [
				{name: 'OPTIME', type: 'date', dateWriteFormat: 'Ymd', dateReadFormat: 'Ymd'},
			],
			proxy: {
				type: 'ajax',
				api: {
					create: Ext.manifest.api_url + '/com/QC/WQC330/jvWQC335_03_IUD',
					read: Ext.manifest.api_url + '/com/QC/WQC330/jvWQC335_03_LIST',
					update: Ext.manifest.api_url + '/com/QC/WQC330/jvWQC335_03_IUD',
					destroy: Ext.manifest.api_url + '/com/QC/WQC330/jvWQC335_03_IUD'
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
		gridStore_01: {
			fields: [
				{name: 'ACTION_DATE', type: 'date', dateWriteFormat: 'Ymd', dateReadFormat: 'Ymd'},
				{name: 'SEQ', type: 'number'}
			],
			autoLoad: false,
			proxy: {
				type: 'ajax',
				api: {
					create: Ext.manifest.api_url + '/com/QC/WQC330/jvWQC335_02_IUD',
					read: Ext.manifest.api_url + '/com/QC/WQC330/jvWQC335_02_LIST',
					update: Ext.manifest.api_url + '/com/QC/WQC330/jvWQC335_02_IUD',
					destroy: Ext.manifest.api_url + '/com/QC/WQC330/jvWQC335_02_IUD'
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
		
		gridStore_02: {
			fields: [
				{name: 'ACTION_DATE', type: 'date', dateWriteFormat: 'Ymd', dateReadFormat: 'Ymd'},
				{name: 'SEQ', type: 'number'}
			],
			autoLoad: false,
			proxy: {
				type: 'ajax',
				api: {
					create: Ext.manifest.api_url + '/com/QC/WQC330/jvWQC335_02_IUD',
					read: Ext.manifest.api_url + '/com/QC/WQC330/jvWQC335_02_LIST',
					update: Ext.manifest.api_url + '/com/QC/WQC330/jvWQC335_02_IUD',
					destroy: Ext.manifest.api_url + '/com/QC/WQC330/jvWQC335_02_IUD'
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
		
        
		cboStore_Plant: {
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
					encode: true,
					rootProperty: 'data'
				}
			}
		},
    }
});