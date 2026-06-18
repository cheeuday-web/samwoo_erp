/***************************************************************************
 * 프로그램명 : 생산관리>자산관리>자산등록
 * 파  일  명 : WPR152_ST.js
 * 작  성  자 : 손다연
 * 작  성  일 : 2020.02.24
 * 수정이력 
 *    1. 2020.02.24
 *       - 수정자   : 손다연
 *       - 수정내역 : 

 * 설      명 : 자산등록 store
 ***************************************************************************/

Ext.define('iPlusERP.store.PR.WPR150.WPR152_ST', {
	extend: 'Ext.app.ViewModel',
	alias: 'viewmodel.WPR152_ST',
	
	stores: {
		
		gridStore_Form: {
			autoLoad: false,
			proxy: {
				type: 'ajax',
				api: {
					read: Ext.manifest.api_url + '/com/PR/WPR150/jvWPR152_01_LIST'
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
		
		gridStore_Image: {
			autoLoad: false,
			proxy: {
				type: 'ajax',
				api: {
//					create: Ext.manifest.api_url + '/com/PR/WPR150/jvWPR152_10_IUD',
					read: Ext.manifest.api_url + '/com/PR/WPR150/jvWPR152_10_LIST',
//					update: Ext.manifest.api_url + '/com/PR/WPR150/jvWPR152_10_IUD',
					destroy: Ext.manifest.api_url + '/com/PR/WPR150/jvWPR152_10_IUD'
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
		
		gridStore_01: {
			fields: [
				{ name: 'INSPECT_DATE',	type: 'date', dateWriteFormat: 'Ymd' }
			],
			autoLoad: false,
			proxy: {
				type: 'ajax',
				api: {
					create: Ext.manifest.api_url + '/com/PR/WPR150/jvWPR152_02_IUD',
					read: Ext.manifest.api_url + '/com/PR/WPR150/jvWPR152_02_LIST',
					update: Ext.manifest.api_url + '/com/PR/WPR150/jvWPR152_02_IUD',
					destroy: Ext.manifest.api_url + '/com/PR/WPR150/jvWPR152_02_IUD'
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
				{ name: 'INSPECT_DATE',	type: 'date', dateWriteFormat: 'Ymd' }
			],
			autoLoad: false,
			proxy: {
				type: 'ajax',
				api: {
					create: Ext.manifest.api_url + '/com/PR/WPR150/jvWPR152_03_IUD',
					read: Ext.manifest.api_url + '/com/PR/WPR150/jvWPR152_03_LIST',
					update: Ext.manifest.api_url + '/com/PR/WPR150/jvWPR152_03_IUD',
					destroy: Ext.manifest.api_url + '/com/PR/WPR150/jvWPR152_03_IUD'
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
				{ name: 'INSPECT_DATE',	type: 'date', dateWriteFormat: 'Ymd' },
				{ name: 'DELETE_FLAG', 	type: 'bool' }
			],
			autoLoad: false,
			proxy: {
				type: 'ajax',
				api: {
					create: Ext.manifest.api_url + '/com/PR/WPR150/jvWPR152_04_IUD',
					read: Ext.manifest.api_url + '/com/PR/WPR150/jvWPR152_04_LIST',
					update: Ext.manifest.api_url + '/com/PR/WPR150/jvWPR152_04_IUD',
					destroy: Ext.manifest.api_url + '/com/PR/WPR150/jvWPR152_04_IUD'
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
		
		gridStore_04: {
			fields: [
				{ name: 'REPAIR_DATE',	type: 'date', dateWriteFormat: 'YmdHi' },
				{ name: 'REPAIR_DATE_END',	type: 'date', dateWriteFormat: 'YmdHi' },
				{ name: 'FINAL_OPTIME',	type: 'date', dateWriteFormat: 'Ymd' },
				{ name: 'REPAIR_AMT', 	type: 'number' }
			],
			autoLoad: false,
			proxy: {
				type: 'ajax',
				api: {
					create: Ext.manifest.api_url + '/com/PR/WPR150/jvWPR152_05_IUD',
					read: Ext.manifest.api_url + '/com/PR/WPR150/jvWPR152_05_LIST',
					update: Ext.manifest.api_url + '/com/PR/WPR150/jvWPR152_05_IUD',
					destroy: Ext.manifest.api_url + '/com/PR/WPR150/jvWPR152_05_IUD'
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
		
		gridStore_05: {
			fields: [
				{ name: 'FINAL_OPTIME',	type: 'date', dateWriteFormat: 'Ymd' }
			],
			autoLoad: false,
			proxy: {
				type: 'ajax',
				api: {
					create: Ext.manifest.api_url + '/com/PR/WPR150/jvWPR152_06_IUD',
					read: Ext.manifest.api_url + '/com/PR/WPR150/jvWPR152_06_LIST',
					update: Ext.manifest.api_url + '/com/PR/WPR150/jvWPR152_06_IUD',
					destroy: Ext.manifest.api_url + '/com/PR/WPR150/jvWPR152_06_IUD'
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
		
		gridStore_06: {
			fields: [
				{ name: 'REQ_DATE',		type: 'date', 	dateWriteFormat: 'Ymd' },
				{ name: 'REQ_QTY', 		type: 'number' },
				{ name: 'REQ_UPRICE', 	type: 'number' }
			],
			autoLoad: false,
			proxy: {
				type: 'ajax',
				api: {
					create: Ext.manifest.api_url + '/com/PR/WPR150/jvWPR152_07_IUD',
					read: Ext.manifest.api_url + '/com/PR/WPR150/jvWPR152_07_LIST',
					update: Ext.manifest.api_url + '/com/PR/WPR150/jvWPR152_07_IUD',
					destroy: Ext.manifest.api_url + '/com/PR/WPR150/jvWPR152_07_IUD'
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
		
		gridStore_07: {
			fields: [
				{ name: 'MOVE_DATE',	type: 'date', 	dateWriteFormat: 'Ymd' }
			],
			autoLoad: false,
			proxy: {
				type: 'ajax',
				api: {
					create: Ext.manifest.api_url + '/com/PR/WPR150/jvWPR152_08_IUD',
					read: Ext.manifest.api_url + '/com/PR/WPR150/jvWPR152_08_LIST',
					update: Ext.manifest.api_url + '/com/PR/WPR150/jvWPR152_08_IUD',
					destroy: Ext.manifest.api_url + '/com/PR/WPR150/jvWPR152_08_IUD'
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
		
		gridStore_08: {
			fields: [
				{ name: 'PROOF_DAY',	type: 'date', 	dateWriteFormat: 'Ymd' },
				{ name: 'EXPIRED_DAY',	type: 'date', 	dateWriteFormat: 'Ymd' },
				{ name: 'FINAL_OPTIME',	type: 'date', 	dateWriteFormat: 'Ymd' },
				{ name: 'PROOF_AMT', 	type: 'number' }
			],
			autoLoad: false,
			proxy: {
				type: 'ajax',
				api: {
					create: Ext.manifest.api_url + '/com/PR/WPR150/jvWPR152_09_IUD',
					read: Ext.manifest.api_url + '/com/PR/WPR150/jvWPR152_09_LIST',
					update: Ext.manifest.api_url + '/com/PR/WPR150/jvWPR152_09_IUD',
					destroy: Ext.manifest.api_url + '/com/PR/WPR150/jvWPR152_09_IUD'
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
		
		gridStore_09: {
			fields: [
				{ name: 'FINAL_OPTIME',	type: 'date', dateWriteFormat: 'Ymd' }
			],
			autoLoad: false,
			proxy: {
				type: 'ajax',
				api: {
					create: Ext.manifest.api_url + '/com/PR/WPR150/jvWPR152_11_IUD',
					read: Ext.manifest.api_url + '/com/PR/WPR150/jvWPR152_11_LIST',
					update: Ext.manifest.api_url + '/com/PR/WPR150/jvWPR152_11_IUD',
					destroy: Ext.manifest.api_url + '/com/PR/WPR150/jvWPR152_11_IUD'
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
		
		gridStore_10: {
			fields: [
				{ name: 'OPTIME',	type: 'date', dateWriteFormat: 'Ymd' }
			],
			autoLoad: false,
			proxy: {
				type: 'ajax',
				api: {
					create: Ext.manifest.api_url + '/com/PR/WPR150/jvWPR152_13_IUD',
					read: Ext.manifest.api_url + '/com/PR/WPR150/jvWPR152_13_LIST',
					update: Ext.manifest.api_url + '/com/PR/WPR150/jvWPR152_13_IUD',
					destroy: Ext.manifest.api_url + '/com/PR/WPR150/jvWPR152_13_IUD'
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
		
		gridStore_11: {
			fields: [
				{ name: 'OPTIME',	type: 'date', dateWriteFormat: 'Ymd' }
			],
			autoLoad: false,
			proxy: {
				type: 'ajax',
				api: {
					create: Ext.manifest.api_url + '/com/PR/WPR150/jvWPR152_13_1_IUD',
					read: Ext.manifest.api_url + '/com/PR/WPR150/jvWPR152_13_1_LIST',
					update: Ext.manifest.api_url + '/com/PR/WPR150/jvWPR152_13_1_IUD',
					destroy: Ext.manifest.api_url + '/com/PR/WPR150/jvWPR152_13_1_IUD'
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
		
		storeCombo_DateType: {
			data: [
				{ CODE_ID: '0', 	CODE_NAME: 'FLOAT' },
				{ CODE_ID: '1', 	CODE_NAME: 'TEXT' 	},
			]
		},
		
		storeCombo_Cycle: {
			data: [
				{ CODE_ID: '0', 	CODE_NAME: '설정없음' },
				{ CODE_ID: '1', 	CODE_NAME: '매일' 	},
				{ CODE_ID: '2', 	CODE_NAME: '매주' 	},
				{ CODE_ID: '3',		CODE_NAME: '매월'		},
				{ CODE_ID: '4',		CODE_NAME: '매년'		}
			]
		},
		
		storeCombo_Company: {
			autoLoad: true,
			proxy: {
				type: 'ajax',
				url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
				extraParams: {
	            	SYS_ID: window.localStorage.getItem('sysId'),
	                LANG_CD: window.localStorage.getItem('lang'),
	            	CODE_ID1 : '132'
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
		storeCombo_ProdDept: {
			autoLoad: true,
			proxy: {
				type: 'ajax',
				url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
				extraParams: {
	            	SYS_ID: window.localStorage.getItem('sysId'),
	                LANG_CD: window.localStorage.getItem('lang'),
	            	CODE_ID1 : '134'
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
		storeCombo_Status: {
			autoLoad: true,
			proxy: {
				type: 'ajax',
				url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
				extraParams: {
	            	SYS_ID: window.localStorage.getItem('sysId'),
	                LANG_CD: window.localStorage.getItem('lang'),
	            	CODE_ID1 : '919'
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

		store_Tree_01: {
			autoLoad: false,
			proxy: {
				type: 'ajax',
				url: Ext.manifest.api_url + '/com/PR/WPR150/jvWPR152_WIN03_LIST',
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
		storeCombo_Plant: { // 사업장
        	autoLoad: true,
			proxy: {
				type: 'ajax',
				url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
				extraParams: {
	            	SYS_ID: window.localStorage.getItem('sysId'),
	                LANG_CD: window.localStorage.getItem('lang'),
	            	CODE_ID1 : '301'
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
		store_Calibration_Reserve: { // 검.교정예약
        	autoLoad: false,
			proxy: {
				type: 'ajax',
				url: Ext.manifest.api_url + '/com/PR/WPR150/jvWPR152_WIN03_LIST',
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
		cboStore_Work: {
			autoLoad: false,
			proxy: {
				type: 'ajax',
				url: Ext.manifest.api_url + '/com/PR/WPR300/jvWPR302_StoreCombo_TPR101',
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