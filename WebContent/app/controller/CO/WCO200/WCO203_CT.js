Ext.define('iPlusERP.controller.CO.WCO200.WCO203_CT', {
    extend: 'Ext.app.ViewController',

    alias: 'controller.WCO203_CT',

    rSelect: 0,
    rSelectMaterial: '',

    init: function () {
        this.control({
            WCO203_VW: {},
            'WCO203_VW grid': {
                itemdblclick: this.onItemdblClick,
            },
            'WCO203_VW fieldset textfield': {
                keydown: this.onKeyDown,
            },
            'WCO203_VW fieldset combo': {
                change: this.onChange,
            },
            'WCO203_VW button': {
                click: this.onBtnClick,
            },
        });

        this.onSetCombo02(); // 대분류
        //		onSetCommonCombo(this, 'cboStore_DeleteFlag', '122');	//사용여부
    },

    onKeyUp: function (field, event) {
        var me = this;

        if (event.getKey() == event.ENTER) {
            me.onView();
        }
    },

    onSetCombo02: function () {
        var me = this;

        var store = this.getViewModel().getStore('cboStore_BUSINESS_KIND1');
        store.load({
            params: {
                GBN: 'A',
            },
            callback: function (records, op, success) {
                if (success) {
                }
            },
        });
    },

    onSetCombo03: function (ITEM_KIND1) {
        var me = this;

        var store = this.getViewModel().getStore('cboStore_BUSINESS_KIND2');
        store.load({
            params: {
                GBN: 'A',
                KIND_CODE1: ITEM_KIND1,
            },
            callback: function (records, op, success) {
                if (success) {
                }
            },
        });
    },

    onSetCombo04: function (ITEM_KIND1, ITEM_KIND2) {
        var me = this;

        var store = this.getViewModel().getStore('storeCombo_04');
        store.load({
            params: {
                ITEM_KIND1: ITEM_KIND1,
                ITEM_KIND2: ITEM_KIND2,
            },
            callback: function (records, op, success) {
                if (success) {
                }
            },
        });
    },

    onBtnClick: function (btn) {
        var me = this;

        switch (btn.itemId) {
            case 'btn_Move_WCO202_VW': {
                me.onBtn_Move_WCO202_VW(btn);

                break;
            }
        }
    },

    onBtn_Move_WCO202_VW: function (btn) {
        var me = this;

        var dataview = me.getView().down('#gridCustomer');
        var sm = dataview.getSelectionModel().getSelection()[0];

        if (!sm) {
            Ext.Msg.alert('알림', '거래처를 선택하세요.');
            return;
        }

        me.onSetMove_WCO202(sm);
    },

    onKeyDown: function (textfield, event, options) {
        var me = this;

        if (event.getKey() == event.ENTER) {
            this.onView();
        }
    },

    onView: function () {
        var me = this;

        var grid = this.getView().down('#gridCustomer');
        var store = this.getViewModel().getStore('storeCustMain');
        store.load({
            params: {
                BUSINESS_KIND1: me.getView().down('#combo_01').getValue() ? me.getView().down('#combo_01').getValue() : '',
                BUSINESS_KIND2: me.getView().down('#combo_02').getValue() ? me.getView().down('#combo_02').getValue() : '',
                SEARCH_ITEM_NAME: me.getView().down('#tf_Search').getValue(),
                USE_FLAG: me.getView().down('#combo_03').getValue() ? me.getView().down('#combo_03').getValue() : '',
                TEL_NO: me.getView().down('#tf_TelNo').getValue(),
            },
            callback: function (records, op, success) {
                if (success) {
                    if (records.length == 0) {
                        return;
                    }

                    grid.getView().refresh();
                }
            },
        });
    },
    onExcel: function () {
        var me = this;

        var grid = me.getView().down('grid');
        var store = grid.getStore();

        if (store.getCount() > 0) {
            grid.saveDocumentAs({
                type: 'xlsx',
                title: '거래처현황',
                fileName: '거래처현황.xlsx',
                includeSummary: true,
            });
        }
    },
    onChange: function (field, record) {
        var me = this;

        var fValue = field.getValue();

        switch (field.itemId) {
            case 'combo_01': {
                // 대분류
                field.getTrigger('clear')[field.getValue() ? 'show' : 'hide']();
                me.getView().down('#combo_02').setValue(null);
                me.onSetCombo03(field.getValue());
                break;
            }
            case 'tf_Search': {
                // 통합검색
                if (fValue == '') {
                    field.getTrigger('clear').hide();
                    lastFilterValue = fValue;
                } else if (fValue && fValue !== lastFilterValue) {
                    field.getTrigger('clear')[fValue.length > 0 ? 'show' : 'hide']();
                    lastFilterValue = fValue;
                }
                break;
            }
            case 'tf_TelNo': {
                // 통합검색
                if (fValue == '') {
                    field.getTrigger('clear').hide();
                    lastFilterValue = fValue;
                } else if (fValue && fValue !== lastFilterValue) {
                    field.getTrigger('clear')[fValue.length > 0 ? 'show' : 'hide']();
                    lastFilterValue = fValue;
                }
                break;
            }
            case 'combo_03': {
                // 사용구분
                field.getTrigger('clear')[field.getValue() ? 'show' : 'hide']();
                break;
            }
        }
    },

    onSetMove_WCO202: function (record) {
        var me = this;

        var tabPanel = Ext.getCmp('ContentPanel');

        try {
            onCreateTapMove('WCO202', replaceLocale('거래처등록'), 'A0314', 'A0316');

            tabPanel.getActiveTab().down('#txtSearchItemName').setValue(record.get('CUSTOMER_CODE'));
            tabPanel.getActiveTab().getController().onView();
        } catch (e) {}
    },

    onItemdblClick: function (dv, record, item, index, e) {
        var me = this;

        var tabPanel = Ext.getCmp('ContentPanel');

        if (!tabPanel) {
            // 그럴일은 없지만 contentPanel에 없을 경우 에러방지를 위해
            return;
        }

        var nViewExist = false,
            xType = 'WCO202_VW',
            tTitle = '거래처마스터 등록';

        // 이전에 띄운 화면이면 이전화면 활성화
        tabPanel.items.each(function (c) {
            if (c.id == xType) {
                Ext.suspendLayouts(false);
                tabPanel.setActiveTab(c.id);
                nViewExist = true;
                Ext.resumeLayouts(true);
            }
        });

        if (nViewExist == true) {
            // 이전에 실행view이면 빠져나감
            document.title = document.title.split(' - ')[0] + ' - ' + tTitle;
            tabPanel.getActiveTab().down('#txtSearchCustomerCode').setValue(record.get('CUSTOMER_CODE'));
            tabPanel.getActiveTab().getController().onView();
            return;
        }

        xType = Ext.create({
            title: tTitle,
            xtype: xType,
            id: xType,
        });

        Ext.suspendLayouts(false);
        tabPanel.add(xType).show(); // 호출한 view를 tabPanel에 추가
        tabPanel.setActiveTab(xType); // 추가된 panel의 활성화처리 ==> 하지않으면 tab만 추가되고 이전 tab 앞으로 나오지 않음
        Ext.resumeLayouts(true);
        document.title = document.title.split(' - ')[0] + ' - ' + tTitle; // 브라우져 상단에 프로그램명을 보여줌

        xType.down('#txtSearchCustomerCode').setValue(record.get('CUSTOMER_CODE'));
        tabPanel.getActiveTab().getController().onView();
    },

    onClearTriggerClick: function (field) {
        var me = this;

        field.setValue('');
    },
});
