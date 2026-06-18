/***************************************************************************
 * 프로그램명 : 생산관리 > 생산실적관리 > 생산계획vs실적[공정별 ]
 * 파  일  명 : WPR502_VW.js
 * 작  성  자 : 손다연
 * 작  성  일 : 2019.12.27
 * 수정이력 
 *    1. 2019.12.27
 *       - 수정자   : 손다연
 *       - 수정내역 : 

 * 설      명 : 생산실적현황[공정별]
 ***************************************************************************/
Ext.define('iPlusERP.view.PR.WPR500.WPR501_VW', {
  extend: 'Ext.panel.Panel',
  xtype: 'WPR501_VW',

  controller: 'WPR501_CT',
  viewModel: {
    type: 'WPR501_ST',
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
                        value: new Date(),
                        width: 130,
                        padding: '5 0',
                      },
                      {
                        xtype: 'datefield',
                        itemId: 'df_Search02_ToDate',
                        emptyText: 'To',
                        value: Ext.Date.add(new Date(), Ext.Date.MONTH, 6),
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
                        itemId: 'SearchItem',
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
                        xtype: 'combobox',
                        itemId: 'cboState',
                        emptyText: replaceLocale('진행상태'),
                        autoEl: {
                          'data-qtip': '진행상태',
                        },
                        queryMode: 'local',
                        displayField: 'CODE_NAME',
                        valueField: 'CODE_ID',
                        bind: {
                          store: '{storeCombo_StateGbn}',
                        },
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
      bind: {
        store: '{gridStore_01}',
      },
      selModel: 'cellmodel',
      columnLines: true,
      stateful: true,
      stateId:
        'WPR501_grid_01_V1' + window.sessionStorage.getItem('loginFlagUser'),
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
          xtype: 'gridcolumn',
          dataIndex: 'ORDER_STATUS',
          text: replaceLocale('수주</br>상태'),
          align: 'center',
          width: 60,
          locked: true,
          renderer: function (value, meta, record) {
            if (value == '01') {
              // 진행
              meta.tdStyle = 'background-color: #3867E8;color:#fff;';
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
        },
        {
          xtype: 'gridcolumn',
          dataIndex: 'PROD_STATUS',
          text: replaceLocale('생산</br>상태'),
          align: 'center',
          width: 60,
          locked: true,
          renderer: function (value, meta, record) {
            if (value == '01') {
              meta.tdStyle = 'background-color: red;color:#fff;';
              value = '작업전';
            } else if (value == '02') {
              // 진행
              meta.tdStyle = 'background-color:#3867E8;color:#fff;';
              value = '작업중';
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
          dataIndex: 'M_ORDER_NO',
          text: replaceLocale('수주번호'),
          align: 'center',
          width: 120,
          locked: true,
          renderer: function (value, meta, record) {
            meta.tdCls = 'fontImpotantCls';
            return value;
          },
        },
        {
          xtype: 'gridcolumn',
          dataIndex: 'M_SALE_CHARGE_NAME',
          text: replaceLocale('영업담당자'),
          align: 'center',
          width: 100,
        },
        {
          xtype: 'datecolumn',
          dataIndex: 'M_ORDER_DATE',
          text: replaceLocale('수주일'),
          width: 90,
          format: 'Y-m-d',
        },
        {
          xtype: 'gridcolumn',
          dataIndex: 'M_CUSTOMER_NAME',
          text: replaceLocale('수주처'),
          width: 120,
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
          dataIndex: 'ORDER_UNIT_NAME',
          text: replaceLocale('단위'),
          align: 'center',
          width: 50,
        },
        {
          xtype: 'checkcolumn',
          text: replaceLocale('K/D'),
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
              //meta.tdStyle = 'background-color: red;color:#fff;';
            } else if (value == '설정됨') {
              meta.tdStyle = 'background-color: #03CF5D;color:#fff;';
            }
            return value;
          },
        },
        {
          xtype: 'numbercolumn',
          dataIndex: 'ORDER_UNIT_QTY',
          text: replaceLocale('수주량'),
          align: 'end',
          width: 80,
          format: '0,000.0',
          summaryType: 'sum',
          summaryRenderer: function (value, summaryData, dataIndex, metaData) {
            if (value > 0) {
              metaData.style = 'border-bottom:2px solid #32404E;color:#32404E';
              return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
            }
          },
        },
        {
          xtype: 'datecolumn',
          dataIndex: 'DELIVERY_DATE',
          text: replaceLocale('납기일'),
          width: 90,
          format: 'Y-m-d',
          renderer: function (value, meta, record) {
            if (record.get('DELIVERY_DATE') < value) {
              meta.tdStyle = 'background-color: red;color:#fff;';
            }
            return Ext.util.Format.date(value, 'Y-m-d');
          },
        },
        {
          xtype: 'gridcolumn',
          dataIndex: 'REMARK',
          text: replaceLocale('비고'),
          width: 250,
        },
        {
          xtype: 'datecolumn',
          dataIndex: 'PO_DATE',
          text: replaceLocale('PO일자'),
          align: 'center',
          width: 80,
          format: 'Y-m-d',
        },
        {
          xtype: 'gridcolumn',
          dataIndex: 'PO_NO',
          text: replaceLocale('PO/No'),
          width: 80,
        },
        {
          xtype: 'gridcolumn',
          dataIndex: 'PR',
          text: replaceLocale('PR'),
          width: 80,
        },
        {
          xtype: 'gridcolumn',
          dataIndex: 'CUST_ITEM_CODE',
          text: replaceLocale('업체품목코드'),
          width: 100,
        },
      ],
    },
    {
      xtype: 'panel',
      flex: 2,
      layout: {
        type: 'hbox',
        align: 'stretch',
      },
      items: [
        {
          xtype: 'gridpanel',
          itemId: 'grid_02',
          title: replaceLocale('공정별 실적'),
          flex: 2,
          bind: {
            store: '{gridStore_02}',
          },
          selModel: 'cellmodel',
          columnLines: true,
          plugins: [
            {
              ptype: 'cellediting',
              clicksToEdit: 1,
            },
            {
              ptype: 'gridexporter',
            },
          ],
          tools: [
            {
              xtype: 'button',
              itemId: 'onReg_grid02',
              text: replaceLocale('실적 저장'),
              ui: 'btnCls_other2',
              margin: '0 5 0 0',
            },
          ],
          columns: [
            {
              xtype: 'rownumberer',
			  locked: true,
            },
            {
              xtype: 'gridcolumn',
              dataIndex: 'TPR601_EXISTS_FLAG',
              text: replaceLocale('등록<br>여부'),
              align: 'center',
              width: 60,
			  locked: true,
              renderer: function (value, meta, record) {
                if (value == '1') {
                  // 진행
                  meta.tdStyle = 'background-color:#3867E8;color:#fff;';
                  value = '등록';
                } else if (value == '0') {
                  meta.tdStyle = 'background-color:red;color:#fff;';
                  value = '미등록';
                }

                return value;
              },
            },
            {
              xtype: 'actioncolumn',
              text: replaceLocale('추가'),
			  width: 50,
              align: 'center',
              autoSizeColumn: true,
			  locked: true,
              items: [
                {
                  iconCls: 'x-far fa-plus-square',
                  handler: 'onCopyRow_02',
                },
              ],
            },
            {
              xtype: 'gridcolumn',
              dataIndex: 'WORK_NAME',
              text: replaceLocale('공정'),
			  locked: true,
              width: 70,
            },
            {
              xtype: 'gridcolumn',
              dataIndex: 'PROD_ITEM_CODE',
              align: 'center',
              text: replaceLocale('공정품목<BR>코드'),
			  locked: true,
              width: 70,
            },
            {
              xtype: 'gridcolumn',
              dataIndex: 'PROD_ITEM_NAME',
              text: replaceLocale('공정품목명'),
              width: 120,
			  locked: true,
            },
            {
              xtype: 'gridcolumn',
              dataIndex: 'PROD_ITEM_SPEC',
              text: replaceLocale('공정품목규격'),
              width: 150,
            },
            {
              xtype: 'gridcolumn',
              text: '작업일',
              align: 'center',
              columns: [
                {
                  xtype: 'datecolumn',
                  dataIndex: 'PROD_SDATE',
                  text:
                    '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>' +
                    replaceLocale('작업일'),
                  width: 90,
                  format: 'Y-m-d',
                  cls: 'editColumnCls',
                  editor: {
                    xtype: 'datefield',
                    format: 'Ymd',
                    selectOnFocus: true,
                    allowBlank: false,
                  },
                },
                {
                  xtype: 'gridcolumn',
                  dataIndex: 'PROD_STIME',
                  text:
                    '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>' +
                    replaceLocale('시작시간'),
                  align: 'center',
                  width: 80,
                  renderer: 'onRenderer_datetime',
                  editor: {
                    xtype: 'textfield',
                  },
                },
                {
                  xtype: 'datecolumn',
                  dataIndex: 'PROD_EDATE',
                  text: replaceLocale('종료일'),
                  width: 90,
                  format: 'Y-m-d',
                  cls: 'editColumnCls',
                  editor: {
                    xtype: 'datefield',
                    format: 'Ymd',
                    selectOnFocus: true,
                    allowBlank: false,
                  },
                },
                {
                  xtype: 'gridcolumn',
                  dataIndex: 'PROD_ETIME',
                  text: replaceLocale('종료시간'),
                  align: 'center',
                  width: 80,
                  renderer: 'onRenderer_datetime',
                  editor: {
                    xtype: 'textfield',
                  },
                },
              ],
            },
            {
              xtype: 'numbercolumn',
              dataIndex: 'WORKDT_QTY',
              text: replaceLocale('지시량'),
			  width: 80,
              format: '0,000.0',
              editor: null,
            },
			{
              xtype: 'numbercolumn',
              dataIndex: 'PRE_PROD_QTY',
              text: replaceLocale('이전<br>생산량'),
			  width: 80,
              format: '0,000.0',
              editor: null,
            },
            {
              xtype: 'numbercolumn',
              dataIndex: 'WORK_QTY',
              text: '<font color="#FF006C">*</font>' + replaceLocale('생산량'),
              format: '0,000.0',
			  width: 80,
              cls: 'editColumnCls',

            },
            {
              xtype: 'numbercolumn',
              dataIndex: 'GOOD_QTY',
              text:
                '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>' +
                replaceLocale('합격량'),
              cls: 'editColumnCls',
              width: 80,
              format: '0,000.0',
              editor: {
                xtype: 'numberfield',
                format: '0,000.0',
                maskRe: /[0-9]/,
                decimalPrecision: 1,
                hideTrigger: true,
                keyNavEnabled: false,
                mouseWheelEnabled: false,
              },
            },
            {
              xtype: 'numbercolumn',
              dataIndex: 'BAD_QTY',
              text:
                '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>' +
                replaceLocale('불량량'),
              cls: 'editColumnCls',
              width: 80,
              format: '0,000.0',
              editor: {
                xtype: 'numberfield',
                format: '0,000.0',
                maskRe: /[0-9]/,
                decimalPrecision: 1,
                hideTrigger: true,
                keyNavEnabled: false,
                mouseWheelEnabled: false,
              },
            },
            /*{
              xtype: 'gridcolumn',
              text: replaceLocale('LOT<br>생성'),
              align: 'center',
              width: 50,
			  hidden : true,
              dataIndex: 'LOT_CREATE',
              renderer: function (value, meta, record) {
                var last_flag = record.get('LAST_FLAG'),
                  lot_cnt = record.get('LOT_CNT');

                if (
                  last_flag == '1' &&
                  record.get('PROD_SEQ') != null &&
                  record.get('PROD_SEQ') != '0'
                ) {
                  if (parseInt(lot_cnt) > 0) {
                    meta.tdStyle =
                      'border:1px solid #3867E8;color:#3867E8;cursor:pointer;';
                    value = '완료';
                  } else {
                    meta.tdStyle =
                      'border:1px solid red;color:red;cursor:pointer;';
                    value = '생성';
                  }
                } else if (value == '0') {
                  value = '';
                }

                return value;
              },
              handler: 'onInsertLotInfo',
            },*/
            {
              xtype: 'gridcolumn',
              dataIndex: 'PROD_WORKER_NAME',
              text: replaceLocale('작업자'),
              align: 'center',
              cls: 'editColumnCls',
              width: 100,
              editor: {
                xtype: 'textfield',
                editable: false,
                triggers: {
                  search: {
                    cls: 'x-form-search-trigger',
                    handler: 'onOpenWindow',
                  },
                },
              },
              renderer: function (value, meta, record) {},
            },
            {
              xtype: 'numbercolumn',
              dataIndex: 'PROD_RATIO',
              text: replaceLocale('공정수율<br>(%)'),
              width: 80,
              format: '0,000.0',
              editor: null,
            },
            {
              xtype: 'gridcolumn',
              dataIndex: 'PROD_REMARK',
              text: replaceLocale('참고사항'),
              cls: 'editColumnCls',
              width: 250,
              editor: {
                xtype: 'textfield',
              },
            },
            {
              xtype: 'gridcolumn',
              text: '검사의뢰',
              align: 'center',
              columns: [
                {
                  xtype: 'actioncolumn',
                  text: replaceLocale('검사의뢰'),
                  style: 'text-align:center;',
                  align: 'center',
                  width: 70,
                  items: [
                    {
                     // iconCls: 'x-fas fa-share-square',
					 getClass: function (v, meta, record) {
			             if (record.get('QC_INSPECT_FLAG') === '3') {	//검사완료
			                 return 'x-fa fa-check-circle text-green';
			             } else if (record.get('QC_INSPECT_FLAG') === '2') { //검사의뢰
			                 return 'x-fa fa-trash';
						 } else if (record.get('QC_INSPECT_FLAG') === '1') { //생산실적
 			                 return 'x-fa fa-paper-plane';
			             } else {
			                 return '0'; //생산실적없음
			             }
			          },
                      handler: 'onInspect_grid02_row',
                    },
                  ],
                },
                {
                  xtype: 'gridcolumn',
                  dataIndex: 'INSPECT_REQ_MAN_NAME',
                  text: replaceLocale('검사의뢰자'),
                  width: 90,
                },
                {
                  xtype: 'datecolumn',
                  dataIndex: 'INSPECT_REQ_DATE',
                  text: replaceLocale('검사의뢰일'),
                  width: 90,
                  format: 'Y-m-d',
                  editor: null,
                },
                {
                  xtype: 'numbercolumn',
                  dataIndex: 'TOT_INSPECT_QTY',
                  text:replaceLocale('검사량'),
                  width: 90,
                  format: '0,000.0',
                  editor: null,
                },
                {
                  xtype: 'numbercolumn',
                  dataIndex: 'REQ_INSPECT_QTY',
                  text:replaceLocale('양품수량'),
                  width: 90,
                  format: '0,000.0',
                  editor: null,
                },
              ],
            },
            {
              xtype: 'numbercolumn',
              dataIndex: 'INPUT_QTY',
              text: replaceLocale('입고량'),
              width: 80,
              format: '0,000.0',
              editor: null,
            },
            {
              xtype: 'gridcolumn',
              dataIndex: 'LAST_UPDATE_USER_NAME',
              text: replaceLocale('최종수정자'),
              width: 90,
            },
            {
              xtype: 'gridcolumn',
              dataIndex: 'LAST_UPDATE_USER_TIME',
              text: replaceLocale('최종등록일시'),
              width: 130,
              editor: null,
            },
            {
              xtype: 'actioncolumn',
              text: replaceLocale('삭제'),
              style: 'text-align:center;',
              align: 'center',
              width: 50,
              items: [
                {
                  iconCls: 'x-fas fa-minus-square',
                  handler: 'onDelete_grid02_row',
                },
              ],
            },
          ],
          listeners: {
            celldblclick: 'oncelldblclick',
            cellclick: function (view, td, cellIndex, record, tr, rowIndex, e) {
              // 클릭한 열의 정보를 확인
              const column = view.getGridColumns()[cellIndex];
              if (
                column.dataIndex === 'LOT_CREATE' &&
                record.get('LAST_FLAG') == '1' 
              ) {
                const controller = view.lookupController(); // 컨트롤러 가져오기
                controller.onInsertLotInfo(view, rowIndex, cellIndex); // 컨트롤러 함수 호출
              }
            },
			beforeedit: function(editor, context) {
				var record = context.record;
	            var column = context.column;

	            // Action 컬럼이면 편집 이벤트 자체가 발생 안 하지만
	            // 혹시 발생할 경우 xtype으로 차단 제외
	            if (column.isXType('actioncolumn')) {
	                return true;
	            }
							
                // 예: status 컬럼값이 'locked'이면 편집 차단
                if (record.get('QC_INSPECT_FLAG') != '0') {
                    return false; // false 반환 시 편집 취소
                }
            }
          },
        },
        {
          xtype: 'fieldcontainer',
          layout: 'center',
          margin: '0 2 0 2',
          width: 10,
/*          items: [
            {
              xtype: 'button',
              iconCls: 'x-fa fa-arrow-right',
            },
          ],*/
        },
        {
          xtype: 'tabpanel',
          itemId: 'tabPanel_01',
          flex: 1.5,
          activeTab: 0,
          deferredRender: false,
          items: [
            {
              title: '투입자재소모처리',
              itemId: 'tab_01',
              flex: 1,
              scrollable: true,
              layout: {
                type: 'hbox',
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
                  viewConfig: {
                    emptyText: '<center>데이터가 없습니다.</center>',
                    stripeRows: true,
                    enableTextSelection: true,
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
                      xtype: 'button',
                      itemId: 'btn_add03',
                      text: replaceLocale('행 추가'),
                      hidden: true,
                      ui: 'btnCls_other2',
                    },
                    {
                      xtype: 'button',
                      itemId: 'btn_delete03',
                      text: replaceLocale('행 삭제'),
                      hidden: true,
                      ui: 'btnCls_other2',
                    },
                    '->',
                    {
                      xtype: 'button',
                      itemId: 'onReg_grid03',
                      text: replaceLocale('소모처리'),
                      ui: 'btnCls_other2',
                    },
                    {
                      xtype: 'button',
                      itemId: 'onDelete_grid03',
                      text: replaceLocale('소모처리취소'),
                      ui: 'btnCls_other2',
                    },
                  ],
                  columns: [
                    {
                      xtype: 'rownumberer',
                      text: 'No',
                      style: 'text-align:center;',
                      align: 'center',
                      width: gColdWidth_RowNumber3,
                      menuDisabled: true,
                      sortable: false,
                      locked: true,
                    },
                    {
                      xtype: 'checkcolumn',
                      dataIndex: 'SELECT_FLAG',
                      text: '선택',
                      headerCheckbox: true,
                      style: 'text-align:center;',
                      align: 'center',
                      width: 50,
                      menuDisabled: true,
                      sortable: false,
                      locked: true,
					  listeners: {
				          beforecheckchange: function(checkcolumn, rowIndex, checked, record) {
				              // 예시 조건: "status"가 "완료"이면 비활성화
							  
							  if (record.get('PROD_SEQ') == 0) {
  								  showToast('알림', '생산실적 저장 후 소모처리가 가능합니다!');
  				                  return false; // 체크 변경 차단
  				              }
							  if (record.get('INPUT_FLAG') == '1') {
								  showToast('알림', '이미 소모처리된 건입니다!');
				                  return false; // 체크 변경 차단
				              }						  
				              if (record.get('SYSTEM_LOT_NO') == '' || record.get('SYSTEM_LOT_NO') == null) {
								  showToast('알림', '출고되지 않은 품목입니다!');
				                  return false; // 체크 변경 차단
				              }
				          },
						  headerclick: function(ct, column, e, el) {
				              var grid = column.getView();
				              var store = grid.getStore();

				              store.each(function(record) {
				                  if (record.get('SYSTEM_LOT_NO') == '' || record.get('SYSTEM_LOT_NO') == null) {
				                      record.set('SELECT_FLAG', false);
				                  }
								  if (record.get('PROD_SEQ') == 0) {
	   								  record.set('SELECT_FLAG', false);
	   				              }
								  if (record.get('INPUT_FLAG') == '1') {
  	   								  record.set('SELECT_FLAG', false);
  	   				              }
				              });
							  var selected = false ;
							  store.each(function(record) {
  				                 if(record.get('SELECT_FLAG') == true){
									selected = true ;
								 }
  				              });
							  
							  if(selected==false){
							  	showToast('알림', '소모처리 대상이 없습니다!');
							  }

				          }
				      }
                    },
                    {
                      xtype: 'checkcolumn',
                      dataIndex: 'INPUT_FLAG',
                      text: '투입',
                      style: 'text-align:center;',
                      align: 'center',
                      width: 50,
                      disabled: true,
                      menuDisabled: true,
                      sortable: false,
                      locked: true,
                    },
                    {
                      xtype: 'gridcolumn',
                      dataIndex: 'ACT_NAME',
                      text: '품목<br>계정',
                      style: 'text-align:center;',
                      align: 'center',
                      width: 70,
                      menuDisabled: true,
                      sortable: false,
                      locked: true,
                    },
                    {
                      xtype: 'gridcolumn',
                      dataIndex: 'MATERIAL_CODE',
                      text: '품목코드',
                      style: 'text-align:center;',
                      align: 'center',
                      width: 80,
                      menuDisabled: true,
                      sortable: false,
                      lock: true,
                    },
                    {
                      xtype: 'gridcolumn',
                      dataIndex: 'MATERIAL_NAME',
                      text: '품목명',
                      style: 'text-align:center;',
                      align: 'left',
                      width: 120,
                      menuDisabled: true,
                      sortable: false,
                    },
                    {
                      xtype: 'gridcolumn',
                      dataIndex: 'MATERIAL_SPEC',
                      text: '규격',
                      style: 'text-align:center;',
                      align: 'left',
                      width: 100,
                      menuDisabled: true,
                      sortable: false,
                    },
                    {
                      xtype: 'gridcolumn',
                      dataIndex: 'UNIT_NAME',
                      text: '단위',
                      style: 'text-align:center;',
                      align: 'left',
                      width: 50,
                      menuDisabled: true,
                      sortable: false,
                    },
					{
                      xtype: 'numbercolumn',
                      dataIndex: 'UNIT_QTY',
                      text: '단위<br>소요량',
                      style: 'text-align:center;',
                      align: 'end',
                      width: 60,
                      format: '0,000.00',
                      menuDisabled: true,
                      sortable: false,
                      editor: null,
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'REQ_QTY',
                      text: '소요량',
                      style: 'text-align:center;',
                      align: 'end',
                      width: 70,
                      format: '0,000.00',
                      menuDisabled: true,
                      sortable: false,
                      editor: null,
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'OUTPUT_QTY',
                      text: '투입량',
                      style: 'text-align:center;',
                      align: 'end',
                      width: 70,
                      format: '0,000.00',
                      menuDisabled: true,
                      sortable: false,
                      editor: {
                        xtype: 'numberfield',
                        format: '0,000.00',
                        maskRe: /[0-9]/,
                        decimalPrecision: 2,
                        hideTrigger: true,
                        keyNavEnabled: false,
                        mouseWheelEnabled: false,
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'STOCK_QTY',
                      text: '재고량',
                      style: 'text-align:center;',
                      align: 'end',
                      width: 70,
                      format: '0,000.00',
                      menuDisabled: true,
                      sortable: false,
                      editor: null,
                    },
                    {
                      xtype: 'gridcolumn',
                      dataIndex: 'SYSTEM_LOT_NO',
                      text: 'Lot No.',
                      style: 'text-align:center;',
                      align: 'left',
                      width: 90,
                      menuDisabled: true,
                      sortable: false,
                    },
                    {
                      xtype: 'gridcolumn',
                      dataIndex: 'WAREHOUSE_NAME',
                      text: '창고',
                      style: 'text-align:center;',
                      align: 'left',
                      width: 100,
                      menuDisabled: true,
                      sortable: false,
                    },
                    {
                      xtype: 'gridcolumn',
                      dataIndex: 'WL_NAME',
                      text: '위치',
					  hidden : true,
                      style: 'text-align:center;',
                      align: 'left',
                      width: 80,
                      menuDisabled: true,
                      sortable: false,
                    },
					{
                      xtype: 'checkcolumn',
                      dataIndex: 'DELETE_FLAG',
                      text: '취소',
                      headerCheckbox: true,
                      style: 'text-align:center;',
                      align: 'center',
                      width: 50,
                      menuDisabled: true,
                      sortable: false,
					  listeners: {
				          beforecheckchange: function(checkcolumn, rowIndex, checked, record) {
				              // 예시 조건: "status"가 "완료"이면 비활성화
							  
							  if (record.get('PROD_SEQ') == 0) {
  								  showToast('알림', '생산실적 저장 후 소모처리취소가 가능합니다!');
  				                  return false; // 체크 변경 차단
  				              }
							  if (record.get('INPUT_FLAG') == '0') {
								  showToast('알림', '소모처리되지 않은 건입니다!');
				                  return false; // 체크 변경 차단
				              }						  
				              if (record.get('SYSTEM_LOT_NO') == '' || record.get('SYSTEM_LOT_NO') == null) {
								  showToast('알림', '출고되지 않은 품목입니다!');
				                  return false; // 체크 변경 차단
				              }
				          },
						  headerclick: function(ct, column, e, el) {
				              var grid = column.getView();
				              var store = grid.getStore();

				              store.each(function(record) {
				                  if (record.get('SYSTEM_LOT_NO') == '' || record.get('SYSTEM_LOT_NO') == null) {
				                      record.set('DELETE_FLAG', false);
				                  }
								  if (record.get('PROD_SEQ') == 0) {
	   								  record.set('DELETE_FLAG', false);
	   				              }
								  if (record.get('INPUT_FLAG') == '0') {
  	   								  record.set('DELETE_FLAG', false);
  	   				              }
				              });
							  var selected = false ;
							  store.each(function(record) {
  				                 if(record.get('DELETE_FLAG') == true){
									selected = true ;
								 }
  				              });
							  
							  if(selected==false){
							  	showToast('알림', '소모처리 취소 대상이 없습니다!');
							  }

				          }
				      }
                    },
                  ],
                },
              ],
            },
            {
              title: '작업시간',
              itemId: 'tab_02',
              flex: 1,
              hidden: true,
              scrollable: true,
              items: [
                {
                  xtype: 'gridpanel',
                  itemId: 'grid_04',
                  flex: 1,
                  bind: {
                    store: '{gridStore_04}',
                  },
                  viewConfig: {
                    emptyText: '<center>데이터가 없습니다.</center>',
                    stripeRows: true,
                    enableTextSelection: true,
                  },
                  plugins: [
                    {
                      ptype: 'cellediting',
                      clicksToEdit: 1,
                    },
                  ],
                  tbar: [
                    {
                      xtype: 'button',
                      itemId: 'btn_add04',
                      text: replaceLocale('행추가'),
                      ui: 'btnCls_other2',
                    },
                    {
                      xtype: 'button',
                      itemId: 'btn_delete04',
                      text: replaceLocale('행삭제'),
                      ui: 'btnCls_other2',
                    },
                    '->',
                    {
                      xtype: 'button',
                      itemId: 'onReg_grid04',
                      text: replaceLocale('작업시간 저장제'),
                      ui: 'btnCls_other2',
                    },
                  ],
                  columns: [
                    {
                      xtype: 'rownumberer',
                      text: 'No',
                      style: 'text-align:center;',
                      align: 'center',
                      width: gColdWidth_RowNumber3,
                      menuDisabled: true,
                      sortable: false,
                    },
                    {
                      xtype: 'gridcolumn',
                      dataIndex: 'TIME_GBN',
                      text: '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>작업구분',
                      style: 'text-align:center;',
                      align: 'left',
                      width: 80,
                      menuDisabled: true,
                      sortable: false,
                      allowBlank: false,
                      editor: {
                        xtype: 'combo',
                        queryMode: 'local',
                        displayField: 'CODE_NAME_FULL',
                        valueField: 'CODE_ID2',
                        editable: false,
                        bind: {
                          store: '{storeCombo_TIME_GBN}',
                        },
                      },
                      renderer: 'onRenderer_TIME_GBN',
                    },
                    {
                      xtype: 'datecolumn',
                      dataIndex: 'START_TIME',
                      text: '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>시작시간',
                      style: 'text-align:center;',
                      align: 'left',
                      width: 150,
                      format: 'Y-m-d H:i:s',
                      menuDisabled: true,
                      sortable: false,
                      allowBlank: false,
                      editor: {
                        xtype: 'datefield',
                        format: 'Y-m-d H:i:s',
                        altFormats: 'YmdHis',
                      },
                    },
                    {
                      xtype: 'datecolumn',
                      dataIndex: 'FINISH_TIME',
                      text: '종료시간',
                      style: 'text-align:center;',
                      align: 'left',
                      width: 150,
                      format: 'Y-m-d H:i:s',
                      menuDisabled: true,
                      sortable: false,
                      editor: {
                        xtype: 'datefield',
                        format: 'Y-m-d H:i:s',
                      },
                    },
                    {
                      xtype: 'gridcolumn',
                      dataIndex: 'STOP_CODE',
                      text: '중단사유',
                      style: 'text-align:center;',
                      align: 'left',
                      width: 120,
                      menuDisabled: true,
                      sortable: false,
                      editor: {
                        xtype: 'combo',
                        queryMode: 'local',
                        displayField: 'CODE_NAME_FULL',
                        valueField: 'CODE_ID2',
                        editable: false,
                        bind: {
                          store: '{storeCombo_STOP_CODE}',
                        },
                      },
                      renderer: 'onRenderer_STOP_CODE',
                    },
                    {
                      xtype: 'gridcolumn',
                      dataIndex: 'REMARK',
                      text: '처리내역',
                      style: 'text-align:center;',
                      align: 'left',
                      width: 80,
                      menuDisabled: true,
                      sortable: false,
                      editor: {
                        xtype: 'textfield',
                      },
                    },
                  ],
                },
              ],
            },
            {
              title: '작업자등록',
              itemId: 'tab_03',
              hidden: true,
              flex: 1,
              scrollable: true,
              items: [
                {
                  xtype: 'gridpanel',
                  itemId: 'grid_05',
                  flex: 1,
                  bind: {
                    store: '{gridStore_05}',
                  },
                  viewConfig: {
                    emptyText: '<center>데이터가 없습니다.</center>',
                    stripeRows: true,
                    enableTextSelection: true,
                  },
                  tbar: [
                    {
                      xtype: 'combo',
                      itemId: 'cbo_WORK',
                      fieldLabel: '공정',
                      labelAlign: 'right',
                      labelSeparator: ' ',
                      labelWidth: 40,
                      width: 150,
                      margin: '0 25 0 0',
                      queryMode: 'local',
                      displayField: 'CODE_NAME',
                      valueField: 'CODE_ID',
                      editable: false,
                      bind: {
                        store: '{cboStore_WORK}',
                      },
                      renderer: 'onRenderer_WORK',
                      triggers: {
                        clear: {
                          cls: 'x-form-clear-trigger',
                          hidden: true,
                          handler: 'onClearTrigger',
                        },
                      },
                    },
                    {
                      xtype: 'button',
                      itemId: 'btn_ArrowLeft',
                      style: 'font-size:16px;',
                      iconCls: 'x-fa fa-angle-left fa-2x',
                      ui: 'default-small',
                    },
                    {
                      xtype: 'datefield',
                      itemId: 'df_KT_DATE',
                      labelAlign: 'right',
                      labelSeparator: ' ',
                      labelWidth: 60,
                      margin: 0,
                      width: 100,
                      format: 'Y-m-d',
                      value: new Date(),
                      editable: false,
                    },
                    {
                      xtype: 'button',
                      itemId: 'btn_ArrowRight',
                      margin: '0 10 0 10',
                      style: 'font-size:16px;',
                      iconCls: 'x-fa fa-angle-right fa-2x',
                      ui: 'default-small',
                    },
                    '->',
                    {
                      xtype: 'button',
                      itemId: 'onReg_grid05',
                      text: '근태 저장',
                      ui: 'default-small',
                    },
                  ],
                  plugins: [
                    {
                      ptype: 'cellediting',
                      clicksToEdit: 1,
                    },
                  ],
                  columns: [
                    {
                      xtype: 'rownumberer',
                      text: 'No',
                      style: 'text-align:center;',
                      align: 'center',
                      width: gColdWidth_RowNumber3,
                      menuDisabled: true,
                      sortable: false,
                    },
                    {
                      xtype: 'gridcolumn',
                      dataIndex: 'KT_CHARGE_NAME',
                      text: '작업자',
                      style: 'text-align:center;',
                      align: 'left',
                      width: 80,
                      menuDisabled: true,
                      sortable: false,
                    },
                    {
                      xtype: 'gridcolumn',
                      dataIndex: 'KT_GBN',
                      text: '근태구분',
                      style: 'text-align:center;',
                      align: 'center',
                      width: 80,
                      menuDisabled: true,
                      sortable: false,
                      editor: {
                        xtype: 'combo',
                        queryMode: 'local',
                        displayField: 'CODE_NAME_FULL',
                        valueField: 'CODE_ID2',
                        bind: {
                          store: '{cboStore_KT_GBN}',
                        },
                        editable: false,
                      },
                      renderer: 'onRenderer_KT_GBN',
                    },
                    {
                      xtype: 'gridcolumn',
                      dataIndex: 'START_TIME',
                      text: '근무시작시간',
                      style: 'text-align:center;',
                      align: 'center',
                      width: 80,
                      menuDisabled: true,
                      sortable: false,
                      exportRenderer: true,
                      renderer: function (value, metaData) {
                        if (value == '') {
                          return '00:00';
                        } else {
                          return (
                            value.substring(0, 2) + ':' + value.substring(2, 4)
                          );
                        }
                        return value;
                      },
                      editor: {
                        xtype: 'textfield',
                      },
                    },
                    {
                      xtype: 'gridcolumn',
                      dataIndex: 'END_TIME',
                      text: '근무종료시간',
                      style: 'text-align:center;',
                      align: 'center',
                      width: 80,
                      menuDisabled: true,
                      sortable: false,
                      renderer: function (value, metaData) {
                        if (value == '') {
                          return '00:00';
                        } else {
                          return (
                            value.substring(0, 2) + ':' + value.substring(2, 4)
                          );
                        }
                        return value;
                      },
                      editor: {
                        xtype: 'textfield',
                      },
                    },
                  ],
                },
              ],
            },
            {
              title: '불량내역',
              itemId: 'tab_04',
              flex: 1,
              scrollable: true,
              hidden: true,
              layout: {
                type: 'hbox',
                align: 'stretch',
              },
              items: [
                {
                  xtype: 'gridpanel',
                  itemId: 'grid_06A',
                  flex: 1,
                  padding: '0 5 0 0',
                  bind: {
                    store: '{gridStore_06A}',
                  },
                  viewConfig: {
                    emptyText: '<center>데이터가 없습니다.</center>',
                    stripeRows: true,
                    enableTextSelection: true,
                  },
                  plugins: [
                    {
                      ptype: 'cellediting',
                      clicksToEdit: 1,
                    },
                  ],
                  tbar: [
                    '->',
                    {
                      xtype: 'button',
                      itemId: 'btn_grid06_createRoll',
                      text: 'Roll번호 생성',
                      ui: 'default-small',
                    },
                  ],
                  columns: [
                    {
                      xtype: 'rownumberer',
                      text: 'No',
                      style: 'text-align:center;',
                      align: 'center',
                      width: gColdWidth_RowNumber3,
                      menuDisabled: true,
                      sortable: false,
                    },
                    {
                      xtype: 'gridcolumn',
                      dataIndex: 'ROLL_SEQ',
                      text: 'Roll<br>번호',
                      style: 'text-align:center;',
                      align: 'center',
                      width: 50,
                      menuDisabled: true,
                      sortable: false,
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'ROL_LENGTH',
                      text: 'Roll<br>길이',
                      style: 'text-align:center;',
                      align: 'end',
                      format: '0,000.00',
                      decimalPrecision: 2,
                      flex: 1,
                      menuDisabled: true,
                      sortable: false,
                      editor: {
                        xtype: 'numberfield',
                        format: '0,000.00',
                        maskRe: /[0-9]/,
                        decimalPrecision: 2,
                        hideTrigger: true,
                        keyNavEnabled: false,
                        mouseWheelEnabled: false,
                      },
                    },
                  ],
                },
                {
                  xtype: 'gridpanel',
                  itemId: 'grid_06B',
                  flex: 2,
                  bind: {
                    store: '{gridStore_06B}',
                  },
                  viewConfig: {
                    emptyText: '<center>데이터가 없습니다.</center>',
                    stripeRows: true,
                    enableTextSelection: true,
                  },
                  plugins: [
                    {
                      ptype: 'cellediting',
                      clicksToEdit: 1,
                    },
                  ],
                  tbar: [
                    '->',
                    {
                      xtype: 'button',
                      itemId: 'btn_grid06_save',
                      text: '불량내역 저장',
                      ui: 'default-small',
                    },
                  ],
                  columns: [
                    {
                      xtype: 'rownumberer',
                      text: 'No',
                      style: 'text-align:center;',
                      align: 'center',
                      width: gColdWidth_RowNumber3,
                      menuDisabled: true,
                      sortable: false,
                    },
                    {
                      xtype: 'actioncolumn',
                      text: '추가',
                      style: 'text-align:center;',
                      align: 'center',
                      width: 50,
                      menuDisabled: true,
                      sortable: false,
                      items: [
                        {
                          iconCls: 'x-far fa-plus-square',
                          handler: 'onCopyRow_06',
                        },
                      ],
                    },
                    {
                      xtype: 'gridcolumn',
                      dataIndex: 'QC_NAME',
                      text: '불량항목',
                      style: 'text-align:center;',
                      align: 'left',
                      //    			    	    				width: 100,
                      flex: 1,
                      menuDisabled: true,
                      sortable: false,
                    },
                    {
                      xtype: 'gridcolumn',
                      text: '불량지점',
                      style: 'text-align:center;',
                      menuDisabled: true,
                      sortable: false,
                      columns: [
                        {
                          xtype: 'numbercolumn',
                          dataIndex: 'QC_LOCATION',
                          text: '지점',
                          style: 'text-align:center;',
                          align: 'end',
                          width: 80,
                          format: '0,000.00',
                          menuDisabled: true,
                          sortable: false,
                          editor: {
                            xtype: 'numberfield',
                            format: '0,000.00',
                            maskRe: /[0-9]/,
                            decimalPrecision: 2,
                            hideTrigger: true,
                            keyNavEnabled: false,
                            mouseWheelEnabled: false,
                          },
                        },
                        {
                          xtype: 'numbercolumn',
                          dataIndex: 'QC_LENGHT',
                          text: '길이',
                          style: 'text-align:center;',
                          align: 'end',
                          width: 80,
                          format: '0,000.00',
                          menuDisabled: true,
                          sortable: false,
                          editor: {
                            xtype: 'numberfield',
                            format: '0,000.00',
                            maskRe: /[0-9]/,
                            decimalPrecision: 2,
                            hideTrigger: true,
                            keyNavEnabled: false,
                            mouseWheelEnabled: false,
                          },
                        },
                      ],
                    },
                  ],
                },
              ],
            },
            {
              title: '품질체크',
              itemId: 'tab_05',
              flex: 1,
              scrollable: true,
              hidden: true,
              layout: {
                type: 'hbox',
                align: 'stretch',
              },
              items: [
                {
                  xtype: 'gridpanel',
                  itemId: 'grid_07A',
                  flex: 1,
                  padding: '0 5 0 0',
                  bind: {
                    store: '{gridStore_07A}',
                  },
                  viewConfig: {
                    emptyText: '<center>데이터가 없습니다.</center>',
                    stripeRows: true,
                    enableTextSelection: true,
                  },
                  tbar: [
                    '->',
                    {
                      xtype: 'button',
                      itemId: 'btn_grid07_createRoll',
                      text: 'Roll번호 생성',
                      ui: 'default-small',
                    },
                  ],
                  columns: [
                    {
                      xtype: 'rownumberer',
                      text: 'No',
                      style: 'text-align:center;',
                      align: 'center',
                      width: gColdWidth_RowNumber3,
                      menuDisabled: true,
                      sortable: false,
                    },
                    {
                      xtype: 'gridcolumn',
                      dataIndex: 'ROLL_SEQ',
                      text: 'Roll<br>번호',
                      style: 'text-align:center;',
                      align: 'center',
                      width: 50,
                      menuDisabled: true,
                      sortable: false,
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'ROL_LENGTH',
                      text: 'Roll<br>길이',
                      style: 'text-align:center;',
                      align: 'end',
                      format: '0,000.00',
                      decimalPrecision: 2,
                      flex: 1,
                      menuDisabled: true,
                      sortable: false,
                      editor: {
                        xtype: 'numberfield',
                        format: '0,000.00',
                        maskRe: /[0-9]/,
                        decimalPrecision: 2,
                        hideTrigger: true,
                        keyNavEnabled: false,
                        mouseWheelEnabled: false,
                      },
                    },
                  ],
                },
                {
                  xtype: 'gridpanel',
                  itemId: 'grid_07B',
                  flex: 2,
                  bind: {
                    store: '{gridStore_07B}',
                  },
                  viewConfig: {
                    emptyText: '<center>데이터가 없습니다.</center>',
                    stripeRows: true,
                    enableTextSelection: true,
                  },
                  plugins: [
                    {
                      ptype: 'cellediting',
                      clicksToEdit: 1,
                    },
                  ],
                  tbar: [
                    '->',
                    {
                      xtype: 'button',
                      itemId: 'btn_grid07_save',
                      text: '품질체크 저장',
                      ui: 'default-small',
                    },
                  ],
                  selModel: 'rowmodel',
                  columns: [
                    {
                      xtype: 'rownumberer',
                      text: 'No',
                      style: 'text-align:center;',
                      align: 'center',
                      width: gColdWidth_RowNumber3,
                      menuDisabled: true,
                      sortable: false,
                    },
                    {
                      xtype: 'gridcolumn',
                      dataIndex: 'QC_NAME',
                      text: '검사항목',
                      style: 'text-align:center;',
                      align: 'left',
                      flex: 1,
                      menuDisabled: true,
                      sortable: false,
                    },
                    {
                      xtype: 'gridcolumn',
                      dataIndex: 'INSPECT_VALUE',
                      text: '검사결과',
                      style: 'text-align:center;',
                      align: 'left',
                      flex: 1,
                      menuDisabled: true,
                      sortable: false,
                      getEditor: function (record) {
                        // 1:문자 2:숫자 3:선택
                        if (record.get('INPUT_TYPE') == '1') {
                          return Ext.create('Ext.grid.CellEditor', {
                            field: Ext.create('Ext.form.Text'),
                          });
                        } else if (record.get('INPUT_TYPE') == '2') {
                          return Ext.create('Ext.grid.CellEditor', {
                            field: Ext.create('Ext.form.Number', {
                              format: '0,000',
                              maskRe: /[0-9]/,
                              decimalPrecision: 0,
                              hideTrigger: true,
                              keyNavEnabled: false,
                              mouseWheelEnabled: false,
                            }),
                          });
                        } else if (record.get('INPUT_TYPE') == '3') {
                          return Ext.create('Ext.grid.CellEditor', {
                            field: Ext.create('Ext.form.ComboBox', {
                              queryMode: 'local',
                              bind: {
                                store: '{cboStore_INSPECT_COMBO}',
                              },
                              displayField: 'CODE_NAME_FULL',
                              valueField: 'CODE_ID2',
                              editable: false,
                              enableKeyEvents: true,
                              //			    		                                            listeners: {
                              //			    		                                            	focus: 'onFocus_INSPECT'
                              //			    		                                            }
                            }),
                          });
                        }
                      },
                      renderer: 'onRenderer_INSPECT',
                    },
                  ],
                },
              ],
            },
          ],
        },
      ],
    },
  ],
});
