Ext.define('iPlusERP.view.W0045.FrmBP602_02', {
  extend: 'Ext.Panel',
  xtype: 'FrmBP602_02',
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
          xtype: 'panel',
          title: replaceLocale('내용'),
          itemId: 'cp_Editor',
          flex: 1,
          minHeight: 300,
          bodyCls: 'editorCls',
          bodyPadding: 5,
          scrollable: true,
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
