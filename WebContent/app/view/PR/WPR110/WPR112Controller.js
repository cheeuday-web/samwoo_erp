/***************************************************************************
 * 프로그램명 : 생산관리 > 기초정보 > 자재임율일괄변경
 * 파  일  명 : WPR112Controller
 * 작  성  자 : 박우재
 * 작  성  일 : 2023.09.13
 * 테  이  블 : 	
 * 참조 테이블: 
 * 
 * 설      명 : 자재임율일괄변경 controller
 ***************************************************************************/
Ext.define('iPlusERP.controller.PR.WPR110.WPR112Controller', {
    extend: 'Ext.app.ViewController',

    alias: 'controller.WPR112',

    rSelect: 0,

    init: function () {
        this.control(
            {
                'WPR112 menu': {
                    show: this.onMenu_Show,
                    click: this.onMenu_Click,
                    mouseover: this.onMenu_MouseOver
                },
                'WPR112 textfield': {
                    keypress: this.onKeyPress
                },
                'WPR112 button': {
                    click: this.onClick_Btn
                },
                'WPR112 #grid_01': {
                    select: 'onSelect'
                },
                //				'WPR112 textfield': {
                //					change: this.onChange
                //				},
                'WPR112 fieldset combo': {
                    change: this.onComboChange,
                },
            }
        );

        this.onSet_cboStore_Plant(); // 사업장
        this.onSetCombo01(); // 계정
        this.onSetCombo02(); // 대분류        
    },

    onSet_cboStore_Plant: function () {
        var me = this;
        var store = this.getViewModel().getStore('storeCombo_Factory');
        store.load({
            params: {
                SYS_ID: window.localStorage.getItem('sysId'),
                LANG_CD: window.localStorage.getItem('lang'),
                CODE_ID1: '131'
            },
            callback: function (records, operation, success) {
                if (success) {
                    me.getView().down('#cbo_Factory').setStore(store);
                    me.getView().down('#cbo_Factory').setValue(store.getAt(0));

                }
            }
        });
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

            FACTORT_CODE = gFactoryCode,
            ACCOUNT = me.getView().down('#cbo_Account').getValue(),
            ITEM_KIND1 = me.getView().down('#combo_01').getValue(),
            ITEM_KIND2 = me.getView().down('#combo_02').getValue(),
            ITEM_KIND3 = me.getView().down('#combo_03').getValue(),
            LOT_NO = me.getView().down('#cbo_Lot').getValue(),
            ROHS = me.getView().down('#cbo_RoHS').getValue(),

            MATERIAL_CODE = me.getView().down('#txtMaterialCode').getValue(),
            MATERIAL_NAME = me.getView().down('#txtMaterialName').getValue(),
            MATERIAL_SPEC = me.getView().down('#txtMaterialSpec').getValue(),
            MANU_FACTORY = me.getView().down('#txtManuFactory').getValue(),
            PART_NO = me.getView().down('#txtPartNo').getValue(),
            DRAWING_NO = me.getView().down('#txtDrawingNo').getValue();

        store.load({
            params: {
                FACTORY_CODE: FACTORT_CODE,
                ACCOUNT: ACCOUNT,
                ITEM_KIND1: ITEM_KIND1,
                ITEM_KIND2: ITEM_KIND2,
                ITEM_KIND3: ITEM_KIND3,
                LOT_NO: LOT_NO,
                ROHS: ROHS,
                MATERIAL_CODE: MATERIAL_CODE,
                MATERIAL_NAME: MATERIAL_NAME,
                MATERIAL_SPEC: MATERIAL_SPEC,
                MANU_FACTORY: MANU_FACTORY,
                PART_NO: PART_NO,
                DRAWING_NO: DRAWING_NO,
            },
            callback: function (records, op, success) {
                if (success) {

                    grid.getSelectionModel().select(me.rSelect);
                }
            }
        });
    },

    onView_Detail: function (rec) {
        var me = this;

        var grid = me.getView().down('#grid_02');
        var store = me.getViewModel().getStore('gridStore_02');

        store.load({
            params: {
                FACTORY_CODE: gFactoryCode,
                MATERIAL_CODE: rec.get('MATERIAL_CODE'),
            },
            callback: function (records, op, success) {
                if (success) {

                }
            }
        });
    },

    onReg: function (btn) {
        var me = this;

        var grid = me.getView().down('#grid_01');
        store = me.getViewModel().getStore('gridStore_01');

        var modifiedRecords = store.getModifiedRecords(); //수정여부 확인
        var removedRecords = store.getRemovedRecords(); //삭제여부 확인 

        if (modifiedRecords.length == 0 && removedRecords.length == 0) {   	//record 수정되고 삭제되었을때
            Ext.Msg.alert('알림', '변경된 내역이 없습니다.');						//Msg 화면 출력
            return;
        }


        for (var i = 0; i < store.getCount(); i++) {							//0부터 스토어 갯수만큼 1씩 증가하면서 실행
            var rec = store.getAt(i);										//store 인덱스가 i번

            if (rec.get('IN_MAN_RATE') == '') {		//저장 버튼 눌렀을시 포커스가 새로운 textfield로
                Ext.Msg.alert('알림', '사내임율을 입력하세요.');
                return;
            }

            if (rec.get('OUT_MAN_RATE') == '') {		//저장 버튼 눌렀을시 포커스가 새로운 textfield로
                Ext.Msg.alert('알림', '외주임율을 입력하세요.');
                return;
            }

            if (rec.dirty) {
                rec.set('FACTORY_CODE', gFactoryCode);
                rec.set('MATERIAL_CODE', rec.get('MATERIAL_CODE'));
                rec.set('IN_MAN_RATE', rec.get('IN_MAN_RATE'));
                rec.set('OUT_MAN_RATE', rec.get('OUT_MAN_RATE'));
                rec.set('OPMAN_CODE', gUserId);
                rec.set('IUD', 'IU');
            }
        }

        store.sync({
            success: function () {
                showToast('알림', '저장 하였습니다.');
            },
            callback: function () {
                store.reload();
            }
        });
    },

    onDetail_Reg: function (btn) {
        var me = this;

        var grid = me.getView().down('#grid_02');
        store = me.getViewModel().getStore('gridStore_02');

        var modifiedRecords = store.getModifiedRecords(); //수정여부 확인
        var removedRecords = store.getRemovedRecords(); //삭제여부 확인 

        if (modifiedRecords.length == 0 && removedRecords.length == 0) {   	//record 수정되고 삭제되었을때
            Ext.Msg.alert('알림', '변경된 내역이 없습니다.');						//Msg 화면 출력
            return;
        }


        for (var i = 0; i < store.getCount(); i++) {							//0부터 스토어 갯수만큼 1씩 증가하면서 실행
            var rec = store.getAt(i);										//store 인덱스가 i번

            if (rec.get('OUT_MAN_RATE') == '') {		//저장 버튼 눌렀을시 포커스가 새로운 textfield로
                Ext.Msg.alert('알림', '외주임율을 입력하세요.');
                return;
            }

            if (rec.dirty) {
                rec.set('PLANT_CODE', rec.get('PLANT_CODE'));
                rec.set('MATERIAL_CODE', rec.get('MATERIAL_CODE'));
                rec.set('CUSTOMER_CODE', rec.get('CUSTOMER_CODE'));
                rec.set('OUT_MAN_RATE', rec.get('OUT_MAN_RATE'));
                rec.set('BIGO', rec.get('BIGO'));
                rec.set('OPMAN_CODE', gUserId);
                rec.set('IUD', 'IU');
            }
        }

        store.sync({
            success: function () {
                showToast('알림', '저장 하였습니다.');
            },
            callback: function () {
                store.reload();
            }
        });
    },

    onSelect: function (rowModel, record, index, eOpts) { //검사항목명 선택시 나오는 대분류 중분류
        var me = this;

        me.rSelect = index;

        me.onView_Detail(record);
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
            case 'btn_OptionApply': {
                me.onView_OptionField(btn); // 선택사항 적용
                break;
            }
            case 'btn_OptionReset': {
                me.onReset_OptionField(btn); // 선택사항 초기화
                break;
            }
            case 'btn_DetailReg': {
                me.onDetail_Reg(btn); // 디테일 저장
                break;
            }
            case 'btn_Apply': {
                me.onApply(btn); // 일괄 적용
                break;
            }
        }
    },

    onApply: function (btn) {

        const me = this;

        var grid = me.getView().down('#grid_01');
        var store = grid.getStore();

        store.each(function (record) {
            record.set('IN_MAN_RATE', me.getView().down('#txtInManRate').getValue());
            record.set('OUT_MAN_RATE', me.getView().down('#txtOutManRate').getValue());

        });
    },

    /*-------------------------------------------------------------------------
     * 이벤트명 : onChange()
     * 내용설명 : 
     *-------------------------------------------------------------------------*/
    onChange: function (field, record) {
        var me = this;

        switch (field.itemId) {
            case 'txtInManRate': {
                store = me.getViewModel().getStore('gridStore_01');

                for (var i = 0; i < store.getCount(); i++) {
                    var rec = store.getAt(i);

                    if (me.getView().down('#txtInManRate').getValue()) {
                        rec.set('IN_MAN_RATE', me.getView().down('#txtInManRate').getValue());
                    }
                }
                break;
            }
            case 'txtOutManRate': {
                store = me.getViewModel().getStore('gridStore_01');

                for (var i = 0; i < store.getCount(); i++) {
                    var rec = store.getAt(i);

                    if (me.getView().down('#txtOutManRate').getValue()) {
                        rec.set('OUT_MAN_RATE', me.getView().down('#txtOutManRate').getValue());
                    }
                }
                break;
            }
        }
    },
    onComboChange: function (field, record) {
        var me = this;

        switch (field.itemId) {

            case 'combo_01': {
                // 대분류
                me.getView().down('#combo_02').setValue(null);
                me.getView().down('#combo_03').setValue(null);
                me.onSetCombo03(field.getValue());
                break;
            }
            case 'combo_02': {
                // 중분류
                me.getView().down('#combo_03').setValue(null);
                me.onSetCombo04(me.getView().down('#combo_01').getValue(), field.getValue());
                break;
            }

            case 'combo_04': // 소분류
            case 'combo_05': {
                // 사용구분
                // field.getTrigger('clear')[(field.getValue()) ? 'show' : 'hide']();
                break;
            }
        }
    },
    onKeyPress: function (field, event, options) {
        var me = this,
            btn = me.getView().down('#btn_Search');

        if (event.getKey() == event.ENTER) {
            var btn = me.getView().down('#btn_Search');
            this.onView_SearchField(btn);
        }
    },

    onView_SearchField: function (btn) {
        var me = this;

        var search1 = me.getView().down('#txtMaterialCode').getValue()
            , search2 = me.getView().down('#txtMaterialName').getValue()
            , search3 = me.getView().down('#txtMaterialSpec').getValue()
            , search4 = me.getView().down('#txtManuFactory').getValue()
            , search5 = me.getView().down('#txtPartNo').getValue()
            , search6 = me.getView().down('#txtDrawingNo').getValue()
            ;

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

        me.getView().down('#txtMaterialCode').setValue('');
        me.getView().down('#txtMaterialName').setValue('');
        me.getView().down('#txtMaterialSpec').setValue('');
        me.getView().down('#txtManuFactory').setValue('');
        me.getView().down('#txtPartNo').setValue('');
        me.getView().down('#txtDrawingNo').setValue('');
    },

    onView_OptionField: function (btn) {
        var me = this;

        var opt1 = me.getView().down('#cbo_Account').getValue();
        var opt2 = me.getView().down('#combo_01').getValue();
        var opt3 = me.getView().down('#combo_02').getValue();
        var opt4 = me.getView().down('#combo_03').getValue();
        var opt5 = me.getView().down('#cbo_Lot').getValue();
        var opt6 = me.getView().down('#cbo_RoHS').getValue();

        if (opt1 || opt2 || opt3 || opt4 || opt5 || opt6) {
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

        me.getView().down('#cbo_Account').setValue(null);
        me.getView().down('#combo_01').setValue(null);
        me.getView().down('#combo_02').setValue(null);
        me.getView().down('#combo_03').setValue(null);
        me.getView().down('#cbo_Lot').setValue(null);
        me.getView().down('#cbo_RoHS').setValue(null);
    },

    onClearTrigger: function (field) {
        var me = this;
        field.setValue('');
    },

    onSetCombo01: function () {
        var me = this;

        var store = me.getViewModel().getStore('storeCombo_01');
        store.load({
            params: {
                // TAC_CODE: 'A0401',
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
        var store = me.getViewModel().getStore('storeCombo_02');
        store.load({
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
});