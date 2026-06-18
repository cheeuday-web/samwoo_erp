Ext.define("iPlusERP.store.MA.WMA510.WMA511_ST", {
  extend: "Ext.app.ViewModel",
  alias: "viewmodel.WMA511",
  stores: {
    store_01: {
      autoLoad: false,
      fields: [
        { name: "MAT_SEQ", type: "float" },
        { name: "T_ORDER_HISTNO", type: "float" },
        { name: "T_ORDER_SEQNO", type: "float" },
        { name: "OUTPUT_DATE", type: "date", dateWriteFormat: "Ymd", dateReadFormat: "Y-m-d" },
        { name: "REG_DATE", type: "date", dateWriteFormat: "Ymd", dateReadFormat: "Ymd" },
        { name: "SAVE_TIME_STOCK_QTY", type: "float" },
        { name: "ORDER_QTY", type: "float" },
        { name: "PRINT_FLAG", type: "bool" },
      ],
      proxy: {
        type: "ajax",
        api: {
          read: Ext.manifest.api_url + "/com/MA/WMA510/jvWMA511_01_LIST",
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
        { name: "MAT_SEQ", type: "float" },
        { name: "T_ORDER_HISTNO", type: "float" },
        { name: "T_ORDER_SEQNO", type: "float" },
        { name: "OUT_DATE", type: "date", dateWriteFormat: "Ymd", dateReadFormat: "Ymd" },
        { name: "REG_DATE", type: "date", dateWriteFormat: "Ymd", dateReadFormat: "Ymd" },
        { name: "SAVE_TIME_STOCK_QTY", type: "float" },
        { name: "ORDER_QTY", type: "float" },
        { name: "IN_BOX_QTY", type: "float" },
      ],
      proxy: {
        type: "ajax",
        api: {
          create: Ext.manifest.api_url + "/com/MA/WMA510/jvWMA511_02_IUD",
          read: Ext.manifest.api_url + "/com/MA/WMA510/jvWMA511_02_LIST",
          update: Ext.manifest.api_url + "/com/MA/WMA510/jvWMA511_02_IUD",
          destroy: Ext.manifest.api_url + "/com/MA/WMA510/jvWMA511_02_IUD",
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
    storeCombo_Plant_Reg: {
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
    cboStore_WareHouse_Out: {
      autoLoad: false,
      proxy: {
        type: "ajax",
        url: Ext.manifest.api_url + "/com/MA/WMA510/jvWMA513_WAREHOUSE_OUT_LIST",
        reader: {
          type: "json",
          rootProperty: "data",
        },
      },
    },
    cboStore_WareHouse_In: {
      autoLoad: false,
      proxy: {
        type: "ajax",
        url: Ext.manifest.api_url + "/com/MA/WMA510/jvWMA513_WAREHOUSE_IN_LIST",
        reader: {
          type: "json",
          rootProperty: "data",
        },
      },
    },
  },
  //   storeCombo_Plant: {
  //     autoLoad: true,
  //     proxy: {
  //       type: 'ajax',
  //       url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
  //       extraParams: {
  //         SYS_ID: window.localStorage.getItem('sysId'),
  //         LANG_CD: window.localStorage.getItem('lang'),
  //         CODE_ID1: '132',
  //       },
  //       reader: {
  //         type: 'json',
  //         rootProperty: 'data',
  //       },
  //     },
  //   },
  //   cboStore_WAREHOUSE: {
  //     autoLoad: false,
  //     proxy: {
  //       type: 'ajax',
  //       url: Ext.manifest.api_url + '/com/CO/WCO100/jvWCO103_01_LIST',
  //       reader: {
  //         type: 'json',
  //         rootProperty: 'data',
  //       },
  //     },
  //   },
  //   cboStore_WAREHOUSE_01: {
  //     autoLoad: false,
  //     proxy: {
  //       type: 'ajax',
  //       url: Ext.manifest.api_url + '/com/CO/WCO100/jvWCO103_01_LIST',
  //       reader: {
  //         type: 'json',
  //         rootProperty: 'data',
  //       },
  //     },
  //   },
  // },
});
