Ext.define("iPlusERP.store.MA.WMA530.WMA537_ST", {
    extend: "Ext.app.ViewModel",
    alias: "viewmodel.WMA537_ST",
    stores: {
        store_01: {
            autoLoad: false,
            remoteSort: false,
            grouper: {
                groupFn: function (item) {
                    return Ext.util.Format.date(item.get("M_ORDER_DATE"), "Y-m-d") + " " + item.get("M_CUSTOMER_NAME");
                },
            },
            fields: [
                { name: "SELECT", type: "bool" },
                { name: "OUTPUT_FLAG", type: "bool" },
                { name: "CLOSING_FLAG", type: "bool" },
                { name: "CANCEL_FLAG", type: "bool" },
                { name: "ESTIMATE_PRICE", type: "float" },
                { name: "NEGO_AMOUNT", type: "float" },
                { name: "ORDER_UPRICE_QTY", type: "float" },
                { name: "ORDER_PRICE", type: "float" },
                { name: "ORDER_AMOUNT", type: "float" },
                { name: "VAT_AMOUNT", type: "float" },
                { name: "TOTAL_AMOUNT", type: "float" },
                { name: "ORDER_FOR_PRICE", type: "float" },
                { name: "ORDER_FOR_AMOUNT", type: "float" },
                { name: "ORDER_UNIT_QTY", type: "float" },
                { name: "SHIP_UNIT_QTY", type: "float" },
                { name: "SHIPPING_QTY", type: "float" },
                { name: "ORDER_QTY", type: "float" },
                { name: "TOTAL_OUTPUT_QTY", type: "float" },
                { name: "M_ORDER_DATE", type: "date", dateReadFormat: "Ymd", dateWriteFormat: "Ymd" },
                { name: "OUTPUT_DATE", type: "date", dateReadFormat: "Ymd", dateWriteFormat: "Ymd" },
                { name: "OUT_DATE", type: "date", dateReadFormat: "Ymd", dateWriteFormat: "Ymd" },
                { name: "CHECK_FLAG", type: "bool" },
            ],
            proxy: {
                type: "ajax",
                api: {
                    create: Ext.manifest.api_url + "/com/MA/WMA530/jvWMA537_01_IUD",
                    read: Ext.manifest.api_url + "/com/MA/WMA530/jvWMA537_01_LIST",
                    update: Ext.manifest.api_url + "/com/MA/WMA530/jvWMA537_01_IUD",
                    destroy: Ext.manifest.api_url + "/com/MA/WMA530/jvWMA537_01_IUD",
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
        panelStore_WareHouse_01: {
            autoLoad: false,
            proxy: {
                type: "ajax",
                url: Ext.manifest.api_url + "/com/CO/WCO100/jvWCO103_01_LIST",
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
        panelStore_WareHouse_02: {
            autoLoad: false,
            proxy: {
                type: "ajax",
                url: Ext.manifest.api_url + "/com/CO/WCO100/jvWCO103_01_LIST",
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
        // storeCombo_Plant: {
        // 	autoLoad: false,
        // 	proxy: {
        // 		type: 'ajax',
        // 		url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
        // 		reader: {
        // 			type: 'json',
        // 			rootProperty: 'data'
        // 		}
        // 	}
        // },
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
        storeCombo_Gubun: {
            data: [
                { CODE_ID: "0", CODE_NAME: "전체" },
                { CODE_ID: "1", CODE_NAME: "미완료" },
                { CODE_ID: "2", CODE_NAME: "완료" },
            ],
        },
    },
});
