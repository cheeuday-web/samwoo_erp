/***************************************************************************
 * 프로그램명 : 품질관리>제품검사>제품검사등록
 * 파  일  명 : WQC202_VW.js
 * 작  성  자 : 박우재
 * 작  성  일 : 2024.11.20
 * 수정이력 
 *    1. 2024.11.20
 *       - 수정자   : 박우재
 *       - 수정내역 : 

 * 설      명 : 제품검사등록
 ***************************************************************************/

Ext.define('iPlusERP.view.WQC200.WQC202_VW', {
  extend: 'Ext.panel.Panel',
  xtype: 'WQC202_VW',

  controller: 'WQC202_CT',
  viewModel: {
    type: 'WQC202_ST',
  },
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
      title: replaceLocale('상세검색'),
      flex: 1,
      layout: {
        type: 'vbox',
        align: 'stretch',
      },
      defaults: {
        anchor: '100%',
        flex: 1,
        fieldDefaults: {
          labelSeparator: '',
        },
      },
      collapsible: true,
      items: [
        {
          xtype: 'fieldcontainer',
          layout: 'hbox',
          defaults: {
            margin: '0 5 0 0',
          },
          items: [
            {
              xtype: 'button',
              itemId: 'btn_SearchDate01',
              dfLink: 'df_Search01',
              text: replaceLocale('검사의뢰일'),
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
                    padding: '5 0',
                    value: Ext.Date.add(new Date(), Ext.Date.MONTH, -1),
                    //                                        value: '20230801',
                    width: 130,
                  },
                  {
                    xtype: 'datefield',
                    itemId: 'df_Search01_ToDate',
                    emptyText: replaceLocale('To'),
                    width: 130,
                    value: new Date(),
                    //                                        value: '20230901',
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
              text: replaceLocale('납기일'),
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
                    emptyText: replaceLocale('From'),
                    padding: '5 0',
                    // value: Ext.Date.add(new Date(), Ext.Date.MONTH, -1),
                    //                                        value: '20230801',
                    width: 130,
                  },
                  {
                    xtype: 'datefield',
                    itemId: 'df_Search02_ToDate',
                    emptyText: replaceLocale('To'),
                    width: 130,
                    // value: new Date(),
                    //                                        value: '20230901',
                  },
                  {
                    xtype: 'button',
                    itemId: 'btn_Apply2',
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
                    itemId: 'serchCustName',
                    emptyText: '거래처통합검색',
                    autoEl: {
                      'data-qtip': '거래처통합검색',
                    },
                    enableKeyEvents: true,
                  },
                  {
                    xtype: 'textfield',
                    itemId: 'SearchItem',
                    emptyText: '품목통합검색',
                    autoEl: {
                      'data-qtip': '품목통합검색',
                    },
                    enableKeyEvents: true,
                  },
                  //                    				{xtype: 'menuseparator'},
                  {
                    xtype: 'textfield',
                    itemId: 'serchOrderNo',
                    emptyText: '수주번호',
                    autoEl: {
                      'data-qtip': '수주번호',
                    },
                    enableKeyEvents: true,
                  },
                  {
                    xtype: 'textfield',
                    itemId: 'SearchMaterialCode',
                    emptyText: '공정생산품코드',
                    autoEl: {
                      'data-qtip': '공정생산품코드',
                    },
                    enableKeyEvents: true,
                  },
                  {
                    xtype: 'textfield',
                    itemId: 'SearchMaterialName',
                    emptyText: '공정생산품명',
                    autoEl: {
                      'data-qtip': '공정생산품명',
                    },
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
              ytype: true,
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
                  //                                    {
                  //                                        xtype: 'combobox',
                  //                                        itemId: 'cboFactory',
                  //                                        emptyText: '사업장',
                  //                                        autoEl: {
                  //                                            'data-qtip': '사업장',
                  //                                        },
                  //                                        queryMode: 'local',
                  //                                        displayField: 'CODE_NAME',
                  //                                        valueField: 'CODE_ID',
                  //                                        bind: {
                  //                                            store: '{storeCombo_Factory}',
                  //                                        },
                  //                                        forceSelection: true,
                  //                                    },
                  {
                    xtype: 'combobox',
                    itemId: 'cboState',
                    emptyText: '진행상태',
                    autoEl: {
                      'data-qtip': '진행상태',
                    },
                    queryMode: 'local',
                    displayField: 'CODE_NAME',
                    valueField: 'CODE_ID',
                    bind: {
                      store: '{storeCombo_StateGbn}',
                    },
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
            {
              xtype: 'tbspacer',
              flex: 1,
            },
            {
              xtype: 'textfield',
              itemId: 'tf_Search',
              fieldLabel: '통합검색',
              emptyText:
                '품목명, 품목코드, 규격, 거래처, 수주번호, 공정생산품명, 공정생산품코드',
              flex: 2,
              inputType: 'search',
              checkChangeBuffer: 300,
              enableKeyEvents: true,
            },
          ],
        },
      ],
    },
  ],
  items: [
    {
      xtype: 'gridpanel',
      itemId: 'grid_01',
      flex: 1,
      bind: {
        store: '{gridStore_01}',
      },
      stateful: true,
      stateId:
        'WQC202_grid_01_V1' + window.sessionStorage.getItem('loginFlagUser'),
      // features: [
      //   {
      //     ftype: 'summary',
      //     dock: 'top',
      //   },
      // ],
      columns: [
        {
          xtype: 'rownumberer',
          summaryType: 'sum',
          summaryRenderer: function (value, summaryData, dataIndex, metaData) {
            return '합계';
          },
        },
        {
          xtype: 'gridcolumn',
          dataIndex: 'ORDER_NO',
          text: '수주번호',
          align: 'center',
          width: 120,
          // renderer: 'renderRowSpan',
        },
        {
          xtype: 'gridcolumn',
          dataIndex: 'ORDER_GEN_GBN',
          text: '구분1',
          align: 'center',
          width: 70,
        },
        {
          xtype: 'gridcolumn',
          dataIndex: 'ORDER_GBN_NAME',
          text: '구분2',
          align: 'center',
          width: 70,
        },
        {
          xtype: 'gridcolumn',
          dataIndex: 'STATUS_GBN_NAME',
          text: '상태',
          align: 'center',
          width: 60,
          menuDisabled: true,
          draggable: false,
          exportRenderer: function (value, metaData) {
            if (value == '0') {
              return '미완료';
            } else if (value == '1') {
              return '완료';
            } else {
              return '';
            }
          },
          renderer: function (value, meta, record) {
            if (value == '0') {
              meta.tdStyle = 'border:1px solid red;color:red;';
              value = '미완료';
            } else if (value == '1') {
              meta.tdStyle =
                'background-color:#03CF5D;border:1px solid #03CF5D;color:#fff;';
              value = '완료';
            }
            return value;
          },
        },
        {
          xtype: 'datecolumn',
          dataIndex: 'ORDER_DATE',
          text: '수주일',
          align: 'center',
          width: 120,
          exportRenderer: true,
        },
        {
          xtype: 'gridcolumn',
          dataIndex: 'SALE_OVERSEA_NAME',
          text: '국내<br>수출',
          align: 'center',
          width: 50,
        },
        {
          xtype: 'gridcolumn',
          dataIndex: 'CUSTOMER_NAME',
          text: '거래처',
          width: gColdWidth_CustomerName,
        },
        {
          xtype: 'gridcolumn',
          dataIndex: 'ITEM_CODE',
          text: '품목코드',
          align: 'center',
          width: gColdWidth_MaterialCode,
        },
        {
          xtype: 'gridcolumn',
          dataIndex: 'ITEM_NAME',
          text: '품목명',
          width: gColdWidth_MaterialName,
        },
        {
          xtype: 'gridcolumn',
          dataIndex: 'ITEM_SPEC',
          text: '규격',
          width: gColdWidth_MaterialSpec,
        },
        {
          xtype: 'checkcolumn',
          dataIndex: 'DIVIDED',
          text: 'K/D',
          width: 50,
          sortable: false,
          disabled: true,
        },
        {
          xtype: 'numbercolumn',
          dataIndex: 'ORDER_QTY',
          text: '수주량',
          width: 80,
          format: '0,000.0',
          exportRenderer: function (value) {
            return Math.round(value)
              .toFixed(1)
              .toString()
              .replace(/\B(?=(\d{3})+(?!\d))/g, ',');
          },
          renderer: function (
            value,
            metaData,
            record,
            rowIdx,
            colIdx,
            store,
            view
          ) {
            metaData.style = 'font-weight:bold;';

            if (!value || parseInt(value) == 0) {
              return '';
            }

            return Math.round(value)
              .toFixed(1)
              .toString()
              .replace(/\B(?=(\d{3})+(?!\d))/g, ',');
          },
        },
        {
          xtype: 'datecolumn',
          dataIndex: 'DELIVERY_DATE',
          text: '납기일',
          align: 'center',
          width: 120,
          exportRenderer: true,
        },
        {
          xtype: 'numbercolumn',
          dataIndex: 'PROD_PLAN_QTY',
          text: '생산계획량',
          width: 100,
          format: '0,000.0',
          exportRenderer: function (value) {
            return Math.round(value)
              .toFixed(1)
              .toString()
              .replace(/\B(?=(\d{3})+(?!\d))/g, ',');
          },
          renderer: function (
            value,
            metaData,
            record,
            rowIdx,
            colIdx,
            store,
            view
          ) {
            metaData.style = 'font-weight:bold;';

            if (!value || parseInt(value) == 0) {
              return '';
            }

            return Math.round(value)
              .toFixed(1)
              .toString()
              .replace(/\B(?=(\d{3})+(?!\d))/g, ',');
          },
        },
        {
          xtype: 'numbercolumn',
          dataIndex: 'CHANGE_CNT',
          text: '변경<br>차수',
          width: 80,
          format: '0,000.0',
          exportRenderer: function (value) {
            return Math.round(value)
              .toFixed(1)
              .toString()
              .replace(/\B(?=(\d{3})+(?!\d))/g, ',');
          },
          renderer: function (
            value,
            metaData,
            record,
            rowIdx,
            colIdx,
            store,
            view
          ) {
            metaData.style = 'font-weight:bold; color:blue;';

            if (!value || parseInt(value) == 0) {
              return '';
            }

            return Math.round(value)
              .toFixed(1)
              .toString()
              .replace(/\B(?=(\d{3})+(?!\d))/g, ',');
          },
        },
        {
          xtype: 'gridcolumn',
          //                    dataIndex: 'BIGO1',
          text: '주문<br>개요',
          align: 'center',
          width: 50,
        },
        {
          xtype: 'gridcolumn',
          dataIndex: 'BOX_METHOD',
          text: '포장<br>방법',
          width: 50,
        },
        {
          xtype: 'gridcolumn',
          dataIndex: 'BIGO1',
          text: '비고',
          width: 90,
        },
        {
          xtype: 'gridcolumn',
          dataIndex: 'WORK_SEQ',
          text: '공정<br>순서',
          align: 'center',
          width: 80,
        },
        {
          xtype: 'gridcolumn',
          dataIndex: 'WORK_NAME',
          text: '공정명',
          width: 80,
        },
        {
          xtype: 'gridcolumn',
          dataIndex: 'MATERIAL_CODE',
          text: '품목코드',
          align: 'center',
          width: 80,
        },
        {
          xtype: 'gridcolumn',
          dataIndex: 'MATERIAL_NAME',
          text: '공정<br>생산품명',
          width: 120,
        },
        {
          xtype: 'gridcolumn',
          dataIndex: 'MATERIAL_SPEC',
          text: '규격',
          align: 'center',
          width: 80,
        },
        {
          xtype: 'numbercolumn',
          dataIndex: 'PROD_QTY',
          text: '생산실적량',
          width: 100,
          summaryType: 'sum',
        },
        {
          xtype: 'datecolumn',
          dataIndex: 'INSPECT_REQ_DATE',
          text: '검사<br>의뢰일',
          align: 'center',
          width: 120,
        },
        {
          xtype: 'checkcolumn',
          dataIndex: 'OUT_SOURCING_FLAG',
          text: '외주<br>공정',
          width: 50,
          sortable: false,
          disabled: true,
        },
        {
          xtype: 'checkcolumn',
          dataIndex: 'LAST_WORK_FLAG',
          text: '최종<br>공정',
          width: 50,
          sortable: false,
          disabled: true,
        },
        {
          xtype: 'gridcolumn',
          dataIndex: 'REMARK',
          text: '참조사항<br>(생산)',
          align: 'center',
          width: 150,
          sortable: false,
        },
      ],
    },
    {
      xtype: 'panel',
      flex: 1.5,
      scrollable: true,
      layout: {
        type: 'hbox',
        align: 'stretch',
      },
      items: [
        {
          xtype: 'panel',
          flex: 1,
          scrollable: true,
          layout: {
            type: 'vbox',
            align: 'stretch',
          },
          items: [
            {
              xtype: 'form',
              itemId: 'form_01',
              layout: {
                type: 'vbox',
                align: 'stretch',
              },
              items: [
                {
                  xtype: 'container',
                  layout: {
                    type: 'hbox',
                    align: 'stretch',
                  },
                  items: [
                    {
                      xtype: 'fieldset',
                      title: '공정검사 등록',
                      //   style: 'border:2px solid ' + gPointColor2,
                      collapsible: true,
                      flex: 2,
                      layout: 'vbox',
                      margin: '0 5',
                      items: [
                        {
                          xtype: 'fieldcontainer',
                          hidden: true,
                          items: [
                            {
                              xtype: 'textfield',
                              name: 'FACTORY_CODE',
                            },
                            {
                              xtype: 'textfield',
                              name: 'ORDER_NO',
                            },
                            {
                              xtype: 'textfield',
                              name: 'ORDER_HISTNO',
                            },
                            {
                              xtype: 'textfield',
                              name: 'ORDER_SEQNO',
                            },
                            {
                              xtype: 'textfield',
                              name: 'MODULE_REG_SEQ',
                            },
                            {
                              xtype: 'textfield',
                              name: 'PROD_RESULT_SEQ',
                            },
                            {
                              xtype: 'textfield',
                              name: 'INSPECT_REG_SEQ',
                            },
                            {
                              xtype: 'textfield',
                              name: 'MATERIAL_CODE',
                            },
                            {
                              xtype: 'textfield',
                              name: 'INSPECT_END_QTY',
                            },
                            {
                              xtype: 'textfield',
                              name: 'BIGO',
                            },
                            {
                              xtype: 'textfield',
                              name: 'ETC_QTY',
                            },
                            //                                        {
                            //                                            xtype: 'textfield',
                            //                                            name: 'INSPECT_DATE',
                            //                                        },
                            {
                              xtype: 'textfield',
                              name: 'INPUT_REQ_DATE',
                            },
                            {
                              xtype: 'textfield',
                              name: 'INPUT_DATE',
                            },
                            {
                              xtype: 'textfield',
                              name: 'INPUT_MAN_CODE',
                            },
                            {
                              xtype: 'textfield',
                              name: 'INPUT_QTY',
                            },
                            {
                              xtype: 'textfield',
                              name: 'WAREHOUSE_CODE',
                            },
                            // {
                            //     xtype: 'textfield',
                            //     name: 'REUSE_SPECIAL_CONDITION_FLAG',
                            // },
                            // {
                            //     xtype: 'textfield',
                            //     name: 'REUSE_SPECIAL_CONDITION_CONTENT',
                            // },
                            {
                              xtype: 'textfield',
                              name: 'INSPECT_METHOD_FLAG',
                            },
                            {
                              xtype: 'textfield',
                              name: 'PLANT_CODE',
                            },
                            {
                              xtype: 'textfield',
                              name: 'OPMAN_CODE',
                            },
                            {
                              xtype: 'textfield',
                              name: 'IUD',
                            },
                          ],
                        },
                        {
                          xtype: 'fieldcontainer',
                          layout: 'hbox',
                          flex: 1,
                          fieldDefaults: {
                            labelWidth: 90,
                            labelAlign: 'right',
                            labelSeparator: ' ',
                          },
                          items: [
                            {
                              xtype: 'textfield',
                              name: 'INSPECT_NO',
                              //                                            name: 'ORDER_NO',
                              fieldLabel: '등록순번',
                              width: 265,
                              margin: '0 2 0 0',
                              readOnly: true,
                              readOnlyCls: 'fieldReadOnlyCls',
                            },
                            {
                              xtype: 'textfield',
                              name: 'INSPECT_SEQNO',
                              //                                            name: 'VIEW_SEQ',
                              width: 40,
                              readOnly: true,
                              readOnlyCls: 'fieldReadOnlyCls',
                              hidden: true,
                            },
                            {
                              xtype: 'datefield',
                              name: 'INSPECT_DATE',
                              fieldLabel: '검사일',
                              value: new Date(),
                              width: 220,
                            },
                            // {
                            //     xtype: 'textfield',
                            //     name: 'INSPECT_GD_SEQ',
                            //     fieldLabel: '연속합격',
                            //     readOnly: true,
                            //     readOnlyCls: 'fieldReadOnlyCls',
                            // },
                            // {
                            //     xtype: 'displayfield',
                            //     value: '회',
                            // },
                          ],
                        },
                        {
                          xtype: 'fieldcontainer',
                          layout: 'hbox',
                          fieldDefaults: {
                            labelWidth: 90,
                            labelAlign: 'right',
                            labelSeparator: ' ',
                          },
                          items: [
                            {
                              xtype: 'radiogroup',
                              name: 'INSPECT_METHOD',
                              fieldLabel: '검사방법',
                              items: [
                                {
                                  boxLabel: '전수검사',
                                  name: 'METHOD',
                                  checked: true,
                                  inputValue: '0',
                                  width: 90,
                                  listeners: { change: 'onChange_radioGroup' },
                                },
                                {
                                  boxLabel: '샘플검사',
                                  name: 'METHOD',
                                  inputValue: '1',
                                  width: 90,
                                  listeners: { change: 'onChange_radioGroup' },
                                },
                                {
                                  boxLabel: '무검사',
                                  name: 'METHOD',
                                  inputValue: '2',
                                  width: 90,
                                  listeners: { change: 'onChange_radioGroup' },
                                },
                              ],
                            },
                          ],
                        },
                        {
                          xtype: 'fieldcontainer',
                          layout: 'hbox',
                          flex: 1,
                          fieldDefaults: {
                            labelWidth: 90,
                            labelAlign: 'right',
                            labelSeparator: ' ',
                          },
                          items: [
                            {
                              xtype: 'numberfield',
                              name: 'INSPECT_QTY',
                              fieldLabel: '모집단 수량',
                              decimalPrecision: 0,
                              fieldStyle: 'text-align:right;',
                              readOnlyCls: 'fieldReadOnlyCls',
                            },
                            {
                              xtype: 'numberfield',
                              name: 'SAMPLE_QTY',
                              fieldLabel: '시료량',
                              decimalPrecision: 0,
                              value: 0,
                              fieldStyle: 'text-align:right;',
                              selectOnFocus: true,
                              width: 220,
                            },
                            {
                              xtype: 'combobox',
                              name: 'SAMPLE_INSPECT_METHOD',
                              fieldLabel: '시료검사방법',
                              queryMode: 'local',
                              displayField: 'CODE_NAME',
                              valueField: 'CODE_ID',
                              bind: {
                                store: '{storeCombo_SampleMethod}',
                              },
                              renderer: function (
                                value,
                                metaData,
                                record,
                                rowIdx,
                                colIdx,
                                store,
                                view
                              ) {
                                var rec;

                                if (value) {
                                  rec = store.findRecord('CODE_ID', value);
                                  if (rec) {
                                    return rec.get('CODE_NAME');
                                  }
                                }
                              },
                              editable: false,
                              //                                                            disabled: true,
                              hidden: true,
                            },
                          ],
                        },
                        {
                          xtype: 'fieldcontainer',
                          layout: 'hbox',
                          margin: 0,
                          fieldDefaults: {
                            labelWidth: 90,
                            labelAlign: 'right',
                            labelSeparator: ' ',
                          },
                          items: [
                            {
                              xtype: 'fieldcontainer',
                              layout: 'vbox',
                              margin: 0,
                              fieldDefaulst: {
                                labelWidth: 90,
                                labelAlign: 'right',
                                labelSeparator: ' ',
                              },
                              items: [
                                {
                                  xtype: 'numberfield',
                                  itemId: 'GD_QTY',
                                  name: 'GD_QTY',
                                  fieldLabel: '양품량',
                                  decimalPrecision: 0,
                                  value: 0,
                                  fieldStyle: 'text-align:right;color:blue;',
                                  hideTrigger: true,
                                  keyNavEnabled: false,
                                  mouseWheelEnabled: false,
                                  enabledKeyEvents: true,
                                  disabled: true,
                                },
                                {
                                  xtype: 'numberfield',
                                  itemId: 'NGD_QTY',
                                  name: 'NGD_QTY',
                                  fieldLabel: '불량량',
                                  decimalPrecision: 0,
                                  value: 0,
                                  fieldStyle: 'text-align:right;color:red;',
                                  hideTrigger: true,
                                  keyNavEnabled: false,
                                  mouseWheelEnabled: false,
                                  enabledKeyEvents: true,
                                  disabled: true,
                                },
                              ],
                            },
                            {
                              xtype: 'fieldcontainer',
                              layout: 'hbox',
                              itemId: 'RESULT_GBN_LABEL',
                              fieldLabel: '샘플검사결과',
                              labelWidth: 90,
                              labelAlign: 'right',
                              labelSeparator: ' ',
                              margin: '0 5 0 0',
                              disabled: true,
                              items: [
                                {
                                  xtype: 'segmentedbutton',
                                  itemId: 'RESULT_GBN',
                                  items: [
                                    {
                                      text: '합격',
                                      itemId: 'RESULT_GBN_01',
                                      value: '1',
                                      scale: 'medium',
                                      cls: 'sample_btn_good',
                                    },
                                    {
                                      text: '불합격',
                                      itemId: 'RESULT_GBN_02',
                                      value: '0',
                                      scale: 'medium',
                                      cls: 'sample_btn_bad',
                                    },
                                  ],
                                  disabled: true,
                                  listeners: {
                                    toggle: 'onToggle',
                                  },
                                },
                              ],
                            },
                          ],
                        },
                      ],
                    },
                    {
                      xtype: 'fieldset',
                      title: '선택한 공정 검사실적 집계',
                      collapsible: true,
                      flex: 1,
                      layout: 'hbox',
                      margin: '0 5',
                      items: [
                        {
                          xtype: 'fieldcontainer',
                          layout: 'vbox',
                          fieldDefaults: {
                            labelWidth: 90,
                            labelAlign: 'right',
                            labelSeparator: ' ',
                          },
                          items: [
                            {
                              xtype: 'numberfield',
                              name: 'PROD_QTY',
                              fieldLabel: '검사의뢰량',
                              decimalPrecision: 1,
                              value: 0,
                              fieldStyle: 'text-align:right;font-weight:bold;',
                              hideTrigger: true,
                              keyNavEnabled: false,
                              mouseWheelEnabled: false,
                              readOnly: true,
                              readOnlyCls: 'fieldReadOnlyCls',
                              width: 220,
                            },
                            {
                              xtype: 'numberfield',
                              name: 'TOTAL_GD_QTY',
                              fieldLabel: '기합격량',
                              decimalPrecision: 1,
                              value: 0,
                              fieldStyle:
                                'text-align:right;font-weight:bold;color:blue;',
                              hideTrigger: true,
                              keyNavEnabled: false,
                              mouseWheelEnabled: false,
                              readOnly: true,
                              readOnlyCls: 'fieldReadOnlyCls',
                              width: 220,
                            },
                            {
                              xtype: 'numberfield',
                              name: 'TOTAL_NGD_QTY',
                              fieldLabel: '기부적합량',
                              decimalPrecision: 1,
                              value: 0,
                              fieldStyle:
                                'text-align:right;font-weight:bold;color:red;',
                              hideTrigger: true,
                              keyNavEnabled: false,
                              mouseWheelEnabled: false,
                              readOnly: true,
                              readOnlyCls: 'fieldReadOnlyCls',
                              width: 220,
                            },
                            {
                              xtype: 'numberfield',
                              name: 'TOTAL_INSPECT_QTY',
                              fieldLabel: '기 총검사완료량',
                              decimalPrecision: 1,
                              value: 0,
                              fieldStyle:
                                'text-align:right;font-weight:bold;color:blue;',
                              hideTrigger: true,
                              keyNavEnabled: false,
                              mouseWheelEnabled: false,
                              readOnly: true,
                              readOnlyCls: 'fieldReadOnlyCls',
                              width: 220,
                            },
                            {
                              xtype: 'numberfield',
                              name: 'TOTAL_INPUT_QTY',
                              fieldLabel: '총입고량',
                              decimalPrecision: 1,
                              value: 0,
                              fieldStyle: 'text-align:right;font-weight:bold;',
                              hideTrigger: true,
                              keyNavEnabled: false,
                              mouseWheelEnabled: false,
                              readOnly: true,
                              readOnlyCls: 'fieldReadOnlyCls',
                              hidden: true,
                              width: 220,
                            },
                          ],
                        },
                      ],
                    },
                  ],
                },
                {
                  xtype: 'fieldset',
                  title: '부적합시',
                  //   style: 'border:2px solid ' + gPointColor2,
                  collapsible: true,
                  flex: 1,
                  layout: 'vbox',
                  margin: '0 5 10 0',
                  items: [
                    {
                      xtype: 'fieldcontainer',
                      layout: 'hbox',
                      fieldDefaults: {
                        labelWidth: 90,
                        labelAlign: 'right',
                        labelSeparator: ' ',
                      },
                      margin: '0 5 5 0',
                      items: [
                        {
                          xtype: 'combobox',
                          name: 'ERROR_EXE_CODE',
                          fieldLabel:
                            '<span style="color:red;font-weight:bold;">부적합처리</span>',
                          queryMode: 'local',
                          displayField: 'CODE_NAME',
                          valueField: 'CODE_ID',
                          bind: {
                            store: '{storeCombo_ErrorExe}',
                          },
                          renderer: function (
                            value,
                            metaData,
                            record,
                            rowIdx,
                            colIdx,
                            store,
                            view
                          ) {
                            var rec;

                            if (value) {
                              rec = store.findRecord('CODE_ID', value);
                              if (rec) {
                                return rec.get('CODE_NAME');
                              }
                            }
                          },
                          editable: false,
                          disabled: true,
                          triggers: {
                            clear: {
                              cls: 'x-form-clear-trigger',
                              hidden: true,
                              hideOnReadOnly: false,
                              handler: 'onClearTriggerClick',
                            },
                          },
                          width: 230,
                        },
                        {
                          xtype: 'combobox',
                          name: 'REUSE_SPECIAL_CONDITION_FLAG',
                          fieldLabel: '특채조건여부',
                          queryMode: 'local',
                          displayField: 'CODE_NAME',
                          valueField: 'CODE_ID',
                          bind: {
                            store: '{storeCombo_ReuseFlag}',
                          },
                          renderer: function (
                            value,
                            metaData,
                            record,
                            rowIdx,
                            colIdx,
                            store,
                            view
                          ) {
                            var rec;

                            if (value) {
                              rec = store.findRecord('CODE_ID', value);
                              if (rec) {
                                return rec.get('CODE_NAME');
                              }
                            }
                          },
                          disabled: true,
                          width: 230,
                        },
                        {
                          xtype: 'combobox',
                          name: 'REUSE_SPECIAL_CONDITION_CONTENT',
                          fieldLabel: '특채조건내용',
                          queryMode: 'local',
                          displayField: 'CODE_NAME',
                          valueField: 'CODE_ID',
                          bind: {
                            store: '{storeCombo_ReuseContent}',
                          },
                          renderer: function (
                            value,
                            metaData,
                            record,
                            rowIdx,
                            colIdx,
                            store,
                            view
                          ) {
                            var rec;

                            if (value) {
                              rec = store.findRecord('CODE_ID', value);
                              if (rec) {
                                return rec.get('CODE_NAME');
                              }
                            }
                          },
                          disabled: true,
                          width: 230,
                        },
                      ],
                    },
                    {
                      xtype: 'fieldcontainer',
                      layout: 'hbox',
                      fieldDefaults: {
                        labelWidth: 90,
                        labelAlign: 'right',
                        labelSeparator: ' ',
                      },
                      margin: '0 5 5 0',
                      items: [
                        {
                          xtype: 'displayfield',
                          value:
                            "<span style='color:red;'>* 부적합처리 '특채' 처리시 부적합은 기록되며, 입고처리대상 입니다.<span>",
                          // value: "<span style='color:red;'>* 부적합처리 '특채' 처리시 부적합은 기록되며,<br>&nbsp;&nbsp;입고처리대상 입니다.<span>",
                        },
                      ],
                    },
                  ],
                },
              ],
            },
            {
              xtype: 'panel',
              flex: 1,
              layout: {
                type: 'hbox',
                align: 'stretch',
              },
              items: [
                {
                  xtype: 'gridpanel',
                  itemId: 'grid_02',
                  title: '선택한 공정의 검사등록 내역',
                  flex: 1,
                  margin: '0 5 0 0',
                  bind: {
                    store: '{gridStore_02}',
                  },
                  viewConfig: {
                    emptyText: '<center>데이터가 없습니다.</center>',
                    stripeRows: true,
                    enableTextSelection: true,
                    getRowClass: function (record) {
                      return 'boldText2';
                    },
                  },
                  plugins: [
                    {
                      ptype: 'cellediting',
                      clicksToEdit: 1,
                    },
                  ],
                  tools: [
                    {
                      xtype: 'button',
                      text: '검사항목 기준 설정',
                      handler: 'onOpenWindow',
                      // hidden: true,
                    },
                  ],
                  columns: [
                    {
                      xtype: 'rownumberer',
                    },
                    {
                      xtype: 'checkcolumn',
                      dataIndex: 'SELECT_FLAG',
                      text: '선택',
                      width: 50,
                      sortable: false,
                    },
                    {
                      xtype: 'gridcolumn',
                      dataIndex: 'INSPECT_NAME',
                      text: '검사항목',
                      align: 'center',
                      width: 80,
                      sortable: false,
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'INSPECT_VALUE',
                      text: '<font color="#FF006C">*</font>검사량',
                      width: 80,
                      format: '0,000.0',
                      sortable: false,
                      renderer: function (
                        value,
                        metaData,
                        record,
                        rowIdx,
                        colIdx,
                        store,
                        view
                      ) {
                        metaData.style = 'font-weight:bold;';

                        return Math.round(value)
                          .toFixed(1)
                          .toString()
                          .replace(/\B(?=(\d{3})+(?!\d))/g, ',');
                      },
                      editor: {
                        xtype: 'numberfield',
                        decimalPrecision: 1,
                        fieldStyle: 'text-align:right;',
                        hideTrigger: true,
                        keyNavEnabled: false,
                        mouseWheelEnabled: false,
                      },
                    },
                    {
                      xtype: 'gridcolumn',
                      dataIndex: 'GD_FLAG',
                      text: '<font color="#FF006C">*</font>합격여부',
                      align: 'center',
                      width: 80,
                      sortable: false,
                      renderer: 'onRenderer_RESULT_GBN',
                      editor: {
                        xtype: 'combobox',
                        itemId: 'EDIT_RESULT_GBN',
                        queryMode: 'local',
                        displayField: 'CODE_NAME',
                        valueField: 'CODE_ID',
                        bind: {
                          store: '{storeCombo_ResultGbn}',
                        },
                        editable: false,
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'FLAW_QTY',
                      text: '부적합량',
                      width: 80,
                      renderer: function (
                        value,
                        metaData,
                        record,
                        rowIdx,
                        colIdx,
                        store,
                        view
                      ) {
                        metaData.style = 'font-weight:bold; color:red;';
                        return Ext.util.Format.number(value, '#,##0.###');
                      },
                      editor: {
                        xtype: 'numberfield',
                        decimalPrecision: 1,
                        fieldStyle: 'text-align:right;',
                      },
                    },
                    {
                      xtype: 'gridcolumn',
                      dataIndex: 'BIGO',
                      text: '<font color="#FF006C">*</font>부적합 상세내용',
                      flex: 1,
                      sortable: false,
                      editor: {
                        xtype: 'textfield',
                      },
                    },
                    {
                      xtype: 'actioncolumn',
                      text:
                        "<span style='color:red;font-weight:bold' data-qtip='Required'>*</span>" +
                        '부적합 사진',
                      //                                            text: '<font color="#FF006C">*</font>' + '부적합 사진',
                      align: 'center',
                      width: 150,
                      menuDisabled: true,
                      sortable: false,
                      items: [
                        {
                          handler: 'onView_FixMaterialImage',
                          getClass: function (v, meta, rec) {
                            if (rec.get('INSPECT_REG_SEQ')) {
                              return 'fa fa-image action-icon';
                            }
                            return 'fa fa-ban action-icon';
                          },
                          tooltip: '사진 보기',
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
          xtype: 'panel',
          flex: 1,
          scrollable: true,
          layout: {
            type: 'vbox',
            align: 'stretch',
          },
          items: [
            {
              xtype: 'panel',
              flex: 1,
              scrollable: true,
              layout: {
                type: 'vbox',
                align: 'stretch',
              },
              items: [
                {
                  xtype: 'gridpanel',
                  itemId: 'grid_03',
                  title: '부적합 발생 이력 조회',
                  flex: 1,
                  margin: '0 0 0 5',
                  bind: {
                    store: '{gridStore_03}',
                  },
                  viewConfig: {
                    emptyText: '<center>데이터가 없습니다.</center>',
                    stripeRows: true,
                    enableTextSelection: true,
                    getRowClass: function (record) {
                      return 'boldText2';
                    },
                  },
                  columns: [
                    {
                      xtype: 'rownumberer',
                    },
                    {
                      xtype: 'datecolumn',
                      dataIndex: 'INSPECT_DATE',
                      text: '검사일',
                      align: 'center',
                      width: 120,
                    },
                    {
                      xtype: 'gridcolumn',
                      dataIndex: 'INSPECT_METHOD',
                      text: '검사방법',
                      align: 'center',
                      width: 80,
                      sortable: false,
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'INSPECT_QTY',
                      text: '모집단수량',
                      width: 100,
                      format: '0,000.0',
                      sortable: false,
                      renderer: function (
                        value,
                        metaData,
                        record,
                        rowIdx,
                        colIdx,
                        store,
                        view
                      ) {
                        metaData.style = 'font-weight:bold;';

                        return Math.round(value)
                          .toFixed(1)
                          .toString()
                          .replace(/\B(?=(\d{3})+(?!\d))/g, ',');
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'GD_QTY',
                      text: '양품량',
                      width: 80,
                      format: '0,000.0',
                      sortable: false,
                      renderer: function (
                        value,
                        metaData,
                        record,
                        rowIdx,
                        colIdx,
                        store,
                        view
                      ) {
                        metaData.style = 'font-weight:bold;color:blue;';

                        return Math.round(value)
                          .toFixed(1)
                          .toString()
                          .replace(/\B(?=(\d{3})+(?!\d))/g, ',');
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'NGD_QTY',
                      text: '불량량',
                      width: 80,
                      format: '0,000.0',
                      sortable: false,
                      renderer: function (
                        value,
                        metaData,
                        record,
                        rowIdx,
                        colIdx,
                        store,
                        view
                      ) {
                        metaData.style = 'font-weight:bold;color:red;';

                        return Math.round(value)
                          .toFixed(1)
                          .toString()
                          .replace(/\B(?=(\d{3})+(?!\d))/g, ',');
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'INPUT_REQ_QTY',
                      text: '입고요청량',
                      renderer: function (
                        value,
                        metaData,
                        record,
                        rowIdx,
                        colIdx,
                        store,
                        view
                      ) {
                        metaData.style = 'font-weight:bold;';

                        return Math.round(value)
                          .toFixed(1)
                          .toString()
                          .replace(/\B(?=(\d{3})+(?!\d))/g, ',');
                      },
                    },
                    {
                      xtype: 'gridcolumn',
                      dataIndex: 'ERROR_EXE_NAME',
                      text: '부적합처리',
                    },
                    {
                      xtype: 'gridcolumn',
                      dataIndex: 'REUSE_FLAG_NAME',
                      text: '특채조건여부',
                    },
                    {
                      xtype: 'gridcolumn',
                      dataIndex: 'REUSE_CONTENT',
                      text: '특채조건내용',
                    },
                    {
                      xtype: 'gridcolumn',
                      dataIndex: 'CHANGE_MAN_NAME',
                      text: '최종등록자',
                      align: 'center',
                    },
                    {
                      xtype: 'datecolumn',
                      dataIndex: 'OPTIME',
                      text: '최종등록일시',
                      align: 'center',
                      width: 130,
                      format: 'Y/m/d H:i',
                    },
                  ],
                },
              ],
            },
            {
              xtype: 'panel',
              flex: 1,
              scrollable: true,
              layout: {
                type: 'vbox',
                align: 'stretch',
              },
              items: [
                {
                  xtype: 'gridpanel',
                  itemId: 'grid_04',
                  title: '선택한 공정의 검사등록 내역',
                  flex: 1,
                  margin: '0 0 0 5',
                  bind: {
                    store: '{gridStore_04}',
                  },
                  viewConfig: {
                    emptyText: '<center>데이터가 없습니다.</center>',
                    stripeRows: true,
                    enableTextSelection: true,
                    getRowClass: function (record) {
                      return 'boldText2';
                    },
                  },
                  columns: [
                    {
                      xtype: 'rownumberer',
                    },
                    {
                      xtype: 'datecolumn',
                      dataIndex: 'INSPECT_DATE',
                      text: '검사일',
                      align: 'center',
                      width: 120,
                      //                                    format: 'Y-m-d',
                    },
                    {
                      xtype: 'gridcolumn',
                      dataIndex: 'INSPECT_METHOD',
                      text: '검사방법',
                      align: 'center',
                      width: 80,
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'INSPECT_QTY',
                      text: '모집단수량',
                      width: 100,
                      renderer: function (
                        value,
                        metaData,
                        record,
                        rowIdx,
                        colIdx,
                        store,
                        view
                      ) {
                        metaData.style = 'font-weight:bold;';

                        return Math.round(value)
                          .toFixed(1)
                          .toString()
                          .replace(/\B(?=(\d{3})+(?!\d))/g, ',');
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'GD_QTY',
                      text: '양품량',
                      width: 80,
                      renderer: function (
                        value,
                        metaData,
                        record,
                        rowIdx,
                        colIdx,
                        store,
                        view
                      ) {
                        metaData.style = 'font-weight:bold;color:blue;';

                        return Math.round(value)
                          .toFixed(1)
                          .toString()
                          .replace(/\B(?=(\d{3})+(?!\d))/g, ',');
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'NGD_QTY',
                      text: '불량량',
                      width: 80,
                      renderer: function (
                        value,
                        metaData,
                        record,
                        rowIdx,
                        colIdx,
                        store,
                        view
                      ) {
                        metaData.style = 'font-weight:bold;color:red;';

                        return Math.round(value)
                          .toFixed(1)
                          .toString()
                          .replace(/\B(?=(\d{3})+(?!\d))/g, ',');
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'SAMPLE_QTY',
                      text: '시료량',
                      width: 80,
                      renderer: function (
                        value,
                        metaData,
                        record,
                        rowIdx,
                        colIdx,
                        store,
                        view
                      ) {
                        metaData.style = 'font-weight:bold;';

                        return Math.round(value)
                          .toFixed(1)
                          .toString()
                          .replace(/\B(?=(\d{3})+(?!\d))/g, ',');
                      },
                      hidden: true,
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'INPUT_REQ_QTY',
                      text: '입고요청량',
                      renderer: function (
                        value,
                        metaData,
                        record,
                        rowIdx,
                        colIdx,
                        store,
                        view
                      ) {
                        metaData.style = 'font-weight:bold;';

                        return Math.round(value)
                          .toFixed(1)
                          .toString()
                          .replace(/\B(?=(\d{3})+(?!\d))/g, ',');
                      },
                    },
                    {
                      xtype: 'gridcolumn',
                      dataIndex: 'ERROR_EXE_NAME',
                      text: '부적합처리',
                    },
                    {
                      xtype: 'gridcolumn',
                      dataIndex: 'REUSE_FLAG_NAME',
                      text: '특채조건여부',
                    },
                    {
                      xtype: 'gridcolumn',
                      dataIndex: 'REUSE_CONTENT',
                      text: '특채조건내용',
                    },
                    {
                      xtype: 'gridcolumn',
                      dataIndex: 'CHANGE_MAN_NAME',
                      text: '최종등록자',
                    },
                    {
                      xtype: 'datecolumn',
                      dataIndex: 'OPTIME',
                      text: '최종등록일시',
                      align: 'center',
                      width: 130,
                      format: 'Y/m/d H:i',
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'INPUT_QTY',
                      text: '입고량',
                      renderer: function (
                        value,
                        metaData,
                        record,
                        rowIdx,
                        colIdx,
                        store,
                        view
                      ) {
                        metaData.style = 'font-weight:bold;';

                        return Math.round(value)
                          .toFixed(1)
                          .toString()
                          .replace(/\B(?=(\d{3})+(?!\d))/g, ',');
                      },
                    },
                    {
                      xtype: 'gridcolumn',
                      dataIndex: 'ORDER_HISTNO',
                      text: 'ORDER_HISTNO',
                      width: 120,
                      sortable: false,
                    },
                    {
                      xtype: 'gridcolumn',
                      dataIndex: 'ORDER_SEQNO',
                      text: 'ORDER_SEQNO',
                      width: 120,
                      sortable: false,
                    },
                    {
                      xtype: 'gridcolumn',
                      dataIndex: 'MODULE_REG_SEQ',
                      text: 'MODULE_REG_SEQ',
                      width: 120,
                      sortable: false,
                    },
                    {
                      xtype: 'gridcolumn',
                      dataIndex: 'PROD_RESULT_SEQ',
                      text: 'PROD_RESULT_SEQ',
                      width: 120,
                      sortable: false,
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
