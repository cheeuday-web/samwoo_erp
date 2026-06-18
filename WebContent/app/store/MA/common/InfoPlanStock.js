Ext.define("iPlusERP.store.MA.window.InfoPlanStock", {
  extend: "Ext.app.ViewModel",
  alias: "viewmodel.InfoPlanStock",

  stores: {
    cboStore_FACTORY: {
      // 구분
      autoLoad: true,
      proxy: {
        type: "ajax",
        url: Ext.manifest.api_url + "/com/common/jvStoreFunction_GetTCO101",
        extraParams: {
          CODE_ID1: "131",
        },
        reader: {
          type: "json",
          rootProperty: "data",
        },
      },
    },
    store_01: {
      autoLoad: false,
      fields: [
        // { name: "PLAN_DATE1", type: "date", dateWriteFormat: "Ymd", dateReadFormat: "Ymd" },
        { name: "PLAN_DATE", type: "date", dateWriteFormat: "Ymd", dateReadFormat: "Ymd" },
      ],

      proxy: {
        type: "ajax",
        url: Ext.manifest.api_url + "/com/MA/Cmn/jvInfo_Plan_stock_LIST",
        reader: {
          type: "json",
          rootProperty: "data",
        },
      },
    },
  },
});
