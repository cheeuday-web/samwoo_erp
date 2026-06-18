/***************************************************************************
 * 프로그램명 : 경영관리 > 회계관리 > 지출결의내역 집계
 * 파  일  명 : WAC414
 * 작  성  자 : 최소연
 * 작  성  일 : 2025.09
 * 테  이  블 :
 * 참조 테이블:
 * 설      명 : 지출결의내역 집계 Controller
 ***************************************************************************/
Ext.define('iPlusERP.view.AC.WAC410.WAC414Controller', {
    extend: 'Ext.app.ViewController',
    alias: 'controller.WAC414',

    rSelectRecord: false,
    rClickField: false,

    init: function () {
        this.control({
            WAC414: {
                boxready: 'onBoxReady',
            },
            'WAC414 button': {
                click: this.onBtn_Click,
            },
        });
    },

    // 상세조건 버튼 관련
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
        }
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
        var me = this;

        switch (btn.itemId) {
            case 'btn_ArrowLeft':
            case 'btn_ArrowRight': {
                var WORKDT_DATE = me.getView().down('#df_year').getValue();

                if (inr == 'l') {
                    WORKDT_DATE.setYear(WORKDT_DATE.getFullYear() - 1);
                } else if (inr == 'r') {
                    WORKDT_DATE.setYear(WORKDT_DATE.getFullYear() + 1);
                }
                me.getView().down('#df_year').setValue(WORKDT_DATE);
                me.onView();
                break;
            }
        }
    },

    onBoxReady: function () {
        var me = this;
    },

    onView01:function (){
        var me = this;
        var grid = me.getView().down('#grid_01');
        var store = me.getViewModel().getStore('store_01');
        var searchYear = Ext.util.Format.date(me.getView().down('#df_year').getValue(), 'Y');

        store.load({
            params: {
                FACTORY_CODE: gFactoryCode,
                EMPLOYEE_NO: gUserId,
                SEARCH_YEAR: searchYear
            },
            callback: function (records, operation, success) {
                if (success) {
                    if (records.length == 0) {
                        return;
                    }
                }
            },
        });
    },
    onView02:function (){
        var me = this;
        var grid = me.getView().down('#grid_02');
        var store = me.getViewModel().getStore('store_02');
        var searchYear = Ext.util.Format.date(me.getView().down('#df_year').getValue(), 'Y');

        store.load({
            params: {
                FACTORY_CODE: gFactoryCode,
                EMPLOYEE_NO: gUserId,
                SEARCH_YEAR: searchYear
            },
            callback: function (records, operation, success) {
                if (success) {
                    if (records.length == 0) {
                        return;
                    }
                }
            },
        });
    },
    onView03:function (){
        var me = this;
        var grid = me.getView().down('#grid_03');
        var store = me.getViewModel().getStore('store_03');
        var searchYear = Ext.util.Format.date(me.getView().down('#df_year').getValue(), 'Y');

        store.load({
            params: {
                FACTORY_CODE: gFactoryCode,
                EMPLOYEE_NO: gUserId,
                SEARCH_YEAR: searchYear
            },
            callback: function (records, operation, success) {
                if (success) {
                    if (records.length == 0) {
                        return;
                    }
                }
            },
        });
    },
    onView04:function (){
        var me = this;
        var grid = me.getView().down('#grid_04');
        var store = me.getViewModel().getStore('store_04');
        var searchYear = Ext.util.Format.date(me.getView().down('#df_year').getValue(), 'Y');

        store.load({
            params: {
                FACTORY_CODE: gFactoryCode,
                EMPLOYEE_NO: gUserId,
                SEARCH_YEAR: searchYear
            },
            callback: function (records, operation, success) {
                if (success) {
                    if (records.length == 0) {
                        return;
                    }
                }
            },
        });
    },
    onView05:function (){
        var me = this;
        var grid = me.getView().down('#grid_05');
        var store = me.getViewModel().getStore('store_05');
        var searchYear = Ext.util.Format.date(me.getView().down('#df_year').getValue(), 'Y');

        store.load({
            params: {
                FACTORY_CODE: gFactoryCode,
                EMPLOYEE_NO: gUserId,
                SEARCH_YEAR: searchYear
            },
            callback: function (records, operation, success) {
                if (success) {
                    if (records.length == 0) {
                        return;
                    }
                }
            },
        });
    },

    // 조회 버튼 클릭시
    onView: function () {
        var me = this;
        me.onView01();
        me.onView02();
        me.onView03();
        me.onView04();
        me.onView05();
    },
});
