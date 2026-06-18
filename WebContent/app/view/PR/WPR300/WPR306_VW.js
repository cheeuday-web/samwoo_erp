/***************************************************************************
 * 프로그램명 : 생산관리 > 생산계획관리 > BOM 구매요청등록
 * 파  일  명 : WPR306_VW
 * 작  성  자 : 김유진
 * 작  성  일 : 2023.08.02
 * 테  이  블 :
 * 참조 테이블:
 *
 * 설      명 : BOM 구매요청등록 view
 ***************************************************************************/
Ext.define('iPlusERP.view.PR.WPR100.WPR306_VW', {
  extend: 'Ext.panel.Panel',
  xtype: 'WPR306_VW',

  controller: 'WPR306',
  viewModel: {
    type: 'WPR306',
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
                      { xtype: 'menuseparator' },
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
                        value: ['001', '002', '003'],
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
                        value: [],
                        forceSelection: true,
                        filterPickList: true,
                      },
                      {
                        xtype: 'combobox',
                        itemId: 'combo_audit',
                        emptyText: replaceLocale('확정여부'),
                        autoEl: {
                          'data-qtip': '확정여부',
                        },
                        queryMode: 'local',
                        displayField: 'CODE_NAME',
                        valueField: 'CODE_ID',
                        bind: {
                          store: '{cboStore_DATA_AUDIT_FLAG}',
                        },
                        value: '2',
                        forceSelection: true,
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
        'WPR306_grid_Order_V1' + window.sessionStorage.getItem('loginFlagUser'),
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
          summaryType: 'sum',
          summaryRenderer: function (value, summaryData, dataIndex, metaData) {
            metaData.style = 'border-bottom:2px solid #32404E;color:#32404E';
            return '합계';
          },
        },
        {
          xtype: 'gridcolumn',
          align: 'center',
          dataIndex: 'ORDER_STATUS',
          text: replaceLocale('수주</br>상태'),
          width: 60,
          renderer: function (value, meta, record) {
            if (value == '01') {
              // 진행
              meta.tdStyle = 'background-color: #3867E8;color:#fff;';
              value = '진행';
            } else if (value == '02') {
              // 종결
              meta.tdStyle = 'background-color: #03CF5D;color:#fff;';
              value = '완료';
            } else if (value == '03') {
              meta.tdStyle = 'background-color: red;color:#fff;';
              value = '지연';
            }
            return value;
          },
        },
        {
          xtype: 'gridcolumn',
          align: 'center',
          dataIndex: 'PROD_STATUS',
          text: replaceLocale('생산</br>상태'),
          width: 60,
          locked: true,
          renderer: function (value, meta, record) {
            if (value == '01') {
              // 작업전
              meta.tdStyle = 'background-color: #32404E;color:#fff;';
              value = '작업전';
            } else if (value == '02') {
              // 진행
              meta.tdStyle = 'background-color: #3867E8;color:#fff;';
              value = '진행';
            } else if (value == '03') {
              // 완료
              meta.tdStyle = 'background-color:#03CF5D;color:#fff;';
              value = '완료';
            }
            return value;
          },
        },
        {
          xtype: 'gridcolumn',
          align: 'center',
          dataIndex: 'M_ORDER_NO',
          width: 110,
          text: replaceLocale('수주번호'),
          locked: true,
          renderer: function (value, meta, record) {
            meta.tdCls = 'fontImpotantCls';
            return value;
          },
        },
        {
          xtype: 'gridcolumn',
          align: 'center',
          dataIndex: 'M_SALE_CHARGE_NAME',
          width: 90,
          text: replaceLocale('영업담당자'),
        },
        {
          xtype: 'datecolumn',
          format: 'Y-m-d',
          dataIndex: 'M_ORDER_DATE',
          width: 90,
          text: replaceLocale('수주일'),
        },
        {
          xtype: 'gridcolumn',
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
          xtype: 'checkcolumn',
          text: replaceLocale('제조<br>BOM'),
          align: 'center',
          dataIndex: 'CONFIRM_BOM_FLAG',
          width: 50,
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
          xtype: 'gridcolumn',
          dataIndex: 'ITEM_CODE',
          text: replaceLocale('품목코드'),
          align: 'center',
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
          xtype: 'checkcolumn',
          text: replaceLocale('K/D'),
          width: 70,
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
              //meta.tdStyle = 'background-color:white;color:#fff;';
            } else if (value == '설정됨') {
              meta.tdStyle = 'background-color: #03CF5D;color:#fff;';
            }
            return value;
          },
        },
        {
          xtype: 'gridcolumn',
          align: 'center',
          dataIndex: 'ORDER_UNIT_NAME',
          width: 50,
          text: replaceLocale('단위'),
        },
        {
          xtype: 'numbercolumn',
          align: 'end',
          dataIndex: 'ORDER_UNIT_QTY',
          format: '0,000',
          text: replaceLocale('수주량'),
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
          format: 'Y-m-d',
          dataIndex: 'DELIVERY_DATE',
          width: 80,
          text: replaceLocale('납기일'),
          renderer: function (value, meta, record) {
            if (record.get('DELIVERY_DATE') < value) {
              meta.tdStyle = 'border:1px solid red;color:red;';
            }
            return Ext.util.Format.date(value, 'Y-m-d');
          },
        },
        {
          xtype: 'gridcolumn',
          width: 250,
          dataIndex: 'REMARK',
          text: replaceLocale('비고'),
        },
        {
          xtype: 'datecolumn',
          dataIndex: 'PO_DATE',
          width: 80,
          format: 'Y-m-d',
          text: replaceLocale('PO일자'),
        },
        {
          xtype: 'gridcolumn',
          dataIndex: 'PO_NO',
          width: 80,
          text: replaceLocale('PO/No'),
        },
        {
          xtype: 'gridcolumn',
          dataIndex: 'PR',
          width: 80,
          text: replaceLocale('PR'),
        },
        {
          xtype: 'gridcolumn',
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
          title: replaceLocale('제조BOM 작성'),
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
                  xtype: 'displayfield',
                  itemId: 'display_BOM_Count',
                  value: '',
                  margin: '0 0 -8 0',
                },
                {
                  xtype: 'textfield',
                  fieldLabel: replaceLocale('구매요청번호'),
                  name: 'PURCHASE_REQ_NO',
                  hidden: true,
                },
                {
                  xtype: 'textfield',
                  itemId: 'tf_OUT_BASE_NAME',
                  name: 'OUT_BASE_NAME',
                  fieldLabel: replaceLocale('구매요청자'),
                  editable: false,
                  fieldStyle: 'background-color:#eee;',
                  beforeLabelTextTpl: [
                    '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>',
                  ],
                  cls: 'editColumnCls',
                  hidden: true,
                },
                {
                  xtype: 'datefield',
                  name: 'OUT_DATE',
                  fieldLabel: replaceLocale('구매요청일'),
                  value: new Date(),
                  beforeLabelTextTpl: [
                    '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>',
                  ],
                  editable: false,
                  fieldStyle: 'background-color:#eee;',
                  format: 'Y-m-d',
                  cls: 'editColumnCls',
                  hidden: true,
                },
                {
                  xtype: 'displayfield',
                  value:
                    '<span style="color:red;"><i class="fa fa-info-circle" aria-hidden="true"></i> 구매요청 "삭제"는 자재구매요청 처리내역탭에서 할 수 있습니다.</span>',
                  margin: '0 0 -8 0',
                  hidden: true,
                },
                '->',
                {
                  xtype: 'textfield',
                  itemId: 'tf_Search',
                  fieldLabel: replaceLocale('문자열검색'),
                  flex: 2,
                  checkChangeBuffer: 300,
                  enableKeyEvents: true,
                  triggers: {
                    clear: {
                      cls: 'x-form-clear-trigger',
                      handler: 'onClearTriggerClick',
                      hidden: true,
                    },
                  },
                  hidden: true,
                },
                {
                  xtype: 'button',
                  itemId: 'btn_Open_WMA622',
                  text: replaceLocale('재고조회'),
                  ui: 'btnCls_other2',
                  handler: function () {
                    var Open_WMA622 = Ext.create(
                      'iPlusERP.view.MA.WMA600.WMA622_VW',
                      {}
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
              ],
              columns: [
                {
                  xtype: 'rownumberer',
                },
                //                                {
                //                                    xtype: 'checkcolumn',
                //                                    dataIndex: 'SELECT',
                //                                    text: replaceLocale('선택'),
                //                                    headerCheckbox: true,
                //                                    width: 40
                //                                },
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
                  dataIndex: 'BOM_FLAG_NAME',
                  text: replaceLocale('*구성품<br>구분'),
                  width: 80,
                  renderer: function (value, meta, record) {
                    meta.tdStyle = 'font-weight:bold;';
                    return value;
                  },
                },
                {
                  xtype: 'gridcolumn',
                  dataIndex: 'PARENT_CODE',
                  align: 'center',
                  width: 80,
                  text: replaceLocale('상위<br>품목코드'),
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
                  xtype: 'checkcolumn',
                  dataIndex: 'SUB_ASSY_FLAG',
                  text: replaceLocale('SUB') + '<br>' + replaceLocale("ASS'Y"),
                  align: 'center',
                  width: 60,
                  listeners: {
                    /*								        beforecheckchange: function(checkcolumn, rowIndex, checked, record) {
								                return false; // 체크 동작 비활성화
								        },*/
                    /*								        headercheckchange: function (column, checked, e, eOpts) {
		                                    var grid = column.up('grid');
		                                    var store = grid.getStore();
		
		                                    store.each(function (record) {
		                                        if (record.get('SUB_ASSY_FLAG') == '1') {
		                                            record.set('SUB_ASSY_FLAG', checked);
		                                        } else {
		                                            record.set('SUB_ASSY_FLAG', false);
		                                        }
		                                    });
		                                },*/
                  },
                  renderer: function (value, meta, record) {
                    if (
                      record.get('SUB_ASSY_FLAG') != '0' &&
                      record.get('SUB_ASSY_FLAG') != '1'
                    ) {
                      meta.tdCls = 'x-item-disabled';
                      value = false;
                    } else if (record.get('SUB_ASSY_FLAG') == '0') {
                      value = false;
                    } else if (record.get('SUB_ASSY_FLAG') == '1') {
                      value = true;
                    }
                    return new Ext.grid.column.Check().renderer(value);
                  },
                },
                {
                  xtype: 'checkcolumn',
                  dataIndex: 'CA_OUT_FLAG',
                  text: replaceLocale('CA') + '<br>' + replaceLocale('출고'),
                  align: 'center',
                  width: 60,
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
                  renderer: function (value, meta, record) {
                    if (record.get('CA_OUT_FLAG') == '0') {
                      meta.tdCls = 'x-item-disabled';
                    }
                    return new Ext.grid.column.Check().renderer(value);
                  },
                },
                {
                  xtype: 'gridcolumn',
                  dataIndex: 'CHILD_CODE',
                  align: 'center',
                  width: 80,
                  text: replaceLocale('품목코드'),
                  //                                    renderer: 'onRenderer_Search',
                },
                {
                  xtype: 'gridcolumn',
                  dataIndex: 'MATERIAL_NAME',
                  width: 120,
                  text: replaceLocale('품목명'),
                  //                                    renderer: 'onRenderer_Search',
                },
                {
                  xtype: 'gridcolumn',
                  dataIndex: 'MATERIAL_SPEC',
                  text: replaceLocale('규격'),
                  //                                    renderer: 'onRenderer_Search',
                },
                {
                  xtype: 'gridcolumn',
                  dataIndex: 'MANUFACTORY',
                  text: replaceLocale('제조사'),
                  //                                    renderer: 'onRenderer_Search',
                },
                {
                  xtype: 'gridcolumn',
                  dataIndex: 'PART_NO',
                  text: replaceLocale('Part No'),
                  //                                    renderer: 'onRenderer_Search',
                },
                {
                  xtype: 'gridcolumn',
                  align: 'center',
                  width: 50,
                  dataIndex: 'UNIT_NAME',
                  text: replaceLocale('단위'),
                },
                {
                  xtype: 'numbercolumn',
                  align: 'end',
                  dataIndex: 'BOM_QTY',
                  width: 100,
                  format: '0,000.000',
                  cls: 'editColumnCls',
                  text: replaceLocale('*단위소요량'),
                  // editor: null,
                },
                {
                  xtype: 'numbercolumn',
                  align: 'end',
                  dataIndex: 'MAT_REQ_QTY',
                  //                                    dataIndex: 'SUM_QTY',
                  width: 100,
                  format: '0,000.000',
                  cls: 'editColumnCls',
                  text: replaceLocale('총소요량'),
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
                  text: replaceLocale('현재고량<br>(EV)'),
                  editor: null,
                },
                {
                  xtype: 'gridcolumn',
                  align: 'end',
                  dataIndex: 'LEAD_TIME',
                  width: 100,
                  text: replaceLocale('구매소요일'),
                },
                {
                  xtype: 'numbercolumn',
                  align: 'end',
                  dataIndex: 'SAFE_INVOICE',
                  width: 80,
                  format: '0,000.0',
                  text: replaceLocale('안전재고'),
                  editor: null,
                },
                {
                  xtype: 'gridcolumn',
                  width: 150,
                  dataIndex: 'ETC',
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
                {
                  xtype: 'gridcolumn',
                  dataIndex: 'MAT_SEQ',
                  width: 100,
                  text: replaceLocale('MAT_SEQ'),
                },
                //                                {
                //                                    xtype: 'numbercolumn',
                //                                    align: 'end',
                //                                    dataIndex: 'INPUT_QTY',
                //                                    width: 90,
                //                                    format: '0,000.0',
                //                                    text: replaceLocale('입고예정량'),
                //                                    renderer: function (value, meta, record) {
                //                                        meta.tdStyle = 'color:blue;';
                //                                        return Ext.util.Format.number(value, '0,000.0');
                //                                    }
                //                                },
                //                                {
                //                                    xtype: 'numbercolumn',
                //                                    align: 'end',
                //                                    dataIndex: 'OUT_QTY',
                //                                    width: 90,
                //                                    format: '0,000.0',
                //                                    text: replaceLocale('출고예정량'),
                //                                    renderer: function (value, meta, record) {
                //                                        meta.tdStyle = 'color:red;';
                //                                        return Ext.util.Format.number(value, '0,000.0');
                //                                    }
                //                                },
                //                                {
                //                                    xtype: 'numbercolumn',
                //                                    align: 'end',
                //                                    dataIndex: 'NEED_QUNTINITY',
                //                                    width: 80,
                //                                    format: '0,000.0',
                //                                    text: replaceLocale('소요량')
                //                                },
                //                                {
                //                                    xtype: 'numbercolumn',
                //                                    align: 'end',
                //                                    dataIndex: 'TOTAL_NEED_QTY',
                //                                    width: 80,
                //                                    format: '0,000.0',
                //                                    text: replaceLocale('총소요량')
                //                                },
                //                                {
                //                                    xtype: 'numbercolumn',
                //                                    align: 'end',
                //                                    dataIndex: 'LACK_QTY',
                //                                    width: 80,
                //                                    format: '0,000.0',
                //                                    text: replaceLocale('과부족량'),
                //                                    renderer: function (value, meta, record) {
                //                                        meta.tdStyle = 'color:red;';
                //                                        return Ext.util.Format.number(value, '0,000.0');
                //                                    }
                //                                },
                //                                {
                //                                    xtype: 'numbercolumn',
                //                                    align: 'end',
                //                                    dataIndex: 'ORDER_QTY',
                //                                    width: 95,
                //                                    format: '0,000.0',
                //                                    text: '<font color="#FF006C">*</font>' + replaceLocale('구매요청량'),
                //                                    cls: 'editColumnCls',
                //                                    editor: {
                //                                        xtype: 'numberfield',
                //                                        fieldStyle: 'text-align:right;',
                //                                        decimalPrecision: 1,
                //                                        minValue: 0.1,
                //                                        selectOnFocus: true,
                //                                        hideTrigger: true,
                //                                        keyNavEnabled: false,
                //                                        mouseWheelEnabled: false
                //                                    },
                //                                    sortable: false
                //                                },
                //                                {
                //                                    xtype: 'numbercolumn',
                //                                    align: 'end',
                //                                    dataIndex: 'KI_ORDER_QTY',
                //                                    width: 80,
                //                                    format: '0,000.0',
                //                                    text: replaceLocale('기구매<br>요청량'),
                //                                    renderer: function (value, meta, record) {
                //                                        meta.tdStyle = 'color:blue;';
                //                                        return Ext.util.Format.number(value, '0,000.0');
                //                                    },
                //                                    sortable: false
                //                                },
                //                                {
                //                                    xtype: 'datecolumn',
                //                                    dataIndex: 'OUT_DATE',
                //                                    format: 'Y-m-d',
                //                                    width: 95,
                //                                    text: '<font color="#FF006C">*</font>' + replaceLocale('요청납기일'),
                //                                    cls: 'editColumnCls',
                //                                    editor: {
                //                                        xtype: 'datefield',
                //                                        format: 'Ymd',
                //                                        selectOnFocus: true,
                //                                        allowBlank: false
                //                                    },
                //                                    sortable: false
                //                                },
                //                                {
                //                                    xtype: 'gridcolumn',
                //                                    dataIndex: 'USE_NAME',
                //                                    width: 80,
                //                                    align: 'center',
                //                                    text: '<font color="#FF006C">*</font>' + replaceLocale('사용용도'),
                //                                    cls: 'editColumnCls'
                //                                },
              ],
            },
          ],
        },
        {
          xtype: 'form',
          title: replaceLocale('자재구매요청 등록'),
          itemId: 'form_Main02',
          flex: 1,
          layout: 'fit',
          hidden: true,
          items: [
            {
              xtype: 'grid',
              itemId: 'grid_REG',
              ui: 'light',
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
                  fieldLabel: replaceLocale('구매요청번호'),
                  name: 'PURCHASE_REQ_NO',
                  hidden: true,
                },
                {
                  xtype: 'textfield',
                  itemId: 'tf_OUT_BASE_NAME',
                  name: 'OUT_BASE_NAME',
                  fieldLabel: replaceLocale('구매요청자'),
                  editable: false,
                  fieldStyle: 'background-color:#eee;',
                  beforeLabelTextTpl: [
                    '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>',
                  ],
                  cls: 'editColumnCls',
                },
                {
                  xtype: 'datefield',
                  name: 'OUT_DATE',
                  fieldLabel: replaceLocale('구매요청일'),
                  value: new Date(),
                  beforeLabelTextTpl: [
                    '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>',
                  ],
                  editable: false,
                  fieldStyle: 'background-color:#eee;',
                  format: 'Y-m-d',
                  cls: 'editColumnCls',
                },
                {
                  xtype: 'displayfield',
                  value:
                    '<span style="color:red;"><i class="fa fa-info-circle" aria-hidden="true"></i> 구매요청 "삭제"는 자재구매요청 처리내역탭에서 할 수 있습니다.</span>',
                  margin: '0 0 -8 0',
                },
                '->',
                {
                  xtype: 'button',
                  itemId: 'btn_AddMaterial',
                  text: replaceLocale('품목추가'),
                  ui: 'btnCls_other2',
                },
                {
                  xtype: 'button',
                  itemId: 'btnJumpOutput',
                  margin: '0 140 1 0',
                  text: replaceLocale('자재출고의뢰이동'),
                  hidden: true,
                },
                {
                  xtype: 'textfield',
                  itemId: 'tf_Search',
                  fieldLabel: replaceLocale('문자열검색'),
                  flex: 2,
                  checkChangeBuffer: 300,
                  enableKeyEvents: true,
                  triggers: {
                    clear: {
                      cls: 'x-form-clear-trigger',
                      handler: 'onClearTriggerClick',
                      hidden: true,
                    },
                  },
                  hidden: true,
                },
              ],
              columns: [
                {
                  xtype: 'rownumberer',
                  align: 'center',
                  dataIndex: 'string',
                  locked: true,
                  summaryType: 'sum',
                  summaryRenderer: function (value, summaryData, dataIndex) {
                    return '합계';
                  },
                },
                {
                  xtype: 'checkcolumn',
                  width: 50,
                  dataIndex: 'EMERGENCY_FLAG',
                  align: 'center',
                  headerCheckbox: false,
                  text: replaceLocale('긴급<br>구분'),
                  menuDisabled: 'false',
                  sortable: 'false',
                  locked: true,
                  listeners: {
                    headercheckchange: function (column, checked, e, eOpts) {
                      var grid = column.up('grid');
                      var store = grid.getStore();

                      store.each(function (record) {
                        if (record.get('PURCHASE_QTY') > 0) {
                          record.set('EMERGENCY_FLAG', false);
                        } else {
                          record.set('EMERGENCY_FLAG', checked);
                        }
                      });
                    },
                  },
                  renderer: function (value, meta, record, row, col) {
                    if (record.get('PURCHASE_QTY') > 0) {
                      meta.tdCls = 'x-item-disabled';
                    }
                    return new Ext.ux.CheckColumn().renderer(value);
                  },
                },
                {
                  xtype: 'checkcolumn',
                  width: 30,
                  dataIndex: 'SELECT',
                  align: 'center',
                  headerCheckbox: true,
                  text: replaceLocale('선택'),
                  locked: true,
                  hidden: true,
                },
                {
                  xtype: 'gridcolumn',
                  dataIndex: 'MATERIAL_FLAG_NAME',
                  text: replaceLocale('품목<br>계정'),
                  width: 50,
                  locked: true,
                },
                {
                  xtype: 'gridcolumn',
                  dataIndex: 'MATERIAL_CODE',
                  align: 'center',
                  text: replaceLocale('품목코드'),
                  locked: true,
                },
                {
                  xtype: 'gridcolumn',
                  dataIndex: 'MATERIAL_NAME',
                  text: replaceLocale('품목명'),
                  locked: true,
                },
                {
                  dataIndex: 'MATERIAL_SPEC',
                  text: replaceLocale('규격'),
                  locked: true,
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
                  dataIndex: 'UNIT_NAME',
                  text: replaceLocale('단위'),
                },
                {
                  xtype: 'gridcolumn',
                  dataIndex: 'ESTIMATE_COMPANY',
                  text: replaceLocale('견적업체'),
                  editor: {
                    xtype: 'textfield',
                    selectOnFocus: true,
                  },
                },
                {
                  xtype: 'numbercolumn',
                  align: 'end',
                  dataIndex: 'SAVE_TIME_STOCK_QTY',
                  text: replaceLocale('재고수량<br>(의뢰시점)'),
                },
                {
                  xtype: 'gridcolumn',
                  width: 70,
                  dataIndex: 'LEAD_TIME',
                  align: 'end',
                  text: replaceLocale('구매<br>소요일'),
                },
                {
                  xtype: 'numbercolumn',
                  dataIndex: 'REQ_QTY',
                  align: 'end',
                  text:
                    '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>' +
                    replaceLocale('요청수량'),
                  editor: {
                    xtype: 'numberfield',
                  },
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
                  xtype: 'datecolumn',
                  dataIndex: 'DELIVERY_DATE',
                  format: 'Y-m-d',
                  width: 90,
                  align: 'center',
                  text:
                    '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>' +
                    replaceLocale('요청납기일'),
                  editor: {
                    xtype: 'datefield',
                    format: 'Y-m-d',
                    selectOnFocus: true,
                    renderer: function (value) {
                      if (value.replace(/\s/g, '') != '') {
                        value =
                          value.substring(0, 4) +
                          '-' +
                          value.substring(4, 6) +
                          '-' +
                          value.substring(6, 8);
                      }
                      return value;
                    },
                  },
                },
                {
                  xtype: 'gridcolumn',
                  dataIndex: 'USE_NAME',
                  width: 60,
                  align: 'left',
                  text:
                    '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>' +
                    replaceLocale('사용<br>용도'),
                  editor: {
                    xtype: 'textfield',
                    itemId: 'col_useName',
                    editable: false,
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
                  text: replaceLocale('사용용도코드'),
                  hidden: true,
                },
                {
                  xtype: 'gridcolumn',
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
                  width: gColdWidth_Qty,
                  align: 'end',
                  dataIndex: 'PURCHASE_QTY',
                  text: replaceLocale('확정수량'),
                  editor: {
                    xtype: 'numberfield',
                  },
                },
                {
                  xtype: 'checkcolumn',
                  width: 40,
                  dataIndex: 'CHECK_FLAG',
                  align: 'center',
                  headerCheckbox: true,
                  text: replaceLocale('삭제'),
                  listeners: {
                    headercheckchange: function (column, checked, e, eOpts) {
                      var grid = column.up('grid');
                      var store = grid.getStore();

                      store.each(function (record) {
                        if (record.get('PURCHASE_QTY') > 0) {
                          record.set('CHECK_FLAG', false);
                        } else {
                          record.set('CHECK_FLAG', checked);
                        }
                      });
                    },
                  },
                  renderer: function (value, meta, record, row, col) {
                    if (record.get('PURCHASE_QTY') > 0) {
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
          title: replaceLocale('자재구매요청 처리내역'),
          flex: 1,
          hidden: true,
          // bind: {
          //     store: '{gridStore_REQ}'
          // },
          selModel: 'cellmodel',
          columnLines: true,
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
              dataIndex: 'PURCHASE_REQ_NO',
              width: 100,
              text: replaceLocale('구매요청번호'),
            },
            {
              xtype: 'datecolumn',
              format: 'Y-m-d',
              dataIndex: 'REG_DATE',
              width: 90,
              text: replaceLocale('구매요청일'),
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
              text: replaceLocale('요청부서'),
            },
            {
              xtype: 'datecolumn',
              dataIndex: 'OUT_DATE',
              text: replaceLocale('요청납기일'),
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
	          xtype: 'checkcolumn',
	          text: replaceLocale('K/D'),
	          width: 70,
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
	              meta.tdStyle = 'background-color:red;color:#fff;';
	            } else if (value == '설정됨') {
	              meta.tdStyle = 'background-color: #03CF5D;color:#fff;';
	            }
	            return value;
	          },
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
              width: 80,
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
              xtype: 'numbercolumn',
              align: 'end',
              dataIndex: 'OUTPUT_QTY',
              format: '0,000.0',
              width: 80,
              text: replaceLocale('발주량'),
              renderer: function (value, summaryData, dataIndex, metaData) {
                return value > 0
                  ? Ext.util.Format.number(value, '0,000.0')
                  : '';
              },
            },
            {
              xtype: 'numbercolumn',
              align: 'end',
              dataIndex: 'INPUT_QTY',
              format: '0,000.0',
              width: 80,
              text: replaceLocale('입고량'),
              renderer: function (value, summaryData, dataIndex, metaData) {
                return value > 0
                  ? Ext.util.Format.number(value, '0,000.0')
                  : '';
              },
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
