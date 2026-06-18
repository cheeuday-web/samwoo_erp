/***************************************************************************
 * 프로그램명 : 영업관리 > 출고관리 > 수주 출고 진행 현황 
 * 파  일  명 : WSA328.js
 * 작  성  자 : 
 * 작  성  일 : 
 * 수정이력 
 *    1. 
 *       - 수정자   : 
 *       - 수정내역 : 

 * 설      명 : 수주 출고 진행 현황 view
 ***************************************************************************/
Ext.define('iPlusERP.view.SA.WSA320.WSA328', {
  extend: 'Ext.panel.Panel',
  xtype: 'WSA328',

  controller: 'WSA328',
  viewModel: {
    type: 'WSA328',
  },
  //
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
                  itemId: 'btn_SearchDate03',
                  dfLink: 'df_Search03',
                  text: '반입일',
                  cls: 'bold-button-text', // 추가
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

                      width: 130,
                      editable: false,
                    },
                    {
                      xtype: 'datefield',
                      itemId: 'df_Search03_FromDate',
                      emptyText: 'From',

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
                        itemId: 'serchOrderNo',
                        emptyText: '수주번호',
                        autoEl: {
                          'data-qtip': '수주번호',
                        },
                        enableKeyEvents: true,
                      },
                      // {
                      //     xtype: 'textfield',
                      //     itemId: 'serchDept',
                      //     emptyText: '실적부서',
                      //     autoEl: {
                      //         'data-qtip': '실적부서',
                      //     },
                      //     enableKeyEvents: true,
                      // },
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
                        value: '1',
                        forceSelection: true,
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
                // {
                //     xtype: 'textfield',
                //     itemId: 'tf_Search',
                //     fieldLabel: '통합검색',
                //     emptyText: '수주번호, 영업담당자, 수주처, 폼목코드, 품목명, 규격', //Part No, 제조사, S/No, C/S No
                //     flex: 2,
                //     inputType: 'search',
                //     checkChangeBuffer: 300,
                //     enableKeyEvents: true,
                // },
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
      //       title: replaceLocale('수주 출고진행현황'),
      itemId: 'grid_01',
      flex: 1,
      columnLines: true,
      stateful: true,
      stateId: 'WSA328_grid_01_v4' + window.sessionStorage.getItem('loginFlagUser'),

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

      bind: {
        store: '{store_01}',
      },
      features: [
        {
          ftype: 'summary',
          dock: 'top',
        },
      ],
      viewConfig: {
        emptyText:
          '<center>' + replaceLocale('데이터가 없습니다.') + '</center>',
        enableTextSelection: true,
        stripeRows: false,
        preserveScrollOnReload: true, // 리로드시 스크롤 위치 유지
        getRowClass: function (record, index, rowParams, store) {
          if (
            //납기일 변경
            record.get('DELIVERY_DATE_C') == '1'
          ) {
            return 'ChangeCls';
          }
        },
      },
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
        '->',
        {
          xtype: 'numberfield',
          fieldLabel: '미출고금액',
          itemId: 'nf_UnShipOrderAmount',
          value: 0,
          readOnly: true,
          readOnlyCls: 'fieldReadOnlyCls',
          format: '0,000',
          decimalPrecision: 0,
          margin: '0 10 0 0',
        },
        {
          xtype: 'numberfield',
          fieldLabel: '실미출고금액',
          itemId: 'nf_AcShippingAmount',
          value: 0,
          readOnly: true,
          readOnlyCls: 'fieldReadOnlyCls',
          format: '0,000',
          decimalPrecision: 0,
          margin: '0 10 0 0',
        },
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
      ],
      columns: [
        // {
        //   xtype: 'rownumberer',
        //   summaryRenderer: function (value, summaryData, dataIndex, metaData) {
        //     return '합계';
        //   },
        //   locked: true,
        // },
        {
          text: '선택',
          align: 'center',
          dataIndex: 'SELECT',
          exportStyle: {
            width: 5,
          },
          locked: true,
          hidden: true,
        },
        {
          text: replaceLocale('이슈'),
          width: 90,
          dataIndex: 'NOTIFY_FLAG',
          align: 'center',
          renderer: function (value, meta, record) {
            if (value == '1') {
              meta.tdStyle = 'background-color:blue;;color:#fff;';
              value = '해결';
            } else if (value == '2') {
              meta.tdStyle = 'background-color:red;color:white;';
              value = '이슈';
            } else {
              value = '';
            }
            return value;
          },
          locked: true,
        },
        {
          align: 'center',
          dataIndex: 'M_ORDER_NO',
          width: 110,
          text: '수주번호',
          autoSizeColumn: true,
          renderer: function (value, meta, record) {
            // 오늘 이전 날짜인 수주는 빨간색 처리
            if (record.get('NOTIFY_FLAG') == '2') {
              meta.tdStyle = 'font-weight:bold;color:red';
            } else {
              // meta.tdCls = 'fontImpotantCls';
            }
            // 엑셀 과학 기수법 방지: 8자리 이상 숫자에 Zero-Width Space 삽입
            // if (value && /^\d{8,}$/.test(value)) {
            //   return value.substring(0, 6) + '\u200B' + value.substring(6);
            // }
            return value;
          },
          exportStyle: {
            alignment: { horizontal: 'Center' },
            width: 200,
          },
          locked: true,
        },
        {
          dataIndex: 'M_ORDER_GBN', //TSA308_DELETE_FLAG
          align: 'center',
          width: 70,
          text: '수주</br>구분',
          renderer: 'onRenderer_OrderGbn',
          exportRenderer: true,
          exportStyle: {
            alignment: { horizontal: 'Center' },
            width: 120,
          },
          locked: true,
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
          locked: true,
        },
        {
          align: 'center',
          dataIndex: 'SHIP_GBN_NAME',
          width: 100,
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
          locked: true,
        },

        {
          xtype: 'datecolumn',
          dataIndex: 'M_ORDER_DATE',
          text: '수주일',
          // exportRenderer: true,
          exportStyle: {
            alignment: { horizontal: 'Center' },
            width: 140,
          },
          locked: true,
        },
        {
          dataIndex: 'M_CUSTOMER_NAME',
          width: 120,
          text: '수주처',
          exportStyle: {
            width: 400,
          },
          locked: true,
        },
        // {
        //   text: '실적부서',
        //   align: 'center',
        //   width: 0,
        //   dataIndex: 'SALE_DEPT_NAME',
        //   exportStyle: {
        //     width: 5,
        //   },
        // },
        {
          align: 'center',
          dataIndex: 'M_SALE_CHARGE_NAME',
          width: 80,
          text: '영업<br>담당자',
          exportStyle: {
            alignment: { horizontal: 'Center' },
            width: 140,
          },
          locked: true,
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
          // locked: true,
        },
        {
          dataIndex: 'MATERIAL_NAME',
          text: '품목명',
          width: 150,
          exportStyle: {
            width: 400,
          },
          // locked: true,
          renderer: function (value, meta, record) {
            meta.tdStyle = 'color:black;font-weight:bold;';
            return value;
          },
        },
        {
          dataIndex: 'MATERIAL_SPEC',
          text: '규격',
          width: 150,
          exportStyle: {
            width: 400,
          },
        },
        {
          dataIndex: 'PART_NO',
          text: 'Part NO',
          hidden: true,
        },
        {
          dataIndex: 'MANUFACTORY',
          text: '제조사',
          hidden: true,
        },

        {
          text: replaceLocale('출하<br>Inter-Lock'),
          dataIndex: 'INTER_LOCK_FLAG',
          align: 'center',
          width: 100,
          renderer: function (value, meta, record) {
            if (value == '1') {
              meta.tdStyle = 'background-color:red;;color:#fff;';
              value = 'Lock진행';
            } else if (value == '2') {
              meta.tdStyle = 'background-color:blue;;color:#fff;';
              value = 'Lock해제';
            } else {
              meta.tdStyle = '';
              value = '';
            }
            return value;
          },
        },
        {
          dataIndex: 'PO_NO',
          text: 'PO/No',
          ignoreExport: true,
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
          width: 70,
          align: 'center',
          renderer: function (value, meta, record) {
            if (record.get('CNT') > 0) {
              // 진행
              meta.tdStyle =
                'background-color:#d9d9d9;color:#000;font-weight:bold;';
              value = '설정됨';
            } else {
              value = '';
              // 종결
              // meta.tdStyle = 'border:1px solid red;color:red;';
              // value = '미설정';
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
            alignment: { horizontal: 'Center' },
            width: 120,
          },
        },
        {
          xtype: 'datecolumn',
          dataIndex: 'DELIVERY_DATE',
          text: '납기일',
          // renderer: function (value, meta, record) {
          //     if (record.get('DELIVERY_DATE') < value ) {
          //         meta.tdStyle = 'border:1px solid red;color:red;';
          //     }
          //     return Ext.util.Format.date(value, 'Y/m/d');
          // },
          // exportRenderer: true,
          renderer: function (value, meta, record) {
            var styles = [];

            // 조건 1: DELIVERY_DATE_C == '1' → 툴팁 + 빨간색
            if (record.get('DELIVERY_DATE_C') == '1') {
              meta.tdAttr =
                'data-qtip="' +
                Ext.Date.format(record.get('OLD_DELIVERY_DATE'), 'Y/m/d') +
                '"';
              styles.push('color:red', 'font-weight:bold');
            }

            // 조건 2: DELIVERY_DATE < value → 테두리 + 빨간색
            var deliveryDate = record.get('DELIVERY_DATE');
            if (deliveryDate && deliveryDate < value) {
              styles.push('color:red');
            }

            // 스타일 적용
            if (styles.length > 0) {
              meta.tdStyle = styles.join(';');
            }

            return Ext.util.Format.date(value, 'Y/m/d');
          },
          exportStyle: {
            alignment: { horizontal: 'Center' },
            width: 140,
          },
        },
        {
          dataIndex: 'CHANGE_CNT',
          align: 'center',
          width: 70,
          text: '변경차수',
        },
        {
          xtype: 'numbercolumn',
          dataIndex: 'ORDER_UNIT_QTY',
          text: '수주량',
          width: 120,
          editor: null,
          summaryType: 'sum',
          summaryRenderer: function (value, summaryData, dataIndex, metaData) {
            metaData.style = 'border-bottom:2px solid #32404E;color:#32404E';
            return Ext.util.Format.number(value, '0,000.0');
          },

          exportStyle: {
            format: '#,##0;-#,##0',
            autoFitWidth: true,
            alignment: {
              horizontal: 'Right',
            },
          },
          exportRenderer: function (
            value,
            meta,
            record,
            rowIndex,
            colIndex,
            store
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
            metaData
          ) {
            if (value > 0) {
              return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
            }
          },
        },
        {
          xtype: 'numbercolumn',
          dataIndex: 'SHIP_ORDER_QTY',
          text: '출고<br>의뢰량',
          width: 120,
          editor: null,
          summaryType: 'sum',
          renderer: function (value, meta, record) {
            meta.tdStyle = 'color:blue;font-weight:bold';
            return Ext.util.Format.number(value, '0,000');
          },
          summaryRenderer: function (value, summaryData, dataIndex, metaData) {
            metaData.style = 'border-bottom:2px solid #32404E;color:#32404E';
            return Ext.util.Format.number(value, '0,000.0');
          },
          exportStyle: {
            format: '#,##0;-#,##0',
            autoFitWidth: true,
            alignment: {
              horizontal: 'Right',
            },
          },
          exportRenderer: function (
            value,
            meta,
            record,
            rowIndex,
            colIndex,
            store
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
            metaData
          ) {
            if (value > 0) {
              return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
            }
          },
        },
        {
          xtype: 'numbercolumn',
          dataIndex: 'UN_SHIP_ORDER_QTY',
          text: '미출고<br>의뢰량',
          width: 120,
          editor: null,
          summaryType: 'sum',
          renderer: function (value, meta, record) {
            meta.tdStyle = 'color:red;font-weight:bold';
            return Ext.util.Format.number(value, '0,000');
          },
          summaryRenderer: function (value, summaryData, dataIndex, metaData) {
            metaData.style = 'border-bottom:2px solid #32404E;color:#32404E';
            return Ext.util.Format.number(value, '0,000.0');
          },
          exportStyle: {
            format: '#,##0;-#,##0',
            autoFitWidth: true,
            alignment: {
              horizontal: 'Right',
            },
          },
          exportRenderer: function (
            value,
            meta,
            record,
            rowIndex,
            colIndex,
            store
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
            metaData
          ) {
            if (value > 0) {
              return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
            }
          },
        },
        {
          xtype: 'numbercolumn',
          dataIndex: 'SHIPPING_QTY', //SHIPPING_QTY
          text: '출고량',
          width: 120,
          editor: null,
          summaryType: 'sum',
          renderer: function (value, meta, record) {
            meta.tdStyle = 'color:blue;font-weight:bold';
            return Ext.util.Format.number(value, '0,000');
          },
          summaryRenderer: function (value, summaryData, dataIndex, metaData) {
            metaData.style = 'border-bottom:2px solid #32404E;color:#32404E';
            return Ext.util.Format.number(value, '0,000.0');
          },
          exportStyle: {
            format: '#,##0;-#,##0',
            autoFitWidth: true,
            alignment: {
              horizontal: 'Right',
            },
          },
          exportRenderer: function (
            value,
            meta,
            record,
            rowIndex,
            colIndex,
            store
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
            metaData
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
          width: 120,
          editor: null,
          summaryType: 'sum',
          renderer: function (value, meta, record) {
            meta.tdStyle = 'color:red;font-weight:bold';
            return Ext.util.Format.number(value, '0,000');
          },
          summaryRenderer: function (value, summaryData, dataIndex, metaData) {
            metaData.style = 'border-bottom:2px solid #32404E;color:#32404E';
            return Ext.util.Format.number(value, '0,000.0');
          },
          exportStyle: {
            format: '#,##0;-#,##0',
            autoFitWidth: true,
            alignment: {
              horizontal: 'Right',
            },
          },
          exportRenderer: function (
            value,
            meta,
            record,
            rowIndex,
            colIndex,
            store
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
            metaData
          ) {
            if (value > 0) {
              return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
            }
          },
        },
        {
          xtype: 'numbercolumn',
          dataIndex: 'AC_SHIPPING_QTY',
          text: '실<br>미출고량',
          width: 120,
          editor: null,
          renderer: function (value, meta, record) {
            meta.tdStyle = 'color:red;font-weight:bold';
            return Ext.util.Format.number(value, '0,000');
          },
          summaryType: 'sum',
          summaryRenderer: function (value, summaryData, dataIndex, metaData) {
            metaData.style = 'border-bottom:2px solid #32404E;color:#32404E';
            return Ext.util.Format.number(value, '0,000.0');
          },
          exportStyle: {
            format: '#,##0;-#,##0',
            autoFitWidth: true,
            alignment: {
              horizontal: 'Right',
            },
          },
          exportRenderer: function (
            value,
            meta,
            record,
            rowIndex,
            colIndex,
            store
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
            metaData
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
              dataIndex: 'NOW_QTY1',
              text: 'CNT',
              width: 80,
              editor: null,
              // summaryType: 'sum',
              // summaryRenderer: function (value, summaryData, dataIndex, metaData) {
              //     if (value > 0) {
              //         metaData.style = 'border-bottom:2px solid #32404E;color:#32404E';
              //         return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
              //     }
              // },
              exportStyle: {
                format: '#,##0;-#,##0',
                autoFitWidth: true,
                alignment: {
                  horizontal: 'Right',
                },
              },
              renderer: function (value, meta, record) {
                meta.tdStyle = 'color:black;font-weight:bold;';

                return Ext.util.Format.number(value, '0,000');
              },
              exportRenderer: function (
                value,
                meta,
                record,
                rowIndex,
                colIndex,
                store
              ) {
                if (parseFloat(value) > 0) {
                  value = Ext.util.Format.number(value, '0,000.0');
                } else {
                  value = '0.0';
                }
                return value;
              },
              // exportSummaryRenderer: function (value, summaryData, dataIndex, metaData) {
              //     if (value > 0) {
              //         return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
              //     }
              // },
            },
            {
              xtype: 'numbercolumn',
              dataIndex: 'NOW_QTY2',
              text: 'CAB',
              width: 80,
              editor: null,
              // summaryType: 'sum',
              // summaryRenderer: function (value, summaryData, dataIndex, metaData) {
              //     if (value > 0) {
              //         metaData.style = 'border-bottom:2px solid #32404E;color:#32404E';
              //         return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
              //     }
              // },
              exportStyle: {
                format: '#,##0;-#,##0',
                autoFitWidth: true,
                alignment: {
                  horizontal: 'Right',
                },
              },
              exportRenderer: function (
                value,
                meta,
                record,
                rowIndex,
                colIndex,
                store
              ) {
                if (parseFloat(value) > 0) {
                  value = Ext.util.Format.number(value, '0,000.0');
                } else {
                  value = '0.0';
                }
                return value;
              },
              // exportSummaryRenderer: function (value, summaryData, dataIndex, metaData) {
              //     if (value > 0) {
              //         return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
              //     }
              // },
            },
            {
              xtype: 'numbercolumn',
              dataIndex: 'NOW_QTY3',
              text: 'EVC',
              width: 80,
              editor: null,
              // summaryType: 'sum',
              // summaryRenderer: function (value, summaryData, dataIndex, metaData) {
              //     if (value > 0) {
              //         metaData.style = 'border-bottom:2px solid #32404E;color:#32404E';
              //         return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
              //     }
              // },
              exportStyle: {
                format: '#,##0;-#,##0',
                autoFitWidth: true,
                alignment: {
                  horizontal: 'Right',
                },
              },
              exportRenderer: function (
                value,
                meta,
                record,
                rowIndex,
                colIndex,
                store
              ) {
                if (parseFloat(value) > 0) {
                  value = Ext.util.Format.number(value, '0,000.0');
                } else {
                  value = '0.0';
                }
                return value;
              },
              // exportSummaryRenderer: function (value, summaryData, dataIndex, metaData) {
              //     if (value > 0) {
              //         return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
              //     }
              // },
            },
          ],
        },
        {
          xtype: 'numbercolumn',
          dataIndex: 'ORDER_PRICE',
          text: '수주단가',
          width: 80,
          editor: null,
          exportStyle: {
            format: '#,##0;-#,##0',
            autoFitWidth: true,
            alignment: {
              horizontal: 'Right',
            },
          },
          exportRenderer: function (
            value,
            meta,
            record,
            rowIndex,
            colIndex,
            store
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
          dataIndex: 'UN_SHIP_ORDER_AMOUNT',
          text: '미<br>출고금액',
          width: 80,
          editor: null,

          summaryType: 'sum',
          summaryRenderer: function (value, summaryData, dataIndex, metaData) {
            if (value > 0) {
              metaData.style = 'border-bottom:2px solid #32404E;color:#32404E';
              return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
            }
          },
          exportStyle: {
            format: '#,##0;-#,##0',
            autoFitWidth: true,
            alignment: {
              horizontal: 'Right',
            },
          },
          exportRenderer: function (
            value,
            meta,
            record,
            rowIndex,
            colIndex,
            store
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
            metaData
          ) {
            if (value > 0) {
              return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
            }
          },
        },
        {
          xtype: 'numbercolumn',
          dataIndex: 'AC_SHIPPING_AMOUNT',
          text: '실미출고<br>금액',
          width: 80,
          editor: null,

          summaryType: 'sum',
          summaryRenderer: function (value, summaryData, dataIndex, metaData) {
            if (value > 0) {
              metaData.style = 'border-bottom:2px solid #32404E;color:#32404E';
              return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
            }
          },
          exportStyle: {
            format: '#,##0;-#,##0',
            autoFitWidth: true,
            alignment: {
              horizontal: 'Right',
            },
          },
          exportRenderer: function (
            value,
            meta,
            record,
            rowIndex,
            colIndex,
            store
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
            metaData
          ) {
            if (value > 0) {
              return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
            }
          },
        },
        // {
        //   text: '창고',
        //   align: 'center',
        //   width: 0,
        //   dataIndex: 'WAREHOUSE_NAME',
        //   exportStyle: {
        //     width: 5,
        //   },
        // },
        {
          dataIndex: 'BIGO',
          text: '주문개요',
          width: 150,
        },
        {
          dataIndex: 'BOX_METHOD',
          text: '포장방법',
          width: 150,
        },
        {
          width: 250,
          dataIndex: 'REMARK',
          text: '비고',
          exportStyle: {
            width: 400,
          },
          // exportRenderer: function (value, record) {
          //   const reg = /[\{\}\[\]\/?.,;:|\)*~`!^\-_+<>@\#$%&\\\=\(\'\*"]/gi;
          //   //                    		  //특수문자 검증
          //   if (reg.test(value)) {
          //     //특수문자 제거후 리턴
          //     // console.log(value.replace(reg, ''));
          //     return value.replace(reg, '');
          //   } else {
          //     //특수문자가 없으므로 본래 문자 리턴
          //     return value;
          //   }
          // },
        },
        {
          xtype: 'datecolumn',
          dataIndex: 'SHIP_REQ_DATE',
          width: 90,
          text: '출고<br>요청일',
          renderer: function (value, meta, record) {
            if (record.get('SHIP_REQ_DATE') < value) {
              meta.tdStyle = 'color:red;';
            }
            return Ext.util.Format.date(value, 'Y/m/d');
          },
          // exportRenderer: true,
          exportStyle: {
            alignment: { horizontal: 'Center' },
            width: 140,
          },
        },
        {
          xtype: 'datecolumn',
          dataIndex: 'SHIPPING_DATE',
          width: 90,
          text: '출고일',
          renderer: function (value, meta, record) {
            if (record.get('SHIP_REQ_DATE') < value) {
              meta.tdStyle = 'color:red;';
            }
            return Ext.util.Format.date(value, 'Y/m/d');
          },
          // exportRenderer: true,
          exportStyle: {
            alignment: { horizontal: 'Center' },
            width: 140,
          },
        },
        {
          text: '생산의견적성',
          align: 'center',
          columns: [
            {
              width: 100,
              dataIndex: 'DELIVERY_LATE_NAME',
              menuDisabled: true,
              draggable: false,
              text: '지연사유',
              exportStyle: {
                width: 400,
              },
            },
            {
              xtype: 'datecolumn',
              dataIndex: 'PROD_PLAN_END_DATE',
              width: 90,
              menuDisabled: true,
              draggable: false,
              text: '완료예정일<br>(CNT)',
              renderer: function (value, meta, record) {
                if (record.get('DELIVERY_DATE') < value) {
                  meta.tdStyle = 'color:red;font-weight:bold;';
                } else {
                  meta.tdStyle = 'font-weight:bold;';
                }
                return Ext.util.Format.date(value, 'Y/m/d');
              },
              // exportRenderer: true,
              exportStyle: {
                alignment: { horizontal: 'Center' },
                width: 140,
              },
            },
            {
              width: 250,
              dataIndex: 'PROD_OPINION',
              menuDisabled: true,
              draggable: false,
              text: '의견(CNT)',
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
                  //특수문자가
                  //  없으므로 본래 문자 리턴
                  return value;
                }
              },
            },
            {
              xtype: 'datecolumn',
              dataIndex: 'PROD_PLAN_END_DATE2',
              width: 90,
              menuDisabled: true,
              draggable: false,
              text: '완료예정일<br>(CA)',
              renderer: function (value, meta, record) {
                if (record.get('DELIVERY_DATE') < value) {
                  meta.tdStyle = 'color:red;';
                }
                return Ext.util.Format.date(value, 'Y/m/d');
              },
              // exportRenderer: true,
              exportStyle: {
                alignment: { horizontal: 'Center' },
                width: 140,
              },
            },
            {
              width: 250,
              dataIndex: 'PROD_OPINION2',
              menuDisabled: true,
              draggable: false,
              text: '의견(CA)',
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
            },
          ],
        },
        {
          text: '사업장',
          width: 80,
          align: 'center',
          dataIndex: 'PLANT_NAME',
          exportStyle: {
            width: 200,
          },
          ignoreExport: true,
        },
        {
          align: 'center',
          dataIndex: 'OPMAN_NAME',
          width: 70,
          text: '최종<br>수정자',
          exportStyle: {
            alignment: { horizontal: 'Center' },
            width: 140,
          },
          ignoreExport: true,
        },
        {
          xtype: 'datecolumn',
          dataIndex: 'OPTIME',
          format: 'Y/m/d H:i',
          width: 150,
          text: '최종<br>수정일시',
          // exportRenderer: true,
          exportStyle: {
            alignment: { horizontal: 'Center' },
            width: 200,
          },
          ignoreExport: true,
        },
        // {
        //   text: '사업장코드',
        //   align: 'center',
        //   width: 0,
        //   dataIndex: 'M_PLANT_CODE',
        //   exportStyle: {
        //     width: 5,
        //   },
        // },
        // {
        //   text: '사업장',
        //   align: 'center',
        //   width: 0,
        //   dataIndex: 'PLANT_NAME',
        //   exportStyle: {
        //     width: 5,
        //   },
        // },
        // {
        //   text: 'ORDER_SEQNO',
        //   align: 'center',
        //   width: 0,
        //   dataIndex: 'ORDER_SEQNO',
        //   exportStyle: {
        //     width: 5,
        //   },
        // },
      ],
    },
  ],
});
