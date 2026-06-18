Ext.define('iPlusERP.view.QC.WQC400.WQC401', {
  extend: 'Ext.panel.Panel',
  xtype: 'WQC401',

  controller: 'WQC401',
  viewModel: 'WQC401',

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
                  xtype: 'button',
                  itemId: 'btn_SearchDate01',
                  dfLink: 'df_Search01',
                  text: replaceLocale('작성일'),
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
                        emptyText: 'From',
                        value: Ext.Date.add(new Date(), Ext.Date.MONTH, -1),
                        width: 130,
                        allowBlank: false,
                        padding: '5 0',
                      },
                      {
                        xtype: 'datefield',
                        itemId: 'df_Search01_ToDate',
                        emptyText: 'To',
                        value: new Date(),
                        allowBlank: false,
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
                  itemId: 'btn_SearchDate02',
                  dfLink: 'df_Search02',
                  text: replaceLocale('발생일'),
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
                        itemId: 'df_Search02_FromDate',
                        emptyText: 'From',
                        width: 130,
                        padding: '5 0',
                      },
                      {
                        xtype: 'datefield',
                        itemId: 'df_Search02_ToDate',
                        emptyText: 'To',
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
                  ytype: true,
                  text: replaceLocale('검색어'),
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
                        xtype: 'textfield',
                        itemId: 'tf_EA_EXE_ID',
                        emptyText: replaceLocale('관리번호'),
                        inputAttrTpl: "data-qtip='관리번호'",
                        inputType: 'search',
                        enableKeyEvents: true,
                      },
                      {
                        xtype: 'textfield',
                        itemId: 'tf_CUSTOMER_NAME',
                        emptyText: replaceLocale('거래처'),
                        inputAttrTpl: "data-qtip='거래처'",
                        inputType: 'search',
                        enableKeyEvents: true,
                      },
                      {
                        xtype: 'textfield',
                        itemId: 'tf_MATERIAL_CODE',
                        emptyText: replaceLocale('품목코드'),
                        inputAttrTpl: "data-qtip='품목코드'",
                        inputType: 'search',
                        enableKeyEvents: true,
                      },
                      {
                        xtype: 'textfield',
                        itemId: 'tf_MATERIAL_NAME',
                        emptyText: replaceLocale('품목명'),
                        inputAttrTpl: "data-qtip='품목명'",
                        inputType: 'search',
                        enableKeyEvents: true,
                      },
                      {
                        xtype: 'textfield',
                        itemId: 'tf_REG_MAN_NAME',
                        emptyText: replaceLocale('작성자'),
                        inputAttrTpl: "data-qtip='작성자'",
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
                        itemId: 'cboPlant',
                        emptyText: replaceLocale('사업장'),
                        autoEl: {
                          'data-qtip': '사업장',
                        },
                        queryMode: 'local',
                        displayField: 'CODE_NAME',
                        valueField: 'CODE_ID',
                        bind: {
                          store: '{storeCombo_Plant}',
                        },
                        publishes: 'value',
                        forceSelection: true,
                        editable: true,
                      },
                      {
                        xtype: 'tagfield',
                        itemId: 'cboWorkGbn',
                        emptyText: replaceLocale('공정구분'),
                        autoEl: {
                          'data-qtip': '공정구분',
                        },
                        queryMode: 'local',
                        displayField: 'COL_NAME',
                        valueField: 'COL_SEQ',
                        bind: {
                          store: '{storeCombo_WorkGbn}',
                        },
                        publishes: 'value',
                        forceSelection: true,
                        editable: true,
                      },
                      {
                        xtype: 'combobox',
                        itemId: 'cboNGGbn',
                        emptyText: replaceLocale('부적합강도'),
                        queryMode: 'local',
                        displayField: 'CODE_NAME',
                        valueField: 'CODE_ID',
                        value: '2',
                        bind: {
                          store: '{storeCombo_NGGbn}',
                        },
                        forceSelection: true,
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
      xtype: 'gridpanel',
      // title: replaceLocale('시정조치 관리대장'),
      itemId: 'gridCorrective',
      bind: {
        store: '{gridStoreCorrective}',
      },
      flex: 1,
      columnLines: true,
      columnSortable: true,
      stateful: true,
      stateId:
        'WQC401_gridCorrective_V3' +
        window.sessionStorage.getItem('loginFlagUser'),
      plugins: [
        {
          ptype: 'cellediting',
          clicksToEdit: 1,
          listeners: {
            edit: function (editor, context, eOpts) {
              context.record.set('SELECT', context.record.dirty);
            },
          },
        },
        {
          ptype: 'gridexporter',
        },
      ],
      tbar: [
        {
          xtype: 'displayfield',
          value:
            '<i class="fas fa-info-circle"></i> ' +
            replaceLocale(
              '항목중 24HR, 7D, 13D, 30D, 완료통보, 고객종료는 "월/일" 또는 "N/A"로 입력해주세요.',
            ),
          fieldStyle: 'color:red',
        },
      ],
      columns: [
        {
          xtype: 'rownumberer',
        },
        {
          xtype: 'checkcolumn',
          text: replaceLocale('선택'),
          dataIndex: 'SELECT',
          locked: true,
        },
        {
          text: replaceLocale('관리번호'),
          locked: true,
          columns: [
            {
              dataIndex: 'EA_EXE_ID',
              text: replaceLocale('관리번호'),
              align: 'center',
              locked: true,
              width: 110,
            },
            {
              xtype: 'actioncolumn',
              text: replaceLocale('보기'),
              width: 70,
              locked: true,
              items: [
                {
                  iconCls: 'x-fas fa-search',
                  handler: 'onOpen_EA_EXE_ID',
                },
              ],
            },
          ],
        },
        {
          xtype: 'datecolumn',
          dataIndex: 'RECEIVE_DATE',
          text: replaceLocale('접수일'),
          locked: true,
          editor: null,
        },
        {
          dataIndex: 'PLANT_NAME',
          align: 'center',
          text: replaceLocale('사업장'),
          cls: 'editColumnCls',
          locked: true,
          sortable: true,
          editor: {
            xtype: 'textfield',
            fieldGubun: '132',
            fieldText: replaceLocale('사업장'),
            editable: false,
            triggers: {
              search: {
                cls: 'x-form-search-trigger',
                handler: 'onSearch_Common',
              },
            },
          },
        },
        {
          dataIndex: 'END_FLAG_NAME',
          align: 'center',
          cls: 'editColumnCls',
          text: replaceLocale('종결'),
          editor: {
            xtype: 'textfield',
            fieldGubun: '135',
            fieldText: replaceLocale('종결'),
            editable: false,
            triggers: {
              search: {
                cls: 'x-form-search-trigger',
                handler: 'onSearch_Common',
              },
            },
          },
        },
        {
          dataIndex: 'GBN_NAME',
          cls: 'editColumnCls',
          text: replaceLocale('공정명'),
          editor: {
            xtype: 'textfield',
            fieldText: replaceLocale('공정명'),
            editable: false,
            triggers: {
              search: {
                cls: 'x-form-search-trigger',
                handler: 'onSearch_GBN_NAME',
              },
            },
          },
        },
        {
          dataIndex: 'WEIGHT_FLAG',
          text: replaceLocale('부적합강도'),
        },
        {
          dataIndex: 'INCONGRUITY_FLAG_NAME',
          cls: 'editColumnCls',
          text: replaceLocale('부적합유형'),
          editor: {
            xtype: 'textfield',
            fieldGubun: '429',
            fieldText: replaceLocale('부적합유형'),
            editable: false,
            triggers: {
              search: {
                cls: 'x-form-search-trigger',
                handler: 'onSearch_Common',
              },
            },
          },
        },
        {
          dataIndex: 'CAUSE_FLAG_NAME',
          cls: 'editColumnCls',
          text: replaceLocale('원인유형'),
          editor: {
            xtype: 'textfield',
            fieldGubun: '430',
            fieldText: replaceLocale('원인유형'),
            editable: false,
            triggers: {
              search: {
                cls: 'x-form-search-trigger',
                handler: 'onSearch_Common',
              },
            },
          },
        },
        {
          xtype: 'datecolumn',
          dataIndex: 'REPORT_DATE',
          text: replaceLocale('발생일'),
          editor: null,
        },
        {
          dataIndex: 'REG_MAN_NAME',
          align: 'center',
          text: replaceLocale('작성자'),
        },
        {
          dataIndex: 'CUSTOMER_NAME',
          width: 200,
          text: replaceLocale('거래처'),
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
          dataIndex: 'ITEM_CODE',
          align: 'center',
          text: replaceLocale('품목코드'),
        },
        {
          dataIndex: 'MATERIAL_NAME',
          width: 200,
          text: replaceLocale('품목명'),
        },
        {
          dataIndex: 'MATERIAL_SPEC',
          width: 200,
          text: replaceLocale('규격'),
        },
        {
          xtype: 'numbercolumn',
          dataIndex: 'LOT_QTY',
          text: replaceLocale('수량'),
          editor: null,
        },
        {
          xtype: 'numbercolumn',
          dataIndex: 'NON_GOOD_QTY',
          text: replaceLocale('부적합수량'),
          editor: null,
        },
        {
          xtype: 'datecolumn',
          dataIndex: 'SETTLE_PLAN_DATE',
          cls: 'editColumnCls',
          text: replaceLocale('조치요구일'),
        },
        {
          dataIndex: 'EA_TITLE',
          text: replaceLocale('부적합내용'),
        },
        {
          dataIndex: 'SETTLE_MAN_NAME',
          align: 'center',
          cls: 'editColumnCls',
          text: replaceLocale('조치담당'),
          editor: {
            xtype: 'textfield',
            fieldText: replaceLocale('조치담당'),
            editable: false,
            triggers: {
              search: {
                cls: 'x-form-search-trigger',
                handler: 'onSearch_SETTLE_MAN_NAME',
              },
            },
          },
        },
        {
          xtype: 'datecolumn',
          dataIndex: 'AFTER_TWF_DATE',
          cls: 'editColumnCls',
          text: replaceLocale('조치통보일'),
        },
        {
          dataIndex: 'OCCURED_CNT',
          cls: 'editColumnCls',
          text: replaceLocale('발생원인'),
          renderer: function (value, meta) {
            if (value) {
              meta.tdAttr = 'data-qtip="' + value.replace(/"/g, '&quot;') + '"';
              //   meta.style = 'white-space: normal; word-wrap: break-word;';
            }
            return value;
          },
          editor: {},
        },
        {
          dataIndex: 'DEAL_WITH_CNT',
          cls: 'editColumnCls',
          text: replaceLocale('발생원인대책'),
          renderer: function (value, meta) {
            if (value) {
              meta.tdAttr = 'data-qtip="' + value.replace(/"/g, '&quot;') + '"';
              //   meta.style = 'white-space: normal; word-wrap: break-word;';
            }
            return value;
          },
          editor: {},
        },
        {
          text: replaceLocale('24HR'),
          columns: [
            {
              dataIndex: 'BLOCKADE_DATE',
              align: 'center',
              cls: 'editColumnCls',
              text: replaceLocale('봉쇄조치'),
              editor: {},
            },
          ],
        },
        {
          text: replaceLocale('7D'),
          columns: [
            {
              dataIndex: 'INVESTIGATE_DATE',
              align: 'center',
              cls: 'editColumnCls',
              text: replaceLocale('원인조사'),
              editor: {},
            },
          ],
        },
        {
          text: replaceLocale('14D'),
          columns: [
            {
              dataIndex: 'DEAL_WITH_DATE',
              align: 'center',
              cls: 'editColumnCls',
              text: replaceLocale('대책실시'),
              editor: {},
            },
            {
              dataIndex: 'ERROR_BLOCKING_DATE',
              align: 'center',
              cls: 'editColumnCls',
              text: replaceLocale('에러방지'),
              editor: {},
            },
            {
              dataIndex: 'DOCU_WRIGHTING_DATE',
              align: 'center',
              cls: 'editColumnCls',
              text: replaceLocale('문서반영'),
              editor: {},
            },
          ],
        },
        {
          text: replaceLocale('30D'),
          columns: [
            {
              dataIndex: 'LP_AUDIT_DATE',
              align: 'center',
              cls: 'editColumnCls',
              text: replaceLocale('Lp-Audit'),
              renderer: function (value, meta) {
                if (value) {
                  meta.tdAttr =
                    'data-qtip="' + value.replace(/"/g, '&quot;') + '"';
                  //   meta.style = 'white-space: normal; word-wrap: break-word;';
                }
                return value;
              },
              editor: {},
            },
            {
              dataIndex: 'VALIDATE_DATE',
              align: 'center',
              cls: 'editColumnCls',
              text: replaceLocale('유효성확인'),
              editor: {},
            },
            {
              dataIndex: 'STUDY_DATE',
              align: 'center',
              cls: 'editColumnCls',
              text: replaceLocale('교육'),
              editor: {},
            },
          ],
        },
        {
          dataIndex: 'NOTIFY_DATE',
          align: 'center',
          cls: 'editColumnCls',
          text: replaceLocale('완료통보'),
          editor: {},
        },
        {
          dataIndex: 'CUSTOMER_END_DATE',
          align: 'center',
          cls: 'editColumnCls',
          text: replaceLocale('고객종료'),
          editor: {},
        },
        {
          xtype: 'numbercolumn',
          dataIndex: 'F_COST_AMT',
          cls: 'editColumnCls',
          text: replaceLocale('F-Cost(원)'),
        },
        {
          dataIndex: 'REQ_ANSWER_STATUS_NAME_SCM',
          cls: 'editColumnCls',
          text: replaceLocale('대책서상태'),
          editor: {
            xtype: 'textfield',
            fieldGubun: '136',
            fieldText: replaceLocale('대책서상태'),
            editable: false,
            triggers: {
              search: {
                cls: 'x-form-search-trigger',
                handler: 'onSearch_Common',
              },
            },
          },
        },
        {
          xtype: 'datecolumn',
          dataIndex: 'ANSWER_TIME_SCM',
          format: 'Y/m/d H:i',
          text: replaceLocale('답변일시'),
          editor: null,
        },
        {
          dataIndex: 'ANSWER_CHARGE_SCM',
          text: replaceLocale('답변자'),
        },
        {
          dataIndex: 'ANSWER_CHARGE_LEVEL_SCM',
          text: replaceLocale('직급'),
        },
        {
          dataIndex: 'ANSWER_DEPT_SCM',
          text: replaceLocale('부서'),
        },
        {
          dataIndex: 'ANSWER_CNT_SCM',
          text: replaceLocale('답변내용'),
        },
        {
          dataIndex: 'CHANGE_NAME',
          align: 'center',
          text: replaceLocale('최종등록자'),
        },
        {
          xtype: 'datecolumn',
          dataIndex: 'OPTIME2',
          format: 'Y/m/d H:i',
          text: replaceLocale('최종등록일시'),
          editor: null,
        },
      ],
    },
  ],
});
