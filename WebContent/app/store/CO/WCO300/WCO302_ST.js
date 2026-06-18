Ext.define("iPlusERP.store.CO.WCO300.WCO302_ST", {
  extend: "Ext.app.ViewModel",
  alias: "viewmodel.WCO302_ST",

  stores: {
    store_01: {
      // 메인 스토어
      fields: [
        { name: "INSPECTFLAG", type: "bool" },
        { name: "LOT_FLAG", type: "bool" },
        { name: "SAFE_INVOICE_CALL_FLAG", type: "bool" },
        { name: "NOT_PUR_FLAG", type: "bool" },
        { name: "STOCK_USE_FLAG", type: "bool" },
        { name: "SUBUL_USE_FLAG", type: "bool" },
        { name: "BOM_FLAG", type: "bool" },
        { name: "NOT_PUR_PLAN_DATE", type: "date", dateReadFormat: "Ymd", dateWriteFormat: "Ymd" },
        { name: "NOT_PUR_DATE", type: "date", dateReadFormat: "Ymd", dateWriteFormat: "Ymd" },
        { name: "OPTIME1", type: "date", dateReadFormat: "YmdHis", dateWriteFormat: "Ymd" },
        { name: "OPTIME2", type: "date", dateReadFormat: "YmdHis", dateWriteFormat: "Ymd" },
      ],
      autoLoad: false,
      proxy: {
        type: "ajax",
        api: {
          create: Ext.manifest.api_url + "/com/CO/WCO300/jvWCO302_01_IUD",
          read: Ext.manifest.api_url + "/com/CO/WCO300/jvWCO302_01_LIST",
          update: Ext.manifest.api_url + "/com/CO/WCO300/jvWCO302_01_IUD",
          destroy: Ext.manifest.api_url + "/com/CO/WCO300/jvWCO302_01_IUD",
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
    store_02: {
      // 이미지 스토어
      autoLoad: false,
      proxy: {
        type: "ajax",
        api: {
          create: Ext.manifest.api_url + "/com/CO/WCO300/jvWCO302_WIN01_01_IUD",
          read: Ext.manifest.api_url + "/com/CO/WCO300/jvWCO302_WIN01_01_LIST",
          update: Ext.manifest.api_url + "/com/CO/WCO300/jvWCO302_WIN01_01_IUD",
          destroy: Ext.manifest.api_url + "/com/CO/WCO300/jvWCO302_WIN01_01_IUD",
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
    gridStore_InterLock: {
      // 인터락 스토어
      autoLoad: false,
      proxy: {
        type: "ajax",
        api: {
          create: Ext.manifest.api_url + "/com/CO/WCO300/jvWCO302_02_IUD",
          read: Ext.manifest.api_url + "/com/CO/WCO300/jvWCO302_02_LIST",
          update: Ext.manifest.api_url + "/com/CO/WCO300/jvWCO302_02_IUD",
          destroy: Ext.manifest.api_url + "/com/CO/WCO300/jvWCO302_02_IUD",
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
    gridStore_InterLockStatus: {
      // 인터락 상태 스토어
      autoLoad: false,
      proxy: {
        type: "ajax",
        api: {
          create: Ext.manifest.api_url + "/com/CO/WCO300/jvWCO302_03_IUD",
          read: Ext.manifest.api_url + "/com/CO/WCO300/jvWCO302_03_LIST",
          update: Ext.manifest.api_url + "/com/CO/WCO300/jvWCO302_03_IUD",
          destroy: Ext.manifest.api_url + "/com/CO/WCO300/jvWCO302_03_IUD",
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
    gridStore_Customer: {
      // 거래처 등록
      autoLoad: false,
      proxy: {
        type: "ajax",
        api: {
          create: Ext.manifest.api_url + "/com/CO/WCO300/jvWCO302_05_IUD",
          read: Ext.manifest.api_url + "/com/CO/WCO300/jvWCO305_02_LIST",
          update: Ext.manifest.api_url + "/com/CO/WCO300/jvWCO302_05_IUD",
          destroy: Ext.manifest.api_url + "/com/CO/WCO300/jvWCO302_05_IUD",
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
      // 첨부파일 스토어
      autoLoad: false,
      proxy: {
        type: "ajax",
        api: {
          create: Ext.manifest.api_url + "/com/CO/WCO300/jvWCO302_04_IUD",
          read: Ext.manifest.api_url + "/com/CO/WCO300/jvWCO302_04_LIST",
          update: Ext.manifest.api_url + "/com/CO/WCO300/jvWCO302_04_IUD",
          destroy: Ext.manifest.api_url + "/com/CO/WCO300/jvWCO302_04_IUD",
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
    storeCombo_01: {
      // 계정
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
    storeCombo_02: {
      // 대분류
      autoLoad: false,
      proxy: {
        type: "ajax",
        url: Ext.manifest.api_url + "/com/CO/WCO300/jvWCO302_02_COMBO",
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
        url: Ext.manifest.api_url + "/com/CO/WCO300/jvWCO302_03_COMBO",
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
        url: Ext.manifest.api_url + "/com/CO/WCO300/jvWCO302_04_COMBO",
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
    storeCombo_05: {
      // 사용구분
      autoLoad: true,
      proxy: {
        type: "ajax",
        url: Ext.manifest.api_url + "/com/common/jvStoreFunction_GetTCO101",
        extraParams: {
          SYS_ID: window.localStorage.getItem("sysId"),
          LANG_CD: window.localStorage.getItem("lang"),
          CODE_ID1: "122",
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
    storeCombo_07: {
      // 대분류
      autoLoad: false,
      proxy: {
        type: "ajax",
        url: Ext.manifest.api_url + "/com/CO/WCO300/jvWCO302_02_COMBO",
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
    storeCombo_08: {
      // 중분류
      autoLoad: false,
      proxy: {
        type: "ajax",
        url: Ext.manifest.api_url + "/com/CO/WCO300/jvWCO302_03_COMBO",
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
    storeCombo_09: {
      // 소분류
      autoLoad: false,
      proxy: {
        type: "ajax",
        url: Ext.manifest.api_url + "/com/CO/WCO300/jvWCO302_04_COMBO",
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
    storeCombo_10: {
      // 생산부서
      autoLoad: true,
      proxy: {
        type: "ajax",
        url: Ext.manifest.api_url + "/com/common/jvStoreFunction_GetTCO101",
        extraParams: {
          SYS_ID: window.localStorage.getItem("sysId"),
          LANG_CD: window.localStorage.getItem("lang"),
          CODE_ID1: "134",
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
    storeCombo_11: {
      // 보관방법
      autoLoad: true,
      proxy: {
        type: "ajax",
        url: Ext.manifest.api_url + "/com/common/jvStoreFunction_GetTCO101",
        extraParams: {
          SYS_ID: window.localStorage.getItem("sysId"),
          LANG_CD: window.localStorage.getItem("lang"),
          CODE_ID1: "161",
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
    storeCombo_12: {
      // 계량구분
      autoLoad: true,
      proxy: {
        type: "ajax",
        url: Ext.manifest.api_url + "/com/common/jvStoreFunction_GetTCO101",
        extraParams: {
          SYS_ID: window.localStorage.getItem("sysId"),
          LANG_CD: window.localStorage.getItem("lang"),
          CODE_ID1: "162",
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
    storeCombo_13: {
      // 기본단위, 재고단위, 발주단위, 판매단위, 포장단위
      autoLoad: true,
      proxy: {
        type: "ajax",
        url: Ext.manifest.api_url + "/com/common/jvStoreFunction_GetTCO101",
        extraParams: {
          SYS_ID: window.localStorage.getItem("sysId"),
          LANG_CD: window.localStorage.getItem("lang"),
          CODE_ID1: "106",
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
    storeCombo_14: {
      // 검사여부
      data: [
        { CODE_ID: true, CODE_NAME: "검사함" },
        { CODE_ID: false, CODE_NAME: "안함" },
      ],
    },
    storeCombo_15: {
      // LOT관리여부
      data: [
        { CODE_ID: true, CODE_NAME: "관리함" },
        { CODE_ID: false, CODE_NAME: "안함" },
      ],
    },
    storeCombo_16: {
      // 재고사용
      data: [
        { CODE_ID: "1", CODE_NAME: "사용" },
        { CODE_ID: "0", CODE_NAME: "미사용" },
      ],
    },
    storeCombo_17: {
      // 내자/외자
      data: [
        { CODE_ID: "1", CODE_NAME: "내자" },
        { CODE_ID: "2", CODE_NAME: "외자" },
      ],
    },
    storeCombo_18: {
      // 안전재고
      data: [
        { CODE_ID: true, CODE_NAME: "관리함" },
        { CODE_ID: false, CODE_NAME: "안함" },
      ],
    },

    //제품검사
    storeCombo_20: {
      autoLoad: true,
      proxy: {
        type: "ajax",
        url: Ext.manifest.api_url + "/com/CO/WCO300/jvWCO302_COMBO_01",
        extraParams: {
          SYS_ID: window.localStorage.getItem("sysId"),
          LANG_CD: window.localStorage.getItem("lang"),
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
    //대표제품
    storeCombo_21: {
      autoLoad: true,
      proxy: {
        type: "ajax",
        url: Ext.manifest.api_url + "/com/CO/WCO300/jvWCO302_COMBO_02",
        extraParams: {
          SYS_ID: window.localStorage.getItem("sysId"),
          LANG_CD: window.localStorage.getItem("lang"),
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
    //TYPE
    storeCombo_22: {
      autoLoad: true,
      proxy: {
        type: "ajax",
        url: Ext.manifest.api_url + "/com/common/jvStoreFunction_GetTCO101",
        extraParams: {
          SYS_ID: window.localStorage.getItem("sysId"),
          LANG_CD: window.localStorage.getItem("lang"),
          CODE_ID1: "106",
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
    cboStore_INTER_LOCK_GBN_CODE: {
      // 등록업무
      autoLoad: true,
      proxy: {
        type: "ajax",
        url: Ext.manifest.api_url + "/com/common/jvStoreFunction_GetTCO101",
        extraParams: {
          SYS_ID: window.localStorage.getItem("sysId"),
          LANG_CD: window.localStorage.getItem("lang"),
          GBN_CODE: "3",
          CODE_ID1: "171",
          UP_LEVEL_CODE: "001",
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
    cboStore_INTER_LOCK_APPLY_TIME: {
      data: [
        { CODE_ID: "0800", CODE_NAME: "오전 08:00" },
        { CODE_ID: "0830", CODE_NAME: "오전 08:30" },
        { CODE_ID: "0900", CODE_NAME: "오전 09:00" },
        { CODE_ID: "0930", CODE_NAME: "오전 09:30" },
        { CODE_ID: "1000", CODE_NAME: "오전 10:00" },
        { CODE_ID: "1030", CODE_NAME: "오전 10:30" },
        { CODE_ID: "1100", CODE_NAME: "오전 11:00" },
        { CODE_ID: "1130", CODE_NAME: "오전 11:30" },
        { CODE_ID: "1200", CODE_NAME: "오전 12:00" },
        { CODE_ID: "1230", CODE_NAME: "오후 12:30" },
        { CODE_ID: "1300", CODE_NAME: "오후 13:00" },
        { CODE_ID: "1330", CODE_NAME: "오후 13:30" },
        { CODE_ID: "1400", CODE_NAME: "오후 14:00" },
        { CODE_ID: "1430", CODE_NAME: "오후 14:30" },
        { CODE_ID: "1500", CODE_NAME: "오후 15:00" },
        { CODE_ID: "1530", CODE_NAME: "오후 15:30" },
        { CODE_ID: "1600", CODE_NAME: "오후 16:00" },
        { CODE_ID: "1630", CODE_NAME: "오후 16:30" },
        { CODE_ID: "1700", CODE_NAME: "오후 17:00" },
        { CODE_ID: "1730", CODE_NAME: "오후 17:30" },
        { CODE_ID: "1800", CODE_NAME: "오후 18:00" },
        { CODE_ID: "1830", CODE_NAME: "오후 18:30" },
        { CODE_ID: "1900", CODE_NAME: "오후 19:00" },
        { CODE_ID: "1930", CODE_NAME: "오후 19:30" },
        { CODE_ID: "2000", CODE_NAME: "오후 20:00" },
        { CODE_ID: "2030", CODE_NAME: "오후 20:30" },
        { CODE_ID: "2100", CODE_NAME: "오후 21:00" },
        { CODE_ID: "2130", CODE_NAME: "오후 21:30" },
        { CODE_ID: "2200", CODE_NAME: "오후 22:00" },
        { CODE_ID: "2230", CODE_NAME: "오후 22:30" },
        { CODE_ID: "2300", CODE_NAME: "오후 23:00" },
        { CODE_ID: "2330", CODE_NAME: "오후 23:30" },
        { CODE_ID: "2400", CODE_NAME: "오후 24:00" },
      ],
    },
    cboStore_DATA_AUDIT_FLAG: {
      // 확정여부
      data: [
        { CODE_ID: "1", CODE_NAME: "확정" },
        { CODE_ID: "0", CODE_NAME: "미확정" },
      ],
    },
    cboStore_UseFlag: {
      // 사용유무
      data: [
        { CODE_ID: "0", CODE_NAME: "사용" },
        { CODE_ID: "1", CODE_NAME: "미사용" },
      ],
    },
    cboStore_QCCM_KIND: {
      // 공통분류
      autoLoad: true,
      proxy: {
        type: "ajax",
        url: Ext.manifest.api_url + "/com/common/jvStoreFunction_GetTCO101",
        extraParams: {
          SYS_ID: window.localStorage.getItem("sysId"),
          LANG_CD: window.localStorage.getItem("lang"),
          CODE_ID1: "316",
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
    cboStore_ITEM_GROUP: {
      // 품목구분
      autoLoad: true,
      proxy: {
        type: "ajax",
        url: Ext.manifest.api_url + "/com/common/jvStoreFunction_GetTCO101",
        extraParams: {
          CODE_ID1: "111",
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
    cboStore_SearchGubun: {
      // 조회구분
      autoLoad: true,
      proxy: {
        type: "ajax",
        url: Ext.manifest.api_url + "/com/common/jvStoreFunction_GetTCO101",
        extraParams: {
          SYS_ID: window.localStorage.getItem("sysId"),
          LANG_CD: window.localStorage.getItem("lang"),
          CODE_ID1: "128",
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
    cboStore_Plant: {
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
    cboStore_TypeSeq: {
      autoLoad: true,
      proxy: {
        type: "ajax",
        url: Ext.manifest.api_url + "/com/MA/Cmn/jvStoreFunction_GetTypeSeq",
        extraParams: {},
        reader: {
          type: "json",
          rootProperty: "data",
        },
      },
    },
  },
});
