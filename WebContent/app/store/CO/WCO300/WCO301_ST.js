Ext.define('iPlusERP.store.CO.WCO300.WCO301_ST', {
  extend: 'Ext.app.ViewModel',
  alias: 'viewmodel.WCO301_ST',

  stores: {
    gridStore_ITEM_KIND1: {
      // 대분류
      autoLoad: false,
      proxy: {
        type: 'ajax',
        api: {
          create: Ext.manifest.api_url + '/com/CO/WCO300/jvWCO301_01_IUD',
          read: Ext.manifest.api_url + '/com/CO/WCO300/jvWCO302_02_COMBO',
          update: Ext.manifest.api_url + '/com/CO/WCO300/jvWCO301_01_IUD',
          destroy: Ext.manifest.api_url + '/com/CO/WCO300/jvWCO301_01_IUD',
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
    gridStore_ITEM_KIND2: {
      // 중분류
      fields: [{ name: 'PROD_RATIO', type: 'float' }],
      autoLoad: false,
      proxy: {
        type: 'ajax',
        api: {
          create: Ext.manifest.api_url + '/com/CO/WCO300/jvWCO301_02_IUD',
          read: Ext.manifest.api_url + '/com/CO/WCO300/jvWCO302_03_COMBO',
          update: Ext.manifest.api_url + '/com/CO/WCO300/jvWCO301_02_IUD',
          destroy: Ext.manifest.api_url + '/com/CO/WCO300/jvWCO301_02_IUD',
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
    gridStore_ITEM_KIND3: {
      // 소분류
      autoLoad: false,
      proxy: {
        type: 'ajax',
        api: {
          create: Ext.manifest.api_url + '/com/CO/WCO300/jvWCO301_03_IUD',
          read: Ext.manifest.api_url + '/com/CO/WCO300/jvWCO302_04_COMBO',
          update: Ext.manifest.api_url + '/com/CO/WCO300/jvWCO301_03_IUD',
          destroy: Ext.manifest.api_url + '/com/CO/WCO300/jvWCO301_03_IUD',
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
    gridStore_ITEM_ALL: {
      // 전체
      fields: [{ name: 'PROD_RATIO', type: 'float' }],
      // groupField: 'KIND_NAME1',
      groupers: ['GROUPERS1', 'GROUPERS2'],
      autoLoad: false,
      proxy: {
        type: 'ajax',
        api: {
          create: Ext.manifest.api_url + '/com/CO/WCO300/jvWCO301_04_IUD',
          read: Ext.manifest.api_url + '/com/CO/WCO300/jvWCO301_04_LIST',
          update: Ext.manifest.api_url + '/com/CO/WCO300/jvWCO301_04_IUD',
          destroy: Ext.manifest.api_url + '/com/CO/WCO300/jvWCO301_04_IUD',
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
});
