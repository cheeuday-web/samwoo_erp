/***************************************************************************
 * 프로그램명 : 인사급여 > 인사정보 > 임직원등록
 * 파  일  명 : WHR101_VW
 * 작  성  자 : 김유진
 * 작  성  일 : 2024.04.05
 * 테  이  블 : 
 * 참조 테이블: 
 * 
 * 수정이력 
 *    1. 
 *       - 수정자   : 
 *       - 수정내역 : 

 * 설      명 : 임직원등록 view
 ***************************************************************************/
Ext.define('iPlusERP.view.HR.WHR100.WHR101_VW', {
    extend: 'Ext.panel.Panel',
    xtype: 'WHR101_VW',

    controller: 'WHR101',
    viewModel: 'WHR101',

    layout: {
        type: 'vbox',
        align: 'stretch',
    },

    dockedItems: [
        {
            xtype: 'commonToolbar2',
        },
    ],

    tbar: [
        {
            xtype: 'fieldset',
            width: '100%',
            title: replaceLocale('상세검색'),
            collapsible: true,
            layout: {
                type: 'hbox',
                align: 'stretch',
            },
            defaults: {
                anchor: '100%',
                flex: 1,
                fieldDefaults: {
                    labelSeparator: '',
                },
            },
            items: [
                {
                    xtype: 'fieldcontainer',
                    items: [
                        {
                            xtype: 'fieldcontainer',
                            layout: 'hbox',
                            defaults: {
                                flex: 1,
                                margin: '0 5 0 0',
                            },
                            items: [
                                {
                                    xtype: 'checkboxfield',
                                    itemId: 'cbfF_IN_101_01',
                                    boxLabel: replaceLocale('재직자'),
                                    value: true,
                                },
                                {
                                    xtype: 'checkboxfield',
                                    itemId: 'cbfF_IN_101_02',
                                    boxLabel: replaceLocale('퇴사자'),
                                },
                            ],
                        },
                    ],
                },
                {
                    xtype: 'fieldcontainer',
                    items: [
                        {
                            xtype: 'fieldcontainer',
                            layout: 'hbox',
                            defaults: {
                                flex: 1,
                                margin: '0 5 0 0',
                            },
                            items: [
                                {
                                    xtype: 'filefield',
                                    id: 'ffF_IN_101_01',
                                    itemId: 'ffF_IN_101_01',
                                    labelSeparator: '',
                                    labelWidth: 80,
                                    width: 60,
                                    emptyText: replaceLocale('첨부파일을 선택해주세요.'),
                                    buttonText: replaceLocale('이미지'),
                                    buttonOnly: true,
                                    hidden: true,
                                    listeners: {
                                        change: 'uploadChange_01',
                                    },
                                },
                                {
                                    xtype: 'tbspacer',
                                    flex: 1,
                                },
                            ],
                        },
                    ],
                },
                {
                    xtype: 'fieldcontainer',
                    items: [
                        {
                            xtype: 'fieldcontainer',
                            layout: {
                                type: 'hbox',
                                align: 'stretch',
                            },
                            defaults: {
                                flex: 1,
                                margin: '0 5 0 0',
                            },
                            items: [
                                {
                                    xtype: 'textfield',
                                    itemId: 'tfF_IN_101_01',
                                    fieldLabel: '통합검색',
                                    emptyText: replaceLocale('이름, 영문이름, 임직원번호, 부서, 주소'),
                                    //flex: 3,
                                    width: 530,
                                    inputType: 'search',
                                    checkChangeBuffer: 300,
                                    enableKeyEvents: true,
                                },
                            ],
                        },
                    ],
                },
            ],
        },
    ],

    items: [
        {
            xtype: 'grid',
            itemId: 'grid',
            title: replaceLocale('임직원 현황'),
            flex: 1,
            bind: {
                store: '{storeF_IN_101_01}',
            },
            selModel: 'cellmodel',
            columnLines: true,
            viewConfig: {
                enableTextSelection: true,
                emptyText: '<center>' + replaceLocale('데이터가 없습니다.') + '</center>',
                overItemCls: 'row-over-color-none',
                getRowClass: function (record) {
                    if (!record.get('RETIRE_DATE')) {
                        return 'boldText2';
                    } else {
                        return 'boldText3';
                    }
                },
            },
            listeners: {
                // beforeitemclick: 'onbeforeitemclick', //필요없는 기능으로 주석처리
                celldblclick: 'oncelldblclick',
                beforeedit: 'onBeforeEdit',
            },
            plugins: [
                {
                    ptype: 'cellediting',
                    clicksToEdit: 1,
                },
                {
                    ptype: 'gridexporter',
                },
            ],
            tools: [
                {
                    xtype: 'fieldcontainer',
                    layout: 'hbox',
                    hidden: true,
                    items: [
                        {
                            xtype: 'button',
                            itemId: 'btnF_IN_101_01',
                            ui: 'btnCls_other2',
                            text: '인사첨부파일(0)',
                            handler: 'onclickBtn',
                        },
                        {
                            xtype: 'button',
                            itemId: 'btnF_IN_101_02',
                            ui: 'btnCls_other2',
                            text: '가족사항(0)',
                            handler: 'onclickBtn',
                        },
                        {
                            xtype: 'button',
                            itemId: 'btnF_IN_101_03',
                            ui: 'btnCls_other2',
                            text: '학력사항(0)',
                            margin: '0 0 0 1',
                            handler: 'onclickBtn',
                        },
                        {
                            xtype: 'button',
                            itemId: 'btnF_IN_101_04',
                            ui: 'btnCls_other2',
                            text: '경력사항(0)',
                            margin: '0 0 0 1',
                            handler: 'onclickBtn',
                        },
                        {
                            xtype: 'button',
                            itemId: 'btnF_IN_101_05',
                            ui: 'btnCls_other2',
                            text: '외국어(0)',
                            margin: '0 0 0 1',
                            handler: 'onclickBtn',
                        },
                        {
                            xtype: 'button',
                            itemId: 'btnF_IN_101_06',
                            ui: 'btnCls_other2',
                            text: '자격/면허(0)',
                            margin: '0 0 0 1',
                            handler: 'onclickBtn',
                        },
                        {
                            xtype: 'button',
                            itemId: 'btnF_IN_101_07',
                            margin: '0 0 0 1',
                            ui: 'btnCls_other2',
                            text: '병역사항(0)',
                            handler: 'onclickBtn',
                        },
                        {
                            xtype: 'button',
                            itemId: 'btnF_IN_101_08',
                            margin: '0 0 0 1',
                            ui: 'btnCls_other2',
                            text: '여권/비자(0)',
                            handler: 'onclickBtn',
                        },
                    ],
                },
                {
                    xtype: 'textfield',
                    itemId: 'tfF_IN_101_02',
                    margin: '0 25 0 0',
                    fieldLabel: '부 서 명',
                    labelAlign: 'right',
                    labelSeparator: ' ',
                    labelWidth: 60,
                    enableKeyEvents: true,
                    labelAlign: 'right',
                    triggers: {
                        clear: {
                            cls: 'x-form-clear-trigger',
                            handler: 'onClearTriggerClick',
                            hidden: true,
                        },
                    },

                    listeners: {
                        keyup: 'onKeyup_01',
                        render: function (field) {
                            this.searchField = field;
                        },
                    },
                    hidden: true,
                },
                {
                    xtype: 'button',
                    itemId: 'btn_Move_WHR104',
                    text: '인사부가정보관리로 이동',
                    ui: 'btnCls_other2',
                },
                {
                    xtype: 'button',
                    itemId: 'btn_BOOK',
                    text: 'BOOK_업데이트',
                    ui: 'btnCls_other2',
                    hidden: true,
                },
            ],
            columns: [
                {
                    xtype: 'rownumberer',
                    width: 50,
                },
                {
                    text: "<span style='color:red;font-weight:bold' data-qtip='Required'>*</span>" + replaceLocale('부서'),
                    width: 110,
                    align: 'left',
                    locked: true,
                    dataIndex: 'DEPARTMENT_NAME',
                    editor: {
                        xtype: 'textfield',
                        itemId: 'columns_tf01',
                        reference: 'columns_tf01',
                        editable: false,
                        triggers: {
                            search: {
                                cls: 'x-form-search-trigger',
                                handler: 'onOpenWindow',
                            },
                        },
                    },
                    cls: 'editColumnCls',
                    renderer: 'onRenderer_02',
                },
                {
                    text: replaceLocale('사진'),
                    width: 80,
                    align: 'center',
                    locked: true,
                    renderer: 'onrendererPictuerColumn',
                },
                {
                    text: replaceLocale('임직원<br>번호'),
                    width: 80,
                    align: 'center',
                    locked: true,
                    dataIndex: 'EMPLOYEE_NO',
                    editor: {
                        xtype: 'textfield',
                    },
                    cls: 'editColumnCls',
                    renderer: 'onRenderer_02',
                },
                {
                    text: "<span style='color:red;font-weight:bold' data-qtip='Required'>*</span>" + replaceLocale('이름'),
                    width: 80,
                    align: 'left',
                    locked: true,
                    dataIndex: 'BASE_NAME',
                    editor: {
                        xtype: 'textfield',
                    },
                    cls: 'editColumnCls',
                    renderer: 'onRenderer_02',
                },
                {
                    text: replaceLocale('영문이름'),
                    width: 80,
                    dataIndex: 'ENGLISH_NAME',
                    editor: {
                        xtype: 'textfield',
                    },
                    cls: 'editColumnCls',
                    renderer: 'onRenderer_02',
                },
                {
                    text: replaceLocale('닉네임'),
                    width: 80,
                    hidden: true,
                    dataIndex: 'NICK_NAME',
                    editor: {
                        xtype: 'textfield',
                    },
                    renderer: 'onRenderer_02',
                },
                {
                    text: "<span style='color:red;font-weight:bold' data-qtip='Required'>*</span>" + replaceLocale('직위'),
                    width: 100,
                    align: 'center',
                    dataIndex: 'LEVEL_CODE',
                    cls: 'editColumnCls',
                    editor: {
                        xtype: 'combo',
                        queryMode: 'local',
                        displayField: 'CODE_NAME',
                        valueField: 'CODE_ID',
                        allowBlank: false,
                        editable: false,
                        bind: {
                            store: '{cboStore_Level}',
                        },
                    },
                    renderer: 'onrenderer_storeLevel',
                    exportRenderer: true,
                },
                {
                    text: replaceLocale('성별'),
                    width: 80,
                    align: 'center',
                    dataIndex: 'SEX_FLAG',
                    editor: {
                        xtype: 'combo',
                        queryMode: 'local',
                        displayField: 'CODE_NAME',
                        valueField: 'CODE_ID',
                        allowBlank: false,
                        editable: false,
                        bind: {
                            store: '{storeCOMBO_01}',
                        },
                    },
                    cls: 'editColumnCls',
                    renderer: 'onrenderer_storeCombo_01',
                    exportRenderer: true,
                },
                {
                    xtype: 'datecolumn',
                    text: "<span style='color:red;font-weight:bold' data-qtip='Required'>*</span>" + replaceLocale('입사일자'),
                    width: 90,
                    dataIndex: 'JOIN_DATE',
                    editor: {
                        xtype: 'datefield',
                        format: 'Ymd',

                        allowBlank: false,
                    },
                    cls: 'editColumnCls',
                    exportRenderer: true,
                },
                {
                    xtype: 'datecolumn',
                    text: replaceLocale('연차적용<br>입사일자'),
                    width: 80,
                    hidden: true,
                    dataIndex: 'JOIN_DATE2',
                    editor: {
                        xtype: 'datefield',
                        format: 'Ymd',

                        allowBlank: false,
                    },
                    exportRenderer: true,
                },
                {
                    xtype: 'datecolumn',
                    text: replaceLocale('퇴사일자'),
                    width: 80,
                    dataIndex: 'RETIRE_DATE',
                    editor: {
                        xtype: 'datefield',
                        format: 'Ymd',
                        selectOnFocus: true,
                    },
                    cls: 'editColumnCls',
                    exportRenderer: true,
                },
                {
                    text: replaceLocale('주민등록번호'),
                    width: 110,
                    align: 'center',
                    dataIndex: 'IDENTIFICATION_NO',
                    editor: {
                        xtype: 'textfield',

                        minLength: 13,
                        maxLength: 13,
                    },
                    cls: 'editColumnCls',
                    renderer: function (value) {
                        if (Ext.util.Format.trim(value) != '') {
                            value = value.substring(0, 6) + '-' + value.substring(6, 13);
                        }
                        return value;
                    },
                },
                {
                    text: replaceLocale('핸드폰'),
                    width: 100,
                    align: 'center',
                    dataIndex: 'HANDPHONE_NO',
                    editor: {
                        xtype: 'textfield',

                        maxLength: 20,
                    },
                    cls: 'editColumnCls',
                },
                {
                    text: replaceLocale('자택전화'),
                    width: 110,
                    align: 'center',
                    dataIndex: 'TELEPHONE_NO',
                    editor: {
                        xtype: 'textfield',

                        maxLength: 20,
                    },
                    cls: 'editColumnCls',
                },
                {
                    text: replaceLocale('내선전화'),
                    width: 110,
                    align: 'center',
                    dataIndex: 'NESUN_NO',
                    editor: {
                        xtype: 'textfield',

                        maxLength: 20,
                    },
                    cls: 'editColumnCls',
                },
                {
                    text: replaceLocale('우편번호'),
                    width: 90,
                    align: 'center',
                    dataIndex: 'ZIP_CODE',
                    editor: {
                        xtype: 'textfield',
                        itemId: 'columns_tf03',
                        editable: false,
                        triggers: {
                            search: {
                                cls: 'x-form-search-trigger',
                                handler: 'onOpenWindow',
                            },
                        },
                    },
                    cls: 'editColumnCls',
                },
                {
                    text: replaceLocale('주소'),
                    width: 400,
                    align: 'left',
                    dataIndex: 'ADDRESS',
                    editor: {
                        xtype: 'textfield',
                        maxLength: 200,
                    },
                    renderer: 'onRenderer_02',
                },
                {
                    text: replaceLocale('개인이메일'),
                    width: 200,
                    align: 'left',
                    dataIndex: 'E_MAIL',
                    editor: {
                        xtype: 'textfield',
                        vtype: 'email',
                        selectOnFocus: true,
                    },
                    cls: 'editColumnCls',
                },

                {
                    text: replaceLocale('최종학력'),
                    width: 80,
                    align: 'center',
                    dataIndex: 'LAST_SCHOOL_CAREER',
                    editor: {
                        xtype: 'combo',
                        queryMode: 'local',
                        displayField: 'CODE_NAME',
                        valueField: 'CODE_ID',
                        allowBlank: false,
                        editable: false,
                        bind: {
                            store: '{storeLastSchoolCareer}',
                        },
                    },
                    cls: 'editColumnCls',
                    renderer: 'onRenderer_SchoolCareer',
                    exportRenderer: true,
                },
                {
                    text: replaceLocale('전공'),
                    width: 80,
                    align: 'center',
                    dataIndex: 'MAJOR_NAME',
                    editor: {
                        xtype: 'textfield',
                        selectOnFocus: true,
                    },
                    cls: 'editColumnCls',
                },
                {
                    text: "<span style='color:red;font-weight:bold' data-qtip='Required'>*</span>" + replaceLocale('급여지급군'),
                    width: 95,
                    align: 'center',
                    hidden: true,
                    dataIndex: 'PAY_GROUP_CODE',
                    editor: {
                        xtype: 'combo',
                        queryMode: 'local',
                        displayField: 'Ji_Group_Name',
                        valueField: 'Ji_Group_Code',
                        allowBlank: false,
                        editable: false,
                        bind: {
                            store: '{storePayGroup}',
                        },
                    },
                    cls: 'editColumnCls',
                    renderer: 'onRenderer_storePayGroup',
                    exportRenderer: true,
                },
                {
                    text: "<span style='color:red;font-weight:bold' data-qtip='Required'>*</span>" + replaceLocale('급여형태설정'),
                    width: 150,
                    align: 'center',
                    hidden: true,
                    dataIndex: 'PAY_TYPE_CODE',
                    editor: {
                        xtype: 'combo',
                        queryMode: 'local',
                        displayField: 'PAY_TYPE_NAME',
                        valueField: 'PAY_TYPE_CODE',
                        allowBlank: false,
                        editable: false,
                        bind: {
                            store: '{storePayType}',
                        },
                    },
                    cls: 'editColumnCls',
                    renderer: 'onRenderer_storePayType',
                    exportRenderer: true,
                },
                {
                    text: "<span style='color:red;font-weight:bold' data-qtip='Required'>*</span>" + replaceLocale('근무형태'),
                    width: 100,
                    align: 'center',
                    dataIndex: 'PART_TIME_FLAG',
                    editor: {
                        xtype: 'combo',
                        queryMode: 'local',
                        displayField: 'CODE_NAME',
                        valueField: 'CODE_ID',
                        bind: {
                            store: '{storeCOMBO_04}',
                        },
                    },
                    cls: 'editColumnCls',
                    renderer: 'onrenderer_storeCombo_04',
                    exportRenderer: true,
                },
                {
                    text: replaceLocale('지급은행'),
                    width: 140,
                    align: 'center',
                    menuDisabled: 'true',
                    sortable: 'false',
                    dataIndex: 'BANKCODE',
                    hidden: true,
                    editor: {
                        xtype: 'combo',
                        queryMode: 'local',
                        displayField: 'CODE_NAME',
                        valueField: 'CODE_ID',
                        allowBlank: false,
                        editable: false,
                        bind: {
                            store: '{storeBank}',
                        },
                    },
                    renderer: 'onRenderer_storeBank',
                    exportRenderer: true,
                },
                {
                    text: replaceLocale('지급계좌'),
                    width: 180,
                    align: 'center',
                    menuDisabled: 'true',
                    sortable: 'false',
                    editable: true,
                    hidden: true,
                    dataIndex: 'ACCT_CODE',
                    editor: {
                        xtype: 'textfield',
                        selectOnFocus: true,
                    },
                },
                {
                    text: "<span style='color:red;font-weight:bold' data-qtip='Required'>*</span>" + replaceLocale('회사'),
                    width: 120,

                    dataIndex: 'FACTORY_CODE',
                    editor: {
                        xtype: 'combo',
                        queryMode: 'local',
                        displayField: 'CODE_NAME',
                        valueField: 'CODE_ID',
                        allowBlank: false,
                        editable: false,
                        bind: {
                            store: '{cboStore_Factory}',
                        },
                    },
                    cls: 'editColumnCls',
                    renderer: 'onRenderer_storeFactory',
                    exportRenderer: true,
                },
                {
                    text: "<span style='color:red;font-weight:bold' data-qtip='Required'>*</span>" + replaceLocale('사업장'),
                    dataIndex: 'PLANT_CODE',
                    align: 'center',
                    editor: {
                        xtype: 'combo',
                        queryMode: 'local',
                        displayField: 'CODE_NAME',
                        valueField: 'CODE_ID',
                        allowBlank: false,
                        editable: false,
                        bind: {
                            store: '{cboStore_Plant}',
                        },
                    },
                    cls: 'editColumnCls',
                    renderer: 'onRenderer_storePlant',
                    exportRenderer: true,
                },
                {
                    text: replaceLocale('외주업장명'),
                    itemId: 'WHR101_VW_OUTCUST_CODE_GBN',
                    width: 120,
                    align: 'center',
                    hidden: true,
                    dataIndex: 'OUTCUST_CODE_GBN_NAME',
                    editor: {
                        xtype: 'textfield',
                        reference: 'columns_tf08',
                        editable: false,
                        triggers: {
                            search: {
                                cls: 'x-form-search-trigger',
                                handler: 'onOpenWindow',
                            },
                        },
                    },
                },
                {
                    text: replaceLocale('공제대상부양가족'),
                    align: 'center',
                    hidden: true,
                    columns: [
                        {
                            xtype: 'numbercolumn',
                            text: replaceLocale('기본공제인원'),
                            width: 80,
                            dataIndex: 'FAMILY_CNT',
                            format: '00',
                            editor: {
                                xtype: 'numberfield',
                                decimalPrecision: 0,

                                hideTrigger: true,
                                keyNavEnabled: false,
                                mouseWheelEnabled: false,
                            },
                        },
                        {
                            xtype: 'numbercolumn',
                            text: replaceLocale('20세이하'),
                            width: 80,
                            dataIndex: 'FMT20_CNT',
                            format: '00',
                            editor: {
                                xtype: 'numberfield',
                                decimalPrecision: 0,

                                hideTrigger: true,
                                keyNavEnabled: false,
                                mouseWheelEnabled: false,
                            },
                        },
                    ],
                },
                {
                    xtype: 'numbercolumn',
                    text: replaceLocale('소득세<br>적용율'),
                    width: 60,
                    dataIndex: 'TAX_APPLY_RATE',
                    format: '000',
                    hidden: true,
                    editor: {
                        xtype: 'numberfield',
                        decimalPrecision: 0,

                        hideTrigger: true,
                        keyNavEnabled: false,
                        mouseWheelEnabled: false,
                    },
                    exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 120,
                    },
                },
                {
                    text: replaceLocale('내.외국인'),
                    width: 100,
                    align: 'center',
                    dataIndex: 'NATIVE_GBN',
                    editor: {
                        xtype: 'combo',
                        queryMode: 'local',
                        displayField: 'CODE_NAME',
                        valueField: 'CODE_ID',
                        allowBlank: false,
                        editable: false,
                        bind: {
                            store: '{storeCOMBO_02}',
                        },
                    },
                    cls: 'editColumnCls',
                    renderer: 'onrenderer_storeCombo_02',
                    exportRenderer: true,
                },
                {
                    text: replaceLocale('국적'),
                    width: 100,
                    align: 'center',
                    dataIndex: 'NATIONALITY_NAME',
                    editor: {
                        xtype: 'textfield',
                        reference: 'columns_tf04',
                        editable: false,
                        triggers: {
                            search: {
                                cls: 'x-form-search-trigger',
                                handler: 'onOpenWindow',
                            },
                        },
                    },
                    cls: 'editColumnCls',
                },
                {
                    xtype: 'datecolumn',
                    text: replaceLocale('생일'),
                    width: 100,
                    dataIndex: 'BIRTH_DATE',
                    editor: {
                        xtype: 'datefield',
                        selectOnFocus: true,
                    },
                    cls: 'editColumnCls',
                    exportRenderer: true,
                },
                {
                    xtype: 'datecolumn',
                    text: '취업기간만료일',
                    width: 110,
                    dataIndex: 'WORK_END_DATE',
                    editor: {
                        xtype: 'datefield',
                        selectOnFocus: true,
                    },
                    cls: 'editColumnCls',
                    exportRenderer: true,
                },
                {
                    xtype: 'datecolumn',
                    text: '입국일',
                    width: 100,
                    dataIndex: 'ADMISSION_DATE',
                    editor: {
                        xtype: 'datefield',
                        selectOnFocus: true,
                    },
                    cls: 'editColumnCls',
                    exportRenderer: true,
                },
                {
                    text: '체류기간',
                    align: 'center',
                    columns: [
                        {
                            xtype: 'datecolumn',
                            text: '시작일',
                            width: 100,
                            dataIndex: 'STAY_FROM_DATE',
                            editor: {
                                xtype: 'datefield',
                                selectOnFocus: true,
                            },
                            cls: 'editColumnCls',
                            exportRenderer: true,
                        },
                        {
                            xtype: 'datecolumn',
                            text: '종료일',
                            width: 100,
                            dataIndex: 'STAY_TO_DATE',
                            editor: {
                                xtype: 'datefield',
                                format: 'Ymd',
                                selectOnFocus: true,
                            },
                            cls: 'editColumnCls',
                            exportRenderer: true,
                        },
                    ],
                },
                {
                    text: '근로계약기간',
                    align: 'center',
                    columns: [
                        {
                            xtype: 'datecolumn',
                            text: '시작일',
                            width: 100,
                            dataIndex: 'WORK_CONTRACT_FROM_DATE',
                            editor: {
                                xtype: 'datefield',
                                selectOnFocus: true,
                            },
                            cls: 'editColumnCls',
                            exportRenderer: true,
                        },
                        {
                            xtype: 'datecolumn',
                            text: '종료일',
                            width: 100,
                            dataIndex: 'WORK_CONTRACT_TO_DATE',
                            editor: {
                                xtype: 'datefield',
                                selectOnFocus: true,
                            },
                            cls: 'editColumnCls',
                            exportRenderer: true,
                        },
                    ],
                },
                {
                    text: "<span style='color:red;font-weight:bold' data-qtip='Required'>*</span>근무상태",
                    width: 100,
                    align: 'center',
                    dataIndex: 'PRACTICE_FLAG',
                    editor: {
                        xtype: 'combo',
                        queryMode: 'local',
                        displayField: 'CODE_NAME',
                        valueField: 'CODE_ID',
                        allowBlank: false,
                        editable: false,
                        bind: {
                            store: '{storePractice}',
                        },
                    },
                    cls: 'editColumnCls',
                    renderer: 'onrenderer_storePractice',
                    exportRenderer: true,
                },
                {
                    xtype: 'checkcolumn',
                    text: '기본근태<br>적용',
                    width: 70,
                    align: 'center',
                    dataIndex: 'KT_DEFAULT_FLAG',
                    cls: 'editColumnCls',
                    renderer: function (value, meta, record) {
                        var cssPrefix = Ext.baseCSSPrefix,
                            cls = cssPrefix + 'grid-checkcolumn';
                        if (record.get('KT_DEFAULT_FLAG') == '1') {
                            cls += ' ' + cssPrefix + 'grid-checkcolumn-checked';
                        }
                        return '<div class="' + cls + '"></div>';
                    },
                    listeners: {
                        beforecheckchange: 'onbeforecheckchange_06'
                    }
                },
                {
                    xtype: 'checkcolumn',
                    text: '실사용자<br>구분',
                    width: 70,
                    align: 'center',
                    dataIndex: 'REAL_USER_GBN',
                    cls: 'editColumnCls',
                },
                {
                    xtype: 'checkcolumn',
                    text: '메신저<br>사용',
                    width: 70,
                    align: 'center',
                    hidden: true,
                    dataIndex: 'MESSENGER_FLAG',
                },
                {
                    text: '거주구분',
                    width: 100,
                    align: 'center',
                    hidden: true,
                    dataIndex: 'DWELL_GBN',
                    editor: {
                        xtype: 'combo',
                        queryMode: 'local',
                        displayField: 'CODE_NAME',
                        valueField: 'CODE_ID',
                        allowBlank: false,
                        editable: false,
                        bind: {
                            store: '{storeCOMBO_03}',
                        },
                    },
                    renderer: 'onrenderer_storeCombo_03',
                    exportRenderer: true,
                },
                {
                    xtype: 'checkcolumn',
                    text: '장애인',
                    width: 70,
                    align: 'center',
                    dataIndex: 'DISABILITY_FLAG',
                    hidden: true,
                },
                {
                    xtype: 'checkcolumn',
                    text: '고용보험<br>적용여부',
                    width: 80,
                    align: 'center',
                    hidden: true,
                    dataIndex: 'EMPMNTINS_YN',
                },
                {
                    xtype: 'checkcolumn',
                    text: 'BOOK<br>사용여부',
                    width: 80,
                    align: 'center',
                    hidden: true,
                    dataIndex: 'BOOK_FLAG',
                },
            ],
        },
    ],
});
