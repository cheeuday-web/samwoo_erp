Ext.define('iPlusERP.view.common.window.AddProdDeptController', {
    extend: 'Ext.app.ViewController',
    alias: 'controller.AddProdDept',

    pCtrl: false, // 호출한 부모 컨트롤
    pLocation: false, // 호출한 부모에서 세틸할곳 메인
    pLocationSub: false, // 호출한 부모에서 세팅할곳 서브

    init: function () {
        this.control({
            AddProdDept: {
                boxready: 'onBoxReady',
            },
            'AddProdDept #gridProdDept': {
                cellclick: 'onCellClickProdDept',
            },
        });
    },

    onBoxReady: function () {
        var me = this;

        me.onView();
    },

    onView: function () {
        var me = this;

        var grid = me.getView().down('#mainGrid');
        var store = this.getViewModel().getStore('gridStore_MainList');

        store.load({
            params: {},
            callback: function (records, op, success) {
                if (success) {
                    if (records.length == 0) {
                        return;
                    }
                }
            },
        });
    },
    onCellClickProdDept: function (view, td, cellIndex, record, tr, rowIndex, e, eOpts) {
        var me = this;

        const dataIndex = view.headerCt.getGridColumns()[cellIndex].dataIndex;

        if (dataIndex == 'PROD_DEPT_CODE') {
            me.pCtrl.onSetSingleProdDept(me.pLocation, record);
            me.getView().close();
        }
    },

    onClose: function () {
        var me = this;

        me.getView().close();
    },
});
