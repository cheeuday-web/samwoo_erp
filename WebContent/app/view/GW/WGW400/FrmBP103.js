Ext.define('iPlusERP.view.GW.WGW400.FrmBP103', {
  extend: 'Ext.panel.Panel',
  xtype: 'FrmBP103',
  title: '공지사항 조회',

  controller: 'FrmBP103_CT',
  viewModel: {
    type: 'FrmBP103_VM',
    data: {
      MODULE_ID: 'W0000',
      FORM_ID: 'FrmBP103',
    },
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
              text: replaceLocale('작성일'),
              iconAlign: 'right',
              //   iconCls: 'x-fas fa-caret-down',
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
                    emptyText: 'To',
                    format: 'Y-m-d',
                    width: 120,
                    value: Ext.Date.add(new Date(), Ext.Date.YEAR, -1),
                    padding: '0 0 5 0',
                    editable: false,
                  },
                  {
                    xtype: 'datefield',
                    itemId: 'df_Search01_FromDate',
                    emptyText: 'From',
                    format: 'Y-m-d',
                    width: 120,
                    value: new Date(),
                    padding: '0 0 5 0',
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
              //   iconCls: 'x-fas fa-caret-down',
              ui: 'btnCls_other3',
              menu: {
                plain: true,
                items: [
                  {
                    xtype: 'textfield',
                    itemId: 'tf_REG_MAN_NAME',
                    emptyText: replaceLocale('작성자'),
                    autoEl: {
                      'data-qtip': replaceLocale('작성자'),
                    },
                    padding: '5 0 5 0',
                    inputType: 'search',
                    enableKeyEvents: true,
                  },
                  {
                    xtype: 'textfield',
                    itemId: 'tf_TITLE_NAME',
                    emptyText: replaceLocale('제목'),
                    autoEl: {
                      'data-qtip': replaceLocale('제목'),
                    },
                    padding: '0 0 5 0',
                    inputType: 'search',
                    enableKeyEvents: true,
                  },
                  {
                    xtype: 'toolbar',
                    padding: '5 0',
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
              //   iconCls: 'x-fas fa-caret-down',
              ui: 'btnCls_other3',
              menu: {
                plain: true,
                items: [
                  {
                    xtype: 'tagfield',
                    itemId: 'tf_NOTICE_GBN',
                    emptyText: replaceLocale('공지분류'),
                    autoEl: {
                      'data-qtip': replaceLocale('공지분류'),
                    },
                    queryMode: 'local',
                    displayField: 'COL_NAME',
                    valueField: 'COL_SEQ',
                    bind: {
                      store: '{storeCombo_NOTICE_GBN}',
                    },
                    padding: '5 0 5 0',
                    publishes: 'value',
                    editable: true,
                    forceSelection: true,
                    filterPickList: true,
                  },
                  {
                    xtype: 'toolbar',
                    padding: '5 0',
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
      id: 'gridFrmBP103_01',
      flex: 1,
      bind: {
        store: '{store_01}',
      },
      viewConfig: {
        enableTextSelection: true,
        emptyText:
          '<center>' + replaceLocale('데이터가 없습니다.') + '</center>',
        getRowClass: function (record) {
          if (record.get('EMPLOYEE_NO').trim() != gUserId) {
            if (record.get('ME_VIEW_FLAG') == 0) {
              return 'boldText';
            }
          }
        },
      },
      columns: [
        {
          xtype: 'rownumberer',
        },
        //				{
        //					text: '관리번호',
        //					width: 100,
        //					style: 'text-align:center;',
        //					align: 'right',
        //					menuDisabled: true,
        //					dataIndex: 'NUMBER'
        //				},
        {
          text: replaceLocale('작성일'),
          width: 100,
          align: 'center',
          dataIndex: 'WRITE_DATE',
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
          text: replaceLocale('작성자'),
          align: 'center',
          dataIndex: 'EMPNM',
        },
        {
          text: '<i class="fas fa-paperclip"></i>',
          dataIndex: 'DOCU_CNT',
          width: 35,
          align: 'center',
          renderer: function (value) {
            if (Number(value) > 0) {
              value = '<i class="fas fa-paperclip"></i>';
              return value;
            }
          },
        },
        {
          text: replaceLocale('제목'),
          width: 500,
          align: 'left',
          filter: {
            type: 'string',
            itemDefaults: {
              emptyText: 'Search for...',
            },
          },
          dataIndex: 'TITLE',
          // renderer: function (value, meta, record, rowIndex) {

          // 	if (record.get('HIGHLIGHT').trim() == '1') {
          // 		value = '<i class="fas fa-star" style="color:#FF006C;"></i> ' + value;
          // 	}
          // 	// var comment = record.get('COMMENT');
          // 	// if (checkingExists(comment)) {
          // 	// 	value = '<i class="fa fa-file-image-o" aria-hidden="true" style="font-size:14px;"></i> ' + value;
          // 	// } else {
          // 	// 	value = '<i class="fa fa-file-text-o" aria-hidden="true" style="font-size:14px;"></i> ' + value;
          // 	// }
          // 	return value;
          // }
        },
        {
          text: replaceLocale('게시종료일'),
          width: 100,
          align: 'center',
          dataIndex: 'VALID_DATE',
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
          text: replaceLocale('조회'),
          width: 50,
          align: 'center',
          dataIndex: 'VIEW_CNT',
        },
        {
          xtype: 'checkcolumn',
          text: replaceLocale('팝업중'),
          width: 80,
          align: 'center',
          disabled: true,
          dataIndex: 'POPUP_VIEW',
        },
      ],
    },
  ],
});
