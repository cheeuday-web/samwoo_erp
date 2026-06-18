Ext.define('iPlusERP.view.GW.WGW400.FrmBP115_Viewer', {
  extend: 'Ext.form.Panel',
  xtype: 'FrmBP115_Viewer',
  title: '공지사항 보기',

  controller: 'FrmBP115_Viewer_CT',
  viewModel: {
    type: 'FrmBP115_VM',
    data: {
      MODULE_ID: 'W0000',
      FORM_ID: 'FrmBP115_Viewer',
    },
  },

  dockedItems: [
    {
      xtype: 'toolbar',
      docked: 'top',
      items: [
        {
          xtype: 'component',
          itemId: 'cp_Depth',
        },
        '->',
        {
          xtype: 'button',
          itemId: 'onReg',
          text: replaceLocale('저장'),
          ui: 'default-small',
          margin: '0 5 0 0',
          iconCls: 'x-fas fa-save',
          hidden: true,
          handler: 'onReg',
        },
        {
          xtype: 'button',
          itemId: 'onDelete',
          text: replaceLocale('삭제'),
          ui: 'default-small',
          margin: '0 5 0 0',
          iconCls: 'x-fas fa-trash',
          hidden: true,
          handler: 'onDelete',
        },
        {
          xtype: 'closeButton',
        },
      ],
    },
  ],

  layout: {
    type: 'vbox',
    align: 'stretch',
  },

  items: [
    {
      bodyPadding: 5,
      items: [
        {
          xtype: 'fieldcontainer',
          layout: 'hbox',
          items: [
            {
              xtype: 'textfield',
              id: 'fieldValueFrmBP115_Viewer_01',
              itemId: 'fieldValueFrmBP115_01',
              fieldLabel: '관리번호',
              labelSeparator: '',
              readOnly: true,
              readOnlyCls: 'fieldReadOnlyCls',
            },
          ],
        },
        {
          xtype: 'fieldcontainer',
          layout: 'hbox',
          items: [
            {
              xtype: 'combo',
              id: 'fieldValueFrmBP115_Viewer_05',
              itemId: 'fieldValueFrmBP115_Viewer_05',
              fieldLabel: '분류명',
              afterLabelTextTpl: [
                '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>',
              ],
              labelSeparator: '',
              readOnly: true,
              readOnlyCls: 'fieldReadOnlyCls',
              allowBlank: false,
              queryMode: 'local',
              displayField: 'COL_NAME',
              valueField: 'COL_SEQ',
              bind: {
                store: '{cboStore_Gubun}',
              },
              // listeners: {
              // 	change: function (cbo) {
              // 		Ext.getCmp('fieldValueFrmBP115_Viewer_09').setHidden(cbo.getValue() == 2 ? false : true);
              // 	}
              // }
            },
            {
              padding: '0 25 0 0',
            },
            {
              xtype: 'textfield',
              id: 'fieldValueFrmBP115_Viewer_09',
              fieldLabel: '권한설정',
              fieldStyle: 'background-color:#eee;',
              afterLabelTextTpl: [
                '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>',
              ],
              labelSeparator: '',
              editable: false,
              // allowBlank: false,
              hidden: true,
              // triggers: {
              // 	search: {
              // 		cls: 'x-form-search-trigger',
              // 		handler: 'onSearch_Vd'
              // 	}
              // }
            },
          ],
        },
        {
          xtype: 'fieldcontainer',
          layout: 'hbox',
          items: [
            {
              xtype: 'textfield',
              id: 'fieldValueFrmBP115_Viewer_03',
              fieldLabel: '작성일',
              labelSeparator: '',
              readOnly: true,
              readOnlyCls: 'fieldReadOnlyCls',
            },
            {
              padding: '0 25 0 0',
            },
            {
              xtype: 'datefield',
              id: 'fieldValueFrmBP115_Viewer_04',
              itemId: 'fieldValueFrmBP115_Viewer_04',
              fieldLabel: '게시종료일',
              labelSeparator: '',
              // value: new Date(),
              readOnly: true,
              readOnlyCls: 'fieldReadOnlyCls',
            },
          ],
        },
        {
          xtype: 'fieldcontainer',
          layout: 'hbox',
          items: [
            {
              xtype: 'textfield',
              id: 'fieldValueFrmBP115_Viewer_06',
              itemId: 'REG_MAN_NAME',
              fieldLabel: '작성자',
              labelSeparator: '',
              readOnly: true,
              readOnlyCls: 'fieldReadOnlyCls',
            },
            {
              padding: '0 25 0 0',
            },
            {
              xtype: 'textfield',
              id: 'fieldValueFrmBP115_Viewer_07',
              fieldLabel: '작성부서',
              labelSeparator: '',
              readOnly: true,
              readOnlyCls: 'fieldReadOnlyCls',
            },
            {
              padding: '0 25 0 0',
            },
            {
              xtype: 'checkboxfield',
              id: 'checkboxfieldFrmBP115_Viewer_02',
              itemId: 'checkboxfieldFrmBP115_Viewer_02',
              fieldLabel: '로그인시 팝업',
              labelSeparator: '',
              readOnly: true,
              readOnlyCls: 'fieldReadOnlyCls',
            },
            {
              xtype: 'checkboxfield',
              itemId: 'cbf_TV',
              fieldLabel: 'TV현황판 알림',
              labelStyle: 'color:#008000;',
              labelSeparator: '',
              margin: '0 10 0 0',
              value: false,
              hidden: true,
            },
            {
              xtype: 'checkboxfield',
              itemId: 'cbf_Notice',
              fieldLabel: '긴급공지',
              labelStyle: 'color:#008000;',
              labelSeparator: '',
              value: false,
              hidden: true,
            },
          ],
        },
        {
          xtype: 'fieldcontainer',
          layout: 'hbox',
          items: [
            {
              xtype: 'textfield',
              id: 'fieldValueFrmBP115_Viewer_08',
              itemId: 'fieldValueFrmBP115_Viewer_08',
              fieldLabel: '제목',
              afterLabelTextTpl: [
                '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>',
              ],
              labelSeparator: '',
              width: 575,
              readOnly: true,
              readOnlyCls: 'fieldReadOnlyCls',
            },
            {
              xtype: 'button',
              itemId: 'onOtherSave',
              text: '다른 이름으로 저장',
              id: 'btn_CmdReSave_Viewer_FrmBP115',
              margin: '0 5',
              iconCls: 'x-fas fa-copy',
              hidden: true,
              handler: 'onCmdReSave',
            },
            {
              xtype: 'button',
              itemId: 'btn_Mode',
              text: '에디터모드전환',
              enableToggle: true,
              hidden: true,
              handler: 'onchange_Mode',
            },
          ],
        },
      ],
    },
    {
      layout: {
        type: 'hbox',
        align: 'stretch',
      },
      scrollable: true,
      items: [
        {
          xtype: 'panel',
          title: '내용',
          itemId: 'panel_Content',
          margin: '0 5 0 0',
          bodyCls: 'editorCls',
          bodyPadding: 5,
          width: 900,
          height: 800,
          scrollable: true,
          html: ['<div id="froala2_View" class="fr-view"></div>'],
        },
        {
          xtype: 'component',
          itemId: 'panel_Content2',
          html: ['<div id="editorFrmBP115_Viewer"></div>'],
          margin: '0 5 0 0',
          flex: 1,
          maxWidth: 900,
          hidden: true,
          listeners: {
            render: function () {
              let locale = window.localStorage.getItem('lang').substring(0, 2);
              if (locale == 'zh') {
                locale = 'zh_cn';
              }

              editorFrmBP115_Viewer = new FroalaEditor(
                '#editorFrmBP115_Viewer',
                {
                  key: Ext.manifest.froalaKey,
                  attribution: false,
                  charCounterCount: false,
                  // placeholderText: '소개를 입력하세요.',
                  height: 800,

                  fontFamily: {
                    '맑은 고딕': '맑은 고딕',
                    돋움: '돋움',
                    굴림: '굴림',
                    바탕: '바탕',
                    궁서: '궁서',
                    'Arial,Helvetica,sans-serif': 'Arial',
                    'Georgia,serif': 'Georgia',
                    'Impact,Charcoal,sans-serif': 'Impact',
                    'Tahoma,Geneva,sans-serif': 'Tahoma',
                    "'Times New Roman',Times,serif": 'Times New Roman',
                    'Verdana,Geneva,sans-serif': 'Verdana',
                  },

                  fontFamilySelection: true,
                  fontSizeSelection: true,

                  language: locale,

                  linkAlwaysBlank: true,

                  toolbarButtons: {
                    // Key represents the more button from the toolbar.
                    moreText: {
                      // List of buttons used in the  group.
                      buttons: [
                        'bold',
                        'italic',
                        'underline',
                        'fontFamily',
                        'fontSize',
                        'textColor',
                        'strikeThrough',
                        'backgroundColor',
                        'inlineClass',
                        'inlineStyle',
                        'clearFormatting',
                      ],

                      // Alignment of the group in the toolbar.
                      align: 'left',

                      // By default, 3 buttons are shown in the main toolbar. The rest of them are available when using the more button.
                      buttonsVisible: 6,
                    },

                    moreParagraph: {
                      buttons: [
                        'alignLeft',
                        'alignCenter',
                        'formatOLSimple',
                        'alignRight',
                        'alignJustify',
                        'formatOL',
                        'formatUL',
                        'paragraphFormat',
                        'paragraphStyle',
                        'lineHeight',
                        'outdent',
                        'indent',
                        'quote',
                      ],
                      align: 'left',
                      buttonsVisible: 3,
                    },

                    moreRich: {
                      buttons: [
                        'insertImage',
                        'insertLink',
                        'insertTable',
                        'emoticons',
                        'fontAwesome',
                        'specialCharacters',
                        'embedly',
                        'insertHR',
                      ],
                      align: 'left',
                      buttonsVisible: 1,
                    },

                    moreMisc: {
                      buttons: [
                        'undo',
                        'redo',
                        'fullscreen',
                        'print',
                        'spellChecker',
                        'selectAll',
                        'help',
                      ],
                      align: 'right',
                      buttonsVisible: 2,
                    },
                  },

                  imageDefaultWidth: 0,
                  imageDefaultAlign: 'left',
                  imageAddNewLine: true,

                  imageUploadURL:
                    Ext.manifest.api_url +
                    '/com/froala/examples/servlets/UploadImage',
                  imageUploadParams: {
                    returnUrl: Ext.manifest.froalaUrl + 'froalaImage/',
                    gubunCode: '01',
                  },
                  imageAllowedTypes: ['jpeg', 'jpg', 'png'],
                  imageMaxSize: 2 * 1024 * 1024,

                  fileUpload: false,
                  fileUploadURL:
                    Ext.manifest.api_url +
                    '/com/froala/examples/servlets/UploadFile',
                  fileUploadParams: {
                    returnUrl: Ext.manifest.froalaUrl + 'froalaFile/',
                    gubunCode: '02',
                  },
                  fileUploadMethod: 'POST',
                  fileMaxSize: 20 * 1024 * 1024,
                  fileAllowedTypes: [],
                }
              );
            },
          },
        },
        {
          width: 500,
          layout: {
            type: 'vbox',
            align: 'stretch',
          },
          items: [
            {
              xtype: 'gridpanel',
              itemId: 'ATTACH_GRID',
              title: replaceLocale('첨부파일'),
              flex: 1,
              height: 300,
              bind: {
                store: '{store_02}',
              },
              tools: [
                {
                  xtype: 'button',
                  text: replaceLocale('파일선택'),
                  listeners: {
                    click: 'onClick_filefield',
                  },
                },
                {
                  // DOCU_CODE
                  xtype: 'textfield',
                  id: 'hiddenValueFrmBP115_Viewer_06',
                  hidden: true,
                },
              ],
              columns: [
                {
                  xtype: 'rownumberer',
                },
                {
                  text: '파일명',
                  flex: 1,
                  style: 'text-align:center;',
                  align: 'left',
                  menuDisabled: true,
                  dataIndex: 'DOCU_NAME',
                  renderer: function (value, meta, record) {
                    var FILE_EXT = record.get('FILE_EXT');
                    if (FILE_EXT == 'pdf') {
                      value =
                        '<i class="far fa-file-pdf" style="font-size:14px;"></i> ' +
                        value;
                    } else if (FILE_EXT == 'xlsx' || FILE_EXT == 'xls') {
                      value =
                        '<i class="far fa-file-excel" style="font-size:14px;"></i> ' +
                        value;
                    } else if (FILE_EXT == 'zip') {
                      value =
                        '<i class="far fa-file-archive" style="font-size:14px;"></i> ' +
                        value;
                    } else if (FILE_EXT == 'docx' || FILE_EXT == 'doc') {
                      value =
                        '<i class="far fa-file-word" style="font-size:14px;"></i> ' +
                        value;
                    } else if (FILE_EXT == 'pptx' || FILE_EXT == 'ppt') {
                      value =
                        '<i class="far fa-file-powerpoint" style="font-size:14px;"></i> ' +
                        value;
                    } else if (FILE_EXT == 'txt') {
                      value =
                        '<i class="far fa-file-alt" style="font-size:14px;"></i> ' +
                        value;
                    } else if (
                      FILE_EXT == 'jpg' ||
                      FILE_EXT == 'jpeg' ||
                      FILE_EXT == 'png' ||
                      FILE_EXT == 'bmp' ||
                      FILE_EXT == 'gif'
                    ) {
                      value =
                        '<i class="far fa-file-image" style="font-size:14px;"></i> ' +
                        value;
                    } else {
                      value =
                        '<i class="far fa-file" style="font-size:14px;"></i> ' +
                        value;
                    }

                    if (Number(record.get('FILE_SIZE')) > 0) {
                      value =
                        value +
                        ' (' +
                        number_with_delimiter(
                          number_to_human_size(Number(record.get('FILE_SIZE')))
                        ) +
                        ')';
                    }

                    return '<div class="docuLink_css">' + value + '</div>';
                  },
                },
                {
                  text: '등록자',
                  width: 80,
                  style: 'text-align:center;',
                  align: 'center',
                  menuDisabled: true,
                  sortable: false,
                  dataIndex: 'BASE_NAME',
                },
                {
                  text: '등록일',
                  width: 100,
                  style: 'text-align:center;',
                  align: 'center',
                  menuDisabled: true,
                  sortable: false,
                  dataIndex: 'OPTIME',
                  renderer: function (value) {
                    if (value.replace(/\s/g, '') != '') {
                      value =
                        value.substring(0, 4) +
                        '-' +
                        value.substring(4, 6) +
                        '-' +
                        value.substring(6, 8);
                    }
                    return value;
                  },
                },
              ],
            },
            {
              xtype: 'grid',
              title: replaceLocale('열람이력'),
              flex: 1,
              maxHeight: 500,
              bind: {
                store: '{store_03}',
              },
              forceFit: true,
              columns: [
                {
                  xtype: 'rownumberer',
                },
                {
                  text: replaceLocale('직위'),
                  dataIndex: 'LEVEL_NAME',
                },
                {
                  text: replaceLocale('이름'),
                  dataIndex: 'BASE_NAME',
                },
                {
                  xtype: 'datecolumn',
                  text: replaceLocale('열람일시'),
                  format: 'Y/m/d H:i',
                  dataIndex: 'VIEW_TIME',
                },
              ],
            },
          ],
        },
        {
          xtype: 'form',
          itemId: 'formFile',
          hidden: true,
          items: [
            {
              xtype: 'filefield',
              id: 'filefieldFrmBP115_Viewer_01',
              itemId: 'filefieldFrmBP115_01',
              name: 'uploadFile',
              buttonText: replaceLocale('파일선택'),
              width: 70,
              buttonOnly: true,
              hideLabel: true,
              listeners: {
                afterrender: 'uploadAfterrender',
                change: 'uploadChange',
              },
            },
          ],
        },
      ],
    },
  ],
});
