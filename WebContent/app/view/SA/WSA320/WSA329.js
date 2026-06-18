/***************************************************************************
 * 프로그램명 : 영업관리 > 출고관리 > 업체별 출고현황
 * 파  일  명 : WSA329
 * 작  성  자 : 김유진
 * 작  성  일 : 2023.10.30
 * 테  이  블 : 
 * 참조 테이블: 
 * 수정이력 
 *    1. 
 *       - 수정자   : 
 *       - 수정내역 : 

 * 설      명 : 업체별 출고현황 view
 ***************************************************************************/
Ext.define('iPlusERP.view.SA.WSA320.WSA329', {
  extend: 'Ext.panel.Panel',
  xtype: 'WSA329',

  controller: 'WSA329',
  viewModel: 'WSA329',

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
                  text: replaceLocale('출고일'),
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
                  text: replaceLocale('송장일'),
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
                        itemId: 'serchOrderNo',
                        emptyText: '수주번호',
                        inputAttrTpl: "data-qtip='수주번호'",
                        inputType: 'search',
                        enableKeyEvents: true,
                      },
                      {
                        xtype: 'textfield',
                        itemId: 'serchShippingNo',
                        emptyText: '출고번호',
                        inputAttrTpl: "data-qtip='출고번호'",
                        inputType: 'search',
                        enableKeyEvents: true,
                      },
                      {
                        xtype: 'textfield',
                        itemId: 'SearchConsignee',
                        emptyText: 'Consignee',
                        inputAttrTpl: "data-qtip='Consignee'",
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
                        xtype: 'textfield',
                        itemId: 'serchCustomer',
                        emptyText: '거래처',
                        autoEl: {
                          'data-qtip': '거래처',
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
                      },
                      {
                        xtype: 'textfield',
                        itemId: 'serchCustCode',
                        valueTag: '',
                        inputType: 'search',
                        selectOnFocus: true,
                        // allowBlank: false,
                        enableKeyEvents: true,
                        hidden: true,
                      },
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
                        publishes: 'value',
                        forceSelection: true,
                        editable: true,
                      },
                      {
                        xtype: 'tagfield',
                        itemId: 'cboMatCataGbn',
                        emptyText: '품목계정',
                        autoEl: {
                          'data-qtip': '품목계정',
                        },
                        queryMode: 'local',
                        displayField: 'CODE_NAME',
                        valueField: 'CODE_ID',
                        bind: {
                          store: '{cboMatCataGbn}',
                        },
                        publishes: 'value',
                        forceSelection: true,
                        filterPickList: true,
                        editable: true,
                        //value: '999',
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
      // title: replaceLocale('업체별 출고현황'),
      itemId: 'gridRelesedList',
      stateful: true,
      stateId: 'WSA329_grid_01_v1' + window.sessionStorage.getItem('loginFlagUser'),
      flex: 1,
      // enableLocking: true,
      bind: {
        store: '{storeRelesedList}',
      },
      selModel: {
        type: 'spreadsheet',
        columnSelect: true,
        extensible: false,
        // pruneRemoved: false,
        // extensible: null,
      },
      plugins: [
        {
          ptype: 'gridexporter',
        },
        {
          ptype: 'gridfilters',
        },
        {
          ptype: 'clipboard',
        },
      ],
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
                          name: 'SHIPPING_AMOUNT',
                          itemId: 'SHIPPING_AMOUNT',
                          fieldLabel: replaceLocale('출고금액'),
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
                          name: 'SHIPPING_TAX_AMOUNT',
                          itemId: 'SHIPPING_TAX_AMOUNT',
                          fieldLabel: replaceLocale('부가세액'),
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
                          name: 'TOTAL_SHIPPING_AMOUNT',
                          itemId: 'TOTAL_SHIPPING_AMOUNT',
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
                          name: 'STD_MANU_COST',
                          itemId: 'STD_MANU_COST',
                          fieldLabel: replaceLocale('표준 제조금액'),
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
                          name: 'FULL_AMOUNT',
                          itemId: 'FULL_AMOUNT',
                          fieldLabel: replaceLocale('가득액'),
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
                          name: 'FULL_PER',
                          itemId: 'FULL_PER',
                          fieldLabel: replaceLocale('가득율(%)'),
                          decimalPrecision: 2,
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
        // {
        //     xtype: 'button',
        //     text: replaceLocale('제품재고'),
        //     itemId: 'btn_Move_WSA312', // 수정하기
        //     ui: 'btnCls_other2',
        //     hidden: true
        // }
      ],
      columns: [
        // {
        //   xtype: 'rownumberer',
        //   summaryRenderer: function (value, summaryData, dataIndex, metaData) {
        //     return '합계';
        //   },
        // },
        {
          align: 'center',
          dataIndex: 'ORDER_NO',
          width: 110,
          text: replaceLocale('수주번호'),
          locked: true,
          renderer: function (value, meta, record) {
            meta.tdCls = 'fontImpotantCls';
            return value;
          },
        },
        {
          text: replaceLocale('구분'),
          dataIndex: 'ORDER_GBN_NAME',
          align: 'center',
          width: 60,
          locked: true,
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
          text: replaceLocale('업종'),
          dataIndex: 'CUST_ITEM_NAME',
          width: 90,
          align: 'center',
        },
        {
          text: replaceLocale('거래처'),
          dataIndex: 'CUSTOMER_NAME',
          width: 160,
        },
        {
          text: replaceLocale('영업<br>담당'),
          dataIndex: 'SALE_MAN_NAME',
          width: 90,
          align: 'center',
        },
        {
          text: replaceLocale('대분류'),
          dataIndex: 'ITEM_KIND_NAME1',
          width: 90,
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
          // renderer: function (value, meta, record) {
          //     if (value == '1') {
          //         meta.tdStyle = 'background-color:#d9d9d9;color:#000;font-weight:bold;';
          //         value = '설정됨';
          //     } else {
          //         value = '';
          //     }
          //     return value;
          // },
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
          width: 50,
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
          text: replaceLocale('수주량'),
          dataIndex: 'ORDER_QTY',
          width: 100,
          format: '#,000.0',
          summaryType: function (records) {
            let total = 0;
            let seenKeys = new Set();

            records.forEach((record) => {
              const orderNo = record.get('ORDER_NO');
              const orderSeqNo = record.get('ORDER_SEQNO');
              const key = `${orderNo}_${orderSeqNo}`;

              // 수주번호 와 수주순번이 다른 경우만 더하기
              //(  If tOrderNo + CStr(tOrderSeqNo) <> Trim(RS("ORDER_NO")) + CStr(RS("ORDER_SEQNO")) Then)
              if (!seenKeys.has(key)) {
                total += record.get('ORDER_QTY') || 0;
                seenKeys.add(key);
              }
            });

            return total;
          },
          // summaryType: 'sum', // 함수로 변경
          editor: null,
          summaryRenderer: function (value, summaryData, dataIndex, metaData) {
            metaData.style = 'border-bottom:2px solid #3867E8;color:#3867E8';
            return Ext.util.Format.number(value, '#,###.0');
          },
        },
        {
          xtype: 'datecolumn',
          text: replaceLocale('출고요청일'),
          dataIndex: 'SHIP_REQ_DATE',
          editor: null,
        },
        {
          xtype: 'datecolumn',
          text: replaceLocale('출고일'),
          dataIndex: 'SHIPPING_DATE',
          editor: null,
        },
        {
          text: replaceLocale('지연사유'),
          dataIndex: 'DELIVERY_LATE_NAME',
          width: 100,
        },
        {
          xtype: 'datecolumn',
          text: replaceLocale('송장일'),
          dataIndex: 'LEAVE_DATE',
          editor: null,
        },
        {
          xtype: 'numbercolumn',
          text: replaceLocale('출고량'),
          dataIndex: 'SHIPPING_QTY',
          format: '#,000.0',
          summaryType: 'sum',
          editor: null,
          summaryRenderer: function (value, summaryData, dataIndex, metaData) {
            metaData.style = 'border-bottom:2px solid #3867E8;color:#3867E8';
            return Ext.util.Format.number(value, '#,###.0');
          },
        },
        {
          xtype: 'numbercolumn',
          text: replaceLocale('단가'),
          dataIndex: 'SHIPPING_UPRICE',
          format: '#,000',
          width: 100,
          editor: null,
        },
        {
          xtype: 'numbercolumn',
          text: replaceLocale('출고금액'),
          dataIndex: 'SHIPPING_AMOUNT',
          format: '#,000',
          summaryType: 'sum',
          width: 120,
          editor: null,
          summaryRenderer: function (value, summaryData, dataIndex, metaData) {
            metaData.style = 'border-bottom:2px solid #3867E8;color:#3867E8';
            return Ext.util.Format.number(value, '#,###');
          },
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
          text: replaceLocale('부가세액'),
          dataIndex: 'SHIPPING_TAX_AMOUNT',
          format: '#,000',
          width: 120,
          summaryType: 'sum',
          editor: null,
          summaryRenderer: function (value, summaryData, dataIndex, metaData) {
            metaData.style = 'border-bottom:2px solid #3867E8;color:#3867E8';
            return Ext.util.Format.number(value, '#,###');
          },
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
          text: replaceLocale('합계금액'),
          dataIndex: 'TOTAL_SHIPPING_AMOUNT',
          format: '#,000',
          width: 120,
          summaryType: 'sum',
          editor: null,
          summaryRenderer: function (value, summaryData, dataIndex, metaData) {
            metaData.style = 'border-bottom:2px solid #3867E8;color:#3867E8';
            return Ext.util.Format.number(value, '#,###');
          },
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
          text: replaceLocale('표준 제조<br>단가'),
          dataIndex: 'STD_COST',
          width: 120,
          format: '#,000',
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
          xtype: 'numbercolumn',
          text: replaceLocale('표준 제조금액'),
          dataIndex: 'STD_MANU_COST',
          format: '#,000',
          editor: null,
          width: 150,
          summaryType: 'sum',
          summaryRenderer: function (value, summaryData, dataIndex, metaData) {
            metaData.style = 'border-bottom:2px solid #3867E8;color:#3867E8';
            return Ext.util.Format.number(value, '#,###');
          },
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
          text: replaceLocale('가득액<br>(단가-표준제조원가)'),
          dataIndex: 'FULL_AMOUNT',
          format: '#,000',
          width: 150,
          editor: null,
          summaryType: 'sum',
          summaryRenderer: function (value, summaryData, dataIndex, metaData) {
            metaData.style = 'border-bottom:2px solid #3867E8;color:#3867E8';
            return Ext.util.Format.number(value, '#,###');
          },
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
          text: replaceLocale('가득율'),
          dataIndex: 'FULL_PER',
          format: '#,000.00%',
          editor: null,
          width: 100,
          summaryType: 'average',
          summaryRenderer: function (value, summaryData, dataIndex, metaData) {
            //metaData.style = 'padding-top:5px;text-align:right';
            metaData.style = 'border-bottom:2px solid #3867E8;color:#3867E8';
            var per =
              (this.up('grid').getStore().sum('FULL_AMOUNT') /
                this.up('grid').getStore().sum('SHIPPING_AMOUNT')) *
              100; // rownumber

            if (this.up('grid').getStore().sum('FULL_PER') == '0') {
              return '0%';
            } else {
              if (per > 0) {
                return Ext.util.Format.number(per, '0,000.00%');
              }
            }
          },
        },
        {
          xtype: 'gridcolumn',
          text: replaceLocale('출고번호'),
          dataIndex: 'SHIPPING_NO',
          width: 110,
          align: 'center',
        },
        {
          text: 'ORDER_SEQNO',
          align: 'center',
          width: 0,
          dataIndex: 'ORDER_SEQNO',
          exportStyle: {
            width: 5,
          },
        },
        {
          text: replaceLocale('비고'),
          dataIndex: 'REMARK',
          width: 200,
        },
        {
          text: replaceLocale('Consignee'),
          dataIndex: 'CONSIGNEE_NAME',
          width: 200,
        },
        {
          text: replaceLocale('사업장'),
          dataIndex: 'PLANT_CODE',
          align: 'center',
          width: 80,
          renderer: 'onRenderer_PLANT_CODE',
          ignoreExport: true,
        },
      ],
    },
  ],
});
