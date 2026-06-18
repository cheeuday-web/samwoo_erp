/***************************************************************************
 * 프로그램명 : 구매관리 > 제품출고관리 > 제품출고현황
 * 파  일  명 : WSA522_VW
 * 작  성  자 : 김정홍
 * 작  성  일 : 2024.12.20
 * 테  이  블 :
 * 참조 테이블:
 * 수정이력
 *    1.
 *       - 수정자   :
 *       - 수정내역 :
 * 설      명 : 제품출고현황황 viEW
 ***************************************************************************/
Ext.define('iPlusERP.view.SA.SA520.WSA522_VW', {
  extend: 'Ext.panel.Panel',
  xtype: 'WSA522_VW',
  //
  controller: 'WSA522',
  viewModel: {
    type: 'WSA522_ST',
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
                  text: '출고일',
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
                        itemId: 'df_Search01_FromDate',
                        emptyText: 'From',
                        width: 130,
                        value: Ext.Date.add(new Date(), Ext.Date.MONTH, -1),
                        padding: '5 0',
                      },
                      {
                        xtype: 'datefield',
                        itemId: 'df_Search01_ToDate',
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
                        itemId: 'df_Search02_FromDate',
                        emptyText: 'From',
                        width: 130,
                        padding: '5 0',
                      },
                      {
                        xtype: 'datefield',
                        itemId: 'df_Search02_ToDate',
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
                        itemId: 'serchConsigneeName',
                        emptyText: '해외 Consignee',
                        autoEl: {
                          'data-qtip': '해외 Consignee',
                        },
                        enableKeyEvents: true,
                      },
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
                        itemId: 'tfSaleManCode',
                        name: 'SALE_MAN_CODE',
                        emptyText: '영업담당자',
                        autoEl: {
                          'data-qtip': '영업담당자',
                        },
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
                        itemId: 'serchShippingNo',
                        emptyText: '출고번호',
                        autoEl: {
                          'data-qtip': '출고번호',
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
                        xtype: 'combobox',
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
                        forceSelection: true,
                      },
                      {
                        xtype: 'numberfield',
                        itemId: 'percent',
                        emptyText: '이상검증비율',
                        autoEl: {
                          'data-qtip': '이상검증비율',
                        },
                        enableKeyEvents: true,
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
                  xtype: "tbspacer",
                  flex: 1,
                },
                {
                  xtype: "textfield",
                  itemId: "tf_Search",
                  fieldLabel: "품목통합검색",
                  labelWidth: 70,
                  flex: 1,
                  emptyText: "계정, 품목코드, 품목명, 규격, 제조사",
                  checkChangeBuffer: 300,
                  enableKeyEvents: true,
                  triggers: {
                    clear: {
                      cls: "x-form-clear-trigger",
                      handler: "onClearTriggerClick",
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
      xtype: 'grid',
      itemId: 'grid_01',
      flex: 1,
      //   selModel: 'cellmodel',
      columnLines: true,
      features: [
        {
          ftype: 'summary',
          dock: 'top',
        },
      ],
      bind: {
        store: '{gridStore_o1}',
      },

      stateful: true,
      stateId:
        'WSA522_VW_grid_01_V1' + window.sessionStorage.getItem('loginFlagUser'),

      viewConfig: {
        emptyText:
          window.localStorage.getItem('lang') == 'ko_KR'
            ? '<center>데이터가 없습니다.</center>'
            : '<center>No Data</center>',
        stripeRows: true,
        enableTextSelection: false, // 텍스트 선택 비활성화
        preserveScrollOnReload: true, // 리로드시 스크롤 위치 유지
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

      tools: [
        {
          xtype: 'button',
          itemId: 'btn_Move_WSA521',
          text: '제품출고처리로 이동',
          margin: '0 5 0 0',
          ui: 'btnCls_other2',
        },
      ],
      columns: [
        // {
        //   xtype: 'rownumberer',
        //   summaryType: 'sum',
        //   summaryRenderer: function (value, summaryData, dataIndex, metaData) {
        //     metaData.style = 'border-bottom:2px solid #32404E;color:#32404E';
        //     return '합계';
        //   },
        // },
        {
          dataIndex: 'SHIPPING_NO',
          align: 'center',
          width: 110,
          text: '출고번호',
          renderer: function (value, meta, record) {
            meta.tdCls = 'fontImpotantCls';
            return value;
          },
          // renderer: function (value, metaData, record, rowIndex, colIndex, store) {
          //     if (rowIndex > 0) {
          //         var prevRecord = store.getAt(rowIndex - 1);
          //         if (prevRecord.get('SHIPPING_NO') === value) {
          //             return '';
          //         }
          //     }
          //     return value;
          // },
        },
        {
          xtype: 'datecolumn',
          dataIndex: 'SHIPPING_DATE',
          text: '출고일',
        },
        {
          dataIndex: 'SHIP_ORDER_NO',
          align: 'center',
          width: 110,
          text: '출고의뢰번호',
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
          width: 70,
        },
        {
          dataIndex: 'STATUS_GBN_NAME',
          align: 'center',
          text: '상태',
          width: 50,
        },
        {
          xtype: 'datecolumn',
          dataIndex: 'ORDER_DATE',
          text: '수주일',
        },
        {
          dataIndex: 'CUST_ORDER_NO',
          align: 'center',
          width: 110,
          text: '고객발주번호',
        },
        {
          dataIndex: 'M_CUSTOMER_NAME',
          width: 150,
          text: '거래처',
        },
        {
          dataIndex: 'CONSIGNEE_NAME',
          width: 150,
          text: 'Consignee',
        },
        {
          dataIndex: 'SALE_EMP_NAME',
          width: 80,
          text: '영업담당자',
          align: 'center',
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
        },
        {
          dataIndex: 'MATERIAL_SPEC',
          width: 150,
          text: '규격',
        },
        {
          xtype: 'checkcolumn',
          dataIndex: 'DIVIDED',
          text: 'K/D',
          disabled: true,
        },
        {
          dataIndex: 'CNT',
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
          dataIndex: 'SHIPPING_QTY',
          format: '0,000',
          text: '출고량',
          summaryType: 'sum',

          renderer: function (value, meta, record) {
            meta.tdStyle = 'font-weight:bold';
            return Ext.util.Format.number(value, '0,000');
          },
          summaryRenderer: function (value, summaryData, dataIndex) {
            return Ext.util.Format.number(value, '0,000');
          },
          width: 100,
        },
        {
          xtype: 'numbercolumn',
          dataIndex: 'SHIPPING_UPRICE',
          width: 100,
          text: '판매단가',
        },
        {
          xtype: 'numbercolumn',
          dataIndex: 'SHIPPING_AMOUNT',
          width: 100,
          text: '판매금액',
          format: '0,000.0',
          summaryType: 'sum',
          summaryRenderer: function (value, summaryData, dataIndex) {
            return Ext.util.Format.number(value, '0,000.0');
          },
        },
        {
          text: '직접제조비합계',
          columns: [
            {
              text: '합계',
              columns: [
                {
                  xtype: 'numbercolumn',
                  width: 100,
                  dataIndex: 'TOTAL_COST',
                  text: '금액',
                  summaryType: 'sum',
                  summaryRenderer: function (value, summaryData, dataIndex) {
                    return Ext.util.Format.number(value, '0,000.0');
                  },
                  renderer: 'onRendererNum1',
                },
                {
                  xtype: 'numbercolumn',
                  width: 100,
                  dataIndex: 'TOTAL_AVG',
                  text: '%',
                  exportSummaryRenderer: true,
                  // summaryType: 'average',
                  summaryType: function (records) {
                    var sumTotalCost = 0;
                    var sumShippingAmount = 0;
                    var totalAvg = 0;

                    for (var i = 0; i < records.length; i++) {
                      var record = records[i];
                      sumTotalCost += record.get('TOTAL_COST');
                      sumShippingAmount += record.get('SHIPPING_AMOUNT');
                    }

                    if (sumShippingAmount !== 0) {
                      totalAvg = (sumTotalCost / sumShippingAmount) * 100;
                    }

                    // var newvalue;
                    // newvalue =
                    //   "<span style='border-bottom:2px solid #3867E8;color:#3867E8'>" +
                    //   Ext.util.Format.number(totalAvg, '0,000') +
                    //   '</span>';

                    return Ext.util.Format.number(totalAvg, '0,000.0');
                  },
                  // renderer: 'onRendererNum2',
                  renderer: 'onRendererNum1',
                },
              ],
            },
            {
              text: '재료비',
              columns: [
                {
                  xtype: 'numbercolumn',
                  width: 100,
                  dataIndex: 'DIRECT_MATERIAL_COST',
                  text: '금액',
                  summaryType: 'sum',
                  summaryRenderer: function (value, summaryData, dataIndex) {
                    return Ext.util.Format.number(value, '0,000.0');
                  },
                  renderer: 'onRendererNum1',
                },
                {
                  xtype: 'numbercolumn',
                  width: 100,
                  dataIndex: 'DIRECT_MATERIAL_AVG',
                  text: '%',
                  exportSummaryRenderer: true,
                  // summaryType: 'average',
                  summaryType: function (records) {
                    var sumDirectMat = 0;
                    var sumShippingAmount = 0;
                    var directMatAvg = 0;

                    for (var i = 0; i < records.length; i++) {
                      var record = records[i];
                      sumDirectMat += record.get('DIRECT_MATERIAL_COST');
                      sumShippingAmount += record.get('SHIPPING_AMOUNT');
                    }

                    if (sumShippingAmount !== 0) {
                      directMatAvg = (sumDirectMat / sumShippingAmount) * 100;
                    }

                    // var newvalue =
                    //   "<span style='color:black;' >" +
                    //   Ext.util.Format.number(directMatAvg, '0,000.0') +
                    //   '</span>';

                    return Ext.util.Format.number(directMatAvg, '0,000.0');
                  },
                  // renderer: 'onRendererNum2',
                  renderer: 'onRendererNum1',
                },
              ],
            },
            {
              text: '조립비',
              columns: [
                {
                  xtype: 'numbercolumn',
                  width: 100,
                  dataIndex: 'LINE_COST',
                  text: '금액',
                  summaryType: 'sum',
                  summaryRenderer: function (value, summaryData, dataIndex) {
                    return Ext.util.Format.number(value, '0,000.0');
                  },
                  renderer: 'onRendererNum1',
                },
                {
                  xtype: 'numbercolumn',
                  width: 100,
                  dataIndex: 'LINE_AVG',
                  text: '%',
                  exportSummaryRenderer: true,
                  summaryType: function (records) {
                    var sumLineCost = 0;
                    var sumShippingAmount = 0;
                    var lineCostAvg = 0;

                    for (var i = 0; i < records.length; i++) {
                      var record = records[i];
                      sumLineCost += record.get('LINE_COST');
                      sumShippingAmount += record.get('SHIPPING_AMOUNT');
                    }

                    if (sumShippingAmount !== 0) {
                      lineCostAvg = (sumLineCost / sumShippingAmount) * 100;
                    }

                    // var newvalue =
                    //   "<span style='color:black;' >" +
                    //   Ext.util.Format.number(lineCostAvg, '0,000.0') +
                    //   '</span>';

                    return Ext.util.Format.number(lineCostAvg, '0,000.0');
                  },
                  // renderer: 'onRendererNum2',
                  renderer: 'onRendererNum1',
                },
              ],
            },
            {
              text: '기타노무비',
              columns: [
                {
                  xtype: 'numbercolumn',
                  width: 100,
                  dataIndex: 'ETC_COST',
                  text: '금액',
                  summaryType: 'sum',
                  summaryRenderer: function (value, summaryData, dataIndex) {
                    return Ext.util.Format.number(parseFloat(value), '0,000.0');
                  },
                  renderer: 'onRendererNum1',
                },
                {
                  xtype: 'numbercolumn',
                  width: 100,
                  dataIndex: 'ETC_AVG',
                  text: '%',
                  exportSummaryRenderer: true,
                  summaryType: function (records) {
                    var sumEtcCost = 0;
                    var sumShippingAmount = 0;
                    var etcAvg = 0;

                    for (var i = 0; i < records.length; i++) {
                      var record = records[i];
                      sumEtcCost += record.get('ETC_COST');
                      sumShippingAmount += record.get('SHIPPING_AMOUNT');
                    }

                    if (sumShippingAmount !== 0) {
                      etcAvg = (sumEtcCost / sumShippingAmount) * 100;
                    }

                    // var newvalue =
                    //   "<span style='color:black;' >" +
                    //   Ext.util.Format.number(etcAvg, '0,000.0') +
                    //   '</span>';

                    // 소수점 한자리만 표시
                    return Ext.util.Format.number(etcAvg, '0,000.0');
                  },
                  // renderer: 'onRendererNum2',
                  renderer: 'onRendererNum1',
                },
              ],
            },
          ],
        },
        {
          xtype: 'gridcolumn',
          text: '제조원가',
          columns: [
            {
              xtype: 'numbercolumn',
              dataIndex: 'TOTAL_COST2',
              text: '합계',
              width: 90,
              renderer: 'onRendererNum1',
            },
            {
              xtype: 'numbercolumn',
              dataIndex: 'DIRECT_MATERIAL_COST2',
              width: 150,
              text: '재료비<br>(후가공포함)',
              renderer: 'onRendererNum1',
            },
            {
              xtype: 'numbercolumn',
              dataIndex: 'LINE_COST2',
              width: 100,
              text: '조립비',
              renderer: 'onRendererNum1',
            },
            {
              xtype: 'numbercolumn',
              dataIndex: 'ETC_COST2',
              width: 100,
              text: '기타노무비',
              renderer: 'onRendererNum1',
            },
          ],
        },
        {
          xtype: 'numbercolumn',
          dataIndex: 'COST_VS_AVG',
          text: '판매단가 vs <br> 제조원가(%)',
          renderer: 'onRendererNum2',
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
          xtype: 'datecolumn',
          dataIndex: 'LEAVE_DATE',
          text: '송장일',
        },
        {
          dataIndex: 'REMARK',
          text: '참조사항',
        },
        {
          dataIndex: 'PLANT_NAME',
          text: '사업장',
          align: 'center',
        },
        {
          dataIndex: 'OPMAN_NAME2',
          text: '최종<br>등록자',
          align: 'center',
          width: 100,
        },
        {
          xtype: 'datecolumn',
          dataIndex: 'OPTIME2',
          text: '최종<br>등록일시',
          width: 120,
          format: 'Y/m/d H:i',
          editor: null,
        },
      ],
    },
  ],
});
