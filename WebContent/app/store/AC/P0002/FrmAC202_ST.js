Ext.define('iPlusERP.store.AC.P0002.FrmAC202_ST', {
    extend: 'Ext.app.ViewModel',
    alias: 'viewmodel.FrmAC202_ST',
    stores: {
        store_MainList: {
            autoLoad: false,
            type: 'tree',
            fields: [
                { name: 'ACT_USE_FLAG', type: 'bool' },
                { name: 'COST_FLAG', type: 'bool' },
                { name: 'CUST_MAND_FLAG', type: 'bool' },
                { name: 'PJT_FLAG', type: 'bool' },
                { name: 'VOTE_FLAG', type: 'bool' },
                { name: 'USE_FLAG', type: 'bool' },
                { name: 'BUDGET_CTRL_FLAG', type: 'bool' },
            ],
            root: {
                expanded: true,
                //children: 'children'
            },
            proxy: {
                type: 'ajax',
                extraParams: {
                    ACT_CODE: '',
                    ACT_NAME: '',
                    USE_FLAG: '0',
                    ACT_USE_FLAG: '0',
                    VOTE_FLAG: '0',
                    BUDGET_CTRL_FLAG: '0',
                },
                api: {
                    create: Ext.manifest.api_url + '/com/AC/P0002/jvFrmAC202_03_IUD',
                    read: Ext.manifest.api_url + '/com/AC/P0002/jvFrmAC202_09_LIST',
                    update: Ext.manifest.api_url + '/com/AC/P0002/jvFrmAC202_03_IUD',
                    destroy: Ext.manifest.api_url + '/com/AC/P0002/jvFrmAC202_03_IUD',
                },
                reader: {
                    type: 'json',
                    rootProperty: 'children',
                },
                writer: {
                    type: 'json',
                    writeAllFields: true,
                    encode: true,
                    rootProperty: 'data',
                },
            },
        },
        store_detailList: {
            autoLoad: false,
            fields: [
                { name: 'ACT_SUBKEY_FLAG', type: 'bool' },
                { name: 'IWOL_FLAG', type: 'bool' },
                { name: 'USE_FLAG', type: 'bool' },
            ],
            proxy: {
                type: 'ajax',
                api: {
                    create: Ext.manifest.api_url + '/com/AC/P0002/jvFrmAC202_04_IUD',
                    read: Ext.manifest.api_url + '/com/AC/P0002/jvFrmAC202_02_LIST',
                    update: Ext.manifest.api_url + '/com/AC/P0002/jvFrmAC202_04_IUD',
                    destroy: Ext.manifest.api_url + '/com/AC/P0002/jvFrmAC202_04_IUD',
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
        store_detailList2: {
            autoLoad: false,
            fields: [
                // { name: 'ACT_SUBKEY_FLAG', type: 'bool' },
                // { name: 'IWOL_FLAG', type: 'bool' },
                // { name: 'USE_FLAG', type: 'bool' },
            ],
            proxy: {
                type: 'ajax',
                api: {
                    create: Ext.manifest.api_url + '/com/AC/P0002/jvFrmAC202_07_IUD',
                    read: Ext.manifest.api_url + '/com/AC/P0002/jvFrmAC202_07_LIST',
                    update: Ext.manifest.api_url + '/com/AC/P0002/jvFrmAC202_07_IUD',
                    destroy: Ext.manifest.api_url + '/com/AC/P0002/jvFrmAC202_07_IUD',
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
        store_jukyoList: {
            autoLoad: false,
            fields: [
                //        		{name : 'ACT_SUBKEY_FLAG', type : 'bool' },
                //        		{name : 'IWOL_FLAG', type : 'bool' },
                //        		{name : 'USE_FLAG', type : 'bool' }
            ],
            proxy: {
                type: 'ajax',
                api: {
                    create: Ext.manifest.api_url + '/com/AC/P0002/jvFrmAC202_05_IUD',
                    read: Ext.manifest.api_url + '/com/AC/P0002/jvFrmAC202_05_LIST',
                    update: Ext.manifest.api_url + '/com/AC/P0002/jvFrmAC202_05_IUD',
                    destroy: Ext.manifest.api_url + '/com/AC/P0002/jvFrmAC202_05_IUD',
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
                listeners: {
                    exception: function (proxy, response, operation) {
                        var obj = Ext.JSON.decode(response.responseText);
                        Ext.MessageBox.show({
                            title: '에러',
                            msg: obj.message,
                            icon: Ext.MessageBox.ERROR,
                            buttons: Ext.Msg.OK,
                        });
                    },
                },
            },
        },
        cboStore_ActKind: {
            autoLoad: true,
            proxy: {
                type: 'ajax',
                api: {
                    read: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
                },
                extraParams: {
                    CODE_ID1: '681',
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
        cboStore_CostType: {
            autoLoad: true,
            proxy: {
                type: 'ajax',
                api: {
                    read: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
                },
                extraParams: {
                    CODE_ID1: '720',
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
        cboStore_BudgetGbnFlag: {
            autoLoad: true,
            proxy: {
                type: 'ajax',
                api: {
                    read: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
                },
                extraParams: {
                    CODE_ID1: '635',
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
        cboStore_BudgetControl: {
            autoLoad: false,
            proxy: {
                type: 'ajax',
                api: {
                    read: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
                },
                extraParams: {
                    CODE_ID1: '636',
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
        cboStore_DcFlag: {
            //대차구분
            data: [
                { ACT_DC_FLAG: '0', ACT_DC_NAME: '차변' },
                { ACT_DC_FLAG: '1', ACT_DC_NAME: '대변' },
            ],
        },
        storeCombo_ActGBN: {
            //계정구분
            data: [
                { ACT_CODE: '0', ACT_NAME: '전체' },
                { ACT_CODE: '1', ACT_NAME: '자산' },
                { ACT_CODE: '2', ACT_NAME: '부채' },
                { ACT_CODE: '3', ACT_NAME: '자본' },
                { ACT_CODE: '4', ACT_NAME: '손익' },
                { ACT_CODE: '5', ACT_NAME: '제조' },
                { ACT_CODE: '6', ACT_NAME: '당기제품제조원가' },
            ],
        },
        storeCombo_SubDCFlag: {
            //계정구분
            data: [
                { ACT_SUB_DC_FLAG: '0', ACT_SUB_DC_NAME: '전체' },
                { ACT_SUB_DC_FLAG: '2', ACT_SUB_DC_NAME: '차변' },
                { ACT_SUB_DC_FLAG: '3', ACT_SUB_DC_NAME: '대변' },
            ],
        },
    },
});
