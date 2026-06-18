/***************************************************************************
 * 프로그램명 : 구매자재>구매등록>구매확정 등록 
 * 파  일  명 : WMA104_ST.js
 * 작  성  자 : 최종윤
 * 작  성  일 : 2018.11.21
 * 수정이력 
 *    1. 2018.11.21
 *       - 수정자   : 최종윤
 *       - 수정내역 : 

 * 설      명 : 구매확정화면 store
 ***************************************************************************/
Ext.define("iPlusERP.store.MA.WMA200.WMA202_ST", {
  extend: "Ext.app.ViewModel",
  alias: "viewmodel.WMA202_ST",
  stores: {
    cbostore_Settle: {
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
    cbostore_VatFlag: {
      //부가세포함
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
    cbostore_VatGbn: {
      //부가세구분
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
    gridStore_Docu: {
      autoLoad: false,
      proxy: {
        type: "ajax",
        api: {
          create: Ext.manifest.api_url + "/com/MA/WMA200/jvWMA202_03_IUD",
          update: Ext.manifest.api_url + "/com/MA/WMA200/jvWMA202_03_IUD",
          destroy: Ext.manifest.api_url + "/com/MA/WMA200/jvWMA202_03_IUD",
          read: Ext.manifest.api_url + "/com/MA/WMA200/jvWMA202_03_LIST",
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
    gridStore_OrderMainList: {
      // 구매요청현황 스토어
      fields: [
        { name: "DELETE_FLAG", type: "bool" },
        { name: "INSPECTFLAG", type: "bool" },
        { name: "ORDER_DATE", type: "date", dateReadFormat: "Ymd", dateWriteFormat: "Ymd" },
      ],
      autoLoad: false,
      proxy: {
        type: "ajax",
        api: {
          read: Ext.manifest.api_url + "/com/MA/WMA200/jvWMA202_01_LIST",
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
    gridStore_OrderDetailList: {
      // 발주내역 스토어
      fields: [
        { name: "DELETE_FLAG", type: "bool" },
        { name: "CHECK_FLAG", type: "bool" },
        { name: "ORDER_CLOSING_FLAG", type: "bool" },
        { name: "INSPECTFLAG", type: "bool" },
        {
          name: "ORDER_QTY",
          type: "number",
        },
        {
          name: "ORDER_UPRICE",
          type: "number",
        },
        {
          name: "ORDER_AMOUNT",
          type: "number",
        },
        {
          name: "ORDER_VAT_AMT",
          type: "number",
        },
        { name: "INSPECTFLAG", type: "bool" },
        { name: "DELIVERY_DATE", type: "date", dateWriteFormat: "Ymd", dateReadFormat: "Ymd" },
        { name: "PAY_PLAN_DATE", type: "date", dateWriteFormat: "Ymd", dateReadFormat: "Ymd" },
      ],
      autoLoad: false,
      proxy: {
        type: "ajax",
        api: {
          create: Ext.manifest.api_url + "/com/MA/WMA200/jvWMA202_02_IUD",
          read: Ext.manifest.api_url + "/com/MA/WMA200/jvWMA202_02_LIST",
          update: Ext.manifest.api_url + "/com/MA/WMA200/jvWMA202_02_IUD",
          destroy: Ext.manifest.api_url + "/com/MA/WMA200/jvWMA202_02_IUD",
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
    gridStore_grid03: {
      // 발주내역 스토어
      fields: [{ name: "OUT_DATE", type: "date", dateWriteFormat: "Ymd", dateReadFormat: "Ymd" }],
      autoLoad: false,
      proxy: {
        type: "ajax",
        api: {
          read: Ext.manifest.api_url + "/com/MA/WMA200/jvWMA202_04_LIST",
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
    cboStore_StatusGbn: {
      // 발주상태
      data: [
        { STATUS_GBN: 0, STATUS_GBN_NAME: "미정" },
        { STATUS_GBN: 1, STATUS_GBN_NAME: "확정" },
      ],
    },
    cboStore_ImportGbn: {
      // 수입구분
      data: [
        { IMPORT_FLAG: 0, IMPORT_FLAG_NAME: "국 내" },
        { IMPORT_FLAG: 1, IMPORT_FLAG_NAME: "수 입" },
      ],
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
    //	    cboStore_Currency: {
    //			autoLoad: false,
    //			proxy: {
    //				type: 'ajax',
    //				api: {
    //					read: Ext.manifest.api_url + '/com/MA/WMA200/jvWMA202_COMBO_01'
    //				},
    //				reader: {
    //					type: 'json',
    //					rootProperty: 'data'
    //				},
    //				writer: {
    //					type: 'json',
    //					writeAllFields: true,
    //					encode : true,
    //					rootProperty: 'data'
    //				}
    //			}
    //		},
    storeCombo_Currency: {
      // 외화통화
      autoLoad: false,
      proxy: {
        type: "ajax",
        url: Ext.manifest.api_url + "/com/CO/WCO100/jvWCO110_01_LIST",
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
    store_Currency: {
      // 환율정보
      autoLoad: false,
      proxy: {
        type: "ajax",
        url: Ext.manifest.api_url + "/com/SA/WSA300/jvWSA311_GET_CURRENCY_RATE",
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
    cboStore_OrderGBN: {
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
  },
});
