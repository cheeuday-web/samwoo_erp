/***************************************************************************
 * 프로그램명 : 구매자재>기준정보>품목별 후가공절차등록
 * 파  일  명 : WMA171_ST.js
 * 작  성  자 : 박우재
 * 작  성  일 : 2023.11.01
 * 수정이력
 *    1. 2023.11.01
 *       - 수정자   :
 *       - 수정내역 :
 * 설      명 : 품목별 후가공절차등록하는 store
 ***************************************************************************/
Ext.define("iPlusERP.store.MA.WMA100.WMA171_ST", {
  extend: "Ext.app.ViewModel",
  alias: "viewmodel.WMA171",

  stores: {
    gridStore_01: {
      fields: [],
      autoLoad: false,
      proxy: {
        type: "ajax",
        api: {
          read: Ext.manifest.api_url + "/com/MA/WMA100/jvWMA171_01_LIST",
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

    gridStore_02: {
      fields: [{ name: "INPUT_UPRICE_FLAG", type: "bool" }],
      autoLoad: false,
      proxy: {
        type: "ajax",
        api: {
          create: Ext.manifest.api_url + "/com/MA/WMA100/jvWMA171_02_IUD",
          read: Ext.manifest.api_url + "/com/MA/WMA100/jvWMA171_02_LIST",
          update: Ext.manifest.api_url + "/com/MA/WMA100/jvWMA171_02_IUD",
          destroy: Ext.manifest.api_url + "/com/MA/WMA100/jvWMA171_02_IUD",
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

    // COMBO STORE 회사명
    storeCombo_Factory: {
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

    // panelStore_MaterialFlag: {
    //   autoLoad: false,
    //   proxy: {
    //     type: "ajax",
    //     api: {
    //       read: Ext.manifest.api_url + "/com/CO/WCO300/jvWCO302_01_COMBO",
    //     },

    //     reader: {
    //       type: "json",
    //       rootProperty: "data",
    //     },
    //     writer: {
    //       type: "json",
    //       writeAllFields: true,
    //       encode: true,
    //       rootProperty: "data",
    //     },
    //   },
    // },
    // 사업장
    storeCombo_Plant: {
      autoLoad: true,
      proxy: {
        type: "ajax",
        url: Ext.manifest.api_url + "/com/common/jvStoreFunction_GetTCO101",
        extraParams: {
          CODE_ID1: "132",
        },
        reader: {
          type: "json",
          rootProperty: "data",
        },
      },
    },
    storeCombo_01: {
      // 품목계정
      autoLoad: false,
      proxy: {
        type: "ajax",
        url: Ext.manifest.api_url + "/com/CO/WCO320/jvWCO326_01_COMBO",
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
    storeCombo_02: {
      // 대분류
      autoLoad: false,
      proxy: {
        type: "ajax",
        url: Ext.manifest.api_url + "/com/CO/WCO320/jvWCO326_02_COMBO",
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
    storeCombo_03: {
      // 중분류
      autoLoad: false,
      proxy: {
        type: "ajax",
        url: Ext.manifest.api_url + "/com/CO/WCO320/jvWCO326_03_COMBO",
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
    storeCombo_04: {
      // 소분류
      autoLoad: false,
      proxy: {
        type: "ajax",
        url: Ext.manifest.api_url + "/com/CO/WCO320/jvWCO326_04_COMBO",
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
    storeProUnitPrice: {
      autoLoad: false,
      proxy: {
        type: "ajax",
        url: Ext.manifest.api_url + "/com/MA/Cmn/jvStoreFunction_GetProcUnitPrice",
        extraParams: {},
        reader: {
          type: "json",
          rootProperty: "data",
        },
      },
    },
  },
});
