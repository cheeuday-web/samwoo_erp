Ext.define('iPlusERP.view.GW.WGW000.FrmEA131', {
  extend: 'Ext.panel.Panel',
  xtype: 'FrmEA131',

  controller: 'FrmEA131',
  viewModel: {
    type: 'FrmEA131',
  },

  dockedItems: [
    {
      xtype: 'commonToolbar2',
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
      minWidth: 1600,
      items: [
        {
          title: replaceLocale('근태신청'),
          layout: {
            type: 'hbox',
            align: 'stretch',
          },
          items: [
            {
              xtype: 'form',
              itemId: 'formMain',
              width: 865,
              bodyPadding: 5,
              layout: {
                type: 'vbox',
                align: 'stretch',
              },
              margin: '0 5 0 0',
              scrollable: true,
              items: [
                {
                  xtype: 'panel',
                  title: replaceLocale('본문'),
                  bodyPadding: '5 0 0 0',
                  layout: {
                    type: 'vbox',
                    align: 'stretch',
                  },
                  tools: [
                    {
                      xtype: 'button',
                      itemId: 'btn_CmdReSave_FrmEA101',
                      text: replaceLocale('다른 이름으로 저장'),
                      margin: '0 5 0 0',
                      ui: 'btnCls_other2',
                      handler: 'onCmdReSave',
                    },
                    {
                      xtype: 'button',
                      itemId: 'btn_CmdUpdate_FrmEA101',
                      text: replaceLocale('내용수정 저장'),
                      ui: 'btnCls_other2',
                      handler: 'onCmdUpdate',
                    },
                  ],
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
                          xtype: 'image',
                          itemId: 'imageFrmEA101_01',
                          name: 'STATUS_GBN',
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
                          fieldLabel: '관계문서번호',
                          margin: '0 5 0 0',
                          hidden: true,
                          readOnly: true,
                          readOnlyCls: 'fieldReadOnlyCls',
                        },
                        {
                          xtype: 'textfield',
                          itemId: 'fieldValueFrmEA108_11',
                          name: 'PARENT_SEQNO',
                          flex: 1,
                          hidden: true,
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
                          fieldLabel: '관계문서제목',
                          flex: 1,
                          hidden: true,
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
                          name: 'EA_TITLE',
                          fieldLabel: replaceLocale('제목'),
                          afterLabelTextTpl: [
                            '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>',
                          ],
                          flex: 1,
                          allowBlank: false,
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
                          xtype: 'textareafield',
                          name: 'TXT_CNT',
                          fieldLabel: replaceLocale('사유'),
                          afterLabelTextTpl: [
                            '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>',
                          ],
                          flex: 1,
                          height: 300,
                          allowBlank: false,
                        },
                      ],
                    },
                  ],
                },
                {
                  xtype: 'fieldset',
                  title: replaceLocale('인사담당자 확인'),
                  // flex: 1,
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
                          itemId: 'fieldValueFrmEA131_14',
                          fieldLabel: replaceLocale('인사담당'),
                          readOnly: true,
                          readOnlyCls: 'fieldReadOnlyCls',
                        },
                        {
                          xtype: 'textfield',
                          itemId: 'fieldValueFrmEA131_15',
                          fieldLabel: replaceLocale('확인일시'),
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
                          xtype: 'textareafield',
                          itemId: 'fieldValueFrmEA131_16',
                          fieldLabel: replaceLocale('메모'),
                          flex: 1,
                          readOnly: true,
                          readOnlyCls: 'fieldReadOnlyCls',
                        },
                      ],
                    },
                  ],
                },
                {
                  xtype: 'gridpanel',
                  itemId: 'gridTEA201',
                  title: replaceLocale('근태신청내역'),
                  // ui: 'light',
                  bind: {
                    store: '{gridStoreTEA201}',
                  },
                  // selModel: 'cellmodel',
                  // columnLines: true,
                  viewConfig: {
                    loadMask: false,
                    enableTextSelection: true,
                    emptyText:
                      '<center>' +
                      replaceLocale('데이터가 없습니다.') +
                      '</center>',
                  },
                  // plugins: [
                  // 	{
                  // 		ptype: 'cellediting',
                  // 		clicksToEdit: 1
                  // 	},
                  // 	{
                  // 		ptype: 'gridexporter'
                  // 	}
                  // ],
                  tools: [
                    {
                      xtype: 'button',
                      itemId: 'btnRegTEA201_01',
                      text: replaceLocale('근태 신청'),
                      margin: '0 5 0 0',
                      listeners: {
                        click: 'onAddTEA201',
                      },
                    },
                    {
                      xtype: 'deleteButton',
                      itemId: 'btnDelTEA201_01',
                      text: replaceLocale('삭제'),
                      ui: 'btnCls_other2',
                    },
                  ],
                  columns: [
                    {
                      xtype: 'rownumberer',
                    },
                    {
                      xtype: 'checkcolumn',
                      text: replaceLocale('삭제'),
                      dataIndex: 'DELETE',
                      headerCheckbox: true,
                      renderer: function (value, meta, record) {
                        if (record.get('APP_FLAG')) {
                          meta.tdCls = 'x-item-disabled';
                        }
                        return new Ext.grid.column.Check().renderer(value);
                      },
                      listeners: {
                        beforecheckchange: function (
                          column,
                          rowIndex,
                          checked,
                          record,
                        ) {
                          var grid = column.up('grid');
                          var store = grid.getStore();

                          if (!record.get('ISEQ')) {
                            store.remove(record);
                          }
                        },
                      },
                    },
                    {
                      xtype: 'checkcolumn',
                      text: '근태',
                      dataIndex: 'APP_FLAG',
                      disabled: true,
                    },
                    {
                      xtype: 'checkcolumn',
                      text: '신청',
                      dataIndex: 'REQ_FLAG',
                      disabled: true,
                    },
                    {
                      text: replaceLocale('신청자'),
                      align: 'center',
                      dataIndex: 'BASE_NAME',
                    },
                    {
                      text: replaceLocale('근태구분'),
                      align: 'center',
                      dataIndex: 'GBN_CODE',
                      editor: {
                        xtype: 'combo',
                        queryMode: 'local',
                        displayField: 'CODE_NAME',
                        valueField: 'CODE_ID',
                        editable: false,
                        allowBlank: false,
                        bind: {
                          store: '{cboStore_GBN_CODE}',
                        },
                      },
                      renderer: 'onRenderer_GBN_CODE',
                    },
                    {
                      xtype: 'datecolumn',
                      text: replaceLocale('신청일'),
                      dataIndex: 'ISSUE_DATE',
                    },
                    {
                      text: replaceLocale('시간'),
                      columns: [
                        {
                          text: replaceLocale('시작'),
                          dataIndex: 'FROM_TIME',
                          align: 'center',
                          width: 60,
                          editor: {
                            xtype: 'combo',
                            queryMode: 'local',
                            displayField: 'CODE_NAME',
                            valueField: 'CODE_ID',
                            editable: false,
                            allowBlank: false,
                            bind: {
                              store: '{cboStore_Time}',
                            },
                          },
                          renderer: 'onRendererTime',
                        },
                        {
                          text: replaceLocale('종료'),
                          dataIndex: 'TO_TIME',
                          align: 'center',
                          width: 60,
                          editor: {
                            xtype: 'combo',
                            queryMode: 'local',
                            displayField: 'CODE_NAME',
                            valueField: 'CODE_ID',
                            editable: false,
                            allowBlank: false,
                            bind: {
                              store: '{cboStore_Time}',
                            },
                          },
                          renderer: 'onRendererTime',
                        },
                        {
                          text: replaceLocale('소요'),
                          dataIndex: 'HOUR_CNT',
                          width: 50,
                          align: 'center',
                        },
                      ],
                    },
                    {
                      text: replaceLocale('내용'),
                      flex: 1,
                      dataIndex: 'BIGO',
                      editor: {
                        xtype: 'textfield',
                        selectOnFocus: true,
                      },
                    },
                  ],
                },
                {
                  xtype: 'gridpanel',
                  itemId: 'ATTACH_GRID',
                  title: replaceLocale('첨부파일'),
                  // ui: 'light',
                  bind: {
                    store: '{gridStoreDocu}',
                  },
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
                      text: '등록자',
                      align: 'center',
                      dataIndex: 'BASE_NAME',
                    },
                    {
                      text: '등록일',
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
                      text: '기간',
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
                              '<span style="color:#FF6709;">기간만료됨</span>';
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
                      itemId: 'gridFrmEA101_01',
                      title: replaceLocale('결재선'),
                      // ui: 'light',
                      flex: 1,
                      // selModel: 'cellmodel',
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
                          listeners: {
                            // beforeedit: 'onBeforeEdit_File'
                          },
                        },
                        {
                          ptype: 'gridexporter',
                        },
                      ],
                      tools: [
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
                      ],
                    },
                  ],
                },
                {
                  xtype: 'fieldcontainer',
                  fieldLabel: replaceLocale('합의'),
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
                      itemId: 'tf_DiscussionUser',
                      flex: 1,
                      bind: {
                        store: '{tagStore_Discussion}',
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
                  xtype: 'fieldcontainer',
                  fieldLabel: replaceLocale('참조'),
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
                  flex: 1,
                  bind: {
                    store: '{gridStoreReply}',
                  },
                  // selModel: 'cellmodel',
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
                              gbnCode: '1',
                              handler: 'onCmdAnswerSave',
                            },
                            {
                              xtype: 'button',
                              text: replaceLocale('수정'),
                              itemId: 'btn_CmdAnswer_FrmEA101_2',
                              margin: '0 0 0 5',
                              gbnCode: '1',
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
                              gbnCode: '1',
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
            '<form id="viewerForm_FrmEA131">' +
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
