/***************************************************************************
 * 프로그램명 : 영업관리>매출관리>세금계산서 발행 현황
 * 파  일  명 : WSA513_ST.js
 * 작  성  자 : 박선희
 * 작  성  일 : 2019.04.29
 * 수정이력 
 *    1. 2019.04.29
 *       - 수정자   : 박선희
 *       - 수정내역 : 

 * 설      명 : 세금계산서 발행 현황 STORE
 ***************************************************************************/
Ext.define('iPlusERP.store.SA.WSA510.WSA513_ST', {
    extend: 'Ext.app.ViewModel',
    alias: 'viewmodel.WSA513_ST',
    stores: {
        storeCombo_01: {
            // 사업장 콤보
            autoLoad: false,
            proxy: {
                type: 'ajax',
                api: {
                    read: Ext.manifest.api_url + '/com/SA/WSA400/jvWSA401_01_COMBO',
                },
                reader: {
                    type: 'json',
                    rootProperty: 'data',
                    totalProperty: 'totalCount',
                },
                //DB와 JAVA Servlet에서 오류 발생시 오류 메세지 처리----------------------------------------
                listeners: {
                    exception: function (proxy, response, operation) {
                        var obj = Ext.JSON.decode(response.responseText);
                        Ext.MessageBox.show({
                            title: '에러',
                            msg: obj.message,
                            icon: Ext.MessageBox.ERROR,
                            buttons: Ext.Msg.OK,
                        });
                    },
                },
            },
        },
        store_01: {
            fields: [
                { name: 'ISSUE_DATE', type: 'date', dateWriteFormat: 'Ymd', dateReadFormat: 'Ymd' },
                { name: 'SALES_QTY', type: 'number' },
                { name: 'SALES_UNIT_UPRICE', type: 'number' },
                { name: 'ISSUE_AMOUNT', type: 'number' },
                { name: 'ADD_AMOUNT', type: 'number' },
                { name: 'TOTAL_AMOUNT', type: 'number' },
                { name: 'LOSSGAIN_AMOUNT', type: 'number' },
            ],
            autoLoad: false,
            proxy: {
                type: 'ajax',
                api: {
                    read: Ext.manifest.api_url + '/com/SA/WSA510/jvWSA513_01_LIST',
                },
                reader: {
                    type: 'json',
                    rootProperty: 'data',
                },
            },
        },

        store_01: {
            fields: [
                { name: 'ISSUE_DATE', type: 'date', dateWriteFormat: 'Ymd', dateReadFormat: 'Ymd' },
                { name: 'SALES_QTY', type: 'number' },
                { name: 'SALES_UNIT_UPRICE', type: 'number' },
                { name: 'ISSUE_AMOUNT', type: 'number' },
                { name: 'ADD_AMOUNT', type: 'number' },
                { name: 'TOTAL_AMOUNT', type: 'number' },
                { name: 'LOSSGAIN_AMOUNT', type: 'number' },
            ],
            autoLoad: false,
            proxy: {
                type: 'ajax',
                api: {
                    read: Ext.manifest.api_url + '/com/SA/WSA510/jvWSA513_01_LIST',
                },
                reader: {
                    type: 'json',
                    rootProperty: 'data',
                },
            },
        },

        store_02: {
            fields: [
                { name: 'ISSUE_DATE', type: 'date', dateWriteFormat: 'Ymd', dateReadFormat: 'Ymd' },
                { name: 'ACC_FORE_DATE', type: 'date', dateWriteFormat: 'Ymd', dateReadFormat: 'Ymd' },
                { name: 'SHIPPING_DATE', type: 'date', dateWriteFormat: 'Ymd', dateReadFormat: 'Ymd' },
                { name: 'ORDER_DATE', type: 'date', dateWriteFormat: 'Ymd', dateReadFormat: 'Ymd' },
                { name: 'ORDER_AMOUNT', type: 'number' },
                { name: 'ORDER_TAX', type: 'number' },
                { name: 'ISSUE_AMOUNT', type: 'number' },
                { name: 'ORDER_UPRICE', type: 'number' },
                { name: 'TOTAL_AMOUNT', type: 'number' },
            ],
            autoLoad: false,
            proxy: {
                type: 'ajax',
                api: {
                    read: Ext.manifest.api_url + '/com/SA/WSA510/jvWSA513_02_LIST',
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

        // 매출구분
        cboStore_CreditCode: {
            autoLoad: true,
            proxy: {
                type: 'ajax',
                url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
                extraParams: {
                    CODE_ID1: '503',
                },
                reader: {
                    type: 'json',
                    rootProperty: 'data',
                },
            },
        },
    },
});
