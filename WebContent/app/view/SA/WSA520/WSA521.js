/***************************************************************************
 * 프로그램명 : 구매관리 > 제품출고관리 > 제품출고처리
 * 파  일  명 : WSA521
 * 작  성  자 : 김유진
 * 작  성  일 : 2024.11.13
 * 테  이  블 :
 * 참조 테이블:
 * 수정이력
 *    1.//
 *       - 수정자   :
 *       - 수정내역 :
 * 설      명 : 제품출고처리 viEW
 ***************************************************************************/
Ext.define('iPlusERP.view.SA.SA520.WSA521', {
  extend: 'Ext.panel.Panel',
  xtype: 'WSA521',

  controller: 'WSA521',
  viewModel: {
    type: 'WSA521',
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
                  text: '출고요청일',
                  cls: 'bold-button-text', // 추가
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
                        allowBlank: false,
                        width: 130,
                        value: Ext.Date.add(new Date(), Ext.Date.MONTH, -1),
                        padding: '5 0',
                      },
                      {
                        xtype: 'datefield',
                        itemId: 'df_Search01_FromDate',
                        emptyText: 'To',
                        allowBlank: false,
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
                  cls: 'bold-button-text', // 추가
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
                  cls: 'bold-button-text', // 추가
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
                        emptyText: '거래처통합검색',
                        autoEl: {
                          'data-qtip': '거래처통합검색',
                        },
                        enableKeyEvents: true,
                      },
                      // {
                      //     xtype: 'textfield',
                      //     itemId: 'SearchItem',
                      //     emptyText: '품목통합검색', // 품목코드
                      //     autoEl: {
                      //         'data-qtip': '품목통합검색',
                      //     },
                      //     enableKeyEvents: true,
                      // },
                      {
                        xtype: 'textfield',
                        itemId: 'SearchItemCode',
                        emptyText: '품목코드',
                        autoEl: {
                          'data-qtip': '품목코드',
                        },
                        enableKeyEvents: true,
                      },
                      {
                        xtype: 'textfield',
                        itemId: 'SearchItemName',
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
                        itemId: 'SearchDeptName',
                        emptyText: '실적부서',
                        autoEl: {
                          'data-qtip': '실적부서',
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
                        itemId: 'serchShipOrderNo',
                        emptyText: '출고의뢰번호',
                        autoEl: {
                          'data-qtip': '출고의뢰번호',
                        },
                        enableKeyEvents: true,
                      },
                      {
                        xtype: 'textfield',
                        itemId: 'tfSaleManCode',
                        name: 'SALE_MAN_CODE',
                        emptyText: '영업담당자',
                        autoEl: {
                          'data-qtip': '영업담당자',
                        },
                        // hidden: true,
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
                  cls: 'bold-button-text', // 추가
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
                        itemId: 'cboOrderGbn2',
                        emptyText: '수주구분',
                        autoEl: {
                          'data-qtip': '수주구분',
                        },
                        queryMode: 'local',
                        displayField: 'CODE_NAME',
                        valueField: 'CODE_ID',
                        bind: {
                          store: '{storeCombo_OrderGbn}',
                        },
                        publishes: 'value',
                        forceSelection: true,
                        editable: true,
                      },
                      // {
                      //     xtype: 'textfield',
                      //     itemId: 'tfSaleManName',
                      //     name: 'SALE_MAN_NAME',
                      //     emptyText: '영업담당자',
                      //     autoEl: {
                      //         'data-qtip': '영업담당자',
                      //     },
                      //     editable: false,
                      //     triggers: {
                      //         search: {
                      //             cls: 'x-form-search-trigger',
                      //             handler: 'onOpenWindow',
                      //         },
                      //     },
                      // },
                      // {
                      //     xtype: 'textfield',
                      //     itemId: 'tfSaleManCode',
                      //     name: 'SALE_MAN_CODE',
                      //     emptyText: '영업담당자',
                      //     // hidden: true,
                      // },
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
                  xtype: 'tbspacer',
                  flex: 1,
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
      xtype: 'grid',
      itemId: 'grid_ProdShipment',
      flex: 1,
      // split: true,
      region: 'north',
      columnLines: true,
      bind: {
        store: '{Store_ProdShipment}',
      },

      stateful: true,
      stateId:
        'WSA521_grid_ProdShipment_V4' +
        window.sessionStorage.getItem('loginFlagUser'),

      selModel: {
        type: 'spreadsheet',
        columnSelect: true,
        extensible: false,
      },
      plugins: [
        {
          ptype: 'gridexporter',
        },
        {
          ptype: 'clipboard',
        },
      ],

      tbar: [
        {
          xtype: 'textfield',
          itemId: 'tf_Search',
          fieldLabel: '통합검색',
          emptyText: '수주번호, 영업담당자, 거래처, 품목코드, 품목명, 규격', //Part No, 제조사, S/No, C/S No
          flex: 2,
          inputType: 'search',
          checkChangeBuffer: 300,
          enableKeyEvents: true,
        },
      ],
      columns: [
        // {
        //   xtype: 'rownumberer',
        // },
        {
          xtype: 'checkcolumn',
          dataIndex: 'CHECK_FLAG',
          align: 'center',
          headerCheckbox: true,
          text: '선택',
          locked: true,
        },
        {
          dataIndex: 'SHIPPLAN_SEQ',
          align: 'center',
          width: 110,
          text: '출고의뢰번호',
          locked: true,
          renderer: function (value, meta, record) {
            meta.tdCls = 'fontImpotantCls';
            return value;
          },
        },
        {
          dataIndex: 'INSPECT_NO',
          align: 'center',
          width: 110,
          text: '검사의뢰',
          hidden: true,
        },
        {
          dataIndex: 'INSPECT_SEQNO',
          align: 'center',
          width: 110,
          text: '검사의뢰순번',
          hidden: true,
        },
        {
          dataIndex: 'ORDER_NO',
          align: 'center',
          text: '수주번호',
          width: 110,
        },
        {
          dataIndex: 'ORDER_GBN_NAME',
          align: 'center',
          text: '구분',
          width: 60,
        },
        {
          dataIndex: 'STATUS_GBN_NAME',
          align: 'center',
          text: '상태',
          width: 50,
          renderer: function (value, meta, record) {
            if (value == '확정') {
              meta.tdStyle = 'color:blue;font-weight:bold';
            } else {
              meta.tdStyle = '';
            }
            return value;
          },
        },
        {
          xtype: 'datecolumn',
          dataIndex: 'ORDER_DATE',
          text: '수주일',
        },
        {
          dataIndex: 'CUSTOMER_NAME',
          width: 150,
          text: '거래처',
        },
        {
          dataIndex: 'CONSIGNEE_NAME',
          width: 150,
          text: 'Consignee',
        },
        {
          dataIndex: 'ITEM_CODE',
          width: 80,
          align: 'center',
          text: '품목코드',
        },
        {
          dataIndex: 'MATERIAL_NAME',
          width: 150,
          text: '품목명',

          renderer: function (value, meta, record) {
            meta.tdStyle = 'font-weight:bold;';
            return value;
          },
        },
        {
          dataIndex: 'MATERIAL_SPEC',
          width: 150,
          text: '규격',
        },
        {
          xtype: 'checkcolumn',
          dataIndex: 'INTER_LOCK_FLAG',
          width: 100,
          text: '출하<br>Inter_Lock',
          disabled: true,
        },
        {
          dataIndex: 'UNIT_NAME',
          width: 50,
          align: 'center',
          text: '단<br>위',
        },
        {
          xtype: 'checkcolumn',
          dataIndex: 'DIVIDED',
          text: 'K/D',
          disabled: true,
        },
        {
          dataIndex: 'CNT', //TO_DO: 확인하기
          align: 'center',
          width: 60,
          text: 'K/D<br>정보',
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
          format: '0,000',
          width: 100,
          text: '수주량',
        },
        {
          xtype: 'numbercolumn',
          dataIndex: 'SHIP_ORDER_QTY',
          format: '0,000',
          width: 100,
          text: '출고의뢰량',
        },
        {
          xtype: 'numbercolumn',
          dataIndex: 'GD_QTY',
          format: '0,000',
          width: 100,
          text: '합격량',
        },
        {
          xtype: 'numbercolumn',
          dataIndex: 'PRE_SHIPPING_QTY',
          format: '0,000',
          width: 100,
          text: '기출고량',
        },
        {
          xtype: 'numbercolumn',
          dataIndex: 'GD_PRE_QTY',
          format: '0,000',
          width: 100,
          text: '출고가능량',
        },
        {
          text: '현재고(CNT)',
          sortable: false,
          menuDisabled: true,
          columns: [
            {
              xtype: 'numbercolumn',
              dataIndex: 'PRDCT_NOW_QTY1',
              text: '제품창고',
              fomat: '0,000',
              editor: null,
              width: 100,
              renderer: function (value, meta, record) {
                meta.tdStyle = 'color:black;font-weight:bold;';

                return Ext.util.Format.number(value, '0,000');
              },
              exportRenderer: function (value) {
                return Ext.util.Format.number(value, '0,000');
              },
              sortable: false,
            },
            {
              xtype: 'numbercolumn',
              dataIndex: 'GOODS_NOW_QTY1',
              text: '자재창고',
              fomat: '0,000',
              editor: null,
              width: 100,
              renderer: function (value, meta, record) {
                meta.tdStyle = 'color:black;font-weight:bold;';

                return Ext.util.Format.number(value, '0,000');
              },
              exportRenderer: function (value) {
                return Ext.util.Format.number(value, '0,000');
              },
              sortable: false,
            }
          ]
        },
        {
          text: '현재고(CAB)',
          sortable: false,
          menuDisabled: true,
          columns: [
            {
              xtype: 'numbercolumn',
              dataIndex: 'PRDCT_NOW_QTY2',
              text: '제품창고',
              fomat: '0,000',
              editor: null,
              width: 100,
              sortable: false,
            },
            {
              xtype: 'numbercolumn',
              dataIndex: 'GOODS_NOW_QTY2',
              text: '자재창고',
              fomat: '0,000',
              editor: null,
              width: 100,
              sortable: false,
            }
          ]
        },
        {
          text: '현재고(EVC)',
          sortable: false,
          menuDisabled: true,
          columns: [
            {
              xtype: 'numbercolumn',
              dataIndex: 'PRDCT_NOW_QTY3',
              text: '제품창고',
              fomat: '0,000',
              editor: null,
              width: 100,
              sortable: false,
            },
            {
              xtype: 'numbercolumn',
              dataIndex: 'GOODS_NOW_QTY3',
              text: '자재창고',
              fomat: '0,000',
              editor: null,
              width: 100,
              sortable: false,
            }
          ]
        },
        {
          xtype: 'numbercolumn',
          dataIndex: 'NOW_QTY1',
          format: '0,000',
          width: 100,
          hidden: true,
          text: '현재고량<br>(CNT)',
          renderer: function (value, meta, record) {
            meta.tdStyle = 'color:black;font-weight:bold;';

            return Ext.util.Format.number(value, '0,000');
          },
          exportRenderer: function (value) {
            return Ext.util.Format.number(value, '0,000');
          },
        },
        {
          xtype: 'numbercolumn',
          dataIndex: 'NOW_QTY2',
          format: '0,000',
          width: 100,
          hidden: true,
          text: '현재고량<br>(CA)',
        },
        {
          xtype: 'numbercolumn',
          dataIndex: 'NOW_QTY3',
          format: '0,000',
          width: 100,
          hidden: true,
          text: '현재고량<br>(EVC)',
        },
        {
          xtype: 'numbercolumn',
          dataIndex: 'WAIT_WAREHOUSE_QTY',
          format: '0,000',
          width: 100,
          hidden: true,
          text: '대기창고수량',
        },
        {
          xtype: 'datecolumn',
          dataIndex: 'DELIVERY_DATE',
          text: '납기일',
        },
        {
          xtype: 'datecolumn',
          dataIndex: 'SHIP_REQ_DATE',
          text: '출고요청일',
        },
        {
          dataIndex: 'CHANGE_CNT',
          align: 'center',
          width: 70,
          text: '변경차수',
        },
        {
          dataIndex: 'BIGO',
          text: '주문개요',
          width: 150,
        },
        {
          dataIndex: 'BOX_METHOD',
          text: '포장방법',
        },
        {
          dataIndex: 'REMARK',
          width: 250,
          text: '비고',
          renderer: function (value, meta) {
            meta.tdStyle = 'background-color:#87CEEB;';
            return value;
          },
        },
        {
          xtype: 'numbercolumn',
          format: '0,000',
          dataIndex: 'ORDER_PRICE',
          text: '단가',
          width: 100,
        },
        {
          xtype: 'numbercolumn',
          format: '0,000',
          dataIndex: 'ORDER_AMOUNT',
          text: '공급가액',
          width: 100,
        },
        {
          xtype: 'numbercolumn',
          format: '0,000',
          dataIndex: 'ORDER_TAX_AMOUNT',
          text: '세액',
        },
        {
          xtype: 'checkcolumn',
          dataIndex: 'VAT_INC_FLAG',
          text: '부가세',
          width: 70,
          disabled: true,
        },
        {
          dataIndex: 'WAREHOUSE_PLANT_NAME',
          text: '창고명',
          align: 'center',
          width: 70,
        },
        {
          xtype: 'checkcolumn',
          dataIndex: 'PROD_END_FLAG',
          text: '생산<br>완료',
          disabled: true,
        },
      ],
    },
    {
      xtype: 'splitter',
      style: 'background-color:#ccc;',
    },
    {
      xtype: 'fieldcontainer',
      itemId: 'bottomFieldContainer',
      layout: {
        type: 'vbox',
        align: 'stretch',
      },
      flex: 1,
      region: 'center',
      minHeight: 300,
      items: [
        {
          xtype: 'form',
          //itemId: 'form_Main',
          layout: 'center',
          style: 'border-bottom:1px solid #eee;',
          bodyPadding: '5 5',
          items: [
            {
              xtype: 'button',
              itemId: 'btn_MoveOutPlan',
              text: '출하처리대상 적용(Lot선택)',
              scale: 'medium',
              iconCls: 'fas fa-angle-double-down',
              hidden: true,
            },
            {
              xtype: 'button',
              itemId: 'btn_MoveOutItem',
              text: '제품출고처리대상 적용',
              scale: 'medium',
              iconCls: 'fas fa-angle-double-down',
            },
          ],
        },
        {
          xtype: 'form',
          itemId: 'form_Main',
          layout: {
            type: 'vbox',
            align: 'stretch',
          },
          flex: 1,
          items: [
            {
              xtype: 'fieldcontainer',
              layout: {
                type: 'vbox',
                align: 'stretch',
              },
              padding: 5,
              items: [
                {
                  xtype: 'fieldcontainer',
                  flex: 1,
                  layout: {
                    type: 'hbox',
                    align: 'stretch',
                  },
                  defaults: {
                    margin: '0 5 0 0',
                  },
                  items: [
                    {
                      xtype: 'textfield',
                      name: 'SHIPPING_NO',
                      itemId: 'tf_ShippingNo',
                      fieldStyle: 'background-color:#eee;',
                      fieldLabel: '출고처리번호',
                      // readOnly: true,
                      editable: false,
                      readOnlyCls: 'fieldReadOnlyCls',
                      flex: 1,
                      // fieldStyle: 'background-color:#eee;',
                      triggers: {
                        search: {
                          cls: 'x-form-search-trigger',
                          handler: 'onOpenWindow',
                        },
                      },
                    },
                    {
                      xtype: 'textfield',
                      itemId: 'tf_CustomerName',
                      name: 'CUSTOMER_NAME',
                      fieldLabel: '거래처',
                      readOnly: true,
                      readOnlyCls: 'fieldReadOnlyCls',
                      flex: 1,
                    },
                    {
                      xtype: 'textfield',
                      itemId: 'tf_CustomerCode',
                      name: 'CUSTOMER_CODE',
                      fieldLabel: '거래처코드',
                      readOnly: true,
                      readOnlyCls: 'fieldReadOnlyCls',
                      flex: 1,
                      hidden: true,
                    },
                    {
                      xtype: 'textfield',
                      itemId: 'tf_LeaveDate',
                      name: 'LEAVE_DATE',
                      fieldLabel: 'LEAVE_DATE',
                      readOnly: true,
                      readOnlyCls: 'fieldReadOnlyCls',
                      flex: 1,
                      hidden: true,
                    },
                    {
                      xtype: 'datefield',
                      itemId: 'df_ShippingDate',
                      name: 'SHIPPING_DATE',
                      fieldLabel: '출고일',
                      flex: 1,
                    },
                    {
                      xtype: 'displayfield', // value값이 변경되면 onNew 함수에서도 변경해주셔야 합니다.
                      flex: 1,
                      hidden: true,
                      itemId: 'dpf_1',
                      margin: '0 10 0 0',
                      value:
                        '<span style="color:purple;font-weight:bold"> ※바코드를 리딩하여 출고처리대상을 불러오세요.</span>',
                    },
                    {
                      xtype: 'fieldcontainer',
                      flex: 3,
                      layout: {
                        type: 'hbox',
                        align: 'stretch',
                      },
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
                    margin: '0 5 0 0',
                  },
                  items: [
                    {
                      xtype: 'numberfield',
                      itemId: 'nf_ShippingAmount',
                      name: 'SHIPPING_AMOUNT',
                      fieldLabel: '공급가액',
                      readOnly: true,
                      readOnlyCls: 'fieldReadOnlyCls',
                      decimalPrecision: 0,
                      flex: 1,
                    },
                    {
                      xtype: 'numberfield',
                      itemId: 'nf_ShippingTaxAmount',
                      name: 'SHIPPING_TAX_AMOUNT',
                      fieldLabel: '세액',
                      readOnly: true,
                      readOnlyCls: 'fieldReadOnlyCls',
                      decimalPrecision: 0,
                      flex: 1,
                    },
                    {
                      xtype: 'numberfield',
                      itemId: 'nf_TotalAmount',
                      name: 'TOTAL_SHIPPING_AMOUNT',
                      fieldLabel: '총합계액',
                      readOnly: true,
                      readOnlyCls: 'fieldReadOnlyCls',
                      decimalPrecision: 0,
                      flex: 1,
                    },
                    {
                      xtype: 'textfield',
                      itemId: 'tf_Materi33alCode3233',
                      fieldLabel: '',
                      hideLabel: true,
                      flex: 1,
                      hidden: true,
                    },
                    {
                      xtype: 'button',
                      itemId: 'tf_Materi33alCode',
                      ui: 'btnCls_other2',
                      flex: 0.3,
                      text: '스캔준비',
                      hidden: true,
                    },
                    {
                      xtype: 'fieldcontainer',
                      // flex: 1.7,
                      flex: 3,
                      layout: {
                        type: 'hbox',
                        align: 'stretch',
                      },
                    },
                  ],
                },
              ],
            },
            {
              xtype: 'grid',
              itemId: 'grid_ProdShipment2',
              stateId: 'WSA521_grid__ProdShipment2', // 제품출고처리
              title: '',
              flex: 1,
              bind: {
                store: '{storeProdShipment2}',
              },
              selModel: 'cellmodel',
              columnLines: true,
              plugins: [
                {
                  ptype: 'cellediting',
                  clicksToEdit: 1,

                  listeners: {
                    beforeedit: function (editor, context) {
                      var isEditable = true;
                      var record = context.record;

                      //중단된 건은 편집이 불가능 합니다.
                      if (
                        context.field == 'SHIPPING_QTY' &&
                        record.get('M_FLAG') != '1'
                      ) {
                        return false;
                      }

                      return isEditable;
                    },
                    // edit: 'onEdit_Grid', //확인하기
                  },
                },
                {
                  ptype: 'gridexporter',
                },
              ],
              tbar: [
                {
                  xtype: 'displayfield', // value값이 변경되면 onNew 함수에서도 변경해주셔야 합니다.
                  itemId: 'dpf_2',
                  value:
                    '<span style="color:green;font-weight:bold"> ※수주등록시 창고의 사업장을 기준으로 해당 사업장의 창고로만 적용이 가능합니다.</span>',
                },
                {
                  xtype: 'displayfield', // value값이 변경되면 onNew 함수에서도 변경해주셔야 합니다.
                  itemId: 'dpf_3',
                  value:
                    '<span style="color:red;font-weight:bold"> ※출고시 출고량이 현재고량 보다 초과하여 출고할 수 없습니다.</span>',
                },
                {
                  xtype: 'button',
                  itemId: 'btn_Open_WMA622',
                  text: '재고조회',
                  margin: '0 5 0 0',
                  ui: 'btnCls_other2',
                  handler: 'OpenWma622',
                },
              ],
              columns: [
                {
                  xtype: 'rownumberer',
                  text: 'No',
                },
                {
                  xtype: 'checkcolumn',
                  dataIndex: 'SHIP_FLAG',
                  text: '출고',
                  headerCheckbox: true,
                  renderer: function (value, meta, record, row, col) {
                    //출고처리번호가 있으면 출고 선택박스 비활성화
                    if (record.get('M_FLAG') == '1') {
                      meta.tdCls = 'x-item-disabled';
                    }
                    return new Ext.ux.CheckColumn().renderer(value);
                  },
                },
                {
                  dataIndex: 'INSPECT_NO_C',
                  hidden: true,
                },
                {
                  dataIndex: 'INSPECT_NO',
                  align: 'center',
                  width: 110,
                  text: '검사의뢰',
                  sortable: false,
                  hidden: true,
                },
                {
                  dataIndex: 'INSPECT_SEQNO',
                  align: 'center',
                  width: 110,
                  text: '검사의뢰순번',
                  sortable: false,
                  hidden: true,
                },
                {
                  dataIndex: 'SHIPPLAN_SEQ',
                  align: 'center',
                  width: 110,
                  text: '출고의뢰번호',
                  sortable: false,
                },
                {
                  dataIndex: 'ORDER_GBN_NAME',
                  align: 'center',
                  width: 60,
                  text: '구분',
                  sortable: false,
                },
                {
                  xtype: 'datecolumn',
                  dataIndex: 'ORDER_DATE',
                  text: '수주일',
                  editor: null,
                  sortable: false,
                },
                {
                  dataIndex: 'ITEM_CODE',
                  align: 'center',
                  text: '품목코드',
                  width: 90,
                  sortable: false,
                },
                {
                  dataIndex: 'MATERIAL_NAME',
                  text: '품목명',
                  width: 150,
                  sortable: false,

                  renderer: function (value, meta, record) {
                    meta.tdStyle = 'font-weight:bold;';
                    return value;
                  },
                },
                {
                  dataIndex: 'MATERIAL_SPEC',
                  text: '규격',
                  width: 100,
                  sortable: false,
                },
                {
                  dataIndex: 'UNIT_NAME',
                  align: 'center',
                  text: '단위',
                  width: 50,
                  sortable: false,
                },
                {
                  xtype: 'checkcolumn',
                  dataIndex: 'DIVIDED',
                  text: 'K/D',
                  disabled: true,
                  sortable: false,
                },
                {
                  dataIndex: 'CNT',
                  text: 'K/D<br>정보',
                  width: 60,
                  align: 'center',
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
                  sortable: false,
                },
                {
                  xtype: 'numbercolumn',
                  dataIndex: 'ORDER_QTY',
                  text: '수주량',
                  fomat: '0,000',
                  editor: null,
                  width: 100,
                  renderer: function (value, meta, record) {
                    if (value == '미설정') {
                      // meta.tdStyle = 'border:1px solid red;color:red;';
                      value = '';
                    } else if (value == '설정됨') {
                      meta.tdStyle =
                        'background-color:#d9d9d9;color:#000;font-weight:bold;';
                    }
                    return Ext.util.Format.number(value, '0,000');
                  },
                  sortable: false,
                },
                {
                  xtype: 'numbercolumn',
                  dataIndex: 'SHIP_ORDER_QTY',
                  text: '출고의뢰량',
                  fomat: '0,000',
                  editor: null,
                  width: 100,
                  sortable: false,
                },
                {
                  text: '현재고(CNT)',
                  sortable: false,
                  menuDisabled: true,
                  columns: [
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'PRDCT_NOW_QTY1',
                      text: '제품창고',
                      fomat: '0,000',
                      editor: null,
                      width: 100,
                      renderer: function (value, meta, record) {
                        meta.tdStyle = 'color:black;font-weight:bold;';

                        return Ext.util.Format.number(value, '0,000');
                      },
                      exportRenderer: function (value) {
                        return Ext.util.Format.number(value, '0,000');
                      },
                      sortable: false,
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'GOODS_NOW_QTY1',
                      text: '자재창고',
                      fomat: '0,000',
                      editor: null,
                      width: 100,
                      renderer: function (value, meta, record) {
                        meta.tdStyle = 'color:black;font-weight:bold;';

                        return Ext.util.Format.number(value, '0,000');
                      },
                      exportRenderer: function (value) {
                        return Ext.util.Format.number(value, '0,000');
                      },
                      sortable: false,
                    }
                  ]
                },
                {
                  text: '현재고(CAB)',
                  sortable: false,
                  menuDisabled: true,
                  columns: [
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'PRDCT_NOW_QTY2',
                      text: '제품창고',
                      fomat: '0,000',
                      editor: null,
                      width: 100,
                      sortable: false,
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'GOODS_NOW_QTY2',
                      text: '자재창고',
                      fomat: '0,000',
                      editor: null,
                      width: 100,
                      sortable: false,
                    }
                  ]
                },
                {
                  text: '현재고(EVC)',
                  sortable: false,
                  menuDisabled: true,
                  columns: [
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'PRDCT_NOW_QTY3',
                      text: '제품창고',
                      fomat: '0,000',
                      editor: null,
                      width: 100,
                      sortable: false,
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'GOODS_NOW_QTY3',
                      text: '자재창고',
                      fomat: '0,000',
                      editor: null,
                      width: 100,
                      sortable: false,
                    }
                  ]
                },
                {
                  xtype: 'numbercolumn',
                  dataIndex: 'NOW_QTY1',
                  text: '현재고량<br>(CNT)',
                  fomat: '0,000',
                  editor: null,
                  width: 100,
                  hidden: true,
                  renderer: function (value, meta, record) {
                    meta.tdStyle = 'color:black;font-weight:bold;';

                    return Ext.util.Format.number(value, '0,000');
                  },
                  exportRenderer: function (value) {
                    return Ext.util.Format.number(value, '0,000');
                  },
                  sortable: false,
                },
                {
                  xtype: 'numbercolumn',
                  dataIndex: 'NOW_QTY2',
                  text: '현재고량<br>(CA)',
                  fomat: '0,000',
                  editor: null,
                  width: 100,
                  hidden: true,
                  sortable: false,
                },
                {
                  xtype: 'numbercolumn',
                  dataIndex: 'NOW_QTY3',
                  text: '현재고량<br>(EVC)',
                  fomat: '0,000',
                  editor: null,
                  width: 100,
                  hidden: true,
                  sortable: false,
                },
                {
                  xtype: 'numbercolumn',
                  dataIndex: 'WAIT_WAREHOUSE_QTY',
                  text: '대기창고',
                  fomat: '0,000',
                  editor: null,
                  width: 100,
                  sortable: false,
                },
                {
                  xtype: 'numbercolumn',
                  dataIndex: 'PRE_SHIPPING_QTY',
                  text: '기출고량',
                  fomat: '0,000',
                  editor: null,
                  width: 100,
                  sortable: false,
                },
                {
                  xtype: 'numbercolumn',
                  dataIndex: 'GD_PRE_QTY',
                  format: '0,000',
                  width: 100,
                  text: '출고가능량',
                  editor: null,
                },
                {
                  xtype: 'numbercolumn',
                  dataIndex: 'SHIPPING_QTY',
                  format: '0,000',
                  text: '<font color="#FF006C">*</font>' + '출고량',
                  width: 100,
                  cls: 'editColumnCls',
                  editor: {
                    xtype: 'numberfield',
                    decimalPrecision: 0,
                  },
                  renderer: function (value, metaData) {
                    metaData.style = 'background-color: #e0f7ff;'; // 밝은 파란색
                    return Ext.util.Format.number(value, '0,000');
                  },
                  listeners: {
                    beforeedit: function (editor, context, eOpts) {
                      const record = context.record;
                      if (record.get('M_FLAG') != '1') {
                        return false;
                      }
                    },
                  },
                  sortable: false,
                },
                {
                  dataIndex: 'WAREHOUSE_NAME', //WAREHOUSE_CODE
                  format: '0,000',
                  text: '<font color="#FF006C">*</font>' + '출고창고',
                  width: 120,
                  cls: 'editColumnCls',
                  editor: {
                    xtype: 'textfield',
                    itemId: 'WAREHOUSE_NAME',
                    name: 'WAREHOUSE_NAME',
                    editable: false,
                    triggers: {
                      search: {
                        cls: 'x-form-search-trigger',
                        handler: 'onOpenWindow',
                      },
                    },
                  },
                  renderer: function (value, metaData) {
                    metaData.style = 'background-color: yellow;'; // 밝은 파란색
                    return value;
                  },
                  sortable: false,
                },
                {
                  text: 'PLANT_CODE',
                  dataIndex: 'PLANT_CODE',
                  width: 50,
                  hidden: true,
                },
                {
                  dataIndex: 'ORDER_NO',
                  align: 'center',
                  width: 100,
                  text: '수주번호',
                  sortable: false,
                },
                {
                  xtype: 'datecolumn',
                  dataIndex: 'DELIVERY_DATE',
                  text: '납기일',
                  editor: null,
                  sortable: false,
                },
                {
                  dataIndex: 'BIGO',
                  width: 100,
                  text: '주문개요',
                  sortable: false,
                },
                {
                  dataIndex: 'BOX_METHOD',
                  align: 'center',
                  width: 100,
                  text: '포장방법',
                  sortable: false,
                },
                {
                  dataIndex: 'REMARK',
                  width: 250,
                  text: '비고',
                  sortable: false,
                },
                {
                  xtype: 'numbercolumn',
                  format: '0,000',
                  dataIndex: 'SHIPPING_UPRICE',
                  width: 100,
                  text: '단가',
                  editor: null,
                  sortable: false,
                },
                {
                  xtype: 'numbercolumn',
                  format: '0,000',
                  dataIndex: 'SHIPPING_AMOUNT',
                  text: '공급가액',
                  width: 100,
                  editor: null,
                  sortable: false,
                },
                {
                  xtype: 'numbercolumn',
                  format: '0,000',
                  dataIndex: 'SHIPPING_TAX_AMOUNT',
                  text: '세액',
                  editor: null,
                  sortable: false,
                },
                {
                  xtype: 'checkcolumn',
                  dataIndex: 'VAT_INC_FLAG',
                  text: '부가세',
                  width: 70,
                  disabled: true,
                  sortable: false,
                },

                //
                {
                  xtype: 'checkcolumn',
                  dataIndex: 'DELETE',
                  text: '삭제',
                  width: 50,
                  headerCheckbox: true,
                  renderer: function (value, meta, record, row, col) {
                    //출고처리번호가 있으면 출고 선택박스 비활성화
                    if (record.get('M_FLAG') == '2') {
                      meta.tdCls = 'x-item-disabled';
                    }
                    return new Ext.ux.CheckColumn().renderer(value);
                  },
                },
              ],
            },
          ],
        },
      ],
    },
    // {
    //     xtype: 'fieldcontainer',
    //     layout: 'hbox',
    //     hidden: true,
    //     items: [
    //         {
    //             xtype: 'component',
    //             html: '<form id="viewerForm_WSA405">' + '<input name="FACTORY_CODE">' + '<input name="SHIPPING_NO">' + '</form>',
    //         },
    //     ],
    // },
  ],
});
