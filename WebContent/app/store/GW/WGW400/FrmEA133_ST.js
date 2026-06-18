Ext.define('iPlusERP.store.WGW400.FrmEA133_ST', {
  extend: 'Ext.app.ViewModel',
  alias: 'viewmodel.FrmEA133',

  stores: {
    store_01: {
      autoLoad: false,
      //   groupField: ['STATUS_GBN_NAME'],
      fields: [
        { name: 'APP_FLAG', type: 'bool' },
        { name: 'INSA_FLAG', type: 'bool' },
      ],
      proxy: {
        type: 'ajax',
        api: {
          read:
            Ext.manifest.api_url + '/com/GroupWare/W0014/jvFrmEA133_01_LIST',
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
    cboStore_STATUS_GBN1: {
      data: [
        { STATUS_GBN: '0', STATUS_GBN_NAME: '신청전' },
        { STATUS_GBN: '1', STATUS_GBN_NAME: '결재중' },
        { STATUS_GBN: '2', STATUS_GBN_NAME: '승인' },
        { STATUS_GBN: '3', STATUS_GBN_NAME: '반송' },
      ],
    },
    cboStore_STATUS_GBN2: {
      data: [
        { STATUS_GBN: '0', STATUS_GBN_NAME: '미처리' },
        { STATUS_GBN: '1', STATUS_GBN_NAME: '처리완료' },
        { STATUS_GBN: '2', STATUS_GBN_NAME: '전체' },
      ],
    },
  },
});
