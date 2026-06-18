/***************************************************************************
 * 프로그램명 : 영업관리 > 수주관리 > Order현황
 * 파  일  명 : WSA327_ST
 * 작  성  자 : 김유진
 * 작  성  일 : 2023.09.05
 * 테  이  블 : TSA308, TSA307, TCO403, TCO601, TSA111, TIN114
 * 참조 테이블: TCO102, TSA307D, TSA308A, TSA307C, TPR113, TPR115
 * 
 * 수정이력 
 *    1. 
 *       - 수정자   : 
 *       - 수정내역 : 

 * 설      명 : Order 현황 store
 ***************************************************************************/
Ext.define('iPlusERP.store.SA.WSA320.WSA327_ST', {
    extend: 'Ext.app.ViewModel',
    alias: 'viewmodel.WSA327',

    stores: {
        // Order 현황 grid
        storeOrderItem: {
            autoLoad: false,
            fields: [
                { name: 'ORDER_DATE', type: 'date', dateWriteFormat: 'Ymd', dateReadFormat: 'Ymd' }, // 수주일
                { name: 'DELIVERY_DATE', type: 'date', dateWriteFormat: 'Ymd', dateReadFormat: 'Ymd' }, // 납기일
                { name: 'OPTIME', type: 'date', dateWriteFormat: 'YmdHi', dateReadFormat: 'YmdHi' }, // 등록일
                { name: 'STD_UPRICE', type: 'number' }, // 표준단가
                { name: 'F_UPRICE', type: 'number' }, // 외화단가 (Buyer)
                { name: 'F_AMOUNT', type: 'number' }, // 외화금액 (Buyer)
                { name: 'F_UPRICE2', type: 'number' }, // 외화단가 (Consignee)
                { name: 'F_AMOUNT2', type: 'number' }, // 수주단가 (Consignee)
                { name: 'CHANGE_CNT', type: 'number' }, // 변경차수
                { name: 'LABOR_COST', type: 'number' }, // 재료비
                { name: 'LABOR_COST1', type: 'number' }, // 조립비
                { name: 'LABOR_COST2', type: 'number' }, // 기타노무비
                { name: 'SUM_COST', type: 'number' }, // 합계
                { name: 'SHIP_ORDER_QTY', type: 'number' }, // 출고의뢰수량
                { name: 'ORDER_QTY', type: 'number' }, // 출고의뢰수량
                { name: 'COST_RATE', type: 'number' }, //%
                { name: 'DIVIDED', type: 'bool' },
                { name: 'ORDER_AMOUNT', type: 'number' }, //원화금액
            ],
            proxy: {
                type: 'ajax',
                api: {
                    read: Ext.manifest.api_url + '/com/SA/WSA300/jvWSA327_01_LIST',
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

        // 선택사항 => 수주상태 cbo
        cboStoreOrderStatus: {
            data: [
                { CODE_ID: '0', CODE_NAME: '미정' },
                { CODE_ID: '1', CODE_NAME: '확정' },
                { CODE_ID: '2', CODE_NAME: '취소' },
                { CODE_ID: '3', CODE_NAME: '삭제' },
            ],
        },

        storeCombo_OrderGbn: {
            autoLoad: true,
            proxy: {
                type: 'ajax',
                url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
                extraParams: {
                    CODE_ID1: '504',
                },
                reader: {
                    type: 'json',
                    rootProperty: 'data',
                },
            },
        },
        storeCombo_Plant: {
            autoLoad: true,
            proxy: {
                type: 'ajax',
                url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
                extraParams: {
                    CODE_ID1: '132',
                },
                reader: {
                    type: 'json',
                    rootProperty: 'data',
                },
            },
        },
    },
});
