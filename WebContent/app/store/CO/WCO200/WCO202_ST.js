Ext.define('iPlusERP.store.CO.WCO200.WCO202_ST', {
  extend: 'Ext.app.ViewModel',
  alias: 'viewmodel.WCO202',

  stores: {
    formStoreCustMain: {
      autoLoad: false,
      fields: [
        {
          name: 'OPENING_DATE',
          type: 'date',
          dateReadFormat: 'Ymd',
          dateWriteFormat: 'Ymd',
        },
      ],
      proxy: {
        type: 'ajax',
        url: Ext.manifest.api_url + '/com/CO/WCO200/jvWCO202_02_LIST',
        reader: {
          type: 'json',
          rootProperty: 'data',
        },
      },
    },
    gridStoreCustInfor: {
      autoLoad: false,
      fields: [
        {
          name: 'OPENING_DATE',
          type: 'date',
          dateReadFormat: 'Ymd',
          dateWriteFormat: 'Ymd',
        },
      ],
      proxy: {
        type: 'rest',
        url: Ext.manifest.api_url + '/com/CO/WCO200/jvWCO202_01_LIST',
        reader: {
          type: 'json',
          rootProperty: 'data',
        },
      },
    },
    //InterLock
    storeInterLock: {
      autoLoad: false,
      fields: [
        {
          name: 'OPENING_DATE',
          type: 'date',
          dateReadFormat: 'Ymd',
          dateWriteFormat: 'Ymd',
        },
        {
          name: 'INTER_LOCK_APPLY_TIME',
          type: 'date',
          dateReadFormat: 'YmdHi',
          dateWriteFormat: 'YmdHi',
        },
        {
          name: 'REG_TIME',
          type: 'date',
          dateReadFormat: 'YmdHi',
          dateWriteFormat: 'YmdHi',
        },
      ],
      proxy: {
        type: 'ajax',
        api: {
          create: Ext.manifest.api_url + '/com/CO/WCO200/jvWCO202_07_IUD',
          read: Ext.manifest.api_url + '/com/CO/WCO200/jvWCO202_07_LIST',
          update: Ext.manifest.api_url + '/com/CO/WCO200/jvWCO202_07_IUD',
          destroy: Ext.manifest.api_url + '/com/CO/WCO200/jvWCO202_07_IUD',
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
    storeInterLockStatus: {
      // 인터락 상태 스토어
      autoLoad: false,
      proxy: {
        type: 'ajax',
        api: {
          create: Ext.manifest.api_url + '/com/CO/WCO300/jvWCO302_03_IUD',
          read: Ext.manifest.api_url + '/com/CO/WCO200/jvWCO202_08_LIST',
          update: Ext.manifest.api_url + '/com/CO/WCO300/jvWCO302_03_IUD',
          destroy: Ext.manifest.api_url + '/com/CO/WCO300/jvWCO302_03_IUD',
        },
        //				url: ipAddr + '/com/CO/WCO200/jvWCO202_07_LIST2',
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
    //거래처담당자
    gridStoreCustCharge: {
      autoLoad: false,
      fields: [
        { name: 'DELETE', type: 'bool' },
        { name: 'CUST_DEFAULT', type: 'bool' },
      ],
      proxy: {
        type: 'ajax',
        api: {
          create: Ext.manifest.api_url + '/com/CO/WCO200/jvWCO202_05_IUD',
          read: Ext.manifest.api_url + '/com/CO/WCO200/jvWCO202_05_LIST',
          update: Ext.manifest.api_url + '/com/CO/WCO200/jvWCO202_05_IUD',
          destroy: Ext.manifest.api_url + '/com/CO/WCO200/jvWCO202_05_IUD',
        },
        reader: {
          type: 'json',
          rootProperty: 'data',
        },
        writer: {
          type: 'json',
          writeAllFields: true,
          encode: true,
          rootProperty: 'TCO606VO',
        },
      },
    },
    //계좌관리
    gridStoreAccount: {
      autoLoad: false,
      fields: [
        { name: 'DELETE', type: 'bool' },
        { name: 'BANK_DEFAULT', type: 'bool' },
        { name: 'BANK_CODE', type: 'string' },
        { name: 'ACCOUNT_NO', type: 'string' },
        { name: 'ACCOUNT_NAME', type: 'string' },
        { name: 'JIRO', type: 'string' },
        { name: 'BIZ_REMARK', type: 'string' },
      ],
      proxy: {
        type: 'ajax',
        api: {
          create: Ext.manifest.api_url + '/com/CO/WCO200/jvWCO202_03_IUD',
          read: Ext.manifest.api_url + '/com/CO/WCO200/jvWCO202_03_LIST',
          update: Ext.manifest.api_url + '/com/CO/WCO200/jvWCO202_03_IUD',
          destroy: Ext.manifest.api_url + '/com/CO/WCO200/jvWCO202_03_IUD',
        },
        reader: {
          type: 'json',
          rootProperty: 'data',
        },
        writer: {
          type: 'json',
          writeAllFields: true,
          encode: true,
          rootProperty: 'TCO604VO',
        },
      },
    },
    // 첨부파일 스토어
    gridStoreDocu: {
      autoLoad: false,
      fields: [
        {
          name: 'OPTIME',
          type: 'date',
          dateReadFormat: 'Ymd',
          dateWriteFormat: 'Y-m-d',
        },
      ],
      proxy: {
        type: 'ajax',
        api: {
          create: Ext.manifest.api_url + '/com/CO/WCO200/jvWCO202_06_IUD',
          read: Ext.manifest.api_url + '/com/CO/WCO200/jvWCO202_06_LIST',
          update: Ext.manifest.api_url + '/com/CO/WCO200/jvWCO202_06_IUD',
          destroy: Ext.manifest.api_url + '/com/CO/WCO200/jvWCO202_06_IUD',
        },
        reader: {
          type: 'json',
          rootProperty: 'data',
        },
        writer: {
          type: 'json',
          writeAllFields: true,
          encode: true,
          rootProperty: 'TCO601D',
        },
      },
    },
    //거래처대분류
    cboStore_BUSINESS_KIND1: {
      autoLoad: true,
      proxy: {
        type: 'ajax',
        url: Ext.manifest.api_url + '/com/CO/WCO200/WCO201_01_LIST',
        extraParams: {
          GBN: 'A',
        },
        reader: {
          type: 'json',
          rootProperty: 'data',
        },
      },
    },
    //거래처소분류
    cboStore_BUSINESS_KIND2: {
      autoLoad: false,
      proxy: {
        type: 'ajax',
        url: Ext.manifest.api_url + '/com/CO/WCO200/WCO201_02_LIST',

        reader: {
          type: 'json',
          rootProperty: 'data',
        },
      },
    },
    //결제방법1
    cboStore_APPMETHOD1: {
      autoLoad: true,
      proxy: {
        type: 'ajax',
        url: Ext.manifest.api_url + '/com/CO/WCO200/WCO201_01_LIST',
        extraParams: {
          GBN: 'B',
        },
        reader: {
          type: 'json',
          rootProperty: 'data',
        },
      },
    },
    //결제방법2
    cboStore_APPMETHOD2: {
      autoLoad: false,
      proxy: {
        type: 'ajax',
        url: Ext.manifest.api_url + '/com/CO/WCO200/WCO201_02_LIST',

        reader: {
          type: 'json',
          rootProperty: 'data',
        },
      },
    },
    //결제방법1
    cboStore_PAYMENT_TERMS: {
      autoLoad: true,
      proxy: {
        type: 'ajax',
        url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
        extraParams: {
          CODE_ID1: '549',
        },
        reader: {
          type: 'json',
          rootProperty: 'data',
        },
      },
    },
    // 국가
    cboStore_COUNTRY_CODE: {
      autoLoad: true,
      proxy: {
        type: 'ajax',
        url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
        extraParams: {
          CODE_ID1: '104',
        },
        reader: {
          type: 'json',
          rootProperty: 'data',
        },
      },
    },
    cboStore_BioContract: {
      autoLoad: true,
      proxy: {
        type: 'ajax',
        url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
        extraParams: {
          CODE_ID1: '428',
        },
        reader: {
          type: 'json',
          rootProperty: 'data',
        },
      },
    },
    cboStore_Level: {
      autoLoad: true,
      proxy: {
        type: 'ajax',
        url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
        extraParams: {
          CODE_ID1: '111',
        },
        reader: {
          type: 'json',
          rootProperty: 'data',
        },
      },
    },
    cboStore_Qms: {
      autoLoad: true,
      proxy: {
        type: 'ajax',
        url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
        extraParams: {
          CODE_ID1: '110',
        },
        reader: {
          type: 'json',
          rootProperty: 'data',
        },
      },
    },
    cbogridStore_CHARGE_GBN: {
      //은행코드
      autoLoad: true,
      proxy: {
        type: 'ajax',
        url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
        extraParams: {
          CODE_ID1: '110',
        },
        reader: {
          type: 'json',
          rootProperty: 'data',
        },
      },
    },
    cboStore_QmsFlag: {
      data: [
        { CODE_ID: '1', CODE_NAME: '인증' },
        { CODE_ID: '0', CODE_NAME: '미인증' },
      ],
    },
    cboStore_evalue: {
      data: [
        { CODE_ID: '1', CODE_NAME: '적용' },
        { CODE_ID: '0', CODE_NAME: '미적용' },
      ],
    },

    cboStore_useFlag: {
      data: [
        { CODE_ID: '', CODE_NAME: '전체' },
        { CODE_ID: '0', CODE_NAME: '사용' },
        { CODE_ID: '1', CODE_NAME: '미사용' },
      ],
    },
    cboStore_SEX_FLAG: {
      data: [
        { CODE_ID: '0', CODE_NAME: '남자' },
        { CODE_ID: '1', CODE_NAME: '여자' },
      ],
    },
    cboStore_FOLDER_TYPE: {
      autoLoad: true,
      proxy: {
        type: 'ajax',
        url: Ext.manifest.api_url + '/com/CO/WCO200/jvWCO202_TCO631_LIST',
        extraParams: {
          CODE_ID1: '110',
        },
        reader: {
          type: 'json',
          rootProperty: 'data',
        },
      },
    },

    cbogridStore_BANK_CODE: {
      //은행코드
      autoLoad: true,
      proxy: {
        type: 'ajax',
        url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
        extraParams: {
          SYS_ID: window.localStorage.getItem('sysId'),
          LANG_CD: window.localStorage.getItem('lang'),
          CODE_ID1: '103',
        },
        reader: {
          type: 'json',
          rootProperty: 'data',
        },
      },
    },
    cboStore_INTER_LOCK_GBN_CODE: {
      // 등록업무
      autoLoad: true,
      proxy: {
        type: 'ajax',
        url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
        extraParams: {
          SYS_ID: window.localStorage.getItem('sysId'),
          LANG_CD: window.localStorage.getItem('lang'),
          CODE_ID1: '171',
          UP_LEVEL_CODE: '002',
        },
        reader: {
          type: 'json',
          rootProperty: 'data',
        },
      },
    },
    cboStore_INTER_LOCK_APPLY_TIME: {
      data: [
        { CODE_ID: '0800', CODE_NAME: '오전 08:00' },
        { CODE_ID: '0830', CODE_NAME: '오전 08:30' },
        { CODE_ID: '0900', CODE_NAME: '오전 09:00' },
        { CODE_ID: '0930', CODE_NAME: '오전 09:30' },
        { CODE_ID: '1000', CODE_NAME: '오전 10:00' },
        { CODE_ID: '1030', CODE_NAME: '오전 10:30' },
        { CODE_ID: '1100', CODE_NAME: '오전 11:00' },
        { CODE_ID: '1130', CODE_NAME: '오전 11:30' },
        { CODE_ID: '1200', CODE_NAME: '오전 12:00' },
        { CODE_ID: '1230', CODE_NAME: '오후 12:30' },
        { CODE_ID: '1300', CODE_NAME: '오후 13:00' },
        { CODE_ID: '1330', CODE_NAME: '오후 13:30' },
        { CODE_ID: '1400', CODE_NAME: '오후 14:00' },
        { CODE_ID: '1430', CODE_NAME: '오후 14:30' },
        { CODE_ID: '1500', CODE_NAME: '오후 15:00' },
        { CODE_ID: '1530', CODE_NAME: '오후 15:30' },
        { CODE_ID: '1600', CODE_NAME: '오후 16:00' },
        { CODE_ID: '1630', CODE_NAME: '오후 16:30' },
        { CODE_ID: '1700', CODE_NAME: '오후 17:00' },
        { CODE_ID: '1730', CODE_NAME: '오후 17:30' },
        { CODE_ID: '1800', CODE_NAME: '오후 18:00' },
        { CODE_ID: '1830', CODE_NAME: '오후 18:30' },
        { CODE_ID: '1900', CODE_NAME: '오후 19:00' },
        { CODE_ID: '1930', CODE_NAME: '오후 19:30' },
        { CODE_ID: '2000', CODE_NAME: '오후 20:00' },
        { CODE_ID: '2030', CODE_NAME: '오후 20:30' },
        { CODE_ID: '2100', CODE_NAME: '오후 21:00' },
        { CODE_ID: '2130', CODE_NAME: '오후 21:30' },
        { CODE_ID: '2200', CODE_NAME: '오후 22:00' },
        { CODE_ID: '2230', CODE_NAME: '오후 22:30' },
        { CODE_ID: '2300', CODE_NAME: '오후 23:00' },
        { CODE_ID: '2330', CODE_NAME: '오후 23:30' },
        { CODE_ID: '2400', CODE_NAME: '오후 24:00' },
      ],
    },
  },
});
