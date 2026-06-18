Ext.define('iPlusERP.store.CO.WCO400.WCO402', {
  extend: 'Ext.app.ViewModel',
  alias: 'viewmodel.WCO402',

  stores: {
    gridStore_01: {
      // 업체별 최종접속
      config: {
        proxy: {
          type: 'ajax',
          url: Ext.manifest.api_url + '/com/CO/WCO400/jvWCO402_01_LIST',
          reader: {
            type: 'json',
            rootProperty: 'data',
          },
        },
      },
    },
    gridStore_02: {
      // 발주접수실태현황
      fields: [
        { name: 'A_CNT', type: 'number' },
        { name: 'T_CNT', type: 'number' },
        { name: 'TOTAL_CNT', type: 'number' },
        { name: 'TOTAL_PER', type: 'number' },
        { name: 'S_CNT', type: 'number' },
        { name: 'B_CNT', type: 'number' },
        { name: 'OK_CNT', type: 'number' },
        { name: 'NOK_CNT', type: 'number' },
      ],
      config: {
        proxy: {
          type: 'ajax',
          url: Ext.manifest.api_url + '/com/CO/WCO400/jvWCO402_02_LIST',
          reader: {
            type: 'json',
            rootProperty: 'data',
          },
        },
      },
    },
    gridStore_03: {
      // 메일발송로그
      fields: [
        { name: 'REG_DT', type: 'date', dateReadFormat: 'YmdHis' },
        { name: 'SEND_BOOL', type: 'bool' },
      ],
      config: {
        proxy: {
          type: 'ajax',
          api: {
            update: Ext.manifest.api_url + '/com/CO/WCO400/jvWCO402_03_IUD',
            read: Ext.manifest.api_url + '/com/CO/WCO400/jvWCO402_03_LIST',
          },
          reader: {
            type: 'json',
            rootProperty: 'data',
          },
          writer: {
            type: 'json',
            writeAllFields: true,
            encode: true,
            rootProperty: 'data',
          },
        },
      },
    },
    gridStore_04: {
      // 발주전송로그현황
      fields: [
        {
          name: 'PR_REQ_DATE',
          type: 'date',
          dateReadFormat: 'Ymd',
          dateWriteFormat: 'Ymd',
        },
        { name: 'MENGE', type: 'number' },
        { name: 'ITEM_QTY', type: 'number' },
        { name: 'NETPR', type: 'number' },
        { name: 'ITEM_PRICE', type: 'number' },
      ],
      proxy: {
        type: 'ajax',
        url: Ext.manifest.api_url + '/com/MA/WMA100/jvWMA104_01_LIST',
        reader: {
          type: 'json',
          rootProperty: 'data',
        },
      },
    },
    gridStore_05: {
      // SRM모니터링현황
      proxy: {
        type: 'ajax',
        url: Ext.manifest.api_url + '/com/CO/WCO400/jvWCO402_04_LIST',
        reader: {
          type: 'json',
          rootProperty: 'data',
        },
      },
    },
    gridStoreDiff_01: {
      // ERP데이터비교현황(기준정보)
      proxy: {
        type: 'ajax',
        url: Ext.manifest.api_url + '/com/CO/WCO400/jvWCO402_05_LIST',
        reader: {
          type: 'json',
          rootProperty: 'data',
        },
      },
    },
    gridStoreDiff_02: {
      // ERP데이터비교현황(영업관리)
      proxy: {
        type: 'ajax',
        url: Ext.manifest.api_url + '/com/CO/WCO400/jvWCO402_06_LIST',
        reader: {
          type: 'json',
          rootProperty: 'data',
        },
      },
    },
    gridStoreDiff_03: {
      // ERP데이터비교현황(생산관리)
      proxy: {
        type: 'ajax',
        url: Ext.manifest.api_url + '/com/CO/WCO400/jvWCO402_07_LIST',
        reader: {
          type: 'json',
          rootProperty: 'data',
        },
      },
    },
    gridStoreDiff_04: {
      // ERP데이터비교현황(구매관리)
      proxy: {
        type: 'ajax',
        url: Ext.manifest.api_url + '/com/CO/WCO400/jvWCO402_08_LIST',
        reader: {
          type: 'json',
          rootProperty: 'data',
        },
      },
    },
    gridStoreDiff_05: {
      // ERP데이터비교현황(품질관리)
      proxy: {
        type: 'ajax',
        url: Ext.manifest.api_url + '/com/CO/WCO400/jvWCO402_09_LIST',
        reader: {
          type: 'json',
          rootProperty: 'data',
        },
      },
    },

    cboStore_Org: {
      //구매 운영조직
      // autoLoad: true,
      proxy: {
        type: 'ajax',
        url: Ext.manifest.api_url + '/com/MA/WMA100/jvWMA101_GET_ORG',
        extraParams: {
          SYS_ID: window.localStorage.getItem('sysId'),
          COMP_CD: window.localStorage.getItem('compCd'),
          LANG_CD: window.localStorage.getItem('lang'),
          USR_ID: window.sessionStorage.getItem('loginFlagUser'),
        },
        reader: {
          type: 'json',
          rootProperty: 'data',
        },
      },
    },
  },
});
