/***************************************************************************
 * 프로그램명 : K/D 섷정 win store
 * 파  일  명 : WSA312_WIN01_VW
 * 작  성  자 : 김유진
 * 작  성  일 : 2023.09.20
 * 테  이  블 : TCO501, TCO403, TSA308A, TAC102
 * 참조 테이블: TCO101, TIN114, TCO408, TCO601,  TMA921, TCO102, TMA920, TCO102, TCO202
 * 수정이력 
 *    1. 
 *       - 수정자   : 
 *       - 수정내역 : 

 * 설      명 : K/D 섷정 win store
 ***************************************************************************/
Ext.define('iPlusERP.store.SA.WSA310.WSA312_WIN01_ST', {
	extend: 'Ext.app.ViewModel',
	alias: 'viewmodel.WSA312_WIN01',

	stores: {
		// grid 표준 BOM 내역
		storeBomList: {
			autoLoad: false,
			fields: [
				// { name: 'UNIT_WEIGHT', type: 'number' },
				{ name: 'MAT_QTY', type: 'number' },
				{ name: 'NOW_QTY1', type: 'number' },
				{ name: 'NOW_QTY2', type: 'number' },
				{ name: 'SELECT', type: 'bool' }
			],
			proxy: {
				type: 'ajax',
				api: {
					read: Ext.manifest.api_url + '/com/SA/WSA300/jvWSA312_WIN01_01_LIST'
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

		// grid K/D 납품 선택 내역
		storeCntList: {
			autoLoad: false,
			fields: [
				// { name: 'UNIT_WEIGHT', type: 'number' },
				{ name: 'MAT_QTY', type: 'number' },
				{ name: 'NOW_QTY1', type: 'number' },
				{ name: 'NOW_QTY2', type: 'number' },
				{ name: 'DELETE', type: 'bool' }
			],
			proxy: {
				type: 'ajax',
				api: {
					create: Ext.manifest.api_url + '/com/SA/WSA300/jvWSA312_WIN01_02_IUD',
					read: Ext.manifest.api_url + '/com/SA/WSA300/jvWSA312_WIN01_02_LIST',
					update: Ext.manifest.api_url + '/com/SA/WSA300/jvWSA312_WIN01_02_IUD',
					destroy: Ext.manifest.api_url + '/com/SA/WSA300/jvWSA312_WIN01_02_IUD'
				},
				reader: {
					type: 'json',
					rootProperty: 'data'
				}
			}
		},

		// grid K/D 납품 선택 내역 [최근 k/d 납품내역]
		storeRecentCntList: {
			autoLoad: false,
			fields: [
				// { name: 'UNIT_WEIGHT', type: 'number' },
				{ name: 'MAT_QTY', type: 'number' },
				{ name: 'NOW_QTY1', type: 'number' },
				{ name: 'NOW_QTY2', type: 'number' },
				{ name: 'DELETE', type: 'bool' }
			],
			proxy: {
				type: 'ajax',
				api: {
					read: Ext.manifest.api_url + '/com/SA/WSA300/jvWSA312_WIN01_03_LIST',
				},
				reader: {
					type: 'json',
					rootProperty: 'data'
				}
			}
		}
	}
});