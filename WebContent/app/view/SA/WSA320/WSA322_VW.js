/***************************************************************************
 * 프로그램명 : 영업관리 > 수주관리 > 수주현황
 * 파  일  명 : WSA322_VW
 * 작  성  자 : 박선희
 * 작  성  일 : 2019.04.25
 * 수정이력 
 *    1. 2019.04.25
 *       - 수정자   : 박선희
 *       - 수정내역 : 
 *   2. 2023.09.21
 *       - 수정자   : 김유진
 *       - 수정내역 : k/d 정보 handler 추가

 * 설      명 : 수주현황 view
 ***************************************************************************/
Ext.define('iPlusERP.view.SA.WSA320.WSA322_VW', {
  extend: 'Ext.panel.Panel',
  xtype: 'WSA322_VW',

  controller: 'WSA322',
  viewModel: 'WSA322',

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
                  text: '수주일',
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
                        editable: false,
                      },
                      {
                        xtype: 'datefield',
                        itemId: 'df_Search01_FromDate',
                        emptyText: 'To',
                        width: 130,
                        value: new Date(),
                        editable: false,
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
                        // editable: false,
                      },
                      {
                        xtype: 'datefield',
                        itemId: 'df_Search02_FromDate',
                        emptyText: 'To',
                        width: 130,
                        // editable: false,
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
                  itemId: 'btn_SearchDate03',
                  dfLink: 'df_Search03',
                  text: '반입일',
                  iconAlign: 'right',
                  // iconCls: 'x-fa fa-caret-down',
                  ui: 'btnCls_other3',
                  hidden: true,
                  menu: [
                    { text: '기본', gubun: '00', handler: 'onBtn_Menu_Click' },
                    { text: '1일', gubun: '01', handler: 'onBtn_Menu_Click' },
                    { text: '1주', gubun: '02', handler: 'onBtn_Menu_Click' },
                    { text: '1개월', gubun: '03', handler: 'onBtn_Menu_Click' },
                    { text: '1년', gubun: '04', handler: 'onBtn_Menu_Click' },
                    { xtype: 'menuseparator' },
                    { text: '직접입력' },
                    {
                      xtype: 'datefield',
                      itemId: 'df_Search03_ToDate',
                      emptyText: 'To',
                      format: 'Y-m-d',
                      width: 130,
                      editable: false,
                    },
                    {
                      xtype: 'datefield',
                      itemId: 'df_Search03_FromDate',
                      emptyText: 'From',
                      format: 'Y-m-d',
                      width: 130,
                      editable: false,
                    },
                    {
                      xtype: 'button',
                      itemId: 'btn_Apply3',
                      margin: 5,
                      gubun: '05',
                      ui: 'btnCls_other2',
                      text: '적용하기',
                    },
                  ],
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
                        itemId: 'SearchItem',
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
                        itemId: 'SearchItemSpec',
                        emptyText: '규격',
                        autoEl: {
                          'data-qtip': '규격',
                        },
                        enableKeyEvents: true,
                      },
                      {
                        xtype: 'textfield',
                        itemId: 'serchDept',
                        emptyText: '실적부서',
                        autoEl: {
                          'data-qtip': '실적부서',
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
                        itemId: 'serchProdDept',
                        emptyText: '생산/개발부서',
                        autoEl: {
                          'data-qtip': '생산/개발부서',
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
                        xtype: 'textfield',
                        itemId: 'serchCustName',
                        emptyText: '거래처',
                        autoEl: {
                          'data-qtip': '거래처',
                        },
                        valueTag: '',
                        inputType: 'search',
                        selectOnFocus: true,
                        enableKeyEvents: true,
                        // readOnly: true,
                        //editable: false,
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
                        // value: '3',
                        publishes: 'value',
                        forceSelection: true,
                        editable: true,
                      },
                      {
                        xtype: 'tagfield',
                        itemId: 'cboOrderStatus',
                        emptyText: '수주상태',
                        autoEl: {
                          'data-qtip': replaceLocale('수주상태'),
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
                    '수주번호, 영업담당자, 수주처, 품목코드, 품목명, 규격',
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
      title: replaceLocale('수주현황'),
      itemId: 'gridOrderList',
      stateful: true,
      stateId: 'WSA322_VW_gridOrderList_V3' +  window.sessionStorage.getItem('loginFlagUser'),
      flex: 1,
      bind: {
        store: '{storeOrder}',
      },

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

      features: [
        {
          ftype: 'summary',
          dock: 'top',
        },
      ],
      tools: [
        {
          xtype: 'button',
          itemId: 'btn_Move_WSA311',
          text: '수주등록으로 이동',
          margin: '0 5 0 0',
          ui: 'btnCls_other2',
        },
        {
          xtype: 'button',
          itemId: 'btn_Move_WCS503',
          ui: 'btnCls_other2',
          text: 'Repair 조치내역으로 이동',
          hidden: true,
        },
      ],

      tbar: [
        {
          xtype: 'numberfield',
          fieldLabel: '총수주액(부가세제외)',
          labelWidth: 130,
          itemId: 'nf_OrderAmount',
          value: 0,
          readOnly: true,
          readOnlyCls: 'fieldReadOnlyCls',
          format: '0,000',
          decimalPrecision: 0,
          margin: '0 10 0 0',
        },
        {
          xtype: 'numberfield',
          fieldLabel: '공급가액',
          itemId: 'nf_SupplyAmount',
          value: 0,
          readOnly: true,
          readOnlyCls: 'fieldReadOnlyCls',
          format: '0,000',
          decimalPrecision: 0,
          margin: '0 10 0 0',
        },
        {
          xtype: 'numberfield',
          fieldLabel: '총금액',
          itemId: 'nf_TotalAmount',
          value: 0,
          readOnly: true,
          readOnlyCls: 'fieldReadOnlyCls',
          format: '0,000',
          decimalPrecision: 0,
          margin: '0 10 0 0',
        },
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
          dataIndex: 'M_ORDER_NO',
          width: 120,
          text: '수주번호',
          locked: true,
          exportStyle: {
            alignment: { horizontal: 'Center' },
            width: 200,
          },
          renderer: function (value, meta, record) {
            meta.tdCls = 'fontImpotantCls';
            // 엑셀 과학 기수법 방지: 8자리 이상 숫자에 Zero-Width Space 삽입
            // if (value && /^\d{8,}$/.test(value)) {
            //   return value.substring(0, 6)  + value.substring(6);
            // }
            return value;
          },
          // exportRenderer: function (value) {
          //   // 엑셀 내보내기 시에도 동일하게 처리
          //   if (value && /^\d{8,}$/.test(value)) {
          //     return value.substring(0, 6) + '\u200B' + value.substring(6);
          //   }
          //   return value;
          // },
        },
        {
          dataIndex: 'ORDER_GBN_NAME',
          align: 'center',
          width: 60,
          text: '구분',
          locked: true,
          exportStyle: {
            alignment: { horizontal: 'Center' },
            width: 120,
          },
        },
        {
          align: 'center',
          dataIndex: 'STATUS_GBN',
          text: '상태',
          locked: true,
          width: 70,
          renderer: function (value, meta, record) {
            if (value == '01') {
              // 진행
              meta.tdStyle = 'background-color:#3867E8;color:#fff;';
              value = '진행';
            } else if (value == '02') {
              // 종결
              meta.tdStyle = 'background-color:#03CF5D;color:#fff;';
              value = '완료';
            } else if (value == '03') {
              meta.tdStyle = 'background-color:red;color:#fff;';
              value = '지연';
            }
            return value;
          },
          exportRenderer: function (value, meta, record) {
            if (value == '01') {
              // 진행
              value = '진행';
            } else if (value == '02') {
              // 종결
              value = '완료';
            } else if (value == '03') {
              value = '지연';
            }
            return value;
          },
          exportStyle: {
            alignment: { horizontal: 'Center' },
            width: 100,
          },
        },
        {
          xtype: 'datecolumn',
          dataIndex: 'ORDER_DATE',
          text: '수주일',
          locked: true,
          exportStyle: {
            alignment: { horizontal: 'Center' },
            width: 140,
          },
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
          text: '사업장',
          align: 'center',
          width: 80,
          dataIndex: 'PLANT_NAME',
          exportStyle: {
            width: 80,
          },
        },
        {
          text: replaceLocale('국내<br>수출'), //컬럼
          dataIndex: 'SALE_OVERSEA_NAME',
          align: 'center',
          width: 80,
        },
        {
          text: replaceLocale('고객발주번호'), //컬럼
          dataIndex: 'CUST_ORDER_NO',
          width: 100,
        },
        {
          dataIndex: 'CUSTOMER_NAME',
          width: 200,
          text: replaceLocale('거래처'), //수주처
          exportStyle: {
            width: 400,
          },
        },
        {
          xtype: 'numbercolumn',
          dataIndex: 'ORDER_AMOUNT',
          text: replaceLocale('총수주액<br>(부가세제외)'),
          width: 120,
          summaryType: 'sum',
          summaryRenderer: function (value, summaryData, dataIndex, metaData) {
            metaData.style = 'border-bottom:2px solid #3867E8;color:#3867E8';
            return Ext.util.Format.number(value, '0,000');
          },
          exportStyle: {
            format: '#,##0;-#,##0',
          },
        },
        {
          text: replaceLocale('실적부서'),
          dataIndex: 'SALE_DEPT_NAME',
          align: 'center',
          width: 100,
        },
        {
          align: 'center',
          dataIndex: 'SALE_CHARGE_NAME',
          width: 80,
          text: replaceLocale('영업<br>담당자'),
          exportStyle: {
            alignment: { horizontal: 'Center' },
            width: 140,
          },
        },
        // {
        //   xtype: 'numbercolumn',
        //   text: replaceLocale('통보횟수'),
        //   dataIndex: 'WF_CNT',
        //   width: 70,
        //   editor: null,
        //   exportRenderer: function (value) {
        //     return Ext.util.Format.number(value, '0,000');
        //   },
        //   exportStyle: {
        //     format: '#,##0;-#,##0',
        //     autoFitWidth: true,
        //     alignment: {
        //       horizontal: 'Right',
        //     },
        //   },
        // },
        {
          xtype: 'numbercolumn',
          text: replaceLocale('첨부문서'),
          dataIndex: 'DOCU_CNT',
          width: 70,
          exportRenderer: function (value) {
            return Ext.util.Format.number(value, '0,000');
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
          dataIndex: 'ITEM_CODE',
          text: '품목코드',
          align: 'center',
          width: 90,
          exportStyle: {
            alignment: { horizontal: 'Center' },
            width: 120,
          },
        },
        {
          dataIndex: 'MATERIAL_NAME',
          text: '품목명',
          width: 200,
          exportStyle: {
            width: 400,
          },
        },
        {
          dataIndex: 'MATERIAL_SPEC',
          text: '규격',
          width: 200,
          exportStyle: {
            width: 400,
          },
        },
        {
          text: replaceLocale('출하<br>Inter-Lock'),
          dataIndex: 'INTER_LOCK_FLAG',
          align: 'center',
          width: 100,
          renderer: function (value, meta, record) {
            if (value == '1') {
              meta.tdStyle = 'background-color:red;color:#fff;';
              value = 'Lock진행';
            } else if (value == '2') {
              meta.tdStyle = 'background-color:blue;color:#fff;';
              value = 'Lock해제';
            } else {
              meta.tdStyle = '';
              value = '';
            }
            return value;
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
          dataIndex: 'ORDER_UNIT_QTY',
          text: '수주량', //수량
          width: 90,
          summaryType: 'sum',
          summaryRenderer: function (value, summaryData, dataIndex, metaData) {
            metaData.style = 'border-bottom:2px solid #3867E8;color:#3867E8';
            return Ext.util.Format.number(value, '0,000');
          },
          exportRenderer: function (value) {
            return Ext.util.Format.number(value, '0,000');
          },
        },
        {
          xtype: 'datecolumn',
          dataIndex: 'DELIVERY_DATE',
          width: 90,
          text: '납기일',
          renderer: function (value, meta, record) {
            if (record.get('DELIVERY_DATE') < value) {
              meta.tdStyle = 'color:red;';
            }
            return Ext.util.Format.date(value, 'Y/m/d');
          },
          exportStyle: {
            alignment: { horizontal: 'Center' },
            width: 140,
          },
        },
        {
          xtype: 'numbercolumn',
          text: replaceLocale('변경차수'),
          dataIndex: 'CHANGE_CNT',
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
          dataIndex: 'ORDER_PRICE',
          text: '수주단가',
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
          text: replaceLocale('직접제조원가'),
          columns: [
            {
              xtype: 'numbercolumn',
              text: replaceLocale('합계'),
              dataIndex: 'SUM_COST',
              format: '#,##0.###',
              editor: null,
              renderer: function (value, meta, record) {
                meta.tdCls = 'fontImpotantCls';
                return Ext.util.Format.number(value, '#,##0.###');
              },
            },
            {
              xtype: 'numbercolumn',
              text: replaceLocale('%'),
              dataIndex: 'COST_RATE',
              format: '#,##0.###',
              editor: null,
              renderer: function (value, meta, record) {
                return Ext.util.Format.number(value, '#,##0.###');
              },
            },
            {
              xtype: 'numbercolumn',
              text: replaceLocale('재료비'),
              dataIndex: 'LABOR_COST',
              format: '#,##0.###',
              editor: null,
              renderer: function (value, meta, record) {
                return Ext.util.Format.number(value, '#,##0.###');
              },
            },
            {
              xtype: 'numbercolumn',
              text: replaceLocale('조립비'),
              dataIndex: 'LABOR_COST1',
              format: '#,##0.###',
              editor: null,
              renderer: function (value, meta, record) {
                return Ext.util.Format.number(value, '#,##0.###');
              },
            },
            {
              xtype: 'numbercolumn',
              text: replaceLocale('기타노무비'),
              dataIndex: 'LABOR_COST2',
              format: '#,##0.###',
              editor: null,
              renderer: function (value, meta, record) {
                return Ext.util.Format.number(value, '#,##0.###');
              },
            },
          ],
        },
        {
          xtype: 'numbercolumn',
          dataIndex: 'ORDER_AMOUNT',
          text: '공급가액',
          width: 130,
          summaryType: 'sum',
          summaryRenderer: function (value, summaryData, dataIndex, metaData) {
            metaData.style = 'border-bottom:2px solid #3867E8;color:#3867E8';
            return Ext.util.Format.number(value, '0,000');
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
          dataIndex: 'TOTAL_AMOUNT',
          text: '총금액',
          width: 130,
          summaryType: 'sum',
          summaryRenderer: function (value, summaryData, dataIndex, metaData) {
            metaData.style = 'border-bottom:2px solid #3867E8;color:#3867E8';
            return Ext.util.Format.number(value, '0,000');
          },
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
            metaData,
          ) {
            return Ext.util.Format.number(value, '0,000');
          },
        },
        {
          text: replaceLocale('생산/개발부서'),
          dataIndex: 'PROD_DEPT_NAME',
          align: 'center',
          width: 100,
        },
        {
          text: replaceLocale('창고'),
          dataIndex: 'WAREHOUSE_NAME',
          width: 100,
        },
        {
          text: replaceLocale('주문개요'),
          dataIndex: 'BIGO',
          width: 100,
          renderer: function (value) {
            if (!value) return '';
            return value.replace(/\n/g, '<br/>'); // 줄바꿈을 <br>로 치환
          },
        },
        {
          text: replaceLocale('포장방법'),
          dataIndex: 'BOX_METHOD',
          width: 100,
        },
        {
          width: 250,
          dataIndex: 'REMARK',
          text: '비고',
          exportStyle: {
            width: 400,
          },
          exportRenderer: function (value, record) {
            const reg = /[\{\}\[\]\/?.,;:|\)*~`!^\-_+<>@\#$%&\\\=\(\'\*"]/gi;
            //                    		  //특수문자 검증
            if (reg.test(value)) {
              //특수문자 제거후 리턴
              // console.log(value.replace(reg, ''));
              return value.replace(reg, '');
            } else {
              //특수문자가 없으므로 본래 문자 리턴
              return value;
            }
          },
        },
        /////////////////////// VB에 없는 컬럼들 ////////////////////////////

        {
          align: 'center',
          dataIndex: 'OPMAN_NAME',
          width: 100,
          text: '최종수정자',
          // exportStyle: {
          //   alignment: { horizontal: 'Center' },
          //   width: 140,
          // },
          ignoreExport: true,
        },
        {
          xtype: 'datecolumn',
          dataIndex: 'OPTIME',
          format: 'Y/m/d H:i',
          width: 120,
          text: '최종수정일시',
          editor: null,
          ignoreExport: true,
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
          text: 'OverSea',
          align: 'center',
          width: 0,
          dataIndex: 'SALE_OVERSEA_FLAG',
          exportStyle: {
            width: 5,
          },
        },
      ],
    },
  ],
});
