/***************************************************************************
 * 프로그램명 : 인사급여>인사현황>사원명부
 * 파  일  명 : WHR206Controller
 * 작  성  자 : 김유진
 * 작  성  일 : 2024.04.18
 * 수정이력 
 

 * 설      명 : 사원명부 contoller
 ***************************************************************************/
Ext.define('iPlusERP.controller.HR.WHR200.WHR206Controller', {
    extend: 'Ext.app.ViewController',
    alias: 'controller.WHR206',

    vSelect: null,
    array_: [],
    rClickField: false,

    init: function () {
        this.control({
            WHR206_VW: {
                boxready: 'onBoxReady',
            },
            'WHR206_VW textfield': {
                specialkey: 'onKeyPress',
            },
            'WHR206_VW button': {
                click: 'onBtnClick',
            },
            'WSA312_VW menu': {
                show: this.onMenu_Show,
                click: this.onMenu_Click,
                mouseover: this.onMenu_MouseOver,
            },
        });
    },
    onBoxReady: function () {
        var me = this;
        me.getView().down('#cb_FactoryCode').setValue(gFactoryCode);
    },

    onForGridCol: function () {
        var me = this;

        var grid = me.getView().down('#grid');

        for (var i = 0; i < grid.columns.length; i++) {
            me.array_.push(grid.getColumnManager().headerCt.gridDataColumns[i].initialConfig);
        }
    },

    onKeyPress: function (obj, e, eOpts) {
        if (e.getKey() == e.ENTER && obj.config.xtype == 'textfield' && (obj.itemId == 'WHR206_VW_TotalSearch' || obj.itemId == 'tf_Search')) {
            this.onView();
        }
    },

    //조회
    onView: function () {
        var me = this;

        var grid = me.getView().down('#grid');
        var store = grid.getStore();

        store.load({
            params: {
                FACTORY_CODE: me.getView().down('#cb_FactoryCode').getValue(),
                OUTCUST_CODE: me.getView().down('#cb_PlantCode').getValue(), // 사업장
                TOTAL_SEARCH: me.getView().down('#tf_Search').getValue(),
                EMPLU_GBN: me.getView().down('#tf_EMPLU_DVSN').getValue(),
                JOINDATE_FROM: Ext.util.Format.date(me.getView().down('#df_Search01_ToDate').getValue(), 'Ymd'),
                JOINDATE_TO: Ext.util.Format.date(me.getView().down('#df_Search01_FromDate').getValue(), 'Ymd'),
                RETIREDATE_FROM: me.getView().down('#df_Search02_ToDate').getValue()
                    ? Ext.util.Format.date(me.getView().down('#df_Search02_ToDate').getValue(), 'Ymd')
                    : '',
                RETIREDATE_TO: me.getView().down('#df_Search02_FromDate').getValue()
                    ? Ext.util.Format.date(me.getView().down('#df_Search02_FromDate').getValue(), 'Ymd')
                    : '',
                STANDARD_DATE: me.getView().down('#df_Search03_ToDate').getValue()
                    ? Ext.util.Format.date(me.getView().down('#df_Search03_ToDate').getValue(), 'Ymd')
                    : '',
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
            case 'btn_Grid': {
                me.onSaveGridColumns(); // 그리드 양식저장
                break;
            }
            case 'btn_Grid_init': {
                me.onInitGridColumns(); // 그리드 양식초기화
                break;
            }
            case 'btn_Apply': {
                me.onBtn_Menu_Click(btn); // 입사일 적용
                break;
            }
            case 'btn_Apply2': {
                me.onBtn_Menu_Click(btn); // 퇴사일 적용
                break;
            }
            case 'btn_Apply3': {
                me.onBtn_Menu_Click(btn); // 근무기간산정기준 적용
                break;
            }
            case 'btn_OptionApply': {
                me.onView_OptionField(btn); // 선택사항 적용
                break;
            }
            case 'btn_OptionReset': {
                me.onReset_OptionField(btn); // 선택사항 초기화
            }
        }
    },

    // 입사일 퇴사일 근무기간산정
    onBtn_Menu_Click: function (menu) {
        var me = this;

        var btn = menu.up('button');

        if (btn.itemId == 'btn_SearchDate01') {
            me.onSet_BtnText(btn, '입사일', menu);
        } else if (btn.itemId == 'btn_SearchDate02') {
            me.onSet_BtnText(btn, '퇴사일', menu);
        } else if (btn.itemId == 'btn_SearchDate03') {
            me.onSet_BtnText(btn, '근무기간산정', menu);
        }
    },

    onSet_BtnText: function (btn, defaultText, menu) {
        var me = this;

        var settingDate = new Date(),
            toDate = new Date(),
            fromDate = new Date(),
            gubun = menu.gubun;

        if (gubun == '00') {
            settingText = defaultText;
            toDate.setMonth(toDate.getMonth() - 1);

            if (btn.itemId == 'btn_SearchDate02' || btn.itemId == 'btn_SearchDate03') {
                toDate = null;
                fromDate = null;
            }
            me.getView()
                .down('#' + btn.dfLink + '_ToDate')
                .setValue(toDate);
            me.getView()
                .down('#' + btn.dfLink + '_FromDate')
                .setValue(fromDate);
        } else {
            if (gubun == '01') {
                toDate.setDate(toDate.getDate() - 1);
            } else if (gubun == '02') {
                toDate.setDate(toDate.getDate() - 7);
            } else if (gubun == '03') {
                toDate.setMonth(toDate.getMonth() - 1);
            } else if (gubun == '04') {
                toDate.setFullYear(toDate.getFullYear() - 1);
            } else if (gubun == '05') {
                toDate = me
                    .getView()
                    .down('#' + btn.dfLink + '_ToDate')
                    .getValue();
                fromDate = me
                    .getView()
                    .down('#' + btn.dfLink + '_FromDate')
                    .getValue();
                menu.ownerCt.hide();
            }

            me.getView()
                .down('#' + btn.dfLink + '_ToDate')
                .setValue(toDate);
            me.getView()
                .down('#' + btn.dfLink + '_FromDate')
                .setValue(fromDate);

            toDate = me
                .getView()
                .down('#' + btn.dfLink + '_ToDate')
                .getValue();
            fromDate = me
                .getView()
                .down('#' + btn.dfLink + '_FromDate')
                .getValue();

            settingText = defaultText + ' ' + Ext.util.Format.date(toDate, 'Y/m/d') + '~' + Ext.util.Format.date(fromDate, 'Y/m/d');
        }

        btn.setText(settingText);

        me.onView();
    },

    // 상세조건 => 선택사항 조회
    onView_OptionField: function (btn) {
        var me = this;

        var opt1 = me.getView().down('#cb_FactoryCode').getValue(),
            opt2 = me.getView().down('#cb_PlantCode').getValue(),
            opt3 = me.getView().down('#tf_EMPLU_DVSN').getValue();

        if (opt1 || opt2 || opt3) {
            btn.up('button').setText('선택사항 설정됨');
        } else {
            btn.up('button').setText('선택사항');
        }

        var menu = btn.up('toolbar').ownerCt;
        menu.hide();

        me.onView();
    },

    // 상세조건 => 선택사항 초기화
    onReset_OptionField: function (btn) {
        var me = this;

        btn.up('button').setText('선택사항');

        me.getView().down('#cb_FactoryCode').setValue(gFactoryCode);
        me.getView().down('#cb_PlantCode').setValue(null);
        me.getView().down('#tf_EMPLU_DVSN').setValue('1');
    },

    onInitGridColumns: function () {
        var me = this;

        var grid = me.getView().down('#grid');
        var gridId = grid.itemId;

        Ext.Ajax.request({
            url: Ext.manifest.api_url + '/com/common/jvGrid_Columns_IUD',
            method: 'POST',
            params: {
                FACTORY_CODE: gFactoryCode,
                //				MAIN_MENU: 'QC',
                //				SUB_MENU: '411',
                FORM_ID: 'WHR206_VW',
                DEPTH: 'GRID_1',
                GRID_ID: gridId,
                COLUMN_INFO: JSON.stringify(me.array_).replace(/\\/gi, ''),
                OPMAN_CODE: gUserId,
            },
            success: function (response) {
                Ext.Msg.alert('알림', '그리드 양식을 초기화 하였습니다.');
            },
            failure: function () {
                Ext.Msg.alert('알림', '잠시 네트워크에 장애가 발생하고 있습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.');
                return;
            },
        });
    },

    // 그리드 양식 저장
    onSaveGridColumns: function () {
        var me = this;

        var grid = me.getView().down('#grid');
        var gridId = grid.itemId;
        var array = [];

        for (var i = 0; i < grid.columns.length; i++) {
            //VIEW에 설정된 컬럼 갯수
            //		for (var i=0; i<grid.headerCt.gridDataColumns.length; i++) {	// 실제 화면에 보여지는 컬럼 갯수
            if (grid.getColumnManager().headerCt.gridDataColumns[i].hidden == false) {
                // 그리드 헤더 컬럼 메뉴에서 숨김처리 여부 or VIEW에서 hidden처리 여부
                grid.getColumnManager().headerCt.gridDataColumns[i].initialConfig.hidden = false;
                array.push(grid.getColumnManager().headerCt.gridDataColumns[i].initialConfig);
            } else {
                grid.getColumnManager().headerCt.gridDataColumns[i].initialConfig.hidden = true;
                array.push(grid.getColumnManager().headerCt.gridDataColumns[i].initialConfig);
            }

            //			array.push(grid.lockedGrid.getColumnManager().headerCt.gridDataColumns[i].initialConfig);
        }

        Ext.Ajax.request({
            url: Ext.manifest.api_url + '/com/common/jvGrid_Columns_IUD',
            method: 'POST',
            params: {
                FACTORY_CODE: gFactoryCode,
                //				MAIN_MENU: 'QC',
                //				SUB_MENU: '411',
                FORM_ID: 'WHR206_VW',
                DEPTH: 'GRID_1',
                GRID_ID: gridId,
                COLUMN_INFO: JSON.stringify(array).replace(/\\/gi, ''),
                OPMAN_CODE: gUserId,
            },
            success: function (response) {
                Ext.Msg.alert('알림', '그리드 양식을 저장 하였습니다.');
            },
            failure: function () {
                Ext.Msg.alert('알림', '잠시 네트워크에 장애가 발생하고 있습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.');
                return;
            },
        });
    },

    onExcel: function () {
        var me = this;

        var grid = me.getView().down('#grid');
        var store = grid.getStore();

        var date = new Date();
        var year = date.getFullYear();
        var month = date.getMonth() + 1;
        var day = date.getDate();
        if (month < 10) {
            month = '0' + month;
        }
        if (day < 10) {
            day = '0' + day;
        }
        var today = year + '-' + month + '-' + day;

        if (store.getCount() > 0) {
            grid.saveDocumentAs({
                type: 'xlsx',
                title: '임직원등록현황',
                fileName: '임직원등록현황(' + today + ').xlsx',
                includeSummary: true,
            });
        }
    },

    onchange: function (field, nValue, oValue) {
        var me = this;

        switch (field.itemId) {
            case 'tfWHR206_01': {
                var grid = me.getView().down('#grid');
                var store = grid.getStore();
                var fValue = field.getValue();

                if (fValue == '') {
                    field.getTrigger('clear').hide();
                    me.filterStore(field, fValue, store);
                    lastFilterValue = fValue;
                } else if (fValue && fValue !== lastFilterValue) {
                    field.getTrigger('clear')[fValue.length > 0 ? 'show' : 'hide']();
                    me.filterStore(field, fValue, store);
                    lastFilterValue = fValue;
                }
            }
        }
    },

    onChkchange: function (field, nValue, oValue) {
        var me = this;

        switch (field.itemId) {
            case 'WHR206_VW_JOINDATE_Chk': {
                if (nValue == true) {
                    me.getView().down('#WHR206_VW_JOINDATE_FROM').setDisabled(false);
                    me.getView().down('#WHR206_VW_JOINDATE_TO').setDisabled(false);
                } else {
                    me.getView().down('#WHR206_VW_JOINDATE_FROM').setDisabled(true);
                    me.getView().down('#WHR206_VW_JOINDATE_TO').setDisabled(true);
                }
                break;
            }
            case 'WHR206_VW_RETIREDATE_Chk': {
                if (nValue == true) {
                    me.getView().down('#WHR206_VW_RETIREDATE_FROM').setDisabled(false);
                    me.getView().down('#WHR206_VW_RETIREDATE_TO').setDisabled(false);
                    var CHECK_02 = me.getView().down('#WHR206_VW_chk02').getValue();
                    if (!CHECK_02) {
                        me.getView().down('#WHR206_VW_chk02').setValue(true);
                    }
                } else {
                    me.getView().down('#WHR206_VW_RETIREDATE_FROM').setDisabled(true);
                    me.getView().down('#WHR206_VW_RETIREDATE_TO').setDisabled(true);
                    var CHECK_02 = me.getView().down('#WHR206_VW_chk02').getValue();
                    if (CHECK_02) {
                        me.getView().down('#WHR206_VW_chk02').setValue(false);
                    }
                }
                break;
            }
            case 'WHR206_VW_STDDATE_Chk': {
                if (nValue == true) {
                    me.getView().down('#WHR206_VW_STDDATE').setDisabled(false);
                } else {
                    me.getView().down('#WHR206_VW_STDDATE').setDisabled(true);
                }
                break;
            }
        }
    },

    onReg: function () {
        var me = this;
    },

    onrenderer_storeCombo_01: function (value, meta, rec) {
        var me = this;

        var store = this.getViewModel().getStore('storeCOMBO_01');
        var record = store.findRecord('CODE_ID', value);
        if (record) {
            value = record.get('CODE_NAME');
        }

        if (value == null || value == 'null') {
            value = '';
        }
        return value;
    },

    onrenderer_storeCombo_02: function (value, meta, rec) {
        var me = this;

        var store = this.getViewModel().getStore('storeCOMBO_02');
        var record = store.findRecord('CODE_ID', value);
        if (record) {
            value = record.get('CODE_NAME');
        }

        if (value == null || value == 'null') {
            value = '';
        }
        return value;
    },

    onrenderer_storeCombo_03: function (value, meta, rec) {
        var me = this;

        var store = this.getViewModel().getStore('storeCOMBO_03');
        var record = store.findRecord('CODE_ID', value);
        if (record) {
            value = record.get('CODE_NAME');
        }

        if (value == null || value == 'null') {
            value = '';
        }
        return value;
    },
    /*-------------------------------------------------------------------------
     * 이벤트명 : onrenderer_storeCombo_04
     * 내용설명 :
     *-------------------------------------------------------------------------*/
    onrenderer_storeCombo_04: function (value, meta, rec) {
        var me = this;

        var store = this.getViewModel().getStore('storeCOMBO_04');
        var record = store.findRecord('CODE_ID', value);
        if (record) {
            value = record.get('CODE_NAME');
        }

        if (value == null || value == 'null') {
            value = '';
        }
        return value;
    },

    /*-------------------------------------------------------------------------
     * 이벤트명 : onrenderer_storePractice
     * 내용설명 :
     *-------------------------------------------------------------------------*/
    onRenderer_storePayGroup: function (value, meta, rec) {
        var me = this;

        var store = me.getViewModel().getStore('storePayGroup');
        var record = store.findRecord('Ji_Group_Code', value);

        if (record) {
            value = record.get('Ji_Group_Name');
        }

        if (value == null || value == 'null') {
            value = '';
        }
        return value;
    },
    /*-------------------------------------------------------------------------
     * 이벤트명 : onRenderer_storeBank
     * 내용설명 :
     *-------------------------------------------------------------------------*/
    onRenderer_storeBank: function (value, meta, rec) {
        var me = this;

        var store = me.getViewModel().getStore('storeBank');
        var record = store.findRecord('CODE_ID2', value);

        if (record) {
            value = record.get('CODE_NAME_FULL');
        }

        if (value == null || value == 'null') {
            value = '';
        }
        return value;
    },
    /*-------------------------------------------------------------------------
     * 이벤트명 : onRenderer_storePayType
     * 내용설명 :
     *-------------------------------------------------------------------------*/
    onRenderer_storePayType: function (value, meta, rec) {
        var me = this;

        var store = me.getViewModel().getStore('storePayType');
        var record = store.findRecord('PAY_TYPE_CODE', value);

        if (record) {
            value = record.get('PAY_TYPE_NAME');
        }

        if (value == null || value == 'null') {
            value = '';
        }
        return value;
    },
    onrenderer_storePractice: function (value, meta, rec) {
        var me = this;

        var store = me.getViewModel().getStore('storePractice');
        var record = store.findRecord('CODE_ID', value);

        if (record) {
            value = record.get('CODE_NAME');
        }

        if (value == null || value == 'null') {
            value = '';
        }
        return value;
    },

    onClearTriggerClick: function (tf) {
        var me = this;

        var grid = me.getView().down('#grid');
        var store = grid.getStore();

        tf.setValue();
        store.clearFilter();
        tf.getTrigger('clear').hide();

        me.onView();
    },

    onrendererPictuerColumn: function (value, meta, rec) {
        var me = this;

        var imageGubun = rec.get('EMP_IMAGE_GUBUN');
        var empNo = Ext.util.Format.trim(rec.get('EMPLOYEE_NO'));

        var date = new Date();
        var dateMsec = date.getTime();

        if (imageGubun == '0') {
            value = '<img src="resources/images/user.png" width="60" height="60" style="cursor:pointer;"/>';
        } else {
            value =
                '<img class="setUserImage" src="' +
                Ext.manifest.imageUrl +
                empNo +
                '.jpg' + // /com/common/window/jvFrmCO101_Window_IUD 파일에서 확장자를 .jpg로 지정
                '?' +
                dateMsec +
                '"  width="50" height="50" style="cursor:pointer;" onError=this.src="resources/images/user.png" />';
        }
        return value;
    },

    onSetCombo_PayGroup: function () {
        var me = this;

        var store = this.getViewModel().getStore('storePayGroup');
        store.load({
            params: {
                FACTORY_CODE: gFactoryCode, // 사업장 코드
            },
            callback: function (records, operation, success) {
                if (success) {
                }
            },
        });
    },
    onSetCombo_PayType: function () {
        var me = this;

        var store = this.getViewModel().getStore('storePayType');
        store.load({
            params: {
                FACTORY_CODE: gFactoryCode, // 사업장 코드
            },
            callback: function (records, operation, success) {
                if (success) {
                }
            },
        });
    },
    onrenderer_IdentificationFormat: function (value, meta, rec) {
        var me = this;

        value = value + '';
        if (Ext.util.Format.trim(value) != '') {
            value = value.substring(0, 6) + '-' + value.substring(6, 13);
        }
        return value;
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
});
