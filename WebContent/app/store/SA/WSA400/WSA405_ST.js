/***************************************************************************
 * 프로그램명 : 영업관리 > 출고관리 > 출하처리등록[거래명세서 발행]
 * 파  일  명 : WSA405_ST.js
 * 작  성  자 : 
 * 작  성  일 : 
 * 수정이력 
 *    1.
 *       - 수정자   : 
 *       - 수정내역 : 

 * 설      명 : 출고처리등록[거래명세서 발행] store
 ***************************************************************************/
Ext.define('iPlusERP.store.SA.WSA400.WSA405_ST', {
    extend: 'Ext.app.ViewModel',
    alias: 'viewmodel.WSA405_ST',

    stores: {
        gridStore_OutExe1: {
            autoLoad: false,
            // remoteSort: false,
            // grouper: {
            //     groupFn: function (item) {
            //         return Ext.util.Format.date(item.get('M_ORDER_DATE'), 'Y/m/d') + ' ' + item.get('M_CUSTOMER_NAME');
            //     },
            // },
            fields: [
                { name: 'SELECT', type: 'bool' },
                { name: 'PRINT', type: 'bool' },
                { name: 'VAT_INC_FLAG', type: 'bool' },
                { name: 'PRINT_TIME', type: 'date', dateReadFormat: 'YmdHi', dateWriteFormat: 'YmdHi' },
                { name: 'SHIPPING_DATE', type: 'date', dateReadFormat: 'Ymd', dateWriteFormat: 'Ymd' },
                { name: 'ORDER_DATE', type: 'date', dateReadFormat: 'Ymd', dateWriteFormat: 'Ymd' },
                { name: 'CHECK_FLAG', type: 'bool' },
                { name: 'ESTIMATE_PRICE', type: 'number' },
                { name: 'NEGO_AMOUNT', type: 'number' },
                { name: 'ORDER_UPRICE_QTY', type: 'number' },
                { name: 'ORDER_PRICE', type: 'number' },
                { name: 'ORDER_AMOUNT', type: 'number' },
                { name: 'VAT_AMOUNT', type: 'number' },
                { name: 'TOTAL_AMOUNT', type: 'number' },
                { name: 'ORDER_FOR_PRICE', type: 'number' },
                { name: 'ORDER_FOR_AMOUNT', type: 'number' },
                { name: 'ORDER_UNIT_QTY', type: 'number' },
                { name: 'SHIP_UNIT_QTY', type: 'number' },
                { name: 'SHIPPING_QTY', type: 'number' },
                { name: 'SHIPPING_AMOUNT', type: 'number' },
                { name: 'SHIPPING_TAX_AMOUNT', type: 'number' },
                { name: 'SHIPPING_TOTAMOUNT', type: 'number' },
                { name: 'PRINT_TIME_FLAG', type: 'bool' },
                {
                    name: 'KI_SHIPPING_QTY',
                    type: 'number',
                },
                { name: 'M_ORDER_DATE', type: 'date', dateReadFormat: 'Ymd', dateWriteFormat: 'Ymd' },
                { name: 'SHIPPLAN_DATE', type: 'date', dateReadFormat: 'Ymd', dateWriteFormat: 'Ymd' },
                { name: 'DELIVERY_DATE', type: 'date', dateReadFormat: 'Ymd', dateWriteFormat: 'Ymd' },
                // { name: 'SHIPPING_DATE', type: 'date', dateReadFormat: 'Ymd', dateWriteFormat: 'Ymd' },
                { name: 'PO_DATE', type: 'date', dateReadFormat: 'Ymd', dateWriteFormat: 'Ymd' },
                { name: 'LEAVE_DATE', type: 'date', dateReadFormat: 'Ymd', dateWriteFormat: 'Ymd' },
                { name: 'OPTIME2', type: 'date', dateReadFormat: 'YmdHi', dateWriteFormat: 'YmdHi' },
            ],
            proxy: {
                type: 'ajax',
                api: {
                    create: Ext.manifest.api_url + '/com/SA/WSA400/jvWSA404_01_IUD',
                    read: Ext.manifest.api_url + '/com/SA/WSA400/jvWSA404_03_LIST',
                    // read: Ext.manifest.api_url + '/com/SA/WSA400/jvWSA404_01_LIST',
                    update: Ext.manifest.api_url + '/com/SA/WSA400/jvWSA404_01_IUD',
                    destroy: Ext.manifest.api_url + '/com/SA/WSA400/jvWSA404_01_IUD',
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
        gridStore_OutExe2: {
            autoLoad: false,
            fields: [
                { name: 'SELECT', type: 'bool' },
                { name: 'DELETE', type: 'bool' },
                { name: 'ESTIMATE_PRICE', type: 'number' },
                { name: 'NEGO_AMOUNT', type: 'number' },
                { name: 'ORDER_UPRICE_QTY', type: 'number' },
                { name: 'ORDER_PRICE', type: 'number' },
                { name: 'ORDER_AMOUNT', type: 'number' },
                { name: 'VAT_AMOUNT', type: 'number' },
                { name: 'TOTAL_AMOUNT', type: 'number' },
                { name: 'ORDER_FOR_PRICE', type: 'number' },
                { name: 'ORDER_FOR_AMOUNT', type: 'number' },
                { name: 'ORDER_UNIT_QTY', type: 'number' },
                { name: 'SHIP_UNIT_QTY', type: 'number' },
                { name: 'SHIPPING_QTY', type: 'number' },
                { name: 'STOCK_QTY', type: 'number' },
                { name: 'SHIPPING_UPRICE', type: 'number' },
                { name: 'SHIPPING_TAX_AMOUNT', type: 'number' },
                { name: 'SHIPPING_UPRICE', type: 'number' },
                { name: 'SHIPPING_AMOUNT', type: 'number' },
                { name: 'SHIPPING_TOTAMOUNT', type: 'number' },
                { name: 'TAXBILL_FLAG', type: 'bool' },
                { name: 'BATCH_FLAG', type: 'boolean' },
                { name: 'VAT_INC_FLAG', type: 'bool' },
                { name: 'PRINT_TIME_FLAG', type: 'bool' },
                { name: 'M_ORDER_DATE', type: 'date', dateReadFormat: 'Ymd', dateWriteFormat: 'Ymd' },

                {
                    name: 'KI_SHIPPING_QTY',
                    type: 'number',
                },
                { name: 'M_ORDER_DATE', type: 'date', dateReadFormat: 'Ymd', dateWriteFormat: 'Ymd' },
                { name: 'SHIPPLAN_DATE', type: 'date', dateReadFormat: 'Ymd', dateWriteFormat: 'Ymd' },
                // { name: 'SHIPPING_DATE', type: 'date', dateReadFormat: 'Ymd', dateWriteFormat: 'Ymd' },
                { name: 'DELIVERY_DATE', type: 'date', dateReadFormat: 'Ymd', dateWriteFormat: 'Ymd' },
                { name: 'PO_DATE', type: 'date', dateReadFormat: 'Ymd', dateWriteFormat: 'Ymd' },
                { name: 'PRINT_TIME', type: 'date', dateReadFormat: 'YmdHi', dateWriteFormat: 'YmdHi' },
                { name: 'OPTIME2', type: 'date', dateReadFormat: 'YmdHi', dateWriteFormat: 'YmdHi' },
            ],
            proxy: {
                type: 'ajax',
                api: {
                    create: Ext.manifest.api_url + '/com/SA/WSA400/jvWSA404_02_IUD',
                    read: Ext.manifest.api_url + '/com/SA/WSA400/jvWSA404_02_LIST',
                    update: Ext.manifest.api_url + '/com/SA/WSA400/jvWSA404_02_IUD',
                    destroy: Ext.manifest.api_url + '/com/SA/WSA400/jvWSA404_02_IUD',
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
        gridStore_OutExe3: {
            autoLoad: false,
            remoteSort: false,
            grouper: {
                groupFn: function (item) {
                    return Ext.util.Format.date(item.get('M_ORDER_DATE'), 'Y-m-d') + ' ' + item.get('M_CUSTOMER_NAME');
                },
            },
            fields: [
                { name: 'SELECT', type: 'bool' },
                { name: 'ESTIMATE_PRICE', type: 'number' },
                { name: 'NEGO_AMOUNT', type: 'number' },
                { name: 'ORDER_UPRICE_QTY', type: 'number' },
                { name: 'ORDER_PRICE', type: 'number' },
                { name: 'ORDER_AMOUNT', type: 'number' },
                { name: 'VAT_AMOUNT', type: 'number' },
                { name: 'TOTAL_AMOUNT', type: 'number' },
                { name: 'ORDER_FOR_PRICE', type: 'number' },
                { name: 'ORDER_FOR_AMOUNT', type: 'number' },
                { name: 'ORDER_UNIT_QTY', type: 'number' },
                { name: 'SHIP_UNIT_QTY', type: 'number' },
                { name: 'PRINT_TIME_FLAG', type: 'bool' },
                { name: 'VAT_INC_FLAG', type: 'bool' },
                {
                    name: 'KI_SHIPPING_QTY',
                    type: 'number',
                },
                { name: 'M_ORDER_DATE', type: 'date', dateReadFormat: 'Ymd', dateWriteFormat: 'Ymd' },
                { name: 'SHIPPLAN_DATE', type: 'date', dateReadFormat: 'Ymd', dateWriteFormat: 'Ymd' },
                { name: 'DELIVERY_DATE', type: 'date', dateReadFormat: 'Ymd', dateWriteFormat: 'Ymd' },
                { name: 'PO_DATE', type: 'date', dateReadFormat: 'Ymd', dateWriteFormat: 'Ymd' },
                { name: 'SHIPPING_DATE', type: 'date', dateReadFormat: 'Ymd', dateWriteFormat: 'Ymd' },
                { name: 'PRINT_TIME', type: 'date', dateReadFormat: 'YmdHi', dateWriteFormat: 'YmdHi' },
                { name: 'OPTIME2', type: 'date', dateReadFormat: 'YmdHi', dateWriteFormat: 'YmdHi' },
            ],
            proxy: {
                type: 'ajax',
                api: {
                    create: Ext.manifest.api_url + '/com/SA/WSA400/jvWSA404_03_IUD',
                    read: Ext.manifest.api_url + '/com/SA/WSA400/jvWSA404_03_LIST',
                    update: Ext.manifest.api_url + '/com/SA/WSA400/jvWSA404_03_IUD',
                    destroy: Ext.manifest.api_url + '/com/SA/WSA400/jvWSA404_03_IUD',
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
        formStore_OutExe: {
            autoLoad: false,
            fields: [
                { name: 'SELECT', type: 'bool' },
                { name: 'ESTIMATE_PRICE', type: 'number' },
                { name: 'NEGO_AMOUNT', type: 'number' },
                { name: 'ORDER_UPRICE_QTY', type: 'number' },
                { name: 'ORDER_PRICE', type: 'number' },
                { name: 'ORDER_AMOUNT', type: 'number' },
                { name: 'VAT_AMOUNT', type: 'number' },
                { name: 'TOTAL_AMOUNT', type: 'number' },
                { name: 'ORDER_FOR_PRICE', type: 'number' },
                { name: 'ORDER_FOR_AMOUNT', type: 'number' },
                { name: 'ORDER_UNIT_QTY', type: 'number' },
                { name: 'SHIP_UNIT_QTY', type: 'number' },
                { name: 'VAT_INC_FLAG', type: 'bool' },
                { name: 'PRINT_TIME_FLAG', type: 'bool' },
                {
                    name: 'KI_SHIPPING_QTY',
                    type: 'number',
                },
                { name: 'M_ORDER_DATE', type: 'date', dateReadFormat: 'Ymd', dateWriteFormat: 'Ymd' },
                { name: 'SHIPPLAN_DATE', type: 'date', dateReadFormat: 'Ymd', dateWriteFormat: 'Ymd' },
                { name: 'SHIPPING_DATE', type: 'date', dateReadFormat: 'Ymd', dateWriteFormat: 'Ymd' },
                { name: 'DELIVERY_DATE', type: 'date', dateReadFormat: 'Ymd', dateWriteFormat: 'Ymd' },
                { name: 'PO_DATE', type: 'date', dateReadFormat: 'Ymd', dateWriteFormat: 'Ymd' },
                { name: 'PRINT_TIME', type: 'date', dateReadFormat: 'YmdHi', dateWriteFormat: 'YmdHi' },
                { name: 'OPTIME2', type: 'date', dateReadFormat: 'YmdHi', dateWriteFormat: 'YmdHi' },
            ],
            proxy: {
                type: 'ajax',
                api: {
                    create: Ext.manifest.api_url + '/com/SA/WSA400/jvWSA404_02_IUD',
                    read: Ext.manifest.api_url + '/com/SA/WSA400/jvWSA404_02_LIST',
                    update: Ext.manifest.api_url + '/com/SA/WSA400/jvWSA404_02_IUD',
                    destroy: Ext.manifest.api_url + '/com/SA/WSA400/jvWSA404_02_IUD',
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
        storeCombo_02: {
            // 배송방법 콤보
            autoLoad: true,
            proxy: {
                type: 'ajax',
                url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
                extraParams: {
                    CODE_ID1: '509',
                },
                reader: {
                    type: 'json',
                    rootProperty: 'data',
                },
            },
        },
        storeCombo_03: {
            // 생산팀
            autoLoad: true,
            proxy: {
                type: 'ajax',
                url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
                extraParams: {
                    CODE_ID1: '134',
                },
                reader: {
                    type: 'json',
                    rootProperty: 'data',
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
        storeCombo_OrderGbn2: {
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
        store_ClosingDate: {
            autoLoad: false,
            proxy: {
                type: 'ajax',
                api: {
                    read: Ext.manifest.api_url + '/com/common/jvStoreFunction_InOutClose',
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
            },
        },

        storeShippingNo: {
            autoLoad: false,
            fields: [
                { name: 'SHIPPING_DATE', type: 'date', dateReadFormat: 'Ymd' },
                { name: 'ORDER_DATE', type: 'date', dateReadFormat: 'Ymd' },
                { name: 'DIVIDED', type: 'bool' },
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
                { name: 'BATCH_FLAG', type: 'boolean' },
                { name: 'OPTIME2', type: 'date', dateReadFormat: 'YmdHi', dateWriteFormat: 'YmdHi' },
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

        // form => 수주구분 (cbo), 선택사항_수주구분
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
