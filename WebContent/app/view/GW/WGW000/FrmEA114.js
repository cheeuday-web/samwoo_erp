/***************************************************************************
 * 프로그램명 : 그룹웨어 > 결재문서 현황 > 지출 결의서 현황
 * 파  일  명 : FrmEA114
 * 작  성  자 : 김유진
 * 작  성  일 : 2023.07.17
 * 테  이  블 :
 * 참조 테이블:
 * 수정이력
 * 수  정  자 : 김기형
 * 수  정  일 : 2025.09.11
 * 설      명 : 지출 결의서 현황 view
 ***************************************************************************/
Ext.define('iPlusERP.view.WGW001.FrmEA114', {
  extend: 'Ext.panel.Panel',
  xtype: 'FrmEA114',

  controller: 'FrmEA114',
  viewModel: {
    type: 'FrmEA114',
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
  items: [
    {
      xtype: 'grid',
      title: replaceLocale('지출결의서 현황'),
      itemId: 'gridFrmEA11_01',
      flex: 1,
      bind: {
        store: '{storeFrmEA114_01}',
      },
      focusable: false,
      stateful: true,
      stateId:
        'FrmEA114_gridFrmEA11_01_V1' +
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
            selModel: 'cellmodel',
            columnLines: true,
            viewConfig: {
              loadMask: false,
              enableTextSelection: true,
              emptyText:
                '<center>' + replaceLocale('데이터가 없습니다.') + '</center>',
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
            listeners: {
              beforeedit: 'onBeforeEdit_TAT402',
              edit: 'onEdit_TAT402',
            },
            tbar: [
              {
                xtype: 'fieldset',
                title: replaceLocale('지출결의 관련 정보'),
                flex: 1,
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
                        xtype: 'numberfield',
                        name: 'PAYAMT_COPORATE',
                        itemId: 'txt_TOTAL_AMT_COPORATE',
                        fieldLabel: replaceLocale('지출요구액(법카제외)'),
                        labelWidth: 110,
                        readOnly: true,
                        readOnlyCls: 'fieldReadOnlyCls',
                        allowDecimals: false,
                      },
                      {
                        xtype: 'numberfield',
                        name: 'PAYAMT',
                        itemId: 'txt_TOTAL_AMT',
                        fieldLabel: replaceLocale('지출요구액(원화전체)'),
                        labelWidth: 110,
                        readOnly: true,
                        readOnlyCls: 'fieldReadOnlyCls',
                        allowDecimals: false,
                      },
                      {
                        xtype: 'numberfield',
                        name: 'PAYAMT_FOR',
                        itemId: 'txt_TOTAL_FOR_AMT',
                        fieldLabel: replaceLocale('외화금액(전체)'),
                        labelWidth: 110,
                        readOnly: true,
                        readOnlyCls: 'fieldReadOnlyCls',
                        allowDecimals: false,
                      },
                    ],
                  },
                ],
              },
            ],
            buttons: [
              '->',
              {
                xtype: 'button',
                itemId: 'onRegTAT402',
                text: replaceLocale('저장'),
                handler: 'onRegNestedGrid',
                hidden: true,
              },
              {
                xtype: 'button',
                itemId: 'onCloseNestedGrid',
                ui: 'btnCls_other5',
                text: replaceLocale('닫기'),
                handler: 'onCloseNestedGrid',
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
                hidden: true,
                listeners: {
                  beforecheckchange: function (
                    column,
                    rowIndex,
                    checked,
                    record,
                  ) {
                    var grid = column.up('grid');
                    var store = grid.getStore();

                    if (!record.get('PAYSEQ')) {
                      store.remove(record);
                    }
                  },
                },
              },
              {
                xtype: 'actioncolumn',
                text: replaceLocale('복사'),
                align: 'center',
                dataIndex: 'COPY',
                hidden: true,
                items: [
                  {
                    iconCls: 'far fa-plus-square',
                    handler: 'onCopy_Pay',
                  },
                ],
              },
              {
                xtype: 'datecolumn',
                text:
                  '<font color="#FF006C">*</font>' + replaceLocale('사용일자'),
                cls: 'editColumnCls',
                dataIndex: 'USEDATE',
              },
              {
                text: replaceLocale('계정과목'),
                dataIndex: 'GROUP_ACT_NAME',
              },
              {
                text:
                  '<font color="#FF006C">*</font>' + replaceLocale('세부항목'),
                width: 200,
                cls: 'editColumnCls',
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
                text:
                  '<font color="#FF006C">*</font>' + replaceLocale('원화금액'),
                dataIndex: 'AMOUNT',
                cls: 'editColumnCls',
                editor: {
                  xtype: 'numberfield',
                  allowDecimals: false,
                },
                // getEditor: function (record) {
                // 	if (record.get('ACT_CODE').trim() == '1113500') {
                // 		return Ext.create('Ext.grid.CellEditor', {
                // 			xtype: 'textfield',
                // 			selectOnFocus: true,
                // 			allowBlank: false,
                // 			triggers: {
                // 				search: {
                // 					cls: 'x-form-search-trigger',
                // 					handler: 'onSearch_AMOUNT'
                // 				}
                // 			}
                // 		});
                // 	} else {
                // 		return Ext.create('Ext.grid.CellEditor', {
                // 			xtype: 'numberfield',
                // 			allowDecimals: false
                // 		});
                // 	}
                // }
              },
              {
                text: '외화<br>통화',
                width: 50,
                align: 'center',
                dataIndex: 'CURRENCY_CODE',
                cls: 'editColumnCls',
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
                cls: 'editColumnCls',
              },
              {
                xtype: 'numbercolumn',
                text: replaceLocale('외화금액'),
                dataIndex: 'FOR_AMOUNT',
                cls: 'editColumnCls',
              },
              {
                xtype: 'checkcolumn',
                text: '법인<br>카드',
                dataIndex: 'COPORATE_CARD_FLAG',
                disabled: true,
                listeners: {
                  // beforecheckchange: 'onBeforeCheckChange_COPORATE_CARD_FLAG',
                  checkchange:
                    'onCalTAT402_AfterCheckChange_COPORATE_CARD_FLAG',
                },
              },
              {
                text: replaceLocale('간략내용'),
                width: 300,
                dataIndex: 'JUKYO',
                cls: 'editColumnCls',
                editor: {
                  xtype: 'textfield',
                  selectOnFocus: true,
                },
              },
              {
                text:
                  '<font color="#FF006C">*</font>' + replaceLocale('사용자'),
                align: 'center',
                dataIndex: 'USE_EMP_NAME',
                cls: 'editColumnCls',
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
                text:
                  '<font color="#FF006C">*</font>' + replaceLocale('사용부서'),
                align: 'center',
                dataIndex: 'USE_DEPT_NAME',
                cls: 'editColumnCls',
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
                text:
                  '<font color="#FF006C">*</font>' + replaceLocale('사업장'),
                align: 'center',
                dataIndex: 'PLANT_CODE',
                cls: 'editColumnCls',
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

      features: [
        {
          ftype: 'summary',
          dock: 'top',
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
              width: 120,
            },
            {
              xtype: 'numbercolumn',
              text: replaceLocale('법인카드'),
              dataIndex: 'COPORATE_AMOUNT',
              summaryType: 'sum',
              width: 120,
            },
            {
              xtype: 'numbercolumn',
              text: replaceLocale('법인제외'),
              dataIndex: 'NOTCOPORATE_AMOUNT',
              summaryType: 'sum',
              width: 120,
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
