Ext.define("iPlusERP.store.MA.WMA360.WMA363_01", {
    extend: "Ext.app.ViewModel",
    alias: "viewmodel.WMA363_01",

    stores: {
        store_01: {
            autoLoad: false,
            // remoteSort: true,
            // groupField: "INPUT_VC_NO",
            groupers: [
                {
                    property: "INPUT_VC_NO",
                    direction: "DESC", // or 'DESC'
                },
            ],
            sorters: [{ property: "INPUT_VC_NO", direction: "DESC" }],
            fields: [
                { name: "INPUT_VC_NO", type: "string" },
                { name: "REGMAN_NAME", type: "string" },
                { name: "ACCOUNT_DATE", type: "date", dateWriteFormat: "Ymd", dateReadFormat: "Ymd" },
                { name: "TOT_PRICE", type: "number" },
            ],
            proxy: {
                type: "ajax",
                api: {
                    // create: Ext.manifest.api_url + "/com/MA/WMA360/jvWMA363_01_IUD",
                    // update: Ext.manifest.api_url + "/com/MA/WMA360/jvWMA363_01_IUD",
                    // destroy: Ext.manifest.api_url + "/com/MA/WMA360/jvWMA363_01_IUD",
                    read: Ext.manifest.api_url + "/com/MA/WMA360/jvWMA363_MAIN_LIST",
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
                { name: "DELETE_FLAG", type: "bool" },
                { name: "SELECT_FLAG", type: "bool" },
                { name: "ACCOUNT_DATE", type: "date", dateWriteFormat: "Ymd", dateReadFormat: "Ymd" },
                { name: "SUM_QTY", type: "number" },
                { name: "SUM_PRICE", type: "number" },
                { name: "SETTLE_QTY", type: "number" },
                { name: "SETTLE_UNIT_QTY", type: "number" },
                { name: "INPUT_UPRICE", type: "number" },
                { name: "SETTLE_PRICE", type: "number" },
                { name: "VAT_PRICE", type: "number" },
                { name: "TOT_PRICE", type: "number" },
                { name: "INPUT_UNIT_QTY", type: "number" },
                { name: "INPUT_QTY", type: "number" },
                { name: "INPUT_UNIT_QTY", type: "number" },
            ],
            proxy: {
                type: "ajax",
                api: {
                    create: Ext.manifest.api_url + "/com/MA/WMA360/jvWMA363_02_IUD",
                    update: Ext.manifest.api_url + "/com/MA/WMA360/jvWMA363_02_IUD",
                    destroy: Ext.manifest.api_url + "/com/MA/WMA360/jvWMA363_02_IUD",
                    read: Ext.manifest.api_url + "/com/MA/WMA360/jvWMA363_DETAIL_LIST",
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
            fields: [
                { name: "DELETE_FLAG", type: "bool" },
                { name: "SELECT_FLAG", type: "bool" },
                { name: "ACCOUNT_DATE", type: "date", dateWriteFormat: "Ymd", dateReadFormat: "Ymd" },
                { name: "SUM_QTY", type: "number" },
                { name: "SUM_PRICE", type: "number" },
                { name: "SETTLE_UNIT_QTY", type: "number" },
                { name: "SETTLE_QTY", type: "number" },
                { name: "INPUT_UPRICE", type: "number" },
                { name: "SETTLE_PRICE", type: "number" },
                { name: "VAT_PRICE", type: "number" },
                { name: "TOT_PRICE", type: "number" },
                { name: "INPUT_UNIT_QTY", type: "number" },
                { name: "INPUT_QTY", type: "number" },
                { name: "INPUT_UNIT_QTY", type: "number" },
            ],
            proxy: {
                type: "ajax",
                api: {
                    create: Ext.manifest.api_url + "/com/MA/WMA360/jvWMA363_InputVc_Target_List",
                    update: Ext.manifest.api_url + "/com/MA/WMA360/jvWMA363_InputVc_Target_List",
                    destroy: Ext.manifest.api_url + "/com/MA/WMA360/jvWMA363_InputVc_Target_List",
                    read: Ext.manifest.api_url + "/com/MA/WMA360/jvWMA363_InputVc_Target_List",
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
            },
        },
        cboStore_InputRegType: {
            autoLoad: true,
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
        GridCboStore_OrderGBN: {
            // 발주구분
            autoLoad: false,
            proxy: {
                type: "ajax",
                url: Ext.manifest.api_url + "/com/CO/WCO310/jvWCO315_01_COMBO",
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
        storeCombo_VatInFlag: {
            autoLoad: true,
            proxy: {
                type: "ajax",
                url: Ext.manifest.api_url + "/com/common/jvStoreFunction_GetTCO101",
                extraParams: {
                    CODE_ID1: "531",
                },
                reader: {
                    type: "json",
                    rootProperty: "data",
                },
            },
        },
    },
});
