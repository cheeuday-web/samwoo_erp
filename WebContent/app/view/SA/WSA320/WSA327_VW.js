/***************************************************************************
 * 프로그램명 : 영업관리 > 수주관리 > Order 현황
 * 파  일  명 : WSA327_VW
 * 작  성  자 : 김유진
 * 작  성  일 : 2023.09.05
 * 테  이  블 : TSA308, TSA307, TCO403, TCO601, TSA111, TIN114
 * 참조 테이블: TCO102, TSA307D, TSA308A, TSA307C, TPR113, TPR115
 * 
 * 수정이력 
 *    1. 
 *       - 수정자   : 
 *       - 수정내역 : 

 * 설      명 : Order 현황 view
 ***************************************************************************/
Ext.define('iPlusERP.view.SA.WSA320.WSA327_VW', {
  extend: 'Ext.panel.Panel',
  xtype: 'WSA327_VW',

  controller: 'WSA327',
  viewModel: 'WSA327',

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
                  text: replaceLocale('수주일'),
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
                  text: replaceLocale('납기일'),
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
                        //value: Ext.Date.add(new Date(), Ext.Date.MONTH, -1),
                        padding: '5 0',
                      },
                      {
                        xtype: 'datefield',
                        itemId: 'df_Search02_FromDate',
                        emptyText: 'To',
                        width: 130,
                        //value: new Date()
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
                        itemId: 'SearchMaterialCode',
                        emptyText: '품목코드',
                        inputAttrTpl: "data-qtip='품목코드'",
                        inputType: 'search',
                        enableKeyEvents: true,
                      },
                      {
                        xtype: 'textfield',
                        itemId: 'serchMaterialName',
                        emptyText: '품목명',
                        inputAttrTpl: "data-qtip='품목명'",
                        inputType: 'search',
                        enableKeyEvents: true,
                      },
                      {
                        xtype: 'textfield',
                        itemId: 'serchMaterialSpec',
                        emptyText: '규격',
                        inputAttrTpl: "data-qtip='규격'",
                        inputType: 'search',
                        enableKeyEvents: true,
                      },
                      {
                        xtype: 'textfield',
                        itemId: 'serchSaleDeptName',
                        emptyText: '실적부서',
                        inputAttrTpl: "data-qtip='실적부서'",
                        inputType: 'search',
                        enableKeyEvents: true,
                      },
                      {
                        xtype: 'textfield',
                        itemId: 'serchCustOrderNo',
                        emptyText: '고객발주번호',
                        inputAttrTpl: "data-qtip='고객발주번호'",
                        inputType: 'search',
                        enableKeyEvents: true,
                      },
                      {
                        xtype: 'textfield',
                        itemId: 'serchOrderNo',
                        emptyText: '수주번호',
                        inputAttrTpl: "data-qtip='수주번호'",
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
                        value: '3',
                        publishes: 'value',
                        forceSelection: true,
                        editable: true,
                      },
                      {
                        xtype: 'tagfield',
                        itemId: 'cboStatusGbn',
                        emptyText: '수주상태',
                        autoEl: {
                          'data-qtip': '수주상태',
                        },
                        queryMode: 'local',
                        displayField: 'CODE_NAME',
                        valueField: 'CODE_ID',
                        bind: {
                          store: '{cboStoreOrderStatus}',
                        },
                        value: '0,1,2',
                        publishes: 'value',
                        forceSelection: true,
                        editable: true,
                      },
                      {
                        xtype: 'textfield',
                        itemId: 'serchBuyer',
                        emptyText: 'Buyer',
                        autoEl: {
                          'data-qtip': 'Buyer',
                        },
                        valueTag: '',
                        inputType: 'search',
                        selectOnFocus: true,
                        enableKeyEvents: true,
                        // readOnly: true,
                        editable: false,
                        // readOnlyCls: 'fieldReadOnlyCls',
                        triggers: {
                          search: {
                            cls: 'x-form-search-trigger',
                            hideOnReadOnly: false,
                            handler: 'onOpenWindow',
                          },
                          clear: {
                            cls: 'x-form-clear-trigger',
                            hidden: true,
                            hideOnReadOnly: false,
                            handler: 'onClearTrigger',
                          },
                        },
                        enableKeyEvents: true,
                      },
                      {
                        xtype: 'textfield',
                        itemId: 'serchBuyerCode',
                        valueTag: '',
                        inputType: 'search',
                        selectOnFocus: true,
                        // allowBlank: false,
                        enableKeyEvents: true,
                        hidden: true,
                      },
                      {
                        xtype: 'textfield',
                        itemId: 'SearchConsignee',
                        emptyText: 'Consignee',
                        autoEl: {
                          'data-qtip': 'Consignee',
                        },
                        valueTag: '',
                        inputType: 'search',
                        selectOnFocus: true,
                        enableKeyEvents: true,
                        // readOnly: true,
                        editable: false,
                        // readOnlyCls: 'fieldReadOnlyCls',
                        triggers: {
                          search: {
                            cls: 'x-form-search-trigger',
                            hideOnReadOnly: false,
                            handler: 'onOpenWindow',
                          },
                          clear: {
                            cls: 'x-form-clear-trigger',
                            hidden: true,
                            hideOnReadOnly: false,
                            handler: 'onClearTrigger',
                          },
                        },
                        enableKeyEvents: true,
                      },
                      {
                        xtype: 'textfield',
                        itemId: 'SearchConsigneeCode',
                        valueTag: '',
                        inputType: 'search',
                        selectOnFocus: true,
                        // allowBlank: false,
                        enableKeyEvents: true,
                        hidden: true,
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
                  emptyText: '수주번호, 영업담당자, 거래처, 품목명, 규격',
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
      title: replaceLocale('Order현황'),
      itemId: 'gridOrderItem',
      flex: 1,
      bind: {
        store: '{storeOrderItem}',
      },
      stateful: true,
      stateId: 'WSA327_VW_gridOrderList_V2' + window.sessionStorage.getItem('loginFlagUser'),

      // selModel: {
      //   type: 'spreadsheet',
      //   columnSelect: true,
      //   extensible: false,
      // },

      // plugins: [
      //   {
      //     ptype: 'gridexporter',
      //   },
      //   {
      //     ptype: 'clipboard',
      //   },
      // ],

      tools: [
        {
          xtype: 'button',
          text: replaceLocale('Order등록으로 이동'),
          itemId: 'btn_Move_WSA312',
          margin: '0 5 0 0',
          ui: 'btnCls_other2',
        },
        {
          xtype: 'button',
          text: replaceLocale('제조원가내역서'),
          itemId: 'btn_Move_WCS503',
          ui: 'btnCls_other2',
          hidden: true,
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
          summaryRenderer: function (value, summaryData, dataIndex, metaData) {
            return '합계';
          },
        },
        {
          align: 'center',
          dataIndex: 'ORDER_NO',
          width: 120,
          text: replaceLocale('수주번호'),
          locked: true,
          renderer: function (value, meta, record) {
            meta.tdCls = 'fontImpotantCls';
            return value;
          },
        },
        {
          text: replaceLocale('구분'),
          dataIndex: 'ORDER_GBN',
          align: 'center',
          width: 60,
          locked: true,
          renderer: 'onRenderer_ORDER_GBN',
          exportRenderer: true,
        },
        {
          text: replaceLocale('상태'),
          dataIndex: 'STATUS_GBN_NAME',
          align: 'center',
          width: 60,
          locked: true,
        },
        {
          xtype: 'datecolumn',
          text: replaceLocale('수주일'),
          dataIndex: 'ORDER_DATE',
          width: 90,
          editor: null,
        },
        {
          text: replaceLocale('사업장코드'),
          dataIndex: 'PLANT_CODE',
          width: 0,
        },
        {
          text: replaceLocale('사업장'),
          dataIndex: 'PLANT_CODE',
          align: 'center',
          width: 90,
          editor: null,
          renderer: 'onRenderer_PLANT_CODE',
          exportRenderer: true,
        },
        {
          text: replaceLocale('고객발주번호'),
          dataIndex: 'CUST_ORDER_NOD',
          width: 120,
          editor: null,
        },
        {
          text: replaceLocale('P/I No'),
          dataIndex: 'PI_NO',
          align: 'center',
          width: 120,
          editor: null,
        },
        {
          text: replaceLocale('Buyer'),
          dataIndex: 'CUSTOMER_ENG_NAME',
          width: 180,
          editor: null,
        },
        {
          text: replaceLocale('Consignee'),
          dataIndex: 'CONSIGNEE_ENG_NAME',
          width: 180,
          editor: null,
        },
        {
          text: replaceLocale('실적부서'),
          dataIndex: 'SALE_DEPT_NAME',
          align: 'center',
          width: 90,
          editor: null,
        },
        {
          text: replaceLocale('영업' + '<br>담당'),
          dataIndex: 'SALE_MAN_NAME',
          align: 'center',
          editor: null,
        },
        // {
        //   text: replaceLocale('통보' + '<br>횟수'),
        //   dataIndex: 'WF_CNT',
        //   width: 50,
        //   align: 'center',
        // },
        {
          text: replaceLocale('첨부' + '<br>문서'),
          dataIndex: 'DOCU_CNT',
          align: 'center',
          width: 50,
        },
        {
          text: replaceLocale('품목코드'),
          dataIndex: 'ITEM_CODE',
          width: 80,
          align: 'center',
        },
        {
          text: replaceLocale('품목명'),
          dataIndex: 'MATERIAL_NAME',
          width: 200,
        },
        {
          text: replaceLocale('규격'),
          dataIndex: 'MATERIAL_SPEC',
          width: 200,
        },
        {
          text: replaceLocale('출하' + '<br>Inter-Lock'),
          dataIndex: 'INTER_LOCK_FLAG_NAME',
          align: 'center',
          width: 100,
          renderer: function (value, meta, record) {
            if (value === 'Lock진행') {
              meta.tdStyle = 'color:red;';
            }
            return value;
          },
        },
        {
          dataIndex: 'DIVIDED',
          xtype: 'checkcolumn',
          text: replaceLocale('K/D'),
          disabled: true,
        },
        {
          dataIndex: 'CNT',
          text: replaceLocale('K/D정보'),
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
          dataIndex: 'ORDER_QTY',
          xtype: 'numbercolumn',
          text: replaceLocale('수주량'),
          editor: null,
          exportStyle: {
            format: '#,##0;-#,##0',
            autoFitWidth: true,
            alignment: {
              horizontal: 'Right',
            },
          },
        },
        {
          dataIndex: 'STD_UPRICE',
          xtype: 'numbercolumn',
          text: replaceLocale('원화단가'),
          editor: null,
        },
        {
          text: replaceLocale('직접제조원가'),
          columns: [
            {
              xtype: 'numbercolumn',
              text: replaceLocale('합계'),
              dataIndex: 'SUM_COST',
              editor: null,
            },
            {
              xtype: 'numbercolumn',
              format: '0,000.0',
              text: replaceLocale('%'),
              dataIndex: 'COST_RATE',
              editor: null,
            },
            {
              xtype: 'numbercolumn',
              text: replaceLocale('재료비'),
              dataIndex: 'LABOR_COST',
              editor: null,
            },
            {
              xtype: 'numbercolumn',
              text: replaceLocale('조립비'),
              dataIndex: 'LABOR_COST1',
              editor: null,
            },
            {
              xtype: 'numbercolumn',
              text: replaceLocale('기타노무비'),
              dataIndex: 'LABOR_COST2',
              editor: null,
            },
          ],
        },
        {
          xtype: 'numbercolumn',
          text: replaceLocale('원화금액'),
          dataIndex: 'ORDER_AMOUNT',
          summaryType: 'sum',
          editor: null,
          width: 120,
          format: '0,000.00',
          summaryRenderer: function (value, summaryData, dataIndex, metaData) {
            metaData.style = 'border-bottom:2px solid #3867E8;color:#3867E8';
            return Ext.util.Format.number(value, '0,000.00');
          },
        },
        {
          text: replaceLocale('Buyer'),
          columns: [
            {
              xtype: 'numbercolumn',
              text: replaceLocale('외화단가'),
              dataIndex: 'F_UPRICE',
              width: 120,
              editor: null,
            },
            {
              xtype: 'numbercolumn',
              text: replaceLocale('외화금액'),
              dataIndex: 'F_AMOUNT',
              summaryType: 'sum',
              editor: null,
              width: 120,
              format: '0,000.00',
              summaryRenderer: function (
                value,
                summaryData,
                dataIndex,
                metaData
              ) {
                metaData.style =
                  'border-bottom:2px solid #3867E8;color:#3867E8';
                return Ext.util.Format.number(value, '0,000.00');
              },
            },
          ],
        },
        {
          text: replaceLocale('Consignee'),
          columns: [
            {
              xtype: 'numbercolumn',
              text: replaceLocale('외화단가'),
              dataIndex: 'F_UPRICE2',
              width: 120,
              editor: null,
            },
            {
              xtype: 'numbercolumn',
              text: replaceLocale('외화금액'),
              dataIndex: 'F_AMOUNT2',
              summaryType: 'sum',
              editor: null,
              width: 120,
              format: '0,000.00',
              summaryRenderer: function (
                value,
                summaryData,
                dataIndex,
                metaData
              ) {
                metaData.style =
                  'border-bottom:2px solid #3867E8;color:#3867E8';
                return Ext.util.Format.number(value, '0,000.00');
              },
            },
          ],
        },
        {
          xtype: 'datecolumn',
          text: replaceLocale('납기일'),
          dataIndex: 'DELIVERY_DATE',
          editor: null,
        },
        {
          xtype: 'numbercolumn',
          text: replaceLocale('변경' + '<br>차수'),
          dataIndex: 'CHANGE_CNT',
          align: 'center',
          editor: null,
        },
        {
          text: replaceLocale('고객발주번호'),
          columns: [
            {
              text: replaceLocale('Buyer'),
              dataIndex: 'CUST_ORDER_NOD',
              editor: null,
            },
            {
              text: replaceLocale('Consignee'),
              dataIndex: 'CONSIGNEE_ORDER_NOD',
              editor: null,
            },
            {
              dataIndex: 'CONSIGNEE_NAME',
              hidden: true,
            },
          ],
        },
        {
          text: replaceLocale('주문개요'),
          dataIndex: 'BIGO',
          name: 'BIGO',
          width: 120,
        },
        {
          text: replaceLocale('포장방법'),
          dataIndex: 'BOX_METHOD',
          editor: null,
        },
        {
          text: replaceLocale('비고'),
          dataIndex: 'REMARK',
          width: 300,
          editor: null,
        },
        {
          xtype: 'datecolumn',
          text: replaceLocale('등록일'),
          dataIndex: 'OPTIME',
        },
        {
          text: '작성자 사번',
          align: 'center',
          width: 0,
          dataIndex: '',
          exportStyle: {
            width: 0,
          },
        },
        {
          text: 'ORDER_SEQNO',
          align: 'center',
          width: 0,
          dataIndex: '',
          exportStyle: {
            width: 0,
          },
        },
      ],
    },
  ],
});
