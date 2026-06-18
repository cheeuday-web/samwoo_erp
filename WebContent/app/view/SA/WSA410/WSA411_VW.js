/***************************************************************************
 * 프로그램명 : 영업관리 > 출고관리 > 출고의뢰현황
 * 파  일  명 : WSA411_VW
 * 작  성  자 : 박선희
 * 작  성  일 : 2019.04.25
 * 수정이력 
 *    1. 2019.04.25
 *       - 수정자   : 박선희
 *       - 수정내역 : 
 *    2. 2023.06.21
 *       - 수정자   : 김기형
 *       - 수정내역 : 레이아웃 수정

 * 설      명 : 출고의뢰현황 view
 ***************************************************************************/
Ext.define('iPlusERP.view.SA.WSA410.WSA411_VW', {
  extend: 'Ext.panel.Panel',
  xtype: 'WSA411_VW',

  controller: 'WSA411_CT',
  viewModel: 'WSA411_ST',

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
          layout: {
            type: 'vbox',
            align: 'stretch',
          },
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
                  text: '출고의뢰일',
                  iconAlign: 'right',
                  // iconCls: 'x-fa fa-caret-down',
                  ui: 'btnCls_other3',
                  ytype: true,
                  menu: {
                    plain: true,
                    items: [
                      {
                        text: '기본',
                        gubun: '00',
                        handler: 'onBtn_Menu_Click',
                      },
                      { text: '1일', gubun: '01', handler: 'onBtn_Menu_Click' },
                      { text: '1주', gubun: '02', handler: 'onBtn_Menu_Click' },
                      {
                        text: '1개월',
                        gubun: '03',
                        handler: 'onBtn_Menu_Click',
                      },
                      { text: '1년', gubun: '04', handler: 'onBtn_Menu_Click' },
                      { xtype: 'menuseparator' },
                      { text: '직접입력' },
                      {
                        xtype: 'datefield',
                        itemId: 'df_Search01_ToDate',
                        emptyText: 'From',
                        width: 130,
                        value: Ext.Date.add(new Date(), Ext.Date.MONTH, -1),
                        padding: '5 0',
                      },
                      {
                        xtype: 'datefield',
                        itemId: 'df_Search01_FromDate',
                        emptyText: 'To',
                        width: 130,
                        value: new Date(),
                      },
                      {
                        xtype: 'button',
                        itemId: 'btn_Apply',
                        margin: 5,
                        gubun: '05',
                        ui: 'btnCls_other2',
                        text: '적용하기',
                      },
                    ],
                  },
                },
                {
                  xtype: 'button',
                  itemId: 'btn_SearchDate02',
                  dfLink: 'df_Search02',
                  text: '납기일',
                  iconAlign: 'right',
                  // iconCls: 'x-fa fa-caret-down',
                  ui: 'btnCls_other3',
                  ytype: true,
                  menu: {
                    plain: true,
                    items: [
                      {
                        text: '기본',
                        gubun: '00',
                        handler: 'onBtn_Menu_Click',
                      },
                      { text: '1일', gubun: '01', handler: 'onBtn_Menu_Click' },
                      { text: '1주', gubun: '02', handler: 'onBtn_Menu_Click' },
                      {
                        text: '1개월',
                        gubun: '03',
                        handler: 'onBtn_Menu_Click',
                      },
                      { text: '1년', gubun: '04', handler: 'onBtn_Menu_Click' },
                      { xtype: 'menuseparator' },
                      { text: '직접입력' },
                      {
                        xtype: 'datefield',
                        itemId: 'df_Search02_ToDate',
                        emptyText: 'From',
                        width: 130,
                        padding: '5 0',
                      },
                      {
                        xtype: 'datefield',
                        itemId: 'df_Search02_FromDate',
                        emptyText: 'To',
                        width: 130,
                      },
                      {
                        xtype: 'button',
                        itemId: 'btn_Apply2',
                        margin: 5,
                        gubun: '05',
                        ui: 'btnCls_other2',
                        text: '적용하기',
                      },
                    ],
                  },
                },
                {
                  xtype: 'button',
                  text: '검색어',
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
                        itemId: 'serchCustName',
                        emptyText: '거래처',
                        autoEl: {
                          'data-qtip': '거래처',
                        },
                        enableKeyEvents: true,
                      },
                      {
                        xtype: 'textfield',
                        itemId: 'SearchItem',
                        emptyText: '픔목코드',
                        autoEl: {
                          'data-qtip': '픔목코드',
                        },
                        enableKeyEvents: true,
                      },
                      {
                        xtype: 'textfield',
                        itemId: 'SearchMaterialName',
                        emptyText: '품목명',
                        autoEl: {
                          'data-qtip': '품목명',
                        },
                        enableKeyEvents: true,
                      },
                      {
                        xtype: 'textfield',
                        itemId: 'SearchMaterialSpec',
                        emptyText: '규격',
                        autoEl: {
                          'data-qtip': '규격',
                        },
                        enableKeyEvents: true,
                      },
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
                        itemId: 'serchCustOrderNo',
                        emptyText: '고객발주번호',
                        autoEl: {
                          'data-qtip': '고객발주번호',
                        },
                        enableKeyEvents: true,
                      },
                      {
                        xtype: 'textfield',
                        itemId: 'serchSaleDeptName',
                        emptyText: '실적부서',
                        autoEl: {
                          'data-qtip': '실적부서',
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
                            text: '검색',
                          },
                          '->',
                          {
                            xtype: 'button',
                            itemId: 'btn_SearchReset',
                            ui: 'btnCls_other3',
                            text: '초기화',
                          },
                        ],
                      },
                    ],
                  },
                },
                {
                  xtype: 'button',
                  text: '선택사항',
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
                          store: '{cboStorePlantCode}',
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
                        // value: '3',
                        publishes: 'value',
                        forceSelection: true,
                        editable: true,
                      },
                      {
                        xtype: 'textfield',
                        itemId: 'tfSaleManName',
                        name: 'SALE_MAN_NAME',
                        emptyText: '영업담당자',
                        autoEl: {
                          'data-qtip': '영업담당자',
                        },
                        editable: false,
                        triggers: {
                          search: {
                            cls: 'x-form-search-trigger',
                            handler: 'onOpenWindow',
                          },
                        },
                      },
                      {
                        xtype: 'textfield',
                        itemId: 'tfSaleManCode',
                        name: 'SALE_MAN_CODE',
                        emptyText: '영업담당자',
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
                            text: '적용하기',
                          },
                          '->',
                          {
                            xtype: 'button',
                            itemId: 'btn_OptionReset',
                            ui: 'btnCls_other3',
                            text: '초기화',
                          },
                        ],
                      },
                    ],
                  },
                },
                {
                  xtype: 'button',
                  itemId: 'btn_OptionAllReset',
                  text: replaceLocale('옵션 초기화'),
                  iconCls: 'fas fa-sync',
                  // hidden: true,
                  ui: 'btnCls_other3',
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
                    '출고의뢰번호, 수주번호, 영업담당자, 거래처, 품목명, 규격',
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
    },
  ],

  items: [
    {
      xtype: 'gridpanel',
      itemId: 'grid_01',
      stateId: 'WSA411_grid_01',
      flex: 1,
      bind: {
        store: '{store_01}',
      },
      features: [
        {
          ftype: 'summary',
          dock: 'top',
        },
      ],
      tbar: [
        {
          xtype: 'fieldset',
          title: replaceLocale('세부정보'),
          // minWidth: 800,
          bodyPadding: 5,
          flex: 1,
          items: [
            {
              xtype: 'fieldcontainer',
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
                  responsiveConfig: {
                    'width > 1300': {
                      layout: {
                        type: 'box',
                        vertical: false,
                        align: 'stretch',
                      },
                    },
                    'width < 1300': {
                      layout: {
                        type: 'box',
                        vertical: true,
                        align: 'stretch',
                      },
                    },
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
                          name: 'ORDER_AMOUNT',
                          itemId: 'ORDER_AMOUNT',
                          fieldLabel: replaceLocale('공급가액'),
                          decimalPrecision: 0,
                          flex: 1,
                          readOnlyCls: 'fieldReadOnlyCls',
                          readOnly: true,
                          fieldStyle:
                            'text-align: right;color: blue; font-weight: bold;', // 스타일 바로 적용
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
                          xtype: 'numberfield',
                          name: 'ORDER_TAX_AMOUNT',
                          itemId: 'ORDER_TAX_AMOUNT',
                          fieldLabel: replaceLocale('세액'),
                          decimalPrecision: 0,
                          flex: 1,
                          readOnlyCls: 'fieldReadOnlyCls',
                          readOnly: true,
                          fieldStyle:
                            'text-align: right;color: blue; font-weight: bold;', // 스타일 바로 적용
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
                          xtype: 'numberfield',
                          name: 'TOTAL_ORDER_AMOUNT',
                          itemId: 'TOTAL_ORDER_AMOUNT',
                          fieldLabel: replaceLocale('합계금액'),
                          decimalPrecision: 0,
                          flex: 1,
                          readOnlyCls: 'fieldReadOnlyCls',
                          readOnly: true,
                          fieldStyle:
                            'text-align: right;color: blue; font-weight: bold;', // 스타일 바로 적용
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
      columns: [
        {
          xtype: 'rownumberer',
          summaryRenderer: function (value, summaryData, dataIndex, metaData) {
            return '합계';
          },
        },
        {
          xtype: 'checkcolumn',
          itemId: 'selectFlag',
          dataIndex: 'SELECT_FLAG',
          text: replaceLocale('선택'),
          width: 50,
          headerCheckbox: true,
        },
        {
          xtype: 'checkcolumn',
          dataIndex: 'CLOSING_FLAG',
          width: 50,
          text: '마<br>감',
          disabled: true,
        },
        {
          dataIndex: 'SHIPPLAN_SEQ',
          width: 110,
          align: 'center',
          text: replaceLocale('출고의뢰번호'),
          renderer: function (value, meta, record) {
            meta.tdCls = 'fontImpotantCls';
            return value;
          },
          exportStyle: {
            width: 200,
          },
        },
        {
          xtype: 'datecolumn',
          dataIndex: 'SHIP_REQ_DATE',
          text: replaceLocale('출고<br>요청일'),
          exportRenderer: true,
          exportStyle: {
            alignment: { horizontal: 'Center' },
            width: 140,
          },
        },
        {
          dataIndex: 'BASE_NAME',
          width: 80,
          align: 'center',
          text: replaceLocale('의뢰자'),
          exportStyle: {
            width: 100,
          },
        },
        {
          dataIndex: 'ORDER_NO',
          width: 110,
          align: 'center',
          text: '수주번호',
        },
        {
          dataIndex: 'ORDER_GBN_NAME',
          align: 'center',
          width: 70,
          text: '구분',
          exportStyle: {
            alignment: { horizontal: 'Center' },
            width: 140,
          },
        },
        {
          dataIndex: 'STATUS_GBN_NAME',
          align: 'center',
          width: 70,
          text: '상태',
          exportStyle: {
            alignment: { horizontal: 'Center' },
            width: 140,
          },
        },
        {
          xtype: 'datecolumn',
          dataIndex: 'ORDER_DATE',
          text: '수주일',
          exportStyle: {
            alignment: { horizontal: 'Center' },
            width: 140,
          },
        },
        {
          dataIndex: 'CUST_ORDER_NO',
          width: 100,
          text: '고객발주번호',
          exportStyle: {
            alignment: { horizontal: 'Center' },
            width: 100,
          },
        },
        {
          width: 130,
          dataIndex: 'CUSTOMER_NAME',
          text: '거래처',
        },
        {
          width: 90,
          align: 'center',
          dataIndex: 'SALE_DEPT_NAME',
          text: '실적부서',
        },
        {
          dataIndex: 'SALE_CHARGE_NAME', //SALE_MAN_NAME
          width: 90,
          align: 'center',
          text: '영업담당자',
        },
        {
          dataIndex: 'ITEM_CODE',
          text: '품목코드',
          align: 'center',
          width: 70,
          exportStyle: {
            width: 140,
          },
        },
        {
          dataIndex: 'MATERIAL_NAME',
          text: '품목명',
          width: 150,
          exportStyle: {
            width: 400,
          },
        },
        {
          dataIndex: 'MATERIAL_SPEC',
          text: '규격',
          width: 120,
          exportStyle: {
            width: 400,
          },
        },
        {
          xtype: 'checkcolumn',
          text: replaceLocale('K/D'),
          dataIndex: 'DIVIDED',
          disabled: true,
        },
        {
          text: replaceLocale('K/D정보'),
          dataIndex: 'CNT',
          align: 'center',
          width: 70,
          renderer: function (value, meta, record) {
            if (value == '미설정') {
              // meta.tdStyle = 'border:1px solid red;color:red;';
              value = '';
            } else if (value == '설정됨') {
              meta.tdStyle =
                'background-color:#d9d9d9;color:#000;font-weight:bold;';
            }
            return value;
          },
        },
        {
          xtype: 'numbercolumn',
          dataIndex: 'ORDER_QTY',
          width: 80,
          text: '수주량',
          exportRenderer: true,
          exportStyle: {
            format: '#,##0;-#,##0',
            autoFitWidth: true,
            alignment: {
              horizontal: 'Right',
            },
          },
        },
        {
          xtype: 'numbercolumn',
          dataIndex: 'SHIP_UNIT_QTY',
          width: 90,
          text: '출고의뢰량',
          summaryType: 'sum',
          summaryRenderer: function (value, summaryData, dataIndex, metaData) {
            if (value > 0) {
              metaData.style = 'border-bottom:2px solid #32404E;color:#32404E';
              return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
            }
          },
          exportRenderer: true,

          exportStyle: {
            format: '#,##0;-#,##0',
            autoFitWidth: true,
            alignment: {
              horizontal: 'Right',
            },
          },
          exportSummaryRenderer: function (
            value,
            summaryData,
            dataIndex,
            metaData
          ) {
            if (value > 0) {
              return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
            }
          },
        },
        {
          xtype: 'numbercolumn',
          dataIndex: 'SHIPPING_QTY',
          width: 80,
          text: '기출고량',
          summaryType: 'sum',
          summaryRenderer: function (value, summaryData, dataIndex, metaData) {
            if (value > 0) {
              metaData.style = 'border-bottom:2px solid #3867E8;color:#3867E8';
              return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
            }
          },
          exportRenderer: true,

          exportStyle: {
            format: '#,##0;-#,##0',
            autoFitWidth: true,
            alignment: {
              horizontal: 'Right',
            },
          },
          exportSummaryRenderer: function (
            value,
            summaryData,
            dataIndex,
            metaData
          ) {
            if (value > 0) {
              return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
            }
          },
        },
        {
          xtype: 'datecolumn',
          dataIndex: 'SHIP_REQ_DATE',
          text: '출고<br>요청일',
          width: 95,
        },
        {
          xtype: 'checkcolumn',
          dataIndex: 'INSPECT_REQ_FLAG',
          width: 90,
          text: '출하<br>검사요청',
          disabled: true,
        },
        {
          xtype: 'numbercolumn',
          text: replaceLocale('현재고량'),
          dataIndex: 'NOW_QTY',
          format: '#,000.0',
          editor: null,
        },
        {
          xtype: 'datecolumn',
          dataIndex: 'DELIVERY_DATE',
          text: '납기일',
          exportStyle: {
            alignment: { horizontal: 'Center' },
            width: 140,
          },
        },
        {
          dataIndex: 'REMARK',
          width: 100,
          text: '참조사항',
          exportStyle: {
            width: 200,
          },
        },
        {
          text: replaceLocale('사업장'),
          dataIndex: 'PLANT_CODE',
          align: 'center',
          width: 90,
          editor: null,
          renderer: 'onRenderer_PLANT_CODE',
        },
      ],
    },
  ],
});
