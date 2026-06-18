/***************************************************************************
 * 프로그램명 : 생산관리>생산실적관리>생산입고집계
 * 파  일  명 : WPR508Controller
 * 작  성  자 : 손다연
 * 작  성  일 : 2020.01.07
 * 테  이  블 : 	
 * 참조 테이블: 
 * 수정이력 
 *    1. 2020.01.07
 *       - 수정자   : 손다연
 *       - 수정내역 : 
 * 설      명 : 생산입고집계 controller
 ***************************************************************************/
Ext.define('iPlusERP.controller.PR.WPR500.WPR508Controller', {
    extend: 'Ext.app.ViewController',

    alias: 'controller.WPR508',

    init: function () {
        this.control(
            {
                'WPR508_VW': {
                    show: this.onShow
                },
                'WPR507_VW menu': {
                    show: this.onMenu_Show,
                    click: this.onMenu_Click,
                    mouseover: this.onMenu_MouseOver
                },
                'WPR508_VW textfield': {
                    keypress: this.onKeyPress
                },
                'WPR508_VW button': {
                    click: this.onClick_Btn
                }
            }
        );

    },

	
    onShow: function () {
        var me = this;

        me.onView();
    },

    onMenu_Show: function (menu, item) {
        var me = this,
            btn = menu.up('button');

        if (!btn || !btn.ytype) {
            return;
        }

        me.rClickField = false;
    },

    onMenu_Click: function (menu, item) {
        var me = this,
            btn = menu.up('button');

        if (!btn || !btn.ytype) {
            return;
        }

        if (item && item.xtype == 'textfield') {
            me.rClickField = item;
        }
    },

    onMenu_MouseOver: function (menu, item) {
        var me = this,
            btn = menu.up('button');

        if (!btn || !btn.ytype) {
            return;
        }

        if (me.rClickField) {
            me.rClickField.focus();
            return;
        }
    },

    onView: function () {
        var me = this,
            grid = me.getView().down('#grid_01'),
            store = me.getViewModel().getStore('gridStore_01'),
            search_year = Ext.util.Format.date(me.getView().down('#df_year').getValue(), 'Y'),
            search_item = me.getView().down('#serchSaleCustName').getValue(),
            factory_code = gFactoryCode

        store.load({
            params: {
                FACTORY_CODE: factory_code,
                SEARCH_YEAR: search_year,
                SEARCH_ITEM: search_item,
                OPMAN_CODE: gUserId
            }
        });
    },

    onClick_Btn: function (btn) {
        var me = this;

        switch (btn.itemId) {
            case 'btn_Search': { // 검색
                me.onView_SearchField(btn);
                break;
            }
            case 'btn_SearchReset': { // 초기화
                me.onReset_SearchField(btn);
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

    onKeyPress: function (field, event, options) {
        var me = this,
            btn = me.getView().down('#btn_Search');

        switch (field.itemId) {
            case 'serchSaleCustName': {
                if (event.getKey() == event.ENTER) {
                    me.onView_SearchField(btn);
                }
                break;
            }
        }
    },

    onView_SearchField: function (btn) {
        var me = this,
            menu = btn.up('toolbar').ownerCt,
            search1 = me.getView().down('#serchSaleCustName').getValue();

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

        me.getView().down('#serchSaleCustName').setValue('');
    },

    onView_OptionField: function (btn) {
        var me = this,
            opt1 = me.getView().down('#cbo_Factory').getValue(),
            menu = btn.up('toolbar').ownerCt;

        if (opt1) {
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

        me.getView().down('#cbo_Factory').setValue(gFactoryCode);
    },

    onClearTrigger: function (field) {
        var me = this;

        field.setValue('');
    },

    // 검색필드 생산일자 화살표 시작
    onArrowLeft: function (btn) {
        var me = this;

        me.onSet_WorkDT_DATE(btn, 'l');
    },

    onArrowRight: function (btn) {
        var me = this;

        me.onSet_WorkDT_DATE(btn, 'r');
    },

    onSet_WorkDT_DATE: function (btn, inr) {
        var me = this,
            workdt_date = me.getView().down('#df_year').getValue();

        switch (btn.itemId) {
            case 'btn_ArrowLeft':
            case 'btn_ArrowRight': {
                if (inr == 'l') {
                    workdt_date.setYear(workdt_date.getFullYear() - 1);
                } else if (inr == 'r') {
                    workdt_date.setYear(workdt_date.getFullYear() + 1);
                }

                me.getView().down('#df_year').setValue(workdt_date);
                me.onView();
                break;
            }
        }
    },
    // 검색필드 생산일자 화살표 끝

    onExcel: function () {
        var me = this,
            grid = me.getView().down('#grid_01'),
            store = grid.getStore(),
            year = Ext.util.Format.date(me.getView().down('#df_year').getValue(), 'Y'),
            excelArray = [], win;

        if (store.getCount() < 1) {
            Ext.Msg.alert('알림', '데이터가 없습니다.');
            return;
        }

        grid.excelTitle = year + '년도 생산입고집계 현황';
        excelArray.push(grid);

        if (!win) {
            win = Ext.create('iPlusERP.view.common.window.FrmSY112_Window');
            win.getController().pCtrl = me;
            win.getController().pLocation = '';
            win.getController().pParam1 = excelArray;
            win.getController().pParam2 = '';
            win.getController().onSetExcel();
        }
        win.show();
    }
});