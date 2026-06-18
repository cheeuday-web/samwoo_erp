Ext.define('iPlusERP.store.GW.WGW300.FrmBP601_ST', {
  extend: 'Ext.app.ViewModel',
  alias: 'viewmodel.FrmBP601',

  stores: {
    gridStore_Issue: {
      fields: [{ name: 'OPTIME', type: 'date', dateReadFormat: 'YmdHi' }],
      autoLoad: false,
      proxy: {
        type: 'ajax',
        url: Ext.manifest.api_url + '/com/GroupWare/W0045/jvFrmBP601_01_LIST',
        reader: {
          type: 'json',
          rootProperty: 'data',
        },
      },
    },
    gridStore_User: {
      fields: [{ name: 'APPLY_FLAG', type: 'bool' }],
      autoLoad: false,
      proxy: {
        type: 'ajax',
        api: {
          create:
            Ext.manifest.api_url + '/com/GroupWare/W0045/jvFrmBP601_04_IUD',
          read:
            Ext.manifest.api_url + '/com/GroupWare/W0045/jvFrmBP601_04_LIST',
          update:
            Ext.manifest.api_url + '/com/GroupWare/W0045/jvFrmBP601_04_IUD',
          destroy:
            Ext.manifest.api_url + '/com/GroupWare/W0045/jvFrmBP601_04_IUD',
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
    gridStore_Group: {
      fields: [{ name: 'APPLY_FLAG', type: 'bool' }],
      autoLoad: false,
      proxy: {
        type: 'ajax',
        api: {
          create:
            Ext.manifest.api_url + '/com/GroupWare/W0045/jvFrmBP601_02_IUD',
          read:
            Ext.manifest.api_url + '/com/GroupWare/W0045/jvFrmBP601_02_LIST',
          update:
            Ext.manifest.api_url + '/com/GroupWare/W0045/jvFrmBP601_02_IUD',
          destroy:
            Ext.manifest.api_url + '/com/GroupWare/W0045/jvFrmBP601_02_IUD',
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
    gridStore_Org: {
      fields: [{ name: 'APPLY_FLAG', type: 'bool' }],
      autoLoad: false,
      proxy: {
        type: 'ajax',
        api: {
          create:
            Ext.manifest.api_url + '/com/GroupWare/W0045/jvFrmBP601_03_IUD',
          read:
            Ext.manifest.api_url + '/com/GroupWare/W0045/jvFrmBP601_03_LIST',
          update:
            Ext.manifest.api_url + '/com/GroupWare/W0045/jvFrmBP601_03_IUD',
          destroy:
            Ext.manifest.api_url + '/com/GroupWare/W0045/jvFrmBP601_03_IUD',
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

    cboStore_Status: {
      data: [
        { CODE_ID: '00', CODE_NAME: '전체' },
        { CODE_ID: '001', CODE_NAME: '진행' },
        { CODE_ID: '002', CODE_NAME: '완료' },
        { CODE_ID: '003', CODE_NAME: '보류' },
      ],
    },
    cboStore_Status2: {
      data: [
        { CODE_ID: '001', CODE_NAME: '진행' },
        { CODE_ID: '002', CODE_NAME: '완료' },
        { CODE_ID: '003', CODE_NAME: '보류' },
      ],
    },
  },
});
