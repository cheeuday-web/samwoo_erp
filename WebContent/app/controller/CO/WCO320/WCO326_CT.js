/***************************************************************************
 * 프로그램명 : 구매자재>기준정보>구매단가 현황
 * 파  일  명 : WCO326_VW.js
 * 작  성  자 : 김정홍
 * 작  성  일 : 2025.01.06
 * 수정이력 
 *    1. 
 *       - 수정자   : 
 *       - 수정내역 :  
 
 * 설      명 : 구매단가 현황 조회 controller
 ***************************************************************************/
Ext.define('iPlusERP.controller.CO.WCO320.WCO326_CT', {
    extend: 'Ext.app.ViewController',

    alias: 'controller.WCO326_CT',

    rRecord: false,
    rSelect: 0,

    init: function () {
        //view 시작 컨트롤
        this.control({
            WCO326_VW: {},
            'WCO326_VW textfield': {
                keypress: 'onKeyPress',
            },
            'WCO326_VW grid': {
                select: this.onSelect,
            },
            'WCO326_VW checkcolumn': {
                beforecheckchange: this.onbeforecheckchange,
            },
            'WCO326_VW button': {
                click: this.onBtnClick,
            },
            'WCO326_VW combo': {
                select: this.onComboSelect,
            },
        });

        this.onInit();
    },
    onInit: function () {
        var me = this;
        me.onSetCombo01();
        me.onSetCombo02();
        me.getView().down('#cboPlant').setValue(['001', '002', '003']);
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
    onSetCombo02: function () {
        var me = this;

        let itemGbn = 'A';
        let itemId = me.getView().down('#cboMatCataGbn').getValue();
        if (itemId == '1120202' || itemId == '1120402') {
            itemGbn = 'A';
        } else if (itemId == '1120802' || itemId == '1120902' || itemId == '1121004') {
            itemGbn = 'B';
        }
        if (itemId == '1120502') {
            itemGbn = 'C';
        }

        var store = this.getViewModel().getStore('storeCombo_02');
        store.load({
            params: {
                ITEM_GBN: itemGbn,
            },
            callback: function (records, op, success) {
                if (success) {
                }
            },
        });
    },
    onSetCombo03: function (ITEM_KIND1) {
        var me = this;

        var store = this.getViewModel().getStore('storeCombo_03');
        store.load({
            params: {
                ITEM_KIND1: ITEM_KIND1,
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
    onComboSelect: function (field) {
        var me = this;

        switch (field.itemId) {
            case 'cboMatCataGbn': {
                me.getView().down('#ITEM_KIND1').setValue(null);
                me.getView().down('#ITEM_KIND2').setValue(null);
                me.getView().down('#ITEM_KIND3').setValue(null);

                me.getView().down('#ITEM_KIND1').getStore().removeAll();
                me.getView().down('#ITEM_KIND2').getStore().removeAll();
                me.getView().down('#ITEM_KIND3').getStore().removeAll();

                me.onSetCombo02();
                break;
            }
            case 'ITEM_KIND1': {
                // 대분류
                me.getView().down('#ITEM_KIND2').setValue(null);
                me.getView().down('#ITEM_KIND3').setValue(null);

                me.getView().down('#ITEM_KIND2').getStore().removeAll();
                me.getView().down('#ITEM_KIND3').getStore().removeAll();

                me.onSetCombo03(field.getValue());
                break;
            }
            case 'ITEM_KIND2': {
                // 대분류
                me.getView().down('#ITEM_KIND3').setValue(null);
                me.onSetCombo04(me.getView().down('#ITEM_KIND1').getValue(), field.getValue());
                break;
            }
        }
    },

    onView_SearchField: function (btn) {
        var me = this;

        var search1 = me.getView().down('#tf_MaterialCode').getValue(),
            search2 = me.getView().down('#tf_MaterialName').getValue(),
            search3 = me.getView().down('#tf_MaterialSpec').getValue(),
            search4 = me.getView().down('#CUSTOMER_NAME').getValue(),
            search5 = me.getView().down('#MANUFACTORY').getValue(),
            search6 = me.getView().down('#PART_NO').getValue();
        if (search1 || search2 || search3 || search4 || search5 || search6) {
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

        me.getView().down('#tf_MaterialCode').setValue('');
        me.getView().down('#tf_MaterialName').setValue('');
        me.getView().down('#tf_MaterialSpec').setValue('');
        me.getView().down('#CUSTOMER_NAME').setValue('');
        me.getView().down('#MANUFACTORY').setValue('');
        me.getView().down('#PART_NO').setValue('');
    },
    onView_OptionField: function (btn) {
        var me = this;

        var opt1 = me.getView().down('#cboPlant').getValue(),
            opt2 = me.getView().down('#cboMatCataGbn').getValue(),
            opt3 = me.getView().down('#ITEM_KIND1').getValue(),
            opt4 = me.getView().down('#ITEM_KIND2').getValue(),
            opt5 = me.getView().down('#ITEM_KIND3').getValue();
        if (opt1 || opt2 || opt3 || opt4 || opt5) {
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
        me.getView().down('#cboMatCataGbn').setValue(null);
        me.getView().down('#ITEM_KIND1').setValue(null);
        me.getView().down('#ITEM_KIND2').setValue(null);
        me.getView().down('#ITEM_KIND3').setValue(null);
    },

    onKeyPress: function (textfield, event, options) {
        if (event.getKey() == event.ENTER) {
            //Key와 ENTER 가 같다
            this.onView(); //onView 함수 호출
        }
    },
    onView: function () {
        var me = this;
        var grid = me.getView().down('#grid_Material');
        var store = me.getViewModel().getStore('gridStore_Material');

        store.load({
            params: {
                MATERIAL_CODE: me.getView().down('#tf_MaterialCode').getValue(), //tf_MaterialCode의 value 값을 파라미터로 보냄
                MATERIAL_NAME: me.getView().down('#tf_MaterialName').getValue(),
                MATERIAL_SPEC: me.getView().down('#tf_MaterialSpec').getValue(),
                CUSTOMER_NAME: me.getView().down('#CUSTOMER_NAME').getValue(),
                MANUFACTORY: me.getView().down('#MANUFACTORY').getValue(),
                PART_NO: me.getView().down('#PART_NO').getValue(),
                PLANT_CODE: me.getView().down('#cboPlant').getValue().toString(),
                MATCATAGBN: me.getView().down('#cboMatCataGbn').getValue(),
                ITEM_KIND1: me.getView().down('#ITEM_KIND1').getValue(),
                ITEM_KIND2: me.getView().down('#ITEM_KIND2').getValue(),
                ITEM_KIND3: me.getView().down('#ITEM_KIND3').getValue(),
            },
            callback: function (records, op, success) {
                if (success) {
                    if (records.length == 0) {
                        return;
                    }

                    grid.getView().refresh();
                    grid.view.bufferedRenderer.scrollTo(me.rSelect, false);
                    grid.getView().focusRow(me.rSelect);
                    grid.getSelectionModel().select(me.rSelect);
                }
            },
        });
    },
    onSelect: function (rowmodel, record, index, eOpts) {
        var me = this;
        me.rRecord = record;
        me.rSelect = index;
    },
    onBtnClick: function (btn) {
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
            case 'btn_Move_WCO315_VW': {
                me.onMove_WCO315_VW(btn);
                break;
            }
        }
    },
    onMove_WCO315_VW: function (btn) {
        var me = this;

        if (!me.rRecord) {
            Ext.Msg.alert('알림', '품목을 선택하세요.');
            return;
        }

        var tabPanel = Ext.getCmp('ContentPanel');

        var tree = Ext.ComponentQuery.query('Tree')[0];
        var store = tree.getStore();

        var childNode = store.findRecord('viewType', 'WCO315_VW');
        if (!childNode) {
            var xtype = onCreateTap('WCO315_VW', '구매단가등록');
            tabPanel.getActiveTab().getController().onView3(me.rRecord.get('MATERIAL_CODE'));
            return;
        }

        var parentNode = store.findRecord('id', childNode.get('MOCODE'));
        parentNode.expand(false, function (aoChildren) {
            tree.getSelectionModel().select(childNode);
            iPlusERP.getApplication().getController('Root').onCallTreeDoublClick(childNode);
            tabPanel.getActiveTab().getController().onView3(me.rRecord.get('MATERIAL_CODE'));
        });
    },
    onbeforecheckchange: function (checkcolumn, rowIndex, checked, eOpts) {
        var me = this;

        var grid = checkcolumn.view;

        grid.getSelectionModel().select(rowIndex);

        if (checkcolumn.dataIndex == 'DEFAULT_CUST') {
            return false;
        }
    },
});
