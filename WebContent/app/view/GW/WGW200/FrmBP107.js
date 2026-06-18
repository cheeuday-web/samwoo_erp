Ext.define('iPlusERP.view.GW.WGW200.FrmBP107', {
  extend: 'Ext.panel.Panel',
  xtype: 'FrmBP107',
  title: '파일자료관리',

  controller: 'FrmBP107_CT',
  viewModel: {
    type: 'FrmBP107',
    data: {
      MODULE_ID: 'W0000',
      FORM_ID: 'FrmBP107',
    },
  },

  dockedItems: [
    {
      xtype: 'toolbar',
      docked: 'top',
      listeners: {
        boxready: 'onBoxReady_ToolBar',
      },
      items: [
        {
          xtype: 'depthComponent',
        },
        '->',
        {
          xtype: 'button',
          itemId: 'onNew',
          text: replaceLocale('신규'),
          ui: 'default-small',
          margin: '0 5 0 0',
          iconCls: 'x-fas fa-plus',
          hidden: true,
          handler: 'onBtnNew',
        },
        {
          xtype: 'button',
          itemId: 'onView',
          text: replaceLocale('조회'),
          iconCls: 'x-fas fa-search',
          ui: 'default-small',
          margin: '0 5 0 0',
          hidden: true,
          listeners: {
            click: 'onView',
          },
        },
        {
          xtype: 'button',
          itemId: 'onModify',
          text: replaceLocale('수정'),
          ui: 'default-small',
          margin: '0 5 0 0',
          iconCls: 'x-fas fa-edit',
          hidden: true,
          handler: 'onBtnModify',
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

  tbar: [
    {
      xtype: 'fieldset',
      flex: 1,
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
          layout: 'hbox',
          defaults: {
            margin: '0 5 5 0',
          },
          items: [
            {
              xtype: 'button',
              itemId: 'btn_SearchDate01',
              dfLink: 'df_Search01',
              text: replaceLocale('등록일'),
              iconAlign: 'right',
              // iconCls: 'x-fas fa-caret-down',
              ui: 'btnCls_other3',
              menu: {
                plain: true,
                items: [
                  {
                    text: replaceLocale('기본'),
                    gubun: '00',
                    padding: '0 0 0 5',
                    handler: 'onBtn_Menu_Click',
                  },
                  {
                    text: replaceLocale('1일'),
                    gubun: '01',
                    padding: '0 0 0 5',
                    handler: 'onBtn_Menu_Click',
                  },
                  {
                    text: replaceLocale('1주'),
                    gubun: '02',
                    padding: '0 0 0 5',
                    handler: 'onBtn_Menu_Click',
                  },
                  {
                    text: replaceLocale('1개월'),
                    gubun: '03',
                    padding: '0 0 0 5',
                    handler: 'onBtn_Menu_Click',
                  },
                  {
                    text: replaceLocale('1년'),
                    gubun: '04',
                    padding: '0 0 0 5',
                    handler: 'onBtn_Menu_Click',
                  },
                  { xtype: 'menuseparator' },
                  { text: replaceLocale('직접입력'), padding: '0 0 0 5' },
                  {
                    xtype: 'datefield',
                    itemId: 'df_Search01_ToDate',
                    emptyText: 'From',
                    value: Ext.Date.add(new Date(), Ext.Date.MONTH, -12),
                    width: 120,
                    padding: '0 0 5 0',
                    editable: false,
                  },
                  {
                    xtype: 'datefield',
                    itemId: 'df_Search01_FromDate',
                    emptyText: 'To',
                    value: new Date(),
                    width: 120,
                    editable: false,
                  },
                  {
                    xtype: 'button',
                    itemId: 'btn_Apply',
                    margin: 5,
                    gubun: '05',
                    ui: 'btnCls_other2',
                    text: replaceLocale('적용하기'),
                  },
                ],
              },
            },
            {
              xtype: 'button',
              ytype: true,
              text: replaceLocale('검색어'),
              iconAlign: 'right',
              // iconCls: 'x-fas fa-caret-down',
              ui: 'btnCls_other3',
              menu: {
                plain: true,
                items: [
                  {
                    xtype: 'textfield',
                    itemId: 'tf_FILE_NAME',
                    emptyText: replaceLocale('파일명'),
                    autoEl: {
                      'data-qtip': '파일명',
                    },
                    padding: '5 0 5 0',
                    inputType: 'search',
                    enableKeyEvents: true,
                  },
                  {
                    xtype: 'textfield',
                    itemId: 'tf_FILE_NO',
                    emptyText: replaceLocale('파일번호'),
                    autoEl: {
                      'data-qtip': replaceLocale('파일번호'),
                    },
                    padding: '0 0 5 0',
                    inputType: 'search',
                    enableKeyEvents: true,
                  },
                  {
                    xtype: 'textfield',
                    itemId: 'tf_REG_MAN_NAME',
                    emptyText: replaceLocale('등록자'),
                    autoEl: {
                      'data-qtip': replaceLocale('등록자'),
                    },
                    padding: '0 0 5 0',
                    inputType: 'search',
                    enableKeyEvents: true,
                  },
                  {
                    xtype: 'toolbar',
                    items: [
                      {
                        xtype: 'button',
                        itemId: 'btn_Search',
                        ui: 'btnCls_other2',
                        text: replaceLocale('검색'),
                      },
                      '->',
                      {
                        xtype: 'button',
                        itemId: 'btn_SearchReset',
                        ui: 'btnCls_other3',
                        text: replaceLocale('초기화'),
                      },
                    ],
                  },
                ],
              },
            },
            {
              xtype: 'button',
              text: replaceLocale('선택사항'),
              iconAlign: 'right',
              // iconCls: 'x-fas fa-caret-down',
              ui: 'btnCls_other3',
              menu: {
                plain: true,
                items: [
                  {
                    xtype: 'combo',
                    itemId: 'cbo_COL',
                    emptyText: replaceLocale('분류명'),
                    autoEl: {
                      'data-qtip': replaceLocale('분류명'),
                    },
                    queryMode: 'local',
                    displayField: 'CODE_NAME',
                    valueField: 'CODE_ID',
                    bind: {
                      store: '{GetDocuStdCboSet}',
                    },
                    padding: '5 0 5 0',
                    forceSelection: true,
                  },
                  {
                    xtype: 'combo',
                    itemId: 'cbo_STATUS_GBN1',
                    emptyText: replaceLocale('조회구분'),
                    autoEl: {
                      'data-qtip': replaceLocale('조회구분'),
                    },
                    queryMode: 'local',
                    displayField: 'STATUS_GBN_NAME',
                    valueField: 'STATUS_GBN',
                    bind: {
                      store: '{cboStore_STATUS_GBN1}',
                    },
                    value: '0',
                    editable: false,
                    forceSelection: true,
                  },
                  {
                    xtype: 'toolbar',
                    items: [
                      {
                        xtype: 'button',
                        itemId: 'btn_OptionApply',
                        ui: 'btnCls_other2',
                        text: replaceLocale('적용하기'),
                      },
                      '->',
                      {
                        xtype: 'button',
                        itemId: 'btn_OptionReset',
                        ui: 'btnCls_other3',
                        text: replaceLocale('초기화'),
                      },
                    ],
                  },
                ],
              },
            },
          ],
        },
      ],
    },
  ],

  items: [
    {
      xtype: 'grid',
      id: 'gridFrmBP107_01',
      itemId: 'ATTACH_GRID',
      flex: 1,
      bind: {
        store: '{storeFrmBP107_01}',
      },
      selModel: {
        type: 'checkboxmodel',
        mode: 'single',
        showHeaderCheckbox: false,
        checkOnly: true,
      },
      columns: [
        {
          xtype: 'checkcolumn',
          text: replaceLocale('삭제'),
          dataIndex: 'DELETE',
        },
        {
          text: replaceLocale('구분'),
          // align: 'center',
          dataIndex: 'COL_NAME',
        },
        {
          text: replaceLocale('파일명'),
          width: 500,
          align: 'left',
          filter: {
            type: 'string',
            itemDefaults: {
              emptyText: 'Search for...',
            },
          },
          dataIndex: 'DOCU_NAME',
          renderer: function (value, meta, record) {
            meta.tdAttr =
              'data-qtip="' +
              record.get('DOCU_DESC').replace(/(\r\n|\n)/g, '<br/>') +
              '"';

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
                '<i class="far fa-file" style="font-size:14px;"></i> ' + value;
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

            if (record.get('REG_CODE').trim() != gUserId) {
              if (record.get('ME_VIEW_FLAG') == 0) {
                value = value + ' <img src=resources/images/new2.png>';
              }
            }

            if (record.get('DOWNLOAD_TERM_FLAG') == '1') {
              return '<div style="color:#919191;">' + value + '</div>';
            } else {
              return '<div class="docuLink_css">' + value + '</div>';
            }
          },
        },
        {
          text: '기간',
          width: 120,
          align: 'center',
          dataIndex: 'DOWNLOAD_TERM_DATE',
          renderer: function (value, meta, record) {
            meta.tdAttr = 'data-qtip="다운로드 기간"';

            if (value.replace(/\s/g, '') != '') {
              value =
                '유효기간: ~' +
                value.substring(4, 6) +
                '-' +
                value.substring(6, 8);

              if (record.get('DOWNLOAD_TERM_FLAG') == '1') {
                value = '<span style="color:#FF6709;">기간만료됨</span>';
                meta.tdAttr = 'data-qtip="다운로드 기간만료"';
              }
            }
            return value;
          },
        },
        {
          text: replaceLocale('파일설명'),
          width: 300,
          dataIndex: 'DOCU_DESC',
          renderer: function (value, meta, record) {
            meta.tdAttr =
              'data-qtip="' + value.replace(/(\r\n|\n)/g, '<br/>') + '"';

            return value;
          },
        },
        {
          text: replaceLocale('등록자'),
          width: 100,
          align: 'center',
          dataIndex: 'BASE_NAME',
        },
        {
          text: replaceLocale('등록일'),
          align: 'center',
          dataIndex: 'REG_DATE',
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
          text: replaceLocale('조회수'),
          width: 70,
          align: 'center',
          dataIndex: 'VIEW_CNT',
        },
      ],
      features: [
        {
          ftype: 'grouping',
          // collapsible: false,
          startCollapsed: false,
          groupHeaderTpl:
            '<font style="font-weight:bold;color:#000;">{name}</font> ({children.length})',
          expandTip: replaceLocale('열기. CTRL + 클릭시 다른 모든 항목 닫힘'),
          collapseTip: replaceLocale('닫기. CTRL + 클릭시 다른 모든 항목 닫힘'),
        },
      ],
    },
  ],
});
