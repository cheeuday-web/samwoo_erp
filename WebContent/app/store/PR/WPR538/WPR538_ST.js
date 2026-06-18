/***************************************************************************
 * 프로그램명 : 생산관리 > 생산실적관리 > 수주 출고진행현황
 * 파  일  명 : WPR538_ST
 * 작  성  자 : 김유진
 * 작  성  일 : 2024.12.12
 * 수정이력 
 *    1. 
 *       - 수정자   : 
 *       - 수정내역 : 

 * 설      명 : 수주 출고 진행현황 store
 ***************************************************************************/
Ext.define('iPlusERP.store.SA.WSA320.WPR538_ST', {
    extend: 'Ext.app.ViewModel',
    alias: 'viewmodel.WPR538',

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
                { name: 'ORDER_DATE', 			type: 'date', dateReadFormat: 'Ymd', dateWriteFormat: 'Ymd' },
                { name: 'OLD_DELIVERY_DATE', 	type: 'date', dateReadFormat: 'Ymd', dateWriteFormat: 'Ymd' },
                { name: 'DELIVERY_DATE', 		type: 'date', dateReadFormat: 'Ymd', dateWriteFormat: 'Ymd' },
                { name: 'OPTIME', 				type: 'date', dateReadFormat: 'YmdHi', dateWriteFormat: 'YmdHi' },
                { name: 'SHIP_REQ_DATE', 		type: 'date', dateReadFormat: 'Ymd', dateWriteFormat: 'Ymd' },
                { name: 'SHIPPING_DATE', 		type: 'date', dateReadFormat: 'Ymd', dateWriteFormat: 'Ymd' },
                { name: 'PO_DATE',				type: 'date', dateReadFormat: 'Ymd', dateWriteFormat: 'Ymd' },
                { name: 'PROD_PLAN_END_DATE', 	type: 'date', dateReadFormat: 'Ymd', dateWriteFormat: 'Ymd' },
                { name: 'PROD_PLAN_END_DATE2',  type: 'date', dateReadFormat: 'Ymd', dateWriteFormat: 'Ymd' },
                { name: 'ESTIMATE_PRICE', type: 'float' },
                { name: 'NEGO_AMOUNT', type: 'float' },
                { name: 'ORDER_UNIT_QTY', type: 'float' },
                { name: 'BOXCAN_QTY', type: 'float' },
                { name: 'PALLETE_QTY', type: 'float' },
                { name: 'KG_QTY', type: 'float' },
                { name: 'ORDER_UPRICE_QTY', type: 'float' },
                { name: 'ORDER_PRICE', type: 'float' },
                { name: 'ORDER_AMOUNT', type: 'float' },
                { name: 'ORDER_FOR_PRICE', type: 'float' },
                { name: 'ORDER_FOR_AMOUNT', type: 'float' },
                { name: 'VAT_AMOUNT', type: 'float' },
                { name: 'TOTAL_AMOUNT', type: 'float' },
                { name: 'striSAVE_TIME_STOCK_QTYng', type: 'float' },
                { name: 'SHIPPING_QTY', type: 'float' },
                { name: 'ORDER_UNIT_QTY', type: 'number' },
                { name: 'DIVIDED', type: 'bool' },
                { name: 'SELECT', type: 'bool' },
                { name: 'CHANGE_CNT', type: 'number' }, // 변경차수
                { name: 'ORDER_QTY', type: 'number' },
                { name: 'SHIP_ORDER_QTY', type: 'number' },
                { name: 'UN_SHIP_ORDER_QTY', type: 'number' },
                { name: 'SHIPPING_QTY', type: 'number' },
                { name: 'UN_SHIPPING_QTY', type: 'number' },
                { name: 'AC_SHIP_ORDER_QTY', type: 'number' },
                { name: 'UN_SHIPPING_AMOUNT', type: 'number' },
                { name: 'AC_SHIP_ORDER_AMOUNT', type: 'number' },
                { name: 'NOW_QTY1', type: 'number' },
                { name: 'NOW_QTY2', type: 'number' },
                { name: 'NOW_QTY3', type: 'number' },
            ],
            autoLoad: false,
            proxy: {
                type: 'ajax',
                api: {
                    read: Ext.manifest.api_url + '/com/PR/WPR530/jvWPR538_01_LIST',
                },
                reader: {
                    type: 'json',
                    rootProperty: 'data',
                },
                writer: {
                    type: 'json',
                    writeAllFields: true,
                    encode: true,
                    rootProperty: 'data',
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

        // 선택사항 => 출고상태 cbo
        cboStoreShipGbn: {
            data: [
                { CODE_ID: '0', CODE_NAME: '전체' },
                { CODE_ID: '1', CODE_NAME: '출고미완료' },
                { CODE_ID: '2', CODE_NAME: '출고완료' },
            ],
        },

        // 선택사항 => 수주상태 cbo
        cboStoreOrderStatus: {
            data: [
                { CODE_ID: '0', CODE_NAME: '미정' },
                { CODE_ID: '1', CODE_NAME: '확정' },
                { CODE_ID: '2', CODE_NAME: '취소' },
            ],
        },

        // 선택사항 => 수주상태 cbo
        cboStore_Result: {
            data: [
                // { id: 'OK', title: '해결', color: 'blue' },
                // { id: 'NO', title: '이슈', color: 'red' },
                // { id: 'ORIGIN', title: '문제없음', color: '' },
                { id: '1', title: '해결', color: 'blue' },
                { id: '2', title: '이슈', color: 'red' },
                { id: '3', title: '문제없음', color: '' },
            ],
        },
    },
});
