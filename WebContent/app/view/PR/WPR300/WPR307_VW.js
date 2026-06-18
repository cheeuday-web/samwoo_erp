/***************************************************************************
 * 프로그램명 : 생산관리 > 생산계획관리 > BOM 자재출고의뢰
 * 파  일  명 : WPR307_VW
 * 작  성  자 : 김유진
 * 작  성  일 : 2023.08.02
 * 테  이  블 :
 * 참조 테이블:
 *
 * 설      명 : BOM 자재출고의뢰 view
 ***************************************************************************/
Ext.define('iPlusERP.view.PR.WPR100.WPR307_VW', {
  extend: 'Ext.panel.Panel',
  xtype: 'WPR307_VW',

  controller: 'WPR307',
  viewModel: {
    type: 'WPR307',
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
                        value: ['1', '2', '3'],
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
      title: replaceLocale(''),
      flex: 1,
      bind: {
        store: '{gridStore_Order}',
      },
      selModel: 'cellmodel',
      columnLines: true,
      stateful: true,
      stateId:
        'WPR307_grid_Order_V1' + window.sessionStorage.getItem('loginFlagUser'),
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
            metaData.style = 'border-bottom:2px solid #32404E;color:#32404E';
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
          xtype: 'checkcolumn',
          dataIndex: 'BOM_FLAG',
          text: replaceLocale('표준<br>BOM'),
          align: 'center',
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
          dataIndex: 'CONFIRM_BOM_FLAG',
          text: replaceLocale('제조<br>BOM'),
          align: 'center',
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
          align: 'center',
          dataIndex: 'ORDER_NO',
          width: 110,
          text: replaceLocale('수주번호'),
        },

        {
          align: 'center',
          dataIndex: 'PROD_STATUS',
          text: replaceLocale('생산</br>상태'),
          width: 60,
          renderer: function (value, meta, record) {
            if (value == '0' || value == '') {
              // 작업전
              meta.tdStyle = 'background-color: #32404E;color:#fff;';
              value = '작업전';
            } else if (value == '1') {
              // 진행
              meta.tdStyle = 'background-color: #3867E8;color:#fff;';
              value = '진행';
            } else if (value == '2') {
              // 완료
              meta.tdStyle = 'background-color: #03CF5D;color:#fff;';
              value = '완료';
            } else if (value == '3') {
              // 작업전
              meta.tdStyle = 'background-color: #32404E;color:#fff;';
              value = '취소';
            }
            return value;
          },
        },
        {
          align: 'center',
          dataIndex: 'ORDER_GEN_GBN',
          width: 60,
          text: replaceLocale('구분1'),
        },
        {
          align: 'center',
          dataIndex: 'ORDER_GBN_NAME',
          width: 60,
          text: replaceLocale('구분2'),
        },
        {
          align: 'center',
          dataIndex: 'STATUS_GBN',
          text: replaceLocale('상태'),
          width: 50,
          renderer: function (value, meta, record) {
            if (value == '0') {
              // 진행
              meta.tdStyle = 'background-color: #3867E8;color:#fff;';
              value = '미정';
            } else if (value == '1') {
              // 종결
              meta.tdStyle = 'background-color: #03CF5D;color:#fff;';
              value = '확정';
            } else if (value == '2') {
              meta.tdStyle = 'background-color:red;color:#fff;';
              value = '취소';
            }
            return value;
          },
        },
        {
          xtype: 'datecolumn',
          dataIndex: 'ORDER_DATE',
          text: replaceLocale('수주일'),
        },
        {
          align: 'center',
          dataIndex: 'CUST_ORDER_NO',
          width: 110,
          text: replaceLocale('고객발주번호'),
        },

        {
          dataIndex: 'CUSTOMER_NAME',
          width: 120,
          text: replaceLocale('거래처'),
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
          align: 'center',
          dataIndex: 'ORDER_UNIT_NAME',
          width: 50,
          text: replaceLocale('단위'),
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
              //meta.tdStyle = 'border:1px solid red;color:red;';
            } else if (value == '설정됨') {
              meta.tdStyle =
                'background-color:#03CF5D;border:1px solid #03CF5D;color:#fff;';
            }
            return value;
          },
        },
        {
          xtype: 'datecolumn',
          dataIndex: 'DELIVERY_DATE',
          text: replaceLocale('납기일'),
          renderer: function (value, meta, record) {
            if (record.get('DELIVERY_DATE') < value) {
              meta.tdStyle = 'border:1px solid red;color:red;';
            }
            return Ext.util.Format.date(value, 'Y/m/d');
          },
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
          dataIndex: 'NOW_QTY1',
          width: 80,
          format: '0,000.0',
          text: replaceLocale('현재고량<br>(CNT)'),
          renderer: function (value, meta, record) {
            meta.tdStyle = 'color:#3867E8;';
            return Ext.util.Format.number(value, '0,000.0');
          },
        },
        {
          xtype: 'numbercolumn',
          align: 'end',
          dataIndex: 'NOW_QTY2',
          width: 80,
          format: '0,000.0',
          text: replaceLocale('현재고량<br>(CA)'),
          renderer: function (value, meta, record) {
            meta.tdStyle = 'color:#3867E8;';
            return Ext.util.Format.number(value, '0,000.0');
          },
        },
        {
          xtype: 'numbercolumn',
          dataIndex: 'PROD_PLAN_QTY',
          format: '0,000',
          text: replaceLocale('생산계획량'),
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
          xtype: 'datecolumn',
          dataIndex: 'DIRECT_START_DATE',
          text: replaceLocale('작업지시일<br>(계획)'),
        },
        {
          xtype: 'datecolumn',
          dataIndex: 'DIRECT_END_DATE',
          text: replaceLocale('작업종료일<br>(계획)'),
        },
        {
          align: 'center',
          dataIndex: 'CHANGE_CNT',
          width: 50,
          text: replaceLocale('차수'),
        },
        {
          align: 'center',
          dataIndex: 'BASE_NAME',
          width: 80,
          text: replaceLocale('영업담당자'),
        },
        {
          align: 'center',
          dataIndex: 'WAREHOUSE_NAME',
          width: 100,
          text: replaceLocale('창고'),
        },
        {
          width: 150,
          dataIndex: 'BIGO',
          text: replaceLocale('주문개요'),
        },
        {
          width: 150,
          dataIndex: 'BOX_METHOD',
          text: replaceLocale('포장방법'),
        },
        {
          width: 150,
          dataIndex: 'REMARK',
          text: replaceLocale('비고'),
        },
        {
          dataIndex: 'PLANT_NAME',
          width: 80,
          text: replaceLocale('사업장'),
        },
        {
          dataIndex: 'SALE_OVERSEA_NAME',
          width: 80,
          text: replaceLocale('국내수출'),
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
          title: replaceLocale('CA사업부 자재이관 출고의뢰등록'),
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
                  xtype: 'container',
                  layout: {
                    type: 'vbox',
                    align: 'stretch',
                  },
                  flex: 1,
                  defaults: {
                    margin: '0 0 2 0',
                  },
                  items: [
                    {
                      xtype: 'container',
                      layout: 'hbox',
                      items: [
                        {
                          xtype: 'textfield',
                          fieldLabel: replaceLocale('출고의뢰번호'),
                          name: 'OUTPUT_REQ_NO',
                          labelAlign: 'right',
                          labelWidth: 90,
                          flex: 0.7,
                          margin: '0 10 0 0',
                        },
                        {
                          xtype: 'datefield',
                          itemId: 'tf_Outdate',
                          name: 'OUT_DATE',
                          fieldLabel: replaceLocale('출고의뢰일'),
                          value: new Date(),
                          beforeLabelTextTpl: [
                            '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>',
                          ],
                          format: 'Y-m-d',
                          labelAlign: 'right',
                          labelWidth: 90,
                          flex: 0.7,
                          margin: '0 10 0 0',
                        },
                        {
                          xtype: 'displayfield',
                          value:
                            '<span style="color:red;"><i class="fa fa-info-circle" aria-hidden="true"></i> 출고의뢰 "삭제"는 자재출고의뢰 처리내역탭에서 할 수 있습니다.</span>',
                          margin: '0 0 -8 0',
                          flex: 1.5,
                        },
                        { xtype: 'tbfill' },
                        {
                          xtype: 'textfield',
                          itemId: 'tf_Search',
                          fieldLabel: replaceLocale('문자열검색'),
                          flex: 1,
                          checkChangeBuffer: 300,
                          enableKeyEvents: true,
                          labelAlign: 'right',
                          labelWidth: 90,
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
                    {
                      xtype: 'container',
                      layout: 'hbox',
                      items: [
                        {
                          xtype: 'datefield',
                          itemId: 'df_OutDate',
                          fieldLabel: replaceLocale('불츨요청일'),
                          labelAlign: 'right',
                          labelWidth: 90,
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
						  value : 'P00015',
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
                      ],
                    },
                  ],
                },
              ],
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
                  dataIndex: 'BOM_VIEW_SEQ',
                  text: replaceLocale('행번'),
                  width: 50,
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
                    beforecheckchange: function ( checkcolumn,  rowIndex,    checked,   record ) {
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
                  dataIndex: 'MAT_CODE',
                  text: replaceLocale('품목코드'),
                  renderer: 'onRenderer_Search',
                  width: 80,
                },
                {
                  xtype: 'gridcolumn',
                  dataIndex: 'MATERIAL_NAME',
                  text: replaceLocale('품목명'),
                  width: 150,
                },
                {
                  xtype: 'gridcolumn',
                  dataIndex: 'MATERIAL_SPEC',
                  text: replaceLocale('규격'),
                  width: 150,
                },
                {
                  xtype: 'gridcolumn',
                  dataIndex: 'MANUFACTORY',
                  text: replaceLocale('제조사'),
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
                  align: 'center',
                  dataIndex: 'LEVEL_NAME',
                  text: replaceLocale('등급'),
                  width: 70,
                },
                {
                  xtype: 'gridcolumn',
                  align: 'center',
                  dataIndex: 'UNIT_NAME',
                  text: replaceLocale('단위'),
                  width: 50,
                },
                {
                  xtype: 'numbercolumn',
                  align: 'end',
                  dataIndex: 'LEAD_TIME',
                  width: 90,
                  text: replaceLocale('구매소요일'),
                },
                {
                  xtype: 'numbercolumn',
                  align: 'end',
                  dataIndex: 'BOM_QTY',
                  width: 80,
                  format: '0,000.0',
                  text: replaceLocale('단위소요량'),
                },
                {
                  xtype: 'numbercolumn',
                  align: 'end',
                  dataIndex: 'MAT_REQ_QTY',
                  width: 80,
                  format: '0,000.0',
                  text: replaceLocale('총소요량'),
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
                  dataIndex: 'OUTPUT_QTY',
                  width: 80,
                  format: '0,000.0',
                  editable: null,
                  readOnly: true,
                  text: replaceLocale('기출고<br>의뢰량'),
                  renderer: function (value, meta, record) {
                    meta.tdStyle = 'color:#3867E8;';
                    return Ext.util.Format.number(value, '0,000.0');
                  },
                },
                {
                  xtype: 'numbercolumn',
                  align: 'end',
                  dataIndex: 'NOW_QTY1',
                  width: 80,
                  editable: null,
                  readOnly: true,
                  format: '0,000.0',
                  text: replaceLocale('현재고량<br>(CNT)'),
                  renderer: function (value, meta, record) {
                    meta.tdStyle = 'color:#3867E8;';
                    return Ext.util.Format.number(value, '0,000.0');
                  },
                },
                {
                  xtype: 'numbercolumn',
                  align: 'end',
                  dataIndex: 'NOW_QTY2',
                  width: 80,
                  editable: null,
                  readOnly: true,
                  format: '0,000.0',
                  text: replaceLocale('현재고량<br>(CA)'),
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
                  },
                },
                {
                  xtype: 'gridcolumn',
                  align: 'center',
                  dataIndex: 'WAREHOUSE_NAME',
                  width: 100,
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
                },
              ],
            },
          ],
        },
        {
          xtype: 'grid',
          itemId: 'grid_REQ',
          title: replaceLocale('CA사업부 자재이관 출고처리내역'),
          flex: 1,
          bind: {
            store: '{gridStore_REQ}',
          },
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
              dataIndex: 'OUTPUT_REQ_NO',
              width: 120,
              text: replaceLocale('출고의뢰번호'),
            },
            {
              xtype: 'datecolumn',
              format: 'Y-m-d',
              dataIndex: 'REG_DATE',
              width: 90,
              text: replaceLocale('출고의뢰일'),
            },
            {
              xtype: 'datecolumn',
              dataIndex: 'OUT_DATE',
              text: replaceLocale('불출요청일'),
            },
            {
              xtype: 'gridcolumn',
              align: 'left',
              dataIndex: 'ORDER_DEPT_NAME',
              width: 90,
              text: replaceLocale('요청부서'),
            },
            {
              xtype: 'gridcolumn',
              align: 'left',
              dataIndex: 'ORDER_EMP_NAME',
              width: 80,
              text: replaceLocale('요청자'),
            },

            {
              xtype: 'gridcolumn',
              dataIndex: 'MAT_CODE',
              text: replaceLocale('품목코드'),
              width: 90,
            },
            {
              xtype: 'gridcolumn',
              dataIndex: 'MATERIAL_NAME',
              text: replaceLocale('품목명'),
              width: 150,
            },
            {
              xtype: 'gridcolumn',
              dataIndex: 'MATERIAL_SPEC',
              text: replaceLocale('규격'),
              width: 150,
            },
            {
              xtype: 'gridcolumn',
              dataIndex: 'MANUFACTORY',
              text: replaceLocale('제조사'),
            },
            {
              xtype: 'gridcolumn',
              dataIndex: 'PART_NO',
              text: replaceLocale('Part No'),
            },
            {
              xtype: 'gridcolumn',
              align: 'center',
              dataIndex: 'MATERIAL_UNIT',
              text: replaceLocale('단위'),
              width: 60,
            },
            {
              xtype: 'numbercolumn',
              align: 'end',
              dataIndex: 'ORDER_QTY',
              format: '0,000.0',
              width: 80,
              text: replaceLocale('요청수량'),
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
              width: 100,
              dataIndex: 'WAREHOUSE_NAME',
              text: replaceLocale('의뢰창고'),
            },
            {
              xtype: 'gridcolumn',
              align: 'left',
              width: 100,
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
              xtype: 'numbercolumn',
              align: 'end',
              dataIndex: 'OUTPUT_QTY',
              format: '0,000.0',
              width: 80,
              text: replaceLocale('출고량'),
            },
            {
              xtype: 'gridcolumn',
              align: 'center',
              width: 70,
              dataIndex: 'REMARK',
              text: replaceLocale('참고사항'),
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
