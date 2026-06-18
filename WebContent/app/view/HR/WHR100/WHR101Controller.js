/***************************************************************************
 * 프로그램명 : 인사급여 > 인사정보 > 임직원등록
 * 파  일  명 : WHR101Controller
 * 작  성  자 : 김유진
 * 작  성  일 : 2024.04.05
 * 테  이  블 : 
 * 참조 테이블: 
 * 
 * 수정이력 
 *    1. 
 *       - 수정자   : 
 *       - 수정내역 : 


 * 설      명 : 임직원등록 controller   
                => 대륭 인사정보내용을 가져옴
 ***************************************************************************/
Ext.define('iPlusERP.controller.HR.WHR100.WHR101Controller', {
    extend: 'Ext.app.ViewController',
    alias: 'controller.WHR101',

    vSelect: null,
    rSelectRecord: false, // 선택된 레코드

    init: function () {
        this.control({
            WHR101_VW: {
                boxready: 'onBoxReady',
                //show: this.onShow
            },
            'WHR101_VW grid': {
                select: this.onSelect,
            },
            'WHR101_VW button': {
                click: this.onBtn_Click,
            },
            'WPR101_VW filefield': {
                change: 'onImageChange',
            },
            'WHR101_VW textfield': {
                specialkey: 'onKeyPress',
            },
        });

        // this.onSetCombo_PayGroup(); //
        // this.onSetCombo_PayType(); //
    },
    onBoxReady: function () {
        var me = this;
    },

    // 주석처리함
    onShow: function () {
        var me = this;

        me.getView().down('#tfF_IN_101_01').focus();
    },

    //enter
    onKeyPress: function (textfield, event, options) {
        if (
            event.getKey() == event.ENTER &&
            textfield.config.xtype == 'textfield' &&
            (textfield.itemId == 'tfF_IN_101_02' || textfield.itemId == 'tfF_IN_101_01')
        ) {
            this.onView();
        }
    },

    // 신규
    onNew: function () {
        var me = this;

        var grid = me.getView().down('#grid');
        var store = grid.getStore();

        var rec = {
            EMPLOYEE_NO: '',
            EMP_IMAGE_GUBUN: '0',
            BASE_NAME: '',
            ENGLISH_NAME: '',
            NICK_NAME: '',
            SEX_FLAG: '0',
            JOIN_DATE: new Date(),
            RETIRE_DATE: '',
            DEPARTMENT_CODE: '',
            DEPARTMENT_NAME: '',
            LEVEL_CODE: '',
            LEVEL_NAME: '',
            HANDPHONE_NO: '',
            TELEPHONE_NO: '',
            ZIP_CODE: '',
            ADDRESS: '',
            E_MAIL: '',
            PAY_GROUP_CODE: '001',
            PAY_TYPE_CODE: '001',
            TEL_NO2: '',
            FAX_NO: '',
            NESUN_NO: '',
            CAPS_ID: '',
            CAPS_CONN_FLAG: '0',
            NATIVE_GBN: '0',
            REAL_USER_GBN: '1',
            MESSENGER_FLAG: '1',
            PAYCAL_FLAG: '0',
            IDENTIFICATION_NO: '',
            DWELL_GBN: '1',
            BOOK_FLAG: '1',
            BIRTH_DATE: '',
            NATIONALITY_CODE: '',
            PASSPORT_NO: '',
            PASSPORT_LIMIT_DATE: '',
            WORK_END_DATE: '',
            ADMISSION_DATE: '',
            STAY_FROM_DATE: '',
            STAY_TO_DATE: '',
            WORK_CONTRACT_FROM_DATE: '',
            WORK_CONTRACT_TO_DATE: '',
            GRADE: '',
            GRADE_NAME: '',
            HO: 0,
            SERVICE_PLACE: '',
            SPLACE_NAME: '',
            PART_TIME_FLAG: '0',
            OUTCUST_NAME: '',
            KT_DEFAULT_FLAG: '0',
            BANKCODE: '',
            ACCT_CODE: '',
            PROD_DEPT: '',
            PROD_DEPT_NAME: '',
            OUTCUST_CODE_GBN: '',
            OUTCUST_CODE_GBN_NAME: '',
            PRACTICE_FLAG: '001',
            FAMILY_CNT: 0,
            FMT20_CNT: 0,
            TAX_APPLY_RATE: 100,
            NATIONALITY_NAME: '',
            FACTORY_CODE: gFactoryCode,
            PLANT_CODE: '001',
            IRU: 'I',
        };

        store.insert(0, rec);

        grid.getView().refresh();
        onCellEditFocus2(0, 'DEPARTMENT_NAME', grid);
        // 행추가시, 행의 높이 지정(이게 있어야 그리드가 깨지지 않음)
        // grid.getView().getRow(0).style.height = '60px';
    },

    // 조회
    onView: function () {
        var me = this;

        var grid = me.getView().down('#grid');
        var store = grid.getStore();

        store.load({
            params: {
                BASE_NAME: me.getView().down('#tfF_IN_101_01').getValue() ? me.getView().down('#tfF_IN_101_01').getValue() : '',
                DEPARTMENT_CODE: '',
                DEPARTMENT_NAME: me.getView().down('#tfF_IN_101_02').getValue() ? me.getView().down('#tfF_IN_101_01').getValue() : '',
                CHECK_01: me.getView().down('#cbfF_IN_101_01').getValue() ? '1' : '0',
                CHECK_02: me.getView().down('#cbfF_IN_101_02').getValue() ? '1' : '0',
            },
            callback: function (records, op, success) {
                if (success) {
                    // grid.store.sorters.clear();

                    //me.getView().down('#btnF_IN_101_01').setText('인사첨부파일(0)');
                    //me.getView().down('#btnF_IN_101_02').setText('가족사항(0)');
                    //me.getView().down('#btnF_IN_101_03').setText('학력사항(0)');
                    //me.getView().down('#btnF_IN_101_04').setText('경력사항(0)');
                    //me.getView().down('#btnF_IN_101_05').setText('외국어(0)');
                    //me.getView().down('#btnF_IN_101_06').setText('자격/면허(0)');
                    //me.getView().down('#btnF_IN_101_07').setText('병역사항(0)');
                    //me.getView().down('#btnF_IN_101_08').setText('여권/비자(0)');

                    grid.getView().refresh();
                }
            },
        });
    },

    // 삭제
    onDelete: function () {
        var me = this;
    },

    // 엑셀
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

    // 통합검색 관련
    onchange: function (field, nValue, oValue) {
        var me = this;

        switch (field.itemId) {
            case 'tfF_IN_101_01': {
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

    onStoreRefresh: function () {
        var me = this;

        var grid = this.getView().down('#grid');

        grid.getView().refresh();
    },

    // 저장
    onReg: function () {
        var me = this;

        var grid = me.getView().down('#grid');
        var store = grid.getStore();

        //그리드 유효성 체크!
        if (!me.onCheckTIN114()) {
            return;
        }

        Ext.Ajax.request({
            method: 'POST',
            url: Ext.manifest.api_url + '/com/HR/WHR100/jvWHR101_01_IUD',
            params: {
                TIN114VO: Ext.encode(me.onItemsTIN114()),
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
                me.onView();
            },
            failure: function () {
                me.getView().getEl().unmask();
            },
        });
    },

    // 그리드 유효성 검사
    onCheckTIN114: function () {
        var me = this;
        let isThere = true;

        var grid = me.getView().down('#grid');
        var store = grid.getStore();

        var modifiedRecords = store.getModifiedRecords(); //수정여부 확인
        if (modifiedRecords.length == 0) {
            Ext.Msg.alert('알림', '변경된 내역이 없습니다.');
            return;
        }

        for (var i = 0; i < store.getCount(); i++) {
            var rec = store.getAt(i);

            if (rec.dirty) {
                if (rec.get('DEPARTMENT_NAME') == '') {
                    onCellEditFocusAlert(i, 'DEPARTMENT_NAME', grid);
                    return;
                }

                if (rec.get('BASE_NAME') == '') {
                    onCellEditFocusAlert(i, 'BASE_NAME', grid);
                    return;
                }
                if (!rec.get('JOIN_DATE')) {
                    // 입사일자
                    onCellEditFocusAlert(i, 'JOIN_DATE', grid);
                    return;
                }
                if (!rec.get('LEVEL_CODE')) {
                    // 직위
                    onCellEditFocusAlert(i, 'LEVEL_CODE', grid);
                    return;
                }
                if (!rec.get('PART_TIME_FLAG')) {
                    // 근무형태
                    onCellEditFocusAlert(i, 'PART_TIME_FLAG', grid);
                    return;
                }
                if (!rec.get('FACTORY_CODE')) {
                    // 회사
                    onCellEditFocusAlert(i, 'FACTORY_CODE', grid);
                    return;
                }
                if (!rec.get('PLANT_CODE')) {
                    // 사업장
                    onCellEditFocusAlert(i, 'PLANT_CODE', grid);
                    return;
                }
                if (!rec.get('PRACTICE_FLAG')) {
                    //근무상태
                    onCellEditFocusAlert(i, 'PRACTICE_FLAG', grid);
                    return;
                }
            }
        }
        return isThere;
    },

    onItemsTIN114: function () {
        var me = this;

        let items = [];

        const store = me.getViewModel().getStore('storeF_IN_101_01');

        for (var i = 0; i < store.getCount(); i++) {
            const record = store.getAt(i);

            if (record.dirty) {
                record.set('OPMAN_CODE', gUserId);
                record.set('IUD', 'IU');
                record.set('JOIN_DATE_1', Ext.util.Format.date(record.get('JOIN_DATE'), 'Ymd')); //입사일자
                record.set('JOIN_DATE2_1', Ext.util.Format.date(record.get('JOIN_DATE2'), 'Ymd')); //입사일자
                record.set('BIRTH_DATE2', Ext.util.Format.date(record.get('BIRTH_DATE'), 'Ymd')); // 생일
                record.set('WORK_END_DATE2', Ext.util.Format.date(record.get('WORK_END_DATE'), 'Ymd')); //취업기간만료잃
                record.set('ADMISSION_DATE2', Ext.util.Format.date(record.get('ADMISSION_DATE'), 'Ymd')); //입국일
                record.set('STAY_FROM_DATE2', Ext.util.Format.date(record.get('STAY_FROM_DATE'), 'Ymd')); //체류기간 (시작일)
                record.set('STAY_TO_DATE2', Ext.util.Format.date(record.get('STAY_TO_DATE'), 'Ymd')); // 체류기간 (종료일)
                record.set('RETIRE_DATE2', Ext.util.Format.date(record.get('RETIRE_DATE'), 'Ymd')); // 퇴사일자

                record.set('WORK_CONTRACT_FROM_DATE2', Ext.util.Format.date(record.get('WORK_CONTRACT_FROM_DATE'), 'Ymd')); //근로계약기간 (시작일)
                record.set('WORK_CONTRACT_TO_DATE2', Ext.util.Format.date(record.get('WORK_CONTRACT_TO_DATE'), 'Ymd')); //근로계약기간 (종료일)

                items.push(record.data);
            }
        }

        return items;
    },

    // 컬럼 성별 renderer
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

    //최종학력
    onRenderer_SchoolCareer: function (value, meta, record) {
        var me = this;

        const store = me.getViewModel().getStore('storeLastSchoolCareer');
        if (value) {
            var findRecord = store.findRecord('CODE_ID', value.trim());
            if (findRecord) {
                return findRecord.get('CODE_NAME');
            }
        }
    },

    // 컬럼 내.외국인 renderer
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

    // 컬럼 거주구분 renderer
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

    // 컬럼 근무형태 renderer
    onrenderer_storeCombo_04: function (value, meta, rec) {
        var me = this;

        var store = this.getViewModel().getStore('storeCOMBO_04');
        if (value) {
            var record = store.findRecord('CODE_ID', value);
            if (record) {
                return record.get('CODE_NAME');
            }
        }
    },

    // 컬럼 근무상태 renderer
    onrenderer_storePractice: function (value, meta, rec) {
        var me = this;

        var store = this.getViewModel().getStore('storePractice');
        if (value) {
            var record = store.findRecord('CODE_ID', value);
            if (record) {
                return record.get('CODE_NAME');
            }
        }
    },
    // 컬럼 급여지급군 renderer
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
    // 컬럼 지급은행 renderer
    onRenderer_storeBank: function (value, meta, rec) {
        var me = this;

        var store = me.getViewModel().getStore('storeBank');
        var record = store.findRecord('CODE_ID', value);

        if (record) {
            value = record.get('CODE_NAME');
        }

        if (value == null || value == 'null') {
            value = '';
        }
        return value;
    },
    // 컬럼 급여형태설정 renderer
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
    // 컬럼 근무상태 renderer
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

    // 컬럼 회사 renderer
    onRenderer_storeFactory: function (value, meta, rec) {
        var me = this;

        var store = this.getViewModel().getStore('cboStore_Factory');
        if (value) {
            var record = store.findRecord('CODE_ID', value);
            if (record) {
                return record.get('CODE_NAME');
            }
        }
    },

    // 컬럼 사업장 renderer
    onRenderer_storePlant: function (value, meta, rec) {
        var me = this;

        var store = this.getViewModel().getStore('cboStore_Plant');
        if (value) {
            var record = store.findRecord('CODE_ID', value);
            if (record) {
                return record.get('CODE_NAME');
            }
        }
    },

    onbeforecheckchange_02: function (checkcolumn, rowIndex, checked, eOpts) {
        var me = this;

        var grid = this.getView().down('#grid');

        var store = grid.getStore();
        var rec = store.getAt(rowIndex);

        if (checked) {
            if (rec.get('REAL_USER_GBN') == '1') {
                rec.set('REAL_USER_GBN', '0');
            } else {
                rec.set('REAL_USER_GBN', '1');
            }
        } else {
            if (rec.get('REAL_USER_GBN') == '1') {
                rec.set('REAL_USER_GBN', '0');
            } else {
                rec.set('REAL_USER_GBN', '1');
            }
        }
    },

    onbeforecheckchange_03: function (checkcolumn, rowIndex, checked, eOpts) {
        var me = this;

        var grid = this.getView().down('#grid');

        var store = grid.getStore();
        var rec = store.getAt(rowIndex);

        if (checked) {
            if (rec.get('MESSENGER_FLAG') == '1') {
                rec.set('MESSENGER_FLAG', '0');
            } else {
                rec.set('MESSENGER_FLAG', '1');
            }
        } else {
            if (rec.get('MESSENGER_FLAG') == '1') {
                rec.set('MESSENGER_FLAG', '0');
            } else {
                rec.set('MESSENGER_FLAG', '1');
            }
        }
    },

    onbeforecheckchange_04: function (checkcolumn, rowIndex, checked, eOpts) {
        var me = this;

        var grid = this.getView().down('#grid');

        var store = grid.getStore();
        var rec = store.getAt(rowIndex);

        if (checked) {
            if (rec.get('PAYCAL_FLAG') == '1') {
                rec.set('PAYCAL_FLAG', '0');
            } else {
                rec.set('PAYCAL_FLAG', '1');
            }
        } else {
            if (rec.get('PAYCAL_FLAG') == '1') {
                rec.set('PAYCAL_FLAG', '0');
            } else {
                rec.set('PAYCAL_FLAG', '1');
            }
        }
    },
    onbeforecheckchange_05: function (checkcolumn, rowIndex, checked, eOpts) {
        var me = this;

        var grid = this.getView().down('#grid');

        var store = grid.getStore();
        var rec = store.getAt(rowIndex);

        if (checked) {
            if (rec.get('DISABILITY_FLAG') == '1') {
                rec.set('DISABILITY_FLAG', '0');
            } else {
                rec.set('DISABILITY_FLAG', '1');
            }
        } else {
            if (rec.get('DISABILITY_FLAG') == '1') {
                rec.set('DISABILITY_FLAG', '0');
            } else {
                rec.set('DISABILITY_FLAG', '1');
            }
        }
    },
    onbeforecheckchange_06: function (checkcolumn, rowIndex, checked, eOpts) {
        var me = this;

        var grid = this.getView().down('#grid');

        var store = grid.getStore();
        var rec = store.getAt(rowIndex);

        if (checked) {
            if (rec.get('KT_DEFAULT_FLAG') == '1') {
                rec.set('KT_DEFAULT_FLAG', '0');
            } else {
                rec.set('KT_DEFAULT_FLAG', '1');
            }
        } else {
            if (rec.get('KT_DEFAULT_FLAG') == '1') {
                rec.set('KT_DEFAULT_FLAG', '0');
            } else {
                rec.set('KT_DEFAULT_FLAG', '1');
            }
        }
    },

    onbeforecheckchange_07: function (checkcolumn, rowIndex, checked, eOpts) {
        var me = this;

        var grid = this.getView().down('#grid');

        var store = grid.getStore();
        var rec = store.getAt(rowIndex);

        if (checked) {
            if (rec.get('EMPMNTINS_YN') == '1') {
                rec.set('EMPMNTINS_YN', '0');
            } else {
                rec.set('EMPMNTINS_YN', '1');
            }
        } else {
            if (rec.get('EMPMNTINS_YN') == '1') {
                rec.set('EMPMNTINS_YN', '0');
            } else {
                rec.set('EMPMNTINS_YN', '1');
            }
        }
    },
    onSetAddrDept: function (cGrid, cName, deptCode, deptName) {
        var me = this;
        var grid = cGrid;

        if (cName == 'PROD_DEPT') {
            var sm = grid.getSelectionModel().getSelection()[0];

            if (sm) {
                sm.set('PROD_DEPT', deptCode);
                sm.set('PROD_DEPT_NAME', deptName);
            }
        } else {
            var sm = grid.getSelectionModel().getSelection()[0];

            if (sm) {
                sm.set('DEPARTMENT_CODE', deptCode);
                sm.set('DEPARTMENT_NAME', deptName);
            }
        }
    },

    // 부서 win 관련
    onSetSingleDept: function (pGrid, pRecord) {
        var me = this;
        var grid = me.getView().down('#grid');

        var sm = grid.getSelectionModel().getSelection()[0];

        sm.set('DEPARTMENT_CODE', pRecord.get('DEPT_CD') ? pRecord.get('DEPT_CD') : pRecord.get('id')); // 없는경우는 최상위인 삼우전자정밀 코드를 가져온다
        sm.set('DEPARTMENT_NAME', pRecord.get('DEPT_NM') ? pRecord.get('DEPT_NM') : pRecord.get('text')); // 없는경우는 최상위인 삼우전자정밀 text를 가져온다
    },

    onOpenWindow: function (c) {
        var me = this;

        if (c.itemId == 'columns_tf01') {
            // 부서
            const win = Ext.create('iPlusERP.view.common.window.AddDept');
            win.getController().pCtrl = me;
            win.getController().pLocation = c.up('grid');
            win.getController().pSingleFlag = true; // 단일여부
            win.getController().pOverapFlag = false; // 중복여부

            win.show();
        } else if (c.reference == 'columns_tf02') {
            var win;

            if (!win) {
                win = Ext.create({ xtype: 'FrmSY108_Window' });
                win.fireEvent('setView', me, '207');
            }
            win.show();
        } else if (c.itemId == 'columns_tf03') {
            // 우편번호
            new daum.Postcode({
                oncomplete: function (data) {
                    // 팝업에서 검색결과 항목을 클릭했을때 실행할 코드를 작성하는 부분.

                    // 도로명 주소의 노출 규칙에 따라 주소를 조합한다.
                    // 내려오는 변수가 값이 없는 경우엔 공백('')값을 가지므로, 이를 참고하여 분기 한다.
                    var fullRoadAddr = data.roadAddress; // 도로명 주소 변수
                    var extraRoadAddr = ''; // 도로명 조합형 주소 변수

                    // 법정동명이 있을 경우 추가한다. (법정리는 제외)
                    // 법정동의 경우 마지막 문자가 "동/로/가"로 끝난다.
                    if (data.bname !== '' && /[동|로|가]$/g.test(data.bname)) {
                        extraRoadAddr += data.bname;
                    }
                    // 건물명이 있고, 공동주택일 경우 추가한다.
                    if (data.buildingName !== '' && data.apartment === 'Y') {
                        extraRoadAddr += extraRoadAddr !== '' ? ', ' + data.buildingName : data.buildingName;
                    }
                    // 도로명, 지번 조합형 주소가 있을 경우, 괄호까지 추가한 최종 문자열을 만든다.
                    if (extraRoadAddr !== '') {
                        extraRoadAddr = ' (' + extraRoadAddr + ')';
                    }
                    // 도로명, 지번 주소의 유무에 따라 해당 조합형 주소를 추가한다.
                    if (fullRoadAddr !== '') {
                        fullRoadAddr += extraRoadAddr;
                    }

                    var sm = me.getView().down('#grid').getSelectionModel().getSelection()[0];
                    sm.set('ZIP_CODE', data.zonecode);
                    sm.set('ADDRESS', fullRoadAddr);
                },
            }).open();
        } else if (c.reference == 'columns_tf04') {
            // 국적
            var win = Ext.create('iPlusERP.view.common.window.FrmSY108_Window');
            // win = Ext.create({ xtype: 'FrmSY108_Window' });
            win.fireEvent('setView', me, '104');
            win.show();
        } else if (c.reference == 'columns_tf05') {
            var win;
            if (!win) {
                win = Ext.create({ xtype: 'FrmHR108_Window' });
                win.getController().onSetView(me, c.up('grid'), 'PROD_DEPT');
            }
            win.show();
        } else if (c.reference == 'columns_tf06') {
            var win;
            win = Ext.create({ xtype: 'FrmSY108_Window' });
            win.fireEvent('setView', me, '208');

            win.show();
        } else if (c.reference == 'columns_tf07') {
            var win;
            win = Ext.create({ xtype: 'WHR101_VW_WIN01' });

            win.getController().pCtrl = me;
            win.getController().pLocation = 'OUTCUST_CODE';
            win.getController().pParam1 = '';
            win.getController().pParam2 = '';
            win.getController().onView();

            win.show();
        } else if (c.reference == 'columns_tf08') {
            var win;
            win = Ext.create({ xtype: 'FrmSY108_Window' });
            win.fireEvent('setView', me, '296');

            win.show();
        } else if (c.reference == 'columns_tf09') {
            var win;
            win = Ext.create({ xtype: 'FrmSY108_Window' });
            win.fireEvent('setView', me, '205');

            win.show();
        }
    },

    oncelldblclick: function (grid, td, cellIndex, record, tr, rowIndex, e, eOpts) {
        var me = this;

        if (grid.ownerGrid.itemId == 'grid') {
            if (cellIndex == 2) {
                var uploadField = me.getView().down('#ffF_IN_101_01');
                uploadField.fileInputEl.dom.click();
            }
        }
    },

    onRenderer_01: function (value, meta) {
        var me = this;

        var searchString = me.getView().down('#tfF_IN_101_02').getValue();

        if (searchString.length > 0) {
            return me.strMarkRedPlus(searchString, value);
        }
        return value;
    },

    onRenderer_02: function (value) {
        var me = this;

        var searchString = me.getView().down('#tfF_IN_101_01').getValue();

        if (searchString.length > 0) {
            return me.strMarkRedPlus(searchString, value);
        }
        return value;
    },

    onRenderer_03: function (value) {
        var me = this;

        var searchString = me.getView().down('#tfF_IN_101_03').getValue();

        if (searchString.length > 0) {
            return me.strMarkRedPlus(searchString, value);
        }
        return value;
    },

    onKeyup_01: function (field, event, eOpts) {
        var me = this;

        var value = field.getValue();

        if (value == '') {
            field.getTrigger('clear').hide();
            me.filterStore(value);
        } else if (value && value !== lastFilterValue) {
            field.getTrigger('clear')[value.length > 0 ? 'show' : 'hide']();
            me.filterStore(value);
        }
        buffer: 300;
    },

    filterStore: function (value) {
        var me = this;
        var store = me.getView().down('#grid').getStore();

        if (value.length < 1) {
            store.clearFilter();
        }
    },

    strMarkRedPlus: function (search, subject) {
        return subject.replace(new RegExp('(' + search + ')', 'gi'), "<span style='color:red;'><b>$1</b></span>");
    },

    onClearTriggerClick: function (tf) {
        var me = this;

        //    	var tf = Ext.getCmp(tf.id);

        var grid = me.getView().down('#grid');
        var store = grid.getStore();

        tf.setValue();
        store.clearFilter();
        tf.getTrigger('clear').hide();

        me.onView();
    },

    // 임직원 사진 renderer
    onrendererPictuerColumn: function (value, meta, rec) {
        var me = this;

        var imageGubun = rec.get('EMP_IMAGE_GUBUN');
        var empNo = rec.get('EMPLOYEE_NO').trim();

        var date = new Date();
        var dateMsec = date.getTime();

        value =
            '<img class="setUserImage" src="' +
            Ext.manifest.imageUrl +
            'userImage/' +
            empNo +
            '.jpg' + // /com/common/window/jvFrmCO101_Window_IUD 파일에서 확장자를 .jpg로 지정
            '?' +
            dateMsec +
            '" width="50" height="50" onError=this.src="resources/images/user.png" />';

        // console.log(value);
        return value;
    },

    uploadChange_01: function () {
        var me = this;

        var grid = me.getView().down('#grid');

        var sm = grid.getSelectionModel().getSelection()[0];
        var IMGSBN = sm.get('EMPLOYEE_NO').trim();
        if (IMGSBN == '') {
            showToast('알림', '사원을 등록한 후 이미지를 업로드하세요.');
            return;
        }

        (upload = me.getView().down('#ffF_IN_101_01').fileInputEl.dom), (files = upload.files);

        fileType = getFileType(files[0].name).toLowerCase();

        if (fileType == 'jpg' || fileType == 'jpeg' || fileType == 'png' || fileType == 'gif' || fileType == 'bmp') {
            var valueElement = me.getView().down('#ffF_IN_101_01').getEl().down('input[type=file]').dom.files[0];
            var reader = new FileReader();
            reader.onload = function (e) {
                var res = e.target.result.split(',');
                gImage = res[1];
                me.onLfn_TIN109_IUD(gImage, 'I');
            };
            reader.onerror = function (e) {
                showToast('알림', '지원하지 않는 브라우져입니다.');
            };
            reader.readAsDataURL(valueElement);
        } else {
            showToast('알림', '이미지 파일이 아닙니다.');
        }

        me.duringFileSelect = true;
    },

    //임직원 사진 등록
    onLfn_TIN109_IUD: function (image, IUD) {
        var me = this;

        var grid = this.getView().down('#grid');

        var myMask1 = new Ext.LoadMask({
            msg: '업로드중...',
            target: me.getView(),
        });

        myMask1.show();

        var sm = grid.getSelectionModel().getSelection()[0];
        var IMGSBN = sm.get('EMPLOYEE_NO').trim();

        var myObj = {
            IMGSBN: IMGSBN,
            IMABMP2: image,
            OPMAN_CODE: gUserId,
            OPTIME: Ext.util.Format.date(new Date(), 'YmdHi'),
            IUD: IUD,
        };

        Ext.Ajax.request({
            url: Ext.manifest.api_url + '/com/common/window/jvFrmCO101_Window_IUD',
            method: 'POST',
            params: {
                data: Ext.util.JSON.encode(myObj),
            },
            success: function (response) {
                sm.set('EMP_IMAGE_GUBUN', '1');
                me.getView().down('#ffF_IN_101_01').fileInputEl.dom.value = '';
                me.getView().down('#ffF_IN_101_01').inputEl.dom.value = '';
                myMask1.hide();
                me.onStoreRefresh();
                Ext.Msg.alert('알림', '사진이 등록되었습니다.');
            },
            failure: function () {
                //				Ext.Msg.alert('알림', '잠시 네트워크에 장애가 발생하고 있습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.');
                showToast('알림', '잠시 네트워크에 장애가 발생하고 있습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.');
            },
        });
    },

    onclickBtn: function (c) {
        var me = this;

        var grid = this.getView().down('#grid');

        var win;

        var sm = grid.getSelectionModel().getSelection()[0];
        if (sm) {
            if (c.id == 'btnF_IN_101_01') {
                win = Ext.create({ xtype: 'F_IN_101_01_Window' });
            } else if (c.id == 'btnF_IN_101_02') {
                win = Ext.create({ xtype: 'F_IN_101_02_Window' });
            } else if (c.id == 'btnF_IN_101_03') {
                win = Ext.create({ xtype: 'F_IN_101_03_Window' });
            } else if (c.id == 'btnF_IN_101_04') {
                win = Ext.create({ xtype: 'F_IN_101_04_Window' });
            } else if (c.id == 'btnF_IN_101_05') {
                win = Ext.create({ xtype: 'F_IN_101_05_Window' });
            } else if (c.id == 'btnF_IN_101_06') {
                win = Ext.create({ xtype: 'F_IN_101_06_Window' });
            } else if (c.id == 'btnF_IN_101_07') {
                win = Ext.create({ xtype: 'F_IN_101_07_Window' });
            } else if (c.id == 'btnF_IN_101_08') {
                win = Ext.create({ xtype: 'F_IN_101_08_Window' });
            }

            if (win) {
                win.lookup('tf_01').setValue(sm.get('EMPLOYEE_NO'));
                win.lookup('tf_02').setValue(sm.get('BASE_NAME'));
                win.show();
            }
        } else {
            showToast('알림', '사원을 선택하세요.');
        }
    },

    onbeforeitemclick: function (grid, record, item, index, e) {
        var me = this;

        if (me.vSelect == record) {
            return;
        }

        me.vSelect = record;

        var store = this.getViewModel().getStore('storeGetCountBtn');
        store.load({
            params: {
                EMPLOYEE_NO: record.get('EMPLOYEE_NO').trim(),
            },
            callback: function (records, operation, success) {
                if (success) {
                    var rec = store.getAt(0);

                    me.getView()
                        .down('#btnF_IN_101_01')
                        .setText('인사첨부파일(' + rec.get('CNT1') + ')');
                    me.getView()
                        .down('#btnF_IN_101_02')
                        .setText('가족사항(' + rec.get('CNT2') + ')');
                    me.getView()
                        .down('#btnF_IN_101_03')
                        .setText('학력사항(' + rec.get('CNT4') + ')');
                    me.getView()
                        .down('#btnF_IN_101_04')
                        .setText('경력사항(' + rec.get('CNT5') + ')');
                    me.getView()
                        .down('#btnF_IN_101_05')
                        .setText('외국어(' + rec.get('CNT6') + ')');
                    me.getView()
                        .down('#btnF_IN_101_06')
                        .setText('자격/면허(' + rec.get('CNT7') + ')');
                    me.getView()
                        .down('#btnF_IN_101_07')
                        .setText('병역사항(' + rec.get('CNT8') + ')');
                    me.getView()
                        .down('#btnF_IN_101_08')
                        .setText('여권/비자(' + rec.get('CNT3') + ')');
                }
            },
        });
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

    onBeforeEdit: function (editor, context, eOpts) {
        var me = this;
        var record = context.record;

        if (context.field == 'EMPLOYEE_NO') {
            if (record.get('IRU') != 'I') {
                if (record.get('EMPLOYEE_NO') != '') {
                    // 저장되지 않은 사원 정보 일 경우 임직원번호 수정가능
                    return false;
                }
            }
        }
    },

    onSelect: function (grid, record, index, eOpts) {
        var me = this;

        me.vSelect = index;
        me.rSelectRecord = record;
    },

    // 사용하지 않음 (hidden 처리된 버튼)
    onBtn_Click: function (btn) {
        var me = this;

        switch (btn.itemId) {
            case 'btn_Move_WHR104': {
                me.onBtn_Move_WHR104(btn);
                break;
            }
            case 'btn_BOOK': {
                me.onBtn_BOOK(btn);
                break;
            }
        }
    },

    onBtn_Move_WHR104: function (btn) {
        var me = this;

        if (!me.rSelectRecord) {
            Ext.Msg.alert('알림', '임직원을 선택하세요.');
            return;
        }

        // var tabPanel = me.getView().down('#GroupWare');

        // var tree = Ext.ComponentQuery.query('Tree')[0];
        // var store = tree.getStore();

        // var childNode = store.findRecord('viewType', 'WHR104_VW');
        // if (!childNode) {
        //     var xtype = onCreateTap('WHR104_VW', '인사부가정보관리');
        //     tabPanel.getActiveTab().getController().onList_Grid_INSA2(me.rSelectRecord.get('EMPLOYEE_NO'));
        //     return;
        // }

        // var parentNode = store.findRecord('id', childNode.get('MOCODE'));
        // parentNode.expand(false, function (aoChildren) {
        //     tree.getSelectionModel().select(childNode);
        //     iPlusERP.getApplication().getController('Root').onCallTreeDoublClick(childNode);
        //     tabPanel.getActiveTab().getController().onList_Grid_INSA2(me.rSelectRecord.get('EMPLOYEE_NO'));
        // });
        var tabPanel = Ext.getCmp('ContentPanel');

        onCreateTap('WHR104_VW', ' 수주 인사부가정보관리');
        tabPanel.getActiveTab().getController().onView2(me.rSelectRecord.get('EMPLOYEE_NO'));
    },

    onBtn_BOOK: function (btn) {
        var me = this;

        var grid = me.getView().down('#grid');
        var store = this.getViewModel().getStore('book_store');

        store.load({
            params: {
                SEARCHKEY: '',
                CHECK_01: '1',
                CHECK_02: '0',
            },
            callback: function (records, op, success) {
                if (success) {
                    var records = [];

                    for (var i = 0; i < store.getCount(); i++) {
                        var rec = store.getAt(i);
                        var record = {
                            FACTORY_CODE: '0000000003',
                            USER_ID: rec.get('LOGIN_ID'),
                            USER_PW: calAES(rec.get('LOGIN_ID')),
                            USER_NAME: rec.get('BASE_NAME'),
                            DEPARTMENT_CODE: rec.get('Department_Code'),
                            DEPARTMENT_NAME: rec.get('Department_Name'),
                            NICK_NAME: rec.get('NICK_NAME'),
                            LEVEL_NAME: rec.get('LEVEL_NAME'),
                            E_MAIL: rec.get('E_MAIL'),
                            HP_NO: rec.get('HANDPHONE_NO'),
                            ADDRESS: rec.get('ADDRESS'),
                            ZIP_CODE: rec.get('ZIP_CODE'),
                            ADMIN_FLAG: rec.get('ADMIN_FLAG'),
                            DELETE_FLAG: rec.get('BOOK_FLAG') == '1' ? '0' : '1',
                            OPMAN_CODE: '0000',
                            IUD: 'IU',
                        };

                        records.push(record);
                    }

                    Ext.Ajax.request({
                        url: 'https://f1lab.co.kr/iplusbook/com/api/updateUser',
                        method: 'POST',
                        params: {
                            data: Ext.util.JSON.encode(records),
                        },
                        success: function (response) {
                            var obj = JSON.parse(response.responseText);
                            if (obj[0].success == 'true') {
                                Ext.Msg.alert('알림', '업데이트가 완료되었습니다');
                            } else {
                                Ext.Msg.alert('알림', '업데이트 실패\n원인 - ' + obj[0].message);
                            }
                        },
                        failure: function () {
                            Ext.Msg.alert('알림', 'iPlusBOOK 사용자 업데이트중에 문제가 발생하였습니다.<br>계속 문제가 발생할 경우 관리자에 문의하세요.');
                            return;
                        },
                    });
                }
            },
        });
    },

    // 직위
    onrenderer_storeLevel: function (value, meta, rec) {
        var me = this;

        var store = this.getViewModel().getStore('cboStore_Level');
        if (value) {
            var record = store.findRecord('CODE_ID', value);
            if (record) {
                return record.get('CODE_NAME');
            }
        }
    },

    onSetValue: function (ct, rec, Code) {
        var me = this;
        var grid = me.getView().down('#grid');
        var sm = grid.getSelectionModel().getSelection()[0];

        switch (Code) {
            case '104':
                sm.set('NATIONALITY_CODE', rec.get('CODE_ID'));
                sm.set('NATIONALITY_NAME', rec.get('CODE_NAME'));
                break;
            // case '207':
            //     var sm = me.getView().lookup('grid').getSelectionModel().getSelection()[0];
            //     sm.set('LEVEL_CODE', rec.get('CODE_ID2'));
            //     sm.set('LEVEL_NAME', rec.get('CODE_NAME_FULL'));
            //     break;
            // case '208':
            //     var sm = me.getView().lookup('grid').getSelectionModel().getSelection()[0];
            //     sm.set('SERVICE_PLACE', rec.get('CODE_ID2'));
            //     sm.set('SPLACE_NAME', rec.get('CODE_NAME_FULL'));
            //     break;
            // case '205':
            //     var sm = me.getView().lookup('grid').getSelectionModel().getSelection()[0];
            //     sm.set('GRADE', rec.get('CODE_ID2'));
            //     sm.set('GRADE_NAME', rec.get('CODE_NAME_FULL'));
            //     break;
            // case '296':
            //     var sm = me.getView().lookup('grid').getSelectionModel().getSelection()[0];
            //     sm.set('OUTCUST_CODE_GBN', rec.get('CODE_ID2'));
            //     sm.set('OUTCUST_CODE_GBN_NAME', rec.get('CODE_NAME_FULL'));
            //     break;
            // case 'OUTCUST_CODE':
            //     var sm = me.getView().lookup('grid').getSelectionModel().getSelection()[0];
            //     sm.set('OUTCUST_CODE', rec.get('CUSTOMER_CODE'));
            //     sm.set('OUTCUST_NAME', rec.get('CUSTOMER_NAME'));
            //     break;
        }

        ct.getView().close();
    },

    onImageChange: function (field) {
        var me = this;

        var grid = field.up('grid');
        var sm = grid.getSelectionModel().getSelection()[0];

        var WORK_CODE = sm.get('WORK_CODE').trim();
        if (WORK_CODE == '') {
            Ext.Msg.alert('알림', '공정을 등록한 후 아이콘을 등록하세요.');
            return;
        }

        (upload = field.fileInputEl.dom), (files = upload.files);

        fileType = getFileType(files[0].name).toLowerCase();

        if (fileType == 'jpg' || fileType == 'jpeg' || fileType == 'png' || fileType == 'gif' || fileType == 'bmp') {
            var valueElement = field.getEl().down('input[type=file]').dom.files[0];
            var reader = new FileReader();
            reader.onload = function (e) {
                var res = e.target.result.split(',');

                me.onUpload_Image(grid, res[1], field);
            };
            reader.onerror = function (e) {
                Ext.Msg.alert('알림', '지원하지 않는 브라우져입니다.');
            };
            reader.readAsDataURL(valueElement);
        } else {
            Ext.Msg.alert('알림', '이미지 파일이 아닙니다.');
        }

        me.duringFileSelect = true;
    },

    onUpload_Image: function (grid, image, field) {
        var me = this;

        var myMask1 = new Ext.LoadMask({
            msg: '아이콘 등록중...',
            target: me.getView(),
        });

        myMask1.show();

        var sm = grid.getSelectionModel().getSelection()[0];
        var myObj = {
            WORK_CODE: sm.get('WORK_CODE').trim(),
            IMAGE: image,
            OPMAN_CODE: gUserId,
            IUD: 'IU',
        };

        Ext.Ajax.request({
            url: Ext.manifest.api_url + '/com/PR/WPR100/jvWPR101_02_IUD',
            method: 'POST',
            params: {
                data: Ext.util.JSON.encode(myObj),
            },
            success: function (response) {
                showToast('알림', '아이콘이 등록되었습니다.');
                myMask1.hide();
                field.fileInputEl.dom.value = '';
                field.inputEl.dom.value = '';
                grid.getView().refresh();
            },
            failure: function () {
                Ext.Msg.alert('알림', '아이콘을 등록하는 중에 문제가 발생 하였습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.');
            },
        });
    },
});
