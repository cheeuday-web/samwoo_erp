Ext.define('iPlusERP.store.common.store_Function', {
    extend: 'Ext.data.Store',
    storeId: 'common.store_Function',
    alias: 'store.store_Function',

    autoLoad: false,

    proxy: {
        type: 'ajax',
        api: {
            create: Ext.manifest.api_url + '/com/common/jvStoreFunction_TEA131_AFTER_UPDATE',
            // read/update/destroy는 필요시 추가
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
});
