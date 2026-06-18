Ext.define('iPlusERP.store.GW.WGW100.FrmBP201_ST', {
	extend: 'Ext.app.ViewModel',
	alias: 'viewmodel.FrmBP201_VM',

	stores: {
		// 오늘, 내일, 모레 일정
		calStore_02: {
			autoLoad: false,
			proxy: {
				type: 'ajax',
				url: Ext.manifest.api_url + '/com/GroupWare/W0012/jvFrmBP109_02_LIST',
				reader: {
					type: 'json',
					rootProperty: 'data'
				}
			}
		},
		// 일정관리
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
					writeAllFields: true,
					encode: true,
					rootProperty: 'data'
				}
			}
		},
		// 공지사항
		noticeStore: {
			autoLoad: false,
			proxy: {
				type: 'ajax',
				url: Ext.manifest.api_url + '/com/DashBoard/jvDash_02',
				reader: {
					type: 'json',
					rootProperty: 'data'
				}
			}
		},
		// 근태알림
		attendanceStore: {
			autoLoad: false,
			groupField: ['KT_YMD'],
			proxy: {
				type: 'ajax',
				url: Ext.manifest.api_url + '/com/DashBoard/jvDash_10',
				reader: {
					type: 'json',
					rootProperty: 'data'
				}
			}
		},
		// 게시판
		boardStore: {
			autoLoad: false,
			proxy: {
				type: 'ajax',
				url: Ext.manifest.api_url + '/com/DashBoard/jvDash_09',
				reader: {
					type: 'json',
					rootProperty: 'data'
				}
			}
		},

		cboStore_Lang: {
			data: [
				{ CODE_ID: 'ko_KR', CODE_NAME: 'Korean' },
				{ CODE_ID: 'en_US', CODE_NAME: 'English' },
				{ CODE_ID: 'zh_CN', CODE_NAME: 'China' },
				{ CODE_ID: 'vi_VN', CODE_NAME: 'Vietnam' },
				{ CODE_ID: 'th_TH', CODE_NAME: 'Thai' }
			]
		}
	}
})