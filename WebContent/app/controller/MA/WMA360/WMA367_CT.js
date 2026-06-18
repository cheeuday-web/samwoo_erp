Ext.define('iPlusERP.controller.MA.WMA360.WMA367_CT', {
    extend: 'Ext.app.ViewController',

    alias: 'controller.WMA367_CT',

    rRecord: false,
    rSelect: 0,

    init: function () {
        this.control({
            WMA367: {
                boxready: 'onBoxReady',
            },
            'WMA367 button': {
                click: 'onBtn_Click',
            },
            'WMA367 #grid_01': {
                select: 'onSelect',
            },
            'WMA367 #AggregationCriteria': {
                select: 'onComboSelect',
            },
        });
    },

    /*-------------------------------------------------------------------------
     * 이벤트명 : onBoxReady
     * 내용설명 : 초기값 설정
     *-------------------------------------------------------------------------*/
    onBoxReady: function () {
        var me = this;

        me.onSetCombo_Plant();
        me.onSet_cboStore_WareHouse_In();
        me.getView().down('#AggregationCriteria').setValue('01');
    },
    onSetCombo_Plant: function () {
        var me = this;

        var store = this.getViewModel().getStore('cboStorePlantCode');
        store.load({
            params: {
                SYS_ID: window.localStorage.getItem('sysId'),
                LANG_CD: window.localStorage.getItem('lang'),
                CODE_ID1: '132', // 사업장 코드
            },
        });
    },
    onSet_cboStore_WareHouse_In: function () {
        var me = this;

        var store = this.getViewModel().getStore('panelStore_WareHouse_02');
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

    /*-------------------------------------------------------------------------
     * 이벤트명 : onSelect()
     * 내용설명 :
     *-------------------------------------------------------------------------*/
    onSelect: function (grid, record, index, eOpts) {
        var me = this;

        me.rRecord = record;
        me.rSelect = index;
        me.onView_02();
    },
    onComboSelect: function () {
        var me = this;
        var grid = me.getView().down('#grid_01');
        if (me.getView().down('#AggregationCriteria').getValue() === '01') {
            var column1 = grid.down('gridcolumn[dataIndex=CUSTOMER_CODE]');
            var column2 = grid.down('gridcolumn[dataIndex=MANUFACTORY_CUSTOMER_CODE]');
            column1.setHidden(false);
            column2.setHidden(true);
            me.onView();
        } else {
            var column1 = grid.down('gridcolumn[dataIndex=CUSTOMER_CODE]');
            var column2 = grid.down('gridcolumn[dataIndex=MANUFACTORY_CUSTOMER_CODE]');
            column1.setHidden(true);
            column2.setHidden(false);
            me.onView();
        }
    },

    /*-------------------------------------------------------------------------
     * 이벤트명 : onBtn_Click()
     * 내용설명 :
     *-------------------------------------------------------------------------*/
    onBtn_Click: function (btn) {
        var me = this;

        switch (btn.itemId) {
            case 'btn_Apply': {
                me.onBtn_Menu_Click(btn); // 접수일 적용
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

    /*-------------------------------------------------------------------------
     * 이벤트명 : onView_OptionField()
     * 내용설명 : 사업장 적용
     *-------------------------------------------------------------------------*/
    onView_OptionField: function (btn) {
        var me = this;

        var opt1 = me.getView().down('#cboPlant').getValue();
        var opt2 = me.getView().down('#cbo_WareHouse_In').getValue();
        var opt3 = me.getView().down('#AggregationCriteria').getValue();

        if (opt1 || opt2 || opt3) {
            btn.up('button').setText('선택사항 설정됨');
        } else {
            btn.up('button').setText('선택사항');
        }

        var menu = btn.up('toolbar').ownerCt;
        menu.hide();

        me.onView();
    },

    onReset_OptionField: function (btn) {
        var me = this;

        btn.up('button').setText('선택사항');

        me.getView().down('#cboPlant').setValue();
        me.getView().down('#cbo_WareHouse_In').setValue();
        me.getView().down('#AggregationCriteria').setValue('01');
    },

    onBtn_Menu_Click: function (menu) {
        var me = this;

        var btn = menu.up('button');

        if (btn.itemId == 'btn_SearchDate01') {
            me.onSet_BtnText(btn, '입고일', menu);
        }
    },
    onSet_BtnText: function (btn, defaultText, menu) {
        var me = this;

        var settingDate = getServerDateSync(),
            fromDate = getServerDateSync(),
            toDate = getServerDateSync(),
            gubun = menu.gubun;

        if (gubun == '00') {
            settingText = defaultText;
            fromDate.setMonth(fromDate.getMonth() - 1);

            if (btn.itemId == 'btn_SearchDate02' || btn.itemId == 'btn_SearchDate03') {
                fromDate = null;
                toDate = null;
            }
            me.getView()
                .down('#' + btn.dfLink + '_FromDate')
                .setValue(fromDate);
            me.getView()
                .down('#' + btn.dfLink + '_ToDate')
                .setValue(toDate);
        } else {
            if (gubun == '01') {
                fromDate.setDate(fromDate.getDate());
            } else if (gubun == '02') {
                fromDate.setDate(fromDate.getDate() - 7);
            } else if (gubun == '03') {
                fromDate.setMonth(fromDate.getMonth() - 1);
            } else if (gubun == '04') {
                fromDate.setFullYear(fromDate.getFullYear() - 1);
            } else if (gubun == '05') {
                fromDate = me
                    .getView()
                    .down('#' + btn.dfLink + '_FromDate')
                    .getValue();
                toDate = me
                    .getView()
                    .down('#' + btn.dfLink + '_ToDate')
                    .getValue();
                menu.ownerCt.hide();
            }

            me.getView()
                .down('#' + btn.dfLink + '_FromDate')
                .setValue(fromDate);
            me.getView()
                .down('#' + btn.dfLink + '_ToDate')
                .setValue(toDate);

            fromDate = me
                .getView()
                .down('#' + btn.dfLink + '_FromDate')
                .getValue();
            toDate = me
                .getView()
                .down('#' + btn.dfLink + '_ToDate')
                .getValue();

            settingText = defaultText + ' ' + Ext.util.Format.date(fromDate, 'Y/m/d') + '~' + Ext.util.Format.date(toDate, 'Y/m/d');
        }

        btn.setText(settingText);

        me.onView();
    },

    /*-------------------------------------------------------------------------
     * 이벤트명 : onView()
     * 내용설명 : 조회
     *-------------------------------------------------------------------------*/
    onView: function () {
        var me = this;

        me.onView_01();
    },
    /*-------------------------------------------------------------------------
     * 이벤트명 : onView_01()
     * 내용설명 : 조회
     *-------------------------------------------------------------------------*/
    onView_01: function () {
        var me = this;
        var grid = me.getView().down('#grid_01');
        var store = me.getViewModel().getStore('store_01');

        var FAKE_INPUT_DATE_FROM = Ext.util.Format.date(me.getView().down('#df_Search01_FromDate').getValue(), 'Ymd');
        var FAKE_INPUT_DATE_TO = Ext.util.Format.date(me.getView().down('#df_Search01_ToDate').getValue(), 'Ymd');
        var CBOPLANT = me.getView().down('#cboPlant').getValue().toString();
        var WAREHOUSE_IN = me.getView().down('#cbo_WareHouse_In').getValue().toString();
        var AggregationCriteria = me.getView().down('#AggregationCriteria').getValue();

        store.load({
            params: {
                FAKE_INPUT_DATE_FROM: FAKE_INPUT_DATE_FROM,
                FAKE_INPUT_DATE_TO: FAKE_INPUT_DATE_TO,
                CBOPLANT: CBOPLANT,
                WAREHOUSE_IN: WAREHOUSE_IN,
                AggregationCriteria: AggregationCriteria,
            },
            callback: function (records, op, success) {
                if (success) {
                    if (records.length == 0) {
                        return;
                    }
                    grid.getSelectionModel().select(me.rSelect);
                }
            },
        });
    },

    /*-------------------------------------------------------------------------
     * 이벤트명 : onView_02()
     * 내용설명 : 조회
     *-------------------------------------------------------------------------*/
    onView_02: function (Customer_Code) {
        var me = this;
        var grid = me.getView().down('#grid_02');
        var store = me.getViewModel().getStore('store_02'); //디테일 그리드

        var FAKE_INPUT_DATE_FROM = Ext.util.Format.date(me.getView().down('#df_Search01_FromDate').getValue(), 'Ymd');
        var FAKE_INPUT_DATE_TO = Ext.util.Format.date(me.getView().down('#df_Search01_ToDate').getValue(), 'Ymd');
        var CUSTOMER_CODE = me.rRecord.get('CUSTOMER_CODE');
        var MANUFACTORY_CUSTOMER_CODE = me.rRecord.get('MANUFACTORY_CUSTOMER_CODE');
        var WAREHOUSE_IN = me.getView().down('#cbo_WareHouse_In').getValue().toString();
        var CBOPLANT = me.getView().down('#cboPlant').getValue().toString();
        var AggregationCriteria = me.getView().down('#AggregationCriteria').getValue();

        store.load({
            params: {
                FAKE_INPUT_DATE_FROM: FAKE_INPUT_DATE_FROM,
                FAKE_INPUT_DATE_TO: FAKE_INPUT_DATE_TO,
                CUSTOMER_CODE: CUSTOMER_CODE,
                MANUFACTORY_CUSTOMER_CODE: MANUFACTORY_CUSTOMER_CODE,
                AggregationCriteria: AggregationCriteria,
                WAREHOUSE_IN: WAREHOUSE_IN,
                CBOPLANT: CBOPLANT,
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
});
