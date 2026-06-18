/***************************************************************************
 * 프로그램명 : 영업관리>수주관리>수주등록
 * 파  일  명 : WSA311_ST.js
 * 작  성  자 : 최종윤
 * 작  성  일 : 2018.12.28
 * 수정이력
 *    1. 2018.12.
 *       - 수정자   : 최종윤
 *       - 수정내역 :
 * 설      명 : 수주등록 화면 store
 ***************************************************************************/
Ext.define('iPlusERP.store.SA.WSA310.WSA311_ST', {
    extend: 'Ext.app.ViewModel',
    alias: 'viewmodel.WSA311',

    stores: {
        storeCombo_Unit: {
            autoLoad: true,
            proxy: {
                type: 'ajax',
                url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
                extraParams: {
                    CODE_ID1: '106',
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

        storeCombo_ShipGbn: {
            // 배송방법 그리드 콤보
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
        storeCombo_OrderMethod: {
            autoLoad: true,
            proxy: {
                type: 'ajax',
                url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
                extraParams: {
                    CODE_ID1: '506',
                },
                reader: {
                    type: 'json',
                    rootProperty: 'data',
                },
            },
        },
        storeCombo_VatFlag: {
            autoLoad: true,
            proxy: {
                type: 'ajax',
                url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
                extraParams: {
                    CODE_ID1: '537',
                },
                reader: {
                    type: 'json',
                    rootProperty: 'data',
                },
            },
        },
        storeCombo_VatGbn: {
            autoLoad: true,
            proxy: {
                type: 'ajax',
                url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
                extraParams: {
                    CODE_ID1: '534',
                },
                reader: {
                    type: 'json',
                    rootProperty: 'data',
                },
            },
        },
        storeCombo_VatInFlag: {
            autoLoad: true,
            proxy: {
                type: 'ajax',
                url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
                extraParams: {
                    CODE_ID1: '531',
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

        storeCombo_ViewGbn: {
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
        storeCombo_Currency: {
            // 외화통화
            autoLoad: true,
            proxy: {
                type: 'ajax',
                url: Ext.manifest.api_url + '/com/CO/WCO100/jvWCO110_01_LIST',
                extraParams: {
                    CUR_FLAG: '132',
                },
                reader: {
                    type: 'json',
                    rootProperty: 'data',
                },
            },
        },
        // 수주전체현황
        gridStore_MainList: {
            autoLoad: false,
            //type: 'tree',
            fields: [
                { name: 'PO_DATE', type: 'date', dateReadFormat: 'Ymd', dateWriteFormat: 'Ymd' },
                { name: 'SHIPMENT_DATE', type: 'date', dateReadFormat: 'Ymd', dateWriteFormat: 'Ymd' },
                { name: 'SHIPPING_PLAN_DATE', type: 'date', dateReadFormat: 'Ymd', dateWriteFormat: 'Ymd' },
                { name: 'OPTIME', type: 'date', dateReadFormat: 'YmdHi', dateWriteFormat: 'YmdHi' },
            ],
            proxy: {
                type: 'ajax',
                api: {
                    read: Ext.manifest.api_url + '/com/SA/WSA300/jvWSA311_08_LIST',
                },
                reader: {
                    type: 'json',
                    rootProperty: 'data',
                },
            },
        },
        gridStore_DetailList: {
            // 세부내역 스토어
            fields: [
                { name: 'CHECK_FLAG', type: 'bool' },
                { name: 'SELECT', type: 'bool' },
                { name: 'TAXBILL_FLAG', type: 'bool' },
                { name: 'ADD_ORDER_FLAG', type: 'bool' },
                { name: 'DIVIDED', type: 'bool' },
                { name: 'DELIVERY_DATE', type: 'date', dateWriteFormat: 'Ymd', dateReadFormat: 'Ymd' },
                { name: 'OPTIME', type: 'date', dateWriteFormat: 'YmdHi', dateReadFormat: 'YmdHi' },
                { name: 'ORDER_UNIT_QTY', type: 'float' },
                { name: 'BOXCAN_QTY', type: 'float' },
                { name: 'PALLETE_QTY', type: 'float' },
                { name: 'KG_QTY', type: 'float' },
                { name: 'ESTIMATE_PRICE', type: 'float' },
                { name: 'NEGO_AMOUNT', type: 'float' },
                { name: 'ORDER_UPRICE_QTY', type: 'float' },
                { name: 'ORDER_PRICE', type: 'float' },
                { name: 'ORDER_AMOUNT', type: 'float' },
                { name: 'VAT_AMOUNT', type: 'float' },
                { name: 'TOTAL_AMOUNT', type: 'float' },
                { name: 'ORDER_FOR_PRICE', type: 'float' },
                { name: 'ORDER_FOR_AMOUNT', type: 'float' },
                { name: 'ORDER_AMOUNT', type: 'float' },
                { name: 'striSAVE_TIME_STOCK_QTYng', type: 'float' },
                { name: 'SHIPPING_QTY', type: 'float' },
                { name: 'SHIP_ORDER_QTY', type: 'number' }, // 출고의뢰수량
                { name: 'SUB_ASSY_FLAG', type: 'bool' },
                { name: 'SHIPPLAN_FLAG', type: 'bool' },
                { name: 'PRODPLAN_FLAG', type: 'bool' },

                { name: 'SUM_COST', type: 'number' },
                { name: 'COST_RATE', type: 'number' },
                { name: 'LABOR_COST', type: 'number' },
                { name: 'LABOR_COST1', type: 'number' },
                { name: 'LABOR_COST2', type: 'number' },
                { name: 'STD_UPRICE', type: 'number' },
            ],
            autoLoad: false,
            proxy: {
                type: 'ajax',
                api: {
                    create: Ext.manifest.api_url + '/com/SA/WSA300/jvWSA311_02_IUD',
                    read: Ext.manifest.api_url + '/com/SA/WSA300/jvWSA311_03_LIST',
                    update: Ext.manifest.api_url + '/com/SA/WSA300/jvWSA311_02_IUD',
                    destroy: Ext.manifest.api_url + '/com/SA/WSA300/jvWSA311_02_DESTROY',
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
        getGridColumns: {
            autoLoad: false,
            proxy: {
                type: 'ajax',
                api: {
                    read: Ext.manifest.api_url + '/com/common/jvGrid_Columns_LIST',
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
        gridStore_OrderHistory: {
            //수주이력 내역스토어
            fields: [{ name: 'CHECK_FLAG', type: 'bool' }],
            autoLoad: false,
            proxy: {
                type: 'ajax',
                api: {
                    read: Ext.manifest.api_url + '/com/SA/WSA300/jvWSA311_04_LIST',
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
        gridStore_FileList: {
            //수주이력 내역스토어
            //			fields : [
            //				{name : 'CHECK_FLAG', type : 'bool' },
            //			],
            autoLoad: false,
            proxy: {
                type: 'ajax',
                api: {
                    read: Ext.manifest.api_url + '/com/SA/WSA300/jvWSA311_06_LIST',
                    destroy: Ext.manifest.api_url + '/com/SA/WSA300/jvWSA311_05_IUD',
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
        gridStore_TaxPlan: {
            // 계산서 발행예정
            fields: [
                { name: 'TAX_PLAN_DATE', type: 'date', dateWriteFormat: 'Ymd', dateReadFormat: 'Ymd' },
                { name: 'TAX_PLAN_AMOUNT', type: 'float' },
            ],
            autoLoad: false,
            proxy: {
                type: 'ajax',
                api: {
                    create: Ext.manifest.api_url + '/com/SA/WSA300/jvWSA311_13_IUD',
                    read: Ext.manifest.api_url + '/com/SA/WSA300/jvWSA311_13_LIST',
                    update: Ext.manifest.api_url + '/com/SA/WSA300/jvWSA311_13_IUD',
                    destroy: Ext.manifest.api_url + '/com/SA/WSA300/jvWSA311_13_IUD',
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
            data: [
                { TAX_PLAN_DATE: null, TAX_PLAN_AMOUNT: 0, TAX_PLAN_BIGO: '' },
                { TAX_PLAN_DATE: null, TAX_PLAN_AMOUNT: 0, TAX_PLAN_BIGO: '' },
                { TAX_PLAN_DATE: null, TAX_PLAN_AMOUNT: 0, TAX_PLAN_BIGO: '' },
            ],
        },
        SalesChargeStore: {
            //영업담당자 스토어
            //			fields : [
            //				{name : 'CHECK_FLAG', type : 'bool' },
            //			],
            autoLoad: false,
            proxy: {
                type: 'ajax',
                api: {
                    read: Ext.manifest.api_url + '/com/SA/WSA300/jvWSA311_10_LIST',
                },
                reader: {
                    type: 'json',
                    rootProperty: 'data',
                },
            },
        },
        EmptyStore: {
            // 통보사원리스트 store
            autoLoad: false,
            proxy: {
                type: 'ajax',
                api: {
                    read: Ext.manifest.api_url + '/com/CO/WCO100/jvWCO109_02_LIST',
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
        HStore: {
            // 통보이력관리 store
            autoLoad: false,
            proxy: {
                type: 'ajax',
                api: {
                    create: Ext.manifest.api_url + '/com/SA/WSA300/jvWSA311_13_IUD',
                    //					read: Ext.manifest.api_url + '/com/SA/WSA300/jvWSA311_13_LIST',
                    update: Ext.manifest.api_url + '/com/SA/WSA300/jvWSA311_13_IUD',
                    destroy: Ext.manifest.api_url + '/com/SA/WSA300/jvWSA311_13_IUD',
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
        cboStore_Expansion: {
            data: [
                { CODE_ID: false, CODE_NAME: '미확장' },
                { CODE_ID: true, CODE_NAME: '확장' },
            ],
        },
        store_Currency: {
            // 환율정보
            autoLoad: false,
            proxy: {
                type: 'ajax',
                url: Ext.manifest.api_url + '/com/SA/WSA300/jvWSA311_GET_CURRENCY_RATE',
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
        cboStore_GBN1: {
            // 대분류
            autoLoad: true,
            proxy: {
                type: 'ajax',
                url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
                extraParams: {
                    CODE_ID1: '520',
                },
                reader: {
                    type: 'json',
                    rootProperty: 'data',
                },
            },
        },
        cboStore_GBN2: {
            // 중분류
            autoLoad: true,
            proxy: {
                type: 'ajax',
                url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
                extraParams: {
                    CODE_ID1: '521',
                },
                reader: {
                    type: 'json',
                    rootProperty: 'data',
                },
            },
        },
        cboStore_GBN3: {
            // 소분류
            autoLoad: true,
            proxy: {
                type: 'ajax',
                url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
                extraParams: {
                    CODE_ID1: '522',
                },
                reader: {
                    type: 'json',
                    rootProperty: 'data',
                },
            },
        },
        cboStore_GBN4: {
            // 대분류
            autoLoad: true,
            proxy: {
                type: 'ajax',
                url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
                extraParams: {
                    CODE_ID1: '520',
                },
                reader: {
                    type: 'json',
                    rootProperty: 'data',
                },
            },
        },
        cboStore_GBN5: {
            // 중분류
            autoLoad: true,
            proxy: {
                type: 'ajax',
                url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
                extraParams: {
                    CODE_ID1: '521',
                },
                reader: {
                    type: 'json',
                    rootProperty: 'data',
                },
            },
        },
        cboStore_GBN6: {
            // 소분류
            autoLoad: true,
            proxy: {
                type: 'ajax',
                url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
                extraParams: {
                    CODE_ID1: '522',
                },
                reader: {
                    type: 'json',
                    rootProperty: 'data',
                },
            },
        },

        // Consignee => 영업정보 - 업종 (cbo)
        cboStoreCustItemcode: {
            autoLoad: true,
            proxy: {
                type: 'ajax',
                api: {
                    read: Ext.manifest.api_url + '/com/SA/WSA300/jvWSA312_01_COMBO_LIST2',
                },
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
            ],
        },
    },
});
