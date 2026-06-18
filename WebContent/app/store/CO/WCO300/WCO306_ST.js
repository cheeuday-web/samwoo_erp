/***************************************************************************
 * 프로그램명 : 영업관리>기초정보>거래처별 판매단가 등록 
 * 파  일  명 : WCO306_ST.js
 * 작  성  자 : 박선희
 * 작  성  일 : 2019.04.04
 * 테  이  블 : TCO601	
 * 참조 테이블: TSA101, TCO101
 * 
 * 수정이력 
 *    1. 2019.04.04
 *       - 수정자   : 박선희
 *       - 수정내역 : 

 * 설      명 : 거래처별 판매단가를 등록하는 store
 ***************************************************************************/
Ext.define('iPlusERP.store.CO.WCO300.WCO306_ST', {
	extend: 'Ext.app.ViewModel',

	alias: 'viewmodel.WCO306',

	stores: {

		// 거래처 정보 grid
		storeCustInfor: {
			autoLoad: false,
			fields: [
				{ name: 'MAT_CNT', type: 'float' },
				{ name: 'ESTABLISHMENT_DATE', type: 'date', dateReadFormat: 'Ymd', dateWriteFormat: 'Ymd' },
			],
			proxy: {
				type: 'ajax',
				api: {
					read: Ext.manifest.api_url + '/com/CO/WCO300/jvWCO306_01_LIST'
				},
				reader: {
					type: 'json',
					rootProperty: 'data',
					totalProperty: 'totalCount',

				}
			}
		},

		// 상세조건 => 단가등록여부 (cbo)
		cboStoreUnitPriceFlag: {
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

		// 부가세포함여부(cbo)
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

		//  판매단가 grid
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
				{ name: 'MATERIAL_CODE', type: 'string' },
				{ name: 'OPTIME', type: 'date', dateReadFormat: 'Y-m-d H:i', dateWriteFormat: 'Y-m-d H:i' },
			],
			proxy: {
				type: 'ajax',
				api: {
					create: Ext.manifest.api_url + '/com/CO/WCO300/jvWCO306_02_IUD',
					read: Ext.manifest.api_url + '/com/CO/WCO300/jvWCO306_02_LIST',
					update: Ext.manifest.api_url + '/com/CO/WCO300/jvWCO306_02_IUD',
					destroy: Ext.manifest.api_url + '/com/CO/WCO300/jvWCO306_02_IUD'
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

		panelStore_MaterialFlag: { // 품목계정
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
					read: Ext.manifest.api_url + '/com/CO/WCO300/jvWCO306_03_LIST',
					//update: Ext.manifest.api_url + '/com/CO/WCO500/jvWCO501_02_IUD',
					//destroy: Ext.manifest.api_url + '/com/CO/WCO500/jvWCO501_02_IUD'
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


		store_DELIVERY_Set: { //  납품처설정 grid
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

		// 출고단위 그리드 콤보
		cboStore_SHIP_UNIT: {
			autoLoad: false,
			proxy: {
				type: 'ajax',
				url: Ext.manifest.api_url + '/com/common/jvStoreCombo_TCO101',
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

		}
	}
});