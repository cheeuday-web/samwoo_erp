Ext.define('iPlusERP.store.SA.WSA410.WSA414_ST', {
    extend: 'Ext.app.ViewModel',
    alias: 'viewmodel.WSA414_ST',
    stores: {
        gridStore_OutExe3: {
            autoLoad: false,
            // remoteSort: false,
            // grouper: {
            // 	groupFn: function(item) {
            // 		return Ext.util.Format.date(item.get('M_ORDER_DATE'), 'Y-m-d') + ' ' + item.get('M_CUSTOMER_NAME')
            // 	}
            // },
            fields: [
                { name: 'SELECT', type: 'bool' },
                { name: 'PRINT', type: 'bool' },
                { name: 'DIVIDED', type: 'bool' },
                { name: 'VAT_INC_FLAG', type: 'bool' },

                { name: 'PRINT_TIME_FLAG', type: 'bool' },
                { name: 'ESTIMATE_PRICE', type: 'float' },
                { name: 'NEGO_AMOUNT', type: 'float' },
                { name: 'ORDER_UPRICE_QTY', type: 'float' },
                { name: 'ORDER_PRICE', type: 'float' },
                { name: 'ORDER_AMOUNT', type: 'float' },
                { name: 'VAT_AMOUNT', type: 'float' },
                { name: 'TOTAL_AMOUNT', type: 'float' },
                { name: 'ORDER_FOR_PRICE', type: 'float' },
                { name: 'ORDER_FOR_AMOUNT', type: 'float' },
                { name: 'ORDER_UNIT_QTY', type: 'number' },
                { name: 'SHIP_UNIT_QTY', type: 'float' },
                { name: 'SHIPPING_QTY', type: 'float' },
                { name: 'ORDER_DATE', type: 'date', dateReadFormat: 'Ymd', dateWriteFormat: 'Ymd' },
                { name: 'SHIPPLAN_DATE', type: 'date', dateReadFormat: 'Ymd', dateWriteFormat: 'Ymd' },
                { name: 'DELIVERY_DATE', type: 'date', dateReadFormat: 'Ymd', dateWriteFormat: 'Ymd' },
                { name: 'PO_DATE', type: 'date', dateReadFormat: 'Ymd', dateWriteFormat: 'Ymd' },
                { name: 'SHIPPING_DATE', type: 'date', dateReadFormat: 'Ymd', dateWriteFormat: 'Ymd' },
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
            autoLoad: false,
            proxy: {
                type: 'ajax',
                api: {
                    read: Ext.manifest.api_url + '/com/common/jvStoreCombo_TCO101',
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
        cboStoreOrderStatus: {
            data: [
                { CODE_ID: '0', CODE_NAME: '미정' },
                { CODE_ID: '1', CODE_NAME: '확정' },
                { CODE_ID: '2', CODE_NAME: '취소' },
            ],
        },

        // form => 수주구분 (cbo)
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
