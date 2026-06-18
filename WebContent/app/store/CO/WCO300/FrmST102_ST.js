/***************************************************************************
 * 프로그램명 : 기준정보 > 전자결재관리 > 기안업무구분등록
 * 파  일  명 : FrmST102_ST
 * 작  성  자 : 김유진
 * 작  성  일 : 2023.07.28
 * 테  이  블 : TSA317	
 * 참조 테이블: TSA317D, TIN114, TEA121
 * 
 * 설      명 : 기안업무구분등록 store
 ***************************************************************************/
Ext.define('iPlusERP.store.CO.WCO300.FrmST102_ST', {
	extend: 'Ext.app.ViewModel',
	alias: 'viewmodel.FrmST102',


	stores: {
		storeFrmST102_01: {
			autoLoad: false,
			fields: [
				{ name: 'DELETE', type: 'bool' },
				{ name: 'CODE_SEQ', type: 'int' },
				{ name: 'VIEW_SEQ', type: 'int' },
				{ name: 'CODE_NAME', type: 'string' },  // 구분명
				{ name: 'CATA_CODE', type: 'string' },  // 분류
				{ name: 'EABUS_NO', type: 'string' },   // 사용기안서
				{ name: 'BASE_NAME', type: 'string' },  // 등록자
				{ name: 'OPTIME', type: 'date', dateReadFormat: 'YmdHi', dateWriteFormat: 'YmdHi' }  // 등록일시

			],
			proxy: {
				type: 'ajax',
				api: {
					create: Ext.manifest.api_url + '/com/CO/WCO300/jvFrmST102_01_IUD',
					read: Ext.manifest.api_url + '/com/CO/WCO300/jvFrmST102_01_LIST',
					update: Ext.manifest.api_url + '/com/CO/WCO300/jvFrmST102_01_IUD',
					destroy: Ext.manifest.api_url + '/com/CO/WCO300/jvFrmST102_01_IUD',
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
			},

		},

		// 분류 combo
		cboCATA_CODE: {
			autoLoad: true,
			proxy: {
				type: 'ajax',
				url: Ext.manifest.api_url + '/com/CO/WCO300/jvFrmST102_01_COMBO_LIST',
				reader: {
					type: 'json',
					rootProperty: 'data'
				}
			},

		},
		// 사용기안서 combo
		cboEABUS_NO: {
			autoLoad: true,
			proxy: {
				type: 'ajax',
				url: Ext.manifest.api_url + '/com/CO/WCO300/jvFrmST102_01_COMBO_LIST2',
				reader: {
					type: 'json',
					rootProperty: 'data'
				}
			},
		}
	},

})