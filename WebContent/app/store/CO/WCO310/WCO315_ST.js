/***************************************************************************
 * 프로그램명 : 구매자재>기준정보>구매단가 등록
 * 파  일  명 : WCO315_ST.js
 * 작  성  자 : 박선희
 * 작  성  일 : 2018.11.08
 * 수정이력
 *    1. 2018.12.12
 *       - 수정자   : 박선희
 *       - 수정내역 : cboStore_PriceUnit 스토어 추가
 *     2. 2019.10.16
 *       - 수정자   : 김창영
 *       - 수정내역 :  gridStore_Unit_Purchase, (fields 추가)
 *       			 gridStore_UnitPurchase_Records (fields 추가)
 * 설      명 : 구매단가를 등록하는 store
 ***************************************************************************/
Ext.define("iPlusERP.store.CO.WCO310.WCO315_ST", {
  extend: "Ext.app.ViewModel",
  alias: "viewmodel.WCO315_ST",

  stores: {
    gridStore_Material: {
      // 품목 스토어
      autoLoad: false,
      fields: [
        {
          name: "CHECK_FLAG",
          type: "bool",
        },
        {
          name: "AF_FLAG",
          type: "bool",
        },
      ],
      proxy: {
        type: "ajax",
        api: {
          //					create: Ext.manifest.api_url + '/com/CO/WCO310/jvWCO315_01_IUD',
          read: Ext.manifest.api_url + "/com/CO/WCO310/jvWCO315_01_LIST",
          //					update: Ext.manifest.api_url + '/com/CO/WCO310/jvWCO315_01_IUD',
          //					destroy: Ext.manifest.api_url + '/com/CO/WCO310/jvWCO315_01_IUD'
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
    storeCombo_01: {
      // 등록여부
      autoLoad: true,
      proxy: {
        type: "ajax",
        url: Ext.manifest.api_url + "/com/common/jvStoreFunction_GetTCO101",
        extraParams: {
          SYS_ID: window.localStorage.getItem("sysId"),
          LANG_CD: window.localStorage.getItem("lang"),
          CODE_ID1: "126",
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
    gridStore_Unit_Purchase: {
      //  구매단가
      autoLoad: false,
      fields: [
        {
          name: "APPLY_DATE",
          type: "date",
          dateWriteFormat: "Ymd",
          convert: function (v, record) {
            return v != null && v != 0 ? new Date(v) : null;
          },
        },
        { name: "DEFAULT_CUST", type: "bool" },
        { name: "AF_FLAG", type: "bool" },
      ],
      proxy: {
        type: "ajax",
        api: {
          create: Ext.manifest.api_url + "/com/CO/WCO310/jvWCO315_02_IUD",
          read: Ext.manifest.api_url + "/com/CO/WCO310/jvWCO315_02_LIST",
          update: Ext.manifest.api_url + "/com/CO/WCO310/jvWCO315_02_IUD",
          destroy: Ext.manifest.api_url + "/com/CO/WCO310/jvWCO315_02_IUD",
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

    cboStore_PriceUnit: {
      // 단가단위
      autoLoad: false,
      proxy: {
        type: "ajax",
        url: Ext.manifest.api_url + "/com/CO/WCO310/jvWCO315_03_COMBO",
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

    cboStore_Currency: {
      // 외화통화
      autoLoad: false,
      proxy: {
        type: "ajax",
        url: Ext.manifest.api_url + "/com/CO/WCO310/jvWCO315_02_COMBO",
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
      // 품목계정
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
    storeCombo_VatFlag: {
      // 부가세구분
      autoLoad: true,
      proxy: {
        type: "ajax",
        url: Ext.manifest.api_url + "/com/common/jvStoreFunction_GetTCO101",
        extraParams: {
          SYS_ID: window.localStorage.getItem("sysId"),
          LANG_CD: window.localStorage.getItem("lang"),
          CODE_ID1: "531",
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
    storeCombo_VatInFlag: {
      // 부가세포함여부
      autoLoad: true,
      proxy: {
        type: "ajax",
        url: Ext.manifest.api_url + "/com/common/jvStoreFunction_GetTCO101",
        extraParams: {
          SYS_ID: window.localStorage.getItem("sysId"),
          LANG_CD: window.localStorage.getItem("lang"),
          CODE_ID1: "537",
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
    gridStore_UnitPurchase_Records: {
      //  구매단가 이력
      autoLoad: false,
      fields: [
        {
          name: "APPLY_DATE",
          type: "date",
          dateWriteFormat: "Ymd",
          convert: function (v, record) {
            return v != null && v != "" ? new Date(v) : null;
          },
        },
      ],
      proxy: {
        type: "ajax",
        api: {
          //create: Ext.manifest.api_url + '/com/CO/WCO500/jvWCO501_02_IUD',
          read: Ext.manifest.api_url + "/com/CO/WCO310/jvWCO315_03_LIST",
          //update: Ext.manifest.api_url + '/com/CO/WCO500/jvWCO501_02_IUD',
          //destroy: Ext.manifest.api_url + '/com/CO/WCO500/jvWCO501_02_IUD'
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
    gridStore_History: {
      //  구매단가 이력
      autoLoad: false,
      fields: [
        { name: "INPUT_DATE", type: "date", dateReadFormat: "Ymd", dateWriteFormat: "Y/m/d" },
        { name: "OPTIME", type: "date", dateReadFormat: "YmdHi", dateWriteFormat: "Y/m/d H:i" },
      ],
      proxy: {
        type: "ajax",
        api: {
          read: Ext.manifest.api_url + "/com/CO/WCO310/jvWCO315_04_LIST",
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
  },
});
