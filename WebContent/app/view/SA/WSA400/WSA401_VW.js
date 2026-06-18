/***************************************************************************
 * 프로그램명 : 영업관리 > 출하관리 > 출하의뢰등록
 * 파  일  명 : WSA401_VW.js
 * 작  성  자 : 박선희
 * 작  성  일 : 2019.01.28
 * 수정이력 
 *    1. 2019.01.28
 *       - 수정자   : 
 *       - 수정내역 : 


 * 설      명 : 출하의뢰등록 view
 ***************************************************************************/
Ext.define('iPlusERP.view.SA.WSA400.WSA401_VW', {
  extend: 'Ext.panel.Panel',
  xtype: 'WSA401_VW',

  controller: 'WSA401_CT',
  viewModel: 'WSA401_ST',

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
                        itemId: 'df_Search03_ToDate',
                        emptyText: 'From',
                        width: 130,
                      },
                      {
                        xtype: 'datefield',
                        itemId: 'df_Search03_FromDate',
                        emptyText: 'To',
                        width: 130,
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
                        itemId: 'SearchItem',
                        emptyText: '픔목코드',
                        autoEl: {
                          'data-qtip': '픔목코드',
                        },
                        enableKeyEvents: true,
                      },
                      {
                        xtype: 'textfield',
                        itemId: 'SearchMaterialName',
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
                        itemId: 'serchSaleDeptName',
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
                  //hidden: true,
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
                        itemId: 'cboStatus',
                        emptyText: '수주상태',
                        autoEl: {
                          'data-qtip': replaceLocale('수주상태'), // 완료인 건만 보이게
                        },
                        queryMode: 'local',
                        displayField: 'CODE_NAME',
                        valueField: 'CODE_ID',
                        bind: {
                          store: '{cboStoreOrderStatus}',
                        },
                        value: '3',
                        editable: false,
                        readOnly: true,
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
                  emptyText: '수주번호, 영업담당자, 거래처, 품목명, 규격 ',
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
      itemId: 'grid_Plan',
      stateId: 'WSA401_grid_Plan',
      flex: 1.5,
      minHeight: 350,
      bind: {
        store: '{store_01}',
      },
      features: [
        // {
        //   ftype: 'grouping',
        //   collapsible: true,
        //   startCollapsed: false,
        //   groupHeaderTpl: '<font style="font-weight:bold;color:#000;">{name}</font> ({children.length})',
        //   expandTip: replaceLocale('열기. CTRL + 클릭시 다른 모든 항목 닫힘'),
        //   collapseTip: replaceLocale('닫기. CTRL + 클릭시 다른 모든 항목 닫힘'),
        // },
        {
          ftype: 'summary',
          dock: 'bottom',
        },
      ],
      columns: [
        {
          xtype: 'rownumberer',
        },
        {
          xtype: 'checkcolumn',
          width: 40,
          dataIndex: 'SELECT_CHECK',
          text: '선택',
          headerCheckbox: true,
        },
        {
          dataIndex: 'ORDER_NO',
          align: 'center',
          width: 110,
          text: '수주번호',
          renderer: function (value, meta, record) {
            meta.tdCls = 'fontImpotantCls';
            return value;
          },
        },
        {
          dataIndex: 'ORDER_GBN_NAME',
          align: 'center',
          width: 70,
          text: '구분',
        },
        {
          dataIndex: 'STATUS_GBN_NAME',
          align: 'center',
          width: 70,
          text: '상태',
        },
        {
          dataIndex: 'PLANT_NAME',
          align: 'center',
          width: 90,
          text: '사업장',
        },
        {
          xtype: 'datecolumn',
          dataIndex: 'ORDER_DATE',
          text: replaceLocale('수주일'),
          editor: null,
        },
        {
          dataIndex: 'CUST_ORDER_NO',
          width: 100,
          text: '고객발주번호',
        },
        {
          dataIndex: 'M_CUSTOMER_NAME',
          width: 180,
          text: '거래처',
        },
        {
          dataIndex: 'SALE_DEPT_NAME',
          align: 'center',
          width: 100,
          text: '실적부서',
        },
        {
          align: 'center',
          dataIndex: 'M_SALE_CHARGE_NAME',
          align: 'center',
          width: 90,
          text: '영업<br>담당자',
        },
        {
          dataIndex: 'ITEM_CODE',
          align: 'center',
          text: '품목코드',
          width: 90,
        },
        {
          dataIndex: 'MATERIAL_NAME',
          text: '품목명',
          width: 150,
        },
        {
          dataIndex: 'MATERIAL_SPEC',
          text: '규격',
          width: 120,
        },
        {
          text: replaceLocale('출하 <br>Inter Lock'),
          dataIndex: 'INTER_LOCK_FILE_CNT',
          align: 'center',
          width: 100,
          renderer: function (value, meta, record) {
            if (value == 'Lock진행') {
              meta.tdStyle = 'background-color:red;color:#fff;';
            } else if (value == 'Lock해제') {
              meta.tdStyle = 'background-color:blue;color:#fff;';
            } else {
              meta.tdStyle = '';
              value = '';
            }
            return value;
          },
        },
        {
          align: 'center',
          width: 50,
          dataIndex: 'ORDER_UNIT_NAME',
          text: '단위',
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
          width: 80,
          text: '수주량',
          editor: null,
          summaryType: 'sum',
          renderer: function (value, meta, record) {
            return Ext.util.Format.number(value, '0,000');
          },
          summaryRenderer: function (value, summaryData, dataIndex, metaData) {
            if (value > 0) {
              metaData.style = 'border-bottom:2px solid #32404E;color:#32404E';
              return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
            }
          },
        },
        {
          xtype: 'numbercolumn',
          dataIndex: 'KI_SHIP_UNIT_QTY',
          width: 80,
          text: '기출고<br>의뢰량',
          renderer: function (value, meta, record) {
            meta.tdStyle = 'color:#32404E;';
            return Ext.util.Format.number(value, '0,000');
          },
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
          dataIndex: 'UN_SHIP_ORDER_QTY',
          width: 80,
          text: '미출고<br>의뢰량',
          renderer: function (value, meta, record) {
            meta.tdStyle = 'color:#32404E;';
            return Ext.util.Format.number(value, '0,000');
          },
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
          dataIndex: 'SHIPPING_QTY',
          width: 80,
          text: '기출고량',
          renderer: function (value, meta, record) {
            meta.tdStyle = 'color:#32404E;';
            return Ext.util.Format.number(value, '0,000');
          },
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
          dataIndex: 'NOW_QTY',
          width: 80,
          text: '현재고량',
        },
        {
          xtype: 'datecolumn',
          dataIndex: 'DELIVERY_DATE',
          text: '납기일',
        },
        {
          dateIndex: 'CHANGE_CNT',
          text: replaceLocale('변경차수'),
        },
        {
          dataIndex: 'BIGO',
          text: replaceLocale('주문개요'),
          width: 120,
        },
        {
          dataIndex: 'BOX_METHOD',
          text: replaceLocale('포장방법'),
          width: 120,
        },
        {
          dataIndex: 'REMARK',
          text: replaceLocale('비고'),
          width: 120,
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
          xtype: 'numbercolumn',
          dataIndex: 'ORDER_AMOUNT',
          text: replaceLocale('공급가액'),
          width: 120,
          editor: null,
        },
        {
          xtype: 'numbercolumn',
          dataIndex: 'ORDER_TAX_AMOUNT',
          text: replaceLocale('세액'),
          width: 120,
          editor: null,
        },
        {
          xtype: 'checkcolumn',
          dataIndex: 'VAT_INC_FLAG',
          text: replaceLocale('부가세'),
          width: 60,
          disabled: true,
        },
        {
          dataIndex: 'WAREHOUSE_NAME',
          text: replaceLocale('창고명'),
          width: 100,
        },
        {
          xtype: 'checkcolumn',
          dataIndex: 'PROD_END_FLAG',
          text: replaceLocale('생산<br>완료'),
          width: 60,
          disabled: true,
        },
      ],
    },
    {
      layout: 'center',
      style: 'border-bottom:1px solid #eee;',
      bodyPadding: '5 0',
      items: [
        {
          xtype: 'button',
          itemId: 'btn_MoveOutPlan',
          text: '출하계획대상 적용',
          scale: 'medium',
          iconCls: 'fas fa-angle-double-down',
        },
      ],
    },
    {
      xtype: 'grid',
      itemId: 'grid_OutExe2',
      stateId: 'WSA401_grid_OutExe2_v1',
      title: '출하계획',
      flex: 1,
      minHeight: 250,
      bind: {
        store: '{gridStore_OutExe2}',
      },
      selModel: 'cellmodel',
      columnLines: true,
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
      // listeners: {
      //   afterrender: function () {
      //     var menu = this.headerCt.getMenu();
      //     menu.removeAll();
      //     menu.add([
      //       {
      //         text: '일괄 선택',
      //         iconCls: 'x-fa fa-calendar',
      //         menu: {
      //           xtype: 'datemenu',
      //           handler: 'onDateSelect',
      //         },
      //       },
      //     ]);
      //   },
      // },
      tbar: [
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
              layout: {
                type: 'hbox',
                align: 'stretch',
              },
              items: [
                {
                  xtype: 'datefield',
                  itemId: 'dfShipReqDate',
                  name: 'SHIP_REQ_DATE',
                  fieldLabel: '출고요청일',
                  listeners: {
                    afterrender: function (value) {
                      var now = new Date();
                      this.setValue(now);
                    },
                  },
                  margin: '0 5 0 0',
                  flex: 1,
                },
                {
                  xtype: 'combo',
                  itemId: 'cbpShipGbn',
                  name: 'SHIP_GBN',
                  fieldLabel: '배송방법',
                  queryMode: 'local',
                  displayField: 'CODE_NAME',
                  valueField: 'CODE_ID',
                  //editable: false,
                  inputType: 'search',
                  editable: true,
                  forceSelection: true,
                  bind: {
                    store: '{storeCombo_02}',
                  },
                  margin: '0 5 0 0',
                  flex: 1,
                },
                {
                  xtype: 'container',
                  flex: 1,
                  layout: {
                    type: 'hbox',
                  },
                  items: [
                    {
                      xtype: 'button',
                      text: replaceLocale('일괄적용'),
                      itemId: 'btn_ShipRegDate',
                      ui: 'btnCls_other2',
                    },
                  ],
                },
                {
                  xtype: 'tbspacer',
                  flex: 1,
                },
                {
                  xtype: 'container',
                  flex: 1,
                  layout: {
                    type: 'hbox',
                    pack: 'end',
                  },
                  items: [
                    {
                      xtype: 'button',
                      itemId: 'btn_onViewOfDate',
                      text: '조회',
                      ui: 'btnCls_other2',
                      margin: '0 5 0 0',
                    },
                    {
                      xtype: 'button',
                      itemId: 'btn_applyShipPlanDate',
                      text: '일괄적용',
                      ui: 'btnCls_other2',
                      hidden: true,
                    },
                  ],
                },
              ],
            },
            {
              xtype: 'fieldcontainer',
              layout: {
                type: 'hbox',
                align: 'stretch',
              },
              items: [
                {
                  xtype: 'numberfield',
                  name: 'ORDER_AMOUNT_TOTAL',
                  itemId: 'ORDER_AMOUNT_TOTAL',
                  fieldLabel: replaceLocale('공급가액'),
                  decimalPrecision: 0,
                  flex: 1,
                  readOnlyCls: 'fieldReadOnlyCls',
                  readOnly: true,
                  fieldStyle:
                    'text-align: right;color: blue; font-weight: bold;', // 스타일 바로 적용
                  margin: '0 5 0 0',
                  flex: 1,
                },
                {
                  xtype: 'numberfield',
                  name: 'ORDER_TAX_AMOUNT_TOTAL',
                  itemId: 'ORDER_TAX_AMOUNT_TOTAL',
                  fieldLabel: replaceLocale('세액'),
                  decimalPrecision: 0,
                  flex: 1,
                  readOnlyCls: 'fieldReadOnlyCls',
                  readOnly: true,
                  fieldStyle:
                    'text-align: right;color: blue; font-weight: bold;', // 스타일
                  margin: '0 5 0 0',
                  flex: 1,
                },
                {
                  xtype: 'numberfield',
                  name: 'TOTAL_ORDER_AMOUNT',
                  itemId: 'TOTAL_ORDER_AMOUNT',
                  fieldLabel: replaceLocale('합계금액'),
                  decimalPrecision: 0,
                  flex: 1,
                  readOnlyCls: 'fieldReadOnlyCls',
                  readOnly: true,
                  fieldStyle:
                    'text-align: right;color: blue; font-weight: bold;', // 스타일
                  flex: 1,
                },
                {
                  xtype: 'tbspacer',
                  flex: 2,
                },

                // {
                //     xtype: 'button',
                //     itemId: 'btn_onViewOfDate',
                //     text: '조회',
                //     margin: '0 5 0 0',
                //     ui: 'btnCls_other2',
                // },
                // {
                //     xtype: 'button',
                //     itemId: 'btn_applyShipPlanDate',
                //     text: '일괄적용',
                //     ui: 'btnCls_other2',
                //     hidden: true,
                // },
              ],
            },
          ],
        },
      ],
      columns: [
        {
          xtype: 'rownumberer',
          text: 'No',
        },
        {
          xtype: 'checkcolumn',
          dataIndex: 'CLOSING_FLAG',
          width: 50,
          text: '마<br>감',
          cls: 'editColumnCls',
        },
        {
          dataIndex: 'SHIPPLAN_SEQ',
          align: 'center',
          width: 110,
          text: '출고의뢰번호',
          renderer: function (value, meta, record) {
            meta.tdCls = 'fontImpotantCls';
            if (!value) {
              return '-';
            }
            return value;
          },
        },
        {
          dataIndex: 'M_ORDER_NO',
          width: 110,
          align: 'center',
          text: '수주번호',
        },
        {
          align: 'center',
          dataIndex: 'M_SALE_CHARGE_NAME',
          width: 90,
          text: '영업담당자',
        },
        {
          dataIndex: 'M_ORDER_GBN',
          align: 'center',
          width: 70,
          text: '수주구분',
          renderer: 'onRenderer_OrderGbn',
        },
        {
          xtype: 'datecolumn',
          align: 'center',
          dataIndex: 'M_ORDER_DATE',
          width: 90,
          text: '수주일',
          editor: null,
        },
        {
          dataIndex: 'M_CUSTOMER_NAME',
          width: 180,
          text: '거래처',
        },
        {
          dataIndex: 'ITEM_CODE',
          align: 'center',
          text: '품목코드',
          width: 70,
        },
        {
          dataIndex: 'MATERIAL_NAME',
          text: '품목명',
          width: 150,
        },
        {
          dataIndex: 'MATERIAL_SPEC',
          text: '규격',
          width: 120,
        },
        {
          dataIndex: 'PART_NO',
          text: 'Part No',
          width: 90,
        },
        {
          dataIndex: 'MANUFACTORY',
          text: '제조사',
          width: 90,
          hidden: true,
        },
        {
          align: 'center',
          width: 50,
          dataIndex: 'ORDER_UNIT_NAME',
          text: '단위',
        },
        {
          align: 'center',
          width: 80,
          dataIndex: 'SHIP_GBN',
          text: '배송방법',
          cls: 'editColumnCls',
          editor: {
            xtype: 'combo',
            queryMode: 'local',
            displayField: 'CODE_NAME',
            valueField: 'CODE_ID',
            editable: false,
            // allowBlank: false,
            bind: {
              store: '{storeCombo_02}',
            },
          },
          allowBulkInput: true,
          allowBulkInputStore: 'storeCombo_02',
          exportRenderer: true,
          renderer: 'onRenderer_cboStore_SHIP_GBN',
        },
        {
          xtype: 'datecolumn',
          dataIndex: 'SHIPPLAN_DATE',
          width: 90,
          text: '<font color="#FF006C">*</font> 출고의뢰일',
          cls: 'editColumnCls',
          allowBulkInput: true,
          exportRenderer: true,
          listeners: {
            afterrender: function (value) {
              if (value == '') {
                var now = new Date();
                this.setValue(now);
              }
            },
          },
        },
        {
          xtype: 'numbercolumn',
          dataIndex: 'ORDER_UNIT_QTY',
          width: 80,
          editor: null,
          text: '수주량',
          renderer: function (value, meta, record) {
            return Ext.util.Format.number(value, '0,000');
          },
        },
        {
          xtype: 'numbercolumn',
          dataIndex: 'SHIP_UNIT_QTY',
          width: 95,
          text: '<font color="#FF006C">*</font> 출하계획량',
          cls: 'editColumnCls',
          editor: {
            xtype: 'numberfield',
          },
          allowBulkInput: true,
          format: '0,000',
        },
        {
          xtype: 'checkcolumn',
          dataIndex: 'INSPECT_REQ_FLAG',
          width: 90,
          text: '출하<br>검사요청',
          hidden: true,
          cls: 'editColumnCls',
        },
        {
          xtype: 'datecolumn',
          dataIndex: 'SHIP_REQ_DATE',
          width: 95,
          text: '<font color="#FF006C">*</font>' + '출고요청일',
          cls: 'editColumnCls',
          allowBulkInput: true,
        },
        {
          xtype: 'numbercolumn',
          dataIndex: 'KI_SHIP_UNIT_QTY',
          width: 80,
          text: '기출하<br>계획량',
          editor: null,
          renderer: function (value, meta, record) {
            meta.tdStyle = 'color:#3867E8;';
            return Ext.util.Format.number(value, '0,000');
          },
        },
        {
          xtype: 'datecolumn',
          align: 'center',
          dataIndex: 'DELIVERY_DATE',
          editor: null,
          text: '납기일',
        },
        {
          width: 150,
          dataIndex: 'ORDER_DESC',
          text: '비고(수주)',
        },
        {
          width: 150,
          dataIndex: 'SHIPPLAN_DESC',
          text: '비고(출하계획)',
          cls: 'editColumnCls',
          allowBulkInput: true,
          editor: {
            xtype: 'textfield',
            selectOnFocus: true,
          },
        },
        {
          xtype: 'datecolumn',
          dataIndex: 'PO_DATE',
          text: 'PO일자',
          editor: null,
        },
        {
          dataIndex: 'PO_NO',
          width: 100,
          text: 'PO/No',
        },
        {
          dataIndex: 'PR',
          width: 80,
          text: 'PR',
        },
        {
          dataIndex: 'CUST_ITEM_CODE',
          width: 100,
          text: '업체품목코드',
        },
        {
          xtype: 'checkcolumn',
          width: 40,
          dataIndex: 'DELETE',
          align: 'center',
          headerCheckbox: true,
          text: '삭제',
          listeners: {
            headercheckchange: function (column, checked, e, eOpts) {
              var grid = column.up('grid');
              var store = grid.getStore();

              store.each(function (record) {
                if (record.get('TAX_FLAG') != '1') {
                  record.set('DELETE', checked);
                } else {
                  record.set('DELETE', false);
                }
              });
            },
            beforecheckchange: 'onbeforecheckchange',
            // beforecheckchange: function (column, rowIndex, checked, record) {
            //     var grid = column.up('grid');
            //     var store = grid.getStore();

            //     if (!record.get('SHIPPLAN_SEQ')) {
            //         store.remove(record);
            //     }
            // },
          },
          renderer: function (value, meta, record) {
            if (record.get('PACKING_CNT') > 0) {
              meta.tdCls = 'x-item-disabled';
            }
            return new Ext.grid.column.Check().renderer(value);
          },
        },
      ],
    },
    {
      xtype: 'component',
      hidden: true,
      html:
        '<form id="printForm_WSA401_01">' +
        '<input name="FACTORY_CODE">' +
        '<input name="DELIVERY_DATE_FROM">' +
        '<input name="DELIVERY_DATE_TO">' +
        //'<input name="DELIVERY_WAY">' +
        '<input name="AddOrder">' +
        '<input name="PROD_DEPT">' +
        '<input name="serchCustName">' +
        '<input name="SearchItem">' +
        '<input name="SearchDelCus">' +
        '<input name="OPMAN_CODE">' +
        '</form>',
    },
  ],
});
