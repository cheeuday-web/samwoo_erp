/***************************************************************************
 * 프로그램명 : 구매관리 > 자재출고관리 > 월별출고집계
 * 파  일  명 : WMA502_CT
 * 작  성  자 : 김정홍
 * 작  성  일 : 2025.01.09
 * 테  이  블 : 
 * 참조 테이블:
 * 
 * 수정이력 
 *    1. 
 *       - 수정자   : 
 *       - 수정내역 : 

 * 설      명 : 월별출고집계 controller
 ***************************************************************************/
Ext.define('iPlusERP.controller.MA.WMA500.WMA502_CT', {
    extend: 'Ext.app.ViewController',
    alias: 'controller.WMA502_CT',

    rRecord: false,

    init: function () {
        this.control({
            WMA502: {},
            'WMA502 button': {
                click: this.onBtn_Click,
            },
            'WMA502 textfield': {
                keyup: this.onKeyUp,
            },
        });
        this.onInit();
    },
    onInit: function () {
        var me = this;
        me.onSetMaterialFlag();
        me.onSet_cboStore_WareHouse_Out();
        me.onSet_cboStore_WareHouse_In();
    },
    onSetMaterialFlag: function () {
        var me = this;

        var store = this.getViewModel().getStore('panelStore_MaterialFlag');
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
    onSet_cboStore_WareHouse_Out: function () {
        var me = this;

        var store = this.getViewModel().getStore('panelStore_WareHouse_01');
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

    onView: function () {
        var me = this;
        me.onView_01();
    },

    onView_01: function () {
        var me = this;

        var grid = me.getView().down('#grid_01');
        var store = me.getViewModel().getStore('store_01');
        store.load({
            params: {
                FACTORY_CODE: gFactoryCode,
                TARGET_DATE: Ext.util.Format.date(me.getView().down('#df_year').getValue(), 'Y'),
                MATERIAL_CODE: me.getView().down('#searchItemNo').getValue(),
                MATERIAL_NAME: me.getView().down('#searchItemName').getValue(),
                MATERIAL_SPEC: me.getView().down('#searchItemSpec').getValue(),
                SEARCH_NAME: me.getView().down('#tf_Search').getValue(),
                PLANT_CODE: me.getView().down('#cboPlant').getValue().toString(),
                MATERIAL_FLAG: me.getView().down('#cbo_MaterialFlag').getValue().toString(),
                WAREHOUST_OUT: me.getView().down('#cbo_WareHouse_Out').getValue().toString(),
                WAREHOUST_IN: me.getView().down('#cbo_WareHouse_In').getValue().toString(),
            },
            callback: function (records, op, success) {
                if (success) {
                    var findRecord = store.findRecord('MATERIAL_CODE', me.rRecord ? me.rRecord.get('MATERIAL_CODE') : '', 0, false, false, true);
                    if (findRecord) {
                        grid.setFocused(findRecord);
                        grid.setSelection(findRecord);
                    }
                }
            },
        });
    },

    onBtn_Click: function (btn) {
        var me = this;

        switch (btn.itemId) {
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
            case 'btn_ArrowLeft': {
                me.onArrowLeft(btn);
                break;
            }
            case 'btn_ArrowRight': {
                me.onArrowRight(btn);
                break;
            }
            case 'btnCalc': {
                me.onCalc(btn);
                break;
            }
        }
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

        var YEAR = me.getView().down('#df_year').getValue();
        var currentYear = YEAR.getFullYear();
        if (inr == 'l') {
            currentYear -= 1;
        } else if (inr == 'r') {
            currentYear += 1;
        }
        var newDate = new Date(currentYear, YEAR.getMonth(), YEAR.getDate());

        me.getView().down('#df_year').setValue(newDate);
        me.onView();
    },

    onKeyUp: function (field, event, options) {
        var me = this;

        switch (field.itemId) {
            case 'searchItemNo':
            case 'searchItemName':
            case 'searchItemSpec': {
                if (event.getKey() == event.ENTER) {
                    var btn = me.getView().down('#btn_Search');
                    this.onView_SearchField(btn);
                }
                break;
            }
            case 'tf_Search': {
                if (event.getKey() == event.ENTER) {
                    me.onView();
                }
                break;
            }
        }
    },

    onView_SearchField: function (btn) {
        var me = this;

        var search1 = me.getView().down('#searchItemNo').getValue(),
            search2 = me.getView().down('#searchItemName').getValue(),
            search3 = me.getView().down('#searchItemSpec').getValue();

        if (search1 || search2 || search3) {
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

        me.getView().down('#searchItemNo').setValue('');
        me.getView().down('#searchItemName').setValue('');
        me.getView().down('#searchItemSpec').setValue('');
    },

    onView_OptionField: function (btn) {
        var me = this;

        var opt1 = me.getView().down('#cboPlant').getValue(),
            opt2 = me.getView().down('#cbo_MaterialFlag').getValue(),
            opt3 = me.getView().down('#cbo_WareHouse_Out').getValue(),
            opt4 = me.getView().down('#cbo_WareHouse_In').getValue();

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

        me.getView().down('#cboPlant').setValue(['001', '002', '003']);
        me.getView().down('#cbo_MaterialFlag').setValue(null);
        me.getView().down('#cbo_WareHouse_Out').setValue(null);
        me.getView().down('#cbo_WareHouse_In').setValue(null);
    },

    onCalc: function (btn) {
        var me = this;

        var myObj = {};

        Ext.Ajax.request({
            url: Ext.manifest.api_url + '/com/MA/WMA500/jvWMA502_01_IUD',
            method: 'POST',
            async: false,
            params: {
                data: Ext.util.JSON.encode(myObj),
            },
            success: function (response) {
                showToast('알림', '단가 계산 배치 처리가 완료되었습니다.');
                return;
            },
            failure: function () {
                Ext.Msg.alert('알림', '단가 계산 배치 처리하는데 실패 하였습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.');
                return;
            },
        });
    },

    onClearTriggerClick: function (field) {
        var me = this;

        field.setValue('');
    },
});
