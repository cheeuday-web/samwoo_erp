/***************************************************************************
 * 프로그램명 : 영업관리 > 영업기준정보 > 품목별판매 판매단가 등록 
 * 파  일  명 : WCO305_ST.js
 * 작  성  자 : 김유진
 * 작  성  일 : 2023.08.23
 * 테  이  블 : TCO403, TSA102	
 * 참조 테이블: TSA101, TCO601, TIN114, TCO101
 * 
 * 설      명 : 판매단가를 등록하는 store
 ***************************************************************************/
Ext.define('iPlusERP.store.CO.WCO300.WCO305_ST', {
	extend: 'Ext.app.ViewModel',
	alias: 'viewmodel.WCO305',

	stores: {

		// 상품 스토어 grid
		storeItem: {
			autoLoad: false,
			fields: [
				{ name: 'OPTIME', type: 'date', dateReadFormat: 'YmdHi', dateWriteFormat: 'YmdHi' },
				{ name: 'APPLY_DATE', type: 'date', dateReadFormat: 'Ymd', dateWriteFormat: 'Ymd' },
				{ name: 'INPUT_UPRICE', type: 'number' },
				{ name: 'FOR_UPRICE', type: 'number' }
			],
			proxy: {
				type: 'ajax',
				api: {
					//create: Ext.manifest.api_url + '/com/CO/WCO300/jvWCO305_01_IUD',
					read: Ext.manifest.api_url + '/com/CO/WCO300/jvWCO305_01_LIST',
					//update: Ext.manifest.api_url + '/com/CO/WCO300/jvWCO305_01_IUD',
					//destroy: Ext.manifest.api_url + '/com/CO/WCO300/jvWCO305_01_IUD'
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

		// 품목계정 (cbo)
		cboMaterialFlag: {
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
					encode: true,
					rootProperty: 'data'
				}
			}
		},

		// 등록여부 (cbo)
		cboMaterialAccount: {
			autoLoad: true,
			proxy: {
				type: 'ajax',
				url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
				extraParams: {
					CODE_ID1: '126'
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

		// 부가세구분(cbo)
		cboStore_VatFlag: {
			autoLoad: true,
			proxy: {
				type: 'ajax',
				url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
				extraParams: {
					CODE_ID1: '537'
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

		// 부가세포함여부 (cbo)
		cboStore_VatInFlag: {
			autoLoad: true,
			proxy: {
				type: 'ajax',
				url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
				extraParams: {
					CODE_ID1: '531'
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

		// 판매단가 grid
		storeUnitSales: {
			autoLoad: false,
			fields: [
				{ name: 'CHECK_FLAG', type: 'bool' },
				{ name: 'DEFAULT_CUST', type: 'bool' },
				{ name: 'INPUT_UPRICE', type: 'number' },
				{ name: 'FOR_UPRICE', type: 'number' },
				{
					name: 'APPLY_DATE', type: 'date', dateWriteFormat: 'Ymd',
					convert: function (v, record) {
						return (v != null && v != '' ? new Date(v) : null);
					}
				},
				{ name: 'OPTIME', type: 'date', dateReadFormat: 'YmdHi', dateWriteFormat: 'YmdHi' },
			],
			proxy: {
				type: 'ajax',
				api: {
					create: Ext.manifest.api_url + '/com/CO/WCO300/jvWCO305_02_IUD',
					read: Ext.manifest.api_url + '/com/CO/WCO300/jvWCO305_02_LIST',
					update: Ext.manifest.api_url + '/com/CO/WCO300/jvWCO305_02_IUD',
					destroy: Ext.manifest.api_url + '/com/CO/WCO300/jvWCO305_02_IUD'
				},
				reader: {
					type: 'json',
					rootProperty: 'data'
				},
				writer: {
					type: 'json',
					writeAllFields: true,
					encode: true,
					rootProperty: 'items'
				}
			}
		},

		//  납품처 설정 grid
		storeDeliverySet: {
			autoLoad: false,
			fields: [
				{ name: 'SELECT_CHECK', type: 'bool' },
				{
					name: 'MIN_ORDER_QTY', type: 'number',
					convert: function (v, record) { // 그리드에 표시 안하게 할 경우 convert 사용함
						return (v != null && v != '' ? parseFloat(v) : null); // db타입이 float일경우
					}
				},
				{
					name: 'MAX_ORDER_QTY', type: 'number',
					convert: function (v, record) { // 그리드에 표시 안하게 할 경우 convert 사용함
						return (v != null && v != '' ? parseFloat(v) : null); // db타입이 float일경우
					}
				}
			],
			proxy: {
				type: 'ajax',
				api: {
					create: Ext.manifest.api_url + '/com/CO/WCO300/jvWCO306_04_IUD',
					read: Ext.manifest.api_url + '/com/CO/WCO300/jvWCO306_04_LIST',
					update: Ext.manifest.api_url + '/com/CO/WCO300/jvWCO306_04_IUD',
					destroy: Ext.manifest.api_url + '/com/CO/WCO300/jvWCO306_04_IUD'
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

		// 단가단위 
		cboStore_PriceUnit: {
			autoLoad: true,
			proxy: {
				type: 'ajax',
				url: Ext.manifest.api_url + '/com/CO/WCO300/jvWCO305_01_COMBO',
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

		// 외화통화 (cbo)
		cboStore_Currency: {
			autoLoad: true,
			proxy: {
				type: 'ajax',
				url: Ext.manifest.api_url + '/com/CO/WCO310/jvWCO315_02_COMBO',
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

		//  판매단가 이력 grid
		storeUnitSalesRecords: {
			autoLoad: false,
			fields: [
				{ name: 'OPTIME', type: 'date', dateReadFormat: 'YmdHi', dateWriteFormat: 'YmdHi' },
				{ name: 'INPUT_UPRICE', type: 'number' },
				{ name: 'FOR_UPRICE', type: 'number' }
			],
			proxy: {
				type: 'ajax',
				api: {
					//create: Ext.manifest.api_url + '/com/CO/WCO500/jvWCO501_02_IUD',
					read: Ext.manifest.api_url + '/com/CO/WCO300/jvWCO305_03_LIST',
					//update: Ext.manifest.api_url + '/com/CO/WCO500/jvWCO501_02_IUD',
					//destroy: Ext.manifest.api_url + '/com/CO/WCO500/jvWCO501_02_IUD'
				},
				reader: {
					type: 'json',
					rootProperty: 'data'
				},
			}
		},

		// 출고단위 그리드 (cbo)
		cboStore_ShipUnit: {
			autoLoad: true,
			proxy: {
				type: 'ajax',
				url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
				extraParams: {
					CODE_ID1: '106'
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
		}
	}
});