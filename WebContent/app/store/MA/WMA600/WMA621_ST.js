Ext.define('iPlusERP.store.MA.WMA600.WMA621_ST', {
	extend: 'Ext.app.ViewModel',
	alias: 'viewmodel.WMA621_ST',
	stores: {
		 store: {
		
				autoLoad: true,
				proxy: {
					type: 'ajax',
					api: {
						read: Ext.manifest.api_url + '/com/MA/WMA600/jvLOT_DRAW_01_LIST',
						create: Ext.manifest.api_url + '/com/MA/WMA600/jvFrmLOT_DRAW_IUD',
						update: Ext.manifest.api_url + '/com/MA/WMA600/jvFrmLOT_DRAW_IUD',
						destroy: Ext.manifest.api_url + '/com/MA/WMA600/jvFrmLOT_DRAW_IUD'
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
	        MaterialStore: {
	        	proxy: {
	        		type: 'ajax',
	        		api: {
	        			read: Ext.manifest.api_url + '/com/MA/WMA600/jvLOT_DRAW_05_LIST',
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
	        MaterialStore2: {
	        	proxy: {
	        		type: 'ajax',
	        		api: {
	        			read: Ext.manifest.api_url + '/com/MA/WMA600/jvLOT_DRAW_06_LIST',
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
	        store2: {
	        	autoLoad: true,
	        	proxy: {
	        		type: 'ajax',
	        		api: {
	        			read: Ext.manifest.api_url + '/com/MA/WMA600/jvLOT_DRAW_04_LIST',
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
	        store4: {
	        	autoLoad: true,
	        	proxy: {
	        		type: 'ajax',
	        		api: {
	        			read: Ext.manifest.api_url + '/com/MA/WMA600/jvLOT_DRAW_04_LIST',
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
	        store3: {
	        	autoLoad: true,
	        	proxy: {
	        		type: 'ajax',
	        		api: {
	        			read: Ext.manifest.api_url + '/com/MA/WMA600/jvLOT_DRAW_03_LIST',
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
	        color: {
	            color: '#0f0',
	            full: false
	        },
	        
		gridStore_01: {
			fields: [				
				{name: 'OPTIME', type: 'date', dateReadFormat: 'YmdHi', dateWriteFormat: 'YmdHi'}
			],
			autoLoad: false,
			proxy: {
				type: 'ajax',
				api: {
					create: Ext.manifest.api_url + '/com/CO/WCO100/jvWCO104_01_IUD',
					read: Ext.manifest.api_url + '/com/MA/WMA620/jvWMA621_04_LIST',
					update: Ext.manifest.api_url + '/com/CO/WCO100/jvWCO104_01_IUD',
					destroy: Ext.manifest.api_url + '/com/CO/WCO100/jvWCO104_01_IUD'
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
		gridStore_02: {
			fields: [				
				{name: 'OPTIME', type: 'date', dateReadFormat: 'YmdHi', dateWriteFormat: 'YmdHi'}
			],
			autoLoad: false,
			proxy: {
				type: 'ajax',
				api: {
					create: Ext.manifest.api_url + '/com/CO/WCO100/jvWCO104_03_IUD',
					read: Ext.manifest.api_url + '/com/CO/WCO100/jvWCO104_01_LIST2',
					update: Ext.manifest.api_url + '/com/CO/WCO100/jvWCO104_03_IUD',
					destroy: Ext.manifest.api_url + '/com/CO/WCO100/jvWCO104_03_IUD'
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
		gridStore_03: {
			fields: [				
				{ name: 'OPTIME', type: 'date', dateReadFormat: 'YmdHi', dateWriteFormat: 'YmdHi' },
				{name: 'CREATE_FLAG', type: 'bool'}
			],
			autoLoad: false,
			proxy: {
				type: 'ajax',
				api: {
					create: Ext.manifest.api_url + '/com/CO/WCO100/jvWCO104_03_IUD',
					read: Ext.manifest.api_url + '/com/CO/WCO100/jvWCO104_03_LIST',
					update: Ext.manifest.api_url + '/com/CO/WCO100/jvWCO104_03_IUD',
					destroy: Ext.manifest.api_url + '/com/CO/WCO100/jvWCO104_03_IUD'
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
		gridStore_04: {
			fields: [				
				{name: 'OPTIME', type: 'date', dateReadFormat: 'YmdHi', dateWriteFormat: 'YmdHi'}
			],
			autoLoad: false,
			proxy: {
				type: 'ajax',
				api: {
					create: Ext.manifest.api_url + '/com/CO/WCO100/jvWCO104_02_IUD',
					read: Ext.manifest.api_url + '/com/CO/WCO100/jvWCO104_02_LIST',
					update: Ext.manifest.api_url + '/com/CO/WCO100/jvWCO104_02_IUD',
					destroy: Ext.manifest.api_url + '/com/CO/WCO100/jvWCO104_02_IUD'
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
		gridStore_05: {
			fields: [				
				{name: 'OPTIME', type: 'date', dateReadFormat: 'YmdHi', dateWriteFormat: 'YmdHi'}
			],
			autoLoad: false,
			proxy: {
				type: 'ajax',
				api: {
					read: Ext.manifest.api_url + '/com/CO/WCO100/jvWCO104_04_LIST',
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
		cboStore_Warehouse: {
        	autoLoad: false,
			proxy: {
				type: 'ajax',
				url: Ext.manifest.api_url + '/com/MA/WMA620/jvWMA621_01_COMBO',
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
        storeCombo_01: { // 계정
        	autoLoad: false,
			proxy: {
				type: 'ajax',
				url: Ext.manifest.api_url + '/com/CO/WCO300/jvWCO302_01_COMBO',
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
        storeCombo_02: { // 대분류
        	autoLoad: false,
			proxy: {
				type: 'ajax',
				url: Ext.manifest.api_url + '/com/CO/WCO300/jvWCO302_02_COMBO',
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
        storeCombo_03: { // 중분류
        	autoLoad: false,
			proxy: {
				type: 'ajax',
				url: Ext.manifest.api_url + '/com/CO/WCO300/jvWCO302_03_COMBO',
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
        storeCombo_04: { // 소분류
        	autoLoad: false,
			proxy: {
				type: 'ajax',
				url: Ext.manifest.api_url + '/com/CO/WCO300/jvWCO302_04_COMBO',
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
        storeCombo_05: { // 사용구분
        	autoLoad: false,
			proxy: {
				type: 'ajax',
				extraParams: {
					SYS_ID: window.localStorage.getItem('sysId'),
					LANG_CD: window.localStorage.getItem('lang'),
					CODE_ID1: '125'
				},
				url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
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
        storeCombo_06: { 
        	autoLoad: false,
        	proxy: {
        		type: 'ajax',
				extraParams: {
					SYS_ID: window.localStorage.getItem('sysId'),
					LANG_CD: window.localStorage.getItem('lang'),
					CODE_ID1: '132'
				},
        		url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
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
			autoLoad: true,
			proxy: {
				type: 'ajax',
				extraParams: {
					SYS_ID: window.localStorage.getItem('sysId'),
					LANG_CD: window.localStorage.getItem('lang'),
					CODE_ID1: '132'
				},
				url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
				reader: {
					type: 'json',
					rootProperty: 'data'
				}
			}
		},
		 gridStore_Docu: { // 첨부파일 스토어
			autoLoad: false,
			proxy: {
				type: 'ajax',
				api: {
					read: Ext.manifest.api_url + '/com/MA/WMA600/jvLOT_IMAGE_01_LIST',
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
        gridStore_house: {
	        	data: [
	        		{ Row: 'A', LOT_COL: '01' ,RACK_NAME : '1열'},
	        		{ Row: 'A', LOT_COL: '02' ,RACK_NAME : '2열'},
	        		{ Row: 'A', LOT_COL: '03' ,RACK_NAME : '3열'},
	        		{ Row: 'A', LOT_COL: '04' ,RACK_NAME : '4열'},
	        		{ Row: 'A', LOT_COL: '05' ,RACK_NAME : '5열'},
	        		{ Row: 'A', LOT_COL: '06' ,RACK_NAME : '6열'},
	        		{ Row: 'A', LOT_COL: '07' ,RACK_NAME : '7열'},
	        		{ Row: 'A', LOT_COL: '08' ,RACK_NAME : '8열'},
	        		{ Row: 'A', LOT_COL: '09' ,RACK_NAME : '9열'},
	        		{ Row: 'A', LOT_COL: '10' ,RACK_NAME : '10열'},
	        		]
        },
//        gridStore_house2: { // 첨부파일 스토어
//			autoLoad: false,
//			proxy: {
//				type: 'ajax',
//				api: {
//					read: Ext.manifest.api_url + '/com/MA/WMA600/jvLOT_IMAGE_01_LIST',
//				},
//				reader: {
//					type: 'json',
//					rootProperty: 'data'
//				},
//				writer: {
//					type: 'json',
//					writeAllFields: true,
//					encode : true,
//					rootProperty: 'data'
//				},
//				//DB와 JAVA Servlet에서 오류 발생시 오류 메세지 처리----------------------------------------
//				listeners: {
//					exception: function(proxy, response, operation){
//						var obj = Ext.JSON.decode(response.responseText);
//						Ext.MessageBox.show({
//							title: '에러',
//							msg: obj.message,
//							icon: Ext.MessageBox.ERROR,
//							buttons: Ext.Msg.OK
//						});		
//					}
//				}
//			}
//        },
        gridStore_chooseLocation: {
			fields: [				
				{name: 'OPTIME', type: 'date', dateReadFormat: 'YmdHi', dateWriteFormat: 'YmdHi'}
			],
			autoLoad: false,
			proxy: {
				type: 'ajax',
				api: {
					create: Ext.manifest.api_url + '/com/CO/WCO100/jvWCO104_01_IUD',
					read: Ext.manifest.api_url + '/com/CO/WCO100/jvWCO104_01_LIST',
					update: Ext.manifest.api_url + '/com/CO/WCO100/jvWCO104_01_IUD',
					destroy: Ext.manifest.api_url + '/com/CO/WCO100/jvWCO104_01_IUD'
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
		gridStore_loadingItem: {
			fields: [				
				{ name: 'OPTIME', type: 'date', dateReadFormat: 'YmdHi', dateWriteFormat: 'YmdHi' },
				{name: 'CREATE_FLAG', type: 'bool'}
			],
			autoLoad: false,
			proxy: {
				type: 'ajax',
				api: {
					create: Ext.manifest.api_url + '/com/CO/WCO100/jvWCO104_03_IUD',
					read: Ext.manifest.api_url + '/com/CO/WCO100/jvWCO104_03_LIST',
					update: Ext.manifest.api_url + '/com/CO/WCO100/jvWCO104_03_IUD',
					destroy: Ext.manifest.api_url + '/com/CO/WCO100/jvWCO104_03_IUD'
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
		gridStore_loadedItem: {
			fields: [				
				{name: 'OPTIME', type: 'date', dateReadFormat: 'YmdHi', dateWriteFormat: 'YmdHi'}
			],
			autoLoad: false,
			proxy: {
				type: 'ajax',
				api: {
					create: Ext.manifest.api_url + '/com/CO/WCO100/jvWCO104_02_IUD',
					read: Ext.manifest.api_url + '/com/CO/WCO100/jvWCO104_02_LIST',
					update: Ext.manifest.api_url + '/com/CO/WCO100/jvWCO104_02_IUD',
					destroy: Ext.manifest.api_url + '/com/CO/WCO100/jvWCO104_02_IUD'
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
		gridStore_warehouseItemLocation: {
			fields: [				
				{name: 'OPTIME', type: 'date', dateReadFormat: 'YmdHi', dateWriteFormat: 'YmdHi'}
			],
			autoLoad: false,
			proxy: {
				type: 'ajax',
				api: {
					read: Ext.manifest.api_url + '/com/CO/WCO100/jvWCO104_04_LIST',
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
    },
});