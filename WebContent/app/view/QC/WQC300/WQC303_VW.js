/***************************************************************************
 * 프로그램명 : 품질관리>자재검사>수입검사현황
 * 파  일  명 : WQC303_VW.js
 * 작  성  자 : 김정홍
 * 작  성  일 : 2024.12.17
 * 수정이력 
 *    1. 
 *       - 수정자   : 
 *       - 수정내역 : 

 * 설      명 : 수입검사현황황
 ***************************************************************************/

Ext.define('iPlusERP.view.WQC300.WQC303_VW', {
  extend: 'Ext.panel.Panel',
  xtype: 'WQC303_VW',

  controller: 'WQC303_CT',
  viewModel: {
    type: 'WQC303_ST',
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
      title: replaceLocale('상세검색'),
      flex: 1,
      layout: {
        type: 'vbox',
        align: 'stretch',
      },
      defaults: {
        anchor: '100%',
        flex: 1,
        fieldDefaults: {
          labelSeparator: '',
        },
      },
      collapsible: true,
      items: [
        {
          xtype: 'fieldcontainer',
          items: [
            {
              xtype: 'button',
              itemId: 'btn_SearchDate01',
              dfLink: 'df_Search01',
              text: replaceLocale('검사일'),
              iconAlign: 'right',
              // iconCls: 'x-fa fa-caret-down',
              ui: 'btnCls_other3',
              ytype: true,
              menu: {
                plain: true,
                items: [
                  {
                    text: replaceLocale('기본'),
                    gubun: '00',
                    handler: 'onBtn_Menu_Click',
                  },
                  {
                    text: replaceLocale('1일'),
                    gubun: '01',
                    handler: 'onBtn_Menu_Click',
                  },
                  {
                    text: replaceLocale('1주'),
                    gubun: '02',
                    handler: 'onBtn_Menu_Click',
                  },
                  {
                    text: replaceLocale('1개월'),
                    gubun: '03',
                    handler: 'onBtn_Menu_Click',
                  },
                  {
                    text: replaceLocale('1년'),
                    gubun: '04',
                    handler: 'onBtn_Menu_Click',
                  },
                  { xtype: 'menuseparator' },
                  { text: replaceLocale('직접입력') },
                  {
                    xtype: 'datefield',
                    itemId: 'df_Search01_FromDate',
                    emptyText: replaceLocale('From'),
                    padding: '5 0',
                    value: Ext.Date.add(new Date(), Ext.Date.MONTH, -1),
                    width: 130,
                  },
                  {
                    xtype: 'datefield',
                    itemId: 'df_Search01_ToDate',
                    emptyText: replaceLocale('To'),
                    width: 130,
                    value: new Date(),
                  },
                  {
                    xtype: 'button',
                    itemId: 'btn_Apply',
                    margin: 5,
                    gubun: '05',
                    ui: 'btnCls_other2',
                    text: replaceLocale('적용하기'),
                  },
                ],
              },
            },
            {
              xtype: 'button',
              itemId: 'btn_SearchDate02',
              dfLink: 'df_Search02',
              text: replaceLocale('가입고일'),
              iconAlign: 'right',
              // iconCls: 'x-fa fa-caret-down',
              ui: 'btnCls_other3',
              ytype: true,
              menu: {
                plain: true,
                items: [
                  {
                    text: replaceLocale('기본'),
                    gubun: '00',
                    handler: 'onBtn_Menu_Click',
                  },
                  {
                    text: replaceLocale('1일'),
                    gubun: '01',
                    handler: 'onBtn_Menu_Click',
                  },
                  {
                    text: replaceLocale('1주'),
                    gubun: '02',
                    handler: 'onBtn_Menu_Click',
                  },
                  {
                    text: replaceLocale('1개월'),
                    gubun: '03',
                    handler: 'onBtn_Menu_Click',
                  },
                  {
                    text: replaceLocale('1년'),
                    gubun: '04',
                    handler: 'onBtn_Menu_Click',
                  },
                  { xtype: 'menuseparator' },
                  { text: replaceLocale('직접입력') },
                  {
                    xtype: 'datefield',
                    itemId: 'df_Search02_FromDate',
                    emptyText: replaceLocale('From'),
                    padding: '5 0',
                    width: 130,
                  },
                  {
                    xtype: 'datefield',
                    itemId: 'df_Search02_ToDate',
                    emptyText: replaceLocale('To'),
                    width: 130,
                  },
                  {
                    xtype: 'button',
                    itemId: 'btn_Apply2',
                    margin: 5,
                    gubun: '05',
                    ui: 'btnCls_other2',
                    text: replaceLocale('적용하기'),
                  },
                ],
              },
            },
            {
              xtype: 'button',
              ytype: true,
              text: replaceLocale('검색어'),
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
                    itemId: 'SearchItem',
                    emptyText: '품목통합검색',
                    autoEl: {
                      'data-qtip': '품목통합검색',
                    },
                    enableKeyEvents: true,
                  },
                  {
                    xtype: 'textfield',
                    itemId: 'searchPurchaseOrderNo',
                    emptyText: '구매요청번호',
                    autoEl: {
                      'data-qtip': '구매요청번호',
                    },
                    enableKeyEvents: true,
                  },
                  {
                    xtype: 'textfield',
                    itemId: 'searchOrderNo',
                    emptyText: '발주번호',
                    autoEl: {
                      'data-qtip': '발주번호',
                    },
                    enableKeyEvents: true,
                  },
                  {
                    xtype: 'textfield',
                    itemId: 'searchFakeOrderNo',
                    emptyText: '가입고번호',
                    autoEl: {
                      'data-qtip': '가입고고번호',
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
                        text: replaceLocale('검색'),
                      },
                      '->',
                      {
                        xtype: 'button',
                        itemId: 'btn_SearchReset',
                        ui: 'btnCls_other3',
                        text: replaceLocale('초기화'),
                      },
                    ],
                  },
                ],
              },
            },
            {
              xtype: 'button',
              text: replaceLocale('선택사항'),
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
                      store: '{storeCombo_Plant}',
                    },
                    publishes: 'value',
                    forceSelection: true,
                    editable: true,
                  },
                  {
                    xtype: 'tagfield',
                    itemId: 'cbo_WareHouse_Out',
                    emptyText: '창고',
                    autoEl: {
                      'data-qtip': '창고',
                    },
                    queryMode: 'local',
                    displayField: 'WAREHOUSE_NAME',
                    valueField: 'WAREHOUSE_CODE',
                    bind: {
                      store: '{panelStore_WareHouse_01}',
                    },
                    publishes: 'value',
                    editable: true,
                    forceSelection: true,
                    filterPickList: true,
                  },
                  {
                    xtype: 'combobox',
                    itemId: 'cboError_Exe',
                    emptyText: '부적합처리',
                    autoEl: {
                      'data-qtip': '부적합처리',
                    },
                    queryMode: 'local',
                    displayField: 'CODE_NAME',
                    valueField: 'CODE_ID',
                    bind: {
                      store: '{storeCombo_ErrorExe}',
                    },
                  },
                  {
                    xtype: 'textfield',
                    itemId: 'searchCustomer',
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
                    itemId: 'searchCustomerCode',
                    name: 'CUSTOMER_CODE',
                    emptyText: '거래처코드',
                    hidden: true,
                  },
                  {
                    xtype: 'textfield',
                    itemId: 'SearchMaterialCode',
                    emptyText: '품목코드',
                    autoEl: {
                      'data-qtip': '품목코드',
                    },
                    enableKeyEvents: true,
                    editable: false,
                    triggers: {
                      search: {
                        cls: 'x-form-search-trigger',
                        handler: 'onSearchMaterial',
                      },
                    },
                  },
                  {
                    xtype: 'textfield',
                    itemId: 'SearchTorderNo',
                    emptyText: '수주/생산No',
                    autoEl: {
                      'data-qtip': '수주/생산No',
                    },
                    enableKeyEvents: true,
                    editable: false,
                    triggers: {
                      search: {
                        cls: 'x-form-search-trigger',
                        handler: 'onOpenWindow',
                      },
                    },
                  },
                  {
                    xtype: 'toolbar',
                    padding: '5 0',
                    items: [
                      {
                        xtype: 'button',
                        itemId: 'btn_OptionApply',
                        ui: 'btnCls_other2',
                        text: replaceLocale('적용하기'),
                      },
                      '->',
                      {
                        xtype: 'button',
                        itemId: 'btn_OptionReset',
                        ui: 'btnCls_other3',
                        text: replaceLocale('초기화'),
                      },
                    ],
                  },
                ],
              },
            },
          ],
        },
      ],
    },
  ],
  items: [
    {
      xtype: 'gridpanel',
      itemId: 'grid_01',
      flex: 1,
      bind: {
        store: '{gridStore_01}',
      },
      stateful: true,
      stateId:
        'WQC303_grid_01_V4' + window.sessionStorage.getItem('loginFlagUser'),
      columns: [
        {
          xtype: 'rownumberer',
        },
        {
          xtype: 'gridcolumn',
          dataIndex: 'INSPECT_NO',
          text: replaceLocale('수입검사No'),
          width: 140,
        },
        {
          xtype: 'datecolumn',
          dataIndex: 'INSPECT_DATE',
          text: replaceLocale('검사일'),
          width: gColdWidth_Date,
          exportRenderer: true,
        },
        {
          xtype: 'gridcolumn',
          dataIndex: 'FAKE_INPUT_NO',
          text: replaceLocale('가입고번호'),
          align: 'center',
          width: 140,
        },
        {
          xtype: 'datecolumn',
          dataIndex: 'FAKE_INPUT_DATE',
          text: replaceLocale('가입고일'),
          align: 'center',
          width: gColdWidth_Date,
          exportRenderer: true,
        },
        {
          xtype: 'gridcolumn',
          dataIndex: 'CUSTOMER_NAME',
          text: replaceLocale('구매처'),
          width: gColdWidth_CustomerName,
        },
        {
          xtype: 'gridcolumn',
          dataIndex: 'ORDER_NO',
          text: replaceLocale('발주번호'),
          align: 'center',
          width: gColdWidth_MainKeyNo,
        },
        {
          xtype: 'gridcolumn',
          dataIndex: 'ACDFNM',
          text: replaceLocale('품목<br>계정'),
          width: 70,
        },
        {
          xtype: 'gridcolumn',
          dataIndex: 'MATERIAL_CODE',
          text: replaceLocale('품목코드'),
          align: 'center',
          width: gColdWidth_MaterialCode,
        },
        {
          xtype: 'gridcolumn',
          dataIndex: 'MATERIAL_NAME',
          text: replaceLocale('품목명'),
          width: gColdWidth_MaterialName,
        },
        {
          xtype: 'gridcolumn',
          dataIndex: 'MATERIAL_SPEC',
          text: replaceLocale('규격'),
          width: gColdWidth_MaterialSpec,
        },
        {
          xtype: 'gridcolumn',
          dataIndex: 'MANUFACTORY_CUSTOMER_NAME',
          text: replaceLocale('제조업체'),
          width: 100,
        },
        {
          xtype: 'gridcolumn',
          dataIndex: 'MANUFACTORY',
          text: replaceLocale('제조사'),
          width: gColdWidth_Manufactory,
        },
        {
          xtype: 'gridcolumn',
          dataIndex: 'DRAWING_NO',
          text: replaceLocale('도면번호'),
          width: 100,
        },
        {
          xtype: 'gridcolumn',
          dataIndex: 'MATERIAL_UNIT',
          text: replaceLocale('단위'),
          align: 'center',
          width: gColdWidth_Unit,
        },
        {
          xtype: 'numbercolumn',
          dataIndex: 'ORDER_QTY',
          text: replaceLocale('발주수량'),
          exportRenderer: function (value) {
            return Math.round(value)
              .toFixed(1)
              .toString()
              .replace(/\B(?=(\d{3})+(?!\d))/g, ',');
          },
          renderer: function (
            value,
            metaData,
            record,
            rowIdx,
            colIdx,
            store,
            view,
          ) {
            metaData.style = 'font-weight:bold;';

            return Math.round(value)
              .toFixed(1)
              .toString()
              .replace(/\B(?=(\d{3})+(?!\d))/g, ',');
          },
        },
        {
          xtype: 'numbercolumn',
          dataIndex: 'FAKE_INPUT_QTY',
          text: replaceLocale('가입고수량'),
          exportRenderer: function (value) {
            return Math.round(value)
              .toFixed(1)
              .toString()
              .replace(/\B(?=(\d{3})+(?!\d))/g, ',');
          },
          renderer: function (
            value,
            metaData,
            record,
            rowIdx,
            colIdx,
            store,
            view,
          ) {
            metaData.style = 'font-weight:bold;';

            return Math.round(value)
              .toFixed(1)
              .toString()
              .replace(/\B(?=(\d{3})+(?!\d))/g, ',');
          },
        },
        {
          xtype: 'gridcolumn',
          dataIndex: 'INSPECT_METHOD',
          text: replaceLocale('검사방법'),
          align: 'center',
          width: 80,
        },
        {
          xtype: 'gridcolumn',
          dataIndex: 'SAMPLE_INSPECT_METHOD_NAME',
          text: replaceLocale('샘플세부검사'),
        },
        {
          xtype: 'numbercolumn',
          dataIndex: 'INSPECT_QTY',
          text: replaceLocale('검사량'),
          width: 80,
          exportRenderer: function (value) {
            return Math.round(value)
              .toFixed(1)
              .toString()
              .replace(/\B(?=(\d{3})+(?!\d))/g, ',');
          },
          renderer: function (
            value,
            metaData,
            record,
            rowIdx,
            colIdx,
            store,
            view,
          ) {
            metaData.style = 'font-weight:bold;';

            return Math.round(value)
              .toFixed(1)
              .toString()
              .replace(/\B(?=(\d{3})+(?!\d))/g, ',');
          },
        },

        {
          xtype: 'numbercolumn',
          dataIndex: 'GD_QTY',
          text: replaceLocale('합격량'),
          exportRenderer: function (value) {
            return Math.round(value)
              .toFixed(1)
              .toString()
              .replace(/\B(?=(\d{3})+(?!\d))/g, ',');
          },
          renderer: function (
            value,
            metaData,
            record,
            rowIdx,
            colIdx,
            store,
            view,
          ) {
            metaData.style = 'font-weight:bold; color:blue;';

            return Math.round(value)
              .toFixed(1)
              .toString()
              .replace(/\B(?=(\d{3})+(?!\d))/g, ',');
          },
        },
        {
          xtype: 'numbercolumn',
          dataIndex: 'NGD_QTY',
          text: replaceLocale('불량량'),
          exportRenderer: function (value) {
            return Math.round(value)
              .toFixed(1)
              .toString()
              .replace(/\B(?=(\d{3})+(?!\d))/g, ',');
          },
          renderer: function (
            value,
            metaData,
            record,
            rowIdx,
            colIdx,
            store,
            view,
          ) {
            metaData.style = 'font-weight:bold;color:red;';

            return Math.round(value)
              .toFixed(1)
              .toString()
              .replace(/\B(?=(\d{3})+(?!\d))/g, ',');
          },
        },
        {
          xtype: 'numbercolumn',
          dataIndex: 'ADD_INSPECT_VALUE',
          text: replaceLocale('추가불량량'),
          exportRenderer: function (value) {
            return Math.round(value)
              .toFixed(1)
              .toString()
              .replace(/\B(?=(\d{3})+(?!\d))/g, ',');
          },
          renderer: function (
            value,
            metaData,
            record,
            rowIdx,
            colIdx,
            store,
            view,
          ) {
            metaData.style = 'font-weight:bold;color:red;';

            return Math.round(value)
              .toFixed(1)
              .toString()
              .replace(/\B(?=(\d{3})+(?!\d))/g, ',');
          },
        },
        {
          xtype: 'gridcolumn',
          dataIndex: 'ERROR_EXE_NAME',
          text: replaceLocale('부적합처리'),
        },
        {
          xtype: 'gridcolumn',
          dataIndex: 'REUSE_SPECIAL_CONDITION_FLAG_NAME',
          text: replaceLocale('특채조건여부'),
        },
        {
          xtype: 'gridcolumn',
          dataIndex: 'REUSE_SPECIAL_CONDITION_CONTENT_NAME',
          text: replaceLocale('특채조건내용'),
        },
        {
          xtype: 'gridcolumn',
          dataIndex: 'WAREHOUSE_NAME',
          text: replaceLocale('창고'),
        },
        {
          xtype: 'gridcolumn',
          dataIndex: 'T_ORDER_NO',
          text: replaceLocale('수주/생산No'),
          width: 140,
        },
        {
          xtype: 'gridcolumn',
          dataIndex: 'T_ITEM_CODE',
          text: replaceLocale('제품코드'),
          width: 80,
        },
        {
          xtype: 'gridcolumn',
          dataIndex: 'T_ITEM_NAME',
          text: replaceLocale('제품명'),
          width: 80,
        },
        {
          xtype: 'gridcolumn',
          dataIndex: 'BIGO',
          text: replaceLocale('비고'),
          width: 150,
        },
      ],
    },
    {
      xtype: 'tabpanel',
      flex: 1,
      items: [
        {
          title: replaceLocale('검사항목별 검사상세내역'),
          layout: {
            type: 'vbox',
            align: 'stretch',
          },
          scrollable: true,
          items: [
            {
              xtype: 'grid',
              itemId: 'grid_02',
              ui: 'light',
              bind: {
                store: '{gridStore_02}',
              },
              viewConfig: {
                emptyText:
                  '<center>' +
                  replaceLocale('데이터가 없습니다.') +
                  '</center>',
                enableTextSelection: true,
              },
              columns: [
                {
                  xtype: 'rownumberer',
                },
                {
                  text: replaceLocale('검사항목'),
                  align: 'center',
                  width: 250,
                  dataIndex: 'INSPECT_NAME',
                },
                {
                  xtype: 'numbercolumn',
                  text: replaceLocale('검사량'),
                  dataIndex: 'INSPECT_VALUE',
                  format: '0,000.0',
                  sortable: false,
                },
                {
                  text: replaceLocale('합격여부'),
                  align: 'center',
                  dataIndex: 'GD_FLAG',
                  renderer: function (
                    value,
                    metaData,
                    record,
                    rowIdx,
                    colIdx,
                    store,
                    view,
                  ) {
                    if (value == '1') {
                      value = '합격';
                    } else {
                      value = '불합격';
                    }
                    return value;
                  },
                },
                {
                  xtype: 'numbercolumn',
                  text: replaceLocale('부적합량'),
                  dataIndex: 'FLAW_QTY',
                  format: '0,000.0',
                  sortable: false,
                  renderer: function (
                    value,
                    metaData,
                    record,
                    rowIdx,
                    colIdx,
                    store,
                    view,
                  ) {
                    metaData.style = 'font-weight:bold;color:red;';

                    return Math.round(value)
                      .toFixed(1)
                      .toString()
                      .replace(/\B(?=(\d{3})+(?!\d))/g, ',');
                  },
                },
                {
                  text: replaceLocale('부적합 상세내용'),
                  width: 250,
                  dataIndex: 'BIGO',
                },
                {
                  xtype: 'actioncolumn',
                  text: replaceLocale('부적합사진'),
                  width: 100,
                  dataIndex: 'ERROR_IMAGE',
                },
              ],
            },
          ],
        },
        {
          title: replaceLocale('추가불량등록'),
          layout: {
            type: 'vbox',
            align: 'stretch',
          },
          items: [
            {
              xtype: 'grid',
              itemId: 'grid_03',
              flex: 1,
              bind: {
                store: '{gridStore_03}',
              },
              selModel: 'cellmodel',
              columnLines: true,
              viewConfig: {
                enableTextSelection: true,
                emptyText:
                  '<center>' +
                  replaceLocale('데이터가 없습니다.') +
                  '</center>',
              },
              plugins: [
                {
                  ptype: 'cellediting',
                  clicksToEdit: 1,
                },
              ],
              tbar: [
                {
                  xtype: 'textfield',
                  fieldLabel: replaceLocale('관리번호'),
                  itemId: 'ADD_INSPECT_NO',
                  name: 'ADD_INSPECT_NO',
                  readOnly: true,
                  readOnlyCls: 'fieldReadOnlyCls',
                },
                {
                  xtype: 'datefield',
                  fieldLabel: replaceLocale('검사일'),
                  itemId: 'ADD_INSPECT_DATE',
                  // readOnly: true,
                  // readOnlyCls: 'fieldReadOnlyCls',
                  listeners: {
                    render: function (field) {
                      field.originalValue = gServerDate;
                      field.setValue(gServerDate);
                    },
                  },
                },
                {
                  xtype: 'numberfield',
                  fieldLabel: replaceLocale('불량수량'),
                  itemId: 'NGD_QTY',
                  name: 'NGD_QTY',
                },
                {
                  xtype: 'combobox',
                  itemId: 'GEN_IN_OUT_FLAG',
                  fieldLabel: '사내외구분',
                  queryMode: 'local',
                  displayField: 'CODE_NAME',
                  valueField: 'CODE_ID',
                  bind: {
                    store: '{comboStore_GEN_IN_OUT_FLAG}',
                  },
                  forceSelection: true,
                  hidden: true,
                },
                '->',
                {
                  xtype: 'button',
                  itemId: 'btn_onReg',
                  text: replaceLocale('저장'),
                  ui: 'btnCls_other2',
                },
                {
                  xtype: 'button',
                  itemId: 'btn_onDelete',
                  text: replaceLocale('삭제'),
                  ui: 'btnCls_other2',
                },
              ],
              columns: [
                {
                  xtype: 'rownumberer',
                },
                {
                  xtype: 'checkcolumn',
                  text: replaceLocale('선택'),
                  dataIndex: 'SELECT',
                },
                {
                  text: replaceLocale('검사항목'),
                  width: 250,
                  dataIndex: 'INSPECT_NAME',
                },
                {
                  xtype: 'numbercolumn',
                  text:
                    '<font color="#FF006C">*</font>' +
                    replaceLocale('부적합량'),
                  dataIndex: 'FLAW_QTY',
                  cls: 'editColumnCls',
                  renderer: function (
                    value,
                    metaData,
                    record,
                    rowIdx,
                    colIdx,
                    store,
                    view,
                  ) {
                    metaData.style = 'font-weight:bold;color:red;';

                    return Math.round(value)
                      .toFixed(1)
                      .toString()
                      .replace(/\B(?=(\d{3})+(?!\d))/g, ',');
                  },
                },
                {
                  text: replaceLocale(
                    '<font color="#FF006C">*</font>부적합 상세내용',
                  ),
                  width: 300,
                  dataIndex: 'BIGO',
                  cls: 'editColumnCls',
                  editor: {
                    xtype: 'textfield',
                  },
                },
                // {
                //   xtype: 'gridcolumn',
                //   text: replaceLocale('부적합사진'),
                //   width: 100,
                //   dataIndex: 'ERROR_IMAGE',
                // },
                // {
                //   xtype: 'actioncolumn',
                //   text: replaceLocale('사진등록'),
                //   width: 80,
                // },
              ],
            },
          ],
        },
      ],
    },
  ],
});
