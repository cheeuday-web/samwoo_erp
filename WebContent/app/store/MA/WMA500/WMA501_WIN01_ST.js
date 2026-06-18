Ext.define("iPlusERP.store.MA.WMA500.WMA501_WIN01_ST", {
  extend: "Ext.app.ViewModel",
  alias: "viewmodel.WMA501_WIN01_ST",
  stores: {
    gridStore_01: {
      autoLoad: false,
      remoteSort: false,
      //			grouper: {
      //				groupFn: function(item) {
      //					return Ext.util.Format.date(item.get('M_ORDER_DATE'), 'Y-m-d') + ' ' + item.get('M_CUSTOMER_NAME')
      //				}
      //			},
      fields: [
        { name: "SELECT", type: "bool" },
        { name: "ORDER_QTY", type: "float" },
        { name: "OUT_DATE", type: "date", dateReadFormat: "Ymd", dateWriteFormat: "Ymd" },
        { name: "REG_DATE", type: "date", dateReadFormat: "Ymd", dateWriteFormat: "Ymd" },
      ],
      proxy: {
        type: "ajax",
        api: {
          //					create: Ext.manifest.api_url + '/com/MA/WMA500/jvWSA404_03_IUD',
          read: Ext.manifest.api_url + "/com/MA/WMA500/jvWMA501_WIN01_LIST",
          //					update: Ext.manifest.api_url + '/com/MA/WMA500/jvWSA404_03_IUD',
          //					destroy: Ext.manifest.api_url + '/com/MA/WMA500/jvWSA404_03_IUD'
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
    storeCombo_OrderGbn: {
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
      listeners: {
        load: function (store, records, successful, operation, eOpts) {
          if (successful) {
            // "전체" 데이터를 추가
            store.insert(0, {
              CODE_ID: "",
              CODE_NAME: "전체", // 여기서 "전체"의 속성 이름을 API 반환 속성에 맞게 수정하세요.
            });
          }
        },
      },
    },
    storeCombo_02: {
      // 배송방법 콤보
      autoLoad: false,
      proxy: {
        type: "ajax",
        api: {
          read: Ext.manifest.api_url + "/com/common/jvStoreFunction_GetTCO101",
        },
        reader: {
          type: "json",
          rootProperty: "data",
          totalProperty: "totalCount",
        },
      },
    },
    storeCombo_03: {
      // 생산팀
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
    cboStore_GBN1: {
      // 대분류
      autoLoad: false,
      proxy: {
        type: "ajax",
        url: Ext.manifest.api_url + "/com/common/jvStoreFunction_GetTCO101",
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
    cboStore_GBN2: {
      // 중분류
      autoLoad: false,
      proxy: {
        type: "ajax",
        url: Ext.manifest.api_url + "/com/common/jvStoreFunction_GetTCO101",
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
    cboStore_GBN3: {
      // 소분류
      autoLoad: false,
      proxy: {
        type: "ajax",
        url: Ext.manifest.api_url + "/com/common/jvStoreFunction_GetTCO101",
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
