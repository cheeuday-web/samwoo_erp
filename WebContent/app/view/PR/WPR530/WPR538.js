/***************************************************************************
 * 프로그램명 : 생산관리 > 생산실적관리 > 수주출고진행현황
 * 파  일  명 : WPR538.js
 * 작  성  자 : 김유진
 * 작  성  일 : 2024.12.12
 * 수정이력 
 *    1. 
 *       - 수정자   : 
 *       - 수정내역 : 

 * 설      명 : 수주 출고 진행 현황 view
 ***************************************************************************/
Ext.define('iPlusERP.view.PR.WPR530.WPR538', {
  extend: 'Ext.panel.Panel',
  xtype: 'WPR538',

  controller: 'WPR538',
  viewModel: {
    type: 'WPR538',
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
                        emptyText: '품목통합검색',
                        autoEl: {
                          'data-qtip': '품목통합검색',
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
                        itemId: 'serchPoNo',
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
                        publishes: 'value',
                        forceSelection: true,
                        editable: true,
                      },
                      {
                        xtype: 'combobox',
                        itemId: 'cboOrderStatus',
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
                        forceSelection: true,
                      },
                      {
                        xtype: 'combobox',
                        itemId: 'cboShipGbn',
                        emptyText: '출고상태',
                        autoEl: {
                          'data-qtip': '출고상태',
                        },
                        queryMode: 'local',
                        displayField: 'CODE_NAME',
                        valueField: 'CODE_ID',
                        bind: {
                          store: '{cboStoreShipGbn}',
                        },
                        forceSelection: true,
                      },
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
                        xtype: 'checkboxfield',
                        itemId: 'cbf_Issue',
                        boxLabel: replaceLocale('이슈 건만 보기'),
                      },
                      {
                        xtype: 'checkboxfield',
                        itemId: 'cbf_OrderCancel',
                        boxLabel: replaceLocale('수주취소건 미조회'),
                        value: '1',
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
                  fieldLabel: '통합검색',
                  emptyText:
                    '수주번호, 영업담당자, 수주처, 폼목코드, 품목명, 규격', //Part No, 제조사, S/No, C/S No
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
      // title: replaceLocale('수주 출고진행현황'),
      itemId: 'grid_01',
      stateId: 'WPR538_grid_01',
      flex: 1,
      bind: {
        store: '{store_01}',
      },
      selModel: 'cellmodel',
      columnLines: true,
      columnSortable: true,
      viewConfig: {
        enableTextSelection: true,
        emptyText:
          '<center>' + replaceLocale('데이터가 없습니다.') + '</center>',
        overItemCls: 'row-over-color-none',
        stripeRows: false,
        getRowClass: function (record, index, rowParams, store) {
          if (
            //납기일 변경
            record.get('DELIVERY_DATE_C') == '1'
          ) {
            return 'ChangeCls';
          }
        },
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
      features: [
        {
          ftype: 'summary',
          dock: 'top',
        },
      ],
      tbar: [
        {
          xtype: 'fieldcontainer',
          width: 20,
          height: 20,
          style: 'background-color: #FFE699; border-radius: 10px;',
          margin: '5 10 5 20',
        },
        {
          xtype: 'label',
          text: '납기일 변경',
          style: 'font-weight:bold;color:red',
          margin: '5 10 0 0',
        },
        {
          xtype: 'numberfield',
          fieldLabel: '납기준수율(%)-(납기일기준)',
          itemId: 'nf_DeliveryRate1',
          value: 0,
          labelWidth: 170,
          readOnly: true,
          readOnlyCls: 'fieldReadOnlyCls',
          format: '0,000.0',
          decimalPrecision: 1,
          suffix: '%', // 입력창 안쪽 오른쪽에 '%' 표시
          //afterBodyEl: '<span style="line-height:30px; margin-left:5px;">%</span>',
          margin: '0 10 0 100',
        },
        {
          xtype: 'numberfield',
          fieldLabel: '납기준수율(%)-(출고요청일기준)',
          itemId: 'nf_DeliveryRate2',
          value: 0,
          labelWidth: 170,
          readOnly: true,
          readOnlyCls: 'fieldReadOnlyCls',
          format: '0,000.0',
          decimalPrecision: 1,
          suffix: '%', // 입력창 안쪽 오른쪽에 '%' 표시
          //afterBodyEl: '<span style="line-height:30px; margin-left:5px;">%</span>',
          margin: '0 10 0 50',
        },
        '->',
        {
          xtype: 'button',
          itemId: 'btn_check_Delivery',
          text: '변경된 납기일 확인',
          margin: '0 5 0 0',
          ui: 'btnCls_other2',
        },
        {
          xtype: 'button',
          itemId: 'btn_Open_WMA622',
          text: '재고조회',
          margin: '0 5 0 0',
          ui: 'btnCls_other2',
          handler: function () {
            var Open_WMA622 = Ext.create(
              'iPlusERP.view.MA.WMA600.WMA622_VW',
              {},
            );
            Open_WMA622.showWindowFlag = true;

            var Window = Ext.create('Ext.window.Window', {
              title: '재고현황',
              width: '80%',
              height: '80%',
              layout: 'fit',
              items: [Open_WMA622],
            });

            Window.show();
          },
        },
        {
          xtype: 'button',
          itemId: 'btn_Move_WSA423',
          ui: 'btnCls_other2',
          text: '제조원가 내역서 보기',
        },
      ],
      // listeners: {
      // edit: function (editor, context) {
      //   // Name 필드가 비어있으면 Email 필드도 비우기
      //   if (context.field === 'DELIVERY_LATE_NAME' && context.value === '') {
      //     context.record.set('DELIVERY_LATE_CODE', '');
      //   }
      // },
      // },
      columns: [
        {
          xtype: 'rownumberer',
          summaryRenderer: function (value, summaryData, dataIndex, metaData) {
            return '합계';
          },
        },
        {
          xtype: 'checkcolumn',
          text: replaceLocale('선택'),
          dataIndex: 'SELECT',
		  
          width: 50,
        },
        {
          text: replaceLocale('이슈'),
          dataIndex: 'NOTIFY_FLAG',
          align: 'center',
          editor: {
            xtype: 'color-picker',
            queryMode: 'local',
            displayField: 'title',
            valueField: 'id',
            bind: {
              store: '{cboStore_Result}',
            },
          },
          renderer: function (value, meta, record) {
            if (value == '1') {
              meta.tdStyle = 'background-color:blue;color:#fff;';
              value = '해결';
            } else if (value == '2') {
              meta.tdStyle = 'background-color:red;color:#fff;';
              value = '이슈';
            } else {
              value = '';
            }
            return value;
          },
          cls: 'editColumnCls',
        },
        {
          align: 'center',
          dataIndex: 'ORDER_NO',
          width: 110,
          text: '수주번호',
          renderer: function (value, meta, record) {
            meta.tdCls = 'fontImpotantCls';
            return value;
          },
          exportStyle: {
            alignment: { horizontal: 'center' },
            width: 200,
          },
        },
        {
          dataIndex: 'ORDER_GBN_NAME', //TSA308_DELETE_FLAG
          align: 'center',
          width: 70,
          text: '구분',
          exportStyle: {
            alignment: { horizontal: 'center' },
            width: 120,
          },
        },
        {
          align: 'center',
          dataIndex: 'STATUS_GBN_NAME',
          align: 'center',
          text: '수주</br>상태',
          width: 55,
          exportStyle: {
            alignment: { horizontal: 'Center' },
            width: 120,
          },
          renderer: function (value, meta, record) {
            if (value == '확정') {
              meta.tdStyle = 'color:blue;font-weight:bold';
            } else {
              meta.tdStyle = '';
            }
            return value;
          },
          // locked: true,
        },
        {
          align: 'center',
          dataIndex: 'SHIP_GBN_NAME',
          width: 80,
          text: '진행<br>상태',
          ignoreExport: true,
          renderer: function (value, meta, record) {
            if (value == '출고미완료') {
              meta.tdStyle = 'background-color:red;;color:#fff;';
            } else if (value == '출고완료') {
              meta.tdStyle = 'background-color:blue;;color:#fff;';
            }
            return value;
          },
          //locked: true,
        },
        {
          xtype: 'datecolumn',
          dataIndex: 'ORDER_DATE',
          width: 90,
          text: '수주일',
          exportStyle: {
            alignment: { horizontal: 'center' },
            width: 140,
          },
          editor: null,
        },
        {
          dataIndex: 'CUSTOMER_NAME',
          width: 120,
          text: '거래처',
          exportStyle: {
            width: 400,
          },
        },
        {
          align: 'center',
          dataIndex: 'SALE_CHARGE_NAME',
          width: 80,
          text: '영업<br>담당자',
          exportStyle: {
            alignment: { horizontal: 'center' },
            width: 140,
          },
        },
        {
          align: 'center',
          dataIndex: 'PLANT_NAME',
          width: 60,
          text: replaceLocale('사업장'),
          exportStyle: {
            alignment: { horizontal: 'center' },
            width: 140,
          },
        },
        {
          dataIndex: 'ITEM_CODE',
          text: '품목코드',
          align: 'center',
          width: 70,
          exportStyle: {
            alignment: { horizontal: 'center' },
            width: 120,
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
          dataIndex: 'DIVIDED',
          text: 'K/D',
          width: 50,
          disabled: true,
          exportStyle: {
            width: 60,
          },
        },
        {
          dataIndex: 'DIVIDED',
          text: 'K/D<br>정보',
          width: 60,
          align: 'center',
          renderer: function (value, meta, record) {
            if (record.get('CNT') > 0) {
              // 진행
              meta.tdStyle =
                'background-color:#d9d9d9;color:#000;font-weight:bold;';
              value = '설정됨';
            } else {
              // 종결
              // meta.tdStyle = 'border:1px solid red;color:red;';
              value = '';
            }
            // else {
            //     meta.tdStyle = 'border:1px solid grey;color:black;';
            //     value = '미설정';
            // }

            return value;
          },
          exportRenderer: function (value, meta, record) {
            if (record.get('CNT') > 0) {
              // 진행
              value = '설정됨';
            } else {
              value = '';
              // 종결
              // meta.tdStyle = 'border:1px solid red;color:red;';
              // value = '미설정';
            }
            return value;
          },
          exportStyle: {
            alignment: { horizontal: 'center' },
            width: 120,
          },
        },
        {
          xtype: 'datecolumn',
          dataIndex: 'DELIVERY_DATE',
          text: '납기일',
          exportStyle: {
            alignment: { horizontal: 'center' },
            width: 140,
          },
          renderer: function (value, meta, record) {
            if (record.get('DELIVERY_DATE_C') == '1') {
              meta.tdAttr =
                'data-qtip="' +
                Ext.Date.format(record.get('OLD_DELIVERY_DATE'), 'Y/m/d') +
                '"'; // 툴팁 설정
              meta.tdStyle = 'color:red;font-weight:bold;';
            } else {
              meta.tdStyle = '';
            }

            return Ext.util.Format.date(value, 'Y/m/d');
          },
          editor: null,
        },
        {
          xtype: 'numbercolumn',
          text: replaceLocale('변경<br>차수'),
          dataIndex: 'CHANGE_CNT',
          width: 50,
          editor: null,
        },
        {
          xtype: 'numbercolumn',
          dataIndex: 'ORDER_QTY',
          text: '수주량',
          width: 100,
          editor: null,
          summaryType: 'sum',
          summaryRenderer: function (value, summaryData, dataIndex, metaData) {
            if (value > 0) {
              metaData.style = 'border-bottom:2px solid #32404E;color:#32404E';
              return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
            }
          },
          exportStyle: {
            alignment: { horizontal: 'right' },
            width: 140,
          },
          exportRenderer: function (
            value,
            meta,
            record,
            rowIndex,
            colIndex,
            store,
          ) {
            if (parseFloat(value) > 0) {
              value = Ext.util.Format.number(value, '0,000.0');
            } else {
              value = '0.0';
            }
            return value;
          },
          exportSummaryRenderer: function (
            value,
            summaryData,
            dataIndex,
            metaData,
          ) {
            if (value > 0) {
              return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
            }
          },
        },
        {
          xtype: 'numbercolumn',
          dataIndex: 'SHIP_ORDER_QTY',
          text: '출고의뢰량',
          width: 100,
          editor: null,
          summaryType: 'sum',
          summaryRenderer: function (value, summaryData, dataIndex, metaData) {
            if (value > 0) {
              metaData.style = 'border-bottom:2px solid #32404E;color:#32404E';
              return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
            }
          },
          exportStyle: {
            alignment: { horizontal: 'right' },
            width: 140,
          },
          exportRenderer: function (
            value,
            meta,
            record,
            rowIndex,
            colIndex,
            store,
          ) {
            if (parseFloat(value) > 0) {
              value = Ext.util.Format.number(value, '0,000.0');
            } else {
              value = '0.0';
            }
            return value;
          },
          exportSummaryRenderer: function (
            value,
            summaryData,
            dataIndex,
            metaData,
          ) {
            if (value > 0) {
              return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
            }
          },
        },
        {
          xtype: 'numbercolumn',
          dataIndex: 'UN_SHIP_ORDER_QTY',
          text: '미출고의뢰량',
          width: 100,
          editor: null,
          summaryType: 'sum',
          summaryRenderer: function (value, summaryData, dataIndex, metaData) {
            if (value > 0) {
              metaData.style = 'border-bottom:2px solid #32404E;color:#32404E';
              return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
            }
          },
          exportStyle: {
            alignment: { horizontal: 'right' },
            width: 140,
          },
          exportRenderer: function (
            value,
            meta,
            record,
            rowIndex,
            colIndex,
            store,
          ) {
            if (parseFloat(value) > 0) {
              value = Ext.util.Format.number(value, '0,000.0');
            } else {
              value = '0.0';
            }
            return value;
          },
          exportSummaryRenderer: function (
            value,
            summaryData,
            dataIndex,
            metaData,
          ) {
            if (value > 0) {
              return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
            }
          },
        },
        {
          xtype: 'numbercolumn',
          dataIndex: 'SHIPPING_QTY',
          text: '출고량',
          width: 100,
          editor: null,
          summaryType: 'sum',
          summaryRenderer: function (value, summaryData, dataIndex, metaData) {
            if (value > 0) {
              metaData.style = 'border-bottom:2px solid #32404E;color:#32404E';
              return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
            }
          },
          exportStyle: {
            alignment: { horizontal: 'right' },
            width: 140,
          },
          exportRenderer: function (
            value,
            meta,
            record,
            rowIndex,
            colIndex,
            store,
          ) {
            if (parseFloat(value) > 0) {
              value = Ext.util.Format.number(value, '0,000.0');
            } else {
              value = '0.0';
            }
            return value;
          },
          exportSummaryRenderer: function (
            value,
            summaryData,
            dataIndex,
            metaData,
          ) {
            if (value > 0) {
              return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
            }
          },
        },
        {
          xtype: 'numbercolumn',
          dataIndex: 'UN_SHIPPING_QTY',
          text: '미출고량',
          width: 100,
          editor: null,
          summaryType: 'sum',
          summaryRenderer: function (value, summaryData, dataIndex, metaData) {
            if (value > 0) {
              metaData.style = 'border-bottom:2px solid #32404E;color:#32404E';
              return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
            }
          },
          exportStyle: {
            alignment: { horizontal: 'right' },
            width: 140,
          },
          exportRenderer: function (
            value,
            meta,
            record,
            rowIndex,
            colIndex,
            store,
          ) {
            if (parseFloat(value) > 0) {
              value = Ext.util.Format.number(value, '0,000.0');
            } else {
              value = '0.0';
            }
            return value;
          },
          exportSummaryRenderer: function (
            value,
            summaryData,
            dataIndex,
            metaData,
          ) {
            if (value > 0) {
              return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
            }
          },
        },
        {
          xtype: 'numbercolumn',
          dataIndex: 'AC_SHIP_ORDER_QTY',
          text: '실미출고량',
          width: 100,
          editor: null,
          summaryType: 'sum',
          summaryRenderer: function (value, summaryData, dataIndex, metaData) {
            if (value > 0) {
              metaData.style = 'border-bottom:2px solid #32404E;color:#32404E';
              return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
            }
          },
          exportStyle: {
            alignment: { horizontal: 'right' },
            width: 140,
          },
          exportRenderer: function (
            value,
            meta,
            record,
            rowIndex,
            colIndex,
            store,
          ) {
            if (parseFloat(value) > 0) {
              value = Ext.util.Format.number(value, '0,000.0');
            } else {
              value = '0.0';
            }
            return value;
          },
          exportSummaryRenderer: function (
            value,
            summaryData,
            dataIndex,
            metaData,
          ) {
            if (value > 0) {
              return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
            }
          },
        },
        {
          text: '현재고량',
          columns: [
            {
              xtype: 'numbercolumn',
              text: replaceLocale('CNT'),
              dataIndex: 'NOW_QTY1',
              width: 100,
              editor: null,
            },
            {
              xtype: 'numbercolumn',
              text: replaceLocale('CAB'),
              dataIndex: 'NOW_QTY2',
              width: 100,
              editor: null,
            },
            {
              xtype: 'numbercolumn',
              text: replaceLocale('EVC'),
              dataIndex: 'NOW_QTY3',
              width: 100,
              editor: null,
            },
          ],
        },
        {
          xtype: 'numbercolumn',
          dataIndex: 'ORDER_PRICE',
          text: '단가',
          width: 120,
          editor: null,
          exportStyle: {
            alignment: { horizontal: 'right' },
            width: 100,
          },
          exportRenderer: function (
            value,
            meta,
            record,
            rowIndex,
            colIndex,
            store,
          ) {
            if (parseFloat(value) > 0) {
              value = Ext.util.Format.number(value, '0,000.0');
            } else {
              value = '0.0';
            }
            return value;
          },
        },
        {
          xtype: 'numbercolumn',
          dataIndex: 'UN_SHIPPING_AMOUNT',
          text: '미출고금액',
          width: 120,
          editor: null,
          summaryType: 'sum',
          summaryRenderer: function (value, summaryData, dataIndex, metaData) {
            if (value > 0) {
              metaData.style = 'border-bottom:2px solid #32404E;color:#32404E';
              return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
            }
          },
          exportStyle: {
            alignment: { horizontal: 'right' },
            width: 140,
          },
          exportRenderer: function (
            value,
            meta,
            record,
            rowIndex,
            colIndex,
            store,
          ) {
            if (parseFloat(value) > 0) {
              value = Ext.util.Format.number(value, '0,000.0');
            } else {
              value = '0.0';
            }
            return value;
          },
          exportSummaryRenderer: function (
            value,
            summaryData,
            dataIndex,
            metaData,
          ) {
            if (value > 0) {
              return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
            }
          },
        },
        {
          xtype: 'numbercolumn',
          dataIndex: 'AC_SHIP_ORDER_AMOUNT',
          text: '실미출고금액',
          width: 120,
          editor: null,
          summaryType: 'sum',
          summaryRenderer: function (value, summaryData, dataIndex, metaData) {
            if (value > 0) {
              metaData.style = 'border-bottom:2px solid #32404E;color:#32404E';
              return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
            }
          },
          exportStyle: {
            alignment: { horizontal: 'right' },
            width: 140,
          },
          exportRenderer: function (
            value,
            meta,
            record,
            rowIndex,
            colIndex,
            store,
          ) {
            if (parseFloat(value) > 0) {
              value = Ext.util.Format.number(value, '0,000.0');
            } else {
              value = '0.0';
            }
            return value;
          },
          exportSummaryRenderer: function (
            value,
            summaryData,
            dataIndex,
            metaData,
          ) {
            if (value > 0) {
              return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
            }
          },
        },
        {
          text: replaceLocale('주문개요'),
          dataIndex: 'BIGO',
        },
        {
          text: replaceLocale('포장방법'),
          dataIndex: 'BOX_METHOD',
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
        {
          xtype: 'datecolumn',
          dataIndex: 'SHIP_REQ_DATE',
          text: '출고<br>요청일',
          exportStyle: {
            alignment: { horizontal: 'center' },
            width: 100,
          },
          editor: null,
        },
        {
          xtype: 'datecolumn',
          dataIndex: 'SHIPPING_DATE',
          text: '출고일',
          exportStyle: {
            alignment: { horizontal: 'center' },
            width: 100,
          },
          editor: null,
        },
        {
          text: '생산의견적성',
          columns: [
            {
              width: 100,
              dataIndex: 'DELIVERY_LATE_NAME',
              text: '지연사유',
              editor: {
                xtype: 'textfield',
                itemId: 'tf_DeliveryLate',
                triggers: {
                  search: {
                    cls: 'x-form-search-trigger',
                    handler: 'onOpenWindow',
                  },
                },
              },
              cls: 'editColumnCls',
            },
            {
              xtype: 'datecolumn',
              dataIndex: 'PROD_PLAN_END_DATE',
              text: '완료예정일<br>(CNT)',
              exportStyle: {
                alignment: { horizontal: 'center' },
                width: 140,
              },
              cls: 'editColumnCls',
            },
            {
              dataIndex: 'PROD_OPINION',
              text: '의견(CNT)',
              width: 250,
              editor: {
                xtype: 'textfield',
              },
              exportStyle: {
                width: 400,
              },
              exportRenderer: function (value, record) {
                const reg =
                  /[\{\}\[\]\/?.,;:|\)*~`!^\-_+<>@\#$%&\\\=\(\'\*"]/gi;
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
              cls: 'editColumnCls',
            },
            {
              xtype: 'datecolumn',
              dataIndex: 'PROD_PLAN_END_DATE2',
              text: '완료예정일<br>(CA)',
              cls: 'editColumnCls',
              exportStyle: {
                alignment: { horizontal: 'center' },
                width: 140,
              },
            },
            {
              width: 250,
              dataIndex: 'PROD_OPINION2',
              text: '의견(CA)',
              editor: {
                xtype: 'textfield',
              },
              exportStyle: {
                width: 400,
              },
              exportRenderer: function (value, record) {
                const reg =
                  /[\{\}\[\]\/?.,;:|\)*~`!^\-_+<>@\#$%&\\\=\(\'\*"]/gi;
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
              cls: 'editColumnCls',
            },
          ],
        },
      ],
    },
  ],
});
