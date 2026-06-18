/***************************************************************************
 * 프로그램명 : 생산관리 > 생산계획관리 >생산계획등록
 * 파  일  명 : WPR302_VW
 * 작  성  자 : 김유진
 * 작  성  일 : 2023.08.02
 * 테  이  블 :
 * 참조 테이블:
 *
 * 설      명 : 생산계획등록 view
 ***************************************************************************/
Ext.define('iPlusERP.view.PR.WPR300.WPR302_VW', {
  extend: 'Ext.panel.Panel',
  xtype: 'WPR302_VW',

  controller: 'WPR302_CT',
  viewModel: {
    type: 'WPR302_ST',
    data: {
      MODULE_ID: 'C0000',
      FORM_ID: 'WPR302_VW',
    },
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
                  text: replaceLocale('수주일'),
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
                        padding: '5 0',
                      },
                      {
                        xtype: 'datefield',
                        itemId: 'df_Search01_ToDate',
                        emptyText: 'To',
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
                        emptyText: 'From',
                        // value: Ext.Date.add(new Date(), Ext.Date.MONTH, -1),
                        width: 130,
                        padding: '5 0',
                      },
                      {
                        xtype: 'datefield',
                        itemId: 'df_Search02_ToDate',
                        emptyText: 'To',
                        // value: new Date(),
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
                  itemId: 'btn_SearchDate03',
                  dfLink: 'df_Search03',
                  text: replaceLocale('반입일'),
                  iconAlign: 'right',
                  // iconCls: 'x-fa fa-caret-down',
                  ui: 'btnCls_other3',
                  hidden: true,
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
                        itemId: 'df_Search03_FromDate',
                        emptyText: 'From',
                        value: Ext.Date.add(new Date(), Ext.Date.MONTH, -1),
                        width: 130,
                        padding: '5 0',
                      },
                      {
                        xtype: 'datefield',
                        itemId: 'df_Search03_ToDate',
                        emptyText: 'To',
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
                        emptyText: replaceLocale('거래처통합검색'),
                        inputAttrTpl: "data-qtip='거래처통합검색'",
                        enableKeyEvents: true,
                      },
                      {
                        xtype: 'textfield',
                        itemId: 'SearchItem',
                        emptyText: replaceLocale('품목통합검색'),
                        inputAttrTpl: "data-qtip='품목통합검색'",
                        enableKeyEvents: true,
                      },
                      { xtype: 'menuseparator' },
                      {
                        xtype: 'textfield',
                        itemId: 'serchOrderNo',
                        emptyText: replaceLocale('수주번호'),
                        inputAttrTpl: "data-qtip='수주번호'",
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
                        emptyText: replaceLocale('사업부'),
                        inputAttrTpl: '사업부',
                        queryMode: 'local',
                        displayField: 'CODE_NAME',
                        valueField: 'CODE_ID',
                        bind: {
                          store: '{storeCombo_Plant}',
                        },
                        publishes: 'value',
                        editable: true,
                        forceSelection: true,
                        filterPickList: true,
                      },
                      {
                        xtype: 'tagfield',
                        itemId: 'cboOrderGbn2',
                        emptyText: replaceLocale('수주구분'),
                        inputAttrTpl: '수주구분',
                        queryMode: 'local',
                        displayField: 'CODE_NAME',
                        valueField: 'CODE_ID',
                        bind: {
                          store: '{storeCombo_OrderGbn}',
                        },
                        value: [],
                        publishes: 'value',
                        editable: true,
                        forceSelection: true,
                        filterPickList: true,
                      },
                      {
                        xtype: 'tagfield',
                        itemId: 'cboOrderGbn3',
                        emptyText: replaceLocale('계획상태'),
                        inputAttrTpl: '계획상태',
                        queryMode: 'local',
                        displayField: 'CODE_NAME',
                        valueField: 'CODE_ID',
                        bind: {
                          store: '{storeCombo_ProdGbn}',
                        },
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
    },
  ],
  items: [
    {
      xtype: 'gridpanel',
      itemId: 'grid_Order',
      title: replaceLocale('생산계획등록'),
      flex: 1,
      bind: {
        store: '{gridStore_Order}',
      },
      selModel: 'cellmodel',
      columnLines: true,
      stateful: true,
      stateId:
        'WPR302_grid_Order_V1' + window.sessionStorage.getItem('loginFlagUser'),
      tools: [
        {
          xtype: 'button',
          text: replaceLocale('생산 CAPA'),
          margin: '0 5 0 0',
          ui: 'btnCls_other2',
          handler: 'onOpenWindowCAPA',
        },
        {
          xtype: 'button',
          itemId: 'btn_Move_WSA311',
          text: replaceLocale('수주등록으로 이동'),
          margin: '0 5 0 0',
          ui: 'btnCls_other2',
        },
        {
          xtype: 'button',
          itemId: 'btn_ProdCancel',
          text: replaceLocale('생산취소'),
          margin: '0 5 0 0',
          ui: 'btnCls_other2',
        },
        {
          xtype: 'button',
          itemId: 'btn_ProdCancelDelete',
          text: replaceLocale('생산취소삭제'),
          ui: 'btnCls_other2',
        },
      ],
      columns: [
        {
          xtype: 'rownumberer',
          locked: true,
          summaryType: 'sum',
          summaryRenderer: function (value, summaryData, dataIndex, metaData) {
            metaData.style = 'border-bottom:2px solid #32404E;color:#32404E';
            return '합계';
          },
        },
        {
          align: 'center',
          dataIndex: 'ORDER_STATUS',
          text: replaceLocale('수주</br>상태'),
          width: 50,
          locked: true,
          renderer: function (value, meta, record) {
            if (value == '01') {
              // 진행
              meta.tdStyle = 'background-color: #3867E8;color:#fff;';
              value = '진행';
            } else if (value == '02') {
              // 종결
              meta.tdStyle = 'background-color: #03CF5D;color:#fff;';
              value = '완료';
            } else if (value == '03') {
              meta.tdStyle = 'background-color: red;color:#fff;';
              value = '지연';
            }
            return value;
          },
        },
        {
          align: 'center',
          dataIndex: 'PRODPLAN_STATUS',
          text: replaceLocale('계획</br>상태'),
          width: 60,
          locked: true,
          renderer: function (value, meta, record) {
            if (value == '01') {
              // 미수립
              meta.tdStyle = 'background-color: #32404E;color:#fff;';
              value = '미등록';
            } else if (value == '02') {
              // 완료
              value = '등록';
              meta.tdStyle = 'background-color: #03CF5D;color:#fff;';
            } else if (value == '03') {
              // 완료
              value = '취소';
              meta.tdStyle = 'background-color: red;color:#fff;';
            }
            return value;
          },
        },
        {
          align: 'center',
          dataIndex: 'M_ORDER_NO',
          width: 120,
          text: replaceLocale('수주번호'),
          locked: true,
          renderer: function (value, meta, record) {
            meta.tdCls = 'fontImpotantCls';
            return value;
          },
        },
        {
          align: 'center',
          dataIndex: 'M_SALE_CHARGE_NAME',
          width: 90,
          text: replaceLocale('영업담당자'),
        },
        {
          dataIndex: 'M_ORDER_GBN',
          align: 'center',
          width: 80,
          text: replaceLocale('수주구분'),
        },
        {
          xtype: 'datecolumn',
          format: 'Y-m-d',
          dataIndex: 'M_ORDER_DATE',
          width: 90,
          text: replaceLocale('수주일'),
          editor: null,
        },
        {
          dataIndex: 'M_CUSTOMER_NAME',
          width: 200,
          text: replaceLocale('수주처'),
        },
        {
          dataIndex: 'ITEM_CODE',
          width: 90,
          text: replaceLocale('품목코드'),
          align: 'center',
        },
        {
          dataIndex: 'MATERIAL_NAME',
          width: 150,
          text: replaceLocale('품목명'),
        },
        {
          dataIndex: 'MATERIAL_SPEC',
          text: replaceLocale('규격'),
        },
        {
          dataIndex: 'PART_NO',
          hidden: true,
          text: replaceLocale('Part No'),
        },
        {
          xtype: 'checkcolumn',
          text: replaceLocale('K/D'),
          width: 70,
          dataIndex: 'DIVIDED',
          editor: null,
          listeners: {
            beforecheckchange: function (
              checkcolumn,
              rowIndex,
              checked,
              record
            ) {
              return false; // 체크 동작 비활성화
            },
          },
        },
        {
          text: replaceLocale('K/D정보'),
          dataIndex: 'CNT',
          align: 'center',
          width: 70,
          renderer: function (value, meta, record) {
            if (value == '미설정') {
              // meta.tdStyle = 'background-color:white;color:#fff;';
            } else if (value == '설정됨') {
              meta.tdStyle = 'background-color: #03CF5D;color:#fff;';
            }
            return value;
          },
        },
        {
          align: 'center',
          dataIndex: 'ORDER_UNIT_NAME',
          width: 50,
          text: replaceLocale('단위'),
        },
        {
          xtype: 'numbercolumn',
          align: 'end',
          dataIndex: 'ORDER_UNIT_QTY',
          format: '0,000',
          text: replaceLocale('수주량'),
          editor: null,
          width: 80,
          summaryType: 'sum',
          summaryRenderer: function (value, summaryData, dataIndex, metaData) {
            if (value > 0) {
              metaData.style = 'border-bottom:2px solid #32404E;color:#32404E';
              return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
            }
          },
        },
        {
          xtype: 'datecolumn',
          format: 'Y-m-d',
          dataIndex: 'DELIVERY_DATE',
          width: 90,
          text: replaceLocale('납기일'),
          editor: null,
          renderer: function (value, meta, record) {
            if (record.get('DELIVERY_DATE') < value) {
              meta.tdStyle = 'background-color:red;color:#fff;';
            }
            return Ext.util.Format.date(value, 'Y-m-d');
          },
        },
        {
          text: '재고량',
          align: 'center',
          columns: [
            {
              xtype: 'numbercolumn',
              align: 'end',
              dataIndex: 'SAFE_INVOICE',
              format: '0,000',
              text: replaceLocale('안전<br>재고량'),
              editor: null,
              width: 80,
              summaryType: 'sum',
              summaryRenderer: function (
                value,
                summaryData,
                dataIndex,
                metaData
              ) {
                if (value > 0) {
                  metaData.style =
                    'border-bottom:2px solid #32404E;color:#32404E';
                  return value > 0
                    ? Ext.util.Format.number(value, '0,000')
                    : '';
                }
              },
            },
            {
              xtype: 'numbercolumn',
              align: 'end',
              dataIndex: 'CNT_STOCK_QTY',
              format: '0,000',
              text: replaceLocale('현재고량<br>(CNT)'),
              editor: null,
              width: 80,
              summaryType: 'sum',
              summaryRenderer: function (
                value,
                summaryData,
                dataIndex,
                metaData
              ) {
                if (value > 0) {
                  metaData.style =
                    'border-bottom:2px solid #32404E;color:#32404E';
                  return value > 0
                    ? Ext.util.Format.number(value, '0,000')
                    : '';
                }
              },
            },
            {
              xtype: 'numbercolumn',
              align: 'end',
              dataIndex: 'CA_STOCK_QTY',
              format: '0,000',
              text: replaceLocale('현재고량<br>(CA)'),
              editor: null,
              width: 80,
              summaryType: 'sum',
              summaryRenderer: function (
                value,
                summaryData,
                dataIndex,
                metaData
              ) {
                if (value > 0) {
                  metaData.style =
                    'border-bottom:2px solid #32404E;color:#32404E';
                  return value > 0
                    ? Ext.util.Format.number(value, '0,000')
                    : '';
                }
              },
            },
            {
              xtype: 'numbercolumn',
              align: 'end',
              dataIndex: 'EV_STOCK_QTY',
              format: '0,000',
              text: replaceLocale('현재고량<br>(EV)'),
              editor: null,
              width: 80,
              summaryType: 'sum',
              summaryRenderer: function (
                value,
                summaryData,
                dataIndex,
                metaData
              ) {
                if (value > 0) {
                  metaData.style =
                    'border-bottom:2px solid #32404E;color:#32404E';
                  return value > 0
                    ? Ext.util.Format.number(value, '0,000')
                    : '';
                }
              },
            },
          ],
        },
        {
          xtype: 'numbercolumn',
          align: 'end',
          dataIndex: 'NOT_INPUT_PLAN_QTY',
          format: '0,000',
          text: replaceLocale('입고<br>예정량'),
          editor: null,
          width: 80,
          summaryType: 'sum',
          summaryRenderer: function (value, summaryData, dataIndex, metaData) {
            if (value > 0) {
              metaData.style = 'border-bottom:2px solid #32404E;color:#32404E';
              return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
            }
          },
        },
        {
          xtype: 'numbercolumn',
          align: 'end',
          dataIndex: 'NOT_OUTPUT_PLAN_QTY',
          format: '0,000',
          text: replaceLocale('출하<br>예정량'),
          editor: null,
          width: 60,
          summaryType: 'sum',
          summaryRenderer: function (value, summaryData, dataIndex, metaData) {
            if (value > 0) {
              metaData.style = 'border-bottom:2px solid #32404E;color:#32404E';
              return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
            }
          },
        },
        {
          xtype: 'numbercolumn',
          align: 'end',
          dataIndex: '',
          format: '0,000',
          text: replaceLocale('과부족량'),
          editor: null,
          width: 80,
          summaryType: 'sum',
          summaryRenderer: function (value, summaryData, dataIndex, metaData) {
            if (value > 0) {
              metaData.style = 'border-bottom:2px solid #32404E;color:#32404E';
              return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
            }
          },
        },
        {
          xtype: 'numbercolumn',
          align: 'end',
          dataIndex: 'PROD_PLAN_QTY',
          format: '0,000',
          text: replaceLocale('생산계획량'),
          editor: null,
          width: 90,
          summaryType: 'sum',
          summaryRenderer: function (value, summaryData, dataIndex, metaData) {
            if (value > 0) {
              metaData.style = 'border-bottom:2px solid #32404E;color:#32404E';
              return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
            }
          },
        },
        /*{
                    text: '출고의뢰',
                    align: 'center',
                    columns: [
                        {
                            xtype: 'numbercolumn',
                            align: 'end',
                            dataIndex: '',
                            format: '0,000',
                            text: replaceLocale('출고<br>의뢰량'),
                            editor: null,
                            width: 80,
                            summaryType: 'sum',
                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                if (value > 0) {
                                    metaData.style = 'border-bottom:2px solid #32404E;color:#32404E';
                                    return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                                }
                            },
                        },
                        {
                            xtype: 'numbercolumn',
                            align: 'end',
                            dataIndex: '',
                            format: '0,000',
                            text: replaceLocale('미출고<br>의뢰량'),
                            editor: null,
                            width: 80,
                            summaryType: 'sum',
                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                if (value > 0) {
                                    metaData.style = 'border-bottom:2px solid #32404E;color:#32404E';
                                    return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                                }
                            },
                        },
                    ],
                },
                {
                    text: '출고처리',
                    align: 'center',
                    columns: [
                        {
                            xtype: 'numbercolumn',
                            align: 'end',
                            dataIndex: '',
                            format: '0,000',
                            text: replaceLocale('출고<br>처리량'),
                            editor: null,
                            width: 80,
                            summaryType: 'sum',
                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                if (value > 0) {
                                    metaData.style = 'border-bottom:2px solid #32404E;color:#32404E';
                                    return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                                }
                            },
                        },
                        {
                            xtype: 'numbercolumn',
                            align: 'end',
                            dataIndex: '',
                            format: '0,000',
                            text: replaceLocale('미출고<br>처리량'),
                            editor: null,
                            width: 80,
                            summaryType: 'sum',
                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                if (value > 0) {
                                    metaData.style = 'border-bottom:2px solid #32404E;color:#32404E';
                                    return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                                }
                            },
                        },
                    ],
                },*/
        {
          text: '계획',
          align: 'center',
          columns: [
            {
              xtype: 'datecolumn',
              dataIndex: 'PROD_START_DATE',
              width: 90,
              format: 'Y-m-d',
              text: replaceLocale('작업시작일'),
              editor: null,
            },
            {
              xtype: 'datecolumn',
              dataIndex: 'PROD_END_DATE',
              width: 90,
              format: 'Y-m-d',
              text: replaceLocale('작업종료일'),
              editor: null,
            },
          ],
        },
        {
          width: 150,
          dataIndex: 'BIGO',
          text: replaceLocale('주문개요'),
        },
        {
          width: 150,
          dataIndex: 'BOX_METHOD',
          text: replaceLocale('포장방법'),
        },
        {
          width: 200,
          dataIndex: 'REMARK',
          text: replaceLocale('비고'),
        },
        {
          xtype: 'checkcolumn',
          text: replaceLocale('표준<br>BOM'),
          align: 'center',
          dataIndex: 'BOM_FLAG',
          width: 50,
          editor: null,
          listeners: {
            beforecheckchange: function (
              checkcolumn,
              rowIndex,
              checked,
              record
            ) {
              return false; // 체크 동작 비활성화
            },
          },
        },
        {
          xtype: 'checkcolumn',
          text: replaceLocale('제조<br>BOM'),
          align: 'center',
          dataIndex: 'CONFIRM_BOM_FLAG',
          width: 50,
          editor: null,
          listeners: {
            beforecheckchange: function (
              checkcolumn,
              rowIndex,
              checked,
              record
            ) {
              return false; // 체크 동작 비활성화
            },
          },
        },
      ],
    },
    {
      xtype: 'grid',
      itemId: 'grid_Work',
      title: replaceLocale('공정계획등록'),
      flex: 1.5,
      bind: {
        store: '{gridStore_Work}',
      },
      selModel: 'cellmodel',
      columnLines: true,
      defaults: {
        sortable: false,
      },
      sortableColumns: false,
      viewConfig: {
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
      tbar: [
        {
          xtype: 'datefield',
          itemId: 'df_PRODPLAN_DATE',
          fieldLabel: replaceLocale('작업일'),
          value: new Date(),
          beforeLabelTextTpl: [
            '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>',
          ],
          format: 'Y-m-d',
          hidden: true,
          readOnly: true,
          readOnlyCls: 'fieldReadOnlyCls',
        },
        {
          xtype: 'numberfield',
          itemId: 'nf_PROD_QTY',
          fieldLabel: replaceLocale('생산계획량'),
          beforeLabelTextTpl: [
            '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>',
          ],
          value: 0,
          decimalPrecision: 0,
          fieldStyle: 'text-align:right;border-color:#32404E;',
          readOnlyCls: 'fieldReadOnlyCls',
          selectOnFocus: true,
          hideTrigger: true,
          keyNavEnabled: false,
          mouseWheelEnabled: false
        },
        {
          xtype: 'button',
          text: replaceLocale('적용'),
          margin: '0 5 0 0',
          ui: 'btnCls_other2',
          handler: 'onProdQtyApply',
        },
        {
          xtype: 'displayfield',
          value:
            '<span style="color:red;"><i class="fa fa-info-circle" aria-hidden="true"></i> 생산계획량을 입력하면 작업지시량( =단위소요량*생산계획량)이 설정됩니다.</span>',
          margin: '0 0 -8 0',
        },
      ],
      columns: [
        {
          xtype: 'rownumberer',
          locked: true,
          width: 50,
        },
        {
          xtype: 'actioncolumn',
          text: '추<br>가',
          width: 40,
          align: 'center',
          menuDisabled: true,
          sortable: false,
          autoSizeColumn: true,
          iconCls: 'x-far fa-plus-square',
          handler: 'onRowCopy',
        },
        {
          xtype: 'checkcolumn',
          dataIndex: 'CREATE_FLAG',
          width: 50,
          sortable: false,
          text: replaceLocale('등록<br>상태'),
          listeners: {
            beforecheckchange: function (
              checkcolumn,
              rowIndex,
              checked,
              record
            ) {
              return false; // 체크 동작 비활성화
            },
          },
        },
        {
          dataIndex: 'WORK_CNT',
          align: 'center',
          width: 50,
          sortable: false,
          text: replaceLocale('공정<br>순서'),
        },
        {
          dataIndex: 'WORK_CODE',
          width: 80,
          align: 'center',
          sortable: false,
          text: replaceLocale('공정코드'),
        },
        {
          dataIndex: 'WORK_NAME',
          text: replaceLocale('공정명'),
          sortable: false,
          width: 120,
        },
        {
          text: '공정품목',
          align: 'center',
          columns: [
            {
              xtype: 'gridcolumn',
              dataIndex: 'PROD_ITEM_CODE',
              align: 'center',
              text: replaceLocale('품목코드'),
              sortable: false,
              width: 100,
            },
            {
              xtype: 'gridcolumn',
              dataIndex: 'PROD_ITEM_NAME',
              text: replaceLocale('품목명'),
              sortable: false,
              width: 150,
            },
            {
              xtype: 'gridcolumn',
              dataIndex: 'PROD_ITEM_SPEC',
              text: replaceLocale('품목규격'),
              sortable: false,
              width: 150,
            },
            {
              xtype: 'gridcolumn',
              dataIndex: 'UNIT_NAME',
              text: replaceLocale('단위'),
              sortable: false,
              align: 'center',
              width: 60,
            },
            {
              xtype: 'actioncolumn',
              text: replaceLocale('예상') + '<br>' + replaceLocale('재고'),
              width: 50,
              locked: true,
              items: [
                {
                  iconCls: 'x-fas fa-search',
                  handler: 'onView_PlanStock',
                },
              ],
            },
          ],
        },
        {
          xtype: 'numbercolumn',
          dataIndex: 'NEED_QUANTITY',
          width: 80,
          text: replaceLocale('단위<br>소요량'),
          sortable: false,
          editor: null,
        },
        {
          xtype: 'numbercolumn',
          dataIndex: 'PROD_QTY',
          width: 80,
          format: '0,000',
          text:
            '<font color="#FF006C">*</font>' + replaceLocale('작업<br>지시량'),
          sortable: false,
          cls: 'editColumnCls',
          editor: {
            xtype: 'numberfield',
            format: '0,000',
            allowDecimals: false,
            selectOnFocus: true,
            allowBlank: false,
          },
          renderer: function (value, meta, record) {
            return Ext.util.Format.number(value, '0,000');
          },
        },
        {
          text: '작업일',
          align: 'center',
          columns: [
            {
              xtype: 'datecolumn',
              dataIndex: 'START_WORK_DATE',
              text:
                '<font color="#FF006C">*</font>' + replaceLocale('작업시작일'),
              sortable: false,
              cls: 'editColumnCls',
              editor: {
                xtype: 'datefield',
                format: 'Ymd',
                selectOnFocus: true,
                //allowBlank: false,
              },
            },
            {
              xtype: 'datecolumn',
              dataIndex: 'END_WORK_DATE',
              text:
                '<font color="#FF006C">*</font>' + replaceLocale('작업종료일'),
              sortable: false,
              width: 90,
              cls: 'editColumnCls',
              editor: {
                xtype: 'datefield',
                format: 'Ymd',
                selectOnFocus: true,
                //allowBlank: false,
              },
            },
          ],
        },
        {
          text: '조립공수',
          align: 'center',
          columns: [
            {
              dataIndex: 'TOTAL_MAN_HOUR_IN_STR',
              width: 80,
              align: 'right',
              text: replaceLocale('사내'),
              sortable: false,
              editor: null,
              renderer: function (value, meta, record) {
                if (record.get('TOTAL_MAN_HOUR_IN') == '0') {
                  value = '';
                }
                return value;
              },
            },
            {
              dataIndex: 'TOTAL_MAN_HOUR_OUT_STR',
              width: 80,
              align: 'right',
              text: replaceLocale('외주'),
              sortable: false,
              editor: null,
              renderer: function (value, meta, record) {
                if (record.get('TOTAL_MAN_HOUR_OUT') == '0') {
                  value = '';
                }
                return value;
              },
            },
          ],
        },
        {
          text: '재고량',
          align: 'center',
          columns: [
            {
              xtype: 'numbercolumn',
              dataIndex: 'SAFE_INVOICE',
              width: 90,
              text: replaceLocale('안전재고량'),
              sortable: false,
              editor: null,
            },
            {
              xtype: 'numbercolumn',
              dataIndex: 'NOW_QTY1',
              width: 90,
              text: replaceLocale('CNT'),
              sortable: false,
              editor: null,
            },
            {
              xtype: 'numbercolumn',
              dataIndex: 'NOW_QTY2',
              width: 90,
              text: replaceLocale('CA'),
              sortable: false,
              editor: null,
            },
          ],
        },

        {
          xtype: 'checkcolumn',
          dataIndex: 'LAST_FLAG',
          width: 80,
          text: replaceLocale('최종<br>공정'),
          sortable: false,
          editor: null,
          listeners: {
            beforecheckchange: function (
              checkcolumn,
              rowIndex,
              checked,
              record
            ) {
              return false; // 체크 동작 비활성화
            },
          },
        },
        {
          xtype: 'checkcolumn',
          dataIndex: 'OUTORDER_FLAG',
          width: 50,
          sortable: false,
          text: replaceLocale('외주<br>공정'),
        },
        {
          width: 250,
          dataIndex: 'PROD_DESC',
          text: replaceLocale('참조사항'),
          sortable: false,
          cls: 'editColumnCls',
          editor: {
            xtype: 'textfield',
            selectOnFocus: true,
          },
        },
        {
          xtype: 'numbercolumn',
          dataIndex: 'PROD_GOOD_QTY',
          readOnly: true,
          width: 100,
          text: replaceLocale('생산<br>실적량'),
          sortable: false,
          editor: null,
        },
        {
          text: '조립공수',
          align: 'center',
          columns: [
            {
              xtype: 'numbercolumn',
              dataIndex: 'UNIT_MAN_HOUR_IN',
              width: 90,
              text: replaceLocale('단위(사내)'),
              sortable: false,
              editor: null,
              renderer: function (value, meta, record) {
                if (value == '0') {
                  value = '';
                } else {
                  value = Ext.util.Format.number(value, '0,000');
                }
                return value;
              },
            },
            {
              xtype: 'numbercolumn',
              dataIndex: 'UNIT_MAN_HOUR_OUT',
              width: 90,
              text: replaceLocale('단위(외주)'),
              sortable: false,
              editor: null,
              renderer: function (value, meta, record) {
                if (value == '0') {
                  value = '';
                } else {
                  value = Ext.util.Format.number(value, '0,000');
                }
                return value;
              },
            },
            {
              xtype: 'numbercolumn',
              dataIndex: 'TOTAL_MAN_HOUR_IN',
              width: 90,
              text: replaceLocale('총(사내)sec'),
              sortable: false,
              editor: null,
              renderer: function (value, meta, record) {
                if (value == '0') {
                  value = '';
                } else {
                  value = Ext.util.Format.number(value, '0,000');
                }
                return value;
              },
            },
            {
              xtype: 'numbercolumn',
              dataIndex: 'TOTAL_MAN_HOUR_OUT',
              width: 90,
              text: replaceLocale('총(외주)sec'),
              sortable: false,
              editor: null,
              renderer: function (value, meta, record) {
                if (value == '0') {
                  value = '';
                } else {
                  value = Ext.util.Format.number(value, '0,000');
                }
                return value;
              },
            },
          ],
        },
        {
          align: 'center',
          dataIndex: 'OPMAN_NAME',
          width: 90,
          sortable: false,
          text: replaceLocale('최종수정자'),
        },
        {
          dataIndex: 'OPTIME',
          width: 120,
          text: replaceLocale('최종수정일시'),
          sortable: false,
          editor: null,
        },
      ],
    },
    {
      xtype: 'grid',
      itemId: 'grid_ESTIMATED_STOCK',
      title: replaceLocale('예상재고 일정표'),
      flex: 1,
      //hideHeaders: true,
      bind: {
        store: '{gridStore_EstimatedStock}',
      },
      columnLines: true,
      defaults: {
        sortable: false,
      },
      sortableColumns: false,
      viewConfig: {
        enableTextSelection: true,
        emptyText:
          '<center>' + replaceLocale('데이터가 없습니다.') + '</center>',
        overItemCls: 'row-over-color-none',
      },
      plugins: [
        {
          ptype: 'gridexporter',
        },
      ],
      tbar: [
        {
          xtype: 'fieldcontainer',
          fieldLabel: replaceLocale('예정량산출 기준일'),
          beforeLabelTextTpl: [
            '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>',
          ],
          width: 450,
          margin: '0 5 0 0',
          layout: 'hbox',
          labelWidth: 110,
          defaults: {
            margin: '0 5 0 0',
          },
          items: [
            {
              xtype: 'datefield',
              itemId: 'df_ESTIMATED_STOCK_FROM',
              width: 150,
              listeners: {
                afterrender: function (field) {
                  var settingDate = Ext.Date.add(new Date(), Ext.Date.MONTH, -1);
                  field.setValue(settingDate);
                },
              },
            },
            {
              xtype: 'label',
              text: '~',
              padding: '5 7 0 7'
            },
            {
              xtype: 'datefield',
              itemId: 'df_ESTIMATED_STOCK_TO',
              width: 150,
              listeners: {
                afterrender: function (field) {
                  var settingDate = Ext.Date.add(new Date(), Ext.Date.MONTH, 2);
                  field.setValue(settingDate);
                },
              },
            },
          ],
        },
        {
          xtype: 'button',
          text: replaceLocale('조회'),
          margin: '0 5 0 0',
          ui: 'btnCls_other2',
          itemId: 'btn_Select_EstimatedStock',
        }
      ],
      columns: [
        {
          text: replaceLocale(" "),
          width: 100
        },
        {
          text: replaceLocale(" "),
          width: 150
        },
        {
          text: replaceLocale(" "),
          width: 100
        },
        {
          text: replaceLocale(" "),
          width: 90
        },
        {
          text: replaceLocale("날짜"),
          width: 100
        },
      ],
    }
  ],
});
