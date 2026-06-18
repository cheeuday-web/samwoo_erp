/***************************************************************************
 * 프로그램명 : 영업관리>매출관리>월/분기별 매출 집계
 * 파  일  명 : WSA514_CT.js
 * 작  성  자 : 손다연
 * 작  성  일 : 2019.04.26
 * 수정이력
 *    1. 2019.04.26
 *       - 수정자   : 손다연
 *       - 수정내역 :
 * 설      명 : 거래처별 수금현황[월별] 조회 및 변경하는 controller
 ***************************************************************************/

/*=========================================================================
 * 주요 이벤트
 *-------------------------------------------------------------------------
 *	1) onView()
 *		- 조회버튼 클릭
 *	2) onReg()
 *		- 입력 또는 수정된 작업실 데이터 저장
 *=========================================================================*/

Ext.define('iPlusERP.controller.SA.WSA510.WSA514_CT', {
    extend: 'Ext.app.ViewController',

    alias: 'controller.WSA514_CT',

    rDeptRecords: '',

    init: function () {
        this.control({
            WSA514_VW: {
                boxready: 'onBoxReady',
            },
            'WSA514_VW tabpanel': {
                tabchange: this.onTabChange,
            },
            'WSA514_VW combo': {
                // render: this.onRender,
                change: this.onChange,
                select: this.onSelect_Combo,
                keydown: this.onKeyDown,
            },
            'WSA514_VW textfield': {
                // change: this.onChange,
                keydown: this.onKeyDown,
            },
            'WSA514_VW button': {
                click: this.onClick_Btn,
            },
            'WSA514_VW datefield': {
                change: this.onChange,
            },
            'WSA514_VW menu': {
                show: this.onMenu_Show,
                click: this.onMenu_Click,
                mouseover: this.onMenu_MouseOver,
            },
        });

        /*		onSetCommonCombo(this, 'storeCombo_Unit', '518'); // 금액단위 콤보
		onSetCommonCombo(this, 'cboStore_Plant', '132'); // 사업장*/

        // this.onSet_Dept();
        // this.onInitValue();
    },

    onBoxReady: function () {
        var me = this;
        me.getView().down('#cboUnit').setValue('0');
        // me.getView().down('#cboPlant').setValue(gPlantCode);

        // onSetKeyMap(me);
    },

    onInitValue: function () {
        var me = this;

        me.getView().down('#cboUnit').setValue('0');
        // me.getView().down('#cboPlant').setValue(gPlantCode);
    },

    onGridReload: function () {
        showToast('알림', '컨트롤러에서 테스트');
    },

    // 로컬스토리지 저장 시작
    onRender: function (field) {
        var me = this;

        switch (field.itemId) {
            case 'cboPlant': {
                me.onSet_LocalStorage(field);
                break;
            }
        }
    },
    onSet_LocalStorage: function (field) {
        var me = this;

        var LS_PROD_DEPT = window.localStorage.getItem('WSA514_VW');

        if (LS_PROD_DEPT != '' && LS_PROD_DEPT != null) {
            me.getView().down('#cboPlant').setValue(LS_PROD_DEPT);
        }
    },
    // 로컬스토리지 저장 끝

    onView: function () {
        var me = this;

        // var cboPlant = me.getView().down('#cboPlant').getValue();
        //
        // if (!cboPlant) {
        //     Ext.Msg.alert('알림', '사업장을 선택하세요.');
        //     return;
        // }
		
		me.onView_tab00(); //사업장별
        me.onView_tab01(); //거래처별
        me.onView_tab02(); //품목별
        me.onView_tab03(); //거래처/품목별
        // me.onView_tab04();
    },

    // 사업장별
	onView_tab00: function () {
        var me = this;

        var grid = me.getView().down('#grid_00');
        var store = me.getViewModel().getStore('gridStore_00');

        var cboPlant = me.getView().down('#cboPlant').getValue()
            ? me.getView().down('#cboPlant').getValue().toString()
            : '';
        var searchYear = Ext.util.Format.date(me.getView().down('#df_year').getValue(), 'Y');
        var cboUnit = me.getView().down('#cboUnit').getValue();

        var chkDomestic = me.getView().down('#chkDomestic').getValue();
        var chkOverseas = me.getView().down('#chkOverseas').getValue();

        var orderType;

        if (chkDomestic && chkOverseas) {
            orderType = 2;
        } else if (chkDomestic) {
            orderType = 0;
        } else if (chkOverseas) {
            orderType = 1;
        } else {
            Ext.Msg.alert('알림', '수주 구분은 하나 이상 선택해야 합니다.');
            return;
        }

        store.load({
            params: {
                FACTORY_CODE: gFactoryCode, //회사명
                PLANT_CODE: cboPlant, //사업장
                SEARCH_YEAR: searchYear,
                UNIT: cboUnit,
                OPMAN_CODE: gUserId,
                ORDER_TYPE: orderType,
            },
            callback: function (records, op, success) {
                if (success) {
                    //					console.log(records);
                }
            },
        });
    },

    // 거래처별
    onView_tab01: function () {
        var me = this;

        var grid = me.getView().down('#grid_01');
        var store = me.getViewModel().getStore('gridStore_01');

        var cboPlant = me.getView().down('#cboPlant').getValue()
            ? me.getView().down('#cboPlant').getValue().toString()
            : '';
        var searchYear = Ext.util.Format.date(me.getView().down('#df_year').getValue(), 'Y');
        var cboUnit = me.getView().down('#cboUnit').getValue();

        var chkDomestic = me.getView().down('#chkDomestic').getValue();
        var chkOverseas = me.getView().down('#chkOverseas').getValue();

        var orderType;

        if (chkDomestic && chkOverseas) {
            orderType = 2;
        } else if (chkDomestic) {
            orderType = 0;
        } else if (chkOverseas) {
            orderType = 1;
        } else {
            Ext.Msg.alert('알림', '수주 구분은 하나 이상 선택해야 합니다.');
            return;
        }

        store.load({
            params: {
                FACTORY_CODE: gFactoryCode, //회사명
                PLANT_CODE: cboPlant, //사업장
                SEARCH_YEAR: searchYear,
                UNIT: cboUnit,
                OPMAN_CODE: gUserId,
                ORDER_TYPE: orderType,
            },
            callback: function (records, op, success) {
                if (success) {
                    //					console.log(records);
                }
            },
        });
    },

    // 품목별
    onView_tab02: function () {
        var me = this;

        var grid = me.getView().down('#grid_02');
        var store = me.getViewModel().getStore('gridStore_02');

        var cboPlant = me.getView().down('#cboPlant').getValue()
            ? me.getView().down('#cboPlant').getValue().toString()
            : '';
        var searchYear = Ext.util.Format.date(me.getView().down('#df_year').getValue(), 'Y');
        var cboUnit = me.getView().down('#cboUnit').getValue();

        var chkDomestic = me.getView().down('#chkDomestic').getValue();
        var chkOverseas = me.getView().down('#chkOverseas').getValue();

        var orderType;

        if (chkDomestic && chkOverseas) {
            orderType = 2;
        } else if (chkDomestic) {
            orderType = 0;
        } else if (chkOverseas) {
            orderType = 1;
        } else {
            Ext.Msg.alert('알림', '수주 구분은 하나 이상 선택해야 합니다.');
            return;
        }

        store.load({
            params: {
                FACTORY_CODE: gFactoryCode, //회사명
                PLANT_CODE: cboPlant, //사업장
                SEARCH_YEAR: searchYear,
                UNIT: cboUnit,
                OPMAN_CODE: gUserId,
                ORDER_TYPE: orderType,
            },
            callback: function (records, op, success) {
                if (success) {
                    //					console.log(records);
                }
            },
        });
    },

    onView_tab03: function () {
        var me = this;

        var grid = me.getView().down('#grid_03');
        var store = me.getViewModel().getStore('gridStore_03');

        var cboPlant = me.getView().down('#cboPlant').getValue()
            ? me.getView().down('#cboPlant').getValue().toString()
            : '';
        var searchYear = Ext.util.Format.date(me.getView().down('#df_year').getValue(), 'Y');
        var cboUnit = me.getView().down('#cboUnit').getValue();

        var chkDomestic = me.getView().down('#chkDomestic').getValue();
        var chkOverseas = me.getView().down('#chkOverseas').getValue();

        var orderType;

        if (chkDomestic && chkOverseas) {
            orderType = 2;
        } else if (chkDomestic) {
            orderType = 0;
        } else if (chkOverseas) {
            orderType = 1;
        } else {
            Ext.Msg.alert('알림', '수주 구분은 하나 이상 선택해야 합니다.');
            return;
        }

        store.load({
            params: {
                FACTORY_CODE: gFactoryCode, //회사명
                PLANT_CODE: cboPlant, //사업장
                SEARCH_YEAR: searchYear,
                UNIT: cboUnit,
                OPMAN_CODE: gUserId,
                ORDER_TYPE: orderType,
            },
            callback: function (records, op, success) {
                if (success) {
                    //					console.log(records);
                }
            },
        });
    },

    // 거래처/품목별
    onView_tab04: function () {
        var me = this;

        var grid = me.getView().down('#grid_04');
        var store = me.getViewModel().getStore('gridStore_04');

        var cboPlant = me.getView().down('#cboPlant').getValue();
        var searchYear = Ext.util.Format.date(me.getView().down('#df_year').getValue(), 'Y');
        var cboUnit = me.getView().down('#cboUnit').getValue();

        store.load({
            params: {
                FACTORY_CODE: cboPlant,
                SEARCH_YEAR: searchYear,
                UNIT: cboUnit,
                OPMAN_CODE: gUserId,
                ORDER_TYPE: orderType,
            },
            callback: function (records, op, success) {
                if (success) {
                    //					console.log(records);
                }
            },
        });
    },

    onClick_Btn: function (btn) {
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

    onView_OptionField: function (btn) {
        var me = this;

        me.rDeptRecords = '';

        var tree = me.getView().down('treepanel');
        var records = tree.getView().getChecked();

        var isThere = false;
        names = [];
        Ext.Array.each(records, function (rec) {
            names.push(rec.get('id'));
            isThere = true;
        });

        if (isThere) {
            btn.up('button').setText('영업부서 설정됨');
            me.rDeptRecords = names.join(',');
        }

        var menu = btn.up('toolbar').ownerCt;
        menu.hide();

        me.onView();
    },

    onReset_OptionField: function (btn) {
        var me = this;

        btn.up('button').setText('영업부서');

        var tree = me.getView().down('treepanel');
        var records = tree.getView().getChecked();

        Ext.Array.each(records, function (rec) {
            rec.set('checked', false);
        });

        me.rDeptRecords = '';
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

        if (item) {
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

    onChange: function (field, value) {
        var me = this;

        switch (field.itemId) {
            // case 'cboPlant': {
            //     window.localStorage.setItem('WSA514_VW', value);
            //     me.onView();
            //     break;
            // }
            case 'dtFromdate': {
                if (field.getValue() > me.getView().down('#dtTodate').getValue()) {
                    me.getView().down('#dtTodate').setValue(field.getValue());
                }
                break;
            }
            case 'dtTodate': {
                if (field.getValue() < me.getView().down('#dtFromdate').getValue()) {
                    me.getView().down('#dtFromdate').setValue(field.getValue());
                }
                break;
            }
            case 'tf_Search': {
                if (value.length > 0) {
                    field.getTrigger('clear').show();
                } else {
                    field.getTrigger('clear').hide();
                }
                break;
            }
            case 'tf_SalesMan': {
                if (value.length > 0) {
                    field.getTrigger('search').hide();
                    field.getTrigger('clear').show();
                } else {
                    field.getTrigger('search').show();
                    field.getTrigger('clear').hide();
                }

                me.getView().down('#tf_SalesManCode').setValue('');
                break;
            }
        }
    },

    onSelect_Combo: function (field, record) {
        var me = this;

        // switch (field.itemId) {
        //     case 'cboPlant': {
        //         //사업장
        //         window.localStorage.setItem('WSA514_VW', field.getValue());
        //         me.onView();
        //         break;
        //     }
        //     case 'cboUnit': {
        //         me.onView();
        //         break;
        //     }
        // }
    },

    onClearTrigger: function (field) {
        var me = this;

        switch (field.itemId) {
            case 'tf_SalesMan': {
                field.setValue('');
                me.getView().down('#tf_SalesManCode').setValue('');
                break;
            }
            case 'tf_Search': {
                field.setValue('');
                me.onView();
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
    // 검색필드 생산일자 화살표 끝

    // 엑셀 다운로드
    onExcel: function () {
        var me = this;

        var cboPlant = me.getView().down('#cboPlant').getValue();
        var cboPlantName = me.getView().down('#cboPlant').rawValue;

        if (!cboPlant || cboPlant == '') {
            Ext.Msg.alert('알림', '사업장을 선택하세요.');
            return;
        }

        var excelArray = [];
        var grid_tab01 = me.getView().down('#grid_01');
        var store_tab01 = grid_tab01.getStore();
        grid_tab01.excelTitle = cboPlantName + ' 거래처 월/분기별 매출 집계 현황';

        var grid_tab02 = me.getView().down('#grid_02');
        var store_tab02 = grid_tab02.getStore();
        grid_tab02.excelTitle = cboPlantName + ' 품목 월/분기별 매출 집계 현황';

        var grid_tab03 = me.getView().down('#grid_03');
        var store_tab03 = grid_tab03.getStore();
        grid_tab03.excelTitle = cboPlantName + ' 거래처/품목 월/분기별 매출 집계 현황';

        var grid_tab05 = me.getView().down('#grid_05');
        var store_tab05 = grid_tab05.getStore();
        grid_tab05.excelTitle = cboPlantName + ' 세부내역 매출 집계 현황';

        //		if (store_tab01.getCount() < 1 && store_tab02.getCount() < 1 && store_tab03.getCount() < 1) {
        //			Ext.Msg.alert('알림', '데이터가 없습니다.');
        //			return;
        //		}

        excelArray.push(grid_tab01);
        excelArray.push(grid_tab02);
        excelArray.push(grid_tab03);
        excelArray.push(grid_tab05);

        var win;
        if (!win) {
            win = Ext.create('iPlusERP.view.common.window.FrmSY112_Window');
            win.getController().pCtrl = me;
            win.getController().pLocation = '';
            win.getController().pParam1 = excelArray;
            win.getController().pParam2 = '';
            win.getController().onSetExcel();
        }
        win.show();
    },

    onTabChange: function (tab, aTab) {
        var me = this;

        // aTab.down('grid').getView().refresh();
    },

    onKeyDown: function (field, event, options) {
        var me = this;

        if (event.getKey() == event.ENTER) {
            switch (field.itemId) {
                case 'tf_SalesMan': {
                    var win;
                    if (!win) {
                        win = Ext.create('iPlusERP.view.common.window.FrmHR107_Window');
                        win.getController().onSetView(me, field, '');
                        win.lookup('tf_02').setValue(field.getValue());
                        win.getController().onView();
                    }
                    win.show();
                    break;
                }
                case 'tf_Search': {
                    window.localStorage.setItem('WSA514_VW', field.getValue());
                    me.onView();
                    break;
                }
                case 'cboPlant': {
                    window.localStorage.setItem('WSA514_VW', field.getValue());
                    me.onView();
                    break;
                }
            }
        }
    },

    onSetAddrMan: function (field, cName, empCode, empName, deptCode, deptName, record) {
        var me = this;

        switch (field.itemId) {
            case 'tf_SalesMan': {
                me.getView().down('#tf_SalesMan').setValue(empName);
                me.getView().down('#tf_SalesManCode').setValue(empCode);
                break;
            }
        }
    },

    onSet_Dept: function () {
        var me = this;

        var treepanel = me.getView().down('treepanel');

        var store = Ext.getStore('common.store_GetDepartment2');
        treepanel.setStore(store);
    },

    onOpenWindow: function (field) {
        var me = this;

        switch (field.itemId) {
            case 'tf_SalesMan': {
                var win;
                if (!win) {
                    win = Ext.create('iPlusERP.view.common.window.FrmHR107_Window');
                    win.getController().onSetView(me, field, '');
                    win.getController().onView();
                }
                win.show();
                break;
            }
        }
    },

    onRenderer_SearchText: function (value, meta, record) {
        var me = this;

        var searchString = me.getView().down('#tf_Search').getValue();

        if (searchString.length > 0) {
            return me.strMarkRedPlus(searchString, value);
        }
        return value;
    },
    strMarkRedPlus: function (search, subject) {
        if (regExp_escape(search)) {
            return subject;
        }

        return subject.replace(new RegExp('(' + search + ')', 'gi'), "<span style='color:red;'><b>$1</b></span>");
    },

    onRenderer_Search: function (value, meta, record) {
        var me = this;

        var searchString = me.getView().down('#tf_Search').getValue();

        if (searchString.length > 0) {
            return me.strMarkRedPlus(searchString, value);
        }

        return value;
    },
});
