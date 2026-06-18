Ext.define('iPlusERP.store.common.window.AddMaterial', {
  extend: 'Ext.app.ViewModel',
  alias: 'viewmodel.AddMaterial',

  stores: {
    gridStoreMain: {
      fields: [
        { name: 'SELECT', type: 'bool' },
        { name: 'DELETE', type: 'bool' },
        { name: 'LEAD_TIME', type: 'number' },
        { name: 'BOM_FLAG', type: 'bool' },
        { name: 'INSPECTFLAG', type: 'bool' },
        { name: 'LOT_FLAG', type: 'bool' },
        { name: 'SUB_ASSY_FLAG', type: 'bool' },
        { name: 'CA_OUT_FLAG', type: 'bool' },
      ],
      autoLoad: false,
      proxy: {
        type: 'ajax',
        url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetMaterial',
        reader: {
          type: 'json',
          rootProperty: 'data',
        },
      },
    },
    gridStoreSub: {
      fields: [
        { name: 'SELECT', type: 'bool' },
        { name: 'DELETE', type: 'bool' },
        { name: 'LEAD_TIME', type: 'number' },
        { name: 'BOM_FLAG', type: 'bool' },
        { name: 'INSPECTFLAG', type: 'bool' },
        { name: 'LOT_FLAG', type: 'bool' },
        { name: 'CUR_QTY', type: 'number' },
        { name: 'SUB_ASSY_FLAG', type: 'bool' },
        { name: 'CA_OUT_FLAG', type: 'bool' },
      ],
      autoLoad: false,
      proxy: {
        type: 'ajax',
        url:
          Ext.manifest.api_url + '/com/common/jvStoreFunction_GetMaterialStork',
        reader: {
          type: 'json',
          rootProperty: 'data',
        },
      },
    },
    gridStoreSelect: {
      fields: [
        { name: 'SELECT', type: 'bool' },
        { name: 'DELETE', type: 'bool' },
        { name: 'LEAD_TIME', type: 'number' },
        { name: 'BOM_FLAG', type: 'bool' },
        { name: 'INSPECTFLAG', type: 'bool' },
        { name: 'LOT_FLAG', type: 'bool' },
        { name: 'SUB_ASSY_FLAG', type: 'bool' },
        { name: 'CA_OUT_FLAG', type: 'bool' },
      ],
    },

    cboStore_MaterialFlag: {
      autoLoad: true,
      proxy: {
        type: 'ajax',
        url:
          Ext.manifest.api_url + '/com/common/jvStoreFunction_GetMaterialFlag',
        extraParams: {
          TAC_CODE: 'A0403',
          DR_CR_FLAG: '0',
          OPMAN_CODE: window.sessionStorage.getItem('loginFlagUser'),
        },
        reader: {
          type: 'json',
          rootProperty: 'data',
        },
      },
    },
    cboStore_Plant: {
      // 구분
      autoLoad: true,
      proxy: {
        type: 'ajax',
        url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
        extraParams: {
          CODE_ID1: '132',
        },
        reader: {
          type: 'json',
          rootProperty: 'data',
        },
      },
    },
    storeCboItemKind1: {
      // 대분류
      autoLoad: true,
      proxy: {
        type: 'ajax',
        url: Ext.manifest.api_url + '/com/CO/WCO310/jvWCO312_02_COMBO',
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
    storeCboItemKind2: {
      // 중분류
      autoLoad: false,
      proxy: {
        type: 'ajax',
        url: Ext.manifest.api_url + '/com/CO/WCO310/jvWCO312_03_COMBO',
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
});
