/***************************************************************************
 * 프로그램명 : 인사급여 > 인사정보 > 인사부가정보관리
 * 파  일  명 : WHR104Controller
 * 작  성  자 : 김유진
 * 작  성  일 : 2024.04.09
 * 테  이  블 : 
 * 참조 테이블: 
 * 
 * 수정이력 
 *    1. 
 *       - 수정자   : 
 *       - 수정내역 : 

 * 설      명 : 인사부가정보 controller   
                => 대륭 인사정보내용을 가져옴
 ***************************************************************************/
Ext.define('iPlusERP.controller.HR.WHR100.WHR104Controller', {
    extend: 'Ext.app.ViewController',
    alias: 'controller.WHR104',

    rSelect: 0,
    rSelectRecord: false, // 인사형황 grid에서 선택한 레코드
    rNewFlag: false,
    rViewMode: false,

    rRecordFile07: false, // 여권비자 grid에서 선택한 레코드
    rRecordFile13: false, // 첨부파일 grid에서 선택한 렠도ㅡ

    init: function () {
        this.control({
            WHR104_VW: {
                boxready: 'onBoxReady',
            },
            'WHR104_VW grid': {
                select: this.onSelect,
            },
            'WHR104_VW button': {
                click: this.onBtnClick,
            },
            'WHR104_VW textfield': {
                change: this.onChange,
                keypress: this.onKeyPress,
            },
            'WHR104_VW COMBO': {
                change: this.onChange,
            },
            'WHR104_VW grid checkcolumn': {
                beforecheckchange: this.onBeforeCheckChange,
            },
            'WHR104_VW #grid_07 ': {
                select: this.onSelect07, // 여권비자
            },
            'WHR104_VW #grid_13 ': {
                select: this.onSelect13, // 파일자료
            },
        });
    },

    onBoxReady: function () {
        var me = this;

        if (gSuperUser) {
            me.getView().down('#btn_ModeChange02').setHidden(false);
            me.getView().down('#btn_FeedbackReg').setHidden(false);
            me.getView().down('#chk_AlarmFlag').setDisabled(false);
        } else {
            me.getView().down('#btn_ModeChange02').setHidden(true);
            me.getView().down('#btn_FeedbackReg').setHidden(true);
            me.getView().down('#chk_AlarmFlag').setDisabled(true);
        }

        me.onView();
    },

    //조회
    onView: function () {
        var me = this;

        var grid = me.getView().down('#grid_INSA');
        var store = me.getViewModel().getStore('gridStore_INSA');

        store.load({
            params: {
                BASE_NAME: '',
                DEPARTMENT_CODE: me.getView().down('#tf_DeptCode').getValue() ? me.getView().down('#tf_DeptCode').getValue() : '', // 부서
                DEPARTMENT_NAME: '',
                LEVEL_CODE: me.getView().down('#cbo_Level').getValue() ? me.getView().down('#cbo_Level').getValue() : '', //직위
                EMPLOYEE_NAME: me.getView().down('#tf_EmployeeName').getValue() ? me.getView().down('#tf_EmployeeName').getValue() : '', //임직원명
                CHECK_01: 1,
                CHECK_02: 0,
                EMPLOYEE_NO: '', //me.rSelectRecord ? me.rSelectRecord.get('EMPLOYEE_NO') : ''
            },
            callback: function (records, op, success) {
                if (success) {
                    if (records.length == 0) {
                        return;
                    }

                    grid.getView().refresh();

                    const findRecord = store.findRecord('EMPLOYEE_NO', me.rSelectRecord ? me.rSelectRecord.get('EMPLOYEE_NO') : '', 0, false, false, true);
                    me.rSelectRecord = findRecord ? findRecord : store.getAt(0);

                    grid.setSelection(me.rSelectRecord);
                    grid.getView().focusRow(me.rSelectRecord, true);

                    //tab1
                    me.onList_Grid01(); //인사기본/명령정보조회
                    me.onList_Grid02(); //인사기본/명령정보조회 > 하단 grid 인사명령

                    //tab2
                    me.onList_Grid_Other('06'); //경력
                    me.onList_Grid_Other('07'); //여권/비자
                    me.onList_Grid_Other('10'); //병역

                    //tab3
                    me.onList_Grid_Other('08'); // 학력
                    me.onList_Grid_Other('15'); // 자격증
                    me.onList_Grid_Other('09'); // 외국어

                    //tab4
                    me.onList_Grid_Other('11'); // 파견
                    me.onList_Grid_Other('12'); // 노조

                    // tab5
                    me.onList_Grid_Other('13'); // 파일자료
                }
            },
        });
    },

    onSelect: function (view, record, index, eOpts) {
        var me = this;

        var grid = view.view.ownerGrid;

        if (grid.itemId == 'grid_03') {
            // 직무관리 현황
            var form = me.getView().down('#form_TBS').getForm();
            form.loadRecord(record);
        }

        if (grid.itemId == 'grid_INSA') {
            me.rSelect = index;
            // me.rSelectRecord = false;
            me.rSelectRecord = record;
            me.rNewFlag = false;

            
            // 선택된 내용의 디테일 조회
            if (me.rSelectRecord) {
                //tab1
                me.onList_Grid01(); //인사기본/명령정보조회
                me.onList_Grid02(); //인사기본/명령정보조회 > 하단 grid 인사명령

                //tab2
                me.onList_Grid_Other('06'); //경력
                me.onList_Grid_Other('07'); //여권/비자
                me.onList_Grid_Other('10'); //병역

                //tab3
                me.onList_Grid_Other('08'); // 학력
                me.onList_Grid_Other('15'); // 자격증
                me.onList_Grid_Other('09'); // 외국어

                // tab4
                me.onList_Grid_Other('11'); // 파견
                me.onList_Grid_Other('12'); // 노조

                // tab5
                me.onList_Grid_Other('13'); // 파일자료
            }
        }
    },

    // 여권/비자 grid
    onSelect07: function (view, record, index, eOpts) {
        var me = this;
        me.rRecordFile07 = record;
    },

    // 파일자료 grid
    onSelect13: function (view, record, index, eOpts) {
        var me = this;
        me.rRecordFile07 = record;
    },

    onFormReset: function () {
        var me = this;

        var form = me.getView().down('#form_TBS').getForm();
        var fields = form.getFields().items;

        Ext.each(fields, function (field) {
            field.originalValue = field.beginValue;
        });
        form.reset();

        // CKEDITOR.instances.editorHR104_01.setData('');
        // CKEDITOR.instances.editorHR104_02.setData('');
    },

    // tab 전환시, 변경 내역이 있을경우 저장할지, 안할지를 판단
    onBeforeTabChange: function (tabpanel, newCard, oldCard, eOpts) {
        var me = this;

        var oldId = oldCard.getItemId();

        if (oldId == 'tab05') {
            var grid06 = me.onModifiedCheck('grid_06'); // 경력사항
            var grid10 = me.onModifiedCheck('grid_10'); // 병역
            var grid07 = me.onModifiedCheck('grid_07'); // 여권비자

            if (grid06 || grid10 || grid07) {
                // tab1
                Ext.MessageBox.show({
                    title: replaceLocale(TITLE_INFO),
                    msg: replaceLocale('경력/여권<br/>변경된 내역이 있습니다.<br/>저장하시겠습니까?'),
                    buttons: Ext.Msg.YESNO,
                    icon: Ext.MessageBox.INFO,
                    fn: function (btn) {
                        if (btn == 'yes') {
                            me.onReg();
                        } else if (btn == 'no') {
                            me.onCommitChanges('grid_06');
                            me.onCommitChanges('grid_07');

                            tabpanel.setActiveTab(newCard);
                        }
                    },
                });
            }
        } else if (oldId == 'tab06') {
            var grid08 = me.onModifiedCheck('grid_08'); //학력연수
            var grid09 = me.onModifiedCheck('grid_09'); // 외국어
            var grid15 = me.onModifiedCheck('grid_15'); // 지격증

            if (grid08 || grid09 || grid15) {
                Ext.MessageBox.show({
                    title: replaceLocale(TITLE_INFO),
                    msg: '학력·연수/자격·면허/외국어<br/>변경된 내역이 있습니다.<br/>저장하시겠습니까?',
                    buttons: Ext.Msg.YESNO,
                    icon: Ext.MessageBox.INFO,
                    fn: function (btn) {
                        if (btn == 'yes') {
                            me.onReg();
                        } else if (btn == 'no') {
                            me.onCommitChanges('grid_08');
                            me.onCommitChanges('grid_09');
                            me.onCommitChanges('grid_15');

                            tabpanel.setActiveTab(newCard);
                        }
                    },
                });
            }
        } else if (oldId == 'tab07') {
            // 파견/노조
            var grid11 = me.onModifiedCheck('grid_11'); //파견근무
            var grid12 = me.onModifiedCheck('grid_12'); //노조가입

            if (grid11 || grid12) {
                Ext.MessageBox.show({
                    title: replaceLocale(TITLE_INFO),
                    msg: '파견/노조<br/>변경된 내역이 있습니다.<br/>저장하시겠습니까?',
                    buttons: Ext.Msg.YESNO,
                    icon: Ext.MessageBox.INFO,
                    fn: function (btn) {
                        if (btn == 'yes') {
                            me.onReg();
                        } else if (btn == 'no') {
                            me.onCommitChanges('grid_11');
                            me.onCommitChanges('grid_12');

                            tabpanel.setActiveTab(newCard);
                        }
                    },
                });
            }
        } else if (oldId == 'tab08') {
            // 파일자료
            var grid13 = me.onModifiedCheck('grid_13'); //첨부파일

            if (grid13) {
                Ext.MessageBox.show({
                    title: replaceLocale(TITLE_INFO),
                    msg: '파일자료<br/>변경된 내역이 있습니다.<br/>저장하시겠습니까?',
                    buttons: Ext.Msg.YESNO,
                    icon: Ext.MessageBox.INFO,
                    fn: function (btn) {
                        if (btn == 'yes') {
                            me.onReg();
                        } else if (btn == 'no') {
                            me.onCommitChanges('grid_13');

                            tabpanel.setActiveTab(newCard);
                        }
                    },
                });
            }
        }
    },

    //tab1, 인사기본/명령정보 조회
    onList_Grid01: function () {
        var me = this;

        var grid = me.getView().down('#grid_01');
        var store = this.getViewModel().getStore('gridStore_01');
        //		grid.store.sorters.clear();
        store.removeAll();
        store.load({
            params: {
                BASE_NAME: '',
                DEPARTMENT_CODE: '',
                DEPARTMENT_NAME: '',
                CHECK_01: 0,
                CHECK_02: 0,
                EMPLOYEE_NO: me.rSelectRecord ? me.rSelectRecord.get('EMPLOYEE_NO') : '',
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
    //tab1, 인사기본/명령정보 하단 grid조회
    onList_Grid02: function () {
        var me = this;

        var sm = me.getView().down('#grid_INSA').getSelectionModel().getSelection()[0];
        var grid = me.getView().down('#grid_02');
        var store = me.getViewModel().getStore('gridStore_02');
        store.removeAll();

        store.load({
            params: {
                FACTORY_CODE: gFactoryCode,
                FROM_DATE: '',
                TO_DATE: '',
                EMPLOYEE_NAME: sm ? sm.data['BASE_NAME'] : '',
                OPMAN_CODE: gUserId,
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

    // tab2,3,4,5 에 대한 조회
    onList_Grid_Other: function (vGubun) {
        var me = this;

        var iYear = me.getView().down('#grid05_df_IYEAR').getValue().getFullYear();

        var grid = me.getView().down('#grid_' + vGubun);
        var store = this.getViewModel().getStore('gridStore_' + vGubun);
        store.removeAll();
        store.load({
            params: {
                FACTORY_CODE: gFactoryCode,
                EMPLOYEE_NO: me.rSelectRecord ? me.rSelectRecord.get('EMPLOYEE_NO').trim() : '',
                IYEAR: iYear,
                ECTSBN: me.rSelectRecord ? me.rSelectRecord.get('EMPLOYEE_NO') : '',
                PAPSBN: me.rSelectRecord ? me.rSelectRecord.get('EMPLOYEE_NO') : '',
                WORKSBN: me.rSelectRecord ? me.rSelectRecord.get('EMPLOYEE_NO') : '',
                RCDSBN: me.rSelectRecord ? me.rSelectRecord.get('EMPLOYEE_NO') : '',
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

    /*-------------------------------------------------------------------------
     * 이벤트명 : onRenderer_storeBank
     * 내용설명 :
     *-------------------------------------------------------------------------*/
    onRenderer_storeBank: function (value, meta, rec) {
        var me = this;

        var store = me.getViewModel().getStore('storeBank');
        if (value) {
            var record = store.findRecord('CODE_ID2', value);
            if (record) {
                return record.get('CODE_NAME_FULL');
            }
        }
    },

    onRenderer_storePayType: function (value, meta, rec) {
        var me = this;

        var store = me.getViewModel().getStore('storePayType');
        if (value) {
            var record = store.findRecord('PAY_TYPE_CODE', value);
            if (record) {
                return record.get('PAY_TYPE_NAME');
            }
        }
    },

    onrenderer_storeCombo_01: function (value, meta, rec) {
        var me = this;

        var store = this.getViewModel().getStore('storeCOMBO_01');
        if (value) {
            var record = store.findRecord('CODE_ID', value);
            if (record) {
                return record.get('CODE_NAME');
            }
        }
    },

    onRenderer_storePayGroup: function (value, meta, rec) {
        var me = this;

        var store = me.getViewModel().getStore('storePayGroup');
        if (value) {
            var record = store.findRecord('Ji_Group_Code', value);
            if (record) {
                return record.get('Ji_Group_Name');
            }
        }
    },

    // tab3, 독해력 renderer
    onrenderer_storeCombo_05: function (value, meta, record) {
        var me = this;

        var store = this.getViewModel().getStore('storeCOMBO_05');
        if (value) {
            var record = store.findRecord('CODE_ID', value);
            if (record) {
                return record.get('CODE_NAME');
            }
        }
    },

    // tab3, 학교구분 renderer
    onrenderer_storeSchool: function (value, meta, record) {
        var me = this;

        var store = this.getViewModel().getStore('storeSchool');

        if (value) {
            var record = store.findRecord('CODE_ID', value);
            if (record) {
                return record.get('CODE_NAME');
            }
        }
    },

    // tab3, 자격/면허명 renderer
    onrenderer_storeCrtfc: function (value, meta, record) {
        var me = this;

        var store = this.getViewModel().getStore('storeCrtfc');
        if (value) {
            var record = store.findRecord('CODE_ID', value);
            if (record) {
                return record.get('CODE_NAME');
            }
        }
    },

    // tab3, 학교구분 renderer
    onrenderer_storeISUER: function (value, meta, record) {
        var me = this;

        var store = this.getViewModel().getStore('storeISUER');
        if (value) {
            var record = store.findRecord('CODE_ID', value);
            if (record) {
                return record.get('CODE_NAME');
            }
        }
    },

    onrenderer_storeCombo_06: function (value, meta, record) {
        var me = this;

        var store = this.getViewModel().getStore('storeCOMBO_06');
        if (value) {
            var record = store.findRecord('CODE_ID', value);
            if (record) {
                return record.get('CODE_NAME');
            }
        }
    },

    onrenderer_storeCombo_07: function (value, meta, record) {
        var me = this;

        var store = this.getViewModel().getStore('storeCOMBO_07');
        if (value) {
            var record = store.findRecord('CODE_ID', value);
            if (record) {
                return record.get('CODE_NAME');
            }
        }
    },

    // tab3. 적용여부 renderer
    onrenderer_storeCombo_08: function (value, meta, record) {
        var me = this,
            store = this.getViewModel().getStore('storeCOMBO_08'),
            record;

        if (value) {
            record = store.findRecord('CODE_ID', value);
            if (record) {
                return record.get('CODE_NAME');
            }
        }
    },

    // tab3. 외국어명 renderer
    onrenderer_storeLang: function (value, meta, record) {
        var me = this,
            store = this.getViewModel().getStore('storeLang'),
            record;

        if (value) {
            record = store.findRecord('CODE_ID', value);
            if (record) {
                return record.get('CODE_NAME');
            }
        }
    },

    onrendererPictuerColumn: function (value, meta, rec) {
        var me = this;

        var empNo = Ext.util.Format.trim(rec.get('EMPLOYEE_NO'));

        var date = new Date();
        var dateMsec = date.getTime();

        value =
            '<img class="setUserImage" src="' +
            ftpUrl +
            empNo +
            '?' +
            dateMsec +
            '"  width="60" height="60" style="cursor:pointer;" onError=this.src="resources/images/user.png" />';
        return value;
    },

    /*
     * 2019.07.29 dyson
     * 탭 별 기능 추가
     * 시작
     *
     * > grid06 => 경력사항
     * > grid07 => 여권/비자
     * > grid08 => 학력
     * > grid09 => 외국어
     * > grid10 => 병역
     */

    // 행추가 기능
    onNew_gridRow: function (btn) {
        var me = this;

        var grid = btn.up('grid');
        var store = grid.getStore();
        var sm = me.getView().down('#grid_INSA').getSelectionModel().getSelection()[0];
        var rec;

        if (grid.itemId == 'grid_06') {
            // 경력
            rec = {
                FACTORY_CODE: gFactoryCode,
                CRRSBN: '', //sm.data['EMPLOYEE_NO'],
                CRRSEQ: 0,
                CRRETYMD: new Date(),
                ERRRTYMD: '',
                CRRJCKN: '',
                CRRCPN: '',
                CRRJOB: '',
                CRRMK: '',
                IUD: 'IU',
            };
        } else if (grid.itemId == 'grid_07') {
            // 여권/비자
            rec = {
                FACTORY_CODE: gFactoryCode,
                EMPLOYEE_NO: '', //sm.data['EMPLOYEE_NO'],
                PASSGBN: 0,
                PASSGBN_NAME: '',
                ISSUE_NO: '',
                ISSUE_DATE: new Date(),
                EXP_DATE: new Date(),
                VISA_TYPE: '',
                MAX_STAY: '',
                ISSUE_COST: 0,
                USE_FLAG: false,
                PASSREFE: '',
                CHECK_UPLOAD: '0',
                DOCU_CODE: '',
                DOCU_NAME: '',
                FILE_EXT: '',
                FILE_SIZE: '',
                IUD: 'IU',
            };
        } else if (grid.itemId == 'grid_08') {
            // 학력
            rec = {
                FACTORY_CODE: gFactoryCode,
                SCLSBN: '', //sm.data['EMPLOYEE_NO'],
                SCLSEQ: 0,
                SCLSYMD: new Date(),
                SCLEYMD: '',
                SCLGBN: '',
                SCLGBNNM: '',
                SCLNAME: '',
                SCLDPTR: '',
                SCLRMK: '',
                IUD: 'IU',
            };
        } else if (grid.itemId == 'grid_09') {
            // 외국어
            rec = {
                FACTORY_CODE: gFactoryCode,
                FRLSBN: '', //sm.data['EMPLOYEE_NO'],
                FRLSEQ: 0,
                FRLFRL: '',
                FRLFRLNM: '',
                FRLCOMPR: '',
                FRLWRITE: '',
                FRLCONVE: '',
                FRLLRMK: '',
                IUD: 'IU',
            };
        } else if (grid.itemId == 'grid_10') {
            // 병역
            rec = {
                FACTORY_CODE: gFactoryCode,
                MTSSBN: '', //sm.data['EMPLOYEE_NO'],
                MTSSEQ: 0,
                MTSSERVICE: '',
                MTSARMY: '',
                MTSARMYNM: '',
                MTSARM: '',
                MTSARMNM: '',
                MTSKIND: '',
                MTSRANK: '',
                MTSRANKNM: '',
                MTSNO: '',
                MTSMIPIL: '',
                MTSGBN: '',
                MTSGBN: '',
                MTSGBNNM: '',
                MTSSYMD: '',
                MTSEYMD: '',
                BIGO: '',
                IUD: 'IU',
            };
        } else if (grid.itemId == 'grid_11') {
            // 파견근무
            rec = {
                FACTORY_CODE: gFactoryCode,
                EMPLOYEE_NO: '', //sm.data['EMPLOYEE_NO'],
                COL_SEQ: 0,
                DISPATCH_DATE: '',
                RETURN_DATE: '',
                DISPATCH_COUNTRY: '',
                BIGO: '',
                DELETE_FLAG: '0',
                OPMAN_CODE: gUserId,
                IUD: 'IU',
            };
        } else if (grid.itemId == 'grid_12') {
            // 노조가입
            rec = {
                FACTORY_CODE: gFactoryCode,
                EMPLOYEE_NO: '', //sm.data['EMPLOYEE_NO'],
                COL_SEQ: 0,
                UNION_NAME: '',
                JOIN_DATE: '',
                QUIT_DATE: '',
                BIGO: '',
                DELETE_FLAG: '0',
                OPMAN_CODE: gUserId,
                IUD: 'IU',
            };
        } else if (grid.itemId == 'grid_13') {
            // 파일자료
            rec = {
                FACTORY_CODE: gFactoryCode,
                CHECK_FLAG: false,
                EMPLOYEE_NO: '', //sm.data['EMPLOYEE_NO'],
                DOCU_CODE: '',
                DOCU_NAME: '',
                COL_NAME: '',
                BIGO: '',
                FILE_SIZE: '',
                FINAL_OPMAN_NAME: '',
                FINAL_OPTIME: '',
                CHECK_UPLOAD: '0',
            };
        } else if (grid.itemId == 'grid_15') {
            rec = {
                FACTORY_CODE: gFactoryCode,
                LCSSBN: '', //sm.data['EMPLOYEE_NO'],
                LCSSEQ: '0',
                LCSCYMD: '',
                LCSUYMD: '',
                LCSLCOD: '',
                LCSLCODNM: '',
                LCSNO: '',
                LCSORGAN: '',
                LCSORGANNM: '',
                PAY_FLAG: '',
                LCSUYMD_ALARM_FLAG: false,
                BIGO: '',
                OPMAN_CODE: gUserId,
                IUD: 'IU',
            };
        }

        store.insert(store.getCount() + 1, rec);
        grid.getSelectionModel().select(store.getCount() - 1);
    },

    // tab 행삭제 관련
    onDelete_gridRow: function (btn) {
        var me = this;
        var grid = btn.up('grid');
        var store = grid.getStore();
        let isThere = false;
        // 예) tab2_1 => tab2번째의 그리드 1
        var tab2_1 = [],
            tab2_2 = [],
            tab2_3 = [];
        var tab3_1 = [],
            tab3_2 = [],
            tab3_3 = [];
        var tab4_1 = [],
            tab4_2 = [],
            tab5_1 = [];

        store.each(function (rec) {
            // tab2
            if (rec.get('DELETE_FLAG') && grid.itemId == 'grid_06') {
                // 경력사항 grid
                isThere = true;
                rec.set('IUD', 'D');
                rec.set('CRRETYMD2', Ext.util.Format.date(rec.get('CRRETYMD'), 'Ymd'));
                rec.set('ERRRTYMD2', Ext.util.Format.date(rec.get('ERRRTYMD'), 'Ymd'));
                tab2_1.push(rec.data);
            } else if (rec.get('DELETE_FLAG') && grid.itemId == 'grid_10') {
                // 병역 grid
                isThere = true;
                rec.set('IUD', 'D');
                rec.set('MTSSYMD2', Ext.util.Format.date(rec.get('MTSSYMD'), 'Ymd'));
                rec.set('MTSEYMD2', Ext.util.Format.date(rec.get('MTSEYMD'), 'Ymd'));
                tab2_2.push(rec.data);
            } else if (rec.get('DELETE_FLAG') && grid.itemId == 'grid_07') {
                // 여권/비자
                isThere = true;
                rec.set('IUD', 'D');
                rec.set('ISSUE_DATE2', Ext.util.Format.date(rec.get('ISSUE_DATE'), 'Ymd'));
                rec.set('EXP_DATE2', Ext.util.Format.date(rec.get('EXP_DATE'), 'Ymd'));
                tab2_3.push(rec.data);
            }
            // tab3
            else if (rec.get('DELETE_FLAG') && grid.itemId == 'grid_08') {
                // 학력,연수
                isThere = true;
                rec.set('IUD', 'D');
                rec.set('SCLSYMD2', Ext.util.Format.date(rec.get('SCLSYMD'), 'Ymd'));
                rec.set('SCLEYMD2', Ext.util.Format.date(rec.get('SCLEYMD'), 'Ymd'));
                tab3_1.push(rec.data);
            } else if (rec.get('DELETE_FLAG') && grid.itemId == 'grid_15') {
                //자격증
                isThere = true;
                rec.set('IUD', 'D');
                rec.set('LCSUYMD2', Ext.util.Format.date(rec.get('LCSUYMD'), 'Ymd'));
                rec.set('LCSCYMD2', Ext.util.Format.date(rec.get('LCSCYMD'), 'Ymd'));
                tab3_2.push(rec.data);
            } else if (rec.get('DELETE_FLAG') && grid.itemId == 'grid_09') {
                //외국어
                isThere = true;
                rec.set('IUD', 'D');
                tab3_3.push(rec.data);
            }
            // tab4
            else if (rec.get('DELETE_FLAG') && grid.itemId == 'grid_11') {
                //파견
                isThere = true;
                rec.set('IUD', 'D');
                rec.set('DISPATCH_DATE2', Ext.util.Format.date(rec.get('DISPATCH_DATE'), 'Ymd'));
                rec.set('RETURN_DATE2', Ext.util.Format.date(rec.get('RETURN_DATE'), 'Ymd'));
                tab4_1.push(rec.data);
            } else if (rec.get('DELETE_FLAG') && grid.itemId == 'grid_12') {
                //노조
                isThere = true;
                rec.set('IUD', 'D');
                rec.set('JOIN_DATE2', Ext.util.Format.date(rec.get('JOIN_DATE'), 'Ymd'));
                rec.set('QUIT_DATE2', Ext.util.Format.date(rec.get('QUIT_DATE'), 'Ymd'));
                tab4_2.push(rec.data);
            } else if (rec.get('DELETE_FLAG') && grid.itemId == 'grid_13') {
                //파일자료
                isThere = true;
                rec.set('IUD', 'D');
                tab5_1.push(rec.data);
            }
        });

        // 삭제 checkcolumn이 선택 되지 않은 경우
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
                        url: Ext.manifest.api_url + '/com/HR/WHR100/jvWHR104_01_IUD',
                        params: {
                            TIN103VO: Ext.encode(tab2_1),
                            TIN106VO: Ext.encode(tab2_2), // tab2, 병역
                            TIN127VO: Ext.encode(tab2_3), // tab2, 여권/비자
                            TIN119VO: Ext.encode(tab3_1), // tab3, 학력연수
                            TIN118VO: Ext.encode(tab3_2), // tab3, 자격증
                            TIN112VO: Ext.encode(tab3_3), // tab3, 외국어
                            TIN128VO: Ext.encode(tab4_1), // tab4, 파견근무
                            TIN129VO: Ext.encode(tab4_2), // tab4, 노조근무
                            TIN114DVO: Ext.encode(tab5_1), // tab5, 파일자료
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

    // 변경,삭제 관련 검사
    onModifiedCheck: function (gridId) {
        var me = this;
        var grid = me.getView().down('#' + gridId);
        var store = grid.getStore();

        var modifiedRecords = store.getModifiedRecords();
        var removedRecords = store.getRemovedRecords();

        if (modifiedRecords.length == 0 && removedRecords.length == 0) {
            return;
        }

        return true;
    },

    onCommitChanges: function (gridId) {
        var me = this;

        var grid = me.getView().down('#' + gridId);
        var store = grid.getStore();

        store.reload();
    },

    //tab2, 경력 유효성검사
    onValid_grid06: function (tabpanel) {
        // 경력
        var me = this;
        var grid = me.getView().down('#grid_06');
        var store = me.getViewModel().getStore('gridStore_06');

        for (var i = 0; i < store.getCount(); i++) {
            var rec = store.getAt(i);

            if (!rec.get('CRRETYMD')) {
                // 입사일자
                onCellEditFocusAlert(i, 'CRRETYMD', grid);
                return;
            }
            if (!rec.get('ERRRTYMD')) {
                // 퇴사일자
                onCellEditFocusAlert(i, 'ERRRTYMD', grid);
                return;
            }
            if (rec.get('CRRJCKN').trim() == '') {
                // 직책명
                onCellEditFocusAlert(i, 'CRRJCKN', grid);
                return;
            }
            if (rec.get('CRRCPN').trim() == '') {
                //회사명
                onCellEditFocusAlert(i, 'CRRCPN', grid);
                return;
            }
            if (rec.get('CRRJOB').trim() == '') {
                //담당업무
                onCellEditFocusAlert(i, 'CRRJOB', grid);
                return;
            }
        }

        return true;
    },

    // tab2, 여권/비자 그리드 유효성 검사
    onValid_grid07: function () {
        var me = this;
        var grid = me.getView().down('#grid_07');
        var store = grid.getStore();

        for (var i = 0; i < store.getCount(); i++) {
            var rec = store.getAt(i);

            if (rec.get('PASSGBN') == '') {
                //구분
                onCellEditFocusAlert(i, 'PASSGBN', grid);
                return;
            }
            if (rec.get('ISSUE_NO') == '') {
                //발급번호
                onCellEditFocusAlert(i, 'ISSUE_NO', grid);
                return;
            }
            if (!rec.get('ISSUE_DATE')) {
                //발급일자
                onCellEditFocusAlert(i, 'ISSUE_DATE', grid);
                return;
            }
            if (!rec.get('EXP_DATE')) {
                //만기일자
                onCellEditFocusAlert(i, 'EXP_DATE', grid);
                return;
            }
        }

        return true;
    },

    // tab3, 학력 유효성검사
    onValid_grid08: function () {
        var me = this;

        var grid = me.getView().down('#grid_08');
        var store = grid.getStore();

        for (var i = 0; i < store.getCount(); i++) {
            var rec = store.getAt(i);

            if (rec.get('SCLGBN') == '') {
                onCellEditFocusAlert(i, 'SCLGBN', grid);
                return;
            }
            if (rec.get('SCLNAME').trim() == '') {
                onCellEditFocusAlert(i, 'SCLNAME', grid);
                return;
            }
            if (rec.get('SCLDPTR').trim() == '') {
                onCellEditFocusAlert(i, 'SCLDPTR', grid);
                return;
            }
            if (!rec.get('SCLSYMD')) {
                onCellEditFocusAlert(i, 'SCLSYMD', grid);
                return;
            }
            if (!rec.get('SCLEYMD')) {
                onCellEditFocusAlert(i, 'SCLEYMD', grid);
                return;
            }
        }
        return true;
    },
    //tab3, 외국어 유효성검사
    onValid_grid09: function (tabpanel) {
        var me = this;
        var grid = me.getView().down('#grid_09');
        var store = grid.getStore();

        for (var i = 0; i < store.getCount(); i++) {
            var rec = store.getAt(i);

            if (rec.get('FRLFRL') == '') {
                onCellEditFocusAlert(i, 'FRLFRL', grid);
                return;
            }
            if (rec.get('FRLCOMPR') == '') {
                onCellEditFocusAlert(i, 'FRLCOMPR', grid);
                return;
            }
            if (rec.get('FRLWRITE') == '') {
                onCellEditFocusAlert(i, 'FRLWRITE', grid);
                return;
            }
            if (rec.get('FRLCONVE') == '') {
                onCellEditFocusAlert(i, 'FRLCONVE', grid);
                return;
            }
        }
        return true;
    },

    // tab2, 병역 그리드 유효성 검사
    onValid_grid10: function () {
        var me = this;
        var grid = me.getView().down('#grid_10');
        var store = grid.getStore();

        for (var i = 0; i < store.getCount(); i++) {
            var rec = store.getAt(i);

            if (!rec.get('MTSSERVICE')) {
                onCellEditFocusAlert(i, 'MTSSERVICE', grid);
                return;
            }
        }

        return true;
    },

    // 유효성 검사  자격증
    onValid_grid15: function () {
        var me = this;
        var grid = me.getView().down('#grid_15');
        var store = grid.getStore();

        for (var i = 0; i < store.getCount(); i++) {
            rec = store.getAt(i);

            if (!rec.get('LCSCYMD')) {
                onCellEditFocusAlert(i, 'LCSCYMD', grid);
                return;
            }
            if (!rec.get('LCSLCOD')) {
                onCellEditFocusAlert(i, 'LCSLCOD', grid);
                return;
            }
            if (rec.get('LCSNO').trim() == '') {
                onCellEditFocusAlert(i, 'LCSNO', grid);
                return;
            }
            if (rec.get('LCSORGAN').trim() == '') {
                onCellEditFocusAlert(i, 'LCSORGAN', grid);
                return;
            }
            if (!rec.get('LCSUYMD')) {
                onCellEditFocusAlert(i, 'LCSUYMD', grid);
                return;
            }
        }

        return true;
    },
    // tab4,파견근무
    onValid_grid11: function () {
        var me = this;

        var grid = me.getView().down('#grid_11');
        var store = grid.getStore();

        for (var i = 0; i < store.getCount(); i++) {
            var rec = store.getAt(i);

            if (rec.get('DISPATCH_COUNTRY') == '') {
                onCellEditFocusAlert(i, 'DISPATCH_COUNTRY', grid);
                return;
            }

            if (!rec.get('DISPATCH_DATE')) {
                onCellEditFocusAlert(i, 'DISPATCH_DATE', grid);
                return;
            }
        }
        return true;
    },
    // tab4, 노조가입
    onValid_grid12: function () {
        var me = this;

        var grid = me.getView().down('#grid_12');
        var store = grid.getStore();

        for (var i = 0; i < store.getCount(); i++) {
            var rec = store.getAt(i);

            if (rec.get('UNION_NAME') == '') {
                onCellEditFocusAlert(i, 'UNION_NAME', grid);
                return;
            }

            if (!rec.get('JOIN_DATE')) {
                onCellEditFocusAlert(i, 'JOIN_DATE', grid);
                return;
            }
        }
        return true;
    },
    // tab5, 파일자료
    onValid_grid13: function () {
        var me = this;
        var grid = me.getView().down('#grid_13');
        var store = grid.getStore();

        for (var i = 0; i < store.getCount(); i++) {
            var rec = store.getAt(i);

            if (rec.get('COL_NAME').trim() == '') {
                onCellEditFocusAlert(i, 'JOIN_DATE', grid);
                return;
            }

            if (rec.get('DOCU_CODE') == '') {
                onCellEditFocusAlert(i, 'JOIN_DATE', grid);
                return;
            }
        }
        return true;
    },

    // 저장관련
    onReg: function () {
        var me = this;
        var tabpanel = me.getView().down('#tab_Main'); // tab

        // tab의 수정, 삭제 여부 판단
        if (!me.onModifiedCheckFlag()) {
            return;
        }

        //그리드 유효성 체크!
        if (!me.onCheckTabs()) {
            return;
        }

        me.getView().getEl().mask(replaceLocale('데이터 처리중..'));

        Ext.Ajax.request({
            method: 'POST',
            url: Ext.manifest.api_url + '/com/HR/WHR100/jvWHR104_01_IUD',
            params: {
                TIN103VO: Ext.encode(me.onItemsTIN103()), // TAB2, 경력사항 grid
                TIN106VO: Ext.encode(me.onItemsTIN106()), // tab2, 병역
                TIN127VO: Ext.encode(me.onItemsTIN127()), // tab2, 여권/비자
                TIN119VO: Ext.encode(me.onItemsTIN119()), // tab3, 학력연수
                TIN118VO: Ext.encode(me.onItemsTIN118()), // tab3, 자격증
                TIN112VO: Ext.encode(me.onItemsTIN112()), // tab3, 외국어
                TIN128VO: Ext.encode(me.onItemsTIN128()), // tab4, 파견근무
                TIN129VO: Ext.encode(me.onItemsTIN129()), // tab4, 노조근무
                TIN114DVO: Ext.encode(me.onItemsTIN114D()), // tab4, 노조근무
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
                me.rOrderNo = obj.ORDER_NO;
                showToast(TITLE_INFO, MESSAGE_REG);
                me.onView();
            },
            failure: function () {
                me.getView().getEl().unmask();
            },
        });
    },

    onModifiedCheckFlag: function () {
        var me = this;
        var isThere = true;
        //tab2, 경력사항/병역/여권비자
        if (
            !me.onModifiedCheck('grid_06') && // 경력사항
            !me.onModifiedCheck('grid_10') && // 병역
            !me.onModifiedCheck('grid_07') && // 여권비자
            !me.onModifiedCheck('grid_08') && // 학력,연수
            !me.onModifiedCheck('grid_15') && // 자격증
            !me.onModifiedCheck('grid_09') && // 학력,연수
            !me.onModifiedCheck('grid_11') && //파견근무
            !me.onModifiedCheck('grid_12') && // 노조가입
            !me.onModifiedCheck('grid_13') // 첨부파일
        ) {
            Ext.Msg.alert('알림', '변경된 내역이 없습니다.');
            return;
        }

        return isThere;
    },
    // 그리드 유효성 검사
    onCheckTabs: function () {
        var me = this;
        let isThere = true;

        if (!me.onValid_grid06()) {
            //경력
            return;
        }
        if (!me.onValid_grid10()) {
            //병역
            return;
        }
        if (!me.onValid_grid07()) {
            //여권비자
            return;
        }
        if (!me.onValid_grid08()) {
            //학력연수
            return;
        }
        if (!me.onValid_grid15()) {
            //자격증
            return;
        }
        if (!me.onValid_grid09()) {
            //외국어
            return;
        }
        if (!me.onValid_grid11()) {
            //파견근무
            return;
        }
        if (!me.onValid_grid12()) {
            //노조가입
            return;
        }
        if (!me.onValid_grid13()) {
            //첨부파일
            return;
        }

        return isThere;
    },

    onNew: function () {
        var me = this;

        var tabpanel = me.getView().down('#tab_Main');
        if (tabpanel.getActiveTab().getItemId() == 'tab01') {
            me.rNewFlag = true;

            //			var form = me.getView().down('#form_TBS').getForm();
            //			// 테스트 시작
            //			var fields = form.getFields().items;
            //			Ext.each(fields, function(field) {
            //				field.originalValue = field.beginValue;
            //			});
            //			// 테스트 끝
            //			form.reset();
            me.onFormReset();

            var grid = me.getView().down('#grid_03');
            grid.getSelectionModel().deselectAll();

            // CKEDITOR.instances.editorHR104_01.setData('');
            // CKEDITOR.instances.editorHR104_02.setData('');
        }
    },

    // tab 인사기본/명령정보=> 개인정보 변경요청 (저장)
    onBtn_userInfo: function (btn) {
        var me = this;

        var grid = btn.up('grid');
        var store = grid.getStore();

        // var modifiedRecords = store.getModifiedRecords(); //수정여부 확인
        // var removedRecords = store.getRemovedRecords(); //삭제여부 확인
        // if (modifiedRecords.length == 0 && removedRecords.length == 0) {
        //     Ext.Msg.alert('알림', '변경된 내역이 없습니다.');
        //     return;
        // }

        // for (var i = 0; i < store.getCount(); i++) {
        //     var rec = store.getAt(i);

        //     if (rec.dirty) {
        //         rec.set('REQ_FLAG', '1'); // 변경요청 플래그
        //         rec.set('EMPLOYEE_NO', gUserId);
        //         rec.set('OPMAN_CODE', gUserId);
        //         rec.set('IUD', 'IU');
        //     }
        // }

        // store.sync({
        //     success: function () {
        //         showToast('알림', '저장 하였습니다.');
        //         me.onView();
        //     },
        //     callback: function () {

        //     }
        // });
        ///////////////////////////////////////////////

        var modifiedRecords = store.getModifiedRecords(); //수정여부 확인
        var removedRecords = store.getRemovedRecords(); //삭제여부 확인
        if (modifiedRecords.length == 0 && removedRecords.length == 0) {
            Ext.Msg.alert('알림', '변경된 내역이 없습니다.');
            return;
        }

        me.getView().getEl().mask(replaceLocale('데이터 처리중..'));

        Ext.Ajax.request({
            method: 'POST',
            url: Ext.manifest.api_url + '/com/HR/WHR100/jvWHR104_01_IUD',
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

    // 저장 관련 param
    // tab1, 인사기본/명령정보
    onItemsTIN114: function () {
        var me = this;
        let items = [];
        const store = me.getViewModel().getStore('gridStore_01'); // 인사기본/명령정보

        for (var i = 0; i < store.getCount(); i++) {
            var rec = store.getAt(i);

            if (rec.dirty) {
                rec.set('REQ_FLAG', '1'); // 변경요청 플래그
                rec.set('EMPLOYEE_NO', gUserId);
                rec.set('OPMAN_CODE', gUserId);
                rec.set('IUD', 'IU');

                rec.set('JOIN_DATE2', Ext.util.Format.date(rec.get('JOIN_DATE'), 'Ymd'));
                rec.set('RETIRE_DATE2', Ext.util.Format.date(rec.get('RETIRE_DATE'), 'Ymd'));
                rec.set('BIRTH_DATE2', Ext.util.Format.date(rec.get('BIRTH_DATE'), 'Ymd'));

                items.push(rec.data);
            }
        }

        return items;
    },

    // tab2,경력사항
    onItemsTIN103: function () {
        var me = this;
        let items = [];
        const store = me.getViewModel().getStore('gridStore_06');

        for (var i = 0; i < store.getCount(); i++) {
            var rec = store.getAt(i);

            if (rec.dirty) {
                // TO_DO:CRRSBN nul값오류
                rec.set('IUD', 'IU');
                rec.set('CRRSBN', gUserId);
                rec.set('OPMAN_CODE', 'gUserId');
                rec.set('CRRETYMD2', Ext.util.Format.date(rec.get('CRRETYMD'), 'Ymd'));
                rec.set('ERRRTYMD2', Ext.util.Format.date(rec.get('ERRRTYMD'), 'Ymd'));
                rec.set('RETIRE_DATE2', Ext.util.Format.date(rec.get('RETIRE_DATE'), 'Ymd'));

                items.push(rec.data);
            }
        }
        return items;
    },

    // TAB2, 병역
    onItemsTIN106: function () {
        var me = this;
        let items = [];
        const store = me.getViewModel().getStore('gridStore_10'); // 병역

        for (var i = 0; i < store.getCount(); i++) {
            var rec = store.getAt(i);

            if (rec.dirty) {
                // TO_DO:CRRSBN nul값오류
                rec.set('IUD', 'IU');
                rec.set('OPMAN_CODE', 'gUserId');
                rec.set('MTSSBN', gUserId);
                rec.set('MTSSYMD2', Ext.util.Format.date(rec.get('MTSSYMD'), 'Ymd'));
                rec.set('MTSEYMD2', Ext.util.Format.date(rec.get('MTSEYMD'), 'Ymd'));

                items.push(rec.data);
            }
        }
        return items;
    },

    // TAB2,여권/비자
    onItemsTIN127: function () {
        var me = this;
        let items = [];
        const store = me.getViewModel().getStore('gridStore_07'); // 병역

        for (var i = 0; i < store.getCount(); i++) {
            var rec = store.getAt(i);

            if (rec.dirty) {
                // TO_DO:CRRSBN nul값오류
                rec.set('IUD', 'IU');
                rec.set('OPMAN_CODE', gUserId);
                rec.set('EMPLOYEE_NO', gUserId);
                rec.set('ISSUE_DATE2', Ext.util.Format.date(rec.get('ISSUE_DATE'), 'Ymd'));
                rec.set('EXP_DATE2', Ext.util.Format.date(rec.get('EXP_DATE'), 'Ymd'));

                items.push(rec.data);
            }
        }
        return items;
    },

    // TAB3, 학력-연수
    onItemsTIN119: function () {
        var me = this;
        let items = [];
        const store = me.getViewModel().getStore('gridStore_08');

        for (var i = 0; i < store.getCount(); i++) {
            var rec = store.getAt(i);

            if (rec.dirty) {
                rec.set('IUD', 'IU');
                rec.set('OPMAN_CODE', gUserId);
                rec.set('SCLSBN', gUserId);
                rec.set('SCLSYMD2', Ext.util.Format.date(rec.get('SCLSYMD'), 'Ymd'));
                rec.set('SCLEYMD2', Ext.util.Format.date(rec.get('SCLEYMD'), 'Ymd'));

                items.push(rec.data);
            }
        }
        return items;
    },

    // TAB3, 자격증
    onItemsTIN118: function () {
        var me = this;
        let items = [];
        const store = me.getViewModel().getStore('gridStore_15');

        for (var i = 0; i < store.getCount(); i++) {
            var rec = store.getAt(i);

            if (rec.dirty) {
                rec.set('IUD', 'IU');
                rec.set('OPMAN_CODE', gUserId);
                rec.set('LCSSBN', gUserId);
                rec.set('LCSUYMD2', Ext.util.Format.date(rec.get('LCSUYMD'), 'Ymd'));
                rec.set('LCSCYMD2', Ext.util.Format.date(rec.get('LCSCYMD'), 'Ymd'));

                items.push(rec.data);
            }
        }
        return items;
    },

    // TAB3, 외국어
    onItemsTIN112: function () {
        var me = this;
        let items = [];
        const store = me.getViewModel().getStore('gridStore_09');

        for (var i = 0; i < store.getCount(); i++) {
            var rec = store.getAt(i);

            if (rec.dirty) {
                rec.set('IUD', 'IU');
                rec.set('OPMAN_CODE', gUserId);
                rec.set('FRLSBN', gUserId);

                items.push(rec.data);
            }
        }
        return items;
    },

    // TAB4, 파견근무
    onItemsTIN128: function () {
        var me = this;
        let items = [];
        const store = me.getViewModel().getStore('gridStore_11');

        for (var i = 0; i < store.getCount(); i++) {
            var rec = store.getAt(i);

            if (rec.dirty) {
                rec.set('IUD', 'IU');
                rec.set('OPMAN_CODE', gUserId);
                rec.set('EMPLOYEE_NO', gUserId);
                rec.set('DISPATCH_DATE2', Ext.util.Format.date(rec.get('DISPATCH_DATE'), 'Ymd'));
                rec.set('RETURN_DATE2', Ext.util.Format.date(rec.get('RETURN_DATE'), 'Ymd'));

                items.push(rec.data);
            }
        }
        return items;
    },

    // TAB4, 노조가입
    onItemsTIN129: function () {
        var me = this;
        let items = [];
        const store = me.getViewModel().getStore('gridStore_12');

        for (var i = 0; i < store.getCount(); i++) {
            var rec = store.getAt(i);

            if (rec.dirty) {
                rec.set('IUD', 'IU');
                rec.set('OPMAN_CODE', gUserId);
                rec.set('EMPLOYEE_NO', gUserId);
                rec.set('JOIN_DATE2', Ext.util.Format.date(rec.get('JOIN_DATE'), 'Ymd'));
                rec.set('QUIT_DATE2', Ext.util.Format.date(rec.get('QUIT_DATE'), 'Ymd'));

                items.push(rec.data);
            }
        }
        return items;
    },

    // TAB5, 파일첨부
    onItemsTIN114D: function () {
        var me = this;
        let items = [];
        const store = me.getViewModel().getStore('gridStore_13');

        for (var i = 0; i < store.getCount(); i++) {
            var rec = store.getAt(i);

            if (rec.dirty) {
                rec.set('IUD', 'IU');
                rec.set('OPMAN_CODE', gUserId);
                rec.set('EMPLOYEE_NO', gUserId);

                items.push(rec.data);
            }
        }
        return items;
    },

    onBtn_userInfoConfirm: function (btn) {
        var me = this;

        var grid = btn.up('grid');
        var store = grid.getStore();

        for (var i = 0; i < store.getCount(); i++) {
            var rec = store.getAt(i);

            rec.set('REQ_FLAG', '2'); // 변경요청확정 플래그
            rec.set('IUD', 'IU');
        }

        store.sync({
            success: function () {
                showToast('알림', '저장 하였습니다.');
            },
            callback: function () {},
        });
    },

    onBtnClick: function (btn) {
        var me = this;

        if (btn.itemId == 'btn_UserInfo') {
            //tab 인사기본/명령정보 > 개인정보 변경요청 btn
            me.onBtn_userInfo(btn);
        } else if (btn.itemId == 'btn_UserInfoConfirm') {
            me.onBtn_userInfoConfirm(btn);
        } else if (btn.itemId == 'btn_ConfigReg') {
            me.onReg_LoginInfo(btn);
        } else if (btn.itemId == 'btn_Left_Year1') {
            me.onSet_WorkDT_DATE(btn, 'l');
        } else if (btn.itemId == 'btn_Right_Year1') {
            me.onSet_WorkDT_DATE(btn, 'r');
        } else if (btn.itemId == 'btn_Left_Year2') {
            me.onSet_WorkDT_DATE2(btn, 'l');
        } else if (btn.itemId == 'btn_Right_Year2') {
            me.onSet_WorkDT_DATE2(btn, 'r');
        } else if (btn.itemId == 'btn_Left_Year3') {
            me.onSet_WorkDT_DATE3(btn, 'l');
        } else if (btn.itemId == 'btn_Right_Year3') {
            me.onSet_WorkDT_DATE3(btn, 'r');
        } else if (btn.itemId == 'btn_Left_Year4') {
            me.onSet_WorkDT_DATE4(btn, 'l');
        } else if (btn.itemId == 'btn_Right_Year4') {
            me.onSet_WorkDT_DATE4(btn, 'r');
        }
        switch (btn.itemId) {
            case 'btn_Left_Year_EDU': {
                me.onSet_WorkDT_DATE_EDU(btn, 'l');
                break;
            }
            case 'btn_Right_Year_EDU': {
                me.onSet_WorkDT_DATE_EDU(btn, 'r');
                break;
            }
            case 'btnAdd_grid05': {
                // 교육 실적추가
                me.onOpenWindow_popup(btn);
                break;
            }
            case 'btnAdd_grid06': // 경력사항 행추가
            case 'btnAdd_grid07': // 여권/비자 행추가
            case 'btnAdd_grid08': // 학력사항 행추가
            case 'btnAdd_grid09': // 외국어 행추가
            case 'btnAdd_grid10': // 병역 행추가
            case 'btnAdd_grid11': // 파견근무 행추가
            case 'btnAdd_grid12': // 노조가입 행추가
            case 'btnAdd_grid13': // 파일자료 행추가
            case 'btnAdd_grid15': {
                // 자격증 행추가
                me.onNew_gridRow(btn);
                break;
            }
            case 'btnDelete_grid05': // 교육이수실적 행삭제
            case 'btnDelete_grid06': // 경력사항 행삭제
            case 'btnDelete_grid07': // 여권/비자 행삭제
            case 'btnDelete_grid08': // 학력사항 행삭제
            case 'btnDelete_grid09': // 외국어 행삭제
            case 'btnDelete_grid10': // 병역 행삭제
            case 'btnDelete_grid11': // 파견근무 행삭제
            case 'btnDelete_grid12': // 노조가입 행삭제
            case 'btnDelete_grid13': // 파일자료 행삭제
            case 'btnDelete_grid15': {
                // 자격증 행삭제
                me.onDelete_gridRow(btn);
                break;
            }
            case 'btn_ModeChange01': {
                me.onChangeMode(btn, '01');
                break;
            }
            case 'btn_ModeChange02': {
                me.onChangeMode(btn, '02');
                break;
            }
            case 'btn_ContentReg': {
                me.onReg_Content();
                break;
            }
            case 'btn_FeedbackReg': {
                me.onReg_Feedback();
                break;
            }
        }
    },

    onChangeMode: function (btn, gbn) {
        var me = this;

        me.rViewMode = btn.pressed;

        if (!me.rViewMode) {
            btn.setText('에디터모드전환');
            me.getView()
                .down('#viewMode_' + gbn)
                .setHidden(false);
            me.getView()
                .down('#editMode_' + gbn)
                .setHidden(true);
            if (gbn == '01') {
                me.getView().down('#btn_ContentReg').setDisabled(true);
            } else if (gbn == '02') {
                me.getView().down('#btn_FeedbackReg').setDisabled(true);
            }
        } else {
            btn.setText('뷰모드전환');
            me.getView()
                .down('#viewMode_' + gbn)
                .setHidden(true);
            me.getView()
                .down('#editMode_' + gbn)
                .setHidden(false);
            if (gbn == '01') {
                me.getView().down('#btn_ContentReg').setDisabled(false);
            } else if (gbn == '02') {
                me.getView().down('#btn_FeedbackReg').setDisabled(false);
            }
        }
    },

    onReg_Content: function () {
        var me = this,
            myObj = {
                IYEAR: Ext.util.Format.date(me.getView().down('#IYEAR4').getValue(), 'Y'),
                EMPLOYEE_NO: me.rSelectRecord.get('EMPLOYEE_NO'),
                CONTENT: '', //CKEDITOR.instances.editorHR104_03.getData(),
                GBN: '01',
                OPMAN_CODE: gUserId,
                IUD: 'IU',
            };

        Ext.Ajax.request({
            url: Ext.manifest.api_url + '/com/HR/WHR100/jvWHR104_14_IUD',
            method: 'POST',
            async: false,
            params: {
                data: Ext.util.JSON.encode(myObj),
            },
            success: function (response) {
                showToast('알림', '저장 되었습니다.');
                me.onList_TBS513();
            },
            failure: function (response) {
                Ext.Msg.alert('알림', '잠시 네트워크에 장애가 발생하고 있습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.');
            },
        });
    },

    onReg_Feedback: function () {
        var me = this,
            myObj = {
                IYEAR: Ext.util.Format.date(me.getView().down('#IYEAR4').getValue(), 'Y'),
                EMPLOYEE_NO: me.rSelectRecord.get('EMPLOYEE_NO'),
                FEEDBACK: '', //CKEDITOR.instances.editorHR104_04.getData(),
                FEEDBACK_FLAG: me.getView().down('#chk_AlarmFlag').getValue(),
                GBN: '02',
                OPMAN_CODE: gUserId,
                IUD: 'IU',
            };

        Ext.Ajax.request({
            url: Ext.manifest.api_url + '/com/HR/WHR100/jvWHR104_14_IUD',
            method: 'POST',
            async: false,
            params: {
                data: Ext.util.JSON.encode(myObj),
            },
            success: function (response) {
                showToast('알림', '저장 되었습니다.');
                me.onList_TBS513();
            },
            failure: function (response) {
                Ext.Msg.alert('알림', '잠시 네트워크에 장애가 발생하고 있습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.');
            },
        });
    },

    onOpen_FrmST107_WIN01: function (field) {
        var me = this;

        var win;
        if (!win) {
            win = Ext.create('iPlusERP.view.common.window.FrmSY113_Window');
            win.getController().pCtrl = me;
            win.getController().pLocation = field;
            win.getController().pSingleFlag = '1';
            win.getController().pParam1 = field.fieldGubun;
            win.getController().pParam2 = '';
            win.down('grid').setTitle(
                field.fieldLabel.replace('<span style="color:red;font-weight:bold" data-qtip="Required">*</span>', '') +
                    ' 선택 <span style="font-size:12px;">(공통코드:' +
                    field.fieldGubun +
                    ')'
            );
        }
        win.show();
        win.getController().onView();
    },

    onSet_GubunText: function (field, pRecord) {
        var me = this;

        var form = field.up('form').getForm();

        var orgValue = form.findField(field.fieldTag).getValue();

        if (orgValue == '') {
            form.findField(field.fieldTag).setValue(pRecord.get('CODE_ID2'));
            form.findField(field.name).setValue(pRecord.get('CODE_NAME'));
        } else if (orgValue != pRecord.get('CODE_ID2')) {
            Ext.MessageBox.show({
                title: '알림',
                msg: '직무기술을 새로 작성하시겠습니까?',
                buttons: Ext.Msg.YESNO,
                icon: Ext.MessageBox.INFO,
                buttonText: {
                    yes: '예(Y)',
                    no: '아니요(N)',
                },
                fn: function (btn) {
                    if (btn == 'yes') {
                        me.onNew();

                        form.findField(field.fieldTag).setValue(pRecord.get('CODE_ID2'));
                        form.findField(field.name).setValue(pRecord.get('CODE_NAME'));
                    }
                },
            });
            return false;
        }

        form.findField(field.fieldTag).setValue(pRecord.get('CODE_ID2'));
        form.findField(field.name).setValue(pRecord.get('CODE_NAME'));
    },

    // 부서 win 관련
    onSetSingleDept: function (pGrid, pRecord) {
        var me = this;

        me.getView()
            .down('#tf_Dept')
            .setValue(pRecord.get('DEPT_NM') ? pRecord.get('DEPT_NM') : pRecord.get('text'));
        me.getView()
            .down('#tf_DeptCode')
            .setValue(pRecord.get('DEPT_CD') ? pRecord.get('DEPT_CD') : pRecord.get('id'));
    },
    onBeforeCheckChange: function (column, rowIndex, checked, record, e, eOpts) {
        var me = this;

        var grid = column.up('grid');

        if (grid.getItemId() == 'grid_03') {
            return false;
        }
    },

    onKeyPress: function (field, event, eOpts) {
        var me = this;

        switch (field.itemId) {
            case 'tf_Dept': //부서
            case 'cbo_Level': //직위
            case 'tf_EmployeeName': {
                //임직원명
                if (event.getKey() == event.ENTER) {
                    me.onView();
                }
                break;
            }
        }
    },

    onChange: function (field, value) {
        var me = this;

        switch (field.itemId) {
            case 'tf_Dept': {
                if (value.length > 0) {
                    field.getTrigger('clear').show();
                    me.onView();
                } else {
                    field.getTrigger('clear').hide();
                    me.onClearTrigger(field);
                }
                break;
            }
            case 'cbo_Level': {
                me.onView();
                break;
            }
        }
    },

    onClearTrigger: function (field) {
        var me = this;

        switch (field.name) {
            case 'tf_Dept': {
                field.setValue('');
                me.getView().down('#tf_DeptCode').setValue('');
                break;
            }
        }
    },

    // 여권/비자 구분 도움화면
    onOpenWindow: function (field) {
        var me = this;

        var win;
        switch (field.name) {
            case 'tf_Dept': {
                //부서
                const win = Ext.create('iPlusERP.view.common.window.AddDept');
                win.getController().pCtrl = me;
                win.getController().pLocation = field.up('grid');
                win.getController().pSingleFlag = true; // 단일여부
                win.getController().pOverapFlag = false; // 중복여부

                win.show();
                break;
            }
            case 'SECTOR_NAME':
            case 'KPI_NAME': {
                me.onOpen_FrmST107_WIN01(field);
                break;
            }
            case 'PASSGBN_NAME': {
                if (!win) {
                    win = Ext.create({ xtype: 'F_IN_101_16_Window' });

                    if (win) {
                        win.lookup('tf_01').setValue('gridWHR104_VW_grid07');
                        win.lookup('tf_02').setValue('290');
                        win.lookup('tf_03').setValue('여권/비자');
                    }
                }
                win.show();
                break;
            }
            case 'SCLGBNNM': {
                // 학력연수
                win = Ext.create({ xtype: 'F_IN_101_16_Window' });

                if (win) {
                    win.lookup('tf_01').setValue('gridWHR104_VW_grid08');
                    win.lookup('tf_02').setValue('202');
                    win.lookup('tf_03').setValue('학교구분');
                }
                win.show();
                break;
            }
            case 'LCSLCODNM': {
                // 자격증 - 자격/면허
                win = Ext.create({ xtype: 'F_IN_101_16_Window' });

                if (win) {
                    win.lookup('tf_01').setValue('gridWHR104_VW_grid15');
                    win.lookup('tf_02').setValue('230');
                    win.lookup('tf_03').setValue('자격/면허');
                }
                win.show();
                break;
            }
            case 'LCSORGANNM': {
                // 자격증 - 발행기관
                win = Ext.create({ xtype: 'F_IN_101_16_Window' });

                if (win) {
                    win.lookup('tf_01').setValue('gridWHR104_VW_grid15');
                    win.lookup('tf_02').setValue('233');
                    win.lookup('tf_03').setValue('발행기관');
                }
                win.show();
                break;
            }
            case 'FRLFRLNM': {
                // 외국어
                win = Ext.create({ xtype: 'F_IN_101_16_Window' });

                if (win) {
                    win.lookup('tf_01').setValue('gridWHR104_VW_grid09');
                    win.lookup('tf_02').setValue('231');
                    win.lookup('tf_03').setValue('외국어');
                }
                win.show();
                break;
            }
            // case 'MTSARMYNM': { // 군별
            //     win = Ext.create({ xtype: 'F_IN_101_16_Window' });

            //     if (win) {
            //         win.lookup('tf_01').setValue('gridWHR104_VW_grid10');
            //         win.lookup('tf_02').setValue('210');
            //         win.lookup('tf_03').setValue('군별');
            //     }
            //     win.show();
            //     break;
            // }
            case 'MTSARMNM': {
                win = Ext.create({ xtype: 'F_IN_101_16_Window' });

                if (win) {
                    win.lookup('tf_01').setValue('gridWHR104_VW_grid10');
                    win.lookup('tf_02').setValue('211');
                    win.lookup('tf_03').setValue('병과');
                }
                win.show();
                break;
            }
            case 'MTSRANKNM': {
                win = Ext.create({ xtype: 'F_IN_101_16_Window' });

                if (win) {
                    win.lookup('tf_01').setValue('gridWHR104_VW_grid10');
                    win.lookup('tf_02').setValue('212');
                    win.lookup('tf_03').setValue('계급');
                }
                win.show();
                break;
            }
            case 'MTSGBNNM': {
                win = Ext.create({ xtype: 'F_IN_101_16_Window' });

                if (win) {
                    win.lookup('tf_01').setValue('gridWHR104_VW_grid10');
                    win.lookup('tf_02').setValue('217');
                    win.lookup('tf_03').setValue('제대구분');
                }
                win.show();
                break;
            }
            case 'tf_ZipCode': {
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

                        var sm = me.getView().down('#grid_01').getSelectionModel().getSelection()[0];
                        sm.set('ZIP_CODE', data.zonecode);
                        sm.set('ADDRESS', fullRoadAddr);
                    },
                }).open();
                break;
            }
        }
    },

    onOpenWindow_popup: function (btn) {
        var me = this;

        var win;
        switch (btn.itemId) {
            case 'btnAdd_grid05': {
                // 교육 실적추가
                if (!win) {
                    var sm = me.getView().down('#grid_INSA').getSelectionModel().getSelection()[0];
                    var iYear = me.getView().down('#grid05_df_IYEAR').getValue().getFullYear();

                    win = Ext.create('iPlusERP_GW.view.HR.E0001.F_IN_101_09_Window');
                    win.getController().pCtrl = me;
                    win.getController().pParam1 = sm.data['EMPLOYEE_NO'];
                    win.getController().pParam2 = iYear;
                }
                win.show();
                break;
            }
        }
    },

    // 여권/비자 파일 업로드 관련  최신
    onUpload_File: function (field, rowIndex) {
        var me = this;

        const filefield = me.getView().down('filefield');
        filefield.el.query('input[type=file]')[0].click();
    },
    // 여권/비자 첨부파일 업로드, 다운로드, 삭제 종료 (기존)
    onFileUpload: function (field) {
        var me = this;
        var grid = field.up('grid');
        var rowIndex = grid.getStore().indexOf(grid.getSelectionModel().getSelection()[0]); // 첨부파일 올릴 레코드의 index
        var rec = grid.getStore().getAt(rowIndex);

        if (grid.itemId == 'grid_07') {
            //여권/비자 grid
            if (rec.get('CHECK_UPLOAD') == '0') {
                Ext.Msg.alert('알림', '여권/비자를 저장한 후 파일을 첨부할 수 있습니다.');
                return;
            }
        } else if (grid.itemId == 'grid_13') {
            // 파일자료 gird
            if (rec.get('COL_NAME').trim() == '') {
                // 항목인 빈 경우
                Ext.Msg.alert('알림', '항목을 입력하세요.');
                return;
            }
            if (rec.get('DOCU_CODE') != '') {
                return;
            }
        }

        grid.getSelectionModel().select(rowIndex);
        const filefield = me.getView().down('filefield');
        filefield.el.query('input[type=file]')[0].click();
    },

    onDownLoad_FILE: function (grid, rowIndex, colIndex) {
        var me = this;
        var rec = grid.getStore().getAt(rowIndex);

        if (rec.get('DOCU_CODE') == '') {
            Ext.Msg.alert('알림', '등록된 파일이 없습니다.');
            return;
        }

        var docuCode = rec.get('DOCU_CODE').trim();
        var docuName = rec.get('DOCU_NAME');

        if (!docuCode) {
            Ext.Msg.alert(replaceLocale('알림'), replaceLocale('파일이 없습니다.'));
            return;
        }

        var url = Ext.manifest.api_url + '/com/etc/jvFileDownload2?FileCode=' + docuCode + '&FileName=' + encodeURIComponent(docuName) + '&GubunCode=01';

        window.open(url, '_self');
    },

    // 파일다운로드
    onFileDownload: function (grid, rowIndex, colIndex) {
        var me = this;

        var rec = grid.getStore().getAt(rowIndex);
        if (rec.get('DOCU_CODE') == '') {
            Ext.Msg.alert('알림', '등록된 파일이 없습니다.');
            return;
        }

        var DOCU_CODE = rec.get('DOCU_CODE').trim();
        var DOCU_NAME = rec.get('DOCU_NAME');
        var url = '';

        if (griditemId == 'grid_07') {
            var SECURITY_NO = rec.get('SECURITY_NO').trim();

            url = Ext.manifest.api_url + '/com/etc/jvFileDownload?FileCode=' + DOCU_CODE + '&SecurityNo=' + SECURITY_NO;

            window.open(url, '_self');
            Ext.defer(function () {
                me.onSetSecurityNo(DOCU_CODE);
            }, 500);
        } else if (grid.itemId == 'grid_13') {
            url = Ext.manifest.api_url + '/com/etc/jvFileDownload2?FileCode=' + DOCU_CODE + '&FileName=' + encodeURIComponent(DOCU_NAME) + '&GubunCode=01';

            window.open(url, '_self');
        }
    },

    onSetSecurityNo: function (DOCU_CODE) {
        var me = this;

        var myObj = {
            DOCU_CODE: DOCU_CODE,
            DOCU_NAME: '',
            FILE_SIZE: 0,
            FILE_EXT: '',
            REG_CODE: '',
            REG_DATE: '',
            EMPLOYEE_NO: '',
            PASSGBN: '',
            ISSUE_NO: '',
            SECURITY_NO: rand(),
            OWNER_DATE: '',
            OPMAN_CODE: gUserId,
            OPTIME: '',
            IUD: 'U',
        };

        Ext.Ajax.request({
            url: Ext.manifest.api_url + '/com/HR/E0001/jvF_IN_101_08_Window_IUD2',
            method: 'POST',
            async: false,
            params: {
                data: Ext.util.JSON.encode(myObj),
            },
            success: function (response) {
                me.getView().down('#grid_07').getStore().reload();
            },
            failure: function () {
                Ext.Msg.alert('알림', '잠시 네트워크에 장애가 발생하고 있습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.');
            },
        });
    },

    onFileDelete: function (grid, rowIndex, colIndex) {
        var me = this;

        var rec = grid.getStore().getAt(rowIndex);
        if (rec.get('DOCU_CODE') == '') {
            Ext.Msg.alert('알림', '등록된 파일이 없습니다.');
            return;
        }

        var msg =
            '이 파일을 삭제하시겠습니까? <br><i class="fa fa-file-o" aria-hidden="true" style="padding:10px 0 0 0;font-size:25px;"></i>&nbsp;&nbsp;' +
            rec.get('DOCU_NAME').trim();

        Ext.MessageBox.show({
            title: '알림',
            msg: msg,
            buttons: Ext.Msg.YESNO,
            icon: Ext.MessageBox.WARNING,
            buttonText: {
                yes: '예(Y)',
                no: '아니요(N)',
            },
            fn: function (btn) {
                if (btn == 'yes') {
                    var myObj = {
                        DOCU_CODE: rec.get('DOCU_CODE'),
                        DOCU_NAME: '',
                        FILE_SIZE: 0,
                        FILE_EXT: '',
                        REG_CODE: '',
                        REG_DATE: '',
                        EMPLOYEE_NO: '',
                        PASSGBN: '',
                        ISSUE_NO: '',
                        SECURITY_NO: '',
                        OWNER_DATE: '',
                        OPMAN_CODE: gUserId,
                        OPTIME: '',
                        IUD: 'D',
                    };

                    Ext.Ajax.request({
                        url: Ext.manifest.api_url + '/com/HR/E0001/jvF_IN_101_08_Window_IUD2',
                        method: 'POST',
                        async: false,
                        params: {
                            data: Ext.util.JSON.encode(myObj),
                        },
                        success: function (response) {
                            Ext.Msg.alert('알림', '파일을 삭제하였습니다.');
                            grid.getStore().reload();
                        },
                        failure: function () {
                            Ext.Msg.alert('알림', '잠시 네트워크에 장애가 발생하고 있습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.');
                        },
                    });
                }
            },
        });
    },

    /*
     * 2019.07.29 dyson
     * 탭 별 기능 추가
     * 종료
     */

    //tab2, 여권/비자 > 구분 renderer
    onrenderer_PassPort: function (value, meta, rec) {
        var me = this;

        var store = me.getViewModel().getStore('storePASSPORT');

        if (value) {
            var record = store.findRecord('CODE_ID', value.trim());
            if (record) {
                return record.get('CODE_NAME');
            }
        }
    },

    //tab2, 병역 > 계급 renderer
    onrenderer_Rank: function (value, meta, rec) {
        var me = this;

        var store = me.getViewModel().getStore('storeRank');
        if (value) {
            var record = store.findRecord('CODE_ID', value);
            if (record) {
                return record.get('CODE_NAME');
            }
        }
    },

    //tab2, 병역 > 군별 renderer
    onrenderer_Army: function (value, meta, rec) {
        var me = this;

        var store = me.getViewModel().getStore('storeArmy');
        if (value) {
            var record = store.findRecord('CODE_ID', value);
            if (record) {
                return record.get('CODE_NAME');
            }
        }
    },

    //tab2, 병역 > 병과 renderer
    onrenderer_Army2: function (value, meta, rec) {
        var me = this;

        var store = me.getViewModel().getStore('storeArmy2');
        if (value) {
            var record = store.findRecord('CODE_ID', value);
            if (record) {
                return record.get('CODE_NAME');
            }
        }
    },

    //tab2, 병역 > 제대구분 renderer
    onrenderer_UMB_CRD_TYP: function (value, meta, rec) {
        var me = this;

        var store = me.getViewModel().getStore('storeUMB_CRD_TYP');
        if (value) {
            var record = store.findRecord('CODE_ID', value);
            if (record) {
                return record.get('CODE_NAME');
            }
        }
    },

    // TO_DO:  여권/비자 첨부파일 업로드 추가할 예정
    uploadChange: function (field, value, eOpts) {
        var me = this;
        const formFile = me.getView().down('#formFile');
        var items = [];

        let params = '?SYS_ID=' + gSysId + '&OPMAN_CODE=' + gUserId + '&IUD=IU';
        formFile.submit({
            url: Ext.manifest.api_url + '/com/etc/jvFileUpload3' + params,
            waitMsg: '파일 업로드중..',
            success: function (fp, response) {
                var obj = response.response.responseText ? Ext.JSON.decode(response.response.responseText) : response.result;
                if (!obj.success || obj.success == 'false') {
                    Ext.MessageBox.show({
                        title: replaceLocale('에러'),
                        msg: obj.message,
                        icon: Ext.MessageBox.ERROR,
                        buttons: Ext.Msg.OK,
                    });
                    return;
                }
                me.rRecordFile07.set('DOCU_CODE', obj.data[0].DOCU_CODE);
                me.rRecordFile07.set('DOCU_NAME', obj.data[0].DOCU_NAME);
                me.rRecordFile07.set('FILE_EXT', obj.data[0].FILE_EXT);
                me.rRecordFile07.set('FILE_SIZE', obj.data[0].FILE_SIZE);
                items.push(me.rRecordFile07.data);
                // me.onRegFile(items);
            },
            failure: function (fp, response) {
                Ext.Msg.alert('알림', '잠시 네트워크에 장애가 발생하고 있습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.');
            },
        });
    },

    // tab5, 파일자료
    uploadChangeFile: function (field, value, eOpts) {
        var me = this;
        const formFile = me.getView().down('#formFile2');

        let params = '?SYS_ID=' + gSysId + '&OPMAN_CODE=' + gUserId + '&IUD=IU';
        formFile.submit({
            url: Ext.manifest.api_url + '/com/etc/jvFileUpload3' + params,
            waitMsg: '파일 업로드중..',
            success: function (fp, response) {
                var obj = response.response.responseText ? Ext.JSON.decode(response.response.responseText) : response.result;
                if (!obj.success || obj.success == 'false') {
                    Ext.MessageBox.show({
                        title: replaceLocale('에러'),
                        msg: obj.message,
                        icon: Ext.MessageBox.ERROR,
                        buttons: Ext.Msg.OK,
                    });
                    return;
                }
                me.rRecordFile13.set('DOCU_CODE', obj.data[0].DOCU_CODE);
                me.rRecordFile13.set('DOCU_NAME', obj.data[0].DOCU_NAME);
                me.rRecordFile13.set('FILE_EXT', obj.data[0].FILE_EXT);
                me.rRecordFile13.set('FILE_SIZE', obj.data[0].FILE_SIZE);
            },
            failure: function (fp, response) {
                Ext.Msg.alert('알림', '잠시 네트워크에 장애가 발생하고 있습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.');
            },
        });
    },

    // 임직원등록에서 넘어올 경우 조회
    onView2: function (employeeCode) {
        var me = this;

        var grid = me.getView().down('#grid_INSA');
        var store = me.getViewModel().getStore('gridStore_INSA');

        store.load({
            params: {
                BASE_NAME: '',
                DEPARTMENT_CODE: '', // 부서
                DEPARTMENT_NAME: '',
                LEVEL_CODE: '', //직위
                EMPLOYEE_NAME: '', //임직원명
                CHECK_01: 1,
                CHECK_02: 0,
                EMPLOYEE_NO: employeeCode,
            },
            callback: function (records, op, success) {
                if (success) {
                    if (records.length == 0) {
                        return;
                    }

                    grid.getView().refresh();

                    const findRecord = store.findRecord('EMPLOYEE_NO', employeeCode ? employeeCode : '', 0, false, false, true);
                    me.rSelectRecord = findRecord ? findRecord : store.getAt(0);

                    grid.setSelection(me.rSelectRecord);
                    grid.getView().focusRow(me.rSelectRecord, true);

                    //tab1
                    me.onList_Grid01(); //인사기본/명령정보조회
                    me.onList_Grid02(); //인사기본/명령정보조회 > 하단 grid 인사명령

                    //tab2
                    me.onList_Grid_Other('06'); //경력
                    me.onList_Grid_Other('07'); //여권/비자
                    me.onList_Grid_Other('10'); //병역

                    //tab3
                    me.onList_Grid_Other('08'); // 학력
                    me.onList_Grid_Other('15'); // 자격증
                    me.onList_Grid_Other('09'); // 외국어

                    //tab4
                    me.onList_Grid_Other('11'); // 파견
                    me.onList_Grid_Other('12'); // 노조

                    // tab5
                    me.onList_Grid_Other('13'); // 파일자료
                }
            },
        });
    },

    // 사용하지 않는 함수 정리 start //
    onSet_BeginValue: function () {
        var me = this;

        var form = me.getView().down('#form_TBS');
        var fields = form.getForm().getFields().items;

        Ext.each(fields, function (field) {
            field.beginValue = field.originalValue;
            field.dirtyCls = 'fieldDirtyCls01';
        });
    },

    onList_TBS513: function () {
        var me = this,
            iYear = Ext.util.Format.date(me.getView().down('#IYEAR4').getValue(), 'Y'),
            store = this.getViewModel().getStore('storeTBS513');

        store.load({
            params: {
                IYEAR: iYear,
                EMPLOYEE_NO: me.rSelectRecord.get('EMPLOYEE_NO'),
            },
            callback: function (records, op, success) {
                if (success) {
                    if (records.length == 0) {
                        me.getView().down('#viewMode_01').setHtml('');
                        me.getView().down('#viewMode_02').setHtml('');

                        Ext.defer(function () {
                            // CKEDITOR.instances.editorHR104_03.setData('');
                            // CKEDITOR.instances.editorHR104_04.setData('');
                        }, 5000);

                        return;
                    }

                    var record = records[0];

                    me.getView().down('#viewMode_01').setHtml(record.get('CONTENT'));
                    me.getView().down('#viewMode_02').setHtml(record.get('FEEDBACK'));

                    Ext.defer(function () {
                        // CKEDITOR.instances.editorHR104_03.setData(record.get('CONTENT'));
                        // CKEDITOR.instances.editorHR104_04.setData(record.get('FEEDBACK'));
                    }, 5000);

                    me.getView().down('#chk_AlarmFlag').setValue(record.get('FEEDBACK_FLAG'));
                }
            },
        });
    },

    onGet_HeadDept: function () {
        var me = this;

        var store = this.getViewModel().getStore('storeFunction_HeadDept');
        store.load({
            params: {
                DEPARTMENT_CODE: me.pParam2,
                EMPLOYEE_NO: me.pParam1,
            },
            callback: function (records, op, success) {
                if (success) {
                    if (records.length == 0) {
                        return;
                    }

                    if (records[0].get('HEAD_EMPLPYEE_NO') == '') {
                        return;
                    }

                    var panel = me.getView().down('#panel_HeadDept');
                    panel.removeAll();
                    panel.add(
                        {
                            xtype: 'image',
                            style: 'border-radius:50%; border:5px solid #fff; box-shadow:0px 2px 2px rgba(0, 0, 0, 0.2);',
                            width: 80,
                            height: 80,
                            src: ftpUrl + records[0].get('HEAD_EMPLOYEE_NO'),
                        },
                        {
                            xtype: 'panel',
                            height: '100%',
                            bodyPadding: '10 0 0 10',
                            bodyStyle: 'background:rgba(0,0,0,0);',
                            layout: {
                                type: 'vbox',
                                align: 'stretch',
                            },
                            items: [
                                {
                                    xtype: 'label',
                                    text: '부서장',
                                },
                                {
                                    xtype: 'label',
                                    padding: '0 0 5 0',
                                    text: records[0].get('HEAD_LEVEL_NAME') + ' ' + records[0].get('HEAD_BASE_NAME'),
                                },
                                {
                                    xtype: 'label',
                                    text: records[0].get('HEAD_DEPARTMENT_NAME') + ' / ' + records[0].get('HEAD_PLANT_NAME'),
                                },
                            ],
                        }
                    );
                }
            },
        });
    },

    onList_Grid03: function () {
        var me = this;
        var grid = me.getView().down('#grid_03');
        var store = this.getViewModel().getStore('gridStore_03');

        store.removeAll();
        store.load({
            params: {
                FACTORY_CODE: gFactoryCode,
                IYEAR: Ext.util.Format.date(me.getView().down('#df_IYEAR2').getValue(), 'Y'),
                EMPLOYEE_NO: me.rSelectRecord.get('EMPLOYEE_NO'),
                OPMAN_CODE: gUserId,
            },
            callback: function (records, op, success) {
                if (success) {
                    if (records.length == 0) {
                        me.onFormReset();
                        return;
                    }

                    grid.getView().refresh();

                    if (!me.rNewFlag) {
                        grid.getView().focusRow(0);
                        grid.getSelectionModel().select(0);
                        return;
                    }

                    grid.getView().focusRow(store.getCount() - 1);
                    grid.getSelectionModel().select(store.getCount() - 1);
                }
            },
        });
    },

    onList_Grid07_Set: function () {
        var me = this;

        var treepanel = me.getView().down('#grid_Matrix');

        var store = Ext.getStore('common.store_Function');
        store.load({
            url: Ext.manifest.api_url + '/com/GroupWare/W0115/jvFrmST107_02_HEAD',
            callback: function (records, op, success) {
                if (success) {
                    var column = [];

                    column.push({
                        xtype: 'treecolumn',
                        text: '교육Matrix',
                        flex: 1,
                        style: 'text-align:center;',
                        align: 'left',
                        menuDisabled: true,
                        sortable: false,
                        dataIndex: 'text',
                    });

                    for (var i = 0; i < records.length; i++) {
                        column.push({
                            text: records[i].get('EDU_GRADE_NAME'),
                            flex: 1,
                            style: 'text-align:center;',
                            align: 'left',
                            menuDisabled: true,
                            sortable: false,
                            dataIndex: 'EDU_NAME_' + records[i].get('EDU_GRADE_CODE'),
                            //	    					renderer: me.onRenderer_EDU
                        });
                    }

                    treepanel.setColumns(column);

                    me.onList_Grid07(treepanel);
                }
            },
        });
    },

    onList_Grid07: function (treepanel) {
        var me = this;

        var store = Ext.create('Ext.data.TreeStore', {
            root: {
                expanded: true,
            },
            proxy: {
                type: 'ajax',
                url:
                    Ext.manifest.api_url +
                    '/com/GroupWare/W0115/jvFrmST107_02_LIST?IYEAR=' +
                    Ext.util.Format.date(me.getView().down('#df_IYEAR').getValue(), 'Y') +
                    '&EMPLOYEE_NO=' +
                    me.rSelectRecord.get('EMPLOYEE_NO').trim(),
                reader: {
                    type: 'json',
                    rootProperty: 'data',
                },
                writer: {
                    type: 'json',
                    writeAllFields: true,
                    encode: true,
                    rootProperty: 'data',
                },
            },
        });

        treepanel.setStore(store);
        treepanel.getRootNode().expand(true);
    },

    onReg_TBS: function () {
        var me = this;

        var sm = me.getView().down('#grid_INSA').getSelectionModel().getSelection()[0];

        var form = me.getView().down('#form_TBS').getForm();
        form.submit({
            url: Ext.manifest.api_url + '/com/GroupWare/W0115/jvFrmST107_01_IUD',
            params: {
                EMPLOYEE_NO: sm.data['EMPLOYEE_NO'],
                DEPARTMENT_CODE: sm.data['DEPARTMENT_CODE'],
                AS_IS: '', //CKEDITOR.instances.editorHR104_01.getData(),
                TO_BE: '', //CKEDITOR.instances.editorHR104_02.getData(),
                FACTORY_CODE: gFactoryCode,
                OPMAN_CODE: gUserId,
                IUD: 'IU',
            },
            waitMsg: '직무관리 저장중...',
            success: function (fp, res) {
                //				showToast('알림', '저장 하였습니다.');
                Ext.Msg.alert('알림', '직무기술/목표카드<br/>저장 되었습니다.');
                me.onList_Grid03(); // 직무기술
                me.onView();
            },
            failure: function (response, request) {
                Ext.Msg.alert('시스템', '직무관리를 저장하는 중에 문제가 발생했습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.');
                return;
            },
        });
    },

    onSet_WorkDT_DATE_EDU: function (btn, inr) {
        var me = this;

        var dYear = me.getView().down('#grid05_df_IYEAR').getValue();

        if (inr == 'l') {
            dYear.setFullYear(dYear.getFullYear() - 1);
        } else if (inr == 'r') {
            dYear.setFullYear(dYear.getFullYear() + 1);
        }

        me.getView().down('#grid05_df_IYEAR').setValue(dYear);

        me.onList_Grid_Other('05'); // 교육이수 실적현황 조회
    },

    onSet_WorkDT_DATE: function (btn, inr) {
        var me = this;

        var form = btn.up('form').getForm();

        var dYear = form.findField('IYEAR').getValue();
        if (inr == 'l') {
            dYear.setFullYear(dYear.getFullYear() - 1);
        } else if (inr == 'r') {
            dYear.setFullYear(dYear.getFullYear() + 1);
        }
        form.findField('IYEAR').setValue(dYear);
    },

    onSet_WorkDT_DATE2: function (btn, inr) {
        var me = this;

        var dYear = me.getView().down('#df_IYEAR2').getValue();
        if (inr == 'l') {
            dYear.setFullYear(dYear.getFullYear() - 1);
        } else if (inr == 'r') {
            dYear.setFullYear(dYear.getFullYear() + 1);
        }
        me.getView().down('#df_IYEAR2').setValue(dYear);

        me.onList_Grid03(); // 직무기술
    },

    onSet_WorkDT_DATE3: function (btn, inr) {
        var me = this;

        var dYear = me.getView().down('#df_IYEAR').getValue();
        if (inr == 'l') {
            dYear.setFullYear(dYear.getFullYear() - 1);
        } else if (inr == 'r') {
            dYear.setFullYear(dYear.getFullYear() + 1);
        }
        me.getView().down('#df_IYEAR').setValue(dYear);

        me.onList_Grid07_Set();
    },

    onSet_WorkDT_DATE4: function (btn, inr) {
        var me = this;

        var dYear = me.getView().down('#IYEAR4').getValue();
        if (inr == 'l') {
            dYear.setFullYear(dYear.getFullYear() - 1);
        } else if (inr == 'r') {
            dYear.setFullYear(dYear.getFullYear() + 1);
        }
        me.getView().down('#IYEAR4').setValue(dYear);
        me.onList_TBS513();
    },

    // 삭제 기능 숨김
    onDelete: function () {
        var me = this;

        var tabpanel = me.getView().down('#tab_Main');
        if (tabpanel.getActiveTab().getItemId() == 'tab01') {
            var grid = me.getView().down('#grid_03');
            var sm = grid.getSelectionModel().getSelection()[0];

            if (sm) {
                Ext.MessageBox.show({
                    title: '알림',
                    msg: '이 항목명[' + sm.get('COL_NAME') + ']을 삭제 하시겠습니까?',
                    buttons: Ext.Msg.YESNO,
                    icon: Ext.MessageBox.INFO,
                    buttonText: {
                        yes: '예(Y)',
                        no: '아니요(N)',
                    },
                    fn: function (btn) {
                        if (btn == 'yes') {
                            var form = me.getView().down('#form_TBS').getForm();
                            form.submit({
                                url: Ext.manifest.api_url + '/com/GroupWare/W0115/jvFrmST107_01_IUD',
                                params: {
                                    EMPLOYEE_NO: sm.data['EMPLOYEE_NO'],
                                    DEPARTMENT_CODE: sm.data['DEPARTMENT_CODE'],
                                    AS_IS: '', //.instances.editorHR104_01.getData(),
                                    TO_BE: '', // CKEDITOR.instances.editorHR104_02.getData(),
                                    FACTORY_CODE: gFactoryCode,
                                    OPMAN_CODE: gUserId,
                                    IUD: 'D',
                                },
                                waitMsg: '직무기술 삭제중...',
                                success: function (fp, res) {
                                    showToast('알림', '저장 하였습니다.');
                                    me.onNew();
                                    me.onList_Grid03(); // 직무기술
                                    me.onView();
                                },
                                failure: function (response, request) {
                                    Ext.Msg.alert(
                                        '시스템',
                                        '직무기술를 삭제하는 중에 문제가 발생했습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.'
                                    );
                                    return;
                                },
                            });
                        }
                    },
                });
            }
        }
    },

    // 학력 - 학교 구분명 도움화면
    //	oncelldblclick: function(grid, td, cellIndex, record, tr, rowIndex, e, eOpts) {
    //		var me = this;
    //
    //		var gridId = '';
    //		var code = '';
    //		var type = '';
    //
    //		var win;
    //		if (grid.grid.itemId == 'grid_10') { // 병역
    //			if (cellIndex == 2) {
    //				if (!win) {
    //					win = Ext.create({xtype: 'F_IN_101_16_Window'});
    //
    //					if (win) {
    //						win.lookup('tf_01').setValue('gridWHR104_VW_grid10');
    //						win.lookup('tf_02').setValue('210');
    //						win.lookup('tf_03').setValue('군별');
    //					}
    //				}
    //				win.show();
    //			} else if (cellIndex == 3) {
    //				if (!win) {
    //					win = Ext.create({xtype: 'F_IN_101_16_Window'});
    //
    //					if (win) {
    //						win.lookup('tf_01').setValue('gridWHR104_VW_grid10');
    //						win.lookup('tf_02').setValue('211');
    //						win.lookup('tf_03').setValue('병과');
    //					}
    //				}
    //				win.show();
    //			} else if (cellIndex == 4) {
    //				if (!win) {
    //					win = Ext.create({xtype: 'F_IN_101_16_Window'});
    //
    //					if (win) {
    //						win.lookup('tf_01').setValue('gridWHR104_VW_grid10');
    //						win.lookup('tf_02').setValue('212');
    //						win.lookup('tf_03').setValue('계급');
    //					}
    //				}
    //				win.show();
    //			} else if (cellIndex == 6) {
    //				if (!win) {
    //					win = Ext.create({xtype: 'F_IN_101_16_Window'});
    //
    //					if (win) {
    //						win.lookup('tf_01').setValue('gridWHR104_VW_grid10');
    //						win.lookup('tf_02').setValue('217');
    //						win.lookup('tf_03').setValue('제대구분');
    //					}
    //				}
    //				win.show();
    //			}
    //		} else { // 병역 외
    //			if (grid.grid.itemId == 'grid_08') { // 학력
    //				gridId = 'gridWHR104_VW_grid08';
    //				code = '202';
    //				type = '학교구분';
    //			} else if (grid.grid.itemId == 'grid_09') { // 외국어
    //				gridId = 'gridWHR104_VW_grid09';
    //				code = '231';
    //				type = '외국어';
    //			}
    //
    //			if (cellIndex == 1) {
    //				if (!win) {
    //					win = Ext.create({xtype: 'F_IN_101_16_Window'});
    //
    //					if (win) {
    //						win.lookup('tf_01').setValue(gridId);
    //						win.lookup('tf_02').setValue(code);
    //						win.lookup('tf_03').setValue(type);
    //					}
    //				}
    //				win.show();
    //			}
    //		}
    //	},

    //  tab2, 여권 grid 첨부파일 업로드
    // uploadChange_01: function () {
    //     var me = this;
    //     me.duringFileSelect = true;
    //     var filefield = me.getView().down('#uploadFile');
    //     var upload = filefield.fileInputEl.dom;
    //     var files = upload.files; // 업로드한 파일 관련 정보

    //     me.NAMES = [], me.SIZES = [], me.TYPES = [];
    //     var value = '';

    //     console.log(files.length)
    //     if (files) {
    //         for (var i = 0; i < files.length; i++) {
    //             me.NAMES.push(files[i].name);
    //             me.SIZES.push(files[i].size);
    //             me.TYPES.push(getFileType(files[i].name));
    //             value = me.NAMES.join(',');
    //         }
    //     }

    //     filefield.fileInputEl = filefield.button.fileInputEl;
    //     filefield.inputEl.dom.value = value;

    //     delete me.duringFileSelect;

    //     // 업로드할 첨부파일 grid 확인
    //     me.onCheckInsertGrid();
    // },

    //첨부파일 업로드 (기존)
    // onCheckInsertGrid: function () {
    //     var me = this;

    //     var tabpanel = me.getView().down('#tab_Main');

    //     if (tabpanel.getActiveTab().getItemId() == 'tab05') { // 경력/여권
    //         me.onInsertGrid07();
    //     } else if (tabpanel.getActiveTab().getItemId() == 'tab08') {
    //         me.onInsertGrid13(); // 파일자료
    //     }
    // },

    // 여권/비자 첨부파일 등록 (기존)
    // onInsertGrid07: function () {
    //     var me = this;

    //     var grid = me.getView().down('#grid_07');
    //     var sm = grid.getSelectionModel().getSelection()[0];

    //     var vDocuCode = '';
    //     for (var i = 0; i < me.NAMES.length; i++) {
    //         var DOCU_NAME = me.NAMES[i];
    //         var FILE_SIZE = me.SIZES[i];
    //         var FILE_EXT = me.TYPES[i].toLowerCase();

    //         Ext.Ajax.request({
    //             url: Ext.manifest.api_url + '/com/common/jvStoreMax_05',
    //             async: false,
    //             params: {
    //                 DOCU_CODE: ''
    //             },
    //             success: function (response) {
    //                 var obj = JSON.parse(response.responseText);
    //                 var DOCU_CODE = obj.data[0].DOCU_CODE;

    //                 var myObj = {
    //                     DOCU_CODE: DOCU_CODE,
    //                     DOCU_NAME: DOCU_NAME,
    //                     FILE_SIZE: FILE_SIZE,
    //                     FILE_EXT: FILE_EXT,
    //                     REG_CODE: gUserId,
    //                     REG_DATE: Ext.util.Format.date(new Date(), 'Ymd'),
    //                     OWNER_DATE: Ext.util.Format.date(new Date(), 'Ymd'),
    //                     EMPLOYEE_NO: sm.get('EMPLOYEE_NO'),
    //                     PASS_SEQ: sm.get('PASS_SEQ'),
    //                     PASSGBN: sm.get('PASSGBN'),
    //                     ISSUE_NO: sm.get('ISSUE_NO'),
    //                     SECURITY_NO: '',
    //                     OPMAN_CODE: gUserId,
    //                     OPTIME: Ext.util.Format.date(new Date(), 'Ymd'),
    //                     IUD: 'I'
    //                 };

    //                 Ext.Ajax.request({
    //                     method: 'POST',
    //                     url: Ext.manifest.api_url + '/com/HR/E0001/jvF_IN_101_08_Window_IUD2',
    //                     params: {
    //                         data: Ext.encode(myObj)
    //                     },
    //                     // success: function (response) {
    //                     //     var obj = response.responseText ? Ext.JSON.decode(response.responseText) : response.responseJson;
    //                     success: function (fp, response) {
    //                         var obj = response.response.responseText ? Ext.JSON.decode(response.response.responseText) : response.result;
    //                         if (!obj.success || obj.success == 'false') {
    //                             Ext.MessageBox.show({
    //                                 title: replaceLocale('에러'),
    //                                 msg: obj.message,
    //                                 icon: Ext.MessageBox.ERROR,
    //                                 buttons: Ext.Msg.OK
    //                             });
    //                             return;
    //                         }
    //                         if (i == 0) {
    //                             vDocCode = DOCU_CODE;
    //                         } else {
    //                             vDocCode += ',' + DOCU_CODE;
    //                         }
    //                         console.log(vDocuCode)
    //                     },
    //                     failure: function (fp, res) {
    //                         Ext.Msg.alert(replaceLocale('알림'), replaceLocale('파일 업로드중에 문제가 발생했습니다.') + '<br>' + replaceLocale('계속 문제가 발생할 경우 관리자에게 문의하세요.'));

    //                     }
    //                 });
    //             }
    //         });
    //     }

    //     me.ftpSubmit(vDocCode); // ftp 파일 업로드
    // },

    // 파일자료 탭 첨부파일 등록
    // onInsertGrid13: function () {
    //     var me = this;

    //     var grid = me.getView().down('#grid_13');
    //     var sm = grid.getSelectionModel().getSelection()[0];

    //     var insa_sm = me.getView().down('#grid_INSA').getSelectionModel().getSelection()[0];
    //     var factory_code = (insa_sm) ? insa_sm.get('FACTORY_CODE') : '';

    //     var vDocuCode = '';

    //     for (var i = 0; i < me.NAMES.length; i++) {
    //         var DOCU_NAME = me.NAMES[i];
    //         var FILE_SIZE = me.SIZES[i];
    //         var FILE_EXT = me.TYPES[i].toLowerCase();

    //         Ext.Ajax.request({
    //             url: Ext.manifest.api_url + '/com/common/jvStoreMax_05',
    //             async: false,
    //             params: {
    //                 DOCU_CODE: ''
    //             },
    //             success: function (response) {
    //                 var obj = JSON.parse(response.responseText);
    //                 var DOCU_CODE = obj[0].DOCU_CODE;

    //                 var myObj = {
    //                     FACTORY_CODE: factory_code,
    //                     EMPLOYEE_NO: sm.get('EMPLOYEE_NO'),
    //                     DOCU_CODE: DOCU_CODE,
    //                     COL_NAME: sm.get('COL_NAME'),
    //                     BIGO: sm.get('BIGO'),
    //                     DELETE_FLAG: '0',
    //                     OPMAN_CODE: gUserId,
    //                     DOCU_NAME: DOCU_NAME,
    //                     FILE_SIZE: FILE_SIZE,
    //                     FILE_EXT: FILE_EXT,
    //                     IUD: 'IU'
    //                 }

    //                 Ext.Ajax.request({
    //                     url: Ext.manifest.api_url + '/com/HR/WHR100/jvWHR104_13_IUD',
    //                     method: 'POST',
    //                     async: false,
    //                     params: {
    //                         data: Ext.util.JSON.encode(myObj)
    //                     },
    //                     success: function (response) {
    //                         if (i == 0) {
    //                             vDocCode = DOCU_CODE;
    //                         } else {
    //                             vDocCode += ',' + DOCU_CODE;
    //                         }
    //                     },
    //                     failure: function () {
    //                         Ext.Msg.alert('알림', '잠시 네트워크에 장애가 발생하고 있습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.');
    //                     }
    //                 });
    //             }
    //         });
    //     }

    //     me.ftpSubmit(vDocCode); // ftp 파일 업로드
    // },

    // ftpSubmit: function (vDocCode) {
    //     var me = this;

    //     var tabpanel = me.getView().down('#tab_Main');
    //     var activeTab = tabpanel.getActiveTab().getItemId();

    //     var sm = me.getView().down('#grid_INSA').getSelectionModel().getSelection()[0];
    //     var factory_code = (sm) ? sm.get('FACTORY_CODE') : '';

    //     var form = me.getView().down('form').getForm();
    //     form.submit({
    //         url: Ext.manifest.api_url + '/com/etc/jvFileUpload?DOCU_CODE=' + vDocCode,
    //         waitMsg: '파일 업로드중..',
    //         success: function (fp, res) {
    //             Ext.Msg.alert('알림', '파일을 업로드 하였습니다.');
    //             if (activeTab == 'tab05') {
    //                 me.getView().down('#grid_07').getStore().reload();

    //             } else if (activeTab == 'tab08') {
    //                 me.getView().down('#grid_13').getStore().reload();
    //             }

    //         },
    //         failure: function (response, request) {
    //             Ext.Msg.alert('알림', '잠시 네트워크에 장애가 발생하고 있습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.');

    //             var vStr = vDocCode.split(',');

    //             if (activeTab == 'tab05') { // 경력/여권
    //                 for (var i = 0; i < vStr.length; i++) {
    //                     var myObj = {
    //                         DOCU_CODE: vStr[i],
    //                         DOCU_NAME: '',
    //                         FILE_SIZE: 0,
    //                         FILE_EXT: '',
    //                         REG_CODE: '',
    //                         REG_DATE: '',
    //                         EMPLOYEE_NO: '',
    //                         PASSGBN: '',
    //                         ISSUE_NO: '',
    //                         SECURITY_NO: '',
    //                         OWNER_DATE: '',
    //                         OPMAN_CODE: gUserId,
    //                         OPTIME: '',
    //                         IUD: 'D'
    //                     }

    //                     Ext.Ajax.request({
    //                         url: Ext.manifest.api_url + '/com/HR/E0001/jvF_IN_101_08_Window_IUD2',
    //                         method: 'POST',
    //                         async: false,
    //                         params: {
    //                             data: Ext.util.JSON.encode(myObj)
    //                         },
    //                         success: function (response) {

    //                         },
    //                         failure: function () {
    //                             Ext.Msg.alert('알림', '잠시 네트워크에 장애가 발생하고 있습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.');
    //                         }
    //                     });
    //                 }

    //             } else if (activeTab == 'tab08') {
    //                 for (var i = 0; i < vStr.length; i++) {
    //                     var myObj = {
    //                         FACTORY_CODE: factory_code,
    //                         EMPLOYEE_NO: '',
    //                         DOCU_CODE: vStr[i],
    //                         COL_NAME: '',
    //                         BIGO: '',
    //                         DELETE_FLAG: '1',
    //                         OPMAN_CODE: gUserId,
    //                         DOCU_NAME: '',
    //                         FILE_SIZE: '',
    //                         FILE_EXT: '',
    //                         IUD: 'D'
    //                     }

    //                     Ext.Ajax.request({
    //                         url: Ext.manifest.api_url + '/com/HR/WHR100/jvWHR104_13_IUD',
    //                         method: 'POST',
    //                         async: false,
    //                         params: {
    //                             data: Ext.util.JSON.encode(myObj)
    //                         },
    //                         success: function (response) {

    //                         },
    //                         failure: function () {
    //                             Ext.Msg.alert('알림', '잠시 네트워크에 장애가 발생하고 있습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.');
    //                         }
    //                     });
    //                 }
    //             }
    //         }
    //     });
    // },
    // 여권/비자 첨부파일 업로드, 다운로드, 삭제 종료
});
