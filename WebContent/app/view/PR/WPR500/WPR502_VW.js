/***************************************************************************
 * 프로그램명 : 생산관리 > 생산실적관리 > 생산실적등록  
 * 파  일  명 : WPR501_VW.js
 * 작  성  자 : 손다연
 * 작  성  일 : 2020.01.02
 * 수정이력 
 *    1. 2020.01.02
 *       - 수정자   : 손다연
 *       - 수정내역 : 

 * 설      명 : 생산실적등록 view
 ***************************************************************************/
Ext.define('iPlusERP.view.PR.WPR500.WPR502_VW', {
  extend: 'Ext.panel.Panel',
  xtype: 'WPR502_VW',

  controller: 'WPR502',
  viewModel: {
    type: 'WPR502',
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
                  text: replaceLocale('계획일'),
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
                  text: replaceLocale('완료일'),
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
                        value: Ext.Date.add(new Date(), Ext.Date.MONTH, -1),
                        width: 130,
                        padding: '5 0',
                      },
                      {
                        xtype: 'datefield',
                        itemId: 'df_Search02_ToDate',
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
                        autoEl: {
                          'data-qtip': '거래처통합검색',
                        },
                        enableKeyEvents: true,
                      },
                      {
                        xtype: 'textfield',
                        itemId: 'serchSaleCustName',
                        emptyText: replaceLocale('품목통합검색'),
                        autoEl: {
                          'data-qtip': '품목통합검색',
                        },
                        enableKeyEvents: true,
                      },
                      { xtype: 'menuseparator' },
                      {
                        xtype: 'textfield',
                        itemId: 'serchOrderNo',
                        emptyText: replaceLocale('수주번호'),
                        autoEl: {
                          'data-qtip': '수주번호',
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
                  menu: {
                    plain: true,
                    defaults: {
                      padding: '5 0 0 0',
                    },
                    items: [
                      {
                        xtype: 'tagfield',
                        itemId: 'cboPlant',
                        emptyText: replaceLocale('사업부'),
                        inputAttrTpl: '사업부',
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
                        xtype: 'combobox',
                        itemId: 'cboWorkCenter',
                        emptyText: replaceLocale('공정'),
                        autoEl: {
                          'data-qtip': '공정',
                        },
                        queryMode: 'local',
                        displayField: 'CODE_NAME',
                        valueField: 'CODE_ID',
                        bind: {
                          store: '{cboStore_WorkCenter}',
                        },
                        forceSelection: true,
                      },
                      {
                        xtype: 'combobox',
                        itemId: 'cboStateGbn',
                        emptyText: replaceLocale('상태구분'),
                        autoEl: {
                          'data-qtip': '상태구분',
                        },
                        queryMode: 'local',
                        displayField: 'CODE_NAME',
                        valueField: 'CODE_ID',
                        bind: {
                          store: '{cboStore_StateGbn}',
                        },
                        forceSelection: true,
                        value: '3',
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
      itemId: 'grid_01',
      flex: 1,
      title: replaceLocale('생산계획vs실적[공정별]'),
      columnLines: true,
      bind: {
        store: '{gridStore_01}',
      },
      selModel: 'cellmodel',
      columnLines: true,
      stateful: true,
      stateId:
        'WPR502_grid_01_V1' + window.sessionStorage.getItem('loginFlagUser'),
      columns: [
        {
          xtype: 'rownumberer',
        },
        {
          xtype: 'gridcolumn',
          dataIndex: 'ORDER_NO',
          text: replaceLocale('수주번호'),
          align: 'center',
          width: 120
        },
        {
          xtype: 'gridcolumn',
          dataIndex: 'CUSTOMER_NAME',
          text: replaceLocale('거래처'),
          width: 120
        },
        {
          xtype: 'gridcolumn',
          dataIndex: 'ITEM_CODE',
          text: replaceLocale('품목코드'),
          align: 'center',
          width: 90
        },
        {
          xtype: 'gridcolumn',
          dataIndex: 'ITEM_NAME',
          text: replaceLocale('품목명'),
          width: 120
        },
        {
          xtype: 'gridcolumn',
          dataIndex: 'MATERIAL_SPEC',
          text: replaceLocale('규격'),
          width: 100
        },
        {
          xtype: 'numbercolumn',
          dataIndex: 'ORDER_QTY',
          text: replaceLocale('수주량'),
          align: 'end',
          width: 80,
          format: '0,000.0'
        },
        
        {
          xtype: 'gridcolumn',
          dataIndex: 'STATE_GBN',
          text: replaceLocale('상태<br>구분'),
          align: 'center',
          width: 50,
          renderer: function (value, meta) {
            // 0:작업전/ 1:진행중 / 2:완료
            if (value == '0') {
              //meta.tdStyle = 'background-color:red;color:#fff;';
              return '작업전';
            } else if (value == '1') {
              meta.tdStyle = 'background-color: #3867E8;color:#fff;';
              return '진행중';
            } else if (value == '2') {
              meta.tdStyle = 'background-color: #03CF5D;color:#fff;';
              return '완료';
            } else {
              return '';
            }
          },
        },
        {
          xtype: 'datecolumn',
          dataIndex: 'PROD_DATE',
          text: replaceLocale('작업지시일'),
          width: 90,
          format: 'Y-m-d',
        },
        {
          xtype: 'gridcolumn',
          dataIndex: 'WORK_NAME',
          text: replaceLocale('공정명'),
          width: 100,
        },
		{
          xtype: 'gridcolumn',
          text: '공정품목정보',
          align: 'center',
          columns: [
            {
              xtype: 'gridcolumn',
              dataIndex: 'PROD_ITEM_CODE',
              text: replaceLocale('품목코드'),
              width: 80,
              align: 'center',
            },
            {
              xtype: 'gridcolumn',
              dataIndex: 'PROD_ITEM_NAME',
              width: 150,
              text: replaceLocale('품목명'),
            },
            {
              xtype: 'gridcolumn',
              dataIndex: 'PROD_ITEM_SPEC',
			  width: 100,
              text: replaceLocale('품목규격'),
            },
          ],
        },
        {
          xtype: 'gridcolumn',
          dataIndex: 'FINAL_WORK_GBN',
          text: replaceLocale('최종<br>여부'),
          align: 'center',
          width: 50,
          renderer: function (value, meta) {
            // 0: 일반 / 1: 최종
            if (value == '0') {
              return '';
            } else if (value == '1') {
              meta.tdStyle = 'background-color: #03CF5D;color:#fff;';
              return '최종';
            }
          },
        },
		{
          xtype: 'numbercolumn',
          dataIndex: 'WORK_QTY',
          text: replaceLocale('작업지시량'),
          align: 'end',
          width: 90,
          format: '0,000.0'
        },
		{
          xtype: 'numbercolumn',
          dataIndex: 'PROD_RSLT_QTY',
          text: replaceLocale('생산량'),
          align: 'end',
          width: 80,
          format: '0,000.0',
          renderer: 'onRenderer_number',
        },
        {
          xtype: 'numbercolumn',
          dataIndex: 'GOOD_QTY',
          text: replaceLocale('합격량'),
          align: 'end',
          width: 80,
          format: '0,000.0',
          renderer: 'onRenderer_number',
        },
        {
          xtype: 'numbercolumn',
          dataIndex: 'BAD_QTY',
          text: replaceLocale('불량량'),
          align: 'end',
          width: 60,
          format: '0,000.0',
          renderer: function (
            value,
            metaData,
            record,
            rowIdx,
            colIdx,
            store,
            view
          ) {
            metaData.style = 'color:#FF0000;';

            return value
              ? Math.round(value)
                  .toFixed(1)
                  .toString()
                  .replace(/\B(?=(\d{3})+(?!\d))/g, ',')
              : '';
          },
        },
        {
          xtype: 'numbercolumn',
          dataIndex: 'REST_QTY',
          text: replaceLocale('잔량'),
          align: 'end',
          width: 80,
          format: '0,000.0',
          renderer: 'onRenderer_number',
        },
		{
          xtype: 'numbercolumn',
          dataIndex: 'PROD_RATIO',
          text: replaceLocale('진척율<br>(%)'),
          align: 'end',
          width: 90,
          format: '0,000',
          renderer: 'onRenderer_number',
        },
        {
          xtype: 'numbercolumn',
          dataIndex: 'QC_RATIO',
          text: replaceLocale('불량율<br>(%)'),
          align: 'end',
          width: 90,
          format: '0,000',
          renderer: 'onRenderer_number',
        },
        
        {
          xtype: 'gridcolumn',
          text: replaceLocale('작업시간'),
          columns: [
            {
              xtype: 'datecolumn',
              dataIndex: 'PROD_STIME',
              text: replaceLocale('시작시간'),
              minWidth: 150,
              format: 'Y-m-d H:i',
            },
            {
              xtype: 'datecolumn',
              dataIndex: 'PROD_ETIME',
              text: replaceLocale('종료시간'),
              minWidth: 150,
              format: 'Y-m-d H:i',
            },
          ],
        },
      ],
    },
  ],
});
