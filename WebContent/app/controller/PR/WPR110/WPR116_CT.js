Ext.define('iPlusERP.controller.PR.WPR110.WPR116_CT', {
    extend: 'Ext.app.ViewController',

    alias: 'controller.WPR116_CT',

    rSelect: 0,
    rRecord: false,

    init: function () {
        this.control({
            'WPR116 menu': {
                show: this.onMenu_Show,
                click: this.onMenu_Click,
                mouseover: this.onMenu_MouseOver,
            },
            'WPR116 button': {
                click: this.onBtn_Click,
            },
            'WPR116 #grid_01': {
                edit: this.onEdit,
            },
        });
        this.onInit();
    },
    onInit: function () {
        var me = this;
        me.onSetCombo01();
    },

    onSetCombo01: function () {
        var me = this;

        var store = this.getViewModel().getStore('storeCombo_01');
        store.load({
            params: {
                TAC_CODE: 'A0401',
                DR_CR_FLAG: '0',
            },
            callback: function (records, op, success) {
                if (success) {
                }
            },
        });
    },

    // 조회버튼 클릭
    onView: function () {
        var me = this,
            grid = me.getView().down('#grid_01'),
            store = me.getViewModel().getStore('gridStore_01'),
            SEARCH_YEAR = Ext.util.Format.date(me.getView().down('#df_year').getValue(), 'Y'),
            searchItem = me.getView().down('#searchItem').getValue(),
            searchManufactory = me.getView().down('#searchManufactory').getValue(),
            searchPartNo = me.getView().down('#searchPartNo').getValue(),
            PLANT_CODE = me.getView().down('#cboPlant').getValue().toString(),
            MATERIAL_FLAG = me.getView().down('#combo_01').getValue().toString(),
            SEARCH_MATCODE = me.getView().down('#SearchMaterialCode').getValue(),
            GUBUN = me.getView().down('#combo_02').getValue();
        store.load({
            params: {
                SEARCH_YEAR: SEARCH_YEAR,
                SEARCH_ITEM: searchItem,
                SEARCH_MANUFACTORY: searchManufactory,
                SEARCH_PARTNO: searchPartNo,
                PLANT_CODE: PLANT_CODE,
                MATERIAL_FLAG: MATERIAL_FLAG,
                SEARCH_MATCODE: SEARCH_MATCODE,
                GUBUN: GUBUN,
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
        var store = me.getViewModel().getStore('gridStore_01');

        var selectedRecords = [];

        for (var i = 0; i < store.getCount(); i++) {
            var record = store.getAt(i);
            if (record.dirty) {
                if (record.get('SELECT')) {
                    selectedRecords.push(record);
                }
            }
        }
        if (selectedRecords.length === 0) {
            showToast('알림', '안전재고 변경건을 선택해 주세요.');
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

    onEdit: function (editor, context, eOpts) {
        if (context.record.dirty) {
            context.record.set('SELECT', true);
        }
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
        var year = Ext.util.Format.date(me.getView().down('#df_year').getValue(), 'Y');
        var header = me.getView().down('#header');
        header.setText(year + '년도');
    },

    onView_SearchField: function (btn) {
        var me = this,
            search1 = me.getView().down('#searchItem').getValue(),
            search2 = me.getView().down('#searchManufactory').getValue(),
            search3 = me.getView().down('#searchPartNo').getValue();
        menu = btn.up('toolbar').ownerCt;

        if (search1 || search2 || search3) {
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
        me.getView().down('#searchManufactory').setValue('');
        me.getView().down('#searchPartNo').setValue('');
    },

    onView_OptionField: function (btn) {
        var me = this,
            opt1 = me.getView().down('#cboPlant').getValue(),
            opt2 = me.getView().down('#combo_01').getValue(),
            opt3 = me.getView().down('#SearchMaterialCode').getValue(),
            opt4 = me.getView().down('#combo_02').getValue(),
            menu = btn.up('toolbar').ownerCt;

        if (opt1 || opt2 || opt3 || opt4) {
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
        me.getView().down('#combo_01').setValue('');
        me.getView().down('#SearchMaterialCode').setValue('');
        me.getView().down('#combo_02').setValue('');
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

    onRenderer: function (value) {
        var me = this;
        return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
    },
    onRendererBg: function (value, meta, record) {
        var me = this;
        if (record.get('PER') < 50) {
            meta.tdStyle = 'background-color:red; color:white;';
        } else if (record.get('PER') >= 50 && record.get('PER') < 90) {
            meta.tdStyle = 'background-color:orange;';
        } else if (record.get('PER') > 120) {
            meta.tdStyle = 'background-color:red; color:white;';
        }
        if (typeof value === 'number') {
            return value > 0 ? Ext.util.Format.number(value, '0,000.00') : '';
        } else {
            return value;
        }
    },
});
