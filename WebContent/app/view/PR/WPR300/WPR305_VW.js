/***************************************************************************
 * 프로그램명 : 생산관리 > 생산계획관리 > BOM 자재출고의뢰
 * 파  일  명 : WPR305_VW
 * 작  성  자 : 김유진
 * 작  성  일 : 2023.08.02
 * 테  이  블 :
 * 참조 테이블:
 *
 * 설      명 : BOM 자재출고의뢰 view
 ***************************************************************************/
Ext.define('iPlusERP.view.PR.WPR100.WPR305_VW', {
  extend: 'Ext.panel.Panel',
  xtype: 'WPR305_VW',

  controller: 'WPR305',
  viewModel: {
    type: 'WPR305',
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
      width: '100%',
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
          items: [
            {
              xtype: 'fieldcontainer',
              layout: 'hbox',
              defaults: {
                flex: 1,
                margin: '0 5 0 0',
              },
              items: [
                {
                  xtype: 'button',
                  itemId: 'btn_SearchDate01',
                  dfLink: 'df_Search01',
                  text: replaceLocale('수주일'),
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
                        emptyText: 'From',
                        value: Ext.Date.add(new Date(), Ext.Date.MONTH, -1),
                        width: 130,
                        padding: '5 0',
                      },
                      {
                        xtype: 'datefield',
                        itemId: 'df_Search01_ToDate',
                        emptyText: 'To',
                        value: new Date(),
                        width: 130,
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
                  text: replaceLocale('납기일'),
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
                  itemId: 'btn_SearchDate03',
                  dfLink: 'df_Search03',
                  text: replaceLocale('반입일'),
                  iconAlign: 'right',
                  // iconCls: 'x-fa fa-caret-down',
                  ui: 'btnCls_other3',
                  hidden: true,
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
                        itemId: 'df_Search03_FromDate',
                        emptyText: 'From',
                        value: Ext.Date.add(new Date(), Ext.Date.MONTH, -1),
                        width: 130,
                        padding: '5 0',
                      },
                      {
                        xtype: 'datefield',
                        itemId: 'df_Search03_ToDate',
                        emptyText: 'To',
                        value: new Date(),
                        width: 130,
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
                        itemId: 'serchCustName',
                        emptyText: replaceLocale('거래처통합검색'),
                        inputAttrTpl: "data-qtip='거래처통합검색'",
                        enableKeyEvents: true,
                      },
                      {
                        xtype: 'textfield',
                        itemId: 'SearchItem',
                        emptyText: replaceLocale('품목통합검색'),
                        inputAttrTpl: "data-qtip='품목통합검색'",
                        enableKeyEvents: true,
                      },

                      {
                        xtype: 'textfield',
                        itemId: 'serchOrderNo',
                        emptyText: replaceLocale('수주번호'),
                        inputAttrTpl: "data-qtip='수주번호'",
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
                        inputAttrTpl: '사업장',
                        queryMode: 'local',
                        displayField: 'CODE_NAME',
                        valueField: 'CODE_ID',
                        bind: {
                          store: '{storeCombo_Plant}',
                        },
                        publishes: 'value',
                        editable: true,
                        forceSelection: true,
                        filterPickList: true,
                      },
                      {
                        xtype: 'tagfield',
                        itemId: 'cboOrderGbn2',
                        emptyText: replaceLocale('수주구분'),
                        inputAttrTpl: '수주구분',
                        queryMode: 'local',
                        displayField: 'CODE_NAME',
                        valueField: 'CODE_ID',
                        bind: {
                          store: '{storeCombo_OrderGbn}',
                        },
                        publishes: 'value',
                        editable: true,
                        forceSelection: true,
                        filterPickList: true,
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
    },
  ],

  items: [
    {
      xtype: 'gridpanel',
      itemId: 'grid_Order',
      title: replaceLocale('BOM 구매요청등록'),
      flex: 1,
      bind: {
        store: '{gridStore_Order}',
      },
      selModel: 'cellmodel',
      columnLines: true,
      stateful: true,
      stateId:
        'WPR305_grid_Order_V1' + window.sessionStorage.getItem('loginFlagUser'),
      tools: [
        {
          xtype: 'button',
          itemId: 'btn_Move_WSA311',
          text: '수주등록으로 이동',
          ui: 'btnCls_other2',
        },
      ],
      columns: [
        {
          xtype: 'rownumberer',
          locked: true,
          summaryType: 'sum',
          summaryRenderer: function (value, summaryData, dataIndex, metaData) {
            metaData.style = 'background-color: #32404E;color:#fff';
            return '합계';
          },
        },
        {
          align: 'center',
          dataIndex: 'MAT_OUT_CNT',
          width: 60,
          text: replaceLocale('기출고<br>의뢰품'),
          locked: true,
        },
        {
          align: 'center',
          dataIndex: 'ORDER_STATUS',
          text: replaceLocale('수주</br>상태'),
          width: 50,
          locked: true,
          renderer: function (value, metaData, record) {
            if (value == '01') {
              // 진행
              metaData.style = 'background-color: #3867E8;color:#fff';
              value = '진행';
            } else if (value == '02') {
              // 종결
              metaData.style = 'background-color: #03CF5D;color:#fff';
              value = '완료';
            } else if (value == '03') {
              metaData.style = 'background-color: red;color:#fff';
              value = '지연';
            }
            return value;
          },
        },
        {
          align: 'center',
          dataIndex: 'PROD_STATUS',
          text: replaceLocale('생산</br>상태'),
          width: 60,
          locked: true,
          renderer: function (value, metaData, record) {
            if (value == '01') {
              // 작업전
              metaData.style = 'background-color: #32404E;color:#fff';
              value = '작업전';
            } else if (value == '02') {
              // 진행
              metaData.style = 'background-color: #3867E8;color:#fff';
              value = '진행';
            } else if (value == '03') {
              // 완료
              metaData.style = 'background-color: #03CF5D;color:#fff';
              value = '완료';
            }
            return value;
          },
        },
        {
          align: 'center',
          dataIndex: 'M_ORDER_NO',
          width: 110,
          text: replaceLocale('수주번호'),
          locked: true,
        },
        {
          align: 'center',
          dataIndex: 'M_SALE_CHARGE_NAME',
          width: 80,
          text: replaceLocale('영업담당자'),
        },
        {
          xtype: 'datecolumn',
          dataIndex: 'M_ORDER_DATE',
          text: replaceLocale('수주일'),
          editor: null,
        },
        {
          dataIndex: 'M_CUSTOMER_NAME',
          width: 120,
          text: replaceLocale('수주처'),
        },
        {
          xtype: 'checkcolumn',
          text: replaceLocale('표준<br>BOM'),
          align: 'center',
          dataIndex: 'BOM_FLAG',
          width: 50,
          disabled: true, // 표준 BOM은 수정 불가
        },
        {
          xtype: 'checkcolumn',
          text: replaceLocale('제조<br>BOM'),
          align: 'center',
          dataIndex: 'CONFIRM_BOM_FLAG',
          width: 50,
          disabled: true, // 표준 BOM은 수정 불가
        },
        {
          dataIndex: 'ITEM_CODE',
          text: replaceLocale('품목코드'),
          align: 'center',
          width: 90,
        },
        {
          dataIndex: 'MATERIAL_NAME',
          text: replaceLocale('품목명'),
          width: 120,
        },
        {
          dataIndex: 'MATERIAL_SPEC',
          text: replaceLocale('규격'),
          width: 120,
        },
		{
          xtype: 'checkcolumn',
          text: replaceLocale('K/D'),
          width: 50,
          dataIndex: 'DIVIDED',
          editor: null,
          listeners: {
            beforecheckchange: function (
              checkcolumn,
              rowIndex,
              checked,
              record
            ) {
              return false; // 체크 동작 비활성화
            },
          },
        },
        {
          text: replaceLocale('K/D정보'),
          dataIndex: 'CNT',
          align: 'center',
          width: 70,
          renderer: function (value, meta, record) {
            if (value == '미설정') {
              //meta.tdStyle = 'background-color:red;color:#fff;';
            } else if (value == '설정됨') {
              meta.tdStyle = 'background-color: #03CF5D;color:#fff;';
            }
            return value;
          },
        },
        {
          dataIndex: 'PART_NO',
          text: replaceLocale('Part No'),
          width: 120,
          hidden: true,
        },
        {
          dataIndex: 'MANUFACTORY',
          text: replaceLocale('제조사'),
          width: 120,
          hidden: true,
        },
        {
          align: 'center',
          dataIndex: 'ORDER_UNIT_NAME',
          width: 50,
          text: replaceLocale('단위'),
        },
        {
          xtype: 'numbercolumn',
          dataIndex: 'ORDER_UNIT_QTY',
          format: '0,000',
          text: replaceLocale('수주량'),
          width: 100,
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
          align: 'end',
          dataIndex: 'PRODPLAN_QTY',
          format: '0,000',
          text: replaceLocale('생산계획량'),
          width: 60,
          summaryType: 'sum',
          summaryRenderer: function (value, summaryData, dataIndex, metaData) {
            if (value > 0) {
              metaData.style = 'border-bottom:2px solid #32404E;color:#32404E';
              return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
            }
          },
        },
        {
          xtype: 'datecolumn',
          dataIndex: 'DELIVERY_DATE',
          text: replaceLocale('납기일'),
          renderer: function (value, metaData, record) {
            if (record.get('DELIVERY_DATE') < value) {
              metaData.style = 'background-color: red;color:#fff';
            }
            return Ext.util.Format.date(value, 'Y/m/d');
          },
        },
        {
          width: 250,
          dataIndex: 'REMARK',
          text: replaceLocale('비고'),
        },
        {
          xtype: 'datecolumn',
          dataIndex: 'PO_DATE',
          text: replaceLocale('PO일자'),
        },
        {
          dataIndex: 'PO_NO',
          width: 80,
          text: replaceLocale('PO/No'),
        },
        {
          dataIndex: 'PR',
          width: 80,
          text: replaceLocale('PR'),
        },
        {
          dataIndex: 'CUST_ITEM_CODE',
          width: 100,
          text: replaceLocale('업체품목코드'),
        },
      ],
    },
    {
      xtype: 'tabpanel',
      itemId: 'tabpanel_Main',
      flex: 1.5,
      items: [
        {
          xtype: 'form',
          title: replaceLocale('제조BOM 자재출고의뢰 등록'),
          itemId: 'form_Main',
          flex: 1,
          layout: 'fit',
          items: [
            {
              xtype: 'grid',
              itemId: 'grid_BOM',
              flex: 1,
              bind: {
                store: '{gridStore_BOM}',
              },
              selModel: 'cellmodel',
              columnLines: true,
              sortableColumns: false,
              viewConfig: {
                enableTextSelection: true,
                emptyText:
                  '<center>' +
                  replaceLocale('데이터가 없습니다.') +
                  '</center>',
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
              tbar: [
                {
                  xtype: 'textfield',
                  fieldLabel: replaceLocale('출고의뢰번호'),
                  hidden: true,
                  name: 'OUTPUT_REQ_NO',
                },
                {
                  xtype: 'datefield',
                  itemId: 'tf_Outdate',
                  name: 'OUT_DATE',
                  fieldLabel: replaceLocale('출고의뢰일'),
                  hidden: true,
                  value: new Date(),
                  beforeLabelTextTpl: [
                    '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>',
                  ],
                  format: 'Y-m-d',
                },
                {
                  xtype: 'datefield',
                  itemId: 'df_OutDate',
                  fieldLabel: replaceLocale('불츨요청일'),
                  labelAlign: 'right',
                  labelWidth: 70,
                  value: new Date(),
                  // beforeLabelTextTpl: ['<span style="color:red;font-weight:bold" data-qtip="Required">*</span>'],
                },
                {
                  xtype: 'button',
                  itemId: 'btn_Apply_OutDate',
                  margin: '0 3 0 0',
                  ui: 'btnCls_other2',
                  text: '적용',
                  tooltip: '불출요청일을 일괄세팅합니다.',
                },
                {
                  xtype: 'combobox',
                  itemId: 'cbo_WareHouse_Req',
                  margin: '0 3 0 0',
                  emptyText: '의뢰창고',
                  autoEl: {
                    'data-qtip': '의뢰창고',
                  },
                  queryMode: 'local',
                  displayField: 'WAREHOUSE_NAME',
                  valueField: 'WAREHOUSE_CODE',
                  bind: {
                    store: '{cboStore_Warehouse}',
                  },
                  forceSelection: true,
                },
                {
                  xtype: 'button',
                  itemId: 'btn_Apply_01',
                  margin: '0 3 0 0',
                  ui: 'btnCls_other2',
                  text: '적용',
                  tooltip: '의뢰창고를 일괄세팅합니다.',
                },
                {
                  xtype: 'textfield',
                  itemId: 'txtUseCode',
                  value: '001',
                  hidden: true,
                },
                {
                  xtype: 'textfield',
                  fieldLabel: replaceLocale('사용용도'),
                  itemId: 'txtUseName',
                  labelAlign: 'right',
                  labelWidth: 70,
                  enableKeyEvents: true,
                  value: '생산',
                  // inputType: "search",
                  fieldStyle: 'background-color:#eee;',
                  triggers: {
                    search: {
                      cls: 'x-form-search-trigger',
                      hideOnReadOnly: false,
                      handler: 'onOpenWindow',
                    },
                  },
                },
                {
                  xtype: 'button',
                  itemId: 'btn_Apply_UseCode',
                  ui: 'btnCls_other2',
                  margin: '0 25 0 0',
                  text: '적용',
                  tooltip: '사용용도를 일괄세팅합니다.',
                },
				{
                  xtype: 'textfield',
                  fieldLabel: replaceLocale('출고의뢰량'),
                  itemId: 'txtMatOutQty',
                  labelAlign: 'right',
                  labelWidth: 70,
                  enableKeyEvents: true,
                 },
                {
                  xtype: 'button',
                  itemId: 'btn_Apply_MatOutQty',
                  ui: 'btnCls_other2',
                  margin: '0 25 0 0',
                  text: '적용',
                  tooltip: '출고수량을 일괄세팅합니다.',
                },
                {
                  xtype: 'displayfield',
                  hidden: true,
                  value:
                    '<span style="color:red;"><i class="fa fa-info-circle" aria-hidden="true"></i> 출고의뢰 "삭제"는 자재출고의뢰 처리내역탭에서 할 수 있습니다.</span>',
                  margin: '0 0 -8 0',
                },
                '->',
                {
                  xtype: 'textfield',
                  itemId: 'tf_Search',
                  fieldLabel: replaceLocale('문자열검색'),
                  flex: 1,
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
              // listeners: {     // 엑셀 내보내기 및 헤더 메뉴 에러로 인한 주석처리
              //     afterrender: function () {
              //         var menu = this.headerCt.getMenu();
              //         console.log(menu);
              //         menu.removeAll();
              //         menu.add([
              //             {
              //                 text: '일괄 선택',
              //                 iconCls: 'x-fa fa-calendar',
              //                 menu: {
              //                     xtype: 'datemenu',
              //                     handler: 'onDateSelect',
              //                 },
              //             },
              //         ]);
              //     },
              // },
              columns: [
                {
                  xtype: 'rownumberer',
                  text: replaceLocale('No'),
                },
                {
                  xtype: 'checkcolumn',
                  dataIndex: 'SELECT',
                  text: replaceLocale('선택'),
                  headerCheckbox: true,
                  width: 40,
                },
                {
                  xtype: 'gridcolumn',
                  align: 'center',
                  dataIndex: 'BOM_LEVEL',
                  text: replaceLocale('레벨'),
                  width: 50,
                  renderer: function (value, meta, record) {
                    meta.tdStyle = 'font-weight:bold;';
                    return value;
                  },
                },
                {
                  xtype: 'gridcolumn',
                  align: 'center',
                  width: 70,
                  dataIndex: 'MATERIAL_FLAG_NAME',
                  text: replaceLocale('품목</br>계정'),
                  renderer: 'onRenderer_Search',
                },
                {
                  xtype: 'gridcolumn',
                  dataIndex: 'CHILD_CODE',
                  text: replaceLocale('품목코드'),
                  renderer: 'onRenderer_Search',
                },
                {
                  xtype: 'gridcolumn',
                  dataIndex: 'MATERIAL_NAME',
                  text: replaceLocale('품목명'),
                  renderer: 'onRenderer_Search',
                },
                {
                  xtype: 'gridcolumn',
                  dataIndex: 'MATERIAL_SPEC',
                  text: replaceLocale('규격'),
                  renderer: 'onRenderer_Search',
                },
                {
                  xtype: 'gridcolumn',
                  dataIndex: 'PART_NO',
                  text: replaceLocale('Part No'),
                  renderer: 'onRenderer_Search',
                },
                {
                  xtype: 'gridcolumn',
                  dataIndex: 'MANUFACTORY',
                  text: replaceLocale('제조사'),
                  renderer: 'onRenderer_Search',
                },
                {
                  xtype: 'gridcolumn',
                  align: 'center',
                  dataIndex: 'UNIT_NAME',
                  text: replaceLocale('단위'),
                },
                {
                  xtype: 'numbercolumn',
                  align: 'end',
                  dataIndex: 'LEAD_TIME',
                  width: 90,
                  text: replaceLocale('구매소요일'),
                  editor: null,
                },
                {
                  xtype: 'numbercolumn',
                  align: 'end',
                  dataIndex: 'NEED_QUNTINITY',
                  width: 80,
                  format: '0,000.0',
                  text: replaceLocale('소요량'),
                  editor: null,
                },
                {
                  xtype: 'numbercolumn',
                  align: 'end',
                  dataIndex: 'TOTAL_NEED_QTY',
                  width: 80,
                  format: '0,000.0',
                  text: replaceLocale('총소요량'),
                  editor: null,
                },
                {
                  xtype: 'numbercolumn',
                  align: 'end',
                  dataIndex: 'ORDER_QTY',
                  width: 100,
                  format: '0,000.0',
                  text:
                    '<font color="#FF006C">*</font>' +
                    replaceLocale('출고의뢰량'),
                  cls: 'editColumnCls',
                  editor: {
                    xtype: 'numberfield',
                    fieldStyle: 'text-align:right;',
                    decimalPrecision: 1,
                    minValue: 0.1,
                    selectOnFocus: true,
                    hideTrigger: true,
                    keyNavEnabled: false,
                    mouseWheelEnabled: false,
                  },
                },
                {
                  xtype: 'numbercolumn',
                  align: 'end',
                  dataIndex: 'KI_ORDER_QTY',
                  width: 80,
                  format: '0,000.0',
                  editor: null,
                  text: replaceLocale('기출고<br>의뢰량'),
                  renderer: function (value, meta, record) {
                    meta.tdStyle = 'color:#3867E8;';
                    return Ext.util.Format.number(value, '0,000.0');
                  },
                },
                {
                  xtype: 'datecolumn',
                  dataIndex: 'OUT_DATE',
                  format: 'Y-m-d',
                  text:
                    '<font color="#FF006C">*</font>' +
                    replaceLocale('불출요청일'),
                  cls: 'editColumnCls',
                  hideable: true, // 숨기기기능
                  editor: {
                    xtype: 'datefield',
                    format: 'Ymd',
                    selectOnFocus: true,
                    allowBlank: false,
                    listeners: {
                      change: function (field, newValue, oldValue) {
                        const now = new Date();
                        const year = now.getFullYear(); // 연도 (예: 2025)
                        const month = String(now.getMonth() + 1).padStart(
                          2,
                          '0'
                        ); // 월 (0~11 이므로 +1, 두 자리로 보정)
                        const date = String(now.getDate()).padStart(2, '0'); // 일
                        const today = `${year}-${month}-${date}`; // 예: "2025-06-13"

                        const now2 = newValue;
                        const year2 = now2.getFullYear(); // 연도 (예: 2025)
                        const month2 = String(now2.getMonth() + 1).padStart(
                          2,
                          '0'
                        ); // 월 (0~11 이므로 +1, 두 자리로 보정)
                        const date2 = String(now2.getDate()).padStart(2, '0'); // 일
                        const newValue2 = `${year2}-${month2}-${date2}`; // 예: "2025-06-13"

                        if (today > newValue2) {
                          Ext.Msg.alert(
                            '알림',
                            '불출요청일은 오늘 이후여야합니다!!'
                          );
                          return;
                        }
                      },
                    },
                  },
                },
                {
                  xtype: 'numbercolumn',
                  align: 'end',
                  dataIndex: 'NOW_QTY1',
                  width: 80,
                  format: '0,000.0',
                  text: replaceLocale('현재고량<br>(CNT)'),
                  editor: null,
                },
                {
                  xtype: 'numbercolumn',
                  align: 'end',
                  dataIndex: 'NOW_QTY2',
                  width: 80,
                  format: '0,000.0',
                  text: replaceLocale('현재고량<br>(CA)'),
                  editor: null,
                },
                {
                  xtype: 'numbercolumn',
                  align: 'end',
                  dataIndex: 'NOW_QTY3',
                  width: 80,
                  format: '0,000.0',
                  text: replaceLocale('현재고량<br>(EVC)'),
                  editor: null,
                },
                {
                  xtype: 'gridcolumn',
                  align: 'center',
                  dataIndex: 'WAREHOUSE_NAME',
                  width: 80,
                  align: 'center',
                  text:
                    '<font color="#FF006C">*</font>' + replaceLocale('창고명'),
                  cls: 'editColumnCls',
                  editor: {
                    xtype: 'textfield',
                    itemId: 'WAREHOUSE_NAME',
                    editable: true,
                    triggers: {
                      search: {
                        cls: 'x-form-search-trigger',
                        handler: 'onOpenWindow',
                      },
                    },
                  },
                },
                {
                  xtype: 'gridcolumn',
                  dataIndex: 'WAREHOUSE_CODE',
                  hidden: true,
                },
                {
                  xtype: 'gridcolumn',
                  dataIndex: 'USE_NAME',
                  width: 80,
                  align: 'center',
                  text:
                    '<font color="#FF006C">*</font>' +
                    replaceLocale('사용용도'),
                  cls: 'editColumnCls',
                  editor: {
                    xtype: 'textfield',
                    itemId: 'USE_NAME',
                    editable: true,
                    triggers: {
                      search: {
                        cls: 'x-form-search-trigger',
                        handler: 'onOpenWindow',
                      },
                    },
                  },
                },
                {
                  xtype: 'gridcolumn',
                  dataIndex: 'USE_CODE',
                  hidden: true,
                },
                {
                  xtype: 'gridcolumn',
                  width: 150,
                  dataIndex: 'REFERENCE',
                  text: replaceLocale('비고'),
                  cls: 'editColumnCls',
                  editor: {
                    xtype: 'textfield',
                    selectOnFocus: true,
                  },
                },
                {
                  xtype: 'numbercolumn',
                  align: 'end',
                  dataIndex: 'REQ_OUT_QTY',
                  width: 100,
                  format: '0,000.0',
                  text: replaceLocale('출고량'),
                  editor: null,
                },
              ],
            },
          ],
        },
        {
          xtype: 'form',
          title: replaceLocale('자재출고의뢰 등록'),
          itemId: 'form_Main02',
          flex: 1,
          layout: 'fit',
          items: [
            {
              xtype: 'grid',
              itemId: 'grid_REG',
              flex: 1,
              bind: {
                store: '{gridStore_REG}',
              },
              selModel: 'cellmodel',
              columnLines: true,
              viewConfig: {
                enableTextSelection: true,
                emptyText:
                  '<center>' +
                  replaceLocale('데이터가 없습니다.') +
                  '</center>',
                overItemCls: 'row-over-color-none',
                listeners: {
                  refresh: function (dataview) {
                    Ext.each(dataview.panel.columns, function (column) {
                      if (column.autoSizeColumn === true) column.autoSize();
                    });
                  },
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
              tbar: [
                {
                  xtype: 'textfield',
                  fieldLabel: replaceLocale('출고의뢰번호'),
                  name: 'OUTPUT_REQ_NO',
                  itemId: 'tf_MainNo',
                  hidden: true,
                },
                {
                  xtype: 'datefield',
                  name: 'OUT_DATE',
                  itemId: 'df_OutDate',
                  fieldLabel: replaceLocale('출고의뢰일'),
                  value: new Date(),
                  beforeLabelTextTpl: [
                    '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>',
                  ],
                  format: 'Y-m-d',
                },

                {
                  xtype: 'displayfield',
                  value:
                    '<span style="color:#FF696A;"><i class="fa fa-info-circle" aria-hidden="true"></i> 출고의뢰 "삭제"는 자재출고의뢰 처리내역탭에서 할 수 있습니다.</span>',
                  margin: '0 0 -8 0',
                },
                '->',
                {
                  xtype: 'button',
                  itemId: 'btn_AddMaterial',
                  name: 'btn_AddMaterial',
                  text: replaceLocale('품목추가'),
                  ui: 'btnCls_other2',
                },
                {
                  xtype: 'component',
                  hidden: true,
                  html:
                    '<form id="printForm_WMA501">' +
                    '<input name="FACTORY_CODE">' +
                    '<input name="OUTPUT_REQ_NO">' +
                    '<input name="OPMAN_CODE">' +
                    '</form>',
                },
                {
                  xtype: 'textfield',
                  itemId: 'tf_Search',
                  fieldLabel: replaceLocale('문자열검색'),
                  flex: 1,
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
              columns: [
                {
                  xtype: 'rownumberer',
                  dataIndex: 'string',
                },
                {
                  xtype: 'gridcolumn',
                  align: 'center',
                  dataIndex: 'MATERIAL_CODE',
                  align: 'center',
                  text: replaceLocale('품목코드'),
                },
                {
                  xtype: 'gridcolumn',
                  align: 'center',
                  dataIndex: 'MATERIAL_NAME',
                  text: replaceLocale('품목명'),
                },
                {
                  xtype: 'gridcolumn',
                  align: 'center',
                  dataIndex: 'MATERIAL_SPEC',
                  text: replaceLocale('규격'),
                },
                {
                  xtype: 'gridcolumn',
                  align: 'center',
                  dataIndex: 'PART_NO',
                  text: replaceLocale('Part No'),
                },
                {
                  xtype: 'gridcolumn',
                  align: 'center',
                  dataIndex: 'MANUFACTORY',
                  text: replaceLocale('제조사'),
                },
                {
                  xtype: 'gridcolumn',
                  align: 'center',
                  dataIndex: 'UNIT_NAME',
                  text: replaceLocale('단위'),
                },
                {
                  xtype: 'gridcolumn',
                  align: 'center',
                  dataIndex: 'LOC_NAME',
                  text: replaceLocale('보관위치(Loc)'),
                  hidden: true,
                },
                {
                  xtype: 'numbercolumn',
                  align: 'center',
                  dataIndex: 'SAVE_TIME_STOCK_QTY',
                  text: replaceLocale('재고량<br>(의뢰시)'),
                  editor: {
                    xtype: 'numberfield',
                  },
                },
                {
                  xtype: 'numbercolumn',
                  dataIndex: 'ORDER_QTY',
                  align: 'end',
                  text:
                    '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>' +
                    replaceLocale('요청량'),
                  editor: {
                    xtype: 'numberfield',
                  },
                },
                {
                  xtype: 'datecolumn',
                  dataIndex: 'OUT_DATE',
                  format: 'Y-m-d',
                  text:
                    '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>' +
                    replaceLocale('불출요청일'),
                  editor: {
                    xtype: 'datefield',
                    format: 'Ymd',
                    selectOnFocus: true,
                    allowBlank: false,
                  },
                },
                {
                  xtype: 'gridcolumn',
                  align: 'center',
                  dataIndex: 'WAREHOUSE_CODE',
                  text: replaceLocale('창고'),
                  hidden: true,
                },
                {
                  xtype: 'gridcolumn',
                  align: 'center',
                  dataIndex: 'WAREHOUSE_NAME',
                  width: 100,
                  align: 'left',
                  text:
                    '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>' +
                    replaceLocale('입고창고'),
                },
                {
                  align: 'center',
                  align: 'left',
                  dataIndex: 'WL_CODE',
                  text: replaceLocale('LOCATION_CODE'),
                  hidden: true,
                },
                {
                  xtype: 'gridcolumn',
                  align: 'center',
                  dataIndex: 'WL_NAME',
                  width: 95,
                  align: 'left',
                  text:
                    '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>' +
                    replaceLocale('LOCATION<br>(입고)'),
                },
                {
                  align: 'center',
                  align: 'left',
                  dataIndex: 'USE_CODE',
                  text: replaceLocale('USE_CODE'),
                  hidden: true,
                },
                {
                  xtype: 'gridcolumn',
                  align: 'center',
                  dataIndex: 'USE_NAME',
                  width: 60,
                  align: 'left',
                  text:
                    '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>' +
                    replaceLocale('사용<br>용도'),
                },
                {
                  xtype: 'gridcolumn',
                  align: 'center',
                  width: 250,
                  dataIndex: 'REFERENCE',
                  text: replaceLocale('비고'),
                  editor: {
                    xtype: 'textfield',
                    selectOnFocus: true,
                  },
                },
                {
                  xtype: 'numbercolumn',
                  align: 'center',
                  dataIndex: 'OUTPUT_QTY',
                  text: replaceLocale('출고량'),
                  hidden: false,
                },
                {
                  xtype: 'checkcolumn',
                  align: 'center',
                  width: 50,
                  dataIndex: 'DELETE',
                  text: replaceLocale('삭제'),
                  listeners: {
                    headercheckchange: function (column, checked, e, eOpts) {
                      var grid = column.up('grid');
                      var store = grid.getStore();

                      store.each(function (record) {
                        if (record.get('OUTPUT_QTY') > 0) {
                          record.set('DELETE', false);
                        } else {
                          record.set('DELETE', checked);
                        }
                      });
                    },
                  },
                  renderer: function (value, meta, record, row, col) {
                    if (record.get('OUTPUT_QTY') > 0) {
                      meta.tdCls = 'x-item-disabled';
                    }
                    return new Ext.ux.CheckColumn().renderer(value);
                  },
                },
              ],
            },
          ],
        },
        {
          xtype: 'grid',
          itemId: 'grid_REQ',
          title: replaceLocale('자재출고의뢰 처리내역'),
          flex: 1,
          bind: {
            store: '{gridStore_REQ}',
          },
          selModel: 'cellmodel',
          columnLines: true,
          stateful: true,
          stateId:
            'WPR305_grid_REQ_V1' +
            window.sessionStorage.getItem('loginFlagUser'),
          viewConfig: {
            enableTextSelection: true,
            emptyText:
              '<center>' + replaceLocale('데이터가 없습니다.') + '</center>',
            overItemCls: 'row-over-color-none',
            getRowClass: function (record) {
              if (
                record.get('ROW_NUM1') > 1 &&
                record.get('FIRST_FLAG') == '1'
              ) {
                return 'RowBorderTopColor';
              }
            },
          },
          // plugins: [
          //   {
          //     ptype: 'cellediting',
          //     clicksToEdit: 1,
          //   },
          //   {
          //     ptype: 'gridexporter',
          //   },
          // ],
          features: [
            {
              ftype: 'summary',
              dock: 'bottom',
            },
          ],
          columns: [
            {
              xtype: 'rownumberer',
              summaryType: 'sum',
              summaryRenderer: function (
                value,
                summaryData,
                dataIndex,
                metaData
              ) {
                metaData.style =
                  'border-bottom:2px solid #32404E;color:#32404E';
                return '합계';
              },
            },
            {
              xtype: 'gridcolumn',
              align: 'left',
              dataIndex: 'OUTPUT_REQ_NO',
              width: 100,
              text: replaceLocale('출고의뢰번호')
            },
            {
              xtype: 'datecolumn',
              format: 'Y-m-d',
              dataIndex: 'REG_DATE',
              width: 90,
              text: replaceLocale('출고의뢰일')
            },
            {
              xtype: 'gridcolumn',
              align: 'left',
              dataIndex: 'BASE_NAME',
              width: 60,
              text: replaceLocale('요청자'),
            },
            {
              xtype: 'gridcolumn',
              align: 'left',
              dataIndex: 'DEPARTMENT_NAME',
              width: 70,
              text: replaceLocale('요청부서')
            },
            {
              xtype: 'datecolumn',
              dataIndex: 'OUT_DATE',
              text: replaceLocale('불출요청일')
            },
            {
              xtype: 'gridcolumn',
              dataIndex: 'MATERIAL_CODE',
              text: replaceLocale('품목코드'),
            },
            {
              xtype: 'gridcolumn',
              dataIndex: 'MATERIAL_NAME',
              text: replaceLocale('품목명'),
            },
            {
              xtype: 'gridcolumn',
              dataIndex: 'MATERIAL_SPEC',
              text: replaceLocale('규격'),
            },
            {
              xtype: 'gridcolumn',
              dataIndex: 'PART_NO',
              text: replaceLocale('Part No'),
            },
            {
              xtype: 'gridcolumn',
              dataIndex: 'MANUFACTORY',
              text: replaceLocale('제조사'),
            },
            {
              xtype: 'gridcolumn',
              align: 'center',
              dataIndex: 'MATERIAL_UNIT',
              text: replaceLocale('단위'),
            },
            {
              xtype: 'numbercolumn',
              align: 'end',
              dataIndex: 'ORDER_QTY',
              format: '0,000.0',
              width: 80,
              text: replaceLocale('요청량'),
              summaryType: 'sum',
              summaryRenderer: function (
                value,
                summaryData,
                dataIndex,
                metaData
              ) {
                if (value > 0) {
                  metaData.style =
                    'border-bottom:2px solid #32404E;color:#32404E';
                  return value > 0
                    ? Ext.util.Format.number(value, '0,000.0')
                    : '';
                }
              },
            },
            {
              xtype: 'gridcolumn',
              align: 'center',
              width: 70,
              dataIndex: 'WAREHOUSE_NAME',
              text: replaceLocale('의뢰창고'),
            },
            {
              xtype: 'gridcolumn',
              align: 'center',
              width: 70,
              dataIndex: 'USE_NAME',
              text: replaceLocale('사용용도'),
            },
            {
              xtype: 'gridcolumn',
              width: 150,
              dataIndex: 'REFE',
              text: replaceLocale('비고'),
            },
            {
              xtype: 'gridcolumn',
              align: 'center',
              dataIndex: 'PLANT_NAME',
              width: 80,
              text: replaceLocale('사업장'),
            },
            {
              xtype: 'gridcolumn',
              align: 'center',
              width: 100,
              dataIndex: 'OUTPUT_NO',
              text: replaceLocale('출고번호'),
            },
            {
              xtype: 'datecolumn',
              format: 'Y-m-d',
              dataIndex: 'OUTPUT_DATE',
              width: 90,
              text: replaceLocale('출고일'),
            },
            {
              xtype: 'numbercolumn',
              align: 'end',
              dataIndex: 'OUTPUT_QTY',
              format: '0,000.0',
              width: 80,
              text: replaceLocale('출고량'),
            },
            {
              xtype: 'checkcolumn',
              width: 40,
              dataIndex: 'DELETE',
              align: 'center',
              headerCheckbox: true,
              text: replaceLocale('삭제'),
              listeners: {
                headercheckchange: function (column, checked, e, eOpts) {
                  var grid = column.up('grid');
                  var store = grid.getStore();

                  store.each(function (record) {
                    if (record.get('OUTPUT_QTY') == 0) {
                      record.set('DELETE', checked);
                    } else {
                      record.set('DELETE', false);
                    }
                  });
                },
              },
              renderer: function (value, meta, record) {
                if (record.get('OUTPUT_QTY') > 0) {
                  meta.tdCls = 'x-item-disabled';
                }
                return new Ext.grid.column.Check().renderer(value);
              },
            },
          ],
        },
      ],
    },
  ],
});
