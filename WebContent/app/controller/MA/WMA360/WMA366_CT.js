Ext.define('iPlusERP.controller.MA.WMA360.WMA366_CT', {
    extend: 'Ext.app.ViewController',

    alias: 'controller.WMA366_CT',

    rRecord02: false,
    rSelect02: 0,
    rRecord03: false,
    rSelect03: 0,

    init: function () {
        this.control({
            WMA366: {
                boxready: 'onBoxReady',
            },
            'WMA366 button': {
                click: 'onBtn_Click',
            },
            'WMA366 tabpanel': {
                tabchange: this.tabpanelChange,
            },
            'WMA366 #grid_02': {
                select: 'onSelect02',
            },
            'WMA366 #grid_03': {
                select: 'onSelect03',
            },
            'WMA366 #AggregationFormat': {
                select: 'selectAggregation',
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
        me.getView().down('#ORDER_STATUS').setValue('1');
        me.getView().down('#AggregationFormat').setValue('01');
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

    tabpanelChange: function (tabPanel, newCard, oldCard) {
        var me = this;
        var activeTab = tabPanel.getActiveTab();

        var btnSearchDate01 = me.getView().down('#btn_SearchDate01');
        var ORDER_YEAR = me.getView().down('#ORDER_YEAR');
        var AggregationFormat = me.getView().down('#AggregationFormat');

        switch (activeTab.itemId) {
            case 'panel_01': {
                btnSearchDate01.setHidden(true);
                ORDER_YEAR.setHidden(false);
                AggregationFormat.setHidden(false);
                break;
            }
            case 'panel_02': {
                btnSearchDate01.setHidden(false);
                ORDER_YEAR.setHidden(true);
                AggregationFormat.setHidden(true);
                break;
            }
        }
    },

    /*-------------------------------------------------------------------------
     * 이벤트명 : onSelect()
     * 내용설명 :
     *-------------------------------------------------------------------------*/
    onSelect02: function (grid, record, index, eOpts) {
        var me = this;

        me.rRecord02 = record;
        me.rSelect02 = index;
        me.onView_03();
    },
    onSelect03: function (grid, record, index, eOpts) {
        var me = this;

        me.rRecord03 = record;
        me.rSelect03 = index;
    },

    /*-------------------------------------------------------------------------
     * 이벤트명 : onBtn_Click()
     * 내용설명 :
     *-------------------------------------------------------------------------*/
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
            case 'btnMove_WMA202_VW': {
                me.onBtnMove_WAN202_VW(btn);
                break;
            }
            case 'btnReg': {
                me.onBtnReg(btn); // 정의 해야 함.
                break;
            }
        }
    },

    onBtnMove_WAN202_VW: function () {
        var me = this;

        if (!me.rRecord03) {
            Ext.Msg.alert('알림', '발주내역을 선택하세요.');
            return;
        }

        var tabPanel = Ext.getCmp('ContentPanel');

        var tree = Ext.ComponentQuery.query('Tree')[0];
        var store = tree.getStore();
        var childNode = store.findRecord('viewType', 'WMA202_VW');
        if (!childNode) {
            var xtype = onCreateTap('WMA202_VW', '발주등록');
            tabPanel.getActiveTab().getController().onView3(me.rRecord03.get('ORDER_NO'));
            return;
        }

        var parentNode = store.findRecord('id', childNode.get('MOCODE'));
        parentNode.expand(false, function (aoChildren) {
            tree.getSelectionModel().select(childNode);
            iPlusERP.getApplication().getController('Root').onCallTreeDoublClick(childNode);
            tabPanel.getActiveTab().getController().onView3(me.rRecord03.get('ORDER_NO'));
        });
    },

    onBtnReg: function () {
        var me = this;
        var grid = me.getView().down('#grid_03');
        var store = me.getViewModel().getStore('store_03');
        var store02 = me.getViewModel().getStore('store_02');
        var selectedRecords = [];

        for (var i = 0; i < store.getCount(); i++) {
            var record = store.getAt(i);

            if (record.get('CHECK_FLAG')) {
                record.set('FACTORY_CODE', gFactoryCode);
                record.set('IRU', 'IU');
                selectedRecords.push(record);
            }
        }

        if (selectedRecords.length === 0) {
            showToast('알림', '납기일을 변경할 행을 선택 해 주세요');
            return;
        }

        store.sync({
            success: function () {
                showToast('알림', '납기일을 변경하였습니다.');
                me.onView();
            },
            failure: function () {
                Ext.Msg.alert('알림', '납기일을 변경하는데 실패 하였습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.');
                return;
            },
        });
    },

    /*-------------------------------------------------------------------------
     * 이벤트명 : onView_OptionField()
     * 내용설명 : 사업장 적용
     *-------------------------------------------------------------------------*/
    onView_OptionField: function (btn) {
        var me = this;

        var opt1 = me.getView().down('#cboPlant').getValue();
        var opt2 = me.getView().down('#cbo_WareHouse_In').getValue();
        var opt3 = me.getView().down('#ORDER_STATUS').getValue();
        var opt4 = me.getView().down('#AggregationFormat').getValue();

        if (opt1 || opt2 || opt3 || opt4) {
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
        me.getView().down('#ORDER_STATUS').setValue('1');
    },

    onBtn_Menu_Click: function (menu) {
        var me = this;

        var btn = menu.up('button');

        if (btn.itemId == 'btn_SearchDate01') {
            me.onSet_BtnText(btn, '납기일', menu);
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
    onArrowLeft: function (btn) {
        var me = this;

        me.onSet_FinishDT_DATE('l');
    },

    onArrowRight: function (btn) {
        var me = this;

        me.onSet_FinishDT_DATE('r');
    },
    onSet_FinishDT_DATE: function (inr) {
        var me = this;
        var grid = me.getView().down('#grid_01');
        var YEAR = me.getView().down('#df_year').getValue();
        var currentYear = YEAR.getFullYear();
        if (inr == 'l') {
            currentYear -= 1;
            grid.down('gridcolumn[dataIndex=TOTM01QTY]').setText(currentYear - 2 + '년');
            grid.down('gridcolumn[dataIndex=TOTM02QTY]').setText(currentYear - 1 + '년');
            grid.down('gridcolumn[dataIndex=TOTM03QTY]').setText(currentYear + '년');
        } else if (inr == 'r') {
            currentYear += 1;
            grid.down('gridcolumn[dataIndex=TOTM01QTY]').setText(currentYear - 2 + '년');
            grid.down('gridcolumn[dataIndex=TOTM02QTY]').setText(currentYear - 1 + '년');
            grid.down('gridcolumn[dataIndex=TOTM03QTY]').setText(currentYear + '년');
        }
        var newDate = new Date(currentYear, YEAR.getMonth(), YEAR.getDate());

        me.getView().down('#df_year').setValue(newDate);
        me.onView();
    },

    selectAggregation: function () {
        var me = this;
        var grid = me.getView().down('#grid_01');
        var chart = Ext.ComponentQuery.query('#chart_01')[0];
        var title = chart.getCaptions().title;
        var column1 = grid.down('gridcolumn[dataIndex=MATERIAL_NAME]');
        var column2 = grid.down('gridcolumn[dataIndex=CUSTOMER_NAME]');
        if (me.getView().down('#AggregationFormat').getValue() === '04') {
            title.setText('미준수 품목 상위10개품목(단위:개)');
            column1.setHidden(false);
            column2.setHidden(true);
            // me.onView();
        } else if (me.getView().down('#AggregationFormat').getValue() === '03') {
            title.setText('미준수 초과일수 상위10개업체(단위:일수)');
            column1.setHidden(true);
            column2.setHidden(false);
            // me.onView();
        } else if (me.getView().down('#AggregationFormat').getValue() === '02') {
            title.setText('미준수 발주금액 상위10개업체(단위:백만원)');
            column1.setHidden(true);
            column2.setHidden(false);
            // me.onView();
        } else if (me.getView().down('#AggregationFormat').getValue() === '01') {
            title.setText('미준수 발주품목건수 상위10개업체');
            column1.setHidden(true);
            column2.setHidden(false);
            // me.onView();
        }
    },

    /*-------------------------------------------------------------------------
     * 이벤트명 : onView()
     * 내용설명 : 조회
     *-------------------------------------------------------------------------*/
    onView: function () {
        var me = this;
        var activeTab = me.getView().down('tabpanel').getActiveTab();

        Ext.Ajax.request({
            method: 'POST',
            url: Ext.manifest.api_url + '/com/MA/WMA360/jvINSERT_TMA301',
            params: {
                data: Ext.encode(me.onInsert_TMA301()),
            },
            success: function (response) {
                var obj = response.responseText ? Ext.JSON.decode(response.responseText) : response.responseJson;
                if (obj && obj.success == 'false') {
                    Ext.MessageBox.show({
                        title: TITLE_ERROR,
                        msg: obj.message,
                        icon: Ext.MessageBox.ERROR,
                        buttons: Ext.Msg.OK,
                    });
                    return;
                }
                if (activeTab.itemId === 'panel_01') {
                    me.onView_01();
                } else if (activeTab.itemId === 'panel_02') {
                    me.onView_02();
                }
            },
        });
    },
    /*-------------------------------------------------------------------------
     * 이벤트명 : onView_01()
     * 내용설명 : 조회
     *-------------------------------------------------------------------------*/
    onView_01: function () {
        var me = this;
        var grid = me.getView().down('#grid_01');
        var store = me.getViewModel().getStore('store_01');
        var chartStore = me.getViewModel().getStore('chartStore_01');

        var ORDER_YEAR = Ext.util.Format.date(me.getView().down('#df_year').getValue(), 'Y');
        var CBOPLANT = me.getView().down('#cboPlant').getValue().toString();
        var WAREHOUSE_IN = me.getView().down('#cbo_WareHouse_In').getValue().toString();
        var ORDER_STATUS = me.getView().down('#ORDER_STATUS').getValue();
        var AGGREGATIONFORMAT = me.getView().down('#AggregationFormat').getValue();

        var chart = me.getView().down('#chart_01');
        var nYear = Ext.util.Format.date(me.getView().down('#df_year').getValue(), 'Y');
        chart.series[0].setTitle([String(Number(nYear) - 2) + '년', String(Number(nYear) - 1) + '년', nYear + '년']);

        store.load({
            params: {
                ORDER_YEAR: ORDER_YEAR,
                CBOPLANT: CBOPLANT,
                WAREHOUSE_IN: WAREHOUSE_IN,
                ORDER_STATUS: ORDER_STATUS,
                AGGREGATIONFORMAT: AGGREGATIONFORMAT,
            },
            callback: function (records, op, success) {
                if (success) {
                    if (records.length == 0) {
                        chartStore.removeAll();
                        return;
                    }
                    me.onView_chart01();
                }
            },
        });
    },

    onView_chart01: function () {
        var me = this;
        var store = me.getViewModel().getStore('chartStore_01');

        var ORDER_YEAR = Ext.util.Format.date(me.getView().down('#df_year').getValue(), 'Y');
        var CBOPLANT = me.getView().down('#cboPlant').getValue().toString();
        var WAREHOUSE_IN = me.getView().down('#cbo_WareHouse_In').getValue().toString();
        var ORDER_STATUS = me.getView().down('#ORDER_STATUS').getValue();
        var AGGREGATIONFORMAT = me.getView().down('#AggregationFormat').getValue();

        store.load({
            params: {
                ORDER_YEAR: ORDER_YEAR,
                CBOPLANT: CBOPLANT,
                WAREHOUSE_IN: WAREHOUSE_IN,
                ORDER_STATUS: ORDER_STATUS,
                AGGREGATIONFORMAT: AGGREGATIONFORMAT,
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
    /*-------------------------------------------------------------------------
     * 이벤트명 : onView_02()
     * 내용설명 : 조회
     *-------------------------------------------------------------------------*/
    onView_02: function () {
        var me = this;
        var grid = me.getView().down('#grid_02');
        var store = me.getViewModel().getStore('store_02');
        var store_03 = me.getViewModel().getStore('store_03');

        var DELIVERY_DATE_FROM = Ext.util.Format.date(me.getView().down('#df_Search01_FromDate').getValue(), 'Ymd');
        var DELIVERY_DATE_TO = Ext.util.Format.date(me.getView().down('#df_Search01_ToDate').getValue(), 'Ymd');
        var CBOPLANT = me.getView().down('#cboPlant').getValue().toString();
        var WAREHOUSE_IN = me.getView().down('#cbo_WareHouse_In').getValue().toString();
        var ORDER_STATUS = me.getView().down('#ORDER_STATUS').getValue();

        store.load({
            params: {
                DELIVERY_DATE_FROM: DELIVERY_DATE_FROM,
                DELIVERY_DATE_TO: DELIVERY_DATE_TO,
                CBOPLANT: CBOPLANT,
                WAREHOUSE_IN: WAREHOUSE_IN,
                ORDER_STATUS: ORDER_STATUS,
            },
            callback: function (records, op, success) {
                if (success) {
                    if (records.length == 0) {
                        store_03.removeAll();
                        return;
                    }
                    store_03.removeAll();
                    grid.getSelectionModel().select(me.rSelect02);
                }
            },
        });
    },
    onView_03: function () {
        var me = this;
        var grid = me.getView().down('#grid_03');
        var store = me.getViewModel().getStore('store_03'); //디테일 그리드

        var DELIVERY_DATE_FROM = Ext.util.Format.date(me.getView().down('#df_Search01_FromDate').getValue(), 'Ymd');
        var DELIVERY_DATE_TO = Ext.util.Format.date(me.getView().down('#df_Search01_ToDate').getValue(), 'Ymd');
        var CUSTOMER_CODE = me.rRecord02.get('CUSTOMER_CODE');
        var WAREHOUSE_IN = me.getView().down('#cbo_WareHouse_In').getValue().toString();
        var CBOPLANT = me.getView().down('#cboPlant').getValue().toString();

        store.load({
            params: {
                DELIVERY_DATE_FROM: DELIVERY_DATE_FROM,
                DELIVERY_DATE_TO: DELIVERY_DATE_TO,
                CUSTOMER_CODE: CUSTOMER_CODE,
                WAREHOUSE_IN: WAREHOUSE_IN,
                CBOPLANT: CBOPLANT,
            },
            callback: function (records, op, success) {
                if (success) {
                    if (records.length == 0) {
                        return;
                    }
                    me.rRecord03 = false;
                    me.rSelect03 = 0;
                }
            },
        });
    },
    onInsert_TMA301: function () {
        var me = this;

        var activeTab = me.getView().down('tabpanel').getActiveTab();
        let items = {};

        var store = me.getViewModel().getStore('store_01');

        if (activeTab.itemId === 'panel_01') {
            items['FACTORY_CODE'] = gFactoryCode;
            items['FROM_DATE'] = Ext.util.Format.date(me.getView().down('#df_year').getValue(), 'Y') - 2 + '0101';
            items['TO_DATE'] = Ext.util.Format.date(me.getView().down('#df_year').getValue(), 'Y') + '1231';
            items['CUR_DATE'] = Ext.util.Format.date(getServerDateSync(), 'Ymd');
            items['STATUS_GBN'] = me.getView().down('#ORDER_STATUS').getValue();
        } else if (activeTab.itemId === 'panel_02') {
            items['FACTORY_CODE'] = gFactoryCode;
            items['FROM_DATE'] = Ext.util.Format.date(me.getView().down('#df_Search01_FromDate').getValue(), 'Ymd');
            items['TO_DATE'] = Ext.util.Format.date(me.getView().down('#df_Search01_ToDate').getValue(), 'Ymd');
            items['CUR_DATE'] = Ext.util.Format.date(getServerDateSync(), 'Ymd');
            items['STATUS_GBN'] = me.getView().down('#ORDER_STATUS').getValue();
        }
        return items;
    },
    onAxisLabelRender: function (axis, label, layoutContext) {
        var me = this;
        return Ext.util.Format.number(label, '0,000');
    },
    onBarTipRender: function (tooltip, record, item) {
        var me = this;

        var fieldIndex = Ext.Array.indexOf(item.series.getYField(), item.field),
            title = item.series.getTitle()[fieldIndex];

        tooltip.setHtml(title + ' ' + record.get('CUSTOMER_NAME') + '<br>' + Ext.util.Format.number(record.get(item.field), '0,000'));
    },
});
