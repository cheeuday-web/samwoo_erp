Ext.define('iPlusERP.store.GW.WGW100.FrmBP111_ST', {
	extend: 'Ext.app.ViewModel',
	alias: 'viewmodel.FrmBP111',

	stores: {
		calStore: {
			type: 'calendar-calendars',
			proxy: {
				type: 'ajax',
				url: Ext.manifest.api_url + '/com/GroupWare/W0012/jvFrmBP109_01_LIST?calendar=null',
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
		relationStore: {
			proxy: {
				type: 'ajax',
				url: Ext.manifest.api_url + '/com/GroupWare/W0012/jvFrmBP111_03_LIST',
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
		// 요청, 수락, 조정
		calStore_03: {
			autoLoad: false,
			proxy: {
				type: 'ajax',
				url: Ext.manifest.api_url + '/com/GroupWare/W0012/jvFrmBP109_02_LIST2',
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