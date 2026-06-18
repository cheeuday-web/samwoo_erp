/***************************************************************************
 * 프로그램명 : 영업관리 > 출고관리 > 거래명세서 발행 (거래명세서 팝업창 ist등록
 * 파  일  명 : WSA405_WIN02_ST.js
 * 작  성  자 : 
 * 작  성  일 : 
 * 수정이력 
 *    1.
 *       - 수정자   : 
 *       - 수정내역 : 

 * 설      명 :  거래명세서 팝업창 store
 ***************************************************************************/
Ext.define('iPlusERP.store.SA.WSA400.WSA405_WIN02_ST.js', {
    extend: 'Ext.app.ViewModel',
    alias: 'viewmodel.WSA405_WIN02',

    stores: {
        storeshipOrder: {
            autoLoad: false,
            fields: [
                { name: 'SHIPPING_DATE', type: 'date', dateReadFormat: 'Ymd' },
                { name: 'LEAVE_DATE', type: 'date', dateReadFormat: 'Ymd' },
                { name: 'PRINT_TIME_FLAG', type: 'bool' },
            ],
            proxy: {
                type: 'ajax',
                api: {
                    read: Ext.manifest.api_url + '/com/SA/WSA400/jvWSA405_WIN02_LIST',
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
        // 선택사항 => 출고상태 cbo
        cboStorePrintFlag: {
            data: [
                { CODE_ID: '0', CODE_NAME: '전체' },
                { CODE_ID: '1', CODE_NAME: '출력' },
                { CODE_ID: '2', CODE_NAME: '미출력' },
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
    },
});
