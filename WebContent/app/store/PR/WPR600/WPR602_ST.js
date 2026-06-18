/***************************************************************************
 * 프로그램명 : 생산/개발관리 > RFID 관리 > 파렛트 입출현황
 * 파  일  명 : WPR602_ST
 * 작  성  자 : 김유진
 * 작  성  일 : 2023.06.26
 * 테  이  블 : TMA810	
 * 참조 테이블: TMA823, TCO601 
 * 
 * 설      명 : 파렛트 입출현황 store
 ***************************************************************************/
Ext.define('iPlusERP.store.PR.WPR600.WPR602_ST', {
	extend: 'Ext.app.ViewModel',
	alias: 'viewmodel.WPR602',


	stores: {
		storeWPR602_01: {
			autoLoad: false,
			fields: [
				{ name: 'PLANT_CODE',  type: 'string' },    // 사업장
				{ name: 'IO_DATE', type: 'date', dateReadFormat: 'Ymd', dateWriteFormat: 'Ymd' }, //입출일 
				{ name: 'IO_TIME', type: 'date', dateReadFormat: 'His', dateWriteFormat: 'His'},  //입출시간 
				{ name: 'IO_TYPE', type: 'string'},         //입출구분
				{ name: 'PALLET_CODE', type: 'string'},     //파렛트번호
				{ name: 'RFID_TAG_CODE', type: 'string' },  //RFID태그번호
                { name: 'IO_CUSTOMER', type: 'string' },    //입출처
                { name: 'IO_FLAG', type: 'string' },        // 등록구분
				{ name: 'SALE_STATUS', type: 'date', dateReadFormat: 'Ymd', dateWriteFormat: 'Ymd' },     //판매일 
				{ name: 'DISPOSAL_STATUS', type: 'date', dateReadFormat: 'Ymd', dateWriteFormat: 'Ymd' }, //폐기일 
			],
			proxy: {
				type: 'ajax',
                url: Ext.manifest.api_url + '/com/PR/WPR600/jvWPR602_01_LIST',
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

        // 사업장 (그리드 컬럼)
        cboStore_plantCode: {
			autoLoad: true,
			proxy: {
				type: 'ajax',
				url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
				extraParams: {
					CODE_ID1: '132'
				},
				reader: {
					type: 'json',
					rootProperty: 'data'
				}
			},
			listeners: {
				load: function(dataStore, rows, bool) {
					dataStore.insert(0, {
					CODE_ID: '999',
					CODE_NAME: '전체'
					});
				},
				scope: this
			}
		},
	}
})