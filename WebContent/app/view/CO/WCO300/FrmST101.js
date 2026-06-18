/***************************************************************************
 * 프로그램명 : 기준정보 > 전자결재관리 > 기안서서식 관리
 * 파  일  명 : FrmST101
 * 작  성  자 : 김유진
 * 작  성  일 : 2023.07.31
 * 테  이  블 : 	
 * 참조 테이블:
 * 
 * 설      명 : 기안서서식 관리 view
 ***************************************************************************/
Ext.define('iPlusERP.view.CO.WCO300.FrmST101', {
    extend: 'Ext.panel.Panel',
    xtype: 'FrmST101',

    controller: 'FrmST101',
    viewModel: {
        type: 'FrmST101'
    },

    layout: {
        type: 'vbox',
        align: 'stretch',
    },

    dockedItems: [
        {
            xtype: 'commonToolbar2',
        }
    ],


    items: [
        {
            xtype: 'panel',
            title: replaceLocale('기안서 서식'),
            bodyPadding: 5,
            layout: {
                type: 'vbox',
                //align: 'stretch'
            },
            items: [
                {
                    xtype: 'form',
                    itemId: 'formMain',
                    layout: {
                        type: 'vbox',
                        align: 'stretch'
                    },
                    width: 950,
                    items: [
                        {
                            xtype: 'fieldcontainer',
                            flex: 1,
                            layout: {
                                type: 'hbox',
                                align: 'stretch'
                            },
                            defaults: {
                                margin: '0 10 0 0'
                            },
                            items: [
                                {
                                    xtype: 'combo',
                                    name: 'CATA_GBN',
                                    fieldLabel: replaceLocale('구분'),
                                    afterLabelTextTpl: [
                                        '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>'
                                    ],
                                    queryMode: 'local',
                                    displayField: 'CODE_NAME_FULL',
                                    valueField: 'CODE_ID2',
                                    bind: {
                                        store: '{cboStore_CATA_GBN}'
                                    },
                                    allowBlank: false,
                                    readOnlyCls: 'fieldReadOnlyCls',
                                    value: '999',
                                    listeners: {
                                        change: 'onGetGbn_TSA317'
                                    }
                                },
                                {
                                    xtype: 'combo',
                                    name: 'CATA_GBN_CODE',
                                    emptyText: replaceLocale('구분을 선택하고 본문을 작성하세요.'),
                                    queryMode: 'local',
                                    displayField: 'CODE_NAME',
                                    valueField: 'CODE_ID',
                                    bind: {
                                        store: '{cboStore_CATA_GBN_CODE}'
                                    },
                                    flex: 1,
                                    readOnlyCls: 'fieldReadOnlyCls',
                                    allowBlank: false,
                                    listeners: {
                                        select: 'cboGBN_CNT'
                                    }
                                },

                            ]
                        },
                        {
                            xtype: 'component',
                            flex: 1,
                            html: [
                                '<div name="GBN_CNT" id="editorFrmST101"></div>'
                            ],
                            listeners: {
                                boxready: function () {

                                    let locale = window.localStorage.getItem('lang').substring(0, 2);
                                    if (locale == 'zh') {
                                        locale = 'zh_cn';
                                    }

                                    editorFrmST101 = new FroalaEditor('#editorFrmST101', {
                                        key: Ext.manifest.froalaKey,
                                        attribution: false,
                                        charCounterCount: false,
                                        // placeholderText: '소개를 입력하세요.',
                                        height: 800,

                                        fontFamily: {
                                            '맑은 고딕': '맑은 고딕',
                                            '돋움': '돋움',
                                            '굴림': '굴림',
                                            '바탕': '바탕',
                                            '궁서': '궁서',
                                            'Arial,Helvetica,sans-serif': 'Arial',
                                            'Georgia,serif': 'Georgia',
                                            'Impact,Charcoal,sans-serif': 'Impact',
                                            'Tahoma,Geneva,sans-serif': 'Tahoma',
                                            "'Times New Roman',Times,serif": 'Times New Roman',
                                            'Verdana,Geneva,sans-serif': 'Verdana'
                                        },

                                        fontFamilySelection: true,
                                        fontSizeSelection: true,

                                        language: locale,

                                        linkAlwaysBlank: true,

                                        toolbarButtons: {
                                            // Key represents the more button from the toolbar.
                                            moreText: {
                                                // List of buttons used in the  group.
                                                buttons: ['bold', 'italic', 'underline', 'fontFamily', 'fontSize', 'textColor', 'strikeThrough', 'backgroundColor', 'inlineClass', 'inlineStyle', 'clearFormatting'],

                                                // Alignment of the group in the toolbar.
                                                align: 'left',

                                                // By default, 3 buttons are shown in the main toolbar. The rest of them are available when using the more button.
                                                buttonsVisible: 6
                                            },

                                            moreParagraph: {
                                                buttons: ['alignLeft', 'alignCenter', 'formatOLSimple', 'alignRight', 'alignJustify', 'formatOL', 'formatUL', 'paragraphFormat', 'paragraphStyle', 'lineHeight', 'outdent', 'indent', 'quote'],
                                                align: 'left',
                                                buttonsVisible: 3
                                            },

                                            moreRich: {
                                                buttons: ['insertImage', 'insertLink', 'insertTable', 'emoticons', 'fontAwesome', 'specialCharacters', 'embedly', 'insertHR'],
                                                align: 'left',
                                                buttonsVisible: 1
                                            },

                                            moreMisc: {
                                                buttons: ['undo', 'redo', 'fullscreen', 'print', 'spellChecker', 'selectAll', 'help'],
                                                align: 'right',
                                                buttonsVisible: 2
                                            }
                                        },

                                        imageDefaultWidth: 0,
                                        imageDefaultAlign: 'left',
                                        imageAddNewLine: true,

                                        imageUploadURL: Ext.manifest.api_url + '/com/froala/examples/servlets/UploadImage',
                                        imageUploadParams: { returnUrl: Ext.manifest.froalaUrl + 'froalaImage/', gubunCode: '01' },
                                        imageAllowedTypes: ['jpeg', 'jpg', 'png'],
                                        imageMaxSize: 2 * 1024 * 1024,

                                        fileUpload: false,
                                        fileUploadURL: Ext.manifest.api_url + '/com/froala/examples/servlets/UploadFile',
                                        fileUploadParams: { returnUrl: Ext.manifest.froalaUrl + 'froalaFile/', gubunCode: '02' },
                                        fileUploadMethod: 'POST',
                                        fileMaxSize: 20 * 1024 * 1024,
                                        fileAllowedTypes: []
                                    })
                                }
                            }
                        }
                    ]
                },
            ]
        }
    ]
});