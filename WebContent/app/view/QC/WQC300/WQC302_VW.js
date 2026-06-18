/***************************************************************************
 * 프로그램명 : 품질관리>자재검사>수입검사등록
 * 파  일  명 : WQC302_VW.js
 * 작  성  자 : 박우재
 * 작  성  일 : 2025.01.10
 * 수정이력 
 *    1. 2025.01.10
 *       - 수정자   : 박우재
 *       - 수정내역 : 

 * 설      명 : 수입검사등록
 ***************************************************************************/

Ext.define('iPlusERP.view.WQC300.WQC302_VW', {
  extend: 'Ext.panel.Panel',
  xtype: 'WQC302_VW',

  controller: 'WQC302_CT',
  viewModel: {
    type: 'WQC302_ST',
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
              text: replaceLocale('가입고일'),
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
                    width: 130,
                  },
                  {
                    xtype: 'datefield',
                    itemId: 'df_Search01_ToDate',
                    emptyText: replaceLocale('To'),
                    width: 130,
                    value: new Date(),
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
              text: replaceLocale('발주일'),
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
                    //                    value: Ext.Date.add(new Date(), Ext.Date.MONTH, -1),
                    width: 130,
                  },
                  {
                    xtype: 'datefield',
                    itemId: 'df_Search02_ToDate',
                    emptyText: replaceLocale('To'),
                    width: 130,
                    //                    value: new Date(),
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
                    emptyText: '구매처통합검색',
                    autoEl: {
                      'data-qtip': '구매처통합검색',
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
                    emptyText: '발주번호',
                    autoEl: {
                      'data-qtip': '발주번호',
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
              emptyText: '품목명, 품목코드, 규격, 구매처, 발주번호',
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
        'WQC302_grid_01_V3' + window.sessionStorage.getItem('loginFlagUser'),
      columns: [
        {
          xtype: 'rownumberer',
        },
        {
          xtype: 'gridcolumn',
          dataIndex: 'INSPECT_STATUS',
          text: '상태',
          align: 'center',
          width: 80,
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
          hidden: true,
        },
        {
          xtype: 'gridcolumn',
          dataIndex: 'FAKE_INPUT_NO',
          text: '가입고번호',
          align: 'center',
          width: 140,
        },
        {
          xtype: 'datecolumn',
          dataIndex: 'FAKE_INPUT_DATE',
          text: '가입고일',
          align: 'center',
          width: 120,
          exportRenderer: true,
        },
        {
          xtype: 'gridcolumn',
          dataIndex: 'FAKE_OPMAN_NAME',
          text: '등록자',
          width: 80,
        },
        {
          xtype: 'gridcolumn',
          dataIndex: 'CUSTOMER_NAME',
          text: '구매처',
          width: gColdWidth_CustomerName,
        },
        {
          xtype: 'gridcolumn',
          dataIndex: 'MATERIAL_FLAG_NAME',
          text: '품목<br>계정',
          width: 70,
        },
        {
          xtype: 'gridcolumn',
          dataIndex: 'MATERIAL_CODE',
          text: '품목코드',
          align: 'center',
          width: gColdWidth_MaterialCode,
        },
        {
          xtype: 'gridcolumn',
          dataIndex: 'MATERIAL_NAME',
          text: '품목명',
          width: gColdWidth_MaterialName,
        },
        {
          xtype: 'gridcolumn',
          dataIndex: 'MATERIAL_SPEC',
          text: '규격',
          width: gColdWidth_MaterialSpec,
        },
        {
          xtype: 'gridcolumn',
          dataIndex: 'PART_NO',
          text: 'Part No',
          width: gColdWidth_PartNo,
          hidden: true,
        },
        {
          xtype: 'gridcolumn',
          dataIndex: 'MANUFACTORY_CUSTOMER_NAME',
          text: '제조업체',
          width: gColdWidth_Manufactory,
        },
        {
          xtype: 'gridcolumn',
          dataIndex: 'MANUFACTORY',
          text: '제조사',
          width: gColdWidth_Manufactory,
        },
        {
          xtype: 'gridcolumn',
          dataIndex: 'UNIT_NAME',
          text: '단위',
          align: 'center',
          width: gColdWidth_Unit,
        },
        {
          xtype: 'gridcolumn',
          dataIndex: 'CONTINUOUSELY_LOT_CNT',
          text: '연속<br>합격',
          align: 'center',
          width: 60,
        },
        {
          xtype: 'datecolumn',
          dataIndex: 'DELIVERY_DATE',
          text: '납기일',
          align: 'center',
          width: 120,
          exportRenderer: true,
          hidden: true,
        },
        {
          xtype: 'numbercolumn',
          dataIndex: 'ORDER_QTY',
          text: '발주량',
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
          xtype: 'numbercolumn',
          dataIndex: 'FAKE_INPUT_QTY',
          text: '가입고량',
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
          xtype: 'numbercolumn',
          dataIndex: 'INSPECT_END_QTY',
          text: '검사완료량',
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
          dataIndex: 'INSPECT_GD_QTY',
          text: '합격량',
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
          xtype: 'numbercolumn',
          dataIndex: 'INSPECT_NGD_QTY',
          text: '부적합량',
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
            metaData.style = 'font-weight:bold; color:red;';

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
          dataIndex: 'INSPECT_END_QTY',
          text: '입고량',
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
          xtype: 'gridcolumn',
          dataIndex: 'WAREHOUSE_NAME',
          text: '창고',
          width: 90,
        },
        {
          xtype: 'gridcolumn',
          dataIndex: 'WL_NAME',
          text: 'Location',
          width: 80,
        },
        {
          xtype: 'gridcolumn',
          dataIndex: 'SYSTEM_LOT_NO',
          text: 'Lot No',
          align: 'center',
          width: 80,
        },
        {
          xtype: 'gridcolumn',
          dataIndex: 'T_ITEM_CODE',
          text: '제품코드',
          align: 'center',
          width: 80,
        },
        {
          xtype: 'gridcolumn',
          dataIndex: 'T_ITEM_NAME',
          text: '제품명',
          width: 120,
        },
        {
          xtype: 'gridcolumn',
          dataIndex: 'BIGO',
          text: '비고',
          width: 100,
        },
        {
          xtype: 'datecolumn',
          dataIndex: 'ORDER_DATE',
          text: '발주일',
          align: 'center',
          width: 120,
          exportRenderer: true,
          hidden: true,
        },
        {
          xtype: 'gridcolumn',
          dataIndex: 'ORDER_NO',
          text: '발주번호',
          align: 'center',
          width: gColdWidth_MainKeyNo,
          hidden: true,
        },
        {
          xtype: 'gridcolumn',
          dataIndex: 'ORDER_EMP_NAME',
          text: '발주<br>등록자',
          width: 80,
          hidden: true,
        },
      ],
    },
    {
      xtype: 'panel',
      flex: 2,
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
              flex: 1.5,
              items: [
                {
                  xtype: 'container',
                  layout: {
                    type: 'hbox',
                    align: 'stretch',
                  },
                  flex: 3,
                  items: [
                    {
                      xtype: 'fieldset',
                      title:
                        '<span style="color:' +
                        gPointColor2 +
                        ';font-weight:bold;">자재 수입검사 등록</span>',
                      style: 'border:2px solid ' + gPointColor2,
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
                              name: 'FAKE_INPUT_NO',
                            },
                            {
                              xtype: 'textfield',
                              name: 'FAKE_INPUT_SEQNO',
                            },
                            {
                              xtype: 'textfield',
                              name: 'MATERIAL_CODE',
                            },
                            {
                              xtype: 'textfield',
                              name: 'CUSTOMER_CODE',
                            },
                            {
                              xtype: 'textfield',
                              name: 'T_ORDER_NO',
                            },
                            {
                              xtype: 'textfield',
                              name: 'T_ORDER_HISTNO',
                            },
                            {
                              xtype: 'textfield',
                              name: 'T_ORDER_SEQNO',
                            },
                            {
                              xtype: 'textfield',
                              name: 'T_ITEM_CODE',
                            },
                            {
                              xtype: 'textfield',
                              name: 'WAREHOUSE_CODE',
                            },
                            {
                              xtype: 'textfield',
                              name: 'USE_CODE',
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
                          //                                                    flex: 1,
                          fieldDefaults: {
                            labelWidth: 90,
                            labelAlign: 'right',
                            labelSeparator: ' ',
                          },
                          margin: '5',
                          items: [
                            {
                              xtype: 'textfield',
                              name: 'INSPECT_NO',
                              fieldLabel: '수입검사No',
                              width: 220,
                              margin: '0 2 0 0',
                              readOnly: true,
                              readOnlyCls: 'fieldReadOnlyCls',
                            },
                            {
                              xtype: 'textfield',
                              name: 'INSPECT_SEQNO',
                              width: 40,
                              readOnly: true,
                              readOnlyCls: 'fieldReadOnlyCls',
                            },
                            {
                              xtype: 'datefield',
                              name: 'INSPECT_DATE',
                              fieldLabel: '검사일',
                              value: new Date(),
                              width: 220,
                            },
                            {
                              xtype: 'textfield',
                              name: 'INSPECT_GD_SEQ',
                              fieldLabel: '연속합격',
                              readOnly: true,
                              readOnlyCls: 'fieldReadOnlyCls',
                              hidden: true,
                            },
                            {
                              xtype: 'displayfield',
                              value: '회',
                              hidden: true,
                            },
                          ],
                        },
                        {
                          xtype: 'fieldcontainer',
                          layout: 'hbox',
                          //                                                    flex: 1,
                          fieldDefaults: {
                            labelWidth: 90,
                            labelAlign: 'right',
                            labelSeparator: ' ',
                          },
                          margin: '5',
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
                          //                                                    flex: 1,
                          fieldDefaults: {
                            labelWidth: 90,
                            labelAlign: 'right',
                            labelSeparator: ' ',
                          },
                          margin: '5',
                          items: [
                            {
                              xtype: 'numberfield',
                              name: 'INSPECT_QTY',
                              fieldLabel: '모집단 수량',
                              decimalPrecision: 0,
                              fieldStyle: 'text-align:right;',
                              hideTrigger: true,
                              keyNavEnabled: false,
                              mouseWheelEnabled: false,
                              //                                                            readOnly: true,
                              readOnlyCls: 'fieldReadOnlyCls',
                            },
                            {
                              xtype: 'numberfield',
                              name: 'SAMPLE_QTY',
                              fieldLabel: '시료량',
                              decimalPrecision: 0,
                              value: 0,
                              fieldStyle: 'text-align:right;',
                              hideTrigger: true,
                              keyNavEnabled: false,
                              mouseWheelEnabled: false,
                              disabled: true,
                              width: 220,
                            },
                          ],
                        },
                        {
                          xtype: 'fieldcontainer',
                          layout: 'hbox',
                          //                                                    flex: 1,
                          margin: 0,
                          fieldDefaults: {
                            labelWidth: 90,
                            labelAlign: 'right',
                            labelSeparator: ' ',
                          },
                          margin: '5',
                          items: [
                            {
                              xtype: 'fieldcontainer',
                              layout: 'hbox',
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
                                  disabled: true,
                                  width: 220,
                                },
                              ],
                            },
                          ],
                        },
                        {
                          xtype: 'fieldcontainer',
                          layout: 'hbox',
                          //                                                    flex: 1,
                          margin: 0,
                          fieldDefaults: {
                            labelWidth: 90,
                            labelAlign: 'right',
                            labelSeparator: ' ',
                          },
                          margin: '0 5',
                          items: [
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
                              labelStyle: 'line-height: 40px; height: 40px;',
                            },
                            {
                              xtype: 'fieldcontainer',
                              layout: 'hbox',
                              itemId: 'RESULT_GBN_LABEL',
                              fieldLabel: '샘플검사결과',
                              labelWidth: 90,
                              labelAlign: 'right',
                              labelSeparator: ' ',
                              margin: '0 0 -55 0',
                              disabled: true,
                              labelStyle: 'line-height: 40px; height: 40px;',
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
                      title:
                        '<span style="color:' +
                        gPointColor2 +
                        ';font-weight:bold;">선택한 가입고건 검사실적</span>',
                      style: 'border:2px solid ' + gPointColor2,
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
                              name: 'FAKE_INPUT_QTY',
                              fieldLabel: '가입고량',
                              decimalPrecision: 0,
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
                              name: 'TOTAL_INSPECT_END_QTY',
                              fieldLabel: '총검사완료량',
                              decimalPrecision: 0,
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
                              name: 'TOTAL_GD_QTY',
                              fieldLabel: '총합격량',
                              decimalPrecision: 0,
                              value: 0,
                              fieldStyle:
                                'text-align:right;font-weight:bold;color:blue',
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
                              fieldLabel: '총부적합량',
                              decimalPrecision: 0,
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
                              name: 'TOTAL_INPUT_QTY',
                              fieldLabel: '총입고량',
                              decimalPrecision: 0,
                              value: 0,
                              fieldStyle: 'text-align:right;font-weight:bold;',
                              hideTrigger: true,
                              keyNavEnabled: false,
                              mouseWheelEnabled: false,
                              readOnly: true,
                              readOnlyCls: 'fieldReadOnlyCls',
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
                  title:
                    '<span style="color:red;font-weight:bold;">부적합시</span>',
                  style: 'border:2px solid ' + gPointColor2,
                  collapsible: true,
                  flex: 1,
                  layout: 'vbox',
                  margin: '0 5',
                  items: [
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
                          //                                                    value: "<span style='color:red;'>* 부적합처리 '특채' 처리시 부적합은 기록되며,<br>&nbsp;&nbsp;입고처리대상 입니다.<span>",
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
                  title: '검사항목별 검사결과 등록',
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
                        metaData.style = 'font-weight:bold; color:red;';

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
                            if (rec.get('INSPECT_NO')) {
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
                      renderer: function (
                        value,
                        meta,
                        record,
                        rowIndex,
                        colIndex,
                        store,
                        view
                      ) {
                        var currentDate = store
                          .getAt(rowIndex)
                          .get('INSPECT_NO');
                        var prevDate =
                          rowIndex > 0
                            ? store.getAt(rowIndex - 1).get('INSPECT_NO')
                            : null;

                        if (currentDate === prevDate) {
                          return ''; // 같은 날짜라면 빈 값을 반환
                        }

                        // 첫 행이거나 다른 날짜라면 표시
                        return '<b>' + value + '</b>';
                      },
                    },
                    //                                        {
                    //                                            xtype: 'gridcolumn',
                    //                                            dataIndex: 'SAMPLE_INSPECT_METHOD_NAME',
                    //                                            text: '샘플세부검사',
                    //                                            width: 100,
                    //                                            sortable: false,
                    //                                        },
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
                      dataIndex: 'SAMPLE_QTY',
                      text: '시료량',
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
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'INPUT_REQ_QTY',
                      text: '입고요청량',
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
                      xtype: 'gridcolumn',
                      dataIndex: 'ERROR_EXE_NAME',
                      text: '부적합처리',
                      width: 100,
                      sortable: false,
                    },
                    {
                      xtype: 'gridcolumn',
                      dataIndex: 'REUSE_SPECIAL_CONDITION_FLAG_NAME',
                      text: '특채조건여부',
                      width: 100,
                      sortable: false,
                    },
                    {
                      xtype: 'gridcolumn',
                      dataIndex: 'REUSE_SPECIAL_CONDITION_CONTENT_NAME',
                      text: '특채조건내용',
                      width: 100,
                      sortable: false,
                    },
                    {
                      xtype: 'gridcolumn',
                      dataIndex: 'INSPECT_NAME',
                      text: '검사항목',
                      width: 100,
                      sortable: false,
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'INSPECT_VALUE',
                      text: '검사량',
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
                      xtype: 'gridcolumn',
                      dataIndex: 'GD_FLAG',
                      text: '합격여부',
                      align: 'center',
                      width: 80,
                      sortable: false,
                      renderer: 'onRenderer_RESULT_GBN',
                      edit: null,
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
                      xtype: 'gridcolumn',
                      dataIndex: 'BIGO',
                      text: '부적합<br>상세내용',
                      width: 150,
                      sortable: false,
                      editor: {
                        xtype: 'textfield',
                      },
                      //                                            hidden: true,
                    },
                    //                                        {
                    //                                            xtype: 'actioncolumn',
                    //                                            text: '<font color="#FF006C">*</font>부적합<br> 사진',
                    //                                            align: 'center',
                    //                                            width: 50,
                    //                                            menuDisabled: true,
                    //                                            sortable: false,
                    //                                            items: [
                    //                                                {
                    //                                                    handler: 'onView_FixMaterialImage',
                    //                                                    getClass: function (v, meta, rec) {
                    //                                                        if (rec.get('INSPECT_NO')) {
                    //                                                            return 'x-fa fa-picture-o RowFontColor2';
                    //                                                        }
                    //                                                        return 'x-fa fa-picture-o';
                    //                                                    },
                    //                                                },
                    //                                            ],
                    //                                        },
                    //                                        {
                    //                                            xtype: 'gridcolumn',
                    //                                            dataIndex: 'FINAL_OPMAN_NAME',
                    //                                            text: '최종등록자',
                    //                                            align: 'center',
                    //                                            width: 100,
                    //                                            sortable: false,
                    //                                        },
                    //                                        {
                    //                                            xtype: 'datecolumn',
                    //                                            dataIndex: 'FINAL_OPTIME',
                    //                                            text: '최종등록일',
                    //                                            align: 'center',
                    //                                            width: 120,
                    //                                        },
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
                  title: '선택한 가입고건의 수입검사 기등록 내역',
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
                      text: '가입고일',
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
                      xtype: 'gridcolumn',
                      dataIndex: 'SAMPLE_INSPECT_METHOD_NAME',
                      text: '샘플세부검사',
                      width: 100,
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
                      dataIndex: 'SAMPLE_QTY',
                      text: '시료량',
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
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'INSPECT_VALUE',
                      text: '검사량',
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
                      xtype: 'gridcolumn',
                      dataIndex: 'ERROR_EXE_NAME',
                      text: '부적합처리',
                      width: 100,
                      sortable: false,
                    },
                    {
                      xtype: 'gridcolumn',
                      dataIndex: 'REUSE_SPECIAL_CONDITION_FLAG_NAME',
                      text: '특채조건여부',
                      width: 100,
                      sortable: false,
                    },
                    {
                      xtype: 'gridcolumn',
                      dataIndex: 'REUSE_SPECIAL_CONDITION_CONTENT_NAME',
                      text: '특채조건내용',
                      width: 100,
                      sortable: false,
                    },
                    {
                      xtype: 'gridcolumn',
                      dataIndex: 'FINAL_OPMAN_NAME',
                      text: '최종등록자',
                      align: 'center',
                      width: 100,
                      sortable: false,
                    },
                    {
                      xtype: 'datecolumn',
                      dataIndex: 'FINAL_OPTIME',
                      text: '최종등록일',
                      align: 'center',
                      width: 130,
                      format: 'Y/m/d H:i',
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'INPUT_REQ_QTY',
                      text: '입고량',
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
