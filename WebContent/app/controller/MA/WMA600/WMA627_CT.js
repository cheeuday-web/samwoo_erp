/***************************************************************************
 * 프로그램명 : 구매자재>재고관리>실재고조사 등록(CNT)
 * 파  일  명 : WMA627_ST.js
 * 작  성  자 : 김정홍 
 * 작  성  일 : 2025.01.22
 * 수정이력 
 *    1. 
 *       - 수정자   : 
 *       - 수정내역 : 
 *       

 * 설      명 : 실재고조사 등록(CNT) controller
 ***************************************************************************/
Ext.define('iPlusERP.controller.MA.WMA600.WMA627_CT', {
    extend: 'Ext.app.ViewController',

    alias: 'controller.WMA627_CT',

    init: function () {
        this.control({
            WMA627: {},
            'WMA627 button': {
                click: 'onBtnClick',
            },
            'WMA627 textfield': {
                keyup: this.onKeyPress,
            },
            'WMA627 tabpanel': {
                tabchange: this.tabpanelChange,
            },
        });

        this.onInit();
    },
    /*-------------------------------------------------------------------------
     * 이벤트명 : onInit(obj)
     * 내용설명 : 초기값 설정
     *-------------------------------------------------------------------------*/
    onInit: function () {
        var me = this;
        me.onSetCombo01();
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

    onKeyPress: function (textfield, event, options) {
        if (event.getKey() == event.ENTER) {
            this.onView();
        }
    },
    onBtnClick: function (btn) {
        var me = this;

        switch (btn.itemId) {
            case 'btn_Apply': {
                me.onBtn_Menu_Click(btn); // 날짜 적용
                break;
            }
            case 'btn_Search': {
                me.onView_SearchField(btn); // 검색어로 조회
                break;
            }
            case 'btn_SearchReset': {
                me.onReset_SearchField(btn); // 검색어 초기화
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

    onBtn_Menu_Click: function (menu) {
        var me = this;

        var btn = menu.up('button');

        if (btn.itemId == 'btn_SearchDate01') {
            me.onSet_BtnText(btn, '실사등록일', menu);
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
                fromDate.setDate(fromDate.getDate() - 1);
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

    onView_SearchField: function (btn) {
        var me = this;

        var search1 = me.getView().down('#SearchItem').getValue(),
            search2 = me.getView().down('#SearchManufactory').getValue();
        if (search1 || search2) {
            btn.up('button').setText('검색어 설정됨');
        } else {
            btn.up('button').setText('검색어');
        }

        var menu = btn.up('toolbar').ownerCt;
        menu.hide();

        me.onView();
    },
    onReset_SearchField: function (btn) {
        var me = this;

        btn.up('button').setText('검색어');

        me.getView().down('#SearchItem').setValue('');
        me.getView().down('#SearchManufactory').setValue('');
    },
    onView_OptionField: function (btn) {
        var me = this;

        var opt1 = me.getView().down('#cbo_WareHouse').getValue(),
            opt2 = me.getView().down('#cboMatCataGbn').getValue();
        if (opt1 || opt2) {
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

        me.getView().down('#cbo_WareHouse').setValue(null);
        me.getView().down('#cboMatCataGbn').setValue(null);
    },

    onSetCombo01: function () {
        var me = this;

        var store = this.getViewModel().getStore('storeCombo_01');
        store.load({
            params: {
                TAC_CODE: 'A0403',
                DR_CR_FLAG: '0',
            },
            callback: function (records, op, success) {
                if (success) {
                }
            },
        });
    },

    onView: function () {
        var me = this;

        var activeTab = tabPanel.getActiveTab();

        switch (activeTab.itemId) {
            case 'panel_01': {
                me.onView_01();
                break;
            }
            case 'panel_02': {
                me.onView_02();
                break;
            }
        }

        me.onView_01();
    },
    /*-------------------------------------------------------------------------
     * 이벤트명 : onView_01()
     * 내용설명 : MAIN GRID
     *-------------------------------------------------------------------------*/
    onView_01: function () {
        var me = this;

        var grid = me.getView().down('#grid_01');
        var store = this.getViewModel().getStore('store_01');

        store.load({
            params: {
                FACTORY_CODE: gFactoryCode,
                BASE_DATE: me.getView().down('#df_base_date').getValue(),
                SEARCH_ITEM: me.getView().down('#tf_MaterialCode').getValue(),
                WAREHOUST: me.getView().down('#cbo_WareHouse').getValue().toString(),
                MATCATAGBN: me.getView().down('#cboMatCataGbn').getValue().toString(),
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

    onView_02: function () {
        var me = this;

        var grid = me.getView().down('#grid_02');
        var store = this.getViewModel().getStore('store_02');

        store.load({
            params: {
                FACTORY_CODE: gFactoryCode,
                REG_DATE_FROM: Ext.util.Format.date(me.getView().down('#df_Search01_FromDate').getValue(), 'Ymd'),
                REG_DATE_TO: Ext.util.Format.date(me.getView().down('#df_Search01_ToDate').getValue(), 'Ymd'),
                SEARCH_ITEM: me.getView().down('#tf_MaterialCode').getValue(),
                WAREHOUST: me.getView().down('#cbo_WareHouse').getValue().toString(),
                MATCATAGBN: me.getView().down('#cboMatCataGbn').getValue().toString(),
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

    onReg: function () {
        var me = this;
        var grid = me.getView().down('#grid_01');
        var store = me.getViewModel().getStore('store_01');

        var selectedRecords = [];

        for (var i = 0; i < store.getCount(); i++) {
            var record = store.getAt(i);
            if (record.dirty) {
                if (record.get('SAVE_FLAG')) {
                    record.set('FACTORY_CODE', gFactoryCode);
                    record.set('OPMAN_CODE', gUserId);
                    record.set('IUD', 'IU');
                    selectedRecords.push(record);
                }
            }
        }
        if (selectedRecords.length === 0) {
            showToast('알림', '저장할 재고를 선택해 주세요.');
            return;
        }
        store.sync({
            success: function () {
                showToast('알림', '저장 하였습니다.');
                me.onView();
            },
            failure: function () {
                Ext.Msg.alert('알림', '저장하는데 실패 하였습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.');
                return;
            },
        });
    },

    onDelete: function () {
        var me = this;
        var grid = me.getView().down('#grid_02');
        var store = me.getViewModel().getStore('store_02');

        var selectedRecords = [];

        for (var i = 0; i < store.getCount(); i++) {
            var record = store.getAt(i);
            if (record.dirty) {
                if (record.get('DELETE_FLAG')) {
                    record.set('FACTORY_CODE', gFactoryCode);
                    record.set('OPMAN_CODE', gUserId);
                    record.set('IUD', 'D');
                    selectedRecords.push(record);
                }
            }
        }
        if (selectedRecords.length === 0) {
            showToast('알림', '삭제할 재고를 선택해 주세요.');
            return;
        }
        Ext.MessageBox.show({
            title: '알림',
            msg: '등록된 재고를 삭제하시겠습니까?',
            buttons: Ext.Msg.YESNO,
            icon: Ext.MessageBox.WARNING,
            buttonText: {
                yes: '예(Y)',
                no: '아니요(N)',
            },
            fn: function (btn) {
                if (btn == 'yes') {
                    store.sync({
                        success: function () {
                            showToast('알림', '삭제 하였습니다.');
                            me.onView();
                        },
                        failure: function () {
                            Ext.Msg.alert('알림', '삭제하는데 실패 하였습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.');
                            return;
                        },
                    });
                }
            },
        });
    },

    tabpanelChange: function (tabPanel, newCard, oldCard) {
        var me = this;
        var activeTab = tabPanel.getActiveTab();

        var btnSearchDate01 = me.getView().down('#btn_SearchDate01');
        var BASE_DATE = me.getView().down('#df_base_date');

        switch (activeTab.itemId) {
            case 'panel_01': {
                btnSearchDate01.setHidden(true);
                BASE_DATE.setHidden(false);
                break;
            }
            case 'panel_02': {
                btnSearchDate01.setHidden(false);
                BASE_DATE.setHidden(true);
                break;
            }
        }
    },
});
