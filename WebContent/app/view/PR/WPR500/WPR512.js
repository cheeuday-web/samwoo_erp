/***************************************************************************
 * 프로그램명 : 생산관리 > 생산실적관리 > 생산실적 금액집계
 * 파  일  명 : WPR512
 * 작  성  자 : 김유진
 * 작  성  일 : 2024.02.26
 * 테  이  블 : 
 * 참조 테이블:
 * 
 * 수정이력 
 *    1. 
 *       - 수정자   : 
 *       - 수정내역 : 

 * 설      명 : 생산실적 금액집계 view
 ***************************************************************************/
Ext.define('iPlusERP.view.PR.WPR500.WPR512', {
  extend: 'Ext.panel.Panel',
  xtype: 'WPR512',

  controller: 'WPR512',
  viewModel: {
    type: 'WPR512',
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
      width: '100%',
      title: replaceLocale('상세검색'),
      collapsible: true,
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
      items: [
        {
          xtype: 'fieldcontainer',
          flex: 1,
          layout: {
            type: 'hbox',
            align: 'stretch',
          },
          items: [
            {
              xtype: 'fieldcontainer',
              flex: 1,
              layout: {
                type: 'hbox',
                align: 'stretch',
              },
              defaults: {
                margin: '0 10 0 0',
              },
              items: [
                {
                  xtype: 'checkboxfield',
                  boxLabel: '',
                  itemId: 'checkProdPlanDate',
                },
                {
                  xtype: 'datefield',
                  fieldLabel: replaceLocale('생산일'),
                  flex: 1.5,
                  itemId: 'df_Search01_ToDate',
                  emptyText: 'From',
                  value: Ext.Date.add(new Date(), Ext.Date.MONTH, -1),
                },
                {
                  xtype: 'datefield',
                  flex: 0.8,
                  itemId: 'df_Search01_FromDate',
                  emptyText: 'To',
                  value: new Date(),
                },
              ],
            },
            {
              xtype: 'fieldcontainer',
              flex: 1,
              layout: {
                type: 'hbox',
                align: 'stretch',
              },
              defaults: {
                margin: '0 10 0 0',
              },
              items: [
                {
                  xtype: 'checkboxfield',
                  boxLabel: '',
				  value : true,
                  itemId: 'checkProdDate',
                },
                {
                  xtype: 'datefield',
                  flex: 1.5,
                  fieldLabel: replaceLocale('작업일'),
                  itemId: 'df_Search03_ToDate',
                  emptyText: 'From',
                  value: Ext.Date.add(new Date(), Ext.Date.MONTH, -1),
                },
                {
                  xtype: 'datefield',
                  flex: 0.8,
                  itemId: 'df_Search02_FromDate',
                  emptyText: 'To',
                  value: new Date(),
                },
              ],
            },
            {
              xtype: 'fieldcontainer',
              flex: 2,
              layout: {
                type: 'hbox',
                align: 'stretch',
              },
              defaults: {
                margin: '0 5 0 0',
              },
              items: [
                {
                  xtype: 'tagfield',
                  fieldLabel: replaceLocale('사업부'),
                  itemId: 'cboPlant',
                  autoEl: {
                    'data-qtip': '사업부',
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
              ],
            },
          ],
        },
        {
          xtype: 'fieldcontainer',
          flex: 1,
          layout: {
            type: 'hbox',
            align: 'stretch',
          },
          items: [
            {
              xtype: 'fieldcontainer',
              flex: 1,
              layout: {
                type: 'hbox',
                align: 'stretch',
              },
              defaults: {
                margin: '0 5 0 0',
              },
              items: [
                {
                  xtype: 'combobox',
                  name: 'STATUS_GBN',
                  itemId: 'cboStatusGbn',
                  fieldLabel: replaceLocale('수주상태'),
                  queryMode: 'local',
                  displayField: 'CODE_NAME',
                  valueField: 'CODE_ID',
                  bind: {
                    store: '{cboStoreOrderStatus}',
                  },
                  forceSelection: true,
                  value: 1,
                },
              ],
            },
            {
              xtype: 'fieldcontainer',
              flex: 1,
              layout: {
                type: 'hbox',
                align: 'stretch',
              },
              defaults: {
                margin: '0 5 0 0',
              },
              items: [
                {
                  xtype: 'combobox',
                  name: 'STATUS_GBN',
                  itemId: 'cboWorkGbn',
                  fieldLabel: replaceLocale('공정구분'),
                  queryMode: 'local',
                  displayField: 'CODE_NAME',
                  valueField: 'CODE_ID',
				  value : '2',
                  bind: {
                    store: '{cboStoreWorkGbn}',
                  },
                  forceSelection: true,
                },
              ],
            },
            {
              xtype: 'fieldcontainer',
              flex: 1,
              layout: {
                type: 'hbox',
                align: 'stretch',
              },
              defaults: {
                margin: '0 10 0 0',
              },
              items: [
                {
                  xtype: 'checkboxfield',
                  boxLabel: replaceLocale('CA 수주건 CNT Assy건만 조회'),
                  itemId: 'chk_CNTAssy',
                },
              ],
            },
            {
              xtype: 'fieldcontainer',
              flex: 1,
              layout: {
                type: 'hbox',
                align: 'stretch',
              },
              defaults: {
                margin: '0 5 0 0',
              },
              items: [
                {
                  xtype: 'tagfield',
                  itemId: 'cboOrderGbn2',
                  fieldLabel: replaceLocale('수주구분'),
                  inputAttrTpl: '수주구분',
                  queryMode: 'local',
                  displayField: 'CODE_NAME',
                  valueField: 'CODE_ID',
                  bind: {
                    store: '{cboStoreOrderGbn}',
                  },
                  publishes: 'value',
                  editable: true,
                  forceSelection: true,
                  filterPickList: true,
                },
              ],
            },
          ],
        },
        {
          xtype: 'fieldcontainer',
          flex: 1,
          layout: {
            type: 'hbox',
            align: 'stretch',
          },
          items: [
            {
              xtype: 'fieldcontainer',
              flex: 1,
              layout: {
                type: 'hbox',
                align: 'stretch',
              },
              defaults: {
                margin: '0 5 0 0',
              },
              items: [
                {
                  xtype: 'textfield',
                  name: 'tfCustomerName',
                  itemId: 'tfCustomerName',
                  fieldLabel: replaceLocale('거래처'),
                  readOnlyCls: 'fieldReadOnlyCls',
                  enableKeyEvents: true,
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
                  name: 'tfCustomerCode',
                  itemId: 'tfCustomerCode',
                  hidden: true,
                },
              ],
            },
            {
              xtype: 'fieldcontainer',
              flex: 1,
              layout: {
                type: 'hbox',
                align: 'stretch',
              },
              defaults: {
                margin: '0 5 0 0',
              },
              items: [
                {
                  xtype: 'textfield',
                  name: 'MATERIAL_CODE',
                  itemId: 'tfPrdctMaterialCode',
                  fieldLabel: replaceLocale('제품(품목코드)'),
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
              ],
            },
            {
              xtype: 'fieldcontainer',
              flex: 1,
              layout: {
                type: 'hbox',
                align: 'stretch',
              },
              defaults: {
                margin: '0 5 0 0',
              },
              items: [
                {
                  xtype: 'textfield',
                  name: 'CARRIAGE_ITEM',
                  itemId: 'tfPrdctMaterialName',
                  fieldLabel: replaceLocale('제품(품목명)'),
                },
              ],
            },
            {
              xtype: 'fieldcontainer',
              flex: 1,
              layout: {
                type: 'hbox',
                align: 'stretch',
              },
              defaults: {
                margin: '0 5 0 0',
              },
              items: [
                {
                  xtype: 'textfield',
                  name: 'CARRIAGE_ITEM',
                  itemId: 'tfPrdctMaterialSpec',
                  fieldLabel: replaceLocale('제품(규격)'),
                },
              ],
            },
          ],
        },
        {
          xtype: 'fieldcontainer',
          flex: 1,
          layout: {
            type: 'hbox',
            align: 'stretch',
          },
          items: [
            {
              xtype: 'fieldcontainer',
              flex: 1,
              layout: {
                type: 'hbox',
                align: 'stretch',
              },
              defaults: {
                margin: '0 5 0 0',
              },
              items: [
                {
                  xtype: 'textfield',
                  name: 'ORDER_NO',
                  itemId: 'tfOrderNo',
                  fieldLabel: replaceLocale('수주번호'),
                },
              ],
            },
            {
              xtype: 'fieldcontainer',
              flex: 1,
              layout: {
                type: 'hbox',
                align: 'stretch',
              },
              defaults: {
                margin: '0 5 0 0',
              },
              items: [
                {
                  xtype: 'textfield',
                  name: 'CARRIAGE_ITEM',
                  itemId: 'tfFairMaterialCode',
                  fieldLabel: replaceLocale('공정품(품목코드)'),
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
              ],
            },
            {
              xtype: 'fieldcontainer',
              flex: 1,
              layout: {
                type: 'hbox',
                align: 'stretch',
              },
              defaults: {
                margin: '0 5 0 0',
              },
              items: [
                {
                  xtype: 'textfield',
                  name: 'CARRIAGE_ITEM',
                  itemId: 'tfFairMaterialName',
                  fieldLabel: replaceLocale('공정품(품목명)'),
                },
              ],
            },
            {
              xtype: 'fieldcontainer',
              flex: 1,
              layout: {
                type: 'hbox',
                align: 'stretch',
              },
              defaults: {
                margin: '0 5 0 0',
              },
              items: [
                {
                  xtype: 'textfield',
                  name: 'CARRIAGE_ITEM',
                  itemId: 'tfFairMaterialSpec',
                  fieldLabel: replaceLocale('공정품(규격)'),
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
      title: replaceLocale('생산실적금액 집계 현황'),
      itemId: 'gridOrderItem',
      flex: 1,
      bind: {
        store: '{storeOrderItem}',
      },
      features: [
        {
          ftype: 'summary',
          dock: 'top',
        },
      ],
      stateful: true,
      stateId:
        'WPR512_gridOrderItem_V1' +
        window.sessionStorage.getItem('loginFlagUser'),
      columns: [
        {
          xtype: 'rownumberer',
          summaryRenderer: function (value, summaryData, dataIndex, metaData) {
            return '합계';
          },
        },
        {
          align: 'center',
          dataIndex: 'ORDER_NO',
          width: 120,
		  locked : true,
          text: replaceLocale('수주번호'),
        },
        {
          text: replaceLocale('생산</br>상태'),
          width: 60,
		  locked : true,
          dataIndex: 'PROD_END_FLAG_NAME',
          align: 'center',
        },
        {
          text: replaceLocale('구분1'),
          width: 60,
		  locked : true,
          dataIndex: 'ORDER_GEN_GBN',
          align: 'center',
        },
        {
          text: replaceLocale('구분2'),
          width: 90,
          dataIndex: 'ORDER_GBN_NAME',
          align: 'center',
        },
        {
          text: replaceLocale('상태'),
          width: 90,
          dataIndex: 'STATUS_GBN_NAME',
          align: 'center',
        },
        {
          xtype: 'datecolumn',
          text: replaceLocale('수주일'),
          width: 90,
          dataIndex: 'ORDER_DATE',
          editor: null,
        },
        {
          text: replaceLocale('국내<br>수출'),
          width: 90,
          dataIndex: 'SALE_OVERSEA_NAME',
          align: 'center',
        },
        {
          text: replaceLocale('거래처'),
          width: 150,
          dataIndex: 'CUSTOMER_NAME',
          align: 'center',
        },
        {
          text: replaceLocale('품목코드'),
          width: 90,
          dataIndex: 'MATERIAL_CODE',
          align: 'center',
        },
        {
          text: replaceLocale('품목명'),
          width: 150,
          dataIndex: 'MATERIAL_NAME',
        },
        {
          text: replaceLocale('규격'),
          width: 150,
          dataIndex: 'MATERIAL_SPEC',
        },
        {
          xtype: 'checkcolumn',
          text: replaceLocale('K/D'),
          width: 70,
          dataIndex: 'DIVIDED',
          align: 'center',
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
          xtype: 'numbercolumn',
          text: replaceLocale('수주량'),
          width: 90,
          format: '0,000',
          dataIndex: 'ORDER_QTY',
          align: 'end',
          /*					renderer: function (value, meta, rec) {
						if (value > 0 && rec.get('ORDER_SEQ_MIN')==1) {
                            return Ext.util.Format.number(value, '0,000');
                        }
						else{
							return '';
						}
                    },*/
       /*   summaryType: 'sum',
          summaryRenderer: function (value, summaryData, dataIndex, metaData) {
            if (value > 0) {
              metaData.style = 'border-bottom:2px solid #3867E8;color:#3867E8';
              return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
            }
          },*/
        },
        {
          xtype: 'datecolumn',
          text: replaceLocale('납기일'),
          dataIndex: 'DELIVERY_DATE',
          width: 100,
          align: 'center',
        },
        {
          xtype: 'numbercolumn',
          text: replaceLocale('생산계획량'),
          width: 90,
          format: '0,000',
          dataIndex: 'PROD_PLAN_QTY',
          align: 'end',
         /* summaryType: 'sum',
          summaryRenderer: function (value, summaryData, dataIndex, metaData) {
            if (value > 0) {
              metaData.style = 'border-bottom:2px solid #3867E8;color:#3867E8';
              return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
            }
          },*/
        },
        {
          text: replaceLocale('품목코드'),
          width: 90,
          align: 'center',
          dataIndex: 'PROD_ITEM_CODE',
        },
        {
          text: replaceLocale('공정생산품명'),
          width: 150,
          dataIndex: 'PROD_ITEM_NAME',
        },
        {
          text: replaceLocale('규격'),
          width: 150,
          dataIndex: 'PROD_ITEM_SPEC',
        },
        {
          xtype: 'checkcolumn',
          text: replaceLocale('외주<br>공정'),
          width: 70,
          dataIndex: 'OUT_SOURCING_FLAG',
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
          text: replaceLocale('최종<br>공정'),
          width: 70,
          dataIndex: 'LAST_WORK_FLAG',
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
          xtype: 'numbercolumn',
          text: replaceLocale('작업지시량'),
          width: 90,
          format: '0,000',
          dataIndex: 'DIRECT_ORDER_QTY',
          align: 'end',
          summaryType: 'sum',
          summaryRenderer: function (value, summaryData, dataIndex, metaData) {
            if (value > 0) {
              metaData.style = 'border-bottom:2px solid #3867E8;color:#3867E8';
              return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
            }
          },
        },
        {
          xtype: 'datecolumn',
          text: replaceLocale('생산일'),
          dataIndex: 'PROD_RESULT_DATE',
        },
        {
          xtype: 'numbercolumn',
          text: replaceLocale('생산량'),
          dataIndex: 'PROD_QTY',
          summaryType: 'sum',
          summaryRenderer: function (value, summaryData, dataIndex, metaData) {
            if (value > 0) {
              metaData.style = 'border-bottom:2px solid #3867E8;color:#3867E8';
              return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
            }
          },
        },
        {
          xtype: 'numbercolumn',
          text: replaceLocale('검사합격량'),
          dataIndex: 'GD_QTY',
          summaryType: 'sum',
          summaryRenderer: function (value, summaryData, dataIndex, metaData) {
            if (value > 0) {
              metaData.style = 'border-bottom:2px solid #3867E8;color:#3867E8';
              return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
            }
          },
        },
        {
          text: replaceLocale('직접제조비합합계'),
          columns: [
            {
              text: replaceLocale('합계'),
              columns: [
                {
                  xtype: 'numbercolumn',
                  text: replaceLocale('단가'),
                  dataIndex: 'COST_SUM_UPRICE',
                  format: '0,000.0',
                  editor: null,
                },
                {
                  xtype: 'numbercolumn',
                  text: replaceLocale('금액'),
                  dataIndex: 'COST_SUM_AMT',
                  width: 120,
                  format: '0,000.0',
                  summaryType: 'sum',
                  editor: null,
                  summaryRenderer: function ( value, summaryData, dataIndex, metaData) {
                    if (value > 0) {
                      metaData.style =
                        'border-bottom:2px solid #3867E8;color:#3867E8';
                      return value > 0
                        ? Ext.util.Format.number(value, '0,000.0')
                        : '';
                    }
                  },
                },
              ],
            },
            {
              text: replaceLocale('재료비'),
              columns: [
                {
                  xtype: 'numbercolumn',
                  text: replaceLocale('단가'),
                  dataIndex: 'DIRECT_MATERIAL_COST',
                  format: '0,000.0',
                  editor: null,
                },
                {
                  xtype: 'numbercolumn',
                  text: replaceLocale('금액'),
                  dataIndex: 'DIRECT_MATERIAL_AMT',
                  width: 120,
                  format: '0,000.0',
                  summaryType: 'sum',
                  editor: null,
                  summaryRenderer: function ( value, summaryData, dataIndex, metaData) {
                    if (value > 0) {
                      metaData.style =
                        'border-bottom:2px solid #3867E8;color:#3867E8';
                      return value > 0
                        ? Ext.util.Format.number(value, '0,000.0')
                        : '';
                    }
                  },
                },
                {
                  xtype: 'numbercolumn',
                  text: replaceLocale('비율(%)'),
                  dataIndex: 'DIRECT_MATERIAL_RATIO',
                  format: '0,000.0',
                  editor: null,
                  summaryType: function (records) {
                    let data1 = 0;
                    let data2 = 0;
                    let data3 = 0;
                    let data = 0;
                    records.forEach(
                      (rec) => (data1 += rec.get('DIRECT_MATERIAL_AMT'))
                    );
                    records.forEach((rec) => (data2 += rec.get('LINE_AMT')));
                    records.forEach((rec) => (data3 += rec.get('ETC_AMT')));

                    if (data1 + data2 + data3 == 0) {
                      data = 0;
                    } else {
                      data = (data1 / (data1 + data2 + data3)) * 100;
                    }
                    return data;
                  },
                  summaryRenderer: function ( value, summaryData, dataIndex, metaData) {
                    if (value > 0) {
                      metaData.style =
                        'border-bottom:2px solid #3867E8;color:#3867E8';
                      return value > 0
                        ? Ext.util.Format.number(value, '0,000.0')
                        : '';
                    }
                  },
                },
              ],
            },
            {
              text: replaceLocale('조립비'),
              columns: [
                {
                  xtype: 'numbercolumn',
                  text: replaceLocale('단가'),
                  format: '0,000.0',
                  dataIndex: 'LINE_COST',
                  editor: null,
                },
                {
                  xtype: 'numbercolumn',
                  text: replaceLocale('금액'),
                  format: '0,000.0',
                  dataIndex: 'LINE_AMT',
                  width: 120,
                  summaryType: 'sum',
                  editor: null,
                  summaryRenderer: function ( value, summaryData, dataIndex, metaData) {
                    if (value > 0) {
                      metaData.style =
                        'border-bottom:2px solid #3867E8;color:#3867E8';
                      return value > 0
                        ? Ext.util.Format.number(value, '0,000.0')
                        : '';
                    }
                  },
                },
                {
                  xtype: 'numbercolumn',
                  text: replaceLocale('비율(%)'),
                  dataIndex: 'LINE_RATIO',
                  format: '0,000.0',
                  editor: null,
                  summaryType: function (records) {
                    let data1 = 0;
                    let data2 = 0;
                    let data3 = 0;
                    let data = 0;
                    records.forEach(
                      (rec) => (data1 += rec.get('DIRECT_MATERIAL_AMT'))
                    );
                    records.forEach((rec) => (data2 += rec.get('LINE_AMT')));
                    records.forEach((rec) => (data3 += rec.get('ETC_AMT')));

                    if (data1 + data2 + data3 == 0) {
                      data = 0;
                    } else {
                      data = (data2 / (data1 + data2 + data3)) * 100;
                    }
                    return data;
                  },
                  summaryRenderer: function ( value, summaryData, dataIndex, metaData) {
                    if (value > 0) {
                      metaData.style =
                        'border-bottom:2px solid #3867E8;color:#3867E8';
                      return value > 0
                        ? Ext.util.Format.number(value, '0,000.0')
                        : '';
                    }
                  },
                },
              ],
            },
            {
              text: replaceLocale('기타노무비'),
              columns: [
                {
                  xtype: 'numbercolumn',
                  text: replaceLocale('단가'),
                  format: '0,000.0',
                  dataIndex: 'ETC_COST',
                  editor: null,
                },
                {
                  xtype: 'numbercolumn',
                  text: replaceLocale('금액'),
                  format: '0,000.0',
                  dataIndex: 'ETC_AMT',
                  width: 120,
                  summaryType: 'sum',
                  editor: null,
                  summaryRenderer: function ( value, summaryData, dataIndex, metaData) {
                    if (value > 0) {
                      metaData.style =
                        'border-bottom:2px solid #3867E8;color:#3867E8';
                      return value > 0
                        ? Ext.util.Format.number(value, '0,000.0')
                        : '';
                    }
                  },
                },
                {
                  xtype: 'numbercolumn',
                  text: replaceLocale('비율(%)'),
                  dataIndex: 'ETC_RATIO',
                  format: '0,000.0',
                  editor: null,
                  summaryType: function (records) {
                    let data1 = 0;
                    let data2 = 0;
                    let data3 = 0;
                    let data = 0;
                    records.forEach(
                      (rec) => (data1 += rec.get('DIRECT_MATERIAL_AMT'))
                    );
                    records.forEach((rec) => (data2 += rec.get('LINE_AMT')));
                    records.forEach((rec) => (data3 += rec.get('ETC_AMT')));

                    if (data1 + data2 + data3 == 0) {
                      data = 0;
                    } else {
                      data = (data3 / (data1 + data2 + data3)) * 100;
                    }
                    return data;
                  },
                  summaryRenderer: function ( value, summaryData, dataIndex, metaData) {
                    if (value > 0) {
                      metaData.style =
                        'border-bottom:2px solid #3867E8;color:#3867E8';
                      return value > 0
                        ? Ext.util.Format.number(value, '0,000.0')
                        : '';
                    }
                  },
                },
              ],
            },
          ],
        },
        {
          text: replaceLocale('생산실적(수주단가기준)'),
          columns: [
            {
              xtype: 'numbercolumn',
              text: replaceLocale('단가'),
              width: 90,
              dataIndex: 'STANDARD_PRICE',
              editor: null,
            },
            {
              xtype: 'numbercolumn',
              text: replaceLocale('금액<br>(단가*검사합격량)'),
              width: 120,
              dataIndex: 'QC_AMT',
              format: '0,000.0',
              summaryType: 'sum',
              editor: null,
              summaryRenderer: function ( value, summaryData, dataIndex, metaData ) {
                if (value > 0) {
                  metaData.style =
                    'border-bottom:2px solid #3867E8;color:#3867E8';
                  return value > 0
                    ? Ext.util.Format.number(value, '0,000.0')
                    : '';
                }
              },
            },
            {
              xtype: 'numbercolumn',
              text: replaceLocale('금액<br>(단가*생산량)'),
              width: 120,
              dataIndex: 'PROD_AMT',
              format: '0,000.0',
              summaryType: 'sum',
              editor: null,
              summaryRenderer: function ( value, summaryData, dataIndex, metaData ) {
                if (value > 0) {
                  metaData.style =
                    'border-bottom:2px solid #3867E8;color:#3867E8';
                  return value > 0
                    ? Ext.util.Format.number(value, '0,000.0')
                    : '';
                }
              },
            },
          ],
        },
        {
          text: replaceLocale('조립공수'),
          columns: [
            {
              text: replaceLocale('사내'),
              width: 90,
              dataIndex: 'IN_MAN_HOUR',
              editor: null,
              summaryType: function (records) {
                let data;
                records.forEach((rec) => (data = rec.get('OUT_MAN_HOUR_SUM')));
                return data;
              },
              summaryRenderer: function ( value, summaryData, dataIndex, metaData ) {
                metaData.style =
                  'border-bottom:2px solid #3867E8;color:#3867E8';
                return value;
              },
            },
            {
              text: replaceLocale('외주'),
              width: 90,
              dataIndex: 'OUT_MAN_HOUR',
              editor: null,
              summaryType: function (records) {
                let data;
                records.forEach((rec) => (data = rec.get('IN_MAN_HOUR_SUM')));
                return data;
              },
              summaryRenderer: function ( value, summaryData, dataIndex, metaData ) {
                metaData.style =
                  'border-bottom:2px solid #3867E8;color:#3867E8';
                return value;
              },
            },
          ],
        },
        {
          text: replaceLocale('참조사항'),
          dataIndex: 'BIGO',
          editor: null,
        },
		{
          text: replaceLocale('사업부'),
          dataIndex: 'PLANT_NAME',
		  width : 80,
          editor: null,
        },
      ],
    },
  ],
});
