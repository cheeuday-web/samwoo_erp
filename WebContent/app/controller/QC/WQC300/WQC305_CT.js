Ext.define('iPlusERP.controller.QC.WQC300.WQC305_CT', {
    extend: 'Ext.app.ViewController',

    alias: 'controller.WQC305_CT',

    rSelect: 0,
    rRecord: false,

    init: function () {
        this.control({
            'WQC305 #grid_01': {
                select: this.onSelect,
            },
            'WQC305 menu': {
                show: this.onMenu_Show,
                click: this.onMenu_Click,
                mouseover: this.onMenu_MouseOver,
            },
            'WQC305 button': {
                click: this.onBtn_Click,
            },
            'WQC305 combo': {
                select: 'onComboSelect',
            },
        });
        this.onInit();
    },
    onInit: function () {
        var me = this;
        me.onSet_panelStore_WareHouse();
    },

    onSet_panelStore_WareHouse: function () {
        var me = this;

        var store = this.getViewModel().getStore('panelStore_WareHouse');
        store.load({
            callback: function (records, op, success) {
                if (success) {
                    if (records.length == 0) {
                        return;
                    }
                }
            },
        });
    },
    onSelect: function (grid, record, index, eOpts) {
        var me = this;

        me.rSelect = index;
        me.rRecord = record;
    },
    onComboSelect: function (field) {
        var me = this;
        var grid_01 = me.getView().down('#grid_01');
        var grid_02 = me.getView().down('#grid_02');

        switch (field.itemId) {
            case 'combo_01': {
                if (me.getView().down('#combo_01').getValue() === '0') {
                    var column1 = grid_01.down('gridcolumn[dataIndex=PMM12GQTY]');
                    var column2 = grid_01.down('gridcolumn[dataIndex=PMM01GAMT]');
                    var column3 = grid_01.down('gridcolumn[dataIndex=PMM12NGQTY]');
                    var column4 = grid_01.down('gridcolumn[dataIndex=PMM01NGAMT]');
                    var column5 = grid_02.down('gridcolumn[dataIndex=PMM12GQTY]');
                    var column6 = grid_02.down('gridcolumn[dataIndex=PMM01GAMT]');
                    var column7 = grid_02.down('gridcolumn[dataIndex=PMM12NGQTY]');
                    var column8 = grid_02.down('gridcolumn[dataIndex=PMM01NGAMT]');
                    column1.setHidden(false);
                    column2.setHidden(false);
                    column3.setHidden(false);
                    column4.setHidden(false);
                    column5.setHidden(false);
                    column6.setHidden(false);
                    column7.setHidden(false);
                    column8.setHidden(false);
                } else {
                    var column1 = grid_01.down('gridcolumn[dataIndex=PMM12GQTY]');
                    var column2 = grid_01.down('gridcolumn[dataIndex=PMM01GAMT]');
                    var column3 = grid_01.down('gridcolumn[dataIndex=PMM12NGQTY]');
                    var column4 = grid_01.down('gridcolumn[dataIndex=PMM01NGAMT]');
                    var column5 = grid_02.down('gridcolumn[dataIndex=PMM12GQTY]');
                    var column6 = grid_02.down('gridcolumn[dataIndex=PMM01GAMT]');
                    var column7 = grid_02.down('gridcolumn[dataIndex=PMM12NGQTY]');
                    var column8 = grid_02.down('gridcolumn[dataIndex=PMM01NGAMT]');
                    column1.setHidden(true);
                    column2.setHidden(true);
                    column3.setHidden(true);
                    column4.setHidden(true);
                    column5.setHidden(true);
                    column6.setHidden(true);
                    column7.setHidden(true);
                    column8.setHidden(true);
                }
                break;
            }
        }
    },

    // 조회버튼 클릭
    onView: function () {
        var me = this;
        me.onView_Tab01();
        me.onView_Tab02();
    },

    onView_Tab01: function () {
        var me = this,
            grid = me.getView().down('#grid_01'),
            store = me.getViewModel().getStore('gridStore_01'),
            SEARCH_YEAR = Ext.util.Format.date(me.getView().down('#df_year').getValue(), 'Y') + '01',
            searchItem = me.getView().down('#searchItem').getValue(),
            PLANT_CODE = me.getView().down('#cboPlant').getValue().toString(),
            WAREHOUSE = me.getView().down('#cbo_WareHouse').getValue().toString(),
            SEARCH_CUSTOMER = me.getView().down('#serchCustomerCode').getValue(),
            SEARCH_MATCODE = me.getView().down('#SearchMaterialCode').getValue(),
            SEARCH_TORDERNO = me.getView().down('#SearchTOrderNo').getValue(),
            GUBUN1 = me.getView().down('#combo_01').getValue();
        store.load({
            params: {
                SEARCH_YEAR: SEARCH_YEAR,
                SEARCH_ITEM: searchItem,
                PLANT_CODE: PLANT_CODE,
                WAREHOUSE: WAREHOUSE,
                SEARCH_CUSTOMER: SEARCH_CUSTOMER,
                SEARCH_MATCODE: SEARCH_MATCODE,
                SEARCH_TORDERNO: SEARCH_TORDERNO,
                GUBUN1: GUBUN1,
            },
            callback: function (records, op, success) {
                if (success) {
                    if (records.length == 0) {
                        return;
                    }
                }
            },
        });
    },

    onView_Tab02: function () {
        var me = this,
            grid = me.getView().down('#grid_02'),
            store = me.getViewModel().getStore('gridStore_02'),
            SEARCH_YEAR = Ext.util.Format.date(me.getView().down('#df_year').getValue(), 'Y') + '01',
            searchItem = me.getView().down('#searchItem').getValue(),
            PLANT_CODE = me.getView().down('#cboPlant').getValue().toString(),
            WAREHOUSE = me.getView().down('#cbo_WareHouse').getValue().toString(),
            SEARCH_CUSTOMER = me.getView().down('#serchCustomerCode').getValue(),
            SEARCH_MATCODE = me.getView().down('#SearchMaterialCode').getValue(),
            SEARCH_TORDERNO = me.getView().down('#SearchTOrderNo').getValue(),
            GUBUN1 = me.getView().down('#combo_01').getValue();
        store.load({
            params: {
                SEARCH_YEAR: SEARCH_YEAR,
                SEARCH_ITEM: searchItem,
                PLANT_CODE: PLANT_CODE,
                WAREHOUSE: WAREHOUSE,
                SEARCH_CUSTOMER: SEARCH_CUSTOMER,
                SEARCH_MATCODE: SEARCH_MATCODE,
                SEARCH_TORDERNO: SEARCH_TORDERNO,
                GUBUN1: GUBUN1,
            },
            callback: function (records, op, success) {
                if (success) {
                    if (records.length == 0) {
                        return;
                    }
                }
            },
        });
    },

    onMenu_Show: function (menu, item) {
        var me = this;

        var btn = menu.up('button');
        if (!btn || !btn.ytype) {
            return;
        }

        me.rClickField = false;
    },

    onMenu_Click: function (menu, item) {
        var me = this;

        var btn = menu.up('button');
        if (!btn || !btn.ytype) {
            return;
        }

        if (item && item.xtype == 'textfield') {
            me.rClickField = item;
        }
    },

    onMenu_MouseOver: function (menu, item) {
        var me = this;

        var btn = menu.up('button');
        if (!btn || !btn.ytype) {
            return;
        }

        if (me.rClickField) {
            me.rClickField.focus();
            return;
        }
    },

    onBtn_Click: function (btn) {
        var me = this;

        switch (btn.itemId) {
            case 'btn_ArrowLeft': {
                me.onArrowLeft(btn);
                break;
            }
            case 'btn_ArrowRight': {
                me.onArrowRight(btn);
                break;
            }
            case 'btn_Search': {
                me.onView_SearchField(btn);
                break;
            }
            case 'btn_SearchReset': {
                me.onReset_SearchField(btn);
                break;
            }
            case 'btn_OptionApply': {
                me.onView_OptionField(btn); // 선택사항 적용
                break;
            }
            case 'btn_OptionReset': {
                me.onReset_OptionField(btn); // 선택사항 초기화
                break;
            }
        }
    },

    onKeyPress: function (textfield, event, options) {
        var me = this,
            btn = me.getView().down('#btn_Search');

        if (event.getKey() == event.ENTER) {
            this.onView_SearchField(btn);
        }
    },

    onArrowLeft: function (btn) {
        var me = this;

        me.onSet_FinishDT_DATE('l');
        me.onChangeColumnText();
    },

    onArrowRight: function (btn) {
        var me = this;

        me.onSet_FinishDT_DATE('r');
        me.onChangeColumnText();
    },

    onSet_FinishDT_DATE: function (inr) {
        var me = this;

        var YEAR = me.getView().down('#df_year').getValue();
        if (inr == 'l') {
            YEAR.setFullYear(YEAR.getFullYear() - 1);
        } else if (inr == 'r') {
            YEAR.setFullYear(YEAR.getFullYear() + 1);
        }
        me.getView().down('#df_year').setValue(YEAR);
        me.onView();
    },

    onChangeColumnText: function () {
        var me = this;
        var year = Ext.util.Format.date(me.getView().down('#df_year').getValue(), 'Y') - 1;
        var header1 = me.getView().down('#grid_01_column');
        var header2 = me.getView().down('#grid_02_column');
        header1.setText(year + '년 12월');
        header2.setText(year + '년 12월');
    },

    onView_SearchField: function (btn) {
        var me = this,
            search1 = me.getView().down('#searchItem').getValue();
        menu = btn.up('toolbar').ownerCt;

        if (search1) {
            btn.up('button').setText('검색어 설정됨');
        } else {
            btn.up('button').setText('검색어');
        }

        menu.hide();
        me.onView();
    },

    onReset_SearchField: function (btn) {
        var me = this;

        btn.up('button').setText('검색어');

        me.getView().down('#searchItem').setValue('');
    },

    onView_OptionField: function (btn) {
        var me = this,
            opt1 = me.getView().down('#cboPlant').getValue(),
            opt2 = me.getView().down('#cbo_WareHouse').getValue(),
            opt3 = me.getView().down('#serchCustomer').getValue(),
            opt4 = me.getView().down('#serchCustomerCode').getValue(),
            opt5 = me.getView().down('#SearchMaterialCode').getValue(),
            opt6 = me.getView().down('#SearchTOrderNo').getValue(),
            opt7 = me.getView().down('#combo_01').getValue(),
            menu = btn.up('toolbar').ownerCt;

        if (opt1 || opt2 || opt3 || opt4 || opt5 || opt6 || opt7) {
            btn.up('button').setText('선택사항 설정됨');
        } else {
            btn.up('button').setText('선택사항');
        }

        menu.hide();
        me.onView();
    },

    onReset_OptionField: function (btn) {
        var me = this;

        btn.up('button').setText('선택사항');

        me.getView().down('#cboPlant').setValue('');
        me.getView().down('#cbo_WareHouse').setValue('');
        me.getView().down('#serchCustomer').setValue('');
        me.getView().down('#serchCustomerCode').setValue('');
        me.getView().down('#SearchMaterialCode').setValue('');
        me.getView().down('#SearchTOrderNo').setValue('');
    },

    onSearchCustomer: function (field) {
        var me = this;

        const win = Ext.create('iPlusERP.view.common.window.AddCustomer');
        win.getController().pCtrl = me;
        win.getController().pLocation = field;
        win.getController().onSetSearchName(field.getValue());
        win.setTitle('거래처 선택');
        win.show();
    },

    onSetSingleCustomer: function (field, record) {
        var me = this;
        var btn = me.getView().down('#btn_OptionApply');

        switch (field.itemId) {
            case 'serchCustomer': {
                me.getView().down('#serchCustomer').setValue(record.get('CUSTOMER_NAME'));
                me.getView().down('#serchCustomerCode').setValue(record.get('CUSTOMER_CODE'));
                break;
            }
        }
    },

    onKeyUpMaterial: function (field, event) {
        var me = this;

        if (event.getKey() == event.ENTER) {
            me.onSearchMaterial(field);
        }
    },

    onSearchMaterial: function (field) {
        var me = this;

        const win = Ext.create('iPlusERP.view.common.window.AddMaterial');

        win.getController().pCtrl = me;
        win.getController().pLocation = field;
        win.getController().pSingleFlag = true; // 단일여부
        win.getController().pOverapFlag = false; // 중복여부
        win.getController().pParam3 = field.getValue();
        win.setTitle('품목코드 선택');

        win.show();
    },

    onSetSingleMaterial: function (field, record) {
        var me = this;
        me.getView().down('#SearchMaterialCode').setValue(record.get('MATERIAL_CODE').trim());
    },

    onOpenWindow: function (c) {
        var me = this;
        var win = Ext.create('Ext.window.Window', {
            title: '수주/생산No 조회',
            width: '80%',
            height: '80%',
            closeToolText: '닫기',
            layout: 'fit',
            modal: true,
            resizable: false,
            scrollable: true,
            monitorResize: true,
            items: [
                {
                    xtype: 'WSA322_VW',
                    columns: [],
                },
            ],
        });
        win.show();
        win.down('commonToolbar2').setHidden(true);
        win.down('#btn_Move_WSA311').setHidden(true);
        win.down('#btn_Move_WCS503').setHidden(true);
        win.down('#gridOrderList').columnManager.getHeaderByDataIndex('CNT').setHidden(true);
        win.down('#gridOrderList').columnManager.getHeaderByDataIndex('DIVIDED').setHidden(true);

        win.down('#gridOrderList').on('itemdblclick', function (view, record, item, index, e, eOpts) {
            var textfield = me.getView().down('#SearchTOrderNo');
            textfield.setValue(record.get('ORDER_NO'));
            win.close();
        });
    },
    onRenderer: function (value) {
        var me = this;
        return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
    },
});
