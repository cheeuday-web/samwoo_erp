Ext.define('iPlusERP.view.SA.WSA520.WSA521_AddWareHouseController', {
    extend: 'Ext.app.ViewController',
    alias: 'controller.WSA521_AddWareHouse',

    rTreeRecord: false,
    rGridRecord: false,

    pCtrl: false, // 호출한 부모 컨트롤
    pLocation: false, // 호출한 부모에서 세틸할곳 메인
    pLocationSub: false, // 호출한 부모에서 세팅할곳 서브
    rWinApplyFlag: false, // 적용 팝업창 알림 유무

    pTypeFlag: false, // TYPE_FLAG(1:판매창고 2:생산창고 3:자재창고)
    pNotUseFlag: false, // 불용재고

    pItemCode: false,

    init: function () {
        this.control({
            WSA521_AddWareHouse: {
                boxready: 'onBoxReady',
            },
            'WSA521_AddWareHouse #gridMain': {
                cellclick: 'onCellClickWareHouse',
            },
        });
    },

    onBoxReady: function () {
        var me = this;

        me.onView();
    },

    onSetSearchName: function (searchName) {
        var me = this;

        me.getView().down('#tf_Search').setValue(searchName);
    },

    onKeyUp_Search: function (field, event) {
        if (event.getKey() == event.ENTER) {
            this.onView();
        }
    },

    onView: function () {
        var me = this;

        const store = me.getViewModel().getStore('gridStoreMain');
        store.load({
            params: {
                FACTORY_CODE: gFactoryCode,
                TYPE_FLAG: me.pTypeFlag ? me.pTypeFlag : '',
                NOT_USE_FLAG: me.pNotUseFlag ? me.pNotUseFlag : '0',
                SEARCH_NAME: me.getView().down('#tf_Search').getValue(),
                NOW_QTY_FLAG: '',
                ITEM_CODE: me.pItemCode ? me.pItemCode : '0',
            },
            callback: function (records, op, success) {
                if (success) {
                    me.getView().down('#tf_Search').focus();
                }
            },
        });
    },

    onCellClickWareHouse: function (view, td, cellIndex, record, tr, rowIndex, e, eOpts) {
        var me = this;

        const dataIndex = view.headerCt.getGridColumns()[cellIndex].dataIndex;
        if (dataIndex == 'WAREHOUSE_CODE' || dataIndex == 'WAREHOUSE_NAME') {

            if (me.rWinApplyFlag) {
                Ext.MessageBox.show({
                    title: replaceLocale('적용'),
                    msg: replaceLocale('창고를 적용하시겠습니까?'),
                    buttons: Ext.Msg.YESNO,
                    icon: Ext.MessageBox.INFO,
                    fn: function (msg) {
                        if (msg == 'yes') {
                            me.pCtrl.onSetSingleWareHouse(me.pLocation, record);
                            me.getView().close();
                        }
                    },
                });
            } else {
                me.pCtrl.onSetSingleWareHouse(me.pLocation, record);
                me.getView().close();
            }
            return;
        }
    },

    onClose: function () {
        var me = this;

        me.getView().close();
    },
});
