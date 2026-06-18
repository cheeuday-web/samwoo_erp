/***************************************************************************
 * 프로그램명 : 영업관리 > 출고관리 > 업체별 출고현황
 * 파  일  명 : WSA329_ST
 * 작  성  자 : 김유진
 * 작  성  일 : 2023.10.30
 * 테  이  블 : 
 * 참조 테이블: 
 * 
 * 수정이력 
 *    1. 
 *       - 수정자   : 
 *       - 수정내역 : 

 * 설      명 : Order 현황 store
 ***************************************************************************/
Ext.define('iPlusERP.store.SA.WSA320.WSA329_ST', {
    extend: 'Ext.app.ViewModel',
    alias: 'viewmodel.WSA329',

    stores: {
        // 업체별 출고현황 grid
        storeRelesedList: {
            autoLoad: false,
            fields: [
                {
                    name: 'ORDER_DATE',
                    type: 'date',
                    dateWriteFormat: 'Ymd',
                    dateReadFormat: 'Ymd',
                }, // 수주일
                {
                    name: 'LEAVE_DATE',
                    type: 'date',
                    dateWriteFormat: 'Ymd',
                    dateReadFormat: 'Ymd',
                }, // 송장일
                {
                    name: 'DELIVERY_DATE',
                    type: 'date',
                    dateWriteFormat: 'Ymd',
                    dateReadFormat: 'Ymd',
                }, // 납기일
                {
                    name: 'SHIP_REQ_DATE',
                    type: 'date',
                    dateWriteFormat: 'Ymd',
                    dateReadFormat: 'Ymd',
                }, // 출고요청일
                {
                    name: 'SHIPPING_DATE',
                    type: 'date',
                    dateWriteFormat: 'Ymd',
                    dateReadFormat: 'Ymd',
                }, // 츨고일
                { name: 'CHANGE_CNT', type: 'number' }, // 변경차수
                { name: 'ORDER_QTY', type: 'number' }, // 수주량
                { name: 'SHIPPING_QTY', type: 'number' }, // 출고량
                { name: 'SHIPPING_UPRICE', type: 'number' }, // 단가

                { name: 'SHIPPING_AMOUNT', type: 'number' }, // 출고금액
                { name: 'SHIPPING_TAX_AMOUNT', type: 'number' }, // 부가세액
                { name: 'TOTAL_SHIPPING_AMOUNT', type: 'number' }, // 합계금액
                { name: 'STD_COST', type: 'number' }, // 표준제조 단가

                { name: 'STD_MANU_COST', type: 'number' }, // 표준 제조금액
                { name: 'FULL_AMOUNT', type: 'number' }, // 가득액
                { name: 'FULL_PER', type: 'number' }, // 가득율
                { name: 'DIVIDED', type: 'bool' },
            ],
            proxy: {
                type: 'ajax',
                api: {
                    read: Ext.manifest.api_url + '/com/SA/WSA320/jvWSA329_01_LIST',
                },
                reader: {
                    type: 'json',
                    rootProperty: 'data',
                },
                writer: {
                    type: 'json',
                    writeAllFields: true,
                    encode: true,
                    rootProperty: 'items',
                },
            },
        },

        // 선택사항 => 사업장 cbo
        cboStorePlantCode: {
            autoLoad: true,
            proxy: {
                type: 'ajax',
                url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
                extraParams: {
                    CODE_ID1: '132', //301
                },
                reader: {
                    type: 'json',
                    rootProperty: 'data',
                },
            },
        },

        // 선택사항 => 사업장 cbo
        cboStorePlantCode: {
            autoLoad: true,
            proxy: {
                type: 'ajax',
                url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
                extraParams: {
                    CODE_ID1: '132', //301
                },
                reader: {
                    type: 'json',
                    rootProperty: 'data',
                },
            },
        },

        // 선택사항 => 수주구분 cbo
        cboStoreOrderGbn: {
            autoLoad: true,
            proxy: {
                type: 'ajax',
                url: Ext.manifest.api_url + '/com/SA/WSA300/jvWSA312_01_COMBO_LIST',
                reader: {
                    type: 'json',
                    rootProperty: 'data',
                },
            },
        },

        cboMatCataGbn: {
            autoLoad: true,
            proxy: {
                type: 'ajax',
                url: Ext.manifest.api_url + '/com/SA/WSA320/jvWSA329_01_COMBO_LIST',
                reader: {
                    type: 'json',
                    rootProperty: 'data',
                },
            },
            // listeners: {
            // 	load: function (dataStore, rows, bool) {
            // 		dataStore.insert(0, {
            // 			CODE_ID: '999',
            // 			CODE_NAME: '전체'
            // 		});
            // 	},
            // 	scope: this
            // }
        },
    },
});
