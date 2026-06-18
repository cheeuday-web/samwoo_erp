/***************************************************************************
 * 프로그램명 : 인사급여>인사정보>인사명령처리 팝업
 * 파  일  명 : WHR902.js
 * 작  성  자 : 손다연
 * 작  성  일 : 2019.07.04
 * 수정이력 
 *    1. 2019.07.04
 *       - 수정자   : 손다연
 *       - 수정내역 : 
  *    2. 2024.04.16
 *       - 수정자   : 김유진
 *       - 수정내역 : 

 * 설      명 : 인사명령처리 팝업 store
 ***************************************************************************/
Ext.define('iPlusERP.store.HR.WHR900.WHR902_WIN01', {
	extend: 'Ext.app.ViewModel',
	alias: 'viewmodel.WHR902_WIN01',

	stores: {
		store_01: {
			autoLoad: false,
			proxy: {
				type: 'ajax',
				api: {
					read: Ext.manifest.api_url + '/com/HR/WHR900/jvWHR902_WIN01_01_LIST'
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
				}
			}
		},

		store_02: {
			autoLoad: false,
			proxy: {
				type: 'ajax',
				api: {
					read: Ext.manifest.api_url + '/com/HR/WHR900/jvWHR902_WIN01_02_LIST'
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
				}
			}
		}
	}
})