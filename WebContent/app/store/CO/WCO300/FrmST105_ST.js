Ext.define('iPlusERP.store.CO.WCO300.FrmST105_ST', {
	extend: 'Ext.app.ViewModel',
	alias: 'viewmodel.FrmST105_VM',

	stores: {
		storeCombo_01: {
			data: [
				{ CODE_SEQ: 'W0000', CODE_NAME: '그룹웨어' },
				{ CODE_SEQ: 'B0000', CODE_NAME: '영업관리' },
				{ CODE_SEQ: 'D0000', CODE_NAME: '구매관리' },
				{ CODE_SEQ: 'C0000', CODE_NAME: '생산관리' },
				{ CODE_SEQ: 'F0000', CODE_NAME: '품질관리' },
				{ CODE_SEQ: 'E0000', CODE_NAME: '인사급여' },
				{ CODE_SEQ: 'A0000', CODE_NAME: '기준정보' },
				{ CODE_SEQ: 'M0000', CODE_NAME: '경영정보' }
			]
		}
	}
})