/***************************************************************************
 * 프로그램명 : 경영관리 > 회계관리 > 지출결의서 내역 현황
 * 파  일  명 : WAC411
 * 작  성  자 : 최소연
 * 작  성  일 : 2025.09
 * 테  이  블 :
 * 참조 테이블:
 * 설      명 : 지출 결의서 현황 view
 ***************************************************************************/
Ext.define('iPlusERP.view.AC.WAC410.WAC411', {
  extend: 'Ext.panel.Panel',
  xtype: 'WAC411',

  controller: 'WAC411',
  viewModel: {
    type: 'WAC411',
  },

  layout: {
    type: 'hbox',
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
      itemId: 'fs_DetailSearch',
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
                  xtype: 'button',
                  itemId: 'btn_SearchDate01',
                  dfLink: 'df_Search01',
                  text: replaceLocale('발행일'),
                  iconAlign: 'right',
                  // iconCls: 'x-fa fa-caret-down',
                  ui: 'btnCls_other3',
                  ytype: true,
                  menu: {
                    plain: true,
                    items: [
                      {
                        text: replaceLocale('기본'),
                        gubun: '00',
                        handler: 'onBtn_Menu_Click',
                      },
                      {
                        text: replaceLocale('1일'),
                        gubun: '01',
                        handler: 'onBtn_Menu_Click',
                      },
                      {
                        text: replaceLocale('1주'),
                        gubun: '02',
                        handler: 'onBtn_Menu_Click',
                      },
                      {
                        text: replaceLocale('1개월'),
                        gubun: '03',
                        handler: 'onBtn_Menu_Click',
                      },
                      {
                        text: replaceLocale('1년'),
                        gubun: '04',
                        handler: 'onBtn_Menu_Click',
                      },
                      { xtype: 'menuseparator' },
                      { text: replaceLocale('직접입력') },
                      {
                        xtype: 'datefield',
                        itemId: 'df_Search01_FromDate',
                        emptyText: replaceLocale('From'),
                        value: Ext.Date.add(new Date(), Ext.Date.MONTH, -1),
                        width: 130,
                        padding: '5 0',
                      },
                      {
                        xtype: 'datefield',
                        itemId: 'df_Search01_ToDate',
                        emptyText: replaceLocale('To'),
                        value: new Date(),
                        width: 130,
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
                  text: replaceLocale('검색어'),
                  iconAlign: 'right',
                  // iconCls: 'x-fa fa-caret-down',
                  ui: 'btnCls_other3',
                  ytype: true,
                  menu: {
                    plain: true,
                    defaults: {
                      padding: '5 0 0 0',
                    },
                    items: [
                      {
                        xtype: 'textfield',
                        itemId: 'tf_RegEmp',
                        emptyText: replaceLocale('발행자'),
                        inputAttrTpl: "data-qtip='발행자'",
                        inputType: 'search',
                        enableKeyEvents: true,
                      },
                      {
                        xtype: 'textfield',
                        itemId: 'tf_EmpName',
                        emptyText: replaceLocale('사용자'),
                        inputAttrTpl: "data-qtip='사용자'",
                        inputType: 'search',
                        enableKeyEvents: true,
                      },
                      {
                        xtype: 'textfield',
                        itemId: 'tf_RegDept',
                        emptyText: replaceLocale('발행부서'),
                        inputAttrTpl: "data-qtip='발행부서'",
                        inputType: 'search',
                        enableKeyEvents: true,
                      },
                      {
                        xtype: 'textfield',
                        itemId: 'tf_EaExeID',
                        emptyText: replaceLocale('지출결의No'),
                        inputAttrTpl: "data-qtip='지출결의No'",
                        inputType: 'search',
                        enableKeyEvents: true,
                      },
                      {
                        xtype: 'textfield',
                        itemId: 'tf_DeptName',
                        emptyText: replaceLocale('사용부서'),
                        inputAttrTpl: "data-qtip='사용부서'",
                        inputType: 'search',
                        enableKeyEvents: true,
                      },
                      {
                        xtype: 'numberfield',
                        itemId: 'tf_Amt',
                        emptyText: replaceLocale('원화금액'),
                        inputAttrTpl: "data-qtip='원화금액'",
                        value: null,
                        format: '0,000',
                      },
                      {
                        xtype: 'textfield',
                        itemId: 'tf_CustomerName',
                        emptyText: replaceLocale('거래처명'),
                        inputAttrTpl: "data-qtip='거래처명'",
                        inputType: 'search',
                        enableKeyEvents: true,
                        hidden: true,
                      },
                      {
                        xtype: 'textfield',
                        itemId: 'tf_Bigo',
                        emptyText: replaceLocale('간략내용'),
                        inputAttrTpl: "data-qtip='간략내용'",
                        inputType: 'search',
                        enableKeyEvents: true,
                      },
                      {
                        xtype: 'textfield',
                        itemId: 'tf_Title',
                        emptyText: replaceLocale('제목'),
                        inputAttrTpl: "data-qtip='제목'",
                        inputType: 'search',
                        enableKeyEvents: true,
                      },
                      // {
                      //     xtype: 'radiogroup',
                      //     reference: 'rg_01',
                      //     emptyText: replaceLocale('폐기여부'), ///tfield_04 empName
                      //     inputAttrTpl: "data-qtip='폐기여부'",
                      //     inputType: 'search',
                      //     // labelAlign: 'right',
                      //     // labelWidth: 60,
                      //     // width: 280,
                      //     columns: 3,
                      //     vertical: true,
                      //     hidden: true,
                      //     items: [
                      //         { boxLabel: '<span style="color:blue;">일반</span>', name: 'rb_01', inputValue: '1', padding: 0, checked: true},
                      //         { boxLabel: '<span style="color:red;">폐기</span>', name: 'rb_01', inputValue: '2', padding: 0},
                      //         { boxLabel: '전체', name: 'rb_01', inputValue: '3', padding: 0},
                      //     ],
                      //     listeners: {
                      //         change: 'onchange'
                      //     }
                      // },
                      {
                        xtype: 'textfield',
                        itemId: 'tf_Cnt',
                        emptyText: replaceLocale('내용'),
                        inputAttrTpl: "data-qtip='내용'",
                        inputType: 'search',
                        enableKeyEvents: true,
                      },
                      {
                        xtype: 'textfield',
                        itemId: 'tf_Project',
                        emptyText: replaceLocale('프로젝트'),
                        inputAttrTpl: "data-qtip='프로젝트'",
                        inputType: 'search',
                        enableKeyEvents: true,
                      },
                      {
                        xtype: 'textfield',
                        itemId: 'tf_ActCode',
                        emptyText: replaceLocale('ACT_CODE'),
                        inputAttrTpl: "data-qtip='ACT_CODE'",
                        inputType: 'search',
                        enableKeyEvents: true,
                        hidden: true,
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
                  // iconCls: 'x-fa fa-caret-down',
                  ui: 'btnCls_other3',
                  menu: {
                    plain: true,
                    defaults: {
                      padding: '5 0 0 0',
                    },
                    items: [
                      {
                        xtype: 'tagfield',
                        itemId: 'tag_Factory',
                        emptyText: replaceLocale('사업장'),
                        autoEl: {
                          'data-qtip': '사업장',
                        },
                        queryMode: 'local',
                        displayField: 'CODE_NAME',
                        valueField: 'CODE_ID',
                        bind: {
                          store: '{Gsb_TCO101_Lv}',
                        },
                        editable: true,
                        forceSelection: true,
                        filterPickList: true,
                      },
                      {
                        xtype: 'tagfield',
                        itemId: 'tag_Authorization',
                        emptyText: replaceLocale('결재상태'),
                        queryMode: 'local',
                        displayField: 'CODE_NAME',
                        valueField: 'CODE_ID',
                        bind: {
                          store: '{tagStore_Authorization}',
                        },
                        editable: true,
                        forceSelection: true,
                        filterPickList: true,
                        value: '1,2',
                      },
                      {
                        xtype: 'tagfield',
                        itemId: 'tag_Gubun',
                        emptyText: replaceLocale('구분'),
                        autoEl: {
                          'data-qtip': '구분',
                        },
                        queryMode: 'local',
                        displayField: 'CODE_NAME',
                        valueField: 'CODE_ID',
                        bind: {
                          store: '{onGsb_TAT101_Lv}',
                        },
                        editable: true,
                        forceSelection: true,
                        filterPickList: true,
                        hidden: true,
                      },
                      //   {
                      //     xtype: 'menuseparator',
                      //   },
                      {
                        xtype: 'checkboxfield',
                        boxLabel:
                          '<span style="color:red">' +
                          replaceLocale('전표미작성') +
                          '</span>',
                        itemId: 'cbf_Skip',
                        hidden: true,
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
    },
  ],
  items: [
    {
      xtype: 'grid',
      title: replaceLocale('지출결의서 현황'),
      itemId: 'gridWAC411_01',
      flex: 1,
      bind: {
        store: '{storeWAC411_01}',
      },
      focusable: false,
      stateful: true,
      stateId:
        'WAC411_gridWAC411_01_V1' +
        window.sessionStorage.getItem('loginFlagUser'),
      //   features: [
      //     {
      //       ftype: 'grouping',
      //       collapsible: true,
      //       startCollapsed: false,
      //       // showSummaryRow: true,
      //       groupHeaderTpl:
      //         '<font style="font-weight:bold;color:#000;">{name}</font> ({children.length})',
      //       expandTip: replaceLocale('열기. CTRL + 클릭시 다른 모든 항목 닫힘'),
      //       collapseTip: replaceLocale('닫기. CTRL + 클릭시 다른 모든 항목 닫힘'),
      //     },
      //   ],
      tools: [
        {
          xtype: 'button',
          text: replaceLocale('지출결의 상세보기'),
          ui: 'btnCls_other2',
          hidden: true,
          handler: 'onDetailView',
        },
      ],
      features: [
        {
          ftype: 'summary',
          dock: 'top',
        },
      ],

      plugins: [
        {
          ptype: 'gridexporter',
        },
        {
          ptype: 'rowwidget',
          onWidgetAttach: 'onWidgetAttach',
          widget: {
            xtype: 'gridpanel',
            title: replaceLocale('지출결의 상세내역'),
            maxHeight: 300,
            columnLines: true,
            columns: [
              {
                xtype: 'rownumberer',
              },
              {
                xtype: 'datecolumn',
                text: replaceLocale('사용일자'),
                // cls: 'editColumnCls',
                dataIndex: 'USEDATE',
              },
              {
                text: replaceLocale('계정과목'),
                dataIndex: 'GROUP_ACT_NAME',
              },
              {
                text: replaceLocale('세부항목'),
                width: 200,
                // cls: 'editColumnCls',
                dataIndex: 'ACT_NAME',
                editor: {
                  xtype: 'textfield',
                  selectOnFocus: true,
                  allowBlank: false,
                  triggers: {
                    search: {
                      cls: 'x-form-search-trigger',
                      handler: 'onSearch_ACT_NAME',
                    },
                  },
                },
                renderer: function (value, meta, record) {
                  meta.tdAttr = `data-qtip="${record.get('ACT_DESC')}"`; // qtip 설정
                  return value;
                },
              },
              {
                xtype: 'numbercolumn',
                text: replaceLocale('원화금액'),
                dataIndex: 'AMOUNT',
                // cls: 'editColumnCls',
                editor: {
                  xtype: 'numberfield',
                  allowDecimals: false,
                },
              },
              {
                text: '외화<br>통화',
                width: 50,
                align: 'center',
                dataIndex: 'CURRENCY_CODE',
                // cls: 'editColumnCls',
                editor: {
                  xtype: 'combo',
                  queryMode: 'local',
                  displayField: 'CODE_NAME',
                  valueField: 'CODE_ID',
                  bind: {
                    store: '{cboStore_CURRENCY}',
                  },
                },
                renderer: 'onRenderer_CURRENCY_CODE',
              },
              {
                xtype: 'numbercolumn',
                text: replaceLocale('환율'),
                dataIndex: 'CURRENCY_RATE',
                // cls: 'editColumnCls',
              },
              {
                xtype: 'numbercolumn',
                text: replaceLocale('외화금액'),
                dataIndex: 'FOR_AMOUNT',
                // cls: 'editColumnCls',
              },
              {
                xtype: 'checkcolumn',
                text: '법인<br>카드',
                dataIndex: 'COPORATE_CARD_FLAG',
                disabled: true,
              },
              {
                text: replaceLocale('간략내용'),
                minWidth: 300,
                flex: 1,
                dataIndex: 'JUKYO',
                // cls: 'editColumnCls',
                editor: {
                  xtype: 'textfield',
                  selectOnFocus: true,
                },
              },
              {
                text: replaceLocale('사용자'),
                align: 'center',
                dataIndex: 'USE_EMP_NAME',
                // cls: 'editColumnCls',
                editor: {
                  xtype: 'textfield',
                  selectOnFocus: true,
                  allowBlank: false,
                  triggers: {
                    search: {
                      cls: 'x-form-search-trigger',
                      handler: 'onSearch_USE_EMP_NAME',
                    },
                  },
                },
              },
              {
                text: replaceLocale('사용부서'),
                align: 'center',
                dataIndex: 'USE_DEPT_NAME',
                // cls: 'editColumnCls',
                editor: {
                  xtype: 'textfield',
                  selectOnFocus: true,
                  allowBlank: false,
                  triggers: {
                    search: {
                      cls: 'x-form-search-trigger',
                      handler: 'onSearch_USE_DEPT_NAME',
                    },
                  },
                },
              },
              {
                text: replaceLocale('사업장'),
                align: 'center',
                dataIndex: 'PLANT_CODE',
                // cls: 'editColumnCls',
                editor: {
                  xtype: 'combo',
                  queryMode: 'local',
                  displayField: 'CODE_NAME',
                  valueField: 'CODE_ID',
                  bind: {
                    store: '{cboStore_PLANT}',
                  },
                },
                renderer: 'onRenderer_PLANT_CODE',
              },
            ],
          },
        },
      ],
      columns: [
        {
          xtype: 'rownumberer',
        },
        {
          text: replaceLocale('지출결의번호'),
          width: 110,
          dataIndex: 'PAYNO',
          align: 'center',
        },
        {
          xtype: 'datecolumn',
          text: replaceLocale('발행일'),
          dataIndex: 'REGDATE',
        },
        {
          text: replaceLocale('발행부서'),
          dataIndex: 'REGDEPT_NAME',
          align: 'center',
        },
        {
          text: replaceLocale('발행자'),
          dataIndex: 'REGMAN_NAME',
          align: 'center',
        },
        {
          text: replaceLocale('결재상태'),
          width: 70,
          align: 'center',
          dataIndex: 'STATUS_GBN_NAME',
          renderer: 'onRendererGbnName',
          filter: 'list',
        },
        {
          text: replaceLocale('지출요구'),
          columns: [
            {
              xtype: 'datecolumn',
              text: replaceLocale('지출요구일'),
              dataIndex: 'PAYDATE',
            },
            {
              xtype: 'numbercolumn',
              text: replaceLocale('지출요구금액'),
              dataIndex: 'PAYAMT',
              summaryType: 'sum',
            },
            {
              xtype: 'numbercolumn',
              text: replaceLocale('법인카드'),
              dataIndex: 'COPORATE_AMOUNT',
            },
            {
              xtype: 'numbercolumn',
              text: replaceLocale('법인제외'),
              dataIndex: 'NOTCOPORATE_AMOUNT',
            },
          ],
        },
        {
          text: '<i class="fas fa-paperclip"></i>',
          dataIndex: 'DOCU_CNT',
          width: 35,
          align: 'center',
          menuDisabled: true,
          renderer: function (value) {
            if (Number(value) > 0) {
              value = '<i class="fas fa-paperclip"></i>';
              return value;
            }
          },
        },
        {
          text: replaceLocale('제목'),
          minWidth: 300,
          flex: 1,
          dataIndex: 'TITLE_NAME',
          renderer: 'onRenderer_EA_TITLE',
        },
        {
          xtype: 'actioncolumn',
          text: replaceLocale('보기'),
          items: [
            {
              iconCls: 'x-fas fa-search',
              handler: 'onViewApp',
            },
          ],
        },
      ],
    },
  ],
});
