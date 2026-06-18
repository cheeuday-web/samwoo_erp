/***************************************************************************
 * 프로그램명 : 영업관리 > 출고관리 > PackingList현황
 * 파  일  명 : WSA416
 * 작  성  자 : 김정홍
 * 작  성  일 : 
 * 테  이  블 : 
 * 참조 테이블: 
 * 
 * 수정이력 
 *    1. 
 *       - 수정자   : 
 *       - 수정내역 : 

 * 설      명 : PackingList현황 view
 ***************************************************************************/
Ext.define('iPlusERP.view.SA.WSA410.WSA416', {
  extend: 'Ext.panel.Panel',
  xtype: 'WSA416',

  controller: 'WSA416_CT',
  viewModel: 'WSA416_ST',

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
                  text: replaceLocale('패킹일'),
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
                  text: replaceLocale('출고요청일'),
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
                        autoEl: {
                          'data-qtip': '품목코드',
                        },
                        enableKeyEvents: true,
                        // editable: false,
                        // triggers: {
                        //     search: {
                        //         cls: 'x-form-search-trigger',
                        //         handler: 'onSearchMaterial',
                        //     },
                        // },
                      },
                      {
                        xtype: 'textfield',
                        itemId: 'serchMaterialName',
                        emptyText: '품목명',
                        autoEl: {
                          'data-qtip': '품목명',
                        },
                        enableKeyEvents: true,
                      },
                      {
                        xtype: 'textfield',
                        itemId: 'serchMaterialSpec',
                        emptyText: '규격',
                        autoEl: {
                          'data-qtip': '규격',
                        },
                        enableKeyEvents: true,
                      },
                      {
                        xtype: 'textfield',
                        itemId: 'serchPackingNo',
                        emptyText: 'Packing번호',
                        autoEl: {
                          'data-qtip': 'Packing번호',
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
                        itemId: 'serchOrderNo',
                        emptyText: '수주번호',
                        autoEl: {
                          'data-qtip': '수주번호',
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
                        inputAttrTpl: "data-qtip='수주구분'",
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
                        xtype: 'combobox',
                        itemId: 'cboStatusGbn',
                        emptyText: '수주상태',
                        inputAttrTpl: "data-qtip='수주상태'",
                        queryMode: 'local',
                        displayField: 'CODE_NAME',
                        valueField: 'CODE_ID',
                        bind: {
                          store: '{cboStoreOrderStatus}',
                        },
                        forceSelection: true,
                      },
                      {
                        xtype: 'textfield',
                        itemId: 'serchCustomer',
                        name: 'CUSTOMER_NAME',
                        emptyText: '거래처',
                        autoEl: {
                          'data-qtip': '거래처',
                        },
                        enableKeyEvents: true,
                        editable: false,
                        triggers: {
                          search: {
                            cls: 'x-form-search-trigger',
                            handler: 'onSearchCustomer',
                          },
                        },
                      },
                      {
                        xtype: 'textfield',
                        itemId: 'serchCustomerCode',
                        name: 'CUSTOMER_CODE',
                        emptyText: '거래처코드',
                        hidden: true,
                      },
                      // {
                      //     xtype: 'textfield',
                      //     itemId: 'SearchMaterialCode',
                      //     emptyText: '품목코드',
                      //     autoEl: {
                      //         'data-qtip': '품목코드',
                      //     },
                      //     enableKeyEvents: true,
                      //     editable: false,
                      //     triggers: {
                      //         search: {
                      //             cls: 'x-form-search-trigger',
                      //             handler: 'onSearchMaterial',
                      //         },
                      //     },
                      // },
                      {
                        xtype: 'textfield',
                        itemId: 'SearchConsignee',
                        name: 'CUSTOEMR_NAME2',
                        emptyText: '해외 Consignee',
                        autoEl: {
                          'data-qtip': '해외 Consignee',
                        },
                        enableKeyEvents: true,
                        editable: false,
                        triggers: {
                          search: {
                            cls: 'x-form-search-trigger',
                            handler: 'onSearchCustomer',
                          },
                        },
                      },
                      {
                        xtype: 'textfield',
                        itemId: 'SearchConsigneeCode',
                        name: 'CUSTOEMR_CODE2',
                        emptyText: '해외 Consignee code',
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
                  xtype: 'tbspacer',
                  flex: 1,
                },
                {
                  xtype: 'textfield',
                  itemId: 'tf_Search',
                  fieldLabel: '품목통합검색',
                  labelWidth: 70,
                  flex: 1,
                  emptyText: '계정, 품목코드, 품목명, 규격, 제조사, 거래처',
                  checkChangeBuffer: 300,
                  enableKeyEvents: true,
                  triggers: {
                    clear: {
                      cls: 'x-form-clear-trigger',
                      handler: 'onClearTriggerClick',
                      hidden: true,
                    },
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
      // title: replaceLocale('Packing List 현황'),
      itemId: 'gridPackingList',
      flex: 1,
      bind: {
        store: '{storePackingList}',
      },
      columnLines: true,
      stateful: true,
      stateId: 'WSA416_gridPackingList_V4' + window.sessionStorage.getItem('loginFlagUser'),
      features: [
        {
          ftype: 'summary',
          dock: 'top',
        },
      ],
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
        '->',
        {
          xtype: 'button',
          itemId: 'btn_onMovePackingList',
          text: replaceLocale('PackingList 등록으로 이동'),
          ui: 'btnCls_other2',
          // hidden: true,
        },
        {
          xtype: 'button',
          itemId: 'btn_onBarCodeOutPut',
          text: replaceLocale('선택건 바코드 출력'),
          ui: 'btnCls_other2',
          // hidden: true,
        },
      ],
      columns: [
        {
          xtype: 'checkcolumn',
          text: replaceLocale('선택'),
          dataIndex: 'CHECK',
          locked: true,
          // hidden: true,
          listeners: {
            checkchange: 'onCheckPacking'
          }
        },
        {
          text: replaceLocale('Packing No'),
          dataIndex: 'PACKING_NO',
          align: 'center',
          width: 110,
          locked: true,
        },
        {
          text: replaceLocale('출고의뢰번호'),
          dataIndex: 'SHIPPLAN_SEQ',
          align: 'center',
          width: 110,
          locked: true,
        },
        {
          text: replaceLocale('수주번호'),
          dataIndex: 'ORDER_NO',
          align: 'center',
          width: 110,
          locked: true,
        },
        {
          text: replaceLocale('품목코드'),
          dataIndex: 'MATERIAL_CODE',
          align: 'center',
          width: 70,
        },
        {
          text: replaceLocale('품목명'),
          dataIndex: 'MATERIAL_NAME',
          width: 130,

          renderer: function (value, meta, record) {
            meta.tdStyle = 'font-weight:bold;';
            return value;
          },
        },
        {
          xtype: 'numbercolumn',
          text: replaceLocale('출고의뢰량'),
          dataIndex: 'SHIP_ORDER_QTY',
          width: 90,
          editor: null,
          // summaryType: 'sum',
          summaryType: function (records) {
            return records.reduce((sum, record) => {
              return record.get('SHIP_ORDER_QTY_SUMCHK') == '1'
                  ? sum + (record.get('SHIP_ORDER_QTY') || 0)
                  : sum;
            }, 0);
          },
          renderer: function (value, meta, record) {
            meta.tdStyle = 'font-weight:bold;';
            return Ext.util.Format.number(value, '0,000');
          },
          summaryRenderer: function (value, summaryData, dataIndex, metaData) {
            if (value > 0) {
              metaData.style =
                'border-bottom:2px solid #32404E;color:#32404E;font-weight:bold';
              return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
            }
          },
        },
        {
          xtype: 'numbercolumn',
          text: replaceLocale('Packing<br>수량'),
          dataIndex: 'PACKING_QTY',
          width: 110,
          editor: null,
          summaryType: 'sum',

          renderer: function (value, meta, record) {
            meta.tdStyle = 'font-weight:bold;';
            return Ext.util.Format.number(value, '0,000');
          },
          summaryRenderer: function (value, summaryData, dataIndex, metaData) {
            if (value > 0) {
              metaData.style =
                'border-bottom:2px solid #32404E;color:#32404E;font-weight:bold';
              return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
            }
          },
        },
        {
          xtype: 'numbercolumn',
          text: replaceLocale('BOX수량'),
          dataIndex: 'BOX_QTY',
          width: 110,
          editor: null,
          summaryType: 'sum',
          summaryRenderer: function (value, summaryData, dataIndex, metaData) {
            if (value > 0) {
              metaData.style = 'border-bottom:2px solid #32404E;color:#32404E';
              return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
            }
          },
        },
        {
          text: replaceLocale('C/T No'),
          dataIndex: 'CT_NO',
          width: 110,
          editor: null,
        },
        {
          text: replaceLocale('BOX_SIZE'),
          dataIndex: 'BOX_SIZE_NAME',
          width: 110,
          editor: null,
        },
        {
          text: replaceLocale('BOX_WEIGHT'),
          dataIndex: 'BOX_WEIGHT',
          width: 110,
          editor: null,
        },
        {
          xtype: 'datecolumn',
          text: replaceLocale('출고요청일'), //
          dataIndex: 'SHIP_REQ_DATE',
          editor: null,
        },
        {
          xtype: 'datecolumn',
          text: replaceLocale('패킹일'), //
          dataIndex: 'PACKING_DATE',
          editor: null,
          ignoreExport: true,
        },
        {
          text: replaceLocale('거래처'), //
          dataIndex: 'CUSTOMER_NAME',
          width: 110,
        },
        {
          text: replaceLocale('거래처코드'), //
          dataIndex: 'CUSTOMER_CODE',
          hidden: true,
        },
        {
          text: replaceLocale('Consignee'), //
          dataIndex: 'CONSIGNEE',
          width: 110,
        },
        {
          text: replaceLocale('Remark'),
          dataIndex: 'REMARK',
          width: 120,
          editor: null,
        },
        {
          text: replaceLocale('참조사항'),
          dataIndex: 'BIGO',
          width: 120,
          editor: null,
        },
        {
          xtype: 'datecolumn',
          text: replaceLocale('검사일'), // 검사일 컬럼확인필요
          dataIndex: 'INSPECT_DATE',
          editor: null,
        },
        {
          text: replaceLocale('품명'),
          dataIndex: 'GD_FLAG1',
          align: 'center',
          width: 80,
          renderer: function (value, meta, record) {
            if (value) {
              meta.tdStyle = 'color:blue;font-weight:bold;';
            }
            return value ? '합격' : '';
          },
        },
        {
          text: replaceLocale('수량'),
          dataIndex: 'GD_FLAG2',
          align: 'center',
          width: 80,
          renderer: function (value, meta, record) {
            if (value) {
              meta.tdStyle = 'color:blue;font-weight:bold;';
            }
            return value ? '합격' : '';
          },
        },
        {
          text: replaceLocale('성적서'),
          dataIndex: 'GD_FLAG3',
          align: 'center',
          width: 80,
          renderer: function (value, meta, record) {
            if (value) {
              meta.tdStyle = 'color:blue;font-weight:bold;';
            }
            return value ? '합격' : '';
          },
        },
        {
          xtype: 'datecolumn',
          text: replaceLocale('최종<br>출력일시'),
          dataIndex: 'BAR_CODE_PRINT_LAST_TIME',
          format: 'Y/m/d H:i:s',
        },
        {
          text: replaceLocale('출력자'),
          dataIndex: 'BASE_NAME',
          align: 'center',
          width: 80,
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
            '<form id="viewerForm_WSA415">' +
            '<input name="PACKING_NO">' +
            '<input name="OPMAN_CODE">' +
            '</form>', //TO_DO 생각하기
        },
      ],
    },
  ],
});
