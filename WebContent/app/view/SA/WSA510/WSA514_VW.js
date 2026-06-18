/***************************************************************************
 * 프로그램명 : 영업관리>매출관리>월/분기별 매출 집계
 * 파  일  명 : WSA514_VW
 * 작  성  자 : 손다연
 * 작  성  일 : 2019.04.29
 * 수정이력 
 *    1. 2019.04.29
 *       - 수정자   : 손다연
 *       - 수정내역 : 
 * 수정이력 
 *    1. 2023.06.23
 *       - 수정자   : 감기형
 *       - 수정내역 : 레이아웃 변경

 * 설      명 : 월/분기별 매출 집계 view
 ***************************************************************************/
Ext.define('iPlusERP.view.WSA510.WSA514_VW', {
  extend: 'Ext.panel.Panel',
  xtype: 'WSA514_VW',

  controller: 'WSA514_CT',
  viewModel: 'WSA514_ST',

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
      scrollable: true,
      layout: {
        type: 'hbox',
        align: 'stretch',
      },
      defaults: {
        anchor: '100%',
        flex: 1,
        margin: '0 5 0 0',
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
              items: [
				  {
					  xtype: 'tagfield',
					  itemId: 'cboPlant',
					  fieldLabel: '사업장',
					  emptyText: replaceLocale('사업장'),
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
              ],
            },
            {
              xtype: 'fieldcontainer',
              fieldLabel: replaceLocale('조회년도'),
              layout: 'hbox',
              defaults: {
                flex: 1,
                margin: '0 5 0 0',
              },
              items: [
                {
                  xtype: 'button',
                  itemId: 'btn_ArrowLeft',
                  iconCls: 'x-fa fa-angle-left fa-2x',
                },
                {
                  xtype: 'datefield',
                  itemId: 'df_year',
                  fieldStyle: 'text-align:center;',
                  format: 'Y',
                  width: 113,
                  value: new Date(),
                  readOnly: true,
                  readOnlyCls: 'fieldReadOnlyCls',
                },
                {
                  xtype: 'button',
                  itemId: 'btn_ArrowRight',
                  iconCls: 'x-fa fa-angle-right fa-2x',
                },
              ],
            },
            {
              xtype: 'textfield',
              itemId: 'tf_Search',
              fieldLabel: '통합검색',
              emptyText: '거래처, 품목코드, 품목명, 규격',
              // width: 455,
              width: '100%',
              inputType: 'search',
              checkChangeBuffer: 300,
              enableKeyEvents: true,
            },
          ],
        },
		  {
			  xtype: 'fieldcontainer',
			  items: [
				  {
					  xtype: 'fieldcontainer',
					  layout: 'hbox',
					  items: [
						  {
							  xtype: 'combobox',
							  itemId: 'cboUnit',
							  fieldLabel: '금액단위',
							  queryMode: 'local',
							  displayField: 'CODE_NAME',
							  valueField: 'CODE_ID',
							  bind: {
								  store: '{storeCombo_Unit}',
							  },
							  value: '0',
						  },
					  ],
				  },
				  {
					  xtype: 'fieldcontainer',
					  fieldLabel: replaceLocale('수주 구분'),
					  layout: 'hbox',
					  defaults: {
						  flex: 1,
						  margin: '0 5 0 0',
					  },
					  items: [
						  {
							  xtype: 'checkboxfield',
							  boxLabel: '국내',
							  itemId: 'chkDomestic',
							  name: 'cb_domestic',
							  inputValue: '0',
							  checked: true,
							  margin: '0 20 0 0'   // 오른쪽 여백
						  },
						  {
							  xtype: 'checkboxfield',
							  boxLabel: '해외',
							  itemId: 'chkOverseas',
							  name: 'cb_overseas',
							  inputValue: '1',
							  checked: true
						  }
					  ],
				  },
				  {
					  xtype: 'displayfield',
					  margin: '5 0 0 105',
					  value: '<span style="font-weight:bold; color:#d9534f;">※ 해외건은 출하에서 데이터 취득함</span>'
				  }
			  ],
		  },
      ],
    },
  ],

  items: [
    {
      xtype: 'tabpanel',
      itemId: 'tabpanel_Main',
      flex: 1,
      scrollable: true,
      deferredRender: false,
      activeTab: 0,
      items: [
		{
		         title: '사업장별',
		         itemId: 'tabpanel_00',
		         layout: {
		           type: 'vbox',
		           align: 'stretch',
		         },
		        
		         items: [
		           {
		             xtype: 'gridpanel',
		             itemId: 'grid_00',
		             flex: 1,
		             bind: {
		               store: '{gridStore_00}',
		             },
		             features: [
		               {
		                 ftype: 'summary',
		                 dock: 'top',
		               },
		             ],
		             stateful: true,
		             stateId:
		               'WSA520_grid_00_V1' + window.sessionStorage.getItem('loginFlagUser'),
		             columns: [
		               {
		                 xtype: 'rownumberer',
		                 text: 'No',
		                 width: 50,
		                 menuDisabled: true,
		                 sortable: false,
		                 locked: true,
		                 summaryType: 'sum',
		                 summaryRenderer: function (value, summaryData, dataIndex) {
		                   return '합계';
		                 },
		               },
		               {
		                 dataIndex: 'PLANT_NAME',
		                 text: '사업장',
		                 width: 110,
		                 locked: true,
		                 exportStyle: {
		                   width: 400,
		                 },
		                 // renderer: 'onRenderer_Search1',
		               },
		               {
		                 text: '합계',
		                 locked: true,
		                 align: 'center',
		                 columns: [
							{
		                     xtype: 'numbercolumn',
		                     dataIndex: 'TOTAL_QTY',
		                     text: '수량',
							 align: 'end',
		                     width: 110,
		                     summaryType: 'sum',
		                     summaryRenderer: function (value, summaryData, dataIndex, metaData) {
								  if (value !== null && value !== undefined) {
									  return Ext.util.Format.number(value, '0,000');
								  }
								  return '';
							  },
		                     exportStyle: {
		                       alignment: { horizontal: 'right' },
		                       width: 110,
		                     },
		                     exportRenderer: function(value, meta, record, rowIndex, colIndex, store) {
		                       if (parseFloat(value) > 0) {
		                         value = Ext.util.Format.number(value, '0,000');
		                       } else {
		                         value = '';
		                       }
		                       return value;
		                     },
		                     exportSummaryRenderer: function(value, summaryData, dataIndex, metaData) {
		                       if (value > 0) {
		                         return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
		                       }
		                     },
		                   },
		                   {
		                     xtype: 'numbercolumn',
		                     dataIndex: 'TOTAL_AMT',
		                     text: '금액',
		                     align: 'end',
		                     width: 120,
		                     summaryType: 'sum',
		                     summaryRenderer: function(value, summaryData, dataIndex, metaData) {
								 if (value !== null && value !== undefined) {
									 return Ext.util.Format.number(value, '0,000');
								 }
								 return '';
		                     },
		                     exportStyle: {
		                       alignment: { horizontal: 'right' },
		                       width: 110,
		                     },
		                     exportRenderer: function(value, meta, record, rowIndex, colIndex, store) {
		                       if (parseFloat(value) > 0) {
		                         value = Ext.util.Format.number(value, '0,000');
		                       } else {
		                         value = '';
		                       }
		                       return value;
		                     },
		                     exportSummaryRenderer: function(value, summaryData, dataIndex, metaData) {
		                       if (value > 0) {
		                         return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
		                       }
		                     },
		                   },
		                 ],
		               },
					   {
			             text: '1Q',
			             columns: [
			               {
			                 xtype: 'numbercolumn',
			                 dataIndex: 'Q1_QTY',
			                 text: '수량',
			                 width: 110,
			                 summaryType: 'sum',
			                 summaryRenderer: function (value, summaryData, dataIndex) {
								  if (value !== null && value !== undefined) {
									  return Ext.util.Format.number(value, '0,000');
								  }
								  return '';
							 },
			                 exportStyle: {
			                   alignment: { horizontal: 'right' },
			                   width: 110,
			                 },
			                 exportRenderer: function(value, meta, record, rowIndex, colIndex, store) {
			                   if (parseFloat(value) > 0) {
			                     value = Ext.util.Format.number(value, '0,000');
			                   } else {
			                     value = '';
			                   }
			                   return value;
			                 },
			                 exportSummaryRenderer: function(value, summaryData, dataIndex, metaData) {
			                   if (value > 0) {
			                     return value > 0
			                       ? Ext.util.Format.number(value, '0,000')
			                       : '';
			                   }
			                 },
			               },

			               {
			                 xtype: 'numbercolumn',
			                 dataIndex: 'Q1_AMT',
			                 text: '금액',
			                 width: 120,
							 align: 'end',
			                 summaryType: 'sum',
			                 summaryRenderer: function (value, summaryData, dataIndex) {
								  if (value !== null && value !== undefined) {
									  return Ext.util.Format.number(value, '0,000');
								  }
								  return '';
							 },
			                 exportStyle: {
			                   alignment: { horizontal: 'right' },
			                   width: 110,
			                 },
			                 exportRenderer: function(value, meta, record, rowIndex, colIndex, store) {
			                   if (parseFloat(value) > 0) {
			                     value = Ext.util.Format.number(value, '0,000');
			                   } else {
			                     value = '';
			                   }
			                   return value;
			                 },
			                 exportSummaryRenderer: function(value, summaryData, dataIndex, metaData) {
			                   if (value > 0) {
			                     return value > 0
			                       ? Ext.util.Format.number(value, '0,000')
			                       : '';
			                   }
			                 },
			               },
			             ],
			           },
			           {
			             text: '2Q',
			             columns: [
			               {
			                 xtype: 'numbercolumn',
			                 dataIndex: 'Q2_QTY',
			                 text: '수량',
			                 width: 110,
			                 summaryType: 'sum',
			                 summaryRenderer: function(value, summaryData, dataIndex) {
								 if (value !== null && value !== undefined) {
									 return Ext.util.Format.number(value, '0,000');
								 }
								 return '';
			                 },
			                 exportStyle: {
			                   alignment: { horizontal: 'right' },
			                   width: 110,
			                 },
			                 exportRenderer: function(value, meta, record, rowIndex, colIndex, store) {
			                   if (parseFloat(value) > 0) {
			                     value = Ext.util.Format.number(value, '0,000');
			                   } else {
			                     value = '';
			                   }
			                   return value;
			                 },
			                 exportSummaryRenderer: function(value, summaryData, dataIndex, metaData) {
			                   if (value > 0) {
			                     return value > 0
			                       ? Ext.util.Format.number(value, '0,000')
			                       : '';
			                   }
			                 },
			               },
			               
			               {
			                 xtype: 'numbercolumn',
			                 dataIndex: 'Q2_AMT',
			                 text: '금액',
			                 width: 120,
							 align: 'end',
			                 summaryType: 'sum',
			                 summaryRenderer: function(value, summaryData, dataIndex) {
								 if (value !== null && value !== undefined) {
									 return Ext.util.Format.number(value, '0,000');
								 }
								 return '';
			                 },
			                 exportStyle: {
			                   alignment: { horizontal: 'right' },
			                   width: 110,
			                 },
			                 exportRenderer: function(value, meta, record, rowIndex, colIndex, store) {
			                   if (parseFloat(value) > 0) {
			                     value = Ext.util.Format.number(value, '0,000');
			                   } else {
			                     value = '';
			                   }
			                   return value;
			                 },
			                 exportSummaryRenderer: function(value, summaryData, dataIndex, metaData) {
			                   if (value > 0) {
			                     return value > 0
			                       ? Ext.util.Format.number(value, '0,000')
			                       : '';
			                   }
			                 },
			               },
			             ],
			           },
			           {
			             text: '3Q',
			             columns: [
			               {
			                 xtype: 'numbercolumn',
			                 dataIndex: 'Q3_QTY',
			                 text: '수량',
			                 width: 110,
			                 summaryType: 'sum',
			                 summaryRenderer: function(value, summaryData, dataIndex) {
								 if (value !== null && value !== undefined) {
									 return Ext.util.Format.number(value, '0,000');
								 }
								 return '';
			                 },
			                 exportStyle: {
			                   alignment: { horizontal: 'right' },
			                   width: 110,
			                 },
			                 exportRenderer: function(value, meta, record, rowIndex, colIndex, store) {
			                   if (parseFloat(value) > 0) {
			                     value = Ext.util.Format.number(value, '0,000');
			                   } else {
			                     value = '';
			                   }
			                   return value;
			                 },
			                 exportSummaryRenderer: function(value, summaryData, dataIndex, metaData) {
			                   if (value > 0) {
			                     return value > 0
			                       ? Ext.util.Format.number(value, '0,000')
			                       : '';
			                   }
			                 },
			               },
			               
			               {
			                 xtype: 'numbercolumn',
			                 dataIndex: 'Q3_AMT',
			                 text: '금액',
			                 width: 120,
							 align: 'end',
			                 summaryType: 'sum',
			                 summaryRenderer: function(value, summaryData, dataIndex) {
								 if (value !== null && value !== undefined) {
									 return Ext.util.Format.number(value, '0,000');
								 }
								 return '';
			                 },
			                 exportStyle: {
			                   alignment: { horizontal: 'right' },
			                   width: 110,
			                 },
			                 exportRenderer: function(value, meta, record, rowIndex, colIndex, store) {
			                   if (parseFloat(value) > 0) {
			                     value = Ext.util.Format.number(value, '0,000');
			                   } else {
			                     value = '';
			                   }
			                   return value;
			                 },
			                 exportSummaryRenderer: function(value, summaryData, dataIndex, metaData) {
			                   if (value > 0) {
			                     return value > 0
			                       ? Ext.util.Format.number(value, '0,000')
			                       : '';
			                   }
			                 },
			               },
			             ],
			           },
			           {
			             text: '4Q',
			             columns: [
			               {
			                 dataIndex: 'Q4_QTY',
			                 text: '수량',
			                 width: 110,
							 align: 'end',
			                 summaryType: 'sum',
			                 summaryRenderer: function(value, summaryData, dataIndex) {
								 if (value !== null && value !== undefined) {
									 return Ext.util.Format.number(value, '0,000');
								 }
								 return '';
			                 },
			                 exportStyle: {
			                   alignment: { horizontal: 'right' },
			                   width: 110,
			                 },
			                 exportRenderer: function(value, meta, record, rowIndex, colIndex, store) {
			                   if (parseFloat(value) > 0) {
			                     value = Ext.util.Format.number(value, '0,000');
			                   } else {
			                     value = '';
			                   }
			                   return value;
			                 },
			                 exportSummaryRenderer: function(value, summaryData, dataIndex, metaData) {
			                   if (value > 0) {
			                     return value > 0
			                       ? Ext.util.Format.number(value, '0,000')
			                       : '';
			                   }
			                 },
			               },
			               
			               {
			                 xtype: 'numbercolumn',
			                 dataIndex: 'Q4_AMT',
			                 text: '금액',
			                 width: 120,
							 align: 'end',
			                 summaryType: 'sum',
			                 summaryRenderer: function(value, summaryData, dataIndex) {
								 if (value !== null && value !== undefined) {
									 return Ext.util.Format.number(value, '0,000');
								 }
								 return '';
			                 },
			                 exportStyle: {
			                   alignment: { horizontal: 'right' },
			                   width: 110,
			                 },
			                 exportRenderer: function(value, meta, record, rowIndex, colIndex, store) {
			                   if (parseFloat(value) > 0) {
			                     value = Ext.util.Format.number(value, '0,000');
			                   } else {
			                     value = '';
			                   }
			                   return value;
			                 },
			                 exportSummaryRenderer: function(value, summaryData, dataIndex, metaData) {
			                   if (value > 0) {
			                     return value > 0
			                       ? Ext.util.Format.number(value, '0,000')
			                       : '';
			                   }
			                 },
			               },
			             ],
			           },
		               {
		                 text: '1월',
		                 columns: [
		                   {
		                     xtype: 'numbercolumn',
		                     dataIndex: 'MONTH1_QTY',
		                     text: '수량',
		                     width: 110,
		                     summaryType: 'sum',
		                     summaryRenderer: function (value, summaryData, dataIndex, metaData) {
								  if (value !== null && value !== undefined) {
									  return Ext.util.Format.number(value, '0,000');
								  }
								  return '';
							  },
		                     exportStyle: {
		                       alignment: { horizontal: 'right' },
		                       width: 110,
		                     },
		                     exportRenderer: function(value, meta, record, rowIndex, colIndex, store) {
		                       if (parseFloat(value) > 0) {
		                         value = Ext.util.Format.number(value, '0,000');
		                       } else {
		                         value = '';
		                       }
		                       return value;
		                     },
		                     exportSummaryRenderer: function(value, summaryData, dataIndex, metaData) {
		                       if (value > 0) {
		                         return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
		                       }
		                     },
		                   },
		                   {
		                     xtype: 'numbercolumn',
		                     dataIndex: 'MONTH1_AMT',
		                     text: '금액',
		                     width: 110,
		                     summaryType: 'sum',
		                     summaryRenderer: function (value, summaryData, dataIndex, metaData) {
								  if (value !== null && value !== undefined) {
									  return Ext.util.Format.number(value, '0,000');
								  }
								  return '';
							  },
		                     exportStyle: {
		                       alignment: { horizontal: 'right' },
		                       width: 110,
		                     },
		                     exportRenderer: function(value, meta, record, rowIndex, colIndex, store) {
		                       if (parseFloat(value) > 0) {
		                         value = Ext.util.Format.number(value, '0,000');
		                       } else {
		                         value = '';
		                       }
		                       return value;
		                     },
		                     exportSummaryRenderer: function(value, summaryData, dataIndex, metaData) {
		                       if (value > 0) {
		                         return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
		                       }
		                     },
		                   },
		                 ],
		               },
		               {
		                 text: '2월',
		                 columns: [
		                   {
		                     xtype: 'numbercolumn',
		                     dataIndex: 'MONTH2_QTY',
		                     text: '수량',
		                     width: 110,
		                     summaryType: 'sum',
		                     summaryRenderer: function (value, summaryData, dataIndex, metaData) {
								  if (value !== null && value !== undefined) {
									  return Ext.util.Format.number(value, '0,000');
								  }
								  return '';
							  },
		                     exportStyle: {
		                       alignment: { horizontal: 'right' },
		                       width: 110,
		                     },
		                     exportRenderer: function(value, meta, record, rowIndex, colIndex, store) {
		                       if (parseFloat(value) > 0) {
		                         value = Ext.util.Format.number(value, '0,000');
		                       } else {
		                         value = '';
		                       }
		                       return value;
		                     },
		                     exportSummaryRenderer: function(value, summaryData, dataIndex, metaData) {
		                       if (value > 0) {
		                         return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
		                       }
		                     },
		                   },
		                   {
		                     xtype: 'numbercolumn',
		                     dataIndex: 'MONTH2_AMT',
		                     text: '금액',
		                     width: 110,
		                     summaryType: 'sum',
		                     summaryRenderer: function (value, summaryData, dataIndex, metaData) {
								  if (value !== null && value !== undefined) {
									  return Ext.util.Format.number(value, '0,000');
								  }
								  return '';
							  },
		                     exportStyle: {
		                       alignment: { horizontal: 'right' },
		                       width: 110,
		                     },
		                     exportRenderer: function(value, meta, record, rowIndex, colIndex, store) {
		                       if (parseFloat(value) > 0) {
		                         value = Ext.util.Format.number(value, '0,000');
		                       } else {
		                         value = '';
		                       }
		                       return value;
		                     },
		                     exportSummaryRenderer: function(value, summaryData, dataIndex, metaData) {
		                       if (value > 0) {
		                         return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
		                       }
		                     },
		                   },
		                 ],
		               },
		               {
		                 text: '3월',
		                 columns: [
		                   {
		                     xtype: 'numbercolumn',
		                     dataIndex: 'MONTH3_QTY',
		                     text: '수량',
		                     width: 110,
		                     summaryType: 'sum',
		                     summaryRenderer: function (value, summaryData, dataIndex, metaData) {
								  if (value !== null && value !== undefined) {
									  return Ext.util.Format.number(value, '0,000');
								  }
								  return '';
							  },
		                     exportStyle: {
		                       alignment: { horizontal: 'right' },
		                       width: 110,
		                     },
		                     exportRenderer: function(value, meta, record, rowIndex, colIndex, store) {
		                       if (parseFloat(value) > 0) {
		                         value = Ext.util.Format.number(value, '0,000');
		                       } else {
		                         value = '';
		                       }
		                       return value;
		                     },
		                     exportSummaryRenderer: function(value, summaryData, dataIndex, metaData) {
		                       if (value > 0) {
		                         return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
		                       }
		                     },
		                   },
		                   {
		                     dataIndex: 'MONTH3_AMT',
		                     text: '금액',
		                     width: 110,
		                     summaryType: 'sum',
		                     summaryRenderer: function (value, summaryData, dataIndex, metaData) {
								  if (value !== null && value !== undefined) {
									  return Ext.util.Format.number(value, '0,000');
								  }
								  return '';
							  },
		                     exportStyle: {
		                       alignment: { horizontal: 'right' },
		                       width: 110,
		                     },
		                     exportRenderer: function(value, meta, record, rowIndex, colIndex, store) {
		                       if (parseFloat(value) > 0) {
		                         value = Ext.util.Format.number(value, '0,000');
		                       } else {
		                         value = '';
		                       }
		                       return value;
		                     },
		                     exportSummaryRenderer: function(value, summaryData, dataIndex, metaData) {
		                       if (value > 0) {
		                         return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
		                       }
		                     },
		                   },
		                 ],
		               },
		               {
		                 text: '4월',
		                 columns: [
		                   {
		                     xtype: 'numbercolumn',
		                     dataIndex: 'MONTH4_QTY',
		                     text: '수량',
		                     width: 110,
		                     summaryType: 'sum',
		                     summaryRenderer: function (value, summaryData, dataIndex, metaData) {
								  if (value !== null && value !== undefined) {
									  return Ext.util.Format.number(value, '0,000');
								  }
								  return '';
							  },
		                     exportStyle: {
		                       alignment: { horizontal: 'right' },
		                       width: 110,
		                     },
		                     exportRenderer: function(value, meta, record, rowIndex, colIndex, store) {
		                       if (parseFloat(value) > 0) {
		                         value = Ext.util.Format.number(value, '0,000');
		                       } else {
		                         value = '';
		                       }
		                       return value;
		                     },
		                     exportSummaryRenderer: function(value, summaryData, dataIndex, metaData) {
		                       if (value > 0) {
		                         return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
		                       }
		                     },
		                   },
		                   
		                   {
		                     xtype: 'numbercolumn',
		                     dataIndex: 'MONTH4_AMT',
		                     text: '금액',
		                     width: 110,
		                     summaryType: 'sum',
		                     summaryRenderer: function (value, summaryData, dataIndex, metaData) {
								  if (value !== null && value !== undefined) {
									  return Ext.util.Format.number(value, '0,000');
								  }
								  return '';
							  },
		                     exportStyle: {
		                       alignment: { horizontal: 'right' },
		                       width: 110,
		                     },
		                     exportRenderer: function(value, meta, record, rowIndex, colIndex, store) {
		                       if (parseFloat(value) > 0) {
		                         value = Ext.util.Format.number(value, '0,000');
		                       } else {
		                         value = '';
		                       }
		                       return value;
		                     },
		                     exportSummaryRenderer: function(value, summaryData, dataIndex, metaData) {
		                       if (value > 0) {
		                         return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
		                       }
		                     },
		                   },
		                 ],
		               },
		               {
		                 text: '5월',
		                 columns: [
		                   {
		                     xtype: 'numbercolumn',
		                     dataIndex: 'MONTH5_QTY',
		                     text: '수량',
		                     width: 110,
		                     summaryType: 'sum',
		                     summaryRenderer: function (value, summaryData, dataIndex, metaData) {
								  if (value !== null && value !== undefined) {
									  return Ext.util.Format.number(value, '0,000');
								  }
								  return '';
							  },
		                     exportStyle: {
		                       alignment: { horizontal: 'right' },
		                       width: 110,
		                     },
		                     exportRenderer: function(value, meta, record, rowIndex, colIndex, store) {
		                       if (parseFloat(value) > 0) {
		                         value = Ext.util.Format.number(value, '0,000');
		                       } else {
		                         value = '';
		                       }
		                       return value;
		                     },
		                     exportSummaryRenderer: function(value, summaryData, dataIndex, metaData) {
		                       if (value > 0) {
		                         return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
		                       }
		                     },
		                   },
		                   
		                   {
		                     xtype: 'numbercolumn',
		                     dataIndex: 'MONTH5_AMT',
		                     text: '금액',
		                     width: 110,
		                     summaryType: 'sum',
		                     summaryRenderer: function (value, summaryData, dataIndex, metaData) {
								  if (value !== null && value !== undefined) {
									  return Ext.util.Format.number(value, '0,000');
								  }
								  return '';
							  },
		                     exportStyle: {
		                       alignment: { horizontal: 'right' },
		                       width: 110,
		                     },
		                     exportRenderer: function(value, meta, record, rowIndex, colIndex, store) {
		                       if (parseFloat(value) > 0) {
		                         value = Ext.util.Format.number(value, '0,000');
		                       } else {
		                         value = '';
		                       }
		                       return value;
		                     },
		                     exportSummaryRenderer: function(value, summaryData, dataIndex, metaData) {
		                       if (value > 0) {
		                         return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
		                       }
		                     },
		                   },
		                 ],
		               },
		               {
		                 text: '6월',
		                 columns: [
		                   {
		                     xtype: 'numbercolumn',
		                     dataIndex: 'MONTH6_QTY',
		                     text: '수량',
		                     width: 110,
		                     summaryType: 'sum',
		                     summaryRenderer: function (value, summaryData, dataIndex, metaData) {
								  if (value !== null && value !== undefined) {
									  return Ext.util.Format.number(value, '0,000');
								  }
								  return '';
							  },
		                     exportStyle: {
		                       alignment: { horizontal: 'right' },
		                       width: 110,
		                     },
		                     exportRenderer: function(value, meta, record, rowIndex, colIndex, store) {
		                       if (parseFloat(value) > 0) {
		                         value = Ext.util.Format.number(value, '0,000');
		                       } else {
		                         value = '';
		                       }
		                       return value;
		                     },
		                     exportSummaryRenderer: function(value, summaryData, dataIndex, metaData) {
		                       if (value > 0) {
		                         return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
		                       }
		                     },
		                   },
		                   
		                   {
		                     xtype: 'numbercolumn',
		                     dataIndex: 'MONTH6_AMT',
		                     text: '금액',
		                     width: 110,
		                     summaryType: 'sum',
		                     summaryRenderer: function (value, summaryData, dataIndex, metaData) {
								  if (value !== null && value !== undefined) {
									  return Ext.util.Format.number(value, '0,000');
								  }
								  return '';
							  },
		                     exportStyle: {
		                       alignment: { horizontal: 'right' },
		                       width: 110,
		                     },
		                     exportRenderer: function(value, meta, record, rowIndex, colIndex, store) {
		                       if (parseFloat(value) > 0) {
		                         value = Ext.util.Format.number(value, '0,000');
		                       } else {
		                         value = '';
		                       }
		                       return value;
		                     },
		                     exportSummaryRenderer: function(value, summaryData, dataIndex, metaData) {
		                       if (value > 0) {
		                         return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
		                       }
		                     },
		                   },
		                 ],
		               },
		               {
		                 text: '7월',
		                 columns: [
		                   {
		                     xtype: 'numbercolumn',
		                     dataIndex: 'MONTH7_QTY',
		                     text: '수량',
		                     align: 'end',
		                     width: 110,
		                     summaryType: 'sum',
		                     summaryRenderer: function (value, summaryData, dataIndex, metaData) {
								  if (value !== null && value !== undefined) {
									  return Ext.util.Format.number(value, '0,000');
								  }
								  return '';
							  },
		                     exportStyle: {
		                       alignment: { horizontal: 'right' },
		                       width: 110,
		                     },
		                     exportRenderer: function(value, meta, record, rowIndex, colIndex, store) {
		                       if (parseFloat(value) > 0) {
		                         value = Ext.util.Format.number(value, '0,000');
		                       } else {
		                         value = '';
		                       }
		                       return value;
		                     },
		                     exportSummaryRenderer: function(value, summaryData, dataIndex, metaData) {
		                       if (value > 0) {
		                         return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
		                       }
		                     },
		                   },
		                   
		                   {
		                     xtype: 'numbercolumn',
		                     dataIndex: 'MONTH7_AMT',
		                     text: '금액',
		                     width: 110,
		                     summaryType: 'sum',
		                     summaryRenderer: function (value, summaryData, dataIndex, metaData) {
								  if (value !== null && value !== undefined) {
									  return Ext.util.Format.number(value, '0,000');
								  }
								  return '';
							  },
		                     exportStyle: {
		                       alignment: { horizontal: 'right' },
		                       width: 110,
		                     },
		                     exportRenderer: function(value, meta, record, rowIndex, colIndex, store) {
		                       if (parseFloat(value) > 0) {
		                         value = Ext.util.Format.number(value, '0,000');
		                       } else {
		                         value = '';
		                       }
		                       return value;
		                     },
		                     exportSummaryRenderer: function(value, summaryData, dataIndex, metaData) {
		                       if (value > 0) {
		                         return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
		                       }
		                     },
		                   },
		                 ],
		               },
		               {
		                 text: '8월',
		                 columns: [
		                   {
		                     xtype: 'numbercolumn',
		                     dataIndex: 'MONTH8_QTY',
		                     text: '수량',
		                     width: 110,
		                     summaryType: 'sum',
		                     summaryRenderer: function (value, summaryData, dataIndex, metaData) {
								  if (value !== null && value !== undefined) {
									  return Ext.util.Format.number(value, '0,000');
								  }
								  return '';
							  },
		                     exportStyle: {
		                       alignment: { horizontal: 'right' },
		                       width: 110,
		                     },
		                     exportRenderer: function(value, meta, record, rowIndex, colIndex, store) {
		                       if (parseFloat(value) > 0) {
		                         value = Ext.util.Format.number(value, '0,000');
		                       } else {
		                         value = '';
		                       }
		                       return value;
		                     },
		                     exportSummaryRenderer: function(value, summaryData, dataIndex, metaData) {
		                       if (value > 0) {
		                         return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
		                       }
		                     },
		                   },

		                   {
		                     xtype: 'numbercolumn',
		                     dataIndex: 'MONTH8_AMT',
		                     text: '금액',
		                     width: 110,
		                     summaryType: 'sum',
		                     summaryRenderer: function (value, summaryData, dataIndex, metaData) {
								  if (value !== null && value !== undefined) {
									  return Ext.util.Format.number(value, '0,000');
								  }
								  return '';
							  },
		                     exportStyle: {
		                       alignment: { horizontal: 'right' },
		                       width: 110,
		                     },
		                     exportRenderer: function(value, meta, record, rowIndex, colIndex, store) {
		                       if (parseFloat(value) > 0) {
		                         value = Ext.util.Format.number(value, '0,000');
		                       } else {
		                         value = '';
		                       }
		                       return value;
		                     },
		                     exportSummaryRenderer: function(value, summaryData, dataIndex, metaData) {
		                       if (value > 0) {
		                         return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
		                       }
		                     },
		                   },
		                 ],
		               },
		               {
		                 text: '9월',
		                 columns: [
		                   {
		                     xtype: 'numbercolumn',
		                     dataIndex: 'MONTH9_QTY',
		                     text: '수량',
		                     width: 110,
		                     summaryType: 'sum',
		                     summaryRenderer: function (value, summaryData, dataIndex, metaData) {
								  if (value !== null && value !== undefined) {
									  return Ext.util.Format.number(value, '0,000');
								  }
								  return '';
							  },
		                     exportStyle: {
		                       alignment: { horizontal: 'right' },
		                       width: 110,
		                     },
		                     exportRenderer: function(value, meta, record, rowIndex, colIndex, store) {
		                       if (parseFloat(value) > 0) {
		                         value = Ext.util.Format.number(value, '0,000');
		                       } else {
		                         value = '';
		                       }
		                       return value;
		                     },
		                     exportSummaryRenderer: function(value, summaryData, dataIndex, metaData) {
		                       if (value > 0) {
		                         return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
		                       }
		                     },
		                   },
		                   {
		                     xtype: 'numbercolumn',
		                     dataIndex: 'MONTH9_AMT',
		                     text: '금액',
		                     width: 110,
		                     summaryType: 'sum',
		                     summaryRenderer: function (value, summaryData, dataIndex, metaData) {
								  if (value !== null && value !== undefined) {
									  return Ext.util.Format.number(value, '0,000');
								  }
								  return '';
							  },
		                     exportStyle: {
		                       alignment: { horizontal: 'right' },
		                       width: 110,
		                     },
		                     exportRenderer: function(value, meta, record, rowIndex, colIndex, store) {
		                       if (parseFloat(value) > 0) {
		                         value = Ext.util.Format.number(value, '0,000');
		                       } else {
		                         value = '';
		                       }
		                       return value;
		                     },
		                     exportSummaryRenderer: function(value, summaryData, dataIndex, metaData) {
		                       if (value > 0) {
		                         return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
		                       }
		                     },
		                   },
		                 ],
		               },
		               {
		                 text: '10월',
		                 columns: [
		                   {
		                     xtype: 'numbercolumn',
		                     dataIndex: 'MONTH10_QTY',
		                     text: '수량',
		                     width: 110,
		                     summaryType: 'sum',
		                     summaryRenderer: function (value, summaryData, dataIndex, metaData) {
								  if (value !== null && value !== undefined) {
									  return Ext.util.Format.number(value, '0,000');
								  }
								  return '';
							  },
		                     exportStyle: {
		                       alignment: { horizontal: 'right' },
		                       width: 110,
		                     },
		                     exportRenderer: function(value, meta, record, rowIndex, colIndex, store) {
		                       if (parseFloat(value) > 0) {
		                         value = Ext.util.Format.number(value, '0,000');
		                       } else {
		                         value = '';
		                       }
		                       return value;
		                     },
		                     exportSummaryRenderer: function(value, summaryData, dataIndex, metaData) {
		                       if (value > 0) {
		                         return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
		                       }
		                     },
		                   },

		                   {
		                     xtype: 'numbercolumn',
		                     dataIndex: 'MONTH10_AMT',
		                     text: '금액',
		                     width: 110,
		                     summaryType: 'sum',
		                     summaryRenderer: function (value, summaryData, dataIndex, metaData) {
								  if (value !== null && value !== undefined) {
									  return Ext.util.Format.number(value, '0,000');
								  }
								  return '';
							  },
		                     exportStyle: {
		                       alignment: { horizontal: 'right' },
		                       width: 110,
		                     },
		                     exportRenderer: function(value, meta, record, rowIndex, colIndex, store) {
		                       if (parseFloat(value) > 0) {
		                         value = Ext.util.Format.number(value, '0,000');
		                       } else {
		                         value = '';
		                       }
		                       return value;
		                     },
		                     exportSummaryRenderer: function(value, summaryData, dataIndex, metaData) {
		                       if (value > 0) {
		                         return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
		                       }
		                     },
		                   },
		                 ],
		               },
		               {
		                 text: '11월',
		                 columns: [
		                   {
		                     xtype: 'numbercolumn',
		                     dataIndex: 'MONTH11_QTY',
		                     text: '수량',
		                     width: 110,
		                     summaryType: 'sum',
		                     summaryRenderer: function (value, summaryData, dataIndex, metaData) {
								  if (value !== null && value !== undefined) {
									  return Ext.util.Format.number(value, '0,000');
								  }
								  return '';
							  },
		                     exportStyle: {
		                       alignment: { horizontal: 'right' },
		                       width: 110,
		                     },
		                     exportRenderer: function(value, meta, record, rowIndex, colIndex, store) {
		                       if (parseFloat(value) > 0) {
		                         value = Ext.util.Format.number(value, '0,000');
		                       } else {
		                         value = '';
		                       }
		                       return value;
		                     },
		                     exportSummaryRenderer: function(value, summaryData, dataIndex, metaData) {
		                       if (value > 0) {
		                         return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
		                       }
		                     },
		                   },

		                   {
		                     xtype: 'numbercolumn',
		                     dataIndex: 'MONTH11_AMT',
		                     text: '금액',
		                     width: 110,
		                     summaryType: 'sum',
		                     summaryRenderer: function (value, summaryData, dataIndex, metaData) {
								  if (value !== null && value !== undefined) {
									  return Ext.util.Format.number(value, '0,000');
								  }
								  return '';
							  },
		                     exportStyle: {
		                       alignment: { horizontal: 'right' },
		                       width: 110,
		                     },
		                     exportRenderer: function(value, meta, record, rowIndex, colIndex, store) {
		                       if (parseFloat(value) > 0) {
		                         value = Ext.util.Format.number(value, '0,000');
		                       } else {
		                         value = '';
		                       }
		                       return value;
		                     },
		                     exportSummaryRenderer: function(value, summaryData, dataIndex, metaData) {
		                       if (value > 0) {
		                         return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
		                       }
		                     },
		                   },
		                 ],
		               },
		               {
		                 text: '12월',
		                 columns: [
		                   {
		                     xtype: 'numbercolumn',
		                     dataIndex: 'MONTH12_QTY',
		                     text: '수량',
		                     width: 110,
		                     summaryType: 'sum',
		                     summaryRenderer: function (value, summaryData, dataIndex, metaData) {
								  if (value !== null && value !== undefined) {
									  return Ext.util.Format.number(value, '0,000');
								  }
								  return '';
							  },
		                     exportStyle: {
		                       alignment: { horizontal: 'right' },
		                       width: 110,
		                     },
		                     exportRenderer: function(value, meta, record, rowIndex, colIndex, store) {
		                       if (parseFloat(value) > 0) {
		                         value = Ext.util.Format.number(value, '0,000');
		                       } else {
		                         value = '';
		                       }
		                       return value;
		                     },
		                     exportSummaryRenderer: function(value, summaryData, dataIndex, metaData) {
		                       if (value > 0) {
		                         return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
		                       }
		                     },
		                   },
		                  
		                   {
		                     xtype: 'numbercolumn',
		                     dataIndex: 'MONTH12_AMT',
		                     text: '금액',
		                     width: 110,
		                     summaryType: 'sum',
		                     summaryRenderer: function (value, summaryData, dataIndex, metaData) {
								  if (value !== null && value !== undefined) {
									  return Ext.util.Format.number(value, '0,000');
								  }
								  return '';
							  },
		                     exportStyle: {
		                       alignment: { horizontal: 'right' },
		                       width: 110,
		                     },
		                     exportRenderer: function(value, meta, record, rowIndex, colIndex, store) {
		                       if (parseFloat(value) > 0) {
		                         value = Ext.util.Format.number(value, '0,000');
		                       } else {
		                         value = '';
		                       }
		                       return value;
		                     },
		                     exportSummaryRenderer: function(value, summaryData, dataIndex, metaData) {
		                       if (value > 0) {
		                         return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
		                       }
		                     },
		                   },
		                 ],
		               },
		             ],
		           },
		         ],
		       },
        {
          title: '거래처별',
          itemId: 'tabpanel_01',
          layout: {
            type: 'vbox',
            align: 'stretch',
          },
          items: [
            {
              xtype: 'gridpanel',
              itemId: 'grid_01',
              flex: 1,
              bind: {
                store: '{gridStore_01}',
              },
              features: [
                {
                  ftype: 'summary',
                  dock: 'top',
                },
              ],
              stateful: true,
              stateId: 'WSA514_grid_01_V1' + window.sessionStorage.getItem('loginFlagUser'),
              columns: [
                {
                  xtype: 'rownumberer',
                  summaryType: 'sum',
                  summaryRenderer: function (value, summaryData, dataIndex) {
                    return '합계';
                  },
                },
                {
                  dataIndex: 'CUSTOMER_NAME',
                  text: '거래처',
                  width: 100,
                  exportStyle: {
                    width: 400,
                  },
                  renderer: 'onRenderer_Search',
                },
                {
                  text: '합계',
                  align: 'center',
                  columns: [
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'TOTAL_QTY',
                      text: '수량',
                      width: 100,
                      summaryType: 'sum',
                      summaryRenderer: function (value, summaryData, dataIndex, metaData) {
						  if (value !== null && value !== undefined) {
							  return Ext.util.Format.number(value, '0,000');
						  }
						  return '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 120,
                      },
                      exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportsummaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                          return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                        }
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'TOTAL_AMT',
                      text: '금액',
                      align: 'end',
                      width: 100,
                      summaryType: 'sum',
                      summaryRenderer: function (value, summaryData, dataIndex, metaData) {
						  if (value !== null && value !== undefined) {
							  return Ext.util.Format.number(value, '0,000');
						  }
						  return '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 120,
                      },
                      exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportsummaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                          return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                        }
                      },
                    },
                  ],
                },
                {
                  text: '1Q',
                  columns: [
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'Q1_QTY',
                      text: '수량',
                      width: 100,
                      summaryType: 'sum',
                      summaryRenderer: function (value, summaryData, dataIndex) {
						  if (value !== null && value !== undefined) {
							  return Ext.util.Format.number(value, '0,000');
						  }
						  return '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 120,
                      },
                      exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportsummaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                          return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                        }
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'Q1_AMT',
                      text: '금액',
                      width: 100,
                      summaryType: 'sum',
                      summaryRenderer: function (value, summaryData, dataIndex) {
						  if (value !== null && value !== undefined) {
							  return Ext.util.Format.number(value, '0,000');
						  }
						  return '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 120,
                      },
                      exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportsummaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                          return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                        }
                      },
                    },
                  ],
                },
                {
                  text: '2Q',
                  columns: [
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'Q2_QTY',
                      text: '수량',
                      width: 100,
                      summaryType: 'sum',
                      summaryRenderer: function (value, summaryData, dataIndex) {
						  if (value !== null && value !== undefined) {
							  return Ext.util.Format.number(value, '0,000');
						  }
						  return '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 120,
                      },
                      exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportsummaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                          return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                        }
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'Q2_AMT',
                      text: '금액',
                      width: 100,
                      summaryType: 'sum',
                      summaryRenderer: function (value, summaryData, dataIndex) {
						  if (value !== null && value !== undefined) {
							  return Ext.util.Format.number(value, '0,000');
						  }
						  return '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 120,
                      },
                      exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportsummaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                          return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                        }
                      },
                    },
                  ],
                },
                {
                  text: '3Q',
                  columns: [
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'Q3_QTY',
                      text: '수량',
                      width: 100,
                      summaryType: 'sum',
                      summaryRenderer: function (value, summaryData, dataIndex) {
						  if (value !== null && value !== undefined) {
							  return Ext.util.Format.number(value, '0,000');
						  }
						  return '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 120,
                      },
                      exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportsummaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                          return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                        }
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'Q3_AMT',
                      text: '금액',
                      width: 100,
                      summaryType: 'sum',
                      summaryRenderer: function (value, summaryData, dataIndex) {
						  if (value !== null && value !== undefined) {
							  return Ext.util.Format.number(value, '0,000');
						  }
						  return '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 120,
                      },
                      exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportsummaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                          return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                        }
                      },
                    },
                  ],
                },
                {
                  text: '4Q',
                  columns: [
                    {
                      dataIndex: 'Q4_QTY',
                      text: '수량',
                      width: 100,
                      summaryType: 'sum',
                      summaryRenderer: function (value, summaryData, dataIndex) {
						  if (value !== null && value !== undefined) {
							  return Ext.util.Format.number(value, '0,000');
						  }
						  return '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 120,
                      },
                      exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportsummaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                          return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                        }
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'Q4_AMT',
                      text: '금액',
                      width: 100,
                      summaryType: 'sum',
                      summaryRenderer: function (value, summaryData, dataIndex) {
						  if (value !== null && value !== undefined) {
							  return Ext.util.Format.number(value, '0,000');
						  }
						  return '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 120,
                      },
                      exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportsummaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                          return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                        }
                      },
                    },
                  ],
                },
                {
                  text: '1월',
                  columns: [
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH1_QTY',
                      text: '수량',
                      width: 100,
                      summaryType: 'sum',
                      summaryRenderer: function (value, summaryData, dataIndex) {
						  if (value !== null && value !== undefined) {
							  return Ext.util.Format.number(value, '0,000');
						  }
						  return '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 120,
                      },
                      exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportsummaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                          return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                        }
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH1_AMT',
                      text: '금액',
                      width: 100,
                      summaryType: 'sum',
                      summaryRenderer: function (value, summaryData, dataIndex) {
						  if (value !== null && value !== undefined) {
							  return Ext.util.Format.number(value, '0,000');
						  }
						  return '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 120,
                      },
                      exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportsummaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                          return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                        }
                      },
                    },
                  ],
                },
                {
                  text: '2월',
                  columns: [
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH2_QTY',
                      text: '수량',
                      width: 100,
                      summaryType: 'sum',
                      summaryRenderer: function (value, summaryData, dataIndex) {
						  if (value !== null && value !== undefined) {
							  return Ext.util.Format.number(value, '0,000');
						  }
						  return '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 120,
                      },
                      exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportsummaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                          return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                        }
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH2_AMT',
                      text: '금액',
                      width: 100,
                      summaryType: 'sum',
                      summaryRenderer: function (value, summaryData, dataIndex) {
						  if (value !== null && value !== undefined) {
							  return Ext.util.Format.number(value, '0,000');
						  }
						  return '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 120,
                      },
                      exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportsummaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                          return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                        }
                      },
                    },
                  ],
                },
                {
                  text: '3월',
                  columns: [
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH3_QTY',
                      text: '수량',
                      width: 100,
                      summaryType: 'sum',
                      summaryRenderer: function (value, summaryData, dataIndex) {
						  if (value !== null && value !== undefined) {
							  return Ext.util.Format.number(value, '0,000');
						  }
						  return '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 120,
                      },
                      exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportsummaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                          return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                        }
                      },
                    },
                    {
                      dataIndex: 'MONTH3_AMT',
                      text: '금액',
                      width: 100,
                      summaryType: 'sum',
                      summaryRenderer: function (value, summaryData, dataIndex) {
						  if (value !== null && value !== undefined) {
							  return Ext.util.Format.number(value, '0,000');
						  }
						  return '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 120,
                      },
                      exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportsummaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                          return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                        }
                      },
                    },
                  ],
                },
                {
                  text: '4월',
                  columns: [
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH4_QTY',
                      text: '수량',
                      width: 100,
                      summaryType: 'sum',
                      summaryRenderer: function (value, summaryData, dataIndex) {
						  if (value !== null && value !== undefined) {
							  return Ext.util.Format.number(value, '0,000');
						  }
						  return '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 120,
                      },
                      exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportsummaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                          return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                        }
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH4_AMT',
                      text: '금액',
                      width: 100,
                      summaryType: 'sum',
                      summaryRenderer: function (value, summaryData, dataIndex) {
						  if (value !== null && value !== undefined) {
							  return Ext.util.Format.number(value, '0,000');
						  }
						  return '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 120,
                      },
                      exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportsummaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                          return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                        }
                      },
                    },
                  ],
                },
                {
                  text: '5월',
                  columns: [
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH5_QTY',
                      text: '수량',
                      width: 100,
                      summaryType: 'sum',
                      summaryRenderer: function (value, summaryData, dataIndex) {
						  if (value !== null && value !== undefined) {
							  return Ext.util.Format.number(value, '0,000');
						  }
						  return '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 120,
                      },
                      exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportsummaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                          return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                        }
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH5_AMT',
                      text: '금액',
                      width: 100,
                      summaryType: 'sum',
                      summaryRenderer: function (value, summaryData, dataIndex) {
						  if (value !== null && value !== undefined) {
							  return Ext.util.Format.number(value, '0,000');
						  }
						  return '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 120,
                      },
                      exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportsummaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                          return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                        }
                      },
                    },
                  ],
                },
                {
                  text: '6월',
                  columns: [
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH6_QTY',
                      text: '수량',
                      width: 100,
                      summaryType: 'sum',
                      summaryRenderer: function (value, summaryData, dataIndex) {
						  if (value !== null && value !== undefined) {
							  return Ext.util.Format.number(value, '0,000');
						  }
						  return '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 120,
                      },
                      exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportsummaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                          return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                        }
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH6_AMT',
                      text: '금액',
                      width: 100,
                      summaryType: 'sum',
                      summaryRenderer: function (value, summaryData, dataIndex) {
						  if (value !== null && value !== undefined) {
							  return Ext.util.Format.number(value, '0,000');
						  }
						  return '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 120,
                      },
                      exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportsummaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                          return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                        }
                      },
                    },
                  ],
                },
                {
                  text: '7월',
                  columns: [
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH7_QTY',
                      text: '수량',
                      align: 'end',
                      width: 100,
                      summaryType: 'sum',
                      summaryRenderer: function (value, summaryData, dataIndex) {
						  if (value !== null && value !== undefined) {
							  return Ext.util.Format.number(value, '0,000');
						  }
						  return '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 120,
                      },
                      exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportsummaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                          return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                        }
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH7_AMT',
                      text: '금액',
                      width: 100,
                      summaryType: 'sum',
                      summaryRenderer: function (value, summaryData, dataIndex) {
						  if (value !== null && value !== undefined) {
							  return Ext.util.Format.number(value, '0,000');
						  }
						  return '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 120,
                      },
                      exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportsummaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                          return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                        }
                      },
                    },
                  ],
                },
                {
                  text: '8월',
                  columns: [
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH8_QTY',
                      text: '수량',
                      width: 100,
                      summaryType: 'sum',
                      summaryRenderer: function (value, summaryData, dataIndex) {
						  if (value !== null && value !== undefined) {
							  return Ext.util.Format.number(value, '0,000');
						  }
						  return '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 120,
                      },
                      exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportsummaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                          return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                        }
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH8_AMT',
                      text: '금액',
                      width: 100,
                      summaryType: 'sum',
                      summaryRenderer: function (value, summaryData, dataIndex) {
						  if (value !== null && value !== undefined) {
							  return Ext.util.Format.number(value, '0,000');
						  }
						  return '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 120,
                      },
                      exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportsummaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                          return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                        }
                      },
                    },
                  ],
                },
                {
                  text: '9월',
                  columns: [
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH9_QTY',
                      text: '수량',
                      width: 100,
                      summaryType: 'sum',
                      summaryRenderer: function (value, summaryData, dataIndex) {
						  if (value !== null && value !== undefined) {
							  return Ext.util.Format.number(value, '0,000');
						  }
						  return '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 120,
                      },
                      exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportsummaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                          return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                        }
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH9_AMT',
                      text: '금액',
                      width: 100,
                      summaryType: 'sum',
                      summaryRenderer: function (value, summaryData, dataIndex) {
						  if (value !== null && value !== undefined) {
							  return Ext.util.Format.number(value, '0,000');
						  }
						  return '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 120,
                      },
                      exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportsummaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                          return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                        }
                      },
                    },
                  ],
                },
                {
                  text: '10월',
                  columns: [
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH10_QTY',
                      text: '수량',
                      width: 100,
                      summaryType: 'sum',
                      summaryRenderer: function (value, summaryData, dataIndex) {
						  if (value !== null && value !== undefined) {
							  return Ext.util.Format.number(value, '0,000');
						  }
						  return '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 120,
                      },
                      exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportsummaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                          return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                        }
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH10_AMT',
                      text: '금액',
                      width: 100,
                      summaryType: 'sum',
                      summaryRenderer: function (value, summaryData, dataIndex) {
						  if (value !== null && value !== undefined) {
							  return Ext.util.Format.number(value, '0,000');
						  }
						  return '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 120,
                      },
                      exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportsummaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                          return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                        }
                      },
                    },
                  ],
                },
                {
                  text: '11월',
                  columns: [
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH11_QTY',
                      text: '수량',
                      width: 100,
                      summaryType: 'sum',
                      summaryRenderer: function (value, summaryData, dataIndex) {
						  if (value !== null && value !== undefined) {
							  return Ext.util.Format.number(value, '0,000');
						  }
						  return '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 120,
                      },
                      exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportsummaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                          return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                        }
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH11_AMT',
                      text: '금액',
                      width: 100,
                      summaryType: 'sum',
                      summaryRenderer: function (value, summaryData, dataIndex) {
						  if (value !== null && value !== undefined) {
							  return Ext.util.Format.number(value, '0,000');
						  }
						  return '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 120,
                      },
                      exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportsummaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                          return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                        }
                      },
                    },
                  ],
                },
                {
                  text: '12월',
                  columns: [
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH12_QTY',
                      text: '수량',
                      width: 100,
                      summaryType: 'sum',
                      summaryRenderer: function (value, summaryData, dataIndex) {
						  if (value !== null && value !== undefined) {
							  return Ext.util.Format.number(value, '0,000');
						  }
						  return '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 120,
                      },
                      exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportsummaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                          return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                        }
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH12_AMT',
                      text: '금액',
                      width: 100,
                      summaryType: 'sum',
                      summaryRenderer: function (value, summaryData, dataIndex) {
						  if (value !== null && value !== undefined) {
							  return Ext.util.Format.number(value, '0,000');
						  }
						  return '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 120,
                      },
                      exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportsummaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                          return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                        }
                      },
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          title: '품목별',
          itemId: 'tabpanel_02',
          layout: {
            type: 'vbox',
            align: 'stretch',
          },
          items: [
            {
              xtype: 'gridpanel',
              itemId: 'grid_02',
              flex: 1,
              bind: {
                store: '{gridStore_02}',
              },
              // columnLines: true,
              viewConfig: {
                emptyText: '<center>데이터가 없습니다.</center>',
                stripeRows: true,
                enableTextSelection: true,
              },
              stateful: true,
              stateId: 'WSA514_grid_02_V1' + window.sessionStorage.getItem('loginFlagUser'),
              features: [
                {
                  ftype: 'summary',
                  dock: 'top',
                },
              ],
              plugins: [{ ptype: 'gridexporter' }],
              columns: [
                {
                  xtype: 'rownumberer',
                  text: 'No',
                  locked: true,
                  summaryType: 'sum',
                  summaryRenderer: function (value, summaryData, dataIndex) {
                    return '합계';
                  },
                },
                {
                  dataIndex: 'ITEM_CODE',
                  text: '품목코드',
                  align: 'center',
                  locked: true,
                  width: gColdWidth_MaterialCode,
                  exportStyle: {
                    alignment: { horizontal: 'center' },
                    width: 140,
                  },
                  renderer: 'onRenderer_Search',
                },
                {
                  dataIndex: 'MATERIAL_NAME',
                  text: '품목명',
                  locked: true,
                  width: gColdWidth_MaterialName,
                  exportStyle: {
                    width: 400,
                  },
                  renderer: 'onRenderer_Search',
                },
                {
                  style: 'text-align:center;',
                  dataIndex: 'MATERIAL_SPEC',
                  text: '규격',
                  locked: true,
                  width: gColdWidth_MaterialSpec,
                  exportStyle: {
                    width: 400,
                  },
                  renderer: 'onRenderer_Search',
                },
                {
                  dataIndex: 'PART_NO',
                  text: 'Part No',
                  locked: true,
                  width: gColdWidth_PartNo,
                  exportStyle: {
                    width: 400,
                  },
                  renderer: 'onRenderer_Search',
                },
                {
                  dataIndex: 'MANUFACTORY',
                  text: '제조사',
                  locked: true,
                  width: gColdWidth_Manufactory,
                  exportStyle: {
                    width: 200,
                  },
                  renderer: 'onRenderer_Search',
                },
                {
                  text: '합계',
                  columns: [
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'TOTAL_QTY',
                      text: '수량',
                      width: 100,
                      summaryType: 'sum',
                      summaryRenderer: function (value, summaryData, dataIndex, metaData) {
						  if (value !== null && value !== undefined) {
							  return Ext.util.Format.number(value, '0,000');
						  }
						  return '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 120,
                      },
                      exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportsummaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                          return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                        }
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'TOTAL_AMT',
                      text: '금액',
                      width: 100,
                      summaryType: 'sum',
                      summaryRenderer: function (value, summaryData, dataIndex, metaData) {
						  if (value !== null && value !== undefined) {
							  return Ext.util.Format.number(value, '0,000');
						  }
						  return '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 120,
                      },
                      exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportsummaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                          return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                        }
                      },
                    },
                  ],
                },
                {
                  text: '1Q',
                  columns: [
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'Q1_QTY',
                      text: '수량',
                      width: 100,
                      summaryType: 'sum',
                      summaryRenderer: function (value, summaryData, dataIndex, metaData) {
						  if (value !== null && value !== undefined) {
							  return Ext.util.Format.number(value, '0,000');
						  }
						  return '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 120,
                      },
                      exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportsummaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                          return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                        }
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'Q1_AMT',
                      text: '금액',
                      width: 100,
                      summaryType: 'sum',
                      summaryRenderer: function (value, summaryData, dataIndex, metaData) {
						  if (value !== null && value !== undefined) {
							  return Ext.util.Format.number(value, '0,000');
						  }
						  return '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 120,
                      },
                      exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportsummaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                          return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                        }
                      },
                    },
                  ],
                },
                {
                  text: '2Q',
                  columns: [
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'Q2_QTY',
                      text: '수량',
                      width: 100,
                      summaryType: 'sum',
                      summaryRenderer: function (value, summaryData, dataIndex, metaData) {
						  if (value !== null && value !== undefined) {
							  return Ext.util.Format.number(value, '0,000');
						  }
						  return '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 120,
                      },
                      exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportsummaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                          return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                        }
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'Q2_AMT',
                      text: '금액',
                      width: 100,
                      summaryType: 'sum',
                      summaryRenderer: function (value, summaryData, dataIndex, metaData) {
						  if (value !== null && value !== undefined) {
							  return Ext.util.Format.number(value, '0,000');
						  }
						  return '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 120,
                      },
                      exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportsummaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                          return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                        }
                      },
                    },
                  ],
                },
                {
                  text: '3Q',
                  style: 'text-align:center;',
                  columns: [
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'Q3_QTY',
                      text: '수량',
                      style: 'text-align:center;',
                      width: 100,
                      summaryType: 'sum',
                      summaryRenderer: function (value, summaryData, dataIndex, metaData) {
						  if (value !== null && value !== undefined) {
							  return Ext.util.Format.number(value, '0,000');
						  }
						  return '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 120,
                      },
                      exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportsummaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                          return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                        }
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'Q3_AMT',
                      text: '금액',
                      style: 'text-align:center;',
                      width: 100,
                      summaryType: 'sum',
                      summaryRenderer: function (value, summaryData, dataIndex, metaData) {
						  if (value !== null && value !== undefined) {
							  return Ext.util.Format.number(value, '0,000');
						  }
						  return '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 120,
                      },
                      exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportsummaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                          return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                        }
                      },
                    },
                  ],
                },
                {
                  text: '4Q',
                  style: 'text-align:center;',
                  columns: [
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'Q4_QTY',
                      text: '수량',
                      style: 'text-align:center;',
                      width: 100,
                      summaryType: 'sum',
                      summaryRenderer: function (value, summaryData, dataIndex, metaData) {
						  if (value !== null && value !== undefined) {
							  return Ext.util.Format.number(value, '0,000');
						  }
						  return '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 120,
                      },
                      exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportsummaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                          return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                        }
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'Q4_AMT',
                      text: '금액',
                      style: 'text-align:center;',
                      width: 100,
                      summaryType: 'sum',
                      summaryRenderer: function (value, summaryData, dataIndex, metaData) {
						  if (value !== null && value !== undefined) {
							  return Ext.util.Format.number(value, '0,000');
						  }
						  return '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 120,
                      },
                      exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportsummaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                          return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                        }
                      },
                    },
                  ],
                },
                {
                  text: '1월',
                  style: 'text-align:center;',
                  columns: [
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH1_QTY',
                      text: '수량',
                      style: 'text-align:center;',
                      width: 100,
                      summaryType: 'sum',
                      summaryRenderer: function (value, summaryData, dataIndex, metaData) {
						  if (value !== null && value !== undefined) {
							  return Ext.util.Format.number(value, '0,000');
						  }
						  return '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 120,
                      },
                      exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportsummaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                          return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                        }
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH1_AMT',
                      text: '금액',
                      style: 'text-align:center;',
                      width: 100,
                      summaryType: 'sum',
                      summaryRenderer: function (value, summaryData, dataIndex) {
						  if (value !== null && value !== undefined) {
							  return Ext.util.Format.number(value, '0,000');
						  }
						  return '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 120,
                      },
                      exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportsummaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                          return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                        }
                      },
                    },
                  ],
                },
                {
                  text: '2월',
                  style: 'text-align:center;',
                  columns: [
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH2_QTY',
                      text: '수량',
                      style: 'text-align:center;',
                      align: 'end',
                      minWidth: 100,
                      menuDisabled: true,
                      //    	    	    	                	sortable: false,
                      autoSizeColumn: true,
                      summaryType: 'sum',
                      summaryRenderer: function (value, summaryData, dataIndex) {
						  if (value !== null && value !== undefined) {
							  return Ext.util.Format.number(value, '0,000');
						  }
						  return '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 120,
                      },
                      exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportsummaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                          return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                        }
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH2_AMT',
                      text: '금액',
                      style: 'text-align:center;',
                      align: 'end',
                      minWidth: 100,

                      menuDisabled: true,
                      //    	    	    	                	sortable: false,
                      autoSizeColumn: true,
                      summaryType: 'sum',
                      summaryRenderer: function (value, summaryData, dataIndex) {
						  if (value !== null && value !== undefined) {
							  return Ext.util.Format.number(value, '0,000');
						  }
						  return '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 120,
                      },
                      exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportsummaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                          return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                        }
                      },
                    },
                  ],
                },
                {
                  text: '3월',
                  style: 'text-align:center;',
                  columns: [
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH3_QTY',
                      text: '수량',
                      style: 'text-align:center;',
                      align: 'end',
                      minWidth: 100,

                      menuDisabled: true,
                      //    	    	    	                	sortable: false,
                      autoSizeColumn: true,
                      summaryType: 'sum',
                      summaryRenderer: function (value, summaryData, dataIndex) {
						  if (value !== null && value !== undefined) {
							  return Ext.util.Format.number(value, '0,000');
						  }
						  return '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 120,
                      },
                      exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportsummaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                          return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                        }
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH3_AMT',
                      text: '금액',
                      style: 'text-align:center;',
                      width: 100,
                      summaryType: 'sum',
                      summaryRenderer: function (value, summaryData, dataIndex) {
						  if (value !== null && value !== undefined) {
							  return Ext.util.Format.number(value, '0,000');
						  }
						  return '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 120,
                      },
                      exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportsummaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                          return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                        }
                      },
                    },
                  ],
                },
                {
                  text: '4월',
                  style: 'text-align:center;',
                  columns: [
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH4_QTY',
                      text: '수량',
                      style: 'text-align:center;',
                      width: 100,
                      summaryType: 'sum',
                      summaryRenderer: function (value, summaryData, dataIndex) {
						  if (value !== null && value !== undefined) {
							  return Ext.util.Format.number(value, '0,000');
						  }
						  return '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 120,
                      },
                      exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportsummaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                          return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                        }
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH4_AMT',
                      text: '금액',
                      style: 'text-align:center;',
                      width: 100,
                      summaryType: 'sum',
                      summaryRenderer: function (value, summaryData, dataIndex) {
						  if (value !== null && value !== undefined) {
							  return Ext.util.Format.number(value, '0,000');
						  }
						  return '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 120,
                      },
                      exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportsummaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                          return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                        }
                      },
                    },
                  ],
                },
                {
                  text: '5월',
                  columns: [
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH5_QTY',
                      text: '수량',
                      width: 100,
                      summaryType: 'sum',
                      summaryRenderer: function (value, summaryData, dataIndex) {
						  if (value !== null && value !== undefined) {
							  return Ext.util.Format.number(value, '0,000');
						  }
						  return '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 120,
                      },
                      exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportsummaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                          return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                        }
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH5_AMT',
                      text: '금액',
                      style: 'text-align:center;',
                      width: 100,
                      summaryType: 'sum',
                      summaryRenderer: function (value, summaryData, dataIndex) {
						  if (value !== null && value !== undefined) {
							  return Ext.util.Format.number(value, '0,000');
						  }
						  return '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 120,
                      },
                      exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportsummaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                          return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                        }
                      },
                    },
                  ],
                },
                {
                  text: '6월',
                  columns: [
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH6_QTY',
                      text: '수량',
                      style: 'text-align:center;',
                      width: 100,
                      summaryType: 'sum',
                      summaryRenderer: function (value, summaryData, dataIndex) {
						  if (value !== null && value !== undefined) {
							  return Ext.util.Format.number(value, '0,000');
						  }
						  return '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 120,
                      },
                      exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportsummaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                          return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                        }
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH6_AMT',
                      text: '금액',
                      style: 'text-align:center;',
                      width: 100,
                      summaryType: 'sum',
                      summaryRenderer: function (value, summaryData, dataIndex) {
						  if (value !== null && value !== undefined) {
							  return Ext.util.Format.number(value, '0,000');
						  }
						  return '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 120,
                      },
                      exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportsummaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                          return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                        }
                      },
                    },
                  ],
                },
                {
                  text: '7월',
                  columns: [
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH7_QTY',
                      text: '수량',
                      width: 100,
                      summaryType: 'sum',
                      summaryRenderer: function (value, summaryData, dataIndex) {
						  if (value !== null && value !== undefined) {
							  return Ext.util.Format.number(value, '0,000');
						  }
						  return '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 120,
                      },
                      exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportsummaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                          return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                        }
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH7_AMT',
                      text: '금액',
                      width: 100,
                      summaryType: 'sum',
                      summaryRenderer: function (value, summaryData, dataIndex) {
						  if (value !== null && value !== undefined) {
							  return Ext.util.Format.number(value, '0,000');
						  }
						  return '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 120,
                      },
                      exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportsummaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                          return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                        }
                      },
                    },
                  ],
                },
                {
                  text: '8월',
                  columns: [
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH8_QTY',
                      text: '수량',
                      width: 100,
                      summaryType: 'sum',
                      summaryRenderer: function (value, summaryData, dataIndex) {
						  if (value !== null && value !== undefined) {
							  return Ext.util.Format.number(value, '0,000');
						  }
						  return '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 120,
                      },
                      exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportsummaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                          return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                        }
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH8_AMT',
                      text: '금액',
                      width: 100,
                      summaryType: 'sum',
                      summaryRenderer: function (value, summaryData, dataIndex) {
						  if (value !== null && value !== undefined) {
							  return Ext.util.Format.number(value, '0,000');
						  }
						  return '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 120,
                      },
                      exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportsummaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                          return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                        }
                      },
                    },
                  ],
                },
                {
                  text: '9월',
                  columns: [
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH9_QTY',
                      text: '수량',
                      width: 100,
                      summaryType: 'sum',
                      summaryRenderer: function (value, summaryData, dataIndex) {
						  if (value !== null && value !== undefined) {
							  return Ext.util.Format.number(value, '0,000');
						  }
						  return '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 120,
                      },
                      exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportsummaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                          return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                        }
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH9_AMT',
                      text: '금액',
                      width: 100,
                      summaryType: 'sum',
                      summaryRenderer: function (value, summaryData, dataIndex) {
						  if (value !== null && value !== undefined) {
							  return Ext.util.Format.number(value, '0,000');
						  }
						  return '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 120,
                      },
                      exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportsummaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                          return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                        }
                      },
                    },
                  ],
                },
                {
                  text: '10월',
                  columns: [
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH10_QTY',
                      text: '수량',
                      width: 100,

                      summaryType: 'sum',
                      summaryRenderer: function (value, summaryData, dataIndex) {
						  if (value !== null && value !== undefined) {
							  return Ext.util.Format.number(value, '0,000');
						  }
						  return '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 120,
                      },
                      exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportsummaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                          return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                        }
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH10_AMT',
                      text: '금액',
                      width: 100,

                      summaryType: 'sum',
                      summaryRenderer: function (value, summaryData, dataIndex) {
						  if (value !== null && value !== undefined) {
							  return Ext.util.Format.number(value, '0,000');
						  }
						  return '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 120,
                      },
                      exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportsummaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                          return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                        }
                      },
                    },
                  ],
                },
                {
                  text: '11월',
                  columns: [
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH11_QTY',
                      text: '수량',
                      width: 100,
                      summaryType: 'sum',
                      summaryRenderer: function (value, summaryData, dataIndex) {
						  if (value !== null && value !== undefined) {
							  return Ext.util.Format.number(value, '0,000');
						  }
						  return '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 120,
                      },
                      exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportsummaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                          return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                        }
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH11_AMT',
                      text: '금액',
                      align: 'end',
                      width: 100,
                      summaryType: 'sum',
                      summaryRenderer: function (value, summaryData, dataIndex) {
						  if (value !== null && value !== undefined) {
							  return Ext.util.Format.number(value, '0,000');
						  }
						  return '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 120,
                      },
                      exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportsummaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                          return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                        }
                      },
                    },
                  ],
                },
                {
                  text: '12월',
                  columns: [
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH12_QTY',
                      text: '수량',
                      width: 100,
                      summaryType: 'sum',
                      summaryRenderer: function (value, summaryData, dataIndex) {
						  if (value !== null && value !== undefined) {
							  return Ext.util.Format.number(value, '0,000');
						  }
						  return '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 120,
                      },
                      exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportsummaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                          return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                        }
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH12_AMT',
                      text: '금액',
                      width: 100,
                      summaryType: 'sum',
                      summaryRenderer: function (value, summaryData, dataIndex) {
						  if (value !== null && value !== undefined) {
							  return Ext.util.Format.number(value, '0,000');
						  }
						  return '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 120,
                      },
                      exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportsummaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                          return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                        }
                      },
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          title: '거래처/품목별',
          itemId: 'tabpanel_03',
          layout: {
            type: 'vbox',
            align: 'stretch',
          },
          items: [
            {
              xtype: 'gridpanel',
              itemId: 'grid_03',
              flex: 1,
              bind: {
                store: '{gridStore_03}',
              },
              stateful: true,
              stateId:
                'WSA514_grid_03_V1' +
                window.sessionStorage.getItem('loginFlagUser'),
              features: [
                {
                  ftype: 'summary',
                  dock: 'top',
                },
              ],
              plugins: [{ ptype: 'gridexporter' }],
              columns: [
                {
                  xtype: 'rownumberer',
                  text: 'No',
                  width: 50,
                  menuDisabled: true,
                  sortable: false,
                  locked: true,
                  summaryType: 'sum',
                  summaryRenderer: function (value, summaryData, dataIndex) {
                    return '합계';
                  },
                },
                {
                  dataIndex: 'CUSTOMER_NAME',
                  text: '거래처',
                  align: 'left',
                  width: gColdWidth_CustomerName,
                  locked: true,
                  exportStyle: {
                    width: 400,
                  },
                  renderer: 'onRenderer_Search',
                },
                {
                  dataIndex: 'ITEM_CODE',
                  text: '품목코드',
                  align: 'center',
                  locked: true,
                  width: gColdWidth_MaterialCode,
                  exportStyle: {
                    alignment: { horizontal: 'center' },
                    width: 140,
                  },
                  renderer: 'onRenderer_Search',
                },
                {
                  dataIndex: 'MATERIAL_NAME',
                  text: '품목명',
                  locked: true,
                  width: gColdWidth_MaterialName,
                  exportStyle: {
                    width: 400,
                  },
                  renderer: 'onRenderer_Search',
                },
                {
                  style: 'text-align:center;',
                  dataIndex: 'MATERIAL_SPEC',
                  text: '규격',
                  locked: true,
                  width: gColdWidth_MaterialSpec,
                  exportStyle: {
                    width: 400,
                  },
                  renderer: 'onRenderer_Search',
                },
                {
                  dataIndex: 'PART_NO',
                  text: 'Part No',
                  locked: true,
                  width: gColdWidth_PartNo,
                  exportStyle: {
                    width: 400,
                  },
                  renderer: 'onRenderer_Search',
                },
                {
                  dataIndex: 'MANUFACTORY',
                  text: '제조사',
                  locked: true,
                  width: gColdWidth_Manufactory,
                  exportStyle: {
                    width: 200,
                  },
                  renderer: 'onRenderer_Search',
                },
                {
                  text: '합계',
                  columns: [
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'TOTAL_QTY',
                      text: '수량',
                      width: 100,
                      summaryType: 'sum',
                      summaryRenderer: function (value, summaryData, dataIndex) {
						  if (value !== null && value !== undefined) {
							  return Ext.util.Format.number(value, '0,000');
						  }
						  return '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 120,
                      },
                      exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportsummaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                          return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                        }
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'TOTAL_AMT',
                      text: '금액',
                      width: 100,
                      summaryType: 'sum',
                      summaryRenderer: function (value, summaryData, dataIndex) {
						  if (value !== null && value !== undefined) {
							  return Ext.util.Format.number(value, '0,000');
						  }
						  return '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 120,
                      },
                      exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportsummaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                          return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                        }
                      },
                    },
                  ],
                },
                {
                  text: '1Q',
                  columns: [
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'Q1_QTY',
                      text: '수량',
                      width: 100,
                      summaryType: 'sum',
                      summaryRenderer: function (value, summaryData, dataIndex) {
						  if (value !== null && value !== undefined) {
							  return Ext.util.Format.number(value, '0,000');
						  }
						  return '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 120,
                      },
                      exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportsummaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                          return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                        }
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'Q1_AMT',
                      text: '금액',
                      width: 100,
                      summaryType: 'sum',
                      summaryRenderer: function (value, summaryData, dataIndex) {
						  if (value !== null && value !== undefined) {
							  return Ext.util.Format.number(value, '0,000');
						  }
						  return '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 120,
                      },
                      exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportsummaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                          return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                        }
                      },
                    },
                  ],
                },
                {
                  text: '2Q',
                  columns: [
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'Q2_QTY',
                      text: '수량',
                      width: 100,
                      summaryType: 'sum',
                      summaryRenderer: function (value, summaryData, dataIndex) {
						  if (value !== null && value !== undefined) {
							  return Ext.util.Format.number(value, '0,000');
						  }
						  return '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 120,
                      },
                      exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportsummaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                          return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                        }
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'Q2_AMT',
                      text: '금액',
                      width: 100,
                      summaryType: 'sum',
                      summaryRenderer: function (value, summaryData, dataIndex) {
						  if (value !== null && value !== undefined) {
							  return Ext.util.Format.number(value, '0,000');
						  }
						  return '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 120,
                      },
                      exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportsummaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                          return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                        }
                      },
                    },
                  ],
                },
                {
                  text: '3Q',
                  style: 'text-align:center;',
                  columns: [
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'Q3_QTY',
                      text: '수량',
                      style: 'text-align:center;',
                      width: 100,
                      summaryType: 'sum',
                      summaryRenderer: function (value, summaryData, dataIndex) {
						  if (value !== null && value !== undefined) {
							  return Ext.util.Format.number(value, '0,000');
						  }
						  return '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 120,
                      },
                      exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportsummaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                          return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                        }
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'Q3_AMT',
                      text: '금액',
                      style: 'text-align:center;',
                      width: 100,
                      summaryType: 'sum',
                      summaryRenderer: function (value, summaryData, dataIndex) {
						  if (value !== null && value !== undefined) {
							  return Ext.util.Format.number(value, '0,000');
						  }
						  return '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 120,
                      },
                      exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportsummaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                          return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                        }
                      },
                    },
                  ],
                },
                {
                  text: '4Q',
                  style: 'text-align:center;',
                  columns: [
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'Q4_QTY',
                      text: '수량',
                      style: 'text-align:center;',
                      width: 100,
                      summaryType: 'sum',
                      summaryRenderer: function (value, summaryData, dataIndex) {
						  if (value !== null && value !== undefined) {
							  return Ext.util.Format.number(value, '0,000');
						  }
						  return '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 120,
                      },
                      exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportsummaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                          return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                        }
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'Q4_AMT',
                      text: '금액',
                      style: 'text-align:center;',
                      width: 100,
                      summaryType: 'sum',
                      summaryRenderer: function (value, summaryData, dataIndex) {
						  if (value !== null && value !== undefined) {
							  return Ext.util.Format.number(value, '0,000');
						  }
						  return '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 120,
                      },
                      exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportsummaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                          return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                        }
                      },
                    },
                  ],
                },
                {
                  text: '1월',
                  style: 'text-align:center;',
                  columns: [
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH1_QTY',
                      text: '수량',
                      style: 'text-align:center;',
                      width: 100,
                      summaryType: 'sum',
                      summaryRenderer: function (value, summaryData, dataIndex) {
						  if (value !== null && value !== undefined) {
							  return Ext.util.Format.number(value, '0,000');
						  }
						  return '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 120,
                      },
                      exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportsummaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                          return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                        }
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH1_AMT',
                      text: '금액',
                      style: 'text-align:center;',
                      width: 100,
                      summaryType: 'sum',
                      summaryRenderer: function (value, summaryData, dataIndex) {
						  if (value !== null && value !== undefined) {
							  return Ext.util.Format.number(value, '0,000');
						  }
						  return '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 120,
                      },
                      exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportsummaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                          return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                        }
                      },
                    },
                  ],
                },
                {
                  text: '2월',
                  style: 'text-align:center;',
                  columns: [
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH2_QTY',
                      text: '수량',
                      style: 'text-align:center;',
                      width: 100,
                      summaryType: 'sum',
                      summaryRenderer: function (value, summaryData, dataIndex) {
						  if (value !== null && value !== undefined) {
							  return Ext.util.Format.number(value, '0,000');
						  }
						  return '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 120,
                      },
                      exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportsummaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                          return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                        }
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH2_AMT',
                      text: '금액',
                      style: 'text-align:center;',
                      width: 100,
                      summaryType: 'sum',
                      summaryRenderer: function (value, summaryData, dataIndex) {
						  if (value !== null && value !== undefined) {
							  return Ext.util.Format.number(value, '0,000');
						  }
						  return '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 120,
                      },
                      exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportsummaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                          return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                        }
                      },
                    },
                  ],
                },
                {
                  text: '3월',
                  style: 'text-align:center;',
                  columns: [
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH3_QTY',
                      text: '수량',
                      style: 'text-align:center;',
                      width: 100,
                      summaryType: 'sum',
                      summaryRenderer: function (value, summaryData, dataIndex) {
						  if (value !== null && value !== undefined) {
							  return Ext.util.Format.number(value, '0,000');
						  }
						  return '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 120,
                      },
                      exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportsummaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                          return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                        }
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH3_AMT',
                      text: '금액',
                      style: 'text-align:center;',
                      width: 100,
                      summaryType: 'sum',
                      summaryRenderer: function (value, summaryData, dataIndex) {
						  if (value !== null && value !== undefined) {
							  return Ext.util.Format.number(value, '0,000');
						  }
						  return '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 120,
                      },
                      exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportsummaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                          return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                        }
                      },
                    },
                  ],
                },
                {
                  text: '4월',
                  style: 'text-align:center;',
                  columns: [
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH4_QTY',
                      text: '수량',
                      style: 'text-align:center;',
                      width: 100,
                      summaryType: 'sum',
                      summaryRenderer: function (value, summaryData, dataIndex) {
						  if (value !== null && value !== undefined) {
							  return Ext.util.Format.number(value, '0,000');
						  }
						  return '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 120,
                      },
                      exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportsummaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                          return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                        }
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH4_AMT',
                      text: '금액',
                      style: 'text-align:center;',
                      width: 100,
                      summaryType: 'sum',
                      summaryRenderer: function (value, summaryData, dataIndex) {
						  if (value !== null && value !== undefined) {
							  return Ext.util.Format.number(value, '0,000');
						  }
						  return '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 120,
                      },
                      exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportsummaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                          return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                        }
                      },
                    },
                  ],
                },
                {
                  text: '5월',
                  columns: [
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH5_QTY',
                      text: '수량',
                      width: 100,
                      summaryType: 'sum',
                      summaryRenderer: function (value, summaryData, dataIndex) {
						  if (value !== null && value !== undefined) {
							  return Ext.util.Format.number(value, '0,000');
						  }
						  return '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 120,
                      },
                      exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportsummaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                          return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                        }
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH5_AMT',
                      text: '금액',
                      style: 'text-align:center;',
                      width: 100,
                      summaryType: 'sum',
                      summaryRenderer: function (value, summaryData, dataIndex) {
						  if (value !== null && value !== undefined) {
							  return Ext.util.Format.number(value, '0,000');
						  }
						  return '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 120,
                      },
                      exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportsummaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                          return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                        }
                      },
                    },
                  ],
                },
                {
                  text: '6월',
                  columns: [
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH6_QTY',
                      text: '수량',
                      style: 'text-align:center;',
                      width: 100,
                      summaryType: 'sum',
                      summaryRenderer: function (value, summaryData, dataIndex) {
						  if (value !== null && value !== undefined) {
							  return Ext.util.Format.number(value, '0,000');
						  }
						  return '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 120,
                      },
                      exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportsummaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                          return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                        }
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH6_AMT',
                      text: '금액',
                      style: 'text-align:center;',
                      width: 100,
                      summaryType: 'sum',
                      summaryRenderer: function (value, summaryData, dataIndex) {
						  if (value !== null && value !== undefined) {
							  return Ext.util.Format.number(value, '0,000');
						  }
						  return '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 120,
                      },
                      exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportsummaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                          return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                        }
                      },
                    },
                  ],
                },
                {
                  text: '7월',
                  columns: [
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH7_QTY',
                      text: '수량',
                      width: 100,
                      summaryType: 'sum',
                      summaryRenderer: function (value, summaryData, dataIndex) {
						  if (value !== null && value !== undefined) {
							  return Ext.util.Format.number(value, '0,000');
						  }
						  return '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 120,
                      },
                      exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportsummaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                          return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                        }
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH7_AMT',
                      text: '금액',
                      width: 100,
                      summaryType: 'sum',
                      summaryRenderer: function (value, summaryData, dataIndex) {
						  if (value !== null && value !== undefined) {
							  return Ext.util.Format.number(value, '0,000');
						  }
						  return '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 120,
                      },
                      exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportsummaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                          return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                        }
                      },
                    },
                  ],
                },
                {
                  text: '8월',
                  columns: [
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH8_QTY',
                      text: '수량',
                      width: 100,
                      summaryType: 'sum',
                      summaryRenderer: function (value, summaryData, dataIndex) {
						  if (value !== null && value !== undefined) {
							  return Ext.util.Format.number(value, '0,000');
						  }
						  return '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 120,
                      },
                      exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportsummaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                          return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                        }
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH8_AMT',
                      text: '금액',
                      width: 100,
                      summaryType: 'sum',
                      summaryRenderer: function (value, summaryData, dataIndex) {
						  if (value !== null && value !== undefined) {
							  return Ext.util.Format.number(value, '0,000');
						  }
						  return '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 120,
                      },
                      exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportsummaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                          return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                        }
                      },
                    },
                  ],
                },
                {
                  text: '9월',
                  columns: [
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH9_QTY',
                      text: '수량',
                      width: 100,
                      summaryType: 'sum',
                      summaryRenderer: function (value, summaryData, dataIndex) {
						  if (value !== null && value !== undefined) {
							  return Ext.util.Format.number(value, '0,000');
						  }
						  return '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 120,
                      },
                      exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportsummaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                          return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                        }
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH9_AMT',
                      text: '금액',
                      width: 100,
                      editor: {
                        xtype: 'numberfield',
                      },
                      summaryType: 'sum',
                      summaryRenderer: function (value, summaryData, dataIndex) {
						  if (value !== null && value !== undefined) {
							  return Ext.util.Format.number(value, '0,000');
						  }
						  return '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 120,
                      },
                      exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportsummaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                          return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                        }
                      },
                    },
                  ],
                },
                {
                  text: '10월',
                  columns: [
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH10_QTY',
                      text: '수량',
                      width: 100,
                      editor: {
                        xtype: 'numberfield',
                      },
                      summaryType: 'sum',
                      summaryRenderer: function (value, summaryData, dataIndex) {
						  if (value !== null && value !== undefined) {
							  return Ext.util.Format.number(value, '0,000');
						  }
						  return '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 120,
                      },
                      exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportsummaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                          return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                        }
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH10_AMT',
                      text: '금액',
                      width: 100,
                      editor: {
                        xtype: 'numberfield',
                      },
                      summaryType: 'sum',
                      summaryRenderer: function (value, summaryData, dataIndex) {
						  if (value !== null && value !== undefined) {
							  return Ext.util.Format.number(value, '0,000');
						  }
						  return '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 120,
                      },
                      exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportsummaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                          return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                        }
                      },
                    },
                  ],
                },
                {
                  text: '11월',
                  columns: [
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH11_QTY',
                      text: '수량',
                      width: 100,
                      editor: {
                        xtype: 'numberfield',
                      },
                      summaryType: 'sum',
                      summaryRenderer: function (value, summaryData, dataIndex) {
						  if (value !== null && value !== undefined) {
							  return Ext.util.Format.number(value, '0,000');
						  }
						  return '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 120,
                      },
                      exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportsummaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                          return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                        }
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH11_AMT',
                      text: '금액',
                      width: 100,
                      editor: {
                        xtype: 'numberfield',
                      },
                      summaryType: 'sum',
                      summaryRenderer: function (value, summaryData, dataIndex) {
						  if (value !== null && value !== undefined) {
							  return Ext.util.Format.number(value, '0,000');
						  }
						  return '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 120,
                      },
                      exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportsummaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                          return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                        }
                      },
                    },
                  ],
                },
                {
                  text: '12월',
                  columns: [
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH12_QTY',
                      text: '수량',
                      width: 100,
                      editor: {
                        xtype: 'numberfield',
                      },
                      summaryType: 'sum',
                      summaryRenderer: function (value, summaryData, dataIndex) {
						  if (value !== null && value !== undefined) {
							  return Ext.util.Format.number(value, '0,000');
						  }
						  return '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 120,
                      },
                      exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportsummaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                          return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                        }
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH12_AMT',
                      text: '금액',
                      width: 100,
                      editor: {
                        xtype: 'numberfield',
                      },
                      summaryType: 'sum',
                      summaryRenderer: function (value, summaryData, dataIndex) {
						  if (value !== null && value !== undefined) {
							  return Ext.util.Format.number(value, '0,000');
						  }
						  return '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 120,
                      },
                      exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportsummaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                          return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                        }
                      },
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          title: '회계구분별',
          itemId: 'tabpanel_04',
          layout: {
            type: 'vbox',
            align: 'stretch',
          },
          hidden: true,
          items: [
            {
              xtype: 'gridpanel',
              itemId: 'grid_04',
              flex: 1,
              bind: {
                store: '{gridStore_04}',
              },
              // columnLines: true,
              viewConfig: {
                emptyText: '<center>데이터가 없습니다.</center>',
                stripeRows: true,
                enableTextSelection: true,
                listeners: {
                  refresh: function (dataview) {
                    Ext.each(dataview.panel.columns, function (column) {
                      if (column.autoSizeColumn == true) {
                        column.autoSize();
                      }
                    });
                  },
                },
              },
              features: [
                {
                  ftype: 'summary',
                  dock: 'top',
                },
              ],
              plugins: [{ ptype: 'gridexporter' }],
              columns: [
                {
                  xtype: 'rownumberer',
                  text: 'No',
                  width: 50,
                  menuDisabled: true,
                  sortable: false,
                  locked: true,
                  summaryType: 'sum',
                  summaryRenderer: function (value, summaryData, dataIndex) {
                    return '합계';
                  },
                },
                {
                  dataIndex: 'M_ORDER_GBN_NAME',
                  text: '회계구분',
                  align: 'left',
                  width: 100,
                  locked: true,
                  exportStyle: {
                    width: 100,
                  },
                },
                {
                  text: '합계',
                  columns: [
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'TOTAL_QTY',
                      text: '수량',
                      width: 100,
                      summaryType: 'sum',
                      summaryRenderer: function (value, summaryData, dataIndex) {
						  if (value !== null && value !== undefined) {
							  return Ext.util.Format.number(value, '0,000');
						  }
						  return '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 120,
                      },
                      exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportsummaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                          return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                        }
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'TOTAL_AMT',
                      text: '금액',
                      width: 100,
                      summaryType: 'sum',
                      summaryRenderer: function (value, summaryData, dataIndex) {
						  if (value !== null && value !== undefined) {
							  return Ext.util.Format.number(value, '0,000');
						  }
						  return '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 120,
                      },
                      exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportsummaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                          return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                        }
                      },
                    },
                  ],
                },
                {
                  text: '1Q',
                  columns: [
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'Q1_QTY',
                      text: '수량',
                      width: 100,
                      summaryType: 'sum',
                      summaryRenderer: function (value, summaryData, dataIndex) {
						  if (value !== null && value !== undefined) {
							  return Ext.util.Format.number(value, '0,000');
						  }
						  return '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 120,
                      },
                      exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportsummaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                          return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                        }
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'Q1_AMT',
                      text: '금액',
                      width: 100,
                      summaryType: 'sum',
                      summaryRenderer: function (value, summaryData, dataIndex) {
						  if (value !== null && value !== undefined) {
							  return Ext.util.Format.number(value, '0,000');
						  }
						  return '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 120,
                      },
                      exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportsummaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                          return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                        }
                      },
                    },
                  ],
                },
                {
                  text: '2Q',
                  columns: [
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'Q2_QTY',
                      text: '수량',
                      width: 100,
                      summaryType: 'sum',
                      summaryRenderer: function (value, summaryData, dataIndex) {
						  if (value !== null && value !== undefined) {
							  return Ext.util.Format.number(value, '0,000');
						  }
						  return '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 120,
                      },
                      exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportsummaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                          return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                        }
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'Q2_AMT',
                      text: '금액',
                      width: 100,
                      summaryType: 'sum',
                      summaryRenderer: function (value, summaryData, dataIndex) {
						  if (value !== null && value !== undefined) {
							  return Ext.util.Format.number(value, '0,000');
						  }
						  return '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 120,
                      },
                      exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportsummaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                          return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                        }
                      },
                    },
                  ],
                },
                {
                  text: '3Q',
                  style: 'text-align:center;',
                  columns: [
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'Q3_QTY',
                      text: '수량',
                      style: 'text-align:center;',
                      width: 100,
                      summaryType: 'sum',
                      summaryRenderer: function (value, summaryData, dataIndex) {
						  if (value !== null && value !== undefined) {
							  return Ext.util.Format.number(value, '0,000');
						  }
						  return '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 120,
                      },
                      exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportsummaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                          return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                        }
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'Q3_AMT',
                      text: '금액',
                      style: 'text-align:center;',
                      width: 100,
                      summaryType: 'sum',
                      summaryRenderer: function (value, summaryData, dataIndex) {
						  if (value !== null && value !== undefined) {
							  return Ext.util.Format.number(value, '0,000');
						  }
						  return '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 120,
                      },
                      exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportsummaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                          return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                        }
                      },
                    },
                  ],
                },
                {
                  text: '4Q',
                  style: 'text-align:center;',
                  columns: [
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'Q4_QTY',
                      text: '수량',
                      style: 'text-align:center;',
                      width: 100,
                      summaryType: 'sum',
                      summaryRenderer: function (value, summaryData, dataIndex) {
						  if (value !== null && value !== undefined) {
							  return Ext.util.Format.number(value, '0,000');
						  }
						  return '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 120,
                      },
                      exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportsummaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                          return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                        }
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'Q4_AMT',
                      text: '금액',
                      style: 'text-align:center;',
                      width: 100,
                      summaryType: 'sum',
                      summaryRenderer: function (value, summaryData, dataIndex) {
						  if (value !== null && value !== undefined) {
							  return Ext.util.Format.number(value, '0,000');
						  }
						  return '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 120,
                      },
                      exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportsummaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                          return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                        }
                      },
                    },
                  ],
                },
                {
                  text: '1월',
                  style: 'text-align:center;',
                  columns: [
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH1_QTY',
                      text: '수량',
                      style: 'text-align:center;',
                      width: 100,
                      summaryType: 'sum',
                      summaryRenderer: function (value, summaryData, dataIndex) {
						  if (value !== null && value !== undefined) {
							  return Ext.util.Format.number(value, '0,000');
						  }
						  return '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 120,
                      },
                      exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportsummaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                          return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                        }
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH1_AMT',
                      text: '금액',
                      style: 'text-align:center;',
                      width: 100,
                      summaryType: 'sum',
                      summaryRenderer: function (value, summaryData, dataIndex) {
						  if (value !== null && value !== undefined) {
							  return Ext.util.Format.number(value, '0,000');
						  }
						  return '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 120,
                      },
                      exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportsummaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                          return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                        }
                      },
                    },
                  ],
                },
                {
                  text: '2월',
                  style: 'text-align:center;',
                  columns: [
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH2_QTY',
                      text: '수량',
                      style: 'text-align:center;',
                      width: 100,
                      summaryType: 'sum',
                      summaryRenderer: function (value, summaryData, dataIndex) {
						  if (value !== null && value !== undefined) {
							  return Ext.util.Format.number(value, '0,000');
						  }
						  return '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 120,
                      },
                      exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportsummaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                          return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                        }
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH2_AMT',
                      text: '금액',
                      style: 'text-align:center;',
                      width: 100,
                      summaryType: 'sum',
                      summaryRenderer: function (value, summaryData, dataIndex) {
						  if (value !== null && value !== undefined) {
							  return Ext.util.Format.number(value, '0,000');
						  }
						  return '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 120,
                      },
                      exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportsummaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                          return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                        }
                      },
                    },
                  ],
                },
                {
                  text: '3월',
                  style: 'text-align:center;',
                  columns: [
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH3_QTY',
                      text: '수량',
                      style: 'text-align:center;',
                      width: 100,
                      summaryType: 'sum',
                      summaryRenderer: function (value, summaryData, dataIndex) {
						  if (value !== null && value !== undefined) {
							  return Ext.util.Format.number(value, '0,000');
						  }
						  return '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 120,
                      },
                      exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportsummaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                          return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                        }
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH3_AMT',
                      text: '금액',
                      style: 'text-align:center;',
                      width: 100,
                      summaryType: 'sum',
                      summaryRenderer: function (value, summaryData, dataIndex) {
						  if (value !== null && value !== undefined) {
							  return Ext.util.Format.number(value, '0,000');
						  }
						  return '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 120,
                      },
                      exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportsummaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                          return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                        }
                      },
                    },
                  ],
                },
                {
                  text: '4월',
                  style: 'text-align:center;',
                  columns: [
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH4_QTY',
                      text: '수량',
                      style: 'text-align:center;',
                      width: 100,
                      summaryType: 'sum',
                      summaryRenderer: function (value, summaryData, dataIndex) {
						  if (value !== null && value !== undefined) {
							  return Ext.util.Format.number(value, '0,000');
						  }
						  return '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 120,
                      },
                      exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportsummaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                          return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                        }
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH4_AMT',
                      text: '금액',
                      style: 'text-align:center;',
                      width: 100,
                      summaryType: 'sum',
                      summaryRenderer: function (value, summaryData, dataIndex) {
						  if (value !== null && value !== undefined) {
							  return Ext.util.Format.number(value, '0,000');
						  }
						  return '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 120,
                      },
                      exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportsummaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                          return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                        }
                      },
                    },
                  ],
                },
                {
                  text: '5월',
                  columns: [
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH5_QTY',
                      text: '수량',
                      width: 100,
                      summaryType: 'sum',
                      summaryRenderer: function (value, summaryData, dataIndex) {
						  if (value !== null && value !== undefined) {
							  return Ext.util.Format.number(value, '0,000');
						  }
						  return '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 120,
                      },
                      exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportsummaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                          return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                        }
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH5_AMT',
                      text: '금액',
                      style: 'text-align:center;',
                      width: 100,
                      summaryType: 'sum',
                      summaryRenderer: function (value, summaryData, dataIndex) {
						  if (value !== null && value !== undefined) {
							  return Ext.util.Format.number(value, '0,000');
						  }
						  return '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 120,
                      },
                      exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportsummaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                          return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                        }
                      },
                    },
                  ],
                },
                {
                  text: '6월',
                  columns: [
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH6_QTY',
                      text: '수량',
                      style: 'text-align:center;',
                      width: 100,
                      summaryType: 'sum',
                      summaryRenderer: function (value, summaryData, dataIndex) {
						  if (value !== null && value !== undefined) {
							  return Ext.util.Format.number(value, '0,000');
						  }
						  return '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 120,
                      },
                      exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportsummaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                          return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                        }
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH6_AMT',
                      text: '금액',
                      style: 'text-align:center;',
                      width: 100,
                      summaryType: 'sum',
                      summaryRenderer: function (value, summaryData, dataIndex) {
						  if (value !== null && value !== undefined) {
							  return Ext.util.Format.number(value, '0,000');
						  }
						  return '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 120,
                      },
                      exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportsummaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                          return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                        }
                      },
                    },
                  ],
                },
                {
                  text: '7월',
                  columns: [
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH7_QTY',
                      text: '수량',
                      width: 100,
                      summaryType: 'sum',
                      summaryRenderer: function (value, summaryData, dataIndex) {
						  if (value !== null && value !== undefined) {
							  return Ext.util.Format.number(value, '0,000');
						  }
						  return '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 120,
                      },
                      exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportsummaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                          return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                        }
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH7_AMT',
                      text: '금액',
                      width: 100,
                      summaryType: 'sum',
                      summaryRenderer: function (value, summaryData, dataIndex) {
						  if (value !== null && value !== undefined) {
							  return Ext.util.Format.number(value, '0,000');
						  }
						  return '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 120,
                      },
                      exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportsummaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                          return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                        }
                      },
                    },
                  ],
                },
                {
                  text: '8월',
                  columns: [
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH8_QTY',
                      text: '수량',
                      width: 100,
                      summaryType: 'sum',
                      summaryRenderer: function (value, summaryData, dataIndex) {
						  if (value !== null && value !== undefined) {
							  return Ext.util.Format.number(value, '0,000');
						  }
						  return '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 120,
                      },
                      exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportsummaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                          return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                        }
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH8_AMT',
                      text: '금액',
                      width: 100,
                      summaryType: 'sum',
                      summaryRenderer: function (value, summaryData, dataIndex) {
						  if (value !== null && value !== undefined) {
							  return Ext.util.Format.number(value, '0,000');
						  }
						  return '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 120,
                      },
                      exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportsummaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                          return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                        }
                      },
                    },
                  ],
                },
                {
                  text: '9월',
                  columns: [
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH9_QTY',
                      text: '수량',
                      width: 100,
                      summaryType: 'sum',
                      summaryRenderer: function (value, summaryData, dataIndex) {
						  if (value !== null && value !== undefined) {
							  return Ext.util.Format.number(value, '0,000');
						  }
						  return '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 120,
                      },
                      exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportsummaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                          return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                        }
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH9_AMT',
                      text: '금액',
                      width: 100,
                      editor: {
                        xtype: 'numberfield',
                      },
                      summaryType: 'sum',
                      summaryRenderer: function (value, summaryData, dataIndex) {
						  if (value !== null && value !== undefined) {
							  return Ext.util.Format.number(value, '0,000');
						  }
						  return '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 120,
                      },
                      exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportsummaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                          return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                        }
                      },
                    },
                  ],
                },
                {
                  text: '10월',
                  columns: [
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH10_QTY',
                      text: '수량',
                      width: 100,
                      editor: {
                        xtype: 'numberfield',
                      },
                      summaryType: 'sum',
                      summaryRenderer: function (value, summaryData, dataIndex) {
						  if (value !== null && value !== undefined) {
							  return Ext.util.Format.number(value, '0,000');
						  }
						  return '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 120,
                      },
                      exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportsummaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                          return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                        }
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH10_AMT',
                      text: '금액',
                      width: 100,
                      editor: {
                        xtype: 'numberfield',
                      },
                      summaryType: 'sum',
                      summaryRenderer: function (value, summaryData, dataIndex) {
						  if (value !== null && value !== undefined) {
							  return Ext.util.Format.number(value, '0,000');
						  }
						  return '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 120,
                      },
                      exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportsummaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                          return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                        }
                      },
                    },
                  ],
                },
                {
                  text: '11월',
                  columns: [
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH11_QTY',
                      text: '수량',
                      width: 100,
                      editor: {
                        xtype: 'numberfield',
                      },
                      summaryType: 'sum',
                      summaryRenderer: function (value, summaryData, dataIndex) {
						  if (value !== null && value !== undefined) {
							  return Ext.util.Format.number(value, '0,000');
						  }
						  return '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 120,
                      },
                      exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportsummaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                          return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                        }
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH11_AMT',
                      text: '금액',
                      width: 100,
                      editor: {
                        xtype: 'numberfield',
                      },
                      summaryType: 'sum',
                      summaryRenderer: function (value, summaryData, dataIndex) {
						  if (value !== null && value !== undefined) {
							  return Ext.util.Format.number(value, '0,000');
						  }
						  return '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 120,
                      },
                      exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportsummaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                          return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                        }
                      },
                    },
                  ],
                },
                {
                  text: '12월',
                  columns: [
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH12_QTY',
                      text: '수량',
                      width: 100,
                      editor: {
                        xtype: 'numberfield',
                      },
                      summaryType: 'sum',
                      summaryRenderer: function (value, summaryData, dataIndex) {
						  if (value !== null && value !== undefined) {
							  return Ext.util.Format.number(value, '0,000');
						  }
						  return '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 120,
                      },
                      exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportsummaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                          return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                        }
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH12_AMT',
                      text: '금액',
                      width: 100,
                      editor: {
                        xtype: 'numberfield',
                      },
                      summaryType: 'sum',
                      summaryRenderer: function (value, summaryData, dataIndex) {
						  if (value !== null && value !== undefined) {
							  return Ext.util.Format.number(value, '0,000');
						  }
						  return '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 120,
                      },
                      exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportsummaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                          return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                        }
                      },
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
