/***************************************************************************
 * 프로그램명 : 구매관리 > 제품출고관리 > 제품출고현황
 * 파  일  명 : WSA522_ST
 * 작  성  자 : 김정홍
 * 작  성  일 : 2024.12.20
 * 테  이  블 :
 * 참조 테이블:
 * 수정이력
 *    1.
 *       - 수정자   :
 *       - 수정내역 :
 * 설      명 : 제품출고현황 STORE
 ***************************************************************************/
Ext.define('iPlusERP.store.SA.WSA520.WSA522_ST', {
    extend: 'Ext.app.ViewModel',
    alias: 'viewmodel.WSA522_ST',

    stores: {
        //제품출고현황
        gridStore_o1: {
            autoLoad: false,
            fields: [
                { name: 'OPTIME2', type: 'date', dateReadFormat: 'YmdHi' },
                { name: 'SHIPPING_DATE', type: 'date', dateReadFormat: 'Ymd' },
                { name: 'ORDER_DATE', type: 'date', dateReadFormat: 'Ymd' },
                { name: 'DIVIDED', type: 'boolean' },
                { name: 'ORDER_QTY', type: 'number' },
                { name: 'SHIPPING_QTY', type: 'number' },
                { name: 'SHIPPING_UPRICE', type: 'number' },
                { name: 'SHIPPING_AMOUNT', type: 'number' },
                { name: 'SHIPPING_TAX_AMOUNT', type: 'number' },
                { name: 'SHIPPING_TOTAMOUNT', type: 'number' },
                { name: 'TOTAL_COST', type: 'number' }, // 합계-금액
                { name: 'TOTAL_COST2', type: 'number' }, // 합계-금액
                { name: 'TOTAL_AVG', type: 'number' }, // 합계-%
                { name: 'DIRECT_MATERIAL_COST', type: 'number' }, // 재료비-금액
                { name: 'DIRECT_MATERIAL_COST2', type: 'number' }, // 재료비-금액
                { name: 'DIRECT_MATERIAL_AVG', type: 'number' }, // 재료비-%
                { name: 'LINE_COST', type: 'number' }, // 조립비-금액
                { name: 'LINE_COST2', type: 'number' }, // 조립비-금액
                { name: 'LINE_AVG', type: 'number' }, // 조립비-%
                { name: 'ETC_COST', type: 'number' }, // 기타노무비-금액
                { name: 'ETC_COST2', type: 'number' }, // 기타노무비-금액
                { name: 'ETC_AVG', type: 'number' }, // 기타노무비-%
                { name: 'SHIPPING_UPRICE', type: 'number' }, //합격량
                { name: 'DELIVERY_DATE', type: 'date', dateReadFormat: 'Ymd' },
                { name: 'SHIP_REQ_DATE', type: 'date', dateReadFormat: 'Ymd' },
                { name: 'LEAVE_DATE', type: 'date', dateReadFormat: 'Ymd' },
            ],
            proxy: {
                type: 'ajax',
                api: {
                    read: Ext.manifest.api_url + '/com/SA/WSA520/jvWSA522_01_LIST',
                },
                reader: {
                    type: 'json',
                    rootProperty: 'data',
                },
            },
        },
        // 사업장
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
        // 수주구분
        storeCombo_OrderGbn: {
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
    },
});
