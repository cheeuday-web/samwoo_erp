Ext.define('iPlusERP.store.MA.WMA500.WMA528_REMAKE_ST', {
	extend: 'Ext.app.ViewModel',
	alias: 'viewmodel.WMA528_REMAKE_ST',	
	stores: {		
        gridStore_OutExe1: {
			autoLoad: false,
			remoteSort: false,
			grouper: {
				groupFn: function(item) {
					return Ext.util.Format.date(item.get('M_ORDER_DATE'), 'Y-m-d') + ' ' + item.get('M_CUSTOMER_NAME')
				}
			},
			fields:[
				{name : 'ORDER_QTY', type : 'float' },
				{name : 'OUTPUT_QTY', type : 'float' },
				{name : 'SAVE_TIME_STOCK_QTY', type : 'float' },
				{name : 'OUTPUT_DATE', type: 'date', dateReadFormat: 'Ymd', dateWriteFormat: 'Ymd'},
				{name : 'OUT_DATE', type: 'date', dateReadFormat: 'Ymd', dateWriteFormat: 'Ymd'},
				
			],
			proxy: {
				type: 'ajax',
				api: {
					read: Ext.manifest.api_url + '/com/MA/WMA500/jvWMA528_03_LIST'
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
		gridStore_OutExe1_Lot: { // LOT 조회
        	fields: [
				{name: 'SELECT', type: 'bool'},
				{name: 'STOCK_QTY', type: 'number'},
				{name: 'SELECT_QTY', type: 'number'}
			],
			autoLoad: false,
			proxy: {
				type: 'ajax',
				url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GET_LOT_LIST',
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
		gridStore_OutExe2: {
			autoLoad: false,
			fields: [
				
				{name : 'OUTPUT_DATE', type: 'date', dateReadFormat: 'Ymd', dateWriteFormat: 'Ymd'},
				{name : 'OUT_DATE', type: 'date', dateReadFormat: 'Ymd', dateWriteFormat: 'Ymd'},
				{name : 'DELETE_FLAG', type : 'bool' }
			],
			proxy: {
				type: 'ajax',
				api: {
					create: Ext.manifest.api_url + '/com/MA/WMA500/jvWMA528_05_IUD',
					read: Ext.manifest.api_url + '/com/MA/WMA500/jvWMA528_05_LIST',
					update: Ext.manifest.api_url + '/com/MA/WMA500/jvWMA528_05_IUD',
					destroy: Ext.manifest.api_url + '/com/MA/WMA500/jvWMA528_05_IUD'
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
		formStore_OutExe: {
			autoLoad: false,
			fields: [

			],
			proxy: {
				type: 'ajax',
				api: {
					create: Ext.manifest.api_url + '/com/MA/WMA500/jvWMA528_04_IUD',
					read: Ext.manifest.api_url + '/com/MA/WMA500/jvWMA528_04_LIST',
					update: Ext.manifest.api_url + '/com/MA/WMA500/jvWMA528_04_IUD',
					destroy: Ext.manifest.api_url + '/com/MA/WMA500/jvWMA528_04_IUD'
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
		storeCombo_02: {	// 배송방법 콤보
			autoLoad: true,
			proxy: {
				type: 'ajax',
				api: {
					read: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101'
				},
				extraParams: {
					SYS_ID: window.localStorage.getItem('sysId'),
					LANG_CD: window.localStorage.getItem('lang'),
					CODE_ID1: '509'
				},
				reader: {
					type: 'json',
					rootProperty: 'data',
					totalProperty: 'totalCount',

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
        storeCombo_03: { // 생산팀
        	autoLoad: false,
			proxy: {
				type: 'ajax',
				api: {
					read: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101'
				},
				extraParams: {
					SYS_ID: window.localStorage.getItem('sysId'),
					LANG_CD: window.localStorage.getItem('lang'),
					CODE_ID1: '134'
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
		storeCombo_OrderGbn: {
			autoLoad: true,
			proxy: {
				type: 'ajax',
				api: {
					read: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101'
				},
				extraParams: {
					SYS_ID: window.localStorage.getItem('sysId'),
					LANG_CD: window.localStorage.getItem('lang'),
					CODE_ID1: '504'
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
		storeCombo_OrderGbn2: {
			autoLoad: true,
			proxy: {
				type: 'ajax',
				api: {
					read: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101'
				},
				extraParams: {
					SYS_ID: window.localStorage.getItem('sysId'),
					LANG_CD: window.localStorage.getItem('lang'),
					CODE_ID1: '504'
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
        
		storeCombo_Plant: {
			autoLoad: true,
			proxy: {
				type: 'ajax',
				url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
				extraParams: {
					SYS_ID: window.localStorage.getItem('sysId'),
					LANG_CD: window.localStorage.getItem('lang'),
					CODE_ID1: '312'
				},
				reader: {
					type: 'json',
					rootProperty: 'data'
				}
			}
        },
		cboStore_OutFlag: {
			data: [
        		{CODE_ID: '0', CODE_NAME: '요청'},
        		{CODE_ID: '1', CODE_NAME: '출고'}
        	]
		},
	    store_ClosingDate: {
			autoLoad: false,
			proxy: {
				type: 'ajax',
				api: {
					read: Ext.manifest.api_url + '/com/common/jvStoreFunction_InOutClose'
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
	    cboStore_Warehouse: {
	    	autoLoad: false,
			proxy: {
				type: 'ajax',
				url: Ext.manifest.api_url + '/com/CO/WCO100/jvWCO103_01_LIST',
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
	    cboStore_Warehouse_01: {
	    	autoLoad: false,
			proxy: {
				type: 'ajax',
				url: Ext.manifest.api_url + '/com/CO/WCO100/jvWCO103_01_LIST',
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
	    }
    },
    
	gridStore_TCS152: { // 소모처리
		fields: [
			
			{name : 'OUTPUT_DATE', type: 'date', dateReadFormat: 'Ymd', dateWriteFormat: 'Ymd'},
			{name : 'OUT_DATE', type: 'date', dateReadFormat: 'Ymd', dateWriteFormat: 'Ymd'},
			{name : 'DELETE_FLAG', type : 'bool' }
		],
		autoLoad: false,
		proxy: {
			type: 'ajax',
			api: {
				create: Ext.manifest.api_url + '/com/CS/WCS500/jvWCS503_04_IUD',
//				read: Ext.manifest.api_url + '/com/CS/WCS500/jvWCS503_04_LIST',
				update: Ext.manifest.api_url + '/com/CS/WCS500/jvWCS503_04_IUD',
				destroy: Ext.manifest.api_url + '/com/CS/WCS500/jvWCS503_04_IUD'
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

    
});