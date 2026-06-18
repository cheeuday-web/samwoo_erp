Ext.define('iPlusERP.view.W0045.FrmBP602_01', {
  extend: 'Ext.Panel',
  xtype: 'FrmBP602_01',
  title: replaceLocale('게시글 보기'),
  controller: 'FrmBP602_01',
  viewModel: {
    type: 'FrmBP602_01',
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
          iconCls: 'x-fas fa-edit',
          ui: 'default-small',
          margin: '0 5 0 0',
          listeners: {
            click: 'onReg',
          },
        },
        {
          xtype: 'button',
          itemId: 'onDelete',
          text: replaceLocale('삭제'),
          iconCls: 'x-fas fa-trash',
          ui: 'default-small',
          margin: '0 5 0 0',
          listeners: {
            click: 'onDelete',
          },
        },
        {
          xtype: 'closeButton',
        },
      ],
    },
  ],

  items: [
    {
      xtype: 'form',
      width: 950,
      bodyPadding: 5,
      layout: {
        type: 'vbox',
        align: 'stretch',
      },
      items: [
        {
          xtype: 'fieldcontainer',
          flex: 1,
          layout: {
            type: 'hbox',
            align: 'stretch',
          },
          defaults: {
            margin: '0 10 0 0',
          },
          items: [
            {
              xtype: 'textfield',
              name: 'COMMENT_NO',
              labelSeparator: '',
              fieldLabel: replaceLocale('관리번호'),
              readOnly: true,
              readOnlyCls: 'fieldReadOnlyCls',
            },
          ],
        },
        {
          xtype: 'fieldcontainer',
          flex: 1,
          layout: {
            type: 'hbox',
            align: 'stretch',
          },
          defaults: {
            margin: '0 10 0 0',
          },
          items: [
            {
              xtype: 'textfield',
              name: 'USR_NM',
              fieldLabel: replaceLocale('등록자'),
              readOnly: true,
              readOnlyCls: 'fieldReadOnlyCls',
            },
            {
              xtype: 'datefield',
              name: 'OPTIME',
              fieldLabel: replaceLocale('등록일시'),
              readOnly: true,
              readOnlyCls: 'fieldReadOnlyCls',
            },
          ],
        },
        {
          xtype: 'fieldcontainer',
          flex: 1,
          layout: {
            type: 'hbox',
            align: 'stretch',
          },
          defaults: {
            margin: '0 10 0 0',
          },
          items: [
            {
              xtype: 'textfield',
              name: 'COMMENT_TITLE',
              labelSeparator: '',
              fieldLabel: replaceLocale('제목'),
              flex: 1,
              afterLabelTextTpl: [
                '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>',
              ],
              allowBlank: false,
            },
          ],
        },
        {
          xtype: 'component',
          itemId: 'panel_Content2',
          html: ['<div id="editorFrmBP602_01"></div>'],
          flex: 1,
          height: 700,
          listeners: {
            boxready: function () {
              let locale = window.localStorage.getItem('lang').substring(0, 2);
              if (locale == 'zh') {
                locale = 'zh_cn';
              }

              editorFrmBP602_01 = new FroalaEditor('#editorFrmBP602_01', {
                key: Ext.manifest.froalaKey,
                attribution: false,
                charCounterCount: false,
                // placeholderText: '소개를 입력하세요.',
                height: 600,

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
                    buttonsVisible: 3,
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
                      'insertTable',
                      'insertLink',
                      'emoticons',
                      'fontAwesome',
                      'specialCharacters',
                      'embedly',
                      'insertHR',
                    ],
                    align: 'left',
                    buttonsVisible: 2,
                  },

                  moreMisc: {
                    buttons: ['undo', 'redo', 'html', 'help'],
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
              });
            },
          },
        },
        {
          xtype: 'form',
          itemId: 'formDocu',
          items: [
            {
              xtype: 'gridpanel',
              itemId: 'ATTACH_GRID',
              title: replaceLocale('첨부파일'),
              height: 300,
              bind: {
                store: '{gridStore_File}',
              },
              tools: [
                {
                  xtype: 'filefield',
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
              columns: [
                {
                  xtype: 'rownumberer',
                },
                {
                  text: replaceLocale('파일명'),
                  flex: 1,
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
                  xtype: 'actioncolumn',
                  text: replaceLocale('삭제'),
                  items: [
                    {
                      iconCls: 'x-fas fa-minus-square',
                      handler: 'onRemoveItem',
                      isDisabled: function (
                        view,
                        rowIndex,
                        colIndex,
                        item,
                        record
                      ) {
                        return record.data.OPMAN_CODE == gUserId ? false : true;
                      },
                    },
                  ],
                },
              ],
            },
          ],
        },
      ],
    },
  ],
});
