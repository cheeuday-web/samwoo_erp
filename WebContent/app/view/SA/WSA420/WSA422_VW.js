/***************************************************************************
 * 프로그램명 : 영업관리 > 출고관리 > Invoice 현황
 * 파  일  명 : WSA422_VW
 * 작  성  자 : 김유진
 * 작  성  일 : 2023.09.15
 * 테  이  블 : TSA405, TSA406, TSA307, TSA308
 * 참조 테이블: TCO601, TSA403, TIN122, TIN114, TCO101, TSA308A, TCO403, TSA111
 * 
 * 수정이력 
 *    1. 
 *       - 수정자   : 
 *       - 수정내역 : 

 * 설      명 : Invoice 현황 view
 ***************************************************************************/
Ext.define('iPlusERP.view.SA.WSA320.WSA422_VW', {
  extend: 'Ext.panel.Panel',
  xtype: 'WSA422_VW',

  controller: 'WSA422',
  viewModel: 'WSA422',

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
                  text: replaceLocale('출고의뢰일'),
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
                        xtype: 'datefield',
                        itemId: 'df_Search02_ToDate',
                        emptyText: 'From',
                        width: 130,
                        //value: Ext.Date.add(new Date(), Ext.Date.MONTH, -1),
                        padding: '5 0',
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
                  ytype: true,
                  text: '검색어',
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
                  emptyText:
                    '출고의뢰번호, 수주번호, 영업담당자, 거래처, 품목명, 규격, 고객발주번호',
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
      title: replaceLocale('Invoice 현황'),
      itemId: 'gridInvoiceItem',
      stateful: true,
      stateId:
        'WSA422_VW_gridInvoiceItem_V6' +
        window.sessionStorage.getItem('loginFlagUser'),
      flex: 1,
      bind: {
        store: '{storeInvoiceItem}',
      },
      tools: [
        {
          xtype: 'button',
          text: replaceLocale('Invoice 등록으로 이동'),
          itemId: 'btn_Move_WSA421',
          margin: '0 5 0 0',
          ui: 'btnCls_other2',
        },
      ],
      columns: [
        {
          xtype: 'rownumberer',
        },
        // 멀티출력물 인쇄 주석 배포전까지 처리
        {
          xtype: 'checkcolumn',
          text: replaceLocale('인쇄'),
          dataIndex: 'SELECT',
          align: 'center',
          headerCheckbox: true,
          locked: true,
        },
        {
          text: replaceLocale('Invoice 구분'),
          align: 'center',
          dataIndex: 'GBN',
          locked: true,
        },
        {
          text: replaceLocale('출고의뢰번호'),
          dataIndex: 'SHIPPLAN_SEQ',
          align: 'center',
          width: 120,
          locked: true,
          renderer: function (value, meta, record) {
            meta.tdCls = 'fontImpotantCls';
            return value;
          },
        },
        {
          xtype: 'datecolumn',
          text: replaceLocale('출고의뢰일'),
          dataIndex: 'SHIP_ORDER_DATE',
          locked: true,
          editor: null,
        },
        {
          text: replaceLocale('의뢰자'),
          dataIndex: 'BASE_NAME',
          align: 'center',
        },
        {
          text: replaceLocale('수주번호'),
          dataIndex: 'ORDER_NO',
          align: 'center',
        },
        {
          text: replaceLocale('구분'),
          dataIndex: 'ORDER_GBN_NAME',
          align: 'center',
        },
        {
          text: replaceLocale('상태'),
          dataIndex: 'STATUS_GBN_NAME',
          align: 'center',
        },
        {
          xtype: 'datecolumn',
          text: replaceLocale('수주일'),
          dataIndex: 'ORDER_DATE',
          width: 90,
          editor: null,
        },
        {
          text: '고객발주번호',
          align: 'center',
          width: 0,
          dataIndex: 'CUST_ORDER_NO',
          exportStyle: {
            width: 5,
          },
        },
        {
          text: replaceLocale('Buyer'),
          dataIndex: 'CUSTOMER_NAME',
          width: 200,
        },
        {
          text: replaceLocale('Consignee'),
          dataIndex: 'CONSIGNEE_NAME',
          width: 200,
        },
        {
          text: replaceLocale('실적부서'),
          dataIndex: 'SALE_DEPT_NAME',
          align: 'center',
          width: 90,
        },
        {
          text: replaceLocale('영업담당'),
          dataIndex: 'SALE_EMP_NAME',
          align: 'center',
          width: 80,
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
          text: 'DESC1',
          align: 'center',
          width: 0,
          dataIndex: 'DESC1',
          exportStyle: {
            width: 5,
          },
        },
        {
          text: 'DESC2',
          align: 'center',
          width: 0,
          dataIndex: 'DESC2',
          exportStyle: {
            width: 5,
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
          width: 80,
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
          xtype: 'checkcolumn',
          text: replaceLocale('출하검사' + '<bR>요청'),
          width: 80,
          dataIndex: 'INSPECT_REQ_FLAG',
          editor: null,
          disabled: true,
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
          text: replaceLocale('출고의뢰량'),
          dataIndex: 'SHIP_ORDER_QTY',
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
          text: replaceLocale('기출고량'),
          dataIndex: 'SHIPPING_QTY',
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
          text: '현재고량',
          columns: [
            {
              xtype: 'numbercolumn',
              text: replaceLocale('CNT'),
              dataIndex: 'NOW_QTY1',
              editor: null,
              width: 80,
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
              text: replaceLocale('CAB'),
              dataIndex: 'NOW_QTY2',
              editor: null,
              width: 80,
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
              text: replaceLocale('EVC'),
              dataIndex: 'NOW_QTY3',
              editor: null,
              width: 80,
              exportStyle: {
                format: '#,##0;-#,##0',
                autoFitWidth: true,
                alignment: {
                  horizontal: 'Right',
                },
              },
            },
          ],
        },
        {
          xtype: 'datecolumn',
          text: replaceLocale('출고요청일'),
          dataIndex: 'SHIP_REQ_DATE',
          editor: null,
          renderer: function (value) {
            if (!value) {
              return '<span>미정</span>';
            }

            if (Ext.isDate(value)) {
              return Ext.Date.format(value, 'Y/m/d');
            }

            // 문자열/숫자 들어오는 경우
            return Ext.Date.format(new Date(value), 'Y/m/d');
          },
        },
        {
          xtype: 'datecolumn',
          text: replaceLocale('납기일'),
          dataIndex: 'DELIVERY_DATE',
          editor: null,
        },
        {
          text: replaceLocale('참조사항'),
          dataIndex: 'REMARK2',
          width: 400,
        },
        {
          text: replaceLocale('고객발주번호' + '<br>(Buyer)'),
          dataIndex: 'CUST_ORDER_NO',
          width: 120,
        },
        {
          text: replaceLocale('고객발주번호' + '<br>(Conginee)'),
          dataIndex: 'CONSIGNEE_ORDER_NO',
          width: 120,
        },
        {
          text: '사업장코드',
          align: 'center',
          width: 0,
          dataIndex: 'PLANT_CODE',
          exportStyle: {
            width: 5,
          },
        },
        {
          text: replaceLocale('사업장'),
          dataIndex: 'PLANT_CODE',
          align: 'center',
          width: 90,
          renderer: 'onRenderer_PLANT_CODE',
          exportRenderer: true,
        },
        {
          text: 'SHIP_ORDER_SEQNO',
          align: 'center',
          width: 0,
          dataIndex: 'SHIP_ORDER_SEQNO',
          exportStyle: {
            width: 5,
          },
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
      ],
    },
    {
      xtype: 'fieldcontainer',
      layout: 'hbox',
      hidden: true,
      items: [
        {
          xtype: 'component',
          html:
            '<form id="viewerForm_WSA422">' +
            '<input name="SHIP_ORDER_NO">' +
            '<input name="SHIP_ORDER_SEQNO">' +
            '<input name="FACTORY_CODE">' +
            '</form>', //TO_DO 생각하기
        },
      ],
    },
  ],
});
