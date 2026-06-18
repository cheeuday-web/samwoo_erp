/***************************************************************************
 * 프로그램명 : 품질관리>출하검사>출하검사등록
 * 파  일  명 : WQC321_VW.js
 * 작  성  자 : 박우재
 * 작  성  일 : 2024.12.12
 * 수정이력 
 *    1. 2024.12.12
 *       - 수정자   : 박우재
 *       - 수정내역 : 

 * 설      명 : 출하검사등록
 ***************************************************************************/

Ext.define('iPlusERP.view.WQC320.WQC321_VW', {
  extend: 'Ext.panel.Panel',
  xtype: 'WQC321_VW',

  controller: 'WQC321_CT',
  viewModel: {
    type: 'WQC321_ST',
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
              text: replaceLocale('출고요청일'),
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
                  {
                    xtype: 'tagfield',
                    itemId: 'cboOrderGbn2',
                    emptyText: '수주구분',
                    autoEl: {
                      'data-qtip': replaceLocale('수주구분'),
                    },
                    queryMode: 'local',
                    displayField: 'CODE_NAME',
                    valueField: 'CODE_ID',
                    bind: {
                      store: '{cboStoreOrderGbn}',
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
              emptyText: '품목명, 품목코드, 규격, 거래처, 수주번호',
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
        'WQC321_grid_01_V1' + window.sessionStorage.getItem('loginFlagUser'),
      columns: [
        {
          xtype: 'rownumberer',
        },
        {
          xtype: 'gridcolumn',
          dataIndex: 'PACKING_NO',
          text: 'Packing번호',
          align: 'center',
          width: 120,
          // renderer: 'renderRowSpan',
        },
        {
          xtype: 'datecolumn',
          dataIndex: 'PACKING_DATE',
          text: 'Packing일',
          align: 'center',
          width: 100,
        },
        {
          xtype: 'gridcolumn',
          dataIndex: 'SHIP_ORDER_NO',
          text: '출고의뢰번호',
          align: 'center',
          width: 100,
        },
        {
          xtype: 'gridcolumn',
          dataIndex: 'ORDER_NO',
          text: '수주번호',
          align: 'center',
          width: 100,
        },
        {
          xtype: 'gridcolumn',
          dataIndex: 'ORDER_GBN_NAME',
          text: '구분',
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
          dataIndex: 'CUST_ORDER_NO',
          text: '고객발주<br>번호',
          align: 'center',
          width: 100,
        },
        {
          xtype: 'gridcolumn',
          dataIndex: 'CUSTOMER_NAME',
          text: '거래처',
          width: gColdWidth_CustomerName,
        },
        {
          xtype: 'gridcolumn',
          dataIndex: 'CONSIGNEE_NAME',
          text: 'Consingee',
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
          xtype: 'checkcolumn',
          dataIndex: 'INTER_LOCK_FLAG',
          text: 'K/D',
          width: 50,
          sortable: false,
        },
        {
          xtype: 'gridcolumn',
          dataIndex: 'INTER_LOCK_FLAG_NAME',
          text: 'K/D정보',
          width: 70,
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
            view,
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
          dataIndex: 'PACKING_QTY',
          text: 'Packing<br>수량',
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
            view,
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
          dataIndex: 'BOX_QTY',
          text: 'BOX 수량',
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
            view,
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
          width: gColdWidth_Date,
          exportRenderer: true,
        },
        {
          xtype: 'gridcolumn',
          dataIndex: 'REMARK',
          text: 'REMARK',
          width: 90,
        },
        {
          xtype: 'gridcolumn',
          dataIndex: 'BIGO',
          text: '참조사항',
          width: 150,
        },
        {
          xtype: 'gridcolumn',
          dataIndex: 'PLANT_NAME',
          text: '사업장',
          align: 'center',
          width: 150,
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
                      title:
                        '<span style="color:' +
                        gPointColor2 +
                        ';font-weight:bold;">제품 출하검사 등록</span>',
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
                              name: 'ITEM_CODE',
                            },
                            {
                              xtype: 'textfield',
                              name: 'CUSTOMER_CODE',
                            },
                            {
                              xtype: 'textfield',
                              name: 'PACKING_NO',
                            },
                            {
                              xtype: 'textfield',
                              name: 'PACKING_SEQNO',
                            },
                            {
                              xtype: 'textfield',
                              name: 'PLANT_CODE',
                            },
                            {
                              xtype: 'textfield',
                              name: 'SHIP_ORDER_NO',
                            },
                            {
                              xtype: 'textfield',
                              name: 'SHIP_ORDER_SEQNO',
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
                              fieldLabel: '출하검사No',
                              width: 225,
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
                              //                                                            hidden: true,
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
                              //                                                            disabled: true,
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
                                view,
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
                      title:
                        '<span style="color:' +
                        gPointColor2 +
                        ';font-weight:bold;">선택한 가입고건 검사실적 집계</span>',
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
                              name: 'PACKING_QTY',
                              fieldLabel: 'Packing량',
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
                              name: 'TOTAL_INSPECT_END_QTY',
                              fieldLabel: '총검사완료량',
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
                              name: 'TOTAL_GD_QTY',
                              fieldLabel: '총합격량',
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
                              fieldLabel: '총부적합량',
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
                              name: 'TOTAL_SHIPPING_QTY',
                              fieldLabel: '총출하량',
                              decimalPrecision: 1,
                              value: 0,
                              fieldStyle: 'text-align:right;font-weight:bold;',
                              hideTrigger: true,
                              keyNavEnabled: false,
                              mouseWheelEnabled: false,
                              readOnly: true,
                              readOnlyCls: 'fieldReadOnlyCls',
                              //                                                            hidden: true,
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
                            view,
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
                            view,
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
                            view,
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
                          hidden: true,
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
                  title: '선택한 제품출하 검사등록 내역',
                  flex: 1.5,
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
                  //                                    tools: [
                  //                                        {
                  //                                            xtype: 'button',
                  //                                            text: '검사항목 기준 설정',
                  //                                            handler: 'onOpenWindow',
                  //                                        },
                  //                                    ],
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
                      format: '0,000',
                      sortable: false,
                      renderer: function (
                        value,
                        metaData,
                        record,
                        rowIdx,
                        colIdx,
                        store,
                        view,
                      ) {
                        metaData.style = 'font-weight:bold;';

                        return value;
                      },
                      editor: {
                        xtype: 'numberfield',
                        decimalPrecision: 0,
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
                      format: '0,000',
                      sortable: false,
                      renderer: function (
                        value,
                        metaData,
                        record,
                        rowIdx,
                        colIdx,
                        store,
                        view,
                      ) {
                        metaData.style = 'font-weight:bold; color:red;';

                        return value;
                      },
                      editor: {
                        xtype: 'numberfield',
                        decimalPrecision: 0,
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
                      width: 150,
                      sortable: false,
                      editor: {
                        xtype: 'textfield',
                      },
                    },
                    {
                      xtype: 'actioncolumn',
                      text: '<font color="#FF006C">*</font>부적합 사진',
                      align: 'center',
                      flex: 1,
                      menuDisabled: true,
                      sortable: false,
                      items: [
                        {
                          handler: 'onView_FixMaterialImage',
                          getClass: function (v, meta, rec) {
                            if (rec.get('INSPECT_NO')) {
                              return 'x-fa fa-picture-o RowFontColor2';
                            }
                            return 'x-fa fa-picture-o';
                          },
                        },
                      ],
                      hidden: true,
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
                  flex: 1.5,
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
                        view,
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
                        view,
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
                        view,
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
                        view,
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
                        view,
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
                      dataIndex: 'REUSE_FLAG_NAME',
                      text: '특채조건여부',
                      width: 100,
                      sortable: false,
                    },
                    {
                      xtype: 'gridcolumn',
                      dataIndex: 'REUSE_CONTENT',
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
                        view,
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
                        view,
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
                  title: '선택한 제품출하 검사처리 내역',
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
                        view,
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
                        view,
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
                        view,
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
                        view,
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
                      dataIndex: 'OUTPUT_REQ_QTY',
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
                        view,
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
                      dataIndex: 'FINAL_OPMAN_NAME',
                      text: '최종등록자',
                      align: 'center',
                      width: 100,
                      sortable: false,
                    },
                    {
                      xtype: 'datecolumn',
                      dataIndex: 'FINAL_OPTIME',
                      text: '최종등록일시',
                      format: 'Y/m/d H:i',
                      width: 125,
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'OUTPUT_REQ_QTY',
                      text: '입고량',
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
                        view,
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
