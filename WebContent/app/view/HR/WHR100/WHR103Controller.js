/***************************************************************************
 * 프로그램명 : 인사급여>인사정보>증명서발급
 * 파  일  명 : WHR103_CT.js
 * 작  성  자 : 손다연
 * 작  성  일 : 2019.05.07
 * 수정이력
 *    1. 2019.05.07
 *       - 수정자   : 손다연
 *       - 수정내역 :
 *    2. 2024.04.15
 *       - 수정자   : 김유진
 *       - 수정내역 :
 * 설      명 : 증명서발급 내역 조회 및 변경하는 controller
 ***************************************************************************/
/*=========================================================================
 * 주요 이벤트
 *-------------------------------------------------------------------------
 *	1) onView()
 *		- 조회버튼 클릭
 *	2) onReg()
 *		- 입력 또는 수정된 작업실 데이터 저장
 *=========================================================================*/
Ext.define('iPlusERP.controller.HR.WHR100.WHR103Controller', {
    extend: 'Ext.app.ViewController',
    alias: 'controller.WHR103',

    rSelectRecord: false,
    init: function () {
        this.control({
            WHR103_VW: {
                boxready: 'onBoxReady',
                beforeclose: this.onBeforeClose,
            },
            'WHR103_VW #grid_01': {
                select: this.onSelect,
            },
            'WHR103_VW #grid_02': {
                select: this.onSelectDetail,
            },
            'WHR103_VW textfield': {
                keypress: this.onKeyPress,
                // change: this.onChange
            },
            'WHR103_VW button': {
                click: this.onClick_Btn,
            },
        });
    },

    onBoxReady: function () {
        var me = this;

        me.getView().down('#cboPlant').setValue(gFactoryCode);
    },

    // 조회버튼 클릭
    onView: function () {
        var me = this;

        var grid = me.getView().down('#grid_01');
        var store = me.getViewModel().getStore('gridStore_01');

        var workerFlag = me.getView().down('#ck_worker').getValue();
        var retiredFlag = me.getView().down('#ck_Retired').getValue();

        workerFlag = workerFlag ? '1' : '0'; // 재직자
        retiredFlag = retiredFlag ? '1' : '0'; // 퇴사자

        store.load({
            params: {
                FACTORY_CODE: me.getView().down('#cboPlant').getValue() ? me.getView().down('#cboPlant').getValue() : '',
                SEARCH: me.getView().down('#tf_Search').getValue() ? me.getView().down('#tf_Search').getValue() : '',
                WORKER_FLAG: workerFlag,
                RETIRED_FLAG: retiredFlag,
                OPMAN_CODE: gUserId,
            },
            callback: function (records, op, success) {
                if (success) {
                    if (records.length == 0) {
                        return;
                    }
                    me.getView().down('#onBtn_Print').setDisabled(false);

                    const findRecord = store.findRecord('EMPLOYEE_NO', me.rSelectRecord ? me.rSelectRecord.get('EMPLOYEE_NO') : '', 0, false, false, true);
                    me.rSelectRecord = findRecord ? findRecord : store.getAt(0);

                    grid.setSelection(me.rSelectRecord);
                    grid.getView().focusRow(me.rSelectRecord, true);
                }
            },
        });
    },

    // 디테일 조회
    onView_Detail: function () {
        var me = this;

        var grid01 = me.getView().down('#grid_01');
        var sm = grid01.getSelectionModel().getSelection()[0];

        if (sm) {
            // 디테일 정보가 있을 경우.
            var grid = me.getView().down('#grid_02');
            var store = grid.getStore();

            var cboPlant = me.getView().down('#cboPlant').getValue();

            store.load({
                params: {
                    FACTORY_CODE: cboPlant,
                    EMPLOYEE_NO: sm.data['EMPLOYEE_NO'],
                    OPMAN_CODE: gUserId,
                },
                callback: function (records, op, success) {
                    if (success) {
                        if (records.length > 0) {
                            //							grid.getSelectionModel().select(0);
                        } else {
                            var form = me.getView().down('#form_01').getForm();
                            form.reset();
                        }

                        var cerNo = me.getView().down('#tf_CER_NO').getValue();
                        if (cerNo != '') {
                            me.getView().down('#cbo_CER_GBN').setDisabled(true);
                            me.getView().down('#dt_CER_DATE').setDisabled(true);
                        } else {
                            me.getView().down('#cbo_CER_GBN').setDisabled(false);
                            me.getView().down('#dt_CER_DATE').setDisabled(false);
                        }
                    }
                },
            });
        }
    },

    // grid select
    onSelect: function (grid, record, index, eOpts) {
        var me = this;
        me.rSelectRecord = record;

        if (me.rSelectRecord) {
            me.onView_Detail();
        }
    },

    onSelectDetail: function (grid, record, index, eOpts) {
        var me = this;

        var form = me.getView().down('#form_01').getForm();
        form.reset();
        form.loadRecord(record);

        var cerNo = me.getView().down('#tf_CER_NO').getValue(); // 발급 번호
        if (cerNo != '') {
            me.getView().down('#cbo_CER_GBN').setDisabled(true);
            me.getView().down('#dt_CER_DATE').setDisabled(true);
        } else {
            me.getView().down('#cbo_CER_GBN').setDisabled(false);
            me.getView().down('#dt_CER_DATE').setDisabled(false);
        }
    },

    onNew: function () {
        var me = this;
        var form = me.getView().down('#form_01').getForm();

        me.getView().down('#grid_02').getSelectionModel().deselectAll(true);

        form.reset();
        me.getView().down('#cbo_CER_GBN').setDisabled(false); //증명서구분
        me.getView().down('#dt_CER_DATE').setDisabled(false); //발급일자
    },

    // 증명서 발급
    onBtn_Print: function (btn) {
        var me = this;
        var CerGbn = me.getView().down('#cbo_CER_GBN').getValue(); // 증명서 구분
        var CerUse = me.getView().down('#tf_CER_USE').getValue(); // 증명서 사용용도
        var CerPlace = me.getView().down('#tf_CER_PLACE').getValue(); // 제출처
        var cerNo = me.getView().down('#tf_CER_NO').getValue(); //발급번호

        if (CerGbn == '' || CerGbn == null) {
            Ext.Msg.alert('알림', '증명서 구분이 선택되지 않았습니다.');
            return;
        }

        if (CerUse == '' || CerUse == null) {
            Ext.Msg.alert('알림', '사용용도가 입력되지 않았습니다.');
            return;
        }

        if (CerPlace == '' || CerPlace == null) {
            Ext.Msg.alert('알림', '제출처가 입력되지 않았습니다.');
            return;
        }

        if (cerNo == '') {
            me.onGetNewCode();
        } else {
            me.onReg();
        }
    },

    //코드가 없을 경우 새 발급번호 부여
    onGetNewCode: function () {
        var me = this;
        var store = this.getViewModel().getStore('get_MaxNewCode');

        store.load({
            params: {
                FACTORY_CODE: me.getView().down('#cboPlant').getValue() ? me.getView().down('#cboPlant').getValue() : '',
            },
            callback: function (records, op, success) {
                if (success) {
                    me.getView().down('#tf_CER_NO').setValue(records[0].data['CER_NO']);
                    me.onReg();
                }
            },
        });
    },

    // 저장
    onReg: function () {
        var me = this;

        if (!me.rSelectRecord) {
            Ext.Msg.alert('알림', '사원을 선택하세요.');
            return;
        }

        const form = me.getView().down('#form_01');

        if (!form.isValid()) {
            Ext.Msg.alert(TITLE_INFO, MESSAGE_FIELD_VALIDATION);
            return;
        }

        //me.getView().getEl().mask(replaceLocale('데이터 처리중..'));
        me.getView().getEl().mask(replaceLocale('증명서 발급중..'));

        Ext.Ajax.request({
            method: 'POST',
            url: Ext.manifest.api_url + '/com/HR/WHR100/jvWHR103_02_IUD',
            params: {
                TIN203VO: Ext.encode(me.onItemsTIN203(form)), // 메인 폼데이터
            },
            success: function (response) {
                me.getView().getEl().unmask();
                var obj = response.responseText ? Ext.JSON.decode(response.responseText) : response.responseJson;
                if (obj && obj.success == 'false') {
                    Ext.MessageBox.show({
                        title: TITLE_ERROR,
                        msg: obj.message,
                        icon: Ext.MessageBox.ERROR,
                        buttons: Ext.Msg.OK,
                    });
                    return;
                }
                showToast(TITLE_INFO, MESSAGE_REG);
                //me.onView();

                var printForm = document.getElementById('printForm_WHR103');
                var mainForm = form.getForm();

                var cerGbn = mainForm.findField('cbo_CER_GBN').getValue(); // 증명서구분
                var url = '';

                if (cerGbn == '001') {
                    //재직증명서
                    url = Ext.manifest.reportUrl + '/HR/WHR100/WHR103_01_REPORT.jsp?';
                } else if (cerGbn == '002') {
                    //경력증명서
                    url = Ext.manifest.reportUrl + '/HR/WHR100/WHR103_02_REPORT.jsp?';
                } else if (cerGbn == '003') {
                    //퇴직증명서
                    url = Ext.manifest.reportUrl + '/HR/WHR100/WHR103_03_REPORT.jsp?';
                }

                printForm.action = url;
                printForm.FACTORY_CODE.value = me.getView().down('#cboPlant').getValue();
                printForm.EMPLOYEE_NO.value = me.rSelectRecord.get('EMPLOYEE_NO');
                printForm.CER_GBN.value = mainForm.findField('cbo_CER_GBN').getValue();
                printForm.CER_NO.value = mainForm.findField('tf_CER_NO').getValue();
                printForm.OPMAN_CODE.value = gUserId;

                me.onPrint();
                me.onView_Detail();
            },
            failure: function () {
                me.getView().getEl().unmask();
            },
        });
    },

    // 세부정보 저장 [params]
    onItemsTIN203: function (form) {
        var me = this;
        const values = form.getValues();

        values.IUD = 'IU';
        values.OPMAN_CODE = gUserId;
        values.FACTORY_CODE = gFactoryCode;
        values.OPMAN_CODE2 = gUserId;
        values.CER_CHARGE = gUserId;
        values.EMPLOYEE_NO = me.rSelectRecord.get('EMPLOYEE_NO');
        values.DEPARTMENT_NAME = me.rSelectRecord.get('DEPARTMENT_NAME');
        values.CER_CNT = '1';
        values.CER_GBN = me.getView().down('#cbo_CER_GBN').getValue();

        values.DEPARTMENT_CODE = me.rSelectRecord.get('DEPARTMENT_CODE');
        values.dt_CER_DATE = Ext.util.Format.date(me.getView().down('#dt_CER_DATE').getValue(), 'Ymd');

        return values;
    },
    // 삭제
    onDelete: function () {
        var me = this;
        var isThere = false;
        var grid = me.getView().down('#grid_02');
        var store = grid.getStore();
        var items = [];

        store.each(function (rec) {
            if (rec.get('DELETE_FLAG')) {
                isThere = true;
                rec.set('IUD', 'D');

                items.push(rec.data);
            }
        });

        if (!isThere) {
            Ext.Msg.alert(TITLE_INFO, MESSAGE_SELECT_COUNT_GRID);
            return;
        }

        Ext.MessageBox.show({
            title: replaceLocale(TITLE_INFO),
            msg: replaceLocale(MESSAGE_DELETE_GRID),
            buttons: Ext.Msg.YESNO,
            icon: Ext.MessageBox.INFO,
            fn: function (btn) {
                if (btn == 'yes') {
                    me.getView().getEl().mask('데이터 처리중..');

                    Ext.Ajax.request({
                        method: 'POST',
                        url: Ext.manifest.api_url + '/com/HR/WHR100/jvWHR103_02_IUD',
                        params: {
                            TIN203VO: Ext.encode(items),
                        },
                        success: function (response) {
                            me.getView().getEl().unmask();

                            var obj = response.responseText ? Ext.JSON.decode(response.responseText) : response.responseJson;
                            if (obj && obj.success == 'false') {
                                Ext.MessageBox.show({
                                    title: TITLE_ERROR,
                                    msg: obj.message,
                                    icon: Ext.MessageBox.ERROR,
                                    button: Ext.Msg.OK,
                                });
                                return;
                            }

                            showToast(TITLE_INFO, MESSAGE_DELETE);
                            me.onView();
                        },
                        failure: function () {
                            me.getView().getEl().unmask();
                        },
                    });
                }
            },
        });
    },

    onClick_Btn: function (btn) {
        var me = this;

        switch (btn.itemId) {
            case 'onBtn_Print': {
                me.onBtn_Print(btn);
            }
        }
    },

    onChange: function (field, value) {
        var me = this;

        switch (field.itemId) {
            case 'tf_Search': {
                if (value.length > 0) {
                    field.getTrigger('clear').show();
                } else {
                    field.getTrigger('clear').hide();

                    me.onRemove_FieldValue(field);
                }
                break;
            }
        }
    },

    onKeyPress: function (textfield, event, options) {
        var me = this;

        switch (textfield.itemId) {
            case 'tf_Search': {
                if (event.getKey() == event.ENTER) {
                    me.onView();
                }
                break;
            }
        }
    },

    onPrint: function () {
        var me = this;

        var w = window.open('', 'viewer');
        var printForm = document.getElementById('printForm_WHR103');

        printForm.target = 'viewer';
        printForm.method = 'post';
        printForm.submit();
    },

    onCommitChanges: function () {
        var me = this;

        var form = me.getView().down('#form_01').getForm();
        form.reset();
    },

    onBeforeClose: function () {
        var me = this;

        var form = me.getView().down('#form_01');

        if (!form.getForm().isValid()) {
            return;
        }

        if (form.isDirty()) {
            Ext.MessageBox.show({
                title: '알림',
                msg: '변경된 내역이 있습니다.<br/>저장하시겠습니까?',
                buttons: Ext.Msg.YESNO,
                icon: Ext.MessageBox.INFO,
                buttonText: {
                    yes: '예',
                    no: '아니요',
                    cancel: '취소',
                },
                fn: function (btn) {
                    if (btn == 'yes') {
                        me.onReg();
                    } else if (btn == 'no') {
                        me.onCommitChanges();
                        me.getView().up('tabpanel').getTabBar().closeTab(me.getView().tab); // 상위 탭패널을 찾아서 닫아줌
                    }
                },
            });
            return false;
        }
    },
});
