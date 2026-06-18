Ext.define('iPlusERP.view.GW.WGW000.FrmEA108Window', {
  // 업무연락
  extend: 'Ext.window.Window',
  xtype: 'FrmEA108Window',

  width: '80%',
  height: '90%',

  bodyPadding: 5,
  maximizable: true,

  controller: 'FrmEA108',
  viewModel: {
    type: 'FrmEA108',
  },

  dockedItems: [
    {
      xtype: 'toolbar',
      items: [
        {
          xtype: 'label',
          itemId: 'labelText',
          width: 60,
          height: 22,
          style:
            'color:#FFE0C0;font-weight:bold;background-color:#000;border-radius:3px;text-align:center;',
          padding: '2 0 0 0',
        },
        {
          xtype: 'image',
          itemId: 'imageFrmEA101_01',
          name: 'STATUS_GBN',
          width: 66,
          height: 22,
        },
        {
          xtype: 'image',
          itemId: 'textfieldToolbar_02',
          width: 66,
          height: 22,
        },
        '->',
        {
          text: replaceLocale('전결'),
          itemId: 'onDecide',
          ui: 'btnOther',
          margin: '0 5 0 0',
          hidden: true,
        },
        {
          text: replaceLocale('승인'),
          itemId: 'onApprove',
          iconCls: 'fas fa-file-signature',
          ui: 'default-small',
          margin: '0 5 0 0',
          hidden: true,
          listeners: {
            click: 'onApprove',
          },
        },
        {
          text: replaceLocale('반송'),
          itemId: 'onReturn',
          iconCls: 'fas fa-ban',
          ui: 'default-small',
          margin: '0 5 0 0',
          hidden: true,
          listeners: {
            click: 'onReturn',
          },
        },
        {
          xtype: 'button',
          text: replaceLocale('인쇄'),
          iconCls: 'fas fa-print',
          ui: 'default-small',
          margin: '0 5 0 0',
          itemId: 'onPrint',
          listeners: {
            click: 'onPrint',
          },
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
      xtype: 'tabpanel',
      deferredRender: false,
      flex: 1,
      minWidth: 1400,
      items: [
        {
          title: replaceLocale('업무연락'),
          layout: {
            type: 'hbox',
            align: 'stretch',
          },
          scrollable: true,
          items: [
            {
              xtype: 'form',
              itemId: 'formMain',
              width: 950,
              bodyPadding: 5,
              layout: {
                type: 'vbox',
                align: 'stretch',
              },
              items: [
                {
                  xtype: 'fieldcontainer',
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
                      name: 'EA_EXE_ID',
                      itemId: 'tf_EA_EXE_ID',
                      fieldLabel: replaceLocale('관리번호'),
                      editable: false,
                      fieldStyle: 'background-color:#eee;',
                      triggers: {
                        search: {
                          cls: 'x-form-search-trigger',
                          handler: 'onSearch_EA_EXE_ID',
                        },
                      },
                    },
                    {
                      xtype: 'combobox',
                      itemId: 'cbo_KEEP',
                      name: 'KEEP_CODE',
                      fieldLabel: replaceLocale('보관함'),
                      displayField: 'KEEP_NAME',
                      valueField: 'KEEP_CODE',
                      queryMode: 'local',
                      margin: '0 5 0 0',
                      listConfig: {
                        getInnerTpl: function () {
                          return '{KEEP_NAME}{iconCls}';
                        },
                      },
                      bind: {
                        store: '{cboStore_KEEP}',
                      },
                    },
                    {
                      xtype: 'button',
                      itemId: 'btnMoveKeep',
                      text: replaceLocale('이동'),
                      margin: '0 5 0 0',
                      ui: 'btnCls_other2',
                      listeners: {
                        click: 'onMoveKeep',
                      },
                    },
                    {
                      xtype: 'button',
                      itemId: 'btnKeep',
                      text: replaceLocale('보관함'),
                      iconCls: 'x-far fa-bookmark',
                      // ui: 'btnCls_other2',
                      margin: '0 5 0 0',
                      listeners: {
                        click: 'onKeep',
                      },
                    },
                    {
                      xtype: 'tbspacer',
                      flex: 1,
                    },
                    {
                      xtype: 'segmentedbutton',
                      hidden: true,
                      items: [
                        {
                          text: replaceLocale('보안설정'),
                          itemId: 'segBtn_01',
                          ui: 'default-small',
                          iconCls: 'fas fa-lock',
                          iconAlign: 'right',
                          pressed: true,
                        },
                        {
                          text: replaceLocale('미설정'),
                          itemId: 'segBtn_02',
                          iconAlign: 'right',
                          ui: 'default-small',
                        },
                      ],
                    },
                  ],
                },
                {
                  xtype: 'fieldcontainer',
                  layout: {
                    type: 'hbox',
                    align: 'stretch',
                  },
                  defaults: {
                    margin: '0 10 0 0',
                  },
                  items: [
                    {
                      xtype: 'datefield',
                      name: 'TWF_DATE',
                      fieldLabel: replaceLocale('기안일'),
                      readOnly: true,
                      readOnlyCls: 'fieldReadOnlyCls',
                    },
                    {
                      xtype: 'textfield',
                      name: 'REG_MAN_NAME',
                      fieldLabel: replaceLocale('기안자'),
                      readOnly: true,
                      readOnlyCls: 'fieldReadOnlyCls',
                      listeners: {
                        render: function (field) {
                          field.setValue(gBaseName);
                        },
                      },
                    },
                    {
                      xtype: 'textfield',
                      itemId: 'fieldValueFrmEA108_09',
                      name: 'PARENT_EA_EXE_ID',
                      flex: 0.8,
                      fieldLabel: '관계문서번호',
                      margin: '0 1 0 0',
                      readOnly: true,
                      readOnlyCls: 'fieldReadOnlyCls',
                    },
                    {
                      xtype: 'textfield',
                      itemId: 'fieldValueFrmEA108_11',
                      name: 'PARENT_SEQNO',
                      flex: 0.2,
                      readOnly: true,
                      readOnlyCls: 'fieldReadOnlyCls',
                    },
                  ],
                },
                {
                  xtype: 'fieldcontainer',
                  layout: {
                    type: 'hbox',
                    align: 'stretch',
                  },
                  defaults: {
                    margin: '0 10 0 0',
                  },
                  items: [
                    {
                      xtype: 'datefield',
                      name: 'REG_DATE',
                      fieldLabel: replaceLocale('작성일'),
                      readOnly: true,
                      readOnlyCls: 'fieldReadOnlyCls',
                    },
                    {
                      xtype: 'datefield',
                      name: 'OPTIME2',
                      fieldLabel: replaceLocale('변경일'),
                      readOnly: true,
                      readOnlyCls: 'fieldReadOnlyCls',
                    },
                    {
                      xtype: 'textfield',
                      itemId: 'fieldValueFrmEA108_10',
                      name: 'PARENT_EA_TITLE',
                      flex: 1,
                      fieldLabel: '관계문서제목',
                      readOnly: true,
                      readOnlyCls: 'fieldReadOnlyCls',
                    },
                  ],
                },
                {
                  xtype: 'fieldcontainer',
                  layout: {
                    type: 'hbox',
                    align: 'stretch',
                  },
                  defaults: {
                    margin: '0 10 0 0',
                  },
                  hidden: true,
                  items: [
                    {
                      xtype: 'combo',
                      name: 'CATA_GBN',
                      fieldLabel: replaceLocale('구분'),
                      afterLabelTextTpl: [
                        '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>',
                      ],
                      queryMode: 'local',
                      displayField: 'CODE_NAME',
                      valueField: 'CODE_ID',
                      bind: {
                        store: '{cboStore_CATA_GBN}',
                      },
                      allowBlank: false,
                      listeners: {
                        // query: function(plan, eOpts) {
                        //     const combo = plan.combo;
                        //     const store = combo.getStore();
                        //     const findRecord = store.findRecord('CODE_ID', '000', 0, false, false, true);
                        //     store.remove(findRecord);
                        //     store.insert(0, {
                        //         CODE_ID: '000',
                        //         CODE_NAME: '전체'
                        //     })
                        // },
                        select: 'onGetGbn_TSA317',
                      },
                    },
                    {
                      xtype: 'combo',
                      name: 'CATA_GBN_CODE',
                      emptyText: replaceLocale(
                        '구분을 선택하고 본문을 작성하세요.',
                      ),
                      queryMode: 'local',
                      displayField: 'CODE_NAME',
                      valueField: 'CODE_ID',
                      bind: {
                        store: '{cboStore_CATA_GBN_CODE}',
                      },
                      flex: 1,
                      allowBlank: false,
                    },
                  ],
                },
                {
                  xtype: 'fieldcontainer',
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
                      name: 'EA_TITLE',
                      fieldLabel: replaceLocale('제목'),
                      afterLabelTextTpl: [
                        '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>',
                      ],
                      flex: 1,
                      allowBlank: false,
                    },
                    {
                      xtype: 'button',
                      text: replaceLocale('수정화면으로 이동'),
                      itemId: 'btn_CmdUpdate_FrmEA101',
                      ui: 'btnCls_other2',
                      handler: 'onCmdUpdateMove',
                      disabled: true,
                    },
                  ],
                },
                {
                  title: replaceLocale('내용'),
                  itemId: 'editorFrmEA101',
                  flex: 1,
                  minHeight: 300,
                  bodyCls: 'editorCls',
                  bodyPadding: '0 5',
                  scrollable: true,
                  tools: [
                    {
                      xtype: 'button',
                      itemId: 'btn_ViewFull_FrmEA101',
                      iconCls: 'x-fas fa-expand',
                      tooltip: replaceLocale('전체보기'),
                      margin: '0 5 0 0',
                      handler: 'onViewFull',
                    },
                    {
                      xtype: 'button',
                      itemId: 'btn_CmdReSave_FrmEA101',
                      text: '다른 이름으로 저장',
                      margin: '0 5 0 0',
                      ui: 'btnCls_other2',
                      handler: 'onCmdReSave',
                      hidden: true,
                    },
                    {
                      xtype: 'button',
                      itemId: 'btn_CmdUpdate_FrmEA101',
                      text: '내용수정 저장',
                      ui: 'btnCls_other2',
                      handler: 'onCmdUpdate',
                      hidden: true,
                    },
                  ],
                  listeners: {
                    boxready: function () {
                      let locale = window.localStorage
                        .getItem('lang')
                        .substring(0, 2);
                      if (locale == 'zh') {
                        locale = 'zh_cn';
                      }

                      editorFrmEA108 = new FroalaEditor('#editorFrmEA108', {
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
                      });
                    },
                  },
                },
                {
                  xtype: 'gridpanel',
                  itemId: 'ATTACH_GRID',
                  title: '첨부파일',
                  // ui: 'light',
                  bind: {
                    store: '{gridStoreDocu}',
                  },
                  minHeight: 150,
                  maxHeight: 200,
                  viewConfig: {
                    loadMask: false,
                    enableTextSelection: true,
                    emptyText:
                      '<center>' +
                      replaceLocale('데이터가 없습니다.') +
                      '</center>',
                  },
                  tbar: [
                    {
                      xtype: 'displayfield',
                      value:
                        '<i class="fas fa-info-circle"></i> ' +
                        replaceLocale(
                          '마우스 오른쪽 버튼을 클릭하면 첨부파일을 다운로드 할 수 있습니다.',
                        ),
                      fieldStyle: 'color:red',
                      margin: '0 0 -4 0',
                    },
                  ],
                  tools: [
                    {
                      xtype: 'form',
                      itemId: 'formFile',
                      hidden: true,
                      items: [
                        {
                          xtype: 'filefield',
                          name: 'uploadFile',
                          hidden: true,
                          listeners: {
                            afterrender: function (field) {
                              field.fileInputEl.set({ multiple: 'multiple' });
                            },
                            change: 'uploadFile',
                          },
                        },
                      ],
                    },
                    // {
                    //     xtype: 'button',
                    //     text: '보안설정',
                    //     ui: 'btnCls_other2',
                    //     margin: '0 5 0 0',
                    //     handler: 'onDocuLock'
                    // },
                    // {
                    //     xtype: 'button',
                    //     text: '전체 보안해제',
                    //     ui: 'btnCls_other2',
                    //     margin: '0 2 0 0',
                    //     handler: 'onDocuUnLock'
                    // },
                    {
                      xtype: 'uploadButton',
                      text: replaceLocale('파일선택'),
                    },
                  ],
                  columns: [
                    {
                      xtype: 'rownumberer',
                    },
                    // {
                    //     xtype: 'actioncolumn',
                    //     text: replaceLocale('보안'),
                    //     items: [
                    //         {
                    //             iconCls: 'x-fas fa-lock',
                    //             isActionDisabled: function(view, rowIndex, colIndex, item, record) {
                    //                 if (record.get('VIEW_CAN_FLAG') == '0' || record.get('VIEW_CAN_FLAG') == '1') {
                    //                     return true;
                    //                 }
                    //                 return false;
                    //             }
                    //         },
                    //         {
                    //             iconCls: 'x-fas fa-unlock-alt',
                    //             isActionDisabled: function(view, rowIndex, colIndex, item, record) {
                    //                 if (record.get('VIEW_CAN_FLAG') == '0' || record.get('VIEW_CAN_FLAG') == '2') {
                    //                     return true;
                    //                 }
                    //                 return false;
                    //             }
                    //         }
                    //     ]
                    // },
                    {
                      text: '파일명',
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
                              number_to_human_size(
                                Number(record.get('FILE_SIZE')),
                              ),
                            ) +
                            ')';
                        }

                        if (record.get('DOWNLOAD_TERM_FLAG') == '1') {
                          value =
                            '<div style="color:#919191;">' + value + '</div>';
                        }

                        return value;
                      },
                    },
                    {
                      text: replaceLocale('등록자'),
                      align: 'center',
                      dataIndex: 'BASE_NAME',
                    },
                    {
                      text: replaceLocale('등록일'),
                      align: 'center',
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
                    {
                      text: replaceLocale('기간'),
                      width: 165,
                      align: 'center',
                      dataIndex: 'DOWNLOAD_TERM_DATE',
                      renderer: function (value, meta, record) {
                        meta.tdAttr = 'data-qtip="다운로드 기간"';

                        if (value.replace(/\s/g, '') != '') {
                          value =
                            '유효기간: ~ ' +
                            value.substring(0, 4) +
                            '-' +
                            value.substring(4, 6) +
                            '-' +
                            value.substring(6, 8);

                          if (record.get('DOWNLOAD_TERM_FLAG') == '1') {
                            value =
                              '<span style="color:red;">기간만료됨</span>';
                            meta.tdAttr = 'data-qtip="다운로드 기간만료"';
                          }
                        }
                        return value;
                      },
                    },
                    {
                      xtype: 'actioncolumn',
                      text: replaceLocale('이력'),
                      items: [
                        {
                          iconCls: 'fas fa-search',
                          tooltip: replaceLocale('열람이력'),
                          handler: 'onOpenDocuUserList',
                          isActionDisabled: function (
                            view,
                            rowIndex,
                            colIndex,
                            item,
                            record,
                          ) {
                            return Number(record.get('VIEW_CNT')) > 0
                              ? false
                              : true;
                          },
                        },
                      ],
                    },
                  ],
                },
              ],
            },

            {
              flex: 1,
              layout: {
                type: 'vbox', // 상하로 그리드를 나열
                align: 'stretch',
              },
              bodyPadding: '5 0 0 0',
              scrollable: true,
              items: [
                {
                  xtype: 'fieldcontainer',
                  itemId: 'fcEA101_01',
                  layout: {
                    type: 'hbox',
                    align: 'stretch',
                  },
                  defaults: {
                    margin: '0 5 0 0',
                  },
                  items: [
                    {
                      xtype: 'grid',
                      title: replaceLocale('결재선'),
                      itemId: 'gridFrmEA101_01',
                      // ui: 'light',
                      flex: 1,
                      selModel: 'cellmodel',
                      bind: {
                        store: '{gridStoreAppInit}',
                      },
                      forceFit: true,
                      hideHeaders: true,
                      columnLines: true,
                      disableSelection: true,
                      viewConfig: {
                        enableTextSelection: true,
                        emptyText:
                          '<center>' +
                          replaceLocale('데이터가 없습니다.') +
                          '</center>',
                        overItemCls: 'row-over-color-none',
                      },
                      tools: [
                        {
                          xtype: 'button',
                          text: replaceLocale('수신자 추가'),
                          itemId: 'btn_CmdAfterEmpAdd_FrmEA101',
                          ui: 'btnCls_other2',
                          margin: '0 5 0 0',
                          handler: 'onAfterEmpAdd',
                        },
                        {
                          xtype: 'button',
                          itemId: 'btnDecSetFrmEA101',
                          text: '결재선 설정',
                          margin: '0 5 0 0',
                          ui: 'btnCls_other2',
                          handler: 'onApprovalConfig',
                        },
                        {
                          xtype: 'button',
                          itemId: 'btn_CmdWF_FrmEA101',
                          text: '결재 신청',
                          disabled: true,
                          handler: 'onApprovalApp',
                        },
                      ],
                      columns: [
                        {
                          align: 'center',
                          dataIndex: 'SIGN1',
                          renderer: 'gridFrmEA101_01_Renderer',
                        },
                        {
                          align: 'center',
                          dataIndex: 'SIGN2',
                          renderer: 'gridFrmEA101_01_Renderer',
                        },
                        {
                          align: 'center',
                          dataIndex: 'SIGN3',
                          renderer: 'gridFrmEA101_01_Renderer',
                        },
                        {
                          align: 'center',
                          dataIndex: 'SIGN4',
                          renderer: 'gridFrmEA101_01_Renderer',
                        },
                        {
                          align: 'center',
                          dataIndex: 'SIGN5',
                          renderer: 'gridFrmEA101_01_Renderer',
                        },
                      ],
                    },
                  ],
                },
                {
                  xtype: 'fieldcontainer',
                  itemId: 'fcEA101_02',
                  layout: {
                    type: 'hbox',
                    align: 'stretch',
                  },
                  defaults: {
                    margin: '0 5 0 0',
                  },
                  hidden: true,
                  items: [
                    {
                      xtype: 'grid',
                      itemId: 'gridFrmEA101_02',
                      ui: 'light',
                      flex: 1,
                      selModel: 'cellmodel',
                      bind: {
                        store: '{gridStoreAppInit}',
                      },
                      forceFit: true,
                      hideHeaders: true,
                      columnLines: true,
                      disableSelection: true,
                      viewConfig: {
                        enableTextSelection: true,
                        emptyText:
                          '<center>' +
                          replaceLocale('데이터가 없습니다.') +
                          '</center>',
                        overItemCls: 'row-over-color-none',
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
                      columns: [
                        {
                          align: 'center',
                          dataIndex: 'SIGN6',
                          renderer: 'gridFrmEA101_01_Renderer',
                        },
                        {
                          align: 'center',
                          dataIndex: 'SIGN7',
                          renderer: 'gridFrmEA101_01_Renderer',
                        },
                        {
                          align: 'center',
                          dataIndex: 'SIGN8',
                          renderer: 'gridFrmEA101_01_Renderer',
                        },
                        {
                          align: 'center',
                          dataIndex: 'SIGN9',
                          renderer: 'gridFrmEA101_01_Renderer',
                        },
                        {
                          align: 'center',
                          dataIndex: 'SIGN10',
                          renderer: 'gridFrmEA101_01_Renderer',
                        },
                      ],
                    },
                  ],
                },
                {
                  xtype: 'fieldcontainer',
                  fieldLabel: replaceLocale('수신'),
                  labelWidth: 50,
                  layout: {
                    type: 'hbox',
                    align: 'stretch',
                  },
                  defaults: {
                    margin: '0 5 0 0',
                  },
                  items: [
                    {
                      xtype: 'tagfield',
                      itemId: 'tf_RefUser',
                      flex: 1,
                      bind: {
                        store: '{tagStore_Ref}',
                      },
                      queryMode: 'local',
                      displayField: 'EMPLOYEE_NM',
                      valueField: 'EMPLOYEE_NO',
                      readOnly: true,
                      editable: true,
                    },
                  ],
                },
                {
                  xtype: 'grid',
                  itemId: 'grid_Comment01',
                  bind: {
                    store: '{gridStoreReply}',
                  },
                  selModel: 'cellmodel',
                  hideHeaders: true,
                  disableSelection: true,
                  viewConfig: {
                    loadMask: false,
                    enableTextSelection: true,
                    emptyText:
                      '<center>' +
                      replaceLocale('데이터가 없습니다.') +
                      '</center>',
                    overItemCls: 'row-over-color-none',
                    getRowClass: function (record) {
                      return 'multilineGridCls';
                    },
                  },
                  tbar: [
                    {
                      xtype: 'fieldset',
                      flex: 1,
                      layout: {
                        type: 'vbox',
                        align: 'stretch',
                      },
                      collapsible: true,
                      items: [
                        {
                          xtype: 'fieldcontainer',
                          layout: {
                            type: 'hbox',
                            align: 'stretch',
                          },
                          items: [
                            {
                              xtype: 'textareafield',
                              itemId: 'tf_Answer_FrmEA101',
                              emptyText: '댓글을 입력해주세요.',
                              labelSeparator: '',
                              labelWidth: 80,
                              flex: 1,
                              margin: '5 0 0 0',
                              grow: true,
                              // allowBlank: false
                            },
                          ],
                        },
                        {
                          xtype: 'fieldcontainer',
                          layout: {
                            type: 'hbox',
                            align: 'stretch',
                          },
                          items: [
                            {
                              xtype: 'checkboxfield',
                              itemId: 'cbf_mainViewFlag',
                              boxLabel: replaceLocale('메인화면노출'),
                              checked: true,
                            },
                            {
                              xtype: 'tbspacer',
                              flex: 1,
                            },
                            {
                              xtype: 'button',
                              text: replaceLocale('등록'),
                              itemId: 'btn_CmdAnswer_FrmEA101',
                              margin: '0 0 0 5',
                              handler: 'onCmdAnswerSave',
                            },
                            {
                              xtype: 'button',
                              text: replaceLocale('수정'),
                              itemId: 'btn_CmdAnswer_FrmEA101_2',
                              margin: '0 0 0 5',
                              handler: 'onCmdAnswerUpdate',
                              hidden: true,
                            },
                            {
                              xtype: 'button',
                              tooltip: replaceLocale('새로고침'),
                              ui: 'btnCls_other2',
                              iconAlign: 'top',
                              margin: '0 0 0 5',
                              glyph: 'f2f1',
                              handler: 'onCmdAnswerRefresh',
                            },
                          ],
                        },
                      ],
                    },
                  ],
                  columns: [
                    {
                      width: 80,
                      align: 'center',
                      dataIndex: 'BASE_NAME',
                      renderer: function (value, meta, record) {
                        var empNo = record.get('EMPLOYEE_NO').trim();

                        if (record.get('IMAGE_FLAG') == '1') {
                          value =
                            '<img class="setUserImage" src="' +
                            Ext.manifest.imageUrl +
                            'userImage/' +
                            empNo +
                            '.jpg" width="60" height="60" onerror="this.src=\'resources/images/user.png\'" />';
                        } else {
                          value =
                            '<img class="setUserImage" src="resources/images/user.png" width="60" height="60" />';
                        }
                        return value;
                      },
                    },
                    {
                      text: '내 용',
                      flex: 1,
                      dataIndex: 'ANSWER_CNT',
                      renderer: 'rendererAnswerTime',
                    },
                    {
                      xtype: 'actioncolumn',
                      items: [
                        {
                          iconCls: 'far fa-edit',
                          tooltip: replaceLocale('수정하기'),
                          handler: 'onComment_Update',
                          isActionDisabled: function (
                            view,
                            rowIndex,
                            colIndex,
                            item,
                            record,
                          ) {
                            return record.get('OK_REVIEW_FLAG') == '1'
                              ? false
                              : true;
                          },
                        },
                        {
                          iconCls: 'fas fa-thumbtack',
                          tooltip: replaceLocale('상단고정'),
                          handler: 'onComment_TopFixed',
                          getClass: function (v, meta, rec) {
                            if (rec.get('ANSWER_FLAG') == '0') {
                              return null;
                            } else {
                              if (rec.get('TOP_VIEW_FLAG')) {
                                return 'fas fa-thumbtack';
                              } else {
                                return 'fas fa-thumbtack gray';
                              }
                            }
                          },
                          isActionDisabled: function (
                            view,
                            rowIndex,
                            colIndex,
                            item,
                            record,
                          ) {
                            return record.get('ANSWER_FLAG') == '0'
                              ? true
                              : false;
                          },
                        },
                      ],
                    },
                    {
                      text: replaceLocale('결재구분'),
                      width: 50,
                      align: 'center',
                      dataIndex: 'ANSWER_GBN_NAME',
                      renderer: 'onRendererAnswerGbn',
                    },
                  ],
                },
              ],
            },
          ],
        },
      ],
    },
    {
      xtype: 'fieldcontainer',
      layout: 'hbox',
      hidden: true,
      items: [
        {
          xtype: 'component',
          html:
            '<form id="viewerForm_FrmEA108">' +
            '<input name="EA_EXE_ID">' +
            '<input name="EABUS_NO">' +
            '<input name="EMPLOYEE_NO">' +
            '<input name="GBN_CODE">' +
            '</form>',
        },
      ],
    },
  ],
});
