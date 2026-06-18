/***************************************************************************
 * 프로그램명 : 출고처리내역 조회 STORE
 * 파  일  명 : WSA521_WIN01
 * 작  성  자 : 김유진
 * 작  성  일 : 2024.11.13
 * 테  이  블 : 
 * 참조 테이블: 
 * 수정이력 
 *    1. 
 *       - 수정자   : 
 *       - 수정내역 : 

 * 설      명 : 출고처리내역 조회 팝업창 STORE
 ***************************************************************************/
Ext.define('iPlusERP.store.SA.WSA520.WSA521_WIN01', {
    extend: 'Ext.app.ViewModel',
    alias: 'viewmodel.WSA521_WIN01',

    stores: {
        //제품출고처리 현황 (상단 그리드)
        storeProdShipment: {
            autoLoad: false,
            fields: [
                { name: 'SHIPPING_DATE', type: 'date', dateReadFormat: 'Ymd' },
                { name: 'DELIVERY_DATE', type: 'date', dateReadFormat: 'Ymd' },
                { name: 'ORDER_QTY', type: 'number' },
                { name: 'SHIPPING_QTY', type: 'number' },
                { name: 'DIVIDED', type: 'boolean' },
            ],
            proxy: {
                type: 'ajax',
                api: {
                    read: Ext.manifest.api_url + '/com/SA/WSA520/jvWSA521_WIN01_LIST',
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
                    CODE_ID1: '132', //301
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
