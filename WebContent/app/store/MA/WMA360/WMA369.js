Ext.define("iPlusERP.store.MA.WMA360.WMA369", {
    extend: "Ext.app.ViewModel",
    alias: "viewmodel.WMA369",

    stores: {
        store_01: {
            autoLoad: false,
            fields: [
                { name: "ACCOUNT_DATE", type: "date", dateWriteFormat: "Ymd", dateReadFormat: "Ymd" },
                { name: "INPUT_DATE", type: "date", dateWriteFormat: "Ymd", dateReadFormat: "Ymd" },
                { name: "SETTLE_TOTAL_AMT", type: "number" },
                { name: "SETTLE_UNIT_QTY", type: "number" },
                { name: "SETTLE_QTY", type: "number" },
                { name: "INPUT_UPRICE", type: "number" },
                { name: "SETTLE_PRICE", type: "number" },
                { name: "VAT_PRICE", type: "number" },
                { name: "SETTLE_TOTAL_AMT", type: "number" },
                { name: "TOT_PRICE", type: "number" },
            ],
            proxy: {
                type: "ajax",
                api: {
                    read: Ext.manifest.api_url + "/com/MA/WMA360/jvWMA369_01_LIST",
                },
                reader: {
                    type: "json",
                    rootProperty: "data",
                },
                writer: {
                    type: "json",
                    //그리드 row의 모든값 전송
                    writeAllFields: true,
                    //필수속성값
                    encode: true,
                    //server (request param id)
                    rootProperty: "data",
                },
                //DB와 JAVA Servlet에서 오류 발생시 오류 메세지 처리----------------------------------------
                listeners: {
                    exception: function (proxy, response, operation) {
                        var obj = Ext.JSON.decode(response.responseText);
                        Ext.MessageBox.show({
                            title: "에러",
                            msg: obj.message,
                            icon: Ext.MessageBox.ERROR,
                            buttons: Ext.Msg.OK,
                        });
                    },
                },
            },
        },
        store_02: {
            autoLoad: false,
            fields: [
                { name: "TOT_PRICE", type: "number" },
                { name: "SELECT", type: "bool" },
            ],
            proxy: {
                type: "ajax",
                api: {
                    read: Ext.manifest.api_url + "/com/MA/WMA360/jvWMA369_02_LIST",
                },
                reader: {
                    type: "json",
                    rootProperty: "data",
                },
                writer: {
                    type: "json",
                    //그리드 row의 모든값 전송
                    writeAllFields: true,
                    //필수속성값
                    encode: true,
                    //server (request param id)
                    rootProperty: "data",
                },
                //DB와 JAVA Servlet에서 오류 발생시 오류 메세지 처리----------------------------------------
                listeners: {
                    exception: function (proxy, response, operation) {
                        var obj = Ext.JSON.decode(response.responseText);
                        Ext.MessageBox.show({
                            title: "에러",
                            msg: obj.message,
                            icon: Ext.MessageBox.ERROR,
                            buttons: Ext.Msg.OK,
                        });
                    },
                },
            },
        },
        store_03: {
            autoLoad: false,
            groupField: "CUSTOMER_NAME",
            fields: [
                { name: "INPUT_AMT", type: "number" },
                { name: "INPUT_VAT_AMT", type: "number" },
                { name: "INPUT_TOTAL_AMT", type: "number" },
                { name: "SETTLE_UNIT_QTY", type: "number" },
                { name: "SETTLE_QTY", type: "number" },
                { name: "INPUT_UPRICE", type: "number" },
                { name: "VAT_PRICE", type: "number" },
                { name: "SETTLE_TOTAL_AMT", type: "number" },
                { name: "SETTLE_PRICE", type: "number" },
                { name: "TOT_PRICE", type: "number" },
                { name: "ACCOUNT_DATE", type: "date", dateWriteFormat: "Ymd", dateReadFormat: "Ymd" },
            ],
            proxy: {
                type: "ajax",
                api: {
                    read: Ext.manifest.api_url + "/com/MA/WMA360/jvWMA369_03_LIST",
                },
                reader: {
                    type: "json",
                    rootProperty: "data",
                },
                writer: {
                    type: "json",
                    //그리드 row의 모든값 전송
                    writeAllFields: true,
                    //필수속성값
                    encode: true,
                    //server (request param id)
                    rootProperty: "data",
                },
                //DB와 JAVA Servlet에서 오류 발생시 오류 메세지 처리----------------------------------------
                listeners: {
                    exception: function (proxy, response, operation) {
                        var obj = Ext.JSON.decode(response.responseText);
                        Ext.MessageBox.show({
                            title: "에러",
                            msg: obj.message,
                            icon: Ext.MessageBox.ERROR,
                            buttons: Ext.Msg.OK,
                        });
                    },
                },
            },
        },
        cboStore_FakeRegType: {
            autoLoad: false,
            proxy: {
                type: "ajax",
                api: {
                    read: Ext.manifest.api_url + "/com/common/jvStoreFunction_GetTCO101",
                },
                reader: {
                    type: "json",
                    rootProperty: "data",
                },
                writer: {
                    type: "json",
                    writeAllFields: true,
                    encode: true,
                    rootProperty: "data",
                },
            },
        },
        panelStore_MaterialFlag: {
            autoLoad: false,
            proxy: {
                type: "ajax",
                url: Ext.manifest.api_url + "/com/CO/WCO300/jvWCO302_01_COMBO",
                reader: {
                    type: "json",
                    rootProperty: "data",
                },
                writer: {
                    type: "json",
                    writeAllFields: true,
                    encode: true,
                    rootProperty: "data",
                },
            },
        },
        panelStore_WareHouse: {
            autoLoad: true,
            proxy: {
                type: "ajax",
                url: Ext.manifest.api_url + "/com/common/jvStoreFunction_GetWareHouse",
                reader: {
                    type: "json",
                    rootProperty: "data",
                },
                writer: {
                    type: "json",
                    writeAllFields: true,
                    encode: true,
                    rootProperty: "data",
                },
            },
        },
        storeCombo_Plant: {
            autoLoad: true,
            proxy: {
                type: "ajax",
                url: Ext.manifest.api_url + "/com/common/jvStoreFunction_GetTCO101",
                extraParams: {
                    SYS_ID: window.localStorage.getItem("sysId"),
                    LANG_CD: window.localStorage.getItem("lang"),
                    CODE_ID1: "132",
                },
                reader: {
                    type: "json",
                    rootProperty: "data",
                },
                listeners: {
                    load: function (store, records, successful, operation, eOpts) {
                        if (successful) {
                            // ✅ 임의 값 추가
                            store.insert(0, {
                                CODE_ID2: "999",
                                CODE_NAME_FULL: "전체",
                            });
                        }
                    },
                },
            },
        },
        cboStore_InputGbn: {
            data: [
                { CODE_ID: 0, CODE_NAME: "정상발주" },
                { CODE_ID: 1, CODE_NAME: "기타입고" },
                { CODE_ID: 2, CODE_NAME: "전체" },
            ],
        },

        panelStore_WareHouse01: {
            autoLoad: true,
            proxy: {
                type: "ajax",
                url: Ext.manifest.api_url + "/com/common/jvStoreFunction_GetWareHouse",
                reader: {
                    type: "json",
                    rootProperty: "data",
                },
                writer: {
                    type: "json",
                    writeAllFields: true,
                    encode: true,
                    rootProperty: "data",
                },
            },
        },
        storeCombo_Plant01: {
            autoLoad: true,
            proxy: {
                type: "ajax",
                url: Ext.manifest.api_url + "/com/common/jvStoreFunction_GetTCO101",
                extraParams: {
                    SYS_ID: window.localStorage.getItem("sysId"),
                    LANG_CD: window.localStorage.getItem("lang"),
                    CODE_ID1: "132",
                },
                reader: {
                    type: "json",
                    rootProperty: "data",
                },
                listeners: {
                    load: function (store, records, successful, operation, eOpts) {
                        if (successful) {
                            // ✅ 임의 값 추가
                            store.insert(0, {
                                CODE_ID2: "999",
                                CODE_NAME_FULL: "전체",
                            });
                        }
                    },
                },
            },
        },
        cboStore_InputGbn01: {
            data: [
                { CODE_ID: 0, CODE_NAME: "정상발주" },
                { CODE_ID: 1, CODE_NAME: "기타입고" },
                { CODE_ID: 2, CODE_NAME: "전체" },
            ],
        },
    },
});
