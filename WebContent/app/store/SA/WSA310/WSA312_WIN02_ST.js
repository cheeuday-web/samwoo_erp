/***************************************************************************
 * 프로그램명 : 영업정보 - 업종 Win Store
 * 파  일  명 : WSA312_WIN02_ST
 * 작  성  자 : 김유진
 * 작  성  일 : 2023.10.27
 * 테  이  블 :
 * 참조 테이블: 
 * 수정이력 
 *    1. 
 *       - 수정자   : 
 *       - 수정내역 : 

 * 설      명 : 영업정보 - 업종 Win Store
 ***************************************************************************/
Ext.define('iPlusERP.store.SA.WSA310.WSA312_WIN02_ST', {
	extend: 'Ext.app.ViewModel',
	alias: 'viewmodel.WSA312_WIN02',

	stores: {
		// grid 전체 업종 lIST
		storeCustItemList: {
			autoLoad: false,
			fields: [
				{ name: 'SELECT', type: 'bool' },
			],
			proxy: {
				type: 'ajax',
				api: {
					create: Ext.manifest.api_url + '/com/SA/WSA300/jvWSA312_WIN02_01_IUD',
					read: Ext.manifest.api_url + '/com/SA/WSA300/jvWSA312_WIN02_01_LIST',
					update: Ext.manifest.api_url + '/com/SA/WSA300/jvWSA312_WIN02_01_IUD',
					destroy: Ext.manifest.api_url + '/com/SA/WSA300/jvWSA312_WIN02_01_IUD'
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

		// grid 영업 - 업종
		storeCustItem: {
			autoLoad: false,
			fields: [
				{ name: 'DELETE', type: 'bool' },
				{ name: 'DEFAULT_FLAG', type: 'bool' },
			],
			proxy: {
				type: 'ajax',
				api: {
					create: Ext.manifest.api_url + '/com/SA/WSA300/jvWSA312_WIN02_IUD',
					read: Ext.manifest.api_url + '/com/SA/WSA300/jvWSA312_WIN02_02_LIST',
					update: Ext.manifest.api_url + '/com/SA/WSA300/jvWSA312_WIN02_IUD',
					destroy: Ext.manifest.api_url + '/com/SA/WSA300/jvWSA312_WIN02_IUD'
				},
				reader: {
					type: 'json',
					rootProperty: 'data'
				}
			}
		}
	}
});