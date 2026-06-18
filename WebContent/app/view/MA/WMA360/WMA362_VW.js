/***************************************************************************
 * 프로그램명 : 구매자재>자재입고관리>매입집계현황
 * 파  일  명 : WMA362_VW
 * 작  성  자 : 손다연
 * 작  성  일 : 2019.05.16
 * 수정이력 
 *    1. 2019.05.16
 *       - 수정자   : 손다연
 *       - 수정내역 : 

 * 설      명 : 매입집계현황 view
 ***************************************************************************/
Ext.define('iPlusERP.view.MA.WMA360.WMA362_VW', {
    extend: 'Ext.panel.Panel',
    xtype: 'WMA362_VW',
    controller: 'WMA362_CT',
    viewModel: {
        type: 'WMA362_ST'
    },
    layout: {
        type: 'vbox',
        align: 'stretch'
    },
    dockedItems: [
    	{
			xtype: 'commonToolbar2',
		},
		{
            xtype: 'container',
            flex: 1,
            margin: '0 10 0 10',
            items: [
                {
                    xtype: 'fieldset',
                    flex: 1,
                    padding: 0,
                    collapsible: true,
                    layout: {
                        type: 'vbox',
                        align: 'stretch'
                    },
                    items: [
                        {
                            xtype: 'fieldcontainer',
                            flex: 1,
                            margin: 0,
                            fieldLabel: 'Label',
                            hideLabel: true,
                            layout: {
                                type: 'hbox',
                                align: 'stretch',
                                padding: '0 0 5px 0'
                            },
                            items: [
                            	{
                                	xtype: 'button',
                                	itemId: 'btn_SearchDate01',
                                    dfLink: 'df_Search01',
                                    text: '회계일',
                                    iconAlign: 'right',
                                    // iconCls: 'x-fa fa-caret-down',
                                    ui: 'btnCls_other3',
                                    menu: [
                                    	{text: '기본', gubun: '00', handler: 'onBtn_Menu_Click'},
                                    	{text: '1일', gubun: '01', handler: 'onBtn_Menu_Click'},
                                    	{text: '1주', gubun: '02', handler: 'onBtn_Menu_Click'},
                                    	{text: '1개월', gubun: '03', handler: 'onBtn_Menu_Click'},
                                    	{text: '1년', gubun: '04', handler: 'onBtn_Menu_Click'},
                        				{xtype: 'menuseparator'},
                        			    {text: '직접입력'},
                        			    {
                        			    	xtype: 'datefield',
                        			    	itemId: 'df_Search01_FromDate',
                        			    	emptyText: 'To',
                        			    	format: 'Y-m-d',
                        			    	width: 120,
                                            value: Ext.Date.add(new Date(), Ext.Date.MONTH, -1),
                                            editable: false
                        			    },
                        			    {
                        			    	xtype: 'datefield',
                        			    	itemId: 'df_Search01_ToDate',
                        			    	emptyText: 'From',
                        			    	format: 'Y-m-d',
                        			    	width: 120,
                        			    	value: new Date(),
                                            editable: false
                        			    },
                        			    {
                        			    	xtype: 'button',
                        			    	itemId: 'btn_Apply',
                        			    	margin: 5,
                        			    	gubun: '05',
                        			    	ui: 'btnCls_other2',
                        			    	text: '적용하기'
                        			    }
                                    ]
                            	},
                            	{

                                	xtype: 'button',
        							ytype: true,
                                    text: '검색어',
                                    iconAlign: 'right',
                                    // iconCls: 'x-fa fa-caret-down',
                			    	ui: 'btnCls_other3',
                                    menu: [
                                    	{
                                            xtype: 'textfield',
                                            itemId: 'searchItem',
                                            emptyText: '품목통합검색',
        									autoEl: {
        										'data-qtip': "품목통합검색"
        									},
        									enableKeyEvents: true,
        									hidden : true
                            			},
                            			{
                                            xtype: 'textfield',
                                            itemId: 'searchOrderNo',
                                            emptyText: '발주번호',
        									autoEl: {
        										'data-qtip': "발주번호"
        									},
        									enableKeyEvents: true
                            			},                            			
                            			{
                                            xtype: 'textfield',
                                            itemId: 'searchInputNo',
                                            emptyText: '입고번호',
        									autoEl: {
        										'data-qtip': "입고번호"
        									},
        									enableKeyEvents: true
                            			},   
                            			{
                                            xtype: 'textfield',
                                            itemId: 'searchInputVcNo',
                                            emptyText: '입고번호',
        									autoEl: {
        										'data-qtip': "매입전표번호"
        									},
        									enableKeyEvents: true
                            			}, 
                        				{
                        					xtype: 'toolbar',
                        					items: [
                        						{
                                			    	xtype: 'button',
                                			    	itemId: 'btn_Search',
                                			    	ui: 'btnCls_other2',
                                			    	text: '검색'
                                			    },
                        						'->',
                        						{
                                			    	xtype: 'button',
                                			    	itemId: 'btn_SearchReset',
                                			    	ui: 'btnCls_other3',
                                			    	iconCls: 'x-fa fa-refresh',
                                			    	text: '초기화'
                                			    }
                        					]
                        				}
                                    ]
                            	},
                            	{

                                	xtype: 'button',
                                    text: '선택사항',
                                    iconAlign: 'right',
                                    // iconCls: 'x-fa fa-caret-down',
                			    	ui: 'btnCls_other3',
                                    menu: [
                            			{
                                            xtype: 'tagfield',
        									itemId: 'cbo_MaterialFlag',
                                            emptyText: '품목계정',
        									autoEl: {
        										'data-qtip': "품목계정"
        									},
        									queryMode: 'local',
        									displayField: 'CODE_NAME',
        									valueField: 'CODE_ID',
        									bind: {
        										store: '{panelStore_MaterialFlag}'
        									},
        									publishes: 'value',
        									forceSelection: true,
        									hidden: true,
        									filterPickList: true,
        									editable: true,
                            			},
                            			{
                                            xtype: 'combobox',
        									itemId: 'cboPlant',
                                            emptyText: '사업장',
        									autoEl: {
        										'data-qtip': "사업장"
        									},
        									queryMode: 'local',
        									displayField: 'CODE_NAME',
        									valueField: 'CODE_ID',
        									bind: {
        										store: '{storeCombo_Plant}'
        									},
        									forceSelection: true,
        									editable: true,
        									hidden : true
                            			},
                            			{
                            				xtype: 'tagfield',
                            				itemId: 'cbo_WareHouse',
                            				emptyText: '창고',
                            				autoEl: {
                            					'data-qtip': "창고"
                            				}	,
                            				queryMode: 'local',
                            				displayField: 'WAREHOUSE_NAME',
                            				valueField: 'WAREHOUSE_CODE',
                            				bind: {
                            					store: '{panelStore_WareHouse_01}'
                            				},
                            				publishes: 'value',
                            				forceSelection: true,
                            				editable: true,
        									filterPickList: true
                            			},  
                        				{
                        					xtype: 'toolbar',
                        					items: [
                                			    {
                                			    	xtype: 'button',
                                			    	itemId: 'btn_OptionApply',
                                			    	ui: 'btnCls_other2',
                                			    	text: '적용하기'
                                			    },
                        						'->',
                        						{
                                			    	xtype: 'button',
                                			    	itemId: 'btn_OptionReset',
                                			    	ui: 'btnCls_other3',
                                			    	iconCls: 'x-fa fa-refresh',
                                			    	text: '초기화'
                                			    }
                        					]
                        				}
                                    ]
                            	},
                            	{
									xtype: 'textfield',
                                    fieldLabel: '구매처',
                                    name : 'CUSTOMER_NAME',
                                    itemId : 'tfCustName',
                                    enableKeyEvents: true,
                                    inputType: 'search',
                                    triggers: {
        								search: {
        									cls: 'x-form-search-trigger',
        			                        hideOnReadOnly: false,
        						            handler: 'onOpenWindow'
        						        }
								    }
								},
								{
                                    xtype: 'textfield',
                                    margin: '0 25 0 0',
                                    fieldLabel: '구매처코드',
                                    name : 'CUSTOMER_CODE',
                                    itemId : 'tfCustCode',
                                    labelAlign: 'right',
					               
                                    labelSeparator: ' ',
                                    labelWidth: 90,
                                    hidden : true
                                },
                                {
                                    xtype: 'tbspacer',
                                    flex: 1
                                },
                                {
									xtype: 'textfield',
		                            itemId: 'tf_Search',
		                            margin: '0 25 0 0',
		                            fieldLabel: '품목통합검색',
                                    labelAlign: 'right',
		                            labelSeparator: ' ',
		                            labelWidth: 90,	
		                            width : 450,
		                            enableKeyEvents: true,
		                            labelAlign: 'right'
                                }
//                                
//                            	{
//                                    xtype: 'combobox',
//                                    itemId: 'cboPlant',
//                                    beforeLabelTextTpl: [
//					                    '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>'
//					                ],
//                                    fieldLabel: '사업장',
//                                    labelAlign: 'right',
//                                    labelSeparator: ' ',
//                                    labelWidth: 90,
//                                    editable: false,
//                                    queryMode: 'local',
//                                    displayField: 'CODE_NAME_FULL',
//                                    valueField: 'CODE_ID2',
//                                    bind: {
//                                    	store: '{storeCombo_Plant}'
//                                    }
//                                },
//                            	{
//                            		xtype: 'fieldcontainer',
//                            		itemId: 'search_year',
//                            		layout: {
//                            			type: 'hbox',
//                            			align: 'stertch'
//                            		},
//                                    fieldLabel: '조회년도',
//                                    labelAlign: 'right',
//                                    labelSeparator: ' ',
//                                    labelWidth: 90,
//                                    items: [
//                                    	{
//                                    		xtype: 'button',
//                                    		itemId: 'btn_ArrowLeft',
//                                    		iconCls: 'x-fa fa-angle-left fa-2x'
//                                    	},
//                                    	{
//                                    		xtype: 'datefield',
//                                    		itemId: 'df_year',
//                                    		fieldStyle: 'text-align:center;',
//                                    		width: 100,
//											format: 'Y',
//											value: new Date(),
//											editable: false,
//											readOnly: true
//                                    	},
//                                    	{
//                                    		xtype: 'button',
//                                    		itemId: 'btn_ArrowRight',
//                                    		iconCls: 'x-fa fa-angle-right fa-2x'
//                                    	}
//                                    ]
//                            	},
//                            	{
//                                    xtype: 'combobox',
//                                    itemId: 'cboUnit',
//                                    beforeLabelTextTpl: [
//					                    '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>'
//					                ],
//                                    fieldLabel: '금액단위',
//                                    labelAlign: 'right',
//                                    labelSeparator: ' ',
//                                    labelWidth: 90,
//                                    editable: false,
//                                    queryMode: 'local',
//                                    displayField: 'CODE_NAME_FULL',
//                                    valueField: 'CODE_ID2',
//                                    bind: {
//                                    	store: '{storeCombo_Unit}'
//                                    }
//                                }
                            ]
                        }
                    ]
                }
            ]
        }
	],
    items: [
    	{

            xtype: 'gridpanel',
            itemId: 'grid_01',
            flex: 1,
            bind: {
				store: '{gridStore_01}'
			},
			columnLines: false,
			viewConfig: {
				emptyText: '<center>데이터가 없습니다.</center>',
				stripeRows: false,
				enableTextSelection: true,
				listeners: {
					refresh: function(dataview) {
						Ext.each(dataview.panel.columns, function(column) {
							if (column.autoSizeColumn == true) {
								column.autoSize();
							}
						});
					}
				}
			},
			features: [{
	            ftype: 'summary',
	            dock: 'bottom'
	        }],
			plugins: [
				{ ptype: 'gridexporter' }
			],
            columns: [
            	{
                    xtype: 'rownumberer',
                    style: 'text-align:center;',
                    align: 'center',
                    minWidth: 50,
                    menuDisabled: true,
                    sortable: false
                },
                {
                	xtype: 'gridcolumn',
                	style: 'text-align:center;',
                    align: 'center',
                    dataIndex: 'INPUT_VC_NO',
                    text: '매입번표번호',
                    width: gColdWidth_MainKeyNo,
                    menuDisabled: 'false',
                    sortable: false,
                    locked : true,
                    exportStyle: {
                    	alignment: { horizontal: 'center' },
                    	width: 200
                    },
                },
                {
                    xtype: 'datecolumn',
                    align: 'center',
                    width: gColdWidth_Date,
                    style: 'text-align:center;',
                    dataIndex: 'ACCOUNT_DATE',
                    format: 'Y-m-d',
					menuDisabled: true,
                    sortable: false,
                    text: '회계일',
                    exportRenderer: true,
                    exportStyle: {
                    	alignment: { horizontal: 'center' },
                    	width: 140
                    },
                },    
                {
                	xtype: 'gridcolumn',
                	style: 'text-align:center;',
                    align: 'left',
                    dataIndex: 'REGMAN_NAME',
                    text: '매입<br>등록자',
                    width : gColdWidth_BaseNm,
                    exportStyle: {
                    	width: 140
                    },
                },  
                {
                	xtype: 'gridcolumn',
                	style: 'text-align:center;',
                    align: 'left',
                    width: gColdWidth_CustomerName,
                    dataIndex: 'CUSTOMER_NAME',
                    text: '구매처',
                    menuDisabled: 'false',
                    sortable: false,
                    exportStyle: {
                    	width: 400
                    },
                },   
                {
                	xtype: 'numbercolumn',
                	style: 'text-align:center;',
                    align: 'right',
                    width: gColdWidth_Price,
                    dataIndex: 'TOT_PRICE',
                    text: '매입<br>총금액',
                    menuDisabled: 'false',
                    sortable: false,
                    format : '0,000.0',
                    exportRenderer: true,
                    exportStyle: {
                    	alignment: { horizontal: 'right' },
                    	width: 140
                    },
                },                
                {
                    xtype: 'gridcolumn',
                    dataIndex: 'MATERIAL_FLAG_NAME',
                    text: '품목<br>계정',
                    width : 50,
                    exportStyle: {
                    	width: 140
                    },
                },
                {
                	xtype: 'gridcolumn',
                	style: 'text-align:center;',
                    align: 'center',
                    width: gColdWidth_MaterialCode,
                    dataIndex: 'MATERIAL_CODE',
                    text: '품목코드',
                    exportStyle: {
                    	alignment: { horizontal: 'center' },
                    	width: 140
                    },
                },
                {
                    style: 'text-align:center;',
                    align: 'left',
                    width: gColdWidth_MaterialName,
                    dataIndex: 'MATERIAL_NAME',
                    text: '품목명',
                    menuDisabled: 'false',
                    sortable: false,
                    exportStyle: {
                    	width: 400
                    },
                },
                {
                    style: 'text-align:center;',
                    align: 'left',
                    width: gColdWidth_MaterialSpec,
                    dataIndex: 'MATERIAL_SPEC',
                    text: '규격',
                    menuDisabled: 'false',
                    sortable: false,
                    exportStyle: {
                    	width: 400
                    },
                },                
                {
                    xtype: 'gridcolumn',
                    dataIndex: 'PART_NO',
                    text: 'Part No',
                    width : gColdWidth_PartNo,
                    exportStyle: {
                    	width: 400
                    },
                },                  
                
                {
                    xtype: 'gridcolumn',
                    dataIndex: 'MANUFACTORY',
                    text: '제조사',
                    width : gColdWidth_Manufactory,
                    exportStyle: {
                    	width: 200
                    },
                },                

                {
                    style: 'text-align:center;',
                    align: 'center',
                    dataIndex: 'UNIT_NAME',
                    text: '단위',
                    width: gColdWidth_Unit,
                    exportStyle: {
                    	alignment: { horizontal: 'center' },
                    	width: 100
                    },
                },
                {
                	xtype: 'numbercolumn',
                	style: 'text-align:center;',
                    align: 'right',
                    width: gColdWidth_Price,
                    dataIndex: 'SETTLE_QTY',
                    text: '결제수량',
                    menuDisabled: 'false',
                    sortable: false,
                    format : '0,000.0',
                    summaryType: 'sum',
                    summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                            metaData.style = 'border-bottom:2px solid #32404E;color:#32404E';
                            return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                        }
                    },
                }, 
                {
                	xtype: 'numbercolumn',
                	style: 'text-align:center;',
                    align: 'right',
                    width: gColdWidth_Price,
                    dataIndex: 'INPUT_UPRICE',
                    text: '입고<br>단가',
                    menuDisabled: 'false',
                    sortable: false,
                    format : '0,000.0',
                    exportRenderer: true,
                    exportStyle: {
                    	alignment: { horizontal: 'right' },
                    	width: 140
                    },
                },
                {
                	xtype: 'numbercolumn',
                	style: 'text-align:center;',
                    align: 'right',
                    width: gColdWidth_Price,
                    dataIndex: 'SETTLE_PRICE',
                    text: '결제금액',
                    menuDisabled: 'false',
                    sortable: false,
                    format : '0,000.0',
                    summaryType: 'sum',
                    summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                            metaData.style = 'border-bottom:2px solid #32404E;color:#32404E';
                            return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                        }
                    },
                },   
                {
                	xtype: 'numbercolumn',
                	style: 'text-align:center;',
                    align: 'right',
                    width: gColdWidth_Price,
                    dataIndex: 'VAT_PRICE',
                    text: '부가세',
                    menuDisabled: 'false',
                    sortable: false,
                    format : '0,000.0',
                    summaryType: 'sum',
                    summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                            metaData.style = 'border-bottom:2px solid #32404E;color:#32404E';
                            return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                        }
                    },
                },    
                {
                	xtype: 'gridcolumn',
                	style: 'text-align:center;',
                    align: 'center',
                    dataIndex: 'ORDER_NO',
                    text: '발주번호',
                    width: gColdWidth_MainKeyNo,
                    menuDisabled: 'false',
                    sortable: false,
                    exportStyle: {
                    	alignment: { horizontal: 'center' },
                    	width: 200
                    },
                },         
                {
                	xtype: 'gridcolumn',
                	style: 'text-align:center;',
                    align: 'center',
                    dataIndex: 'INPUT_NO',
                    text: '입고번호',
                    width: gColdWidth_MainKeyNo,
                    menuDisabled: 'false',
                    sortable: false,
                    exportStyle: {
                    	alignment: { horizontal: 'center' },
                    	width: 200
                    },
                },     
                {
                	xtype: 'gridcolumn',
                	style: 'text-align:center;',
                    align: 'center',
                    dataIndex: 'INPUT_NO',
                    text: '입고번호',
                    width: gColdWidth_MainKeyNo,
                    menuDisabled: 'false',
                    sortable: false,
                    exportStyle: {
                    	alignment: { horizontal: 'center' },
                    	width: 200
                    },
                }, 
                {
                	xtype : 'gridcolumn',
                	style: 'left',
                    dataIndex: 'BIGO',
                    text: '비고',
                    menuDisabled: false,
                    sortable: false,
                    width: 250,
                    exportStyle: {
                    	width: 290
                    },
                }, 
                {
                	xtype : 'gridcolumn',
                	style: 'text-align:center;',
                    align: 'left',
                    dataIndex: 'USE_NAME',
                    text: '사용용도',
                    menuDisabled: 'false',
                    sortable: false,
                    width: 60,
                    exportStyle: {
                    	width: 140
                    },
                },
                {
                	xtype : 'gridcolumn',
                	style: 'text-align:center;',
                    align: 'left',
                    dataIndex: 'WAREHOUSE_NAME',
                    text: '창고명',
                    menuDisabled: 'false',
                    sortable: false,
                    width: 90,
                    exportStyle: {
                    	width: 160
                    },
                }, 
//                {
//                	xtype: 'gridcolumn',
//                	text: 'Total',
//                	style: 'text-align:center;',
//                	align: 'center',
//                	menuDisabled: true,
//                	sortable: false,
//                	columns: [
//                		{
//                			xtype: 'numbercolumn',
//    	                	dataIndex: 'TOTAL_QTY',
//    	                	text: '수량',
//    	                	style: 'text-align:center;',
//    	                	align: 'end',
//    	                	minWidth: 100,
//    	                	format: '0,000',
//    	                	menuDisabled: true,
////    	                	sortable: false,
//    	                	autoSizeColumn: true,
//    	                	exportRenderer: true,
//					        summaryType: 'sum',
//					        summaryRenderer: function(value, summaryData, dataIndex) {
//					            return value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
//					        }
//                		},
//                		{
//                			xtype: 'numbercolumn',
//                			dataIndex: 'TOTAL_AMT',
//                			text: '금액',
//                			style: 'text-align:center;',
//                			align: 'end',
//                			minWidth: 100,
//                			format: '0,000',
//                			menuDisabled: true,
////    	                	sortable: false,
//    	                	autoSizeColumn: true,
//    	                	exportRenderer: true,
//					        summaryType: 'sum',
//					        summaryRenderer: function(value, summaryData, dataIndex) {
//					        	return Math.round(value).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
//					        }
//                		}
//                	]
//                },
//                {
//                	xtype: 'gridcolumn',
//                	text: '1Q',
//                	style: 'text-align:center;',
//                	align: 'center',
//                	menuDisabled: true,
//                	sortable: false,
//                	columns: [
//                		{
//                			xtype: 'numbercolumn',
//    	                	dataIndex: 'Q1_QTY',
//    	                	text: '수량',
//    	                	style: 'text-align:center;',
//    	                	align: 'end',
//    	                	minWidth: 100,
//    	                	format: '0,000',
//    	                	menuDisabled: true,
////    	                	sortable: false,
//    	                	autoSizeColumn: true,
//    	                	exportRenderer: true,
//					        summaryType: 'sum',
//					        summaryRenderer: function(value, summaryData, dataIndex) {
//					            return value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
//					        }
//                		},
//                		{
//                			xtype: 'numbercolumn',
//                			dataIndex: 'Q1_AMT',
//                			text: '금액',
//                			style: 'text-align:center;',
//                			align: 'end',
//                			minWidth: 100,
//                			format: '0,000',
//                			menuDisabled: true,
////    	                	sortable: false,
//    	                	autoSizeColumn: true,
//    	                	exportRenderer: true,
//					        summaryType: 'sum',
//					        summaryRenderer: function(value, summaryData, dataIndex) {
//					        	return Math.round(value).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
//					        }
//                		}
//                	]
//                },
//                {
//                	xtype: 'gridcolumn',
//                	text: '2Q',
//                	style: 'text-align:center;',
//                	align: 'center',
//                	menuDisabled: true,
//                	sortable: false,
//                	columns: [
//                		{
//                			xtype: 'numbercolumn',
//    	                	dataIndex: 'Q2_QTY',
//    	                	text: '수량',
//    	                	style: 'text-align:center;',
//    	                	align: 'end',
//    	                	minWidth: 100,
//    	                	format: '0,000',
//    	                	menuDisabled: true,
////    	                	sortable: false,
//    	                	autoSizeColumn: true,
//    	                	exportRenderer: true,
//					        summaryType: 'sum',
//					        summaryRenderer: function(value, summaryData, dataIndex) {
//					            return value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
//					        }
//                		},
//                		{
//                			xtype: 'numbercolumn',
//                			dataIndex: 'Q2_AMT',
//                			text: '금액',
//                			style: 'text-align:center;',
//                			align: 'end',
//                			minWidth: 100,
//                			format: '0,000',
//                			menuDisabled: true,
////    	                	sortable: false,
//    	                	autoSizeColumn: true,
//    	                	exportRenderer: true,
//					        summaryType: 'sum',
//					        summaryRenderer: function(value, summaryData, dataIndex) {
//					        	return Math.round(value).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
//					        }
//                		}
//                	]
//                },
//                {
//                	xtype: 'gridcolumn',
//                	text: '3Q',
//                	style: 'text-align:center;',
//                	align: 'center',
//                	menuDisabled: true,
//                	sortable: false,
//                	columns: [
//                		{
//                			xtype: 'numbercolumn',
//    	                	dataIndex: 'Q3_QTY',
//    	                	text: '수량',
//    	                	style: 'text-align:center;',
//    	                	align: 'end',
//    	                	minWidth: 100,
//    	                	format: '0,000',
//    	                	menuDisabled: true,
////    	                	sortable: false,
//    	                	autoSizeColumn: true,
//    	                	exportRenderer: true,
//					        summaryType: 'sum',
//					        summaryRenderer: function(value, summaryData, dataIndex) {
//					            return value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
//					        }
//                		},
//                		{
//                			xtype: 'numbercolumn',
//                			dataIndex: 'Q3_AMT',
//                			text: '금액',
//                			style: 'text-align:center;',
//                			align: 'end',
//                			minWidth: 100,
//                			format: '0,000',
//                			menuDisabled: true,
////    	                	sortable: false,
//    	                	autoSizeColumn: true,
//    	                	exportRenderer: true,
//					        summaryType: 'sum',
//					        summaryRenderer: function(value, summaryData, dataIndex) {
//					        	return Math.round(value).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
//					        }
//                		}
//                	]
//                },
//                {
//                	xtype: 'gridcolumn',
//                	text: '4Q',
//                	style: 'text-align:center;',
//                	align: 'center',
//                	menuDisabled: true,
//                	sortable: false,
//                	columns: [
//                		{
//                			xtype: 'numbercolumn',
//    	                	dataIndex: 'Q4_QTY',
//    	                	text: '수량',
//    	                	style: 'text-align:center;',
//    	                	align: 'end',
//    	                	minWidth: 100,
//    	                	format: '0,000',
//    	                	menuDisabled: true,
////    	                	sortable: false,
//    	                	autoSizeColumn: true,
//    	                	exportRenderer: true,
//					        summaryType: 'sum',
//					        summaryRenderer: function(value, summaryData, dataIndex) {
//					            return value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
//					        }
//                		},
//                		{
//                			xtype: 'numbercolumn',
//                			dataIndex: 'Q4_AMT',
//                			text: '금액',
//                			style: 'text-align:center;',
//                			align: 'end',
//                			minWidth: 100,
//                			format: '0,000',
//                			menuDisabled: true,
////    	                	sortable: false,
//    	                	autoSizeColumn: true,
//    	                	exportRenderer: true,
//					        summaryType: 'sum',
//					        summaryRenderer: function(value, summaryData, dataIndex) {
//					        	return Math.round(value).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
//					        }
//                		}
//                	]
//                },
//                {
//                	xtype: 'gridcolumn',
//                	text: '01월',
//                	style: 'text-align:center;',
//                	align: 'center',
//                	menuDisabled: true,
//                	sortable: false,
//                	columns: [
//                		{
//                			xtype: 'numbercolumn',
//    	                	dataIndex: 'MONTH1_QTY',
//    	                	text: '수량',
//    	                	style: 'text-align:center;',
//    	                	align: 'end',
//    	                	minWidth: 100,
//    	                	format: '0,000',
//    	                	menuDisabled: true,
////    	                	sortable: false,
//    	                	autoSizeColumn: true,
//    	                	exportRenderer: true,
//					        summaryType: 'sum',
//					        summaryRenderer: function(value, summaryData, dataIndex) {
//					            return value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
//					        }
//                		},
//                		{
//                			xtype: 'numbercolumn',
//                			dataIndex: 'MONTH1_AMT',
//                			text: '금액',
//                			style: 'text-align:center;',
//                			align: 'end',
//                			minWidth: 100,
//                			format: '0,000',
//                			menuDisabled: true,
////    	                	sortable: false,
//    	                	autoSizeColumn: true,
//    	                	exportRenderer: true,
//					        summaryType: 'sum',
//					        summaryRenderer: function(value, summaryData, dataIndex) {
//					        	return Math.round(value).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
//					        }
//                		}
//                	]
//                },
//                {
//                	xtype: 'gridcolumn',
//                	text: '02월',
//                	style: 'text-align:center;',
//                	align: 'center',
//                	menuDisabled: true,
//                	sortable: false,
//                	columns: [
//                		{
//                			xtype: 'numbercolumn',
//    	                	dataIndex: 'MONTH2_QTY',
//    	                	text: '수량',
//    	                	style: 'text-align:center;',
//    	                	align: 'end',
//    	                	minWidth: 100,
//    	                	format: '0,000',
//    	                	menuDisabled: true,
////    	                	sortable: false,
//    	                	autoSizeColumn: true,
//    	                	exportRenderer: true,
//					        summaryType: 'sum',
//					        summaryRenderer: function(value, summaryData, dataIndex) {
//					            return value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
//					        }
//                		},
//                		{
//                			xtype: 'numbercolumn',
//                			dataIndex: 'MONTH2_AMT',
//                			text: '금액',
//                			style: 'text-align:center;',
//                			align: 'end',
//                			minWidth: 100,
//                			format: '0,000',
//                			menuDisabled: true,
////    	                	sortable: false,
//    	                	autoSizeColumn: true,
//    	                	exportRenderer: true,
//					        summaryType: 'sum',
//					        summaryRenderer: function(value, summaryData, dataIndex) {
//					        	return Math.round(value).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
//					        }
//                		}
//                	]
//                },
//                {
//                	xtype: 'gridcolumn',
//                	text: '03월',
//                	style: 'text-align:center;',
//                	align: 'center',
//                	menuDisabled: true,
//                	sortable: false,
//                	columns: [
//                		{
//                			xtype: 'numbercolumn',
//    	                	dataIndex: 'MONTH3_QTY',
//    	                	text: '수량',
//    	                	style: 'text-align:center;',
//    	                	align: 'end',
//    	                	minWidth: 100,
//    	                	format: '0,000',
//    	                	menuDisabled: true,
////    	                	sortable: false,
//    	                	autoSizeColumn: true,
//    	                	exportRenderer: true,
//					        summaryType: 'sum',
//					        summaryRenderer: function(value, summaryData, dataIndex) {
//					            return value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
//					        }
//                		},
//                		{
//                			xtype: 'numbercolumn',
//                			dataIndex: 'MONTH3_AMT',
//                			text: '금액',
//                			style: 'text-align:center;',
//                			align: 'end',
//                			minWidth: 100,
//                			format: '0,000',
//                			menuDisabled: true,
////    	                	sortable: false,
//    	                	autoSizeColumn: true,
//    	                	exportRenderer: true,
//					        summaryType: 'sum',
//					        summaryRenderer: function(value, summaryData, dataIndex) {
//					        	return Math.round(value).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
//					        }
//                		}
//                	]
//                },
//                {
//                	xtype: 'gridcolumn',
//                	text: '4월',
//                	style: 'text-align:center;',
//                	align: 'center',
//                	menuDisabled: true,
//                	sortable: false,
//                	columns: [
//                		{
//                			xtype: 'numbercolumn',
//    	                	dataIndex: 'MONTH4_QTY',
//    	                	text: '수량',
//    	                	style: 'text-align:center;',
//    	                	align: 'end',
//    	                	minWidth: 100,
//    	                	format: '0,000',
//    	                	menuDisabled: true,
////    	                	sortable: false,
//    	                	autoSizeColumn: true,
//    	                	exportRenderer: true,
//					        summaryType: 'sum',
//					        summaryRenderer: function(value, summaryData, dataIndex) {
//					            return value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
//					        }
//                		},
//                		{
//                			xtype: 'numbercolumn',
//                			dataIndex: 'MONTH4_AMT',
//                			text: '금액',
//                			style: 'text-align:center;',
//                			align: 'end',
//                			minWidth: 100,
//                			format: '0,000',
//                			menuDisabled: true,
////    	                	sortable: false,
//    	                	autoSizeColumn: true,
//    	                	exportRenderer: true,
//					        summaryType: 'sum',
//					        summaryRenderer: function(value, summaryData, dataIndex) {
//					        	return Math.round(value).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
//					        }
//                		}
//                	]
//                },
//                {
//                	xtype: 'gridcolumn',
//                	text: '05월',
//                	style: 'text-align:center;',
//                	align: 'center',
//                	menuDisabled: true,
//                	sortable: false,
//                	columns: [
//                		{
//                			xtype: 'numbercolumn',
//    	                	dataIndex: 'MONTH5_QTY',
//    	                	text: '수량',
//    	                	style: 'text-align:center;',
//    	                	align: 'end',
//    	                	minWidth: 100,
//    	                	format: '0,000',
//    	                	menuDisabled: true,
////    	                	sortable: false,
//    	                	autoSizeColumn: true,
//    	                	exportRenderer: true,
//					        summaryType: 'sum',
//					        summaryRenderer: function(value, summaryData, dataIndex) {
//					            return value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
//					        }
//                		},
//                		{
//                			xtype: 'numbercolumn',
//                			dataIndex: 'MONTH5_AMT',
//                			text: '금액',
//                			style: 'text-align:center;',
//                			align: 'end',
//                			minWidth: 100,
//                			format: '0,000',
//                			menuDisabled: true,
////    	                	sortable: false,
//    	                	autoSizeColumn: true,
//    	                	exportRenderer: true,
//					        summaryType: 'sum',
//					        summaryRenderer: function(value, summaryData, dataIndex) {
//					        	return Math.round(value).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
//					        }
//                		}
//                	]
//                },
//                {
//                	xtype: 'gridcolumn',
//                	text: '06월',
//                	style: 'text-align:center;',
//                	align: 'center',
//                	menuDisabled: true,
//                	sortable: false,
//                	columns: [
//                		{
//                			xtype: 'numbercolumn',
//    	                	dataIndex: 'MONTH6_QTY',
//    	                	text: '수량',
//    	                	style: 'text-align:center;',
//    	                	align: 'end',
//    	                	minWidth: 100,
//    	                	format: '0,000',
//    	                	menuDisabled: true,
////    	                	sortable: false,
//    	                	autoSizeColumn: true,
//    	                	exportRenderer: true,
//					        summaryType: 'sum',
//					        summaryRenderer: function(value, summaryData, dataIndex) {
//					            return value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
//					        }
//                		},
//                		{
//                			xtype: 'numbercolumn',
//                			dataIndex: 'MONTH6_AMT',
//                			text: '금액',
//                			style: 'text-align:center;',
//                			align: 'end',
//                			minWidth: 100,
//                			format: '0,000',
//                			menuDisabled: true,
////    	                	sortable: false,
//    	                	autoSizeColumn: true,
//    	                	exportRenderer: true,
//					        summaryType: 'sum',
//					        summaryRenderer: function(value, summaryData, dataIndex) {
//					        	return Math.round(value).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
//					        }
//                		}
//                	]
//                },
//                {
//                	xtype: 'gridcolumn',
//                	text: '07월',
//                	style: 'text-align:center;',
//                	align: 'center',
//                	menuDisabled: true,
//                	sortable: false,
//                	columns: [
//                		{
//                			xtype: 'numbercolumn',
//    	                	dataIndex: 'MONTH7_QTY',
//    	                	text: '수량',
//    	                	style: 'text-align:center;',
//    	                	align: 'end',
//    	                	minWidth: 100,
//    	                	format: '0,000',
//    	                	menuDisabled: true,
////    	                	sortable: false,
//    	                	autoSizeColumn: true,
//    	                	exportRenderer: true,
//					        summaryType: 'sum',
//					        summaryRenderer: function(value, summaryData, dataIndex) {
//					            return value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
//					        }
//                		},
//                		{
//                			xtype: 'numbercolumn',
//                			dataIndex: 'MONTH7_AMT',
//                			text: '금액',
//                			style: 'text-align:center;',
//                			align: 'end',
//                			minWidth: 100,
//                			format: '0,000',
//                			menuDisabled: true,
////    	                	sortable: false,
//    	                	autoSizeColumn: true,
//    	                	exportRenderer: true,
//					        summaryType: 'sum',
//					        summaryRenderer: function(value, summaryData, dataIndex) {
//					        	return Math.round(value).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
//					        }
//                		}
//                	]
//                },
//                {
//                	xtype: 'gridcolumn',
//                	text: '08월',
//                	style: 'text-align:center;',
//                	align: 'center',
//                	menuDisabled: true,
//                	sortable: false,
//                	columns: [
//                		{
//                			xtype: 'numbercolumn',
//    	                	dataIndex: 'MONTH8_QTY',
//    	                	text: '수량',
//    	                	style: 'text-align:center;',
//    	                	align: 'end',
//    	                	minWidth: 100,
//    	                	format: '0,000',
//    	                	menuDisabled: true,
////    	                	sortable: false,
//    	                	autoSizeColumn: true,
//    	                	exportRenderer: true,
//					        summaryType: 'sum',
//					        summaryRenderer: function(value, summaryData, dataIndex) {
//					            return value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
//					        }
//                		},
//                		{
//                			xtype: 'numbercolumn',
//                			dataIndex: 'MONTH8_AMT',
//                			text: '금액',
//                			style: 'text-align:center;',
//                			align: 'end',
//                			minWidth: 100,
//                			format: '0,000',
//                			menuDisabled: true,
////    	                	sortable: false,
//    	                	autoSizeColumn: true,
//    	                	exportRenderer: true,
//					        summaryType: 'sum',
//					        summaryRenderer: function(value, summaryData, dataIndex) {
//					        	return Math.round(value).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
//					        }
//                		}
//                	]
//                },
//                {
//                	xtype: 'gridcolumn',
//                	text: '09월',
//                	style: 'text-align:center;',
//                	align: 'center',
//                	menuDisabled: true,
//                	sortable: false,
//                	columns: [
//                		{
//                			xtype: 'numbercolumn',
//    	                	dataIndex: 'MONTH9_QTY',
//    	                	text: '수량',
//    	                	style: 'text-align:center;',
//    	                	align: 'end',
//    	                	minWidth: 100,
//    	                	format: '0,000',
//    	                	menuDisabled: true,
////    	                	sortable: false,
//    	                	autoSizeColumn: true,
//    	                	exportRenderer: true,
//					        summaryType: 'sum',
//					        summaryRenderer: function(value, summaryData, dataIndex) {
//					            return value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
//					        }
//                		},
//                		{
//                			xtype: 'numbercolumn',
//                			dataIndex: 'MONTH9_AMT',
//                			text: '금액',
//                			style: 'text-align:center;',
//                			align: 'end',
//                			minWidth: 100,
//                			format: '0,000',
//                			menuDisabled: true,
////    	                	sortable: false,
//    	                	autoSizeColumn: true,
//    	                	exportRenderer: true,
//					        summaryType: 'sum',
//					        summaryRenderer: function(value, summaryData, dataIndex) {
//					        	return Math.round(value).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
//					        }
//                		}
//                	]
//                },
//                {
//                	xtype: 'gridcolumn',
//                	text: '10월',
//                	style: 'text-align:center;',
//                	align: 'center',
//                	menuDisabled: true,
//                	sortable: false,
//                	columns: [
//                		{
//                			xtype: 'numbercolumn',
//    	                	dataIndex: 'MONTH10_QTY',
//    	                	text: '수량',
//    	                	style: 'text-align:center;',
//    	                	align: 'end',
//    	                	minWidth: 100,
//    	                	format: '0,000',
//    	                	menuDisabled: true,
////    	                	sortable: false,
//    	                	autoSizeColumn: true,
//    	                	exportRenderer: true,
//					        summaryType: 'sum',
//					        summaryRenderer: function(value, summaryData, dataIndex) {
//					            return value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
//					        }
//                		},
//                		{
//                			xtype: 'numbercolumn',
//                			dataIndex: 'MONTH10_AMT',
//                			text: '금액',
//                			style: 'text-align:center;',
//                			align: 'end',
//                			minWidth: 100,
//                			format: '0,000',
//                			menuDisabled: true,
////    	                	sortable: false,
//    	                	autoSizeColumn: true,
//    	                	exportRenderer: true,
//					        summaryType: 'sum',
//					        summaryRenderer: function(value, summaryData, dataIndex) {
//					        	return Math.round(value).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
//					        }
//                		}
//                	]
//                },
//                {
//                	xtype: 'gridcolumn',
//                	text: '11월',
//                	style: 'text-align:center;',
//                	align: 'center',
//                	menuDisabled: true,
//                	sortable: false,
//                	columns: [
//                		{
//                			xtype: 'numbercolumn',
//    	                	dataIndex: 'MONTH11_QTY',
//    	                	text: '수량',
//    	                	style: 'text-align:center;',
//    	                	align: 'end',
//    	                	minWidth: 100,
//    	                	format: '0,000',
//    	                	menuDisabled: true,
////    	                	sortable: false,
//    	                	autoSizeColumn: true,
//    	                	exportRenderer: true,
//					        summaryType: 'sum',
//					        summaryRenderer: function(value, summaryData, dataIndex) {
//					            return value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
//					        }
//                		},
//                		{
//                			xtype: 'numbercolumn',
//                			dataIndex: 'MONTH11_AMT',
//                			text: '금액',
//                			style: 'text-align:center;',
//                			align: 'end',
//                			minWidth: 100,
//                			format: '0,000',
//                			menuDisabled: true,
////    	                	sortable: false,
//    	                	autoSizeColumn: true,
//    	                	exportRenderer: true,
//					        summaryType: 'sum',
//					        summaryRenderer: function(value, summaryData, dataIndex) {
//					        	return Math.round(value).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
//					        }
//                		}
//                	]
//                },
//                {
//                	xtype: 'gridcolumn',
//                	text: '12월',
//                	style: 'text-align:center;',
//                	align: 'center',
//                	menuDisabled: true,
//                	sortable: false,
//                	columns: [
//                		{
//                			xtype: 'numbercolumn',
//    	                	dataIndex: 'MONTH12_QTY',
//    	                	text: '수량',
//    	                	style: 'text-align:center;',
//    	                	align: 'end',
//    	                	minWidth: 100,
//    	                	format: '0,000',
//    	                	menuDisabled: true,
////    	                	sortable: false,
//    	                	autoSizeColumn: true,
//    	                	exportRenderer: true,
//					        summaryType: 'sum',
//					        summaryRenderer: function(value, summaryData, dataIndex) {
//					            return value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
//					        }
//                		},
//                		{
//                			xtype: 'numbercolumn',
//                			dataIndex: 'MONTH12_AMT',
//                			text: '금액',
//                			style: 'text-align:center;',
//                			align: 'end',
//                			minWidth: 100,
//                			format: '0,000',
//                			menuDisabled: true,
////    	                	sortable: false,
//    	                	autoSizeColumn: true,
//    	                	exportRenderer: true,
//					        summaryType: 'sum',
//					        summaryRenderer: function(value, summaryData, dataIndex) {
//					        	return Math.round(value).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
//					        }
//                		}
//                	]
//                }
            ]
    	},
//    	{
//    		xtype: 'tabpanel',
//    		itemId: 'tabPanel',
//    		flex: 1,
//    		scrollable: true,
//			deferredRender: false,
//    		activeTab: 0,
//    		items: [
//    			{
//    				xtype: 'panel',
//    				title: '거래처별',
//    				layout: {
//    					type: 'vbox',
//    					align: 'stretch'
//    				},
//    				items: [
//    					{
//    	    	            xtype: 'gridpanel',
//    	    	            itemId: 'grid_01',
//    	    	            flex: 1,
//    	    	            bind: {
//    	    					store: '{gridStore_01}'
//    	    				},
//    	    				padding: '10 0 0 0',
//    	    				columnLines: true,
//    	    				viewConfig: {
//    	    					emptyText: '<center>데이터가 없습니다.</center>',
//    	    					stripeRows: false,
//    	    					enableTextSelection: true,
//    	    					listeners: {
//    	    						refresh: function(dataview) {
//    	    							Ext.each(dataview.panel.columns, function(column) {
//    	    								if (column.autoSizeColumn == true) {
//    	    									column.autoSize();
//    	    								}
//    	    							});
//    	    						}
//    	    					}
//    	    				},
//    	    				features: [{
//					            ftype: 'summary',
//					            dock: 'bottom'
//					        }],
//    	    				plugins: [
//    	    					{ ptype: 'gridexporter' }
//    	    				],
//    	    	            columns: [
//    	    	            	{
//    	    	                    xtype: 'rownumberer',
//    	    	                    style: 'text-align:center;',
//    	    	                    align: 'center',
//    	    	                    minWidth: 50,
//    	    	                    menuDisabled: true,
//    	    	                    sortable: false
//    	    	                },
//    	    	                {
//
//    	    	                    xtype: 'gridcolumn',
//    	    	                    dataIndex: 'CUSTOMER_NAME',
//    	    	                    text: '거래처',
//    	    	                    style: 'text-align:center;',
//    	    	                    align: 'left',
//    	    	                    minWidth: 120,
//    	    	                    menuDisabled: true,
////    	    	                    sortable: false,
//    	    	                    autoSizeColumn: true,
//    	    	                    summaryType: 'sum',
//							        summaryRenderer: function(value, summaryData, dataIndex) {
//							        	return '합계';
//							        }
//    	    	                },
//    	    	                {
//    	    	                	xtype: 'gridcolumn',
//    	    	                	text: 'Total',
//    	    	                	style: 'text-align:center;',
//    	    	                	align: 'center',
//    	    	                	menuDisabled: true,
//    	    	                	sortable: false,
//    	    	                	columns: [
//    	    	                		{
//    	    	                			xtype: 'numbercolumn',
//    	    	    	                	dataIndex: 'TOTAL_QTY',
//    	    	    	                	text: '수량',
//    	    	    	                	style: 'text-align:center;',
//    	    	    	                	align: 'end',
//    	    	    	                	minWidth: 100,
//    	    	    	                	format: '0,000',
//    	    	    	                	menuDisabled: true,
////    	    	    	                	sortable: false,
//    	    	    	                	autoSizeColumn: true,
//    	    	    	                	exportRenderer: true,
//        							        summaryType: 'sum',
//        							        summaryRenderer: function(value, summaryData, dataIndex) {
//        							            return value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
//        							        }
//    	    	                		},
//    	    	                		{
//    	    	                			xtype: 'numbercolumn',
//    	    	                			dataIndex: 'TOTAL_AMT',
//    	    	                			text: '금액',
//    	    	                			style: 'text-align:center;',
//    	    	                			align: 'end',
//    	    	                			minWidth: 100,
//    	    	                			format: '0,000',
//    	    	                			menuDisabled: true,
////    	    	    	                	sortable: false,
//    	    	    	                	autoSizeColumn: true,
//    	    	    	                	exportRenderer: true,
//        							        summaryType: 'sum',
//        							        summaryRenderer: function(value, summaryData, dataIndex) {
//        							        	return Math.round(value).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
//        							        }
//    	    	                		}
//    	    	                	]
//    	    	                },
//    	    	                {
//    	    	                	xtype: 'gridcolumn',
//    	    	                	text: '1Q',
//    	    	                	style: 'text-align:center;',
//    	    	                	align: 'center',
//    	    	                	menuDisabled: true,
//    	    	                	sortable: false,
//    	    	                	columns: [
//    	    	                		{
//    	    	                			xtype: 'numbercolumn',
//    	    	    	                	dataIndex: 'Q1_QTY',
//    	    	    	                	text: '수량',
//    	    	    	                	style: 'text-align:center;',
//    	    	    	                	align: 'end',
//    	    	    	                	minWidth: 100,
//    	    	    	                	format: '0,000',
//    	    	    	                	menuDisabled: true,
////    	    	    	                	sortable: false,
//    	    	    	                	autoSizeColumn: true,
//    	    	    	                	exportRenderer: true,
//        							        summaryType: 'sum',
//        							        summaryRenderer: function(value, summaryData, dataIndex) {
//        							            return value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
//        							        }
//    	    	                		},
//    	    	                		{
//    	    	                			xtype: 'numbercolumn',
//    	    	                			dataIndex: 'Q1_AMT',
//    	    	                			text: '금액',
//    	    	                			style: 'text-align:center;',
//    	    	                			align: 'end',
//    	    	                			minWidth: 100,
//    	    	                			format: '0,000',
//    	    	                			menuDisabled: true,
////    	    	    	                	sortable: false,
//    	    	    	                	autoSizeColumn: true,
//    	    	    	                	exportRenderer: true,
//        							        summaryType: 'sum',
//        							        summaryRenderer: function(value, summaryData, dataIndex) {
//        							        	return Math.round(value).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
//        							        }
//    	    	                		}
//    	    	                	]
//    	    	                },
//    	    	                {
//    	    	                	xtype: 'gridcolumn',
//    	    	                	text: '2Q',
//    	    	                	style: 'text-align:center;',
//    	    	                	align: 'center',
//    	    	                	menuDisabled: true,
//    	    	                	sortable: false,
//    	    	                	columns: [
//    	    	                		{
//    	    	                			xtype: 'numbercolumn',
//    	    	    	                	dataIndex: 'Q2_QTY',
//    	    	    	                	text: '수량',
//    	    	    	                	style: 'text-align:center;',
//    	    	    	                	align: 'end',
//    	    	    	                	minWidth: 100,
//    	    	    	                	format: '0,000',
//    	    	    	                	menuDisabled: true,
////    	    	    	                	sortable: false,
//    	    	    	                	autoSizeColumn: true,
//    	    	    	                	exportRenderer: true,
//        							        summaryType: 'sum',
//        							        summaryRenderer: function(value, summaryData, dataIndex) {
//        							            return value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
//        							        }
//    	    	                		},
//    	    	                		{
//    	    	                			xtype: 'numbercolumn',
//    	    	                			dataIndex: 'Q2_AMT',
//    	    	                			text: '금액',
//    	    	                			style: 'text-align:center;',
//    	    	                			align: 'end',
//    	    	                			minWidth: 100,
//    	    	                			format: '0,000',
//    	    	                			menuDisabled: true,
////    	    	    	                	sortable: false,
//    	    	    	                	autoSizeColumn: true,
//    	    	    	                	exportRenderer: true,
//        							        summaryType: 'sum',
//        							        summaryRenderer: function(value, summaryData, dataIndex) {
//        							        	return Math.round(value).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
//        							        }
//    	    	                		}
//    	    	                	]
//    	    	                },
//    	    	                {
//    	    	                	xtype: 'gridcolumn',
//    	    	                	text: '3Q',
//    	    	                	style: 'text-align:center;',
//    	    	                	align: 'center',
//    	    	                	menuDisabled: true,
//    	    	                	sortable: false,
//    	    	                	columns: [
//    	    	                		{
//    	    	                			xtype: 'numbercolumn',
//    	    	    	                	dataIndex: 'Q3_QTY',
//    	    	    	                	text: '수량',
//    	    	    	                	style: 'text-align:center;',
//    	    	    	                	align: 'end',
//    	    	    	                	minWidth: 100,
//    	    	    	                	format: '0,000',
//    	    	    	                	menuDisabled: true,
////    	    	    	                	sortable: false,
//    	    	    	                	autoSizeColumn: true,
//    	    	    	                	exportRenderer: true,
//        							        summaryType: 'sum',
//        							        summaryRenderer: function(value, summaryData, dataIndex) {
//        							            return value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
//        							        }
//    	    	                		},
//    	    	                		{
//    	    	                			xtype: 'numbercolumn',
//    	    	                			dataIndex: 'Q3_AMT',
//    	    	                			text: '금액',
//    	    	                			style: 'text-align:center;',
//    	    	                			align: 'end',
//    	    	                			minWidth: 100,
//    	    	                			format: '0,000',
//    	    	                			menuDisabled: true,
////    	    	    	                	sortable: false,
//    	    	    	                	autoSizeColumn: true,
//    	    	    	                	exportRenderer: true,
//        							        summaryType: 'sum',
//        							        summaryRenderer: function(value, summaryData, dataIndex) {
//        							        	return Math.round(value).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
//        							        }
//    	    	                		}
//    	    	                	]
//    	    	                },
//    	    	                {
//    	    	                	xtype: 'gridcolumn',
//    	    	                	text: '4Q',
//    	    	                	style: 'text-align:center;',
//    	    	                	align: 'center',
//    	    	                	menuDisabled: true,
//    	    	                	sortable: false,
//    	    	                	columns: [
//    	    	                		{
//    	    	                			xtype: 'numbercolumn',
//    	    	    	                	dataIndex: 'Q4_QTY',
//    	    	    	                	text: '수량',
//    	    	    	                	style: 'text-align:center;',
//    	    	    	                	align: 'end',
//    	    	    	                	minWidth: 100,
//    	    	    	                	format: '0,000',
//    	    	    	                	menuDisabled: true,
////    	    	    	                	sortable: false,
//    	    	    	                	autoSizeColumn: true,
//    	    	    	                	exportRenderer: true,
//        							        summaryType: 'sum',
//        							        summaryRenderer: function(value, summaryData, dataIndex) {
//        							            return value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
//        							        }
//    	    	                		},
//    	    	                		{
//    	    	                			xtype: 'numbercolumn',
//    	    	                			dataIndex: 'Q4_AMT',
//    	    	                			text: '금액',
//    	    	                			style: 'text-align:center;',
//    	    	                			align: 'end',
//    	    	                			minWidth: 100,
//    	    	                			format: '0,000',
//    	    	                			menuDisabled: true,
////    	    	    	                	sortable: false,
//    	    	    	                	autoSizeColumn: true,
//    	    	    	                	exportRenderer: true,
//        							        summaryType: 'sum',
//        							        summaryRenderer: function(value, summaryData, dataIndex) {
//        							        	return Math.round(value).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
//        							        }
//    	    	                		}
//    	    	                	]
//    	    	                },
//    	    	                {
//    	    	                	xtype: 'gridcolumn',
//    	    	                	text: '01월',
//    	    	                	style: 'text-align:center;',
//    	    	                	align: 'center',
//    	    	                	menuDisabled: true,
//    	    	                	sortable: false,
//    	    	                	columns: [
//    	    	                		{
//    	    	                			xtype: 'numbercolumn',
//    	    	    	                	dataIndex: 'MONTH1_QTY',
//    	    	    	                	text: '수량',
//    	    	    	                	style: 'text-align:center;',
//    	    	    	                	align: 'end',
//    	    	    	                	minWidth: 100,
//    	    	    	                	format: '0,000',
//    	    	    	                	menuDisabled: true,
////    	    	    	                	sortable: false,
//    	    	    	                	autoSizeColumn: true,
//    	    	    	                	exportRenderer: true,
//        							        summaryType: 'sum',
//        							        summaryRenderer: function(value, summaryData, dataIndex) {
//        							            return value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
//        							        }
//    	    	                		},
//    	    	                		{
//    	    	                			xtype: 'numbercolumn',
//    	    	                			dataIndex: 'MONTH1_AMT',
//    	    	                			text: '금액',
//    	    	                			style: 'text-align:center;',
//    	    	                			align: 'end',
//    	    	                			minWidth: 100,
//    	    	                			format: '0,000',
//    	    	                			menuDisabled: true,
////    	    	    	                	sortable: false,
//    	    	    	                	autoSizeColumn: true,
//    	    	    	                	exportRenderer: true,
//        							        summaryType: 'sum',
//        							        summaryRenderer: function(value, summaryData, dataIndex) {
//        							        	return Math.round(value).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
//        							        }
//    	    	                		}
//    	    	                	]
//    	    	                },
//    	    	                {
//    	    	                	xtype: 'gridcolumn',
//    	    	                	text: '02월',
//    	    	                	style: 'text-align:center;',
//    	    	                	align: 'center',
//    	    	                	menuDisabled: true,
//    	    	                	sortable: false,
//    	    	                	columns: [
//    	    	                		{
//    	    	                			xtype: 'numbercolumn',
//    	    	    	                	dataIndex: 'MONTH2_QTY',
//    	    	    	                	text: '수량',
//    	    	    	                	style: 'text-align:center;',
//    	    	    	                	align: 'end',
//    	    	    	                	minWidth: 100,
//    	    	    	                	format: '0,000',
//    	    	    	                	menuDisabled: true,
////    	    	    	                	sortable: false,
//    	    	    	                	autoSizeColumn: true,
//    	    	    	                	exportRenderer: true,
//        							        summaryType: 'sum',
//        							        summaryRenderer: function(value, summaryData, dataIndex) {
//        							            return value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
//        							        }
//    	    	                		},
//    	    	                		{
//    	    	                			xtype: 'numbercolumn',
//    	    	                			dataIndex: 'MONTH2_AMT',
//    	    	                			text: '금액',
//    	    	                			style: 'text-align:center;',
//    	    	                			align: 'end',
//    	    	                			minWidth: 100,
//    	    	                			format: '0,000',
//    	    	                			menuDisabled: true,
////    	    	    	                	sortable: false,
//    	    	    	                	autoSizeColumn: true,
//    	    	    	                	exportRenderer: true,
//        							        summaryType: 'sum',
//        							        summaryRenderer: function(value, summaryData, dataIndex) {
//        							        	return Math.round(value).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
//        							        }
//    	    	                		}
//    	    	                	]
//    	    	                },
//    	    	                {
//    	    	                	xtype: 'gridcolumn',
//    	    	                	text: '03월',
//    	    	                	style: 'text-align:center;',
//    	    	                	align: 'center',
//    	    	                	menuDisabled: true,
//    	    	                	sortable: false,
//    	    	                	columns: [
//    	    	                		{
//    	    	                			xtype: 'numbercolumn',
//    	    	    	                	dataIndex: 'MONTH3_QTY',
//    	    	    	                	text: '수량',
//    	    	    	                	style: 'text-align:center;',
//    	    	    	                	align: 'end',
//    	    	    	                	minWidth: 100,
//    	    	    	                	format: '0,000',
//    	    	    	                	menuDisabled: true,
////    	    	    	                	sortable: false,
//    	    	    	                	autoSizeColumn: true,
//    	    	    	                	exportRenderer: true,
//        							        summaryType: 'sum',
//        							        summaryRenderer: function(value, summaryData, dataIndex) {
//        							            return value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
//        							        }
//    	    	                		},
//    	    	                		{
//    	    	                			xtype: 'numbercolumn',
//    	    	                			dataIndex: 'MONTH3_AMT',
//    	    	                			text: '금액',
//    	    	                			style: 'text-align:center;',
//    	    	                			align: 'end',
//    	    	                			minWidth: 100,
//    	    	                			format: '0,000',
//    	    	                			menuDisabled: true,
////    	    	    	                	sortable: false,
//    	    	    	                	autoSizeColumn: true,
//    	    	    	                	exportRenderer: true,
//        							        summaryType: 'sum',
//        							        summaryRenderer: function(value, summaryData, dataIndex) {
//        							        	return Math.round(value).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
//        							        }
//    	    	                		}
//    	    	                	]
//    	    	                },
//    	    	                {
//    	    	                	xtype: 'gridcolumn',
//    	    	                	text: '4월',
//    	    	                	style: 'text-align:center;',
//    	    	                	align: 'center',
//    	    	                	menuDisabled: true,
//    	    	                	sortable: false,
//    	    	                	columns: [
//    	    	                		{
//    	    	                			xtype: 'numbercolumn',
//    	    	    	                	dataIndex: 'MONTH4_QTY',
//    	    	    	                	text: '수량',
//    	    	    	                	style: 'text-align:center;',
//    	    	    	                	align: 'end',
//    	    	    	                	minWidth: 100,
//    	    	    	                	format: '0,000',
//    	    	    	                	menuDisabled: true,
////    	    	    	                	sortable: false,
//    	    	    	                	autoSizeColumn: true,
//    	    	    	                	exportRenderer: true,
//        							        summaryType: 'sum',
//        							        summaryRenderer: function(value, summaryData, dataIndex) {
//        							            return value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
//        							        }
//    	    	                		},
//    	    	                		{
//    	    	                			xtype: 'numbercolumn',
//    	    	                			dataIndex: 'MONTH4_AMT',
//    	    	                			text: '금액',
//    	    	                			style: 'text-align:center;',
//    	    	                			align: 'end',
//    	    	                			minWidth: 100,
//    	    	                			format: '0,000',
//    	    	                			menuDisabled: true,
////    	    	    	                	sortable: false,
//    	    	    	                	autoSizeColumn: true,
//    	    	    	                	exportRenderer: true,
//        							        summaryType: 'sum',
//        							        summaryRenderer: function(value, summaryData, dataIndex) {
//        							        	return Math.round(value).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
//        							        }
//    	    	                		}
//    	    	                	]
//    	    	                },
//    	    	                {
//    	    	                	xtype: 'gridcolumn',
//    	    	                	text: '05월',
//    	    	                	style: 'text-align:center;',
//    	    	                	align: 'center',
//    	    	                	menuDisabled: true,
//    	    	                	sortable: false,
//    	    	                	columns: [
//    	    	                		{
//    	    	                			xtype: 'numbercolumn',
//    	    	    	                	dataIndex: 'MONTH5_QTY',
//    	    	    	                	text: '수량',
//    	    	    	                	style: 'text-align:center;',
//    	    	    	                	align: 'end',
//    	    	    	                	minWidth: 100,
//    	    	    	                	format: '0,000',
//    	    	    	                	menuDisabled: true,
////    	    	    	                	sortable: false,
//    	    	    	                	autoSizeColumn: true,
//    	    	    	                	exportRenderer: true,
//        							        summaryType: 'sum',
//        							        summaryRenderer: function(value, summaryData, dataIndex) {
//        							            return value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
//        							        }
//    	    	                		},
//    	    	                		{
//    	    	                			xtype: 'numbercolumn',
//    	    	                			dataIndex: 'MONTH5_AMT',
//    	    	                			text: '금액',
//    	    	                			style: 'text-align:center;',
//    	    	                			align: 'end',
//    	    	                			minWidth: 100,
//    	    	                			format: '0,000',
//    	    	                			menuDisabled: true,
////    	    	    	                	sortable: false,
//    	    	    	                	autoSizeColumn: true,
//    	    	    	                	exportRenderer: true,
//        							        summaryType: 'sum',
//        							        summaryRenderer: function(value, summaryData, dataIndex) {
//        							        	return Math.round(value).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
//        							        }
//    	    	                		}
//    	    	                	]
//    	    	                },
//    	    	                {
//    	    	                	xtype: 'gridcolumn',
//    	    	                	text: '06월',
//    	    	                	style: 'text-align:center;',
//    	    	                	align: 'center',
//    	    	                	menuDisabled: true,
//    	    	                	sortable: false,
//    	    	                	columns: [
//    	    	                		{
//    	    	                			xtype: 'numbercolumn',
//    	    	    	                	dataIndex: 'MONTH6_QTY',
//    	    	    	                	text: '수량',
//    	    	    	                	style: 'text-align:center;',
//    	    	    	                	align: 'end',
//    	    	    	                	minWidth: 100,
//    	    	    	                	format: '0,000',
//    	    	    	                	menuDisabled: true,
////    	    	    	                	sortable: false,
//    	    	    	                	autoSizeColumn: true,
//    	    	    	                	exportRenderer: true,
//        							        summaryType: 'sum',
//        							        summaryRenderer: function(value, summaryData, dataIndex) {
//        							            return value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
//        							        }
//    	    	                		},
//    	    	                		{
//    	    	                			xtype: 'numbercolumn',
//    	    	                			dataIndex: 'MONTH6_AMT',
//    	    	                			text: '금액',
//    	    	                			style: 'text-align:center;',
//    	    	                			align: 'end',
//    	    	                			minWidth: 100,
//    	    	                			format: '0,000',
//    	    	                			menuDisabled: true,
////    	    	    	                	sortable: false,
//    	    	    	                	autoSizeColumn: true,
//    	    	    	                	exportRenderer: true,
//        							        summaryType: 'sum',
//        							        summaryRenderer: function(value, summaryData, dataIndex) {
//        							        	return Math.round(value).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
//        							        }
//    	    	                		}
//    	    	                	]
//    	    	                },
//    	    	                {
//    	    	                	xtype: 'gridcolumn',
//    	    	                	text: '07월',
//    	    	                	style: 'text-align:center;',
//    	    	                	align: 'center',
//    	    	                	menuDisabled: true,
//    	    	                	sortable: false,
//    	    	                	columns: [
//    	    	                		{
//    	    	                			xtype: 'numbercolumn',
//    	    	    	                	dataIndex: 'MONTH7_QTY',
//    	    	    	                	text: '수량',
//    	    	    	                	style: 'text-align:center;',
//    	    	    	                	align: 'end',
//    	    	    	                	minWidth: 100,
//    	    	    	                	format: '0,000',
//    	    	    	                	menuDisabled: true,
////    	    	    	                	sortable: false,
//    	    	    	                	autoSizeColumn: true,
//    	    	    	                	exportRenderer: true,
//        							        summaryType: 'sum',
//        							        summaryRenderer: function(value, summaryData, dataIndex) {
//        							            return value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
//        							        }
//    	    	                		},
//    	    	                		{
//    	    	                			xtype: 'numbercolumn',
//    	    	                			dataIndex: 'MONTH7_AMT',
//    	    	                			text: '금액',
//    	    	                			style: 'text-align:center;',
//    	    	                			align: 'end',
//    	    	                			minWidth: 100,
//    	    	                			format: '0,000',
//    	    	                			menuDisabled: true,
////    	    	    	                	sortable: false,
//    	    	    	                	autoSizeColumn: true,
//    	    	    	                	exportRenderer: true,
//        							        summaryType: 'sum',
//        							        summaryRenderer: function(value, summaryData, dataIndex) {
//        							        	return Math.round(value).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
//        							        }
//    	    	                		}
//    	    	                	]
//    	    	                },
//    	    	                {
//    	    	                	xtype: 'gridcolumn',
//    	    	                	text: '08월',
//    	    	                	style: 'text-align:center;',
//    	    	                	align: 'center',
//    	    	                	menuDisabled: true,
//    	    	                	sortable: false,
//    	    	                	columns: [
//    	    	                		{
//    	    	                			xtype: 'numbercolumn',
//    	    	    	                	dataIndex: 'MONTH8_QTY',
//    	    	    	                	text: '수량',
//    	    	    	                	style: 'text-align:center;',
//    	    	    	                	align: 'end',
//    	    	    	                	minWidth: 100,
//    	    	    	                	format: '0,000',
//    	    	    	                	menuDisabled: true,
////    	    	    	                	sortable: false,
//    	    	    	                	autoSizeColumn: true,
//    	    	    	                	exportRenderer: true,
//        							        summaryType: 'sum',
//        							        summaryRenderer: function(value, summaryData, dataIndex) {
//        							            return value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
//        							        }
//    	    	                		},
//    	    	                		{
//    	    	                			xtype: 'numbercolumn',
//    	    	                			dataIndex: 'MONTH8_AMT',
//    	    	                			text: '금액',
//    	    	                			style: 'text-align:center;',
//    	    	                			align: 'end',
//    	    	                			minWidth: 100,
//    	    	                			format: '0,000',
//    	    	                			menuDisabled: true,
////    	    	    	                	sortable: false,
//    	    	    	                	autoSizeColumn: true,
//    	    	    	                	exportRenderer: true,
//        							        summaryType: 'sum',
//        							        summaryRenderer: function(value, summaryData, dataIndex) {
//        							        	return Math.round(value).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
//        							        }
//    	    	                		}
//    	    	                	]
//    	    	                },
//    	    	                {
//    	    	                	xtype: 'gridcolumn',
//    	    	                	text: '09월',
//    	    	                	style: 'text-align:center;',
//    	    	                	align: 'center',
//    	    	                	menuDisabled: true,
//    	    	                	sortable: false,
//    	    	                	columns: [
//    	    	                		{
//    	    	                			xtype: 'numbercolumn',
//    	    	    	                	dataIndex: 'MONTH9_QTY',
//    	    	    	                	text: '수량',
//    	    	    	                	style: 'text-align:center;',
//    	    	    	                	align: 'end',
//    	    	    	                	minWidth: 100,
//    	    	    	                	format: '0,000',
//    	    	    	                	menuDisabled: true,
////    	    	    	                	sortable: false,
//    	    	    	                	autoSizeColumn: true,
//    	    	    	                	exportRenderer: true,
//        							        summaryType: 'sum',
//        							        summaryRenderer: function(value, summaryData, dataIndex) {
//        							            return value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
//        							        }
//    	    	                		},
//    	    	                		{
//    	    	                			xtype: 'numbercolumn',
//    	    	                			dataIndex: 'MONTH9_AMT',
//    	    	                			text: '금액',
//    	    	                			style: 'text-align:center;',
//    	    	                			align: 'end',
//    	    	                			minWidth: 100,
//    	    	                			format: '0,000',
//    	    	                			menuDisabled: true,
////    	    	    	                	sortable: false,
//    	    	    	                	autoSizeColumn: true,
//    	    	    	                	exportRenderer: true,
//        							        summaryType: 'sum',
//        							        summaryRenderer: function(value, summaryData, dataIndex) {
//        							        	return Math.round(value).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
//        							        }
//    	    	                		}
//    	    	                	]
//    	    	                },
//    	    	                {
//    	    	                	xtype: 'gridcolumn',
//    	    	                	text: '10월',
//    	    	                	style: 'text-align:center;',
//    	    	                	align: 'center',
//    	    	                	menuDisabled: true,
//    	    	                	sortable: false,
//    	    	                	columns: [
//    	    	                		{
//    	    	                			xtype: 'numbercolumn',
//    	    	    	                	dataIndex: 'MONTH10_QTY',
//    	    	    	                	text: '수량',
//    	    	    	                	style: 'text-align:center;',
//    	    	    	                	align: 'end',
//    	    	    	                	minWidth: 100,
//    	    	    	                	format: '0,000',
//    	    	    	                	menuDisabled: true,
////    	    	    	                	sortable: false,
//    	    	    	                	autoSizeColumn: true,
//    	    	    	                	exportRenderer: true,
//        							        summaryType: 'sum',
//        							        summaryRenderer: function(value, summaryData, dataIndex) {
//        							            return value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
//        							        }
//    	    	                		},
//    	    	                		{
//    	    	                			xtype: 'numbercolumn',
//    	    	                			dataIndex: 'MONTH10_AMT',
//    	    	                			text: '금액',
//    	    	                			style: 'text-align:center;',
//    	    	                			align: 'end',
//    	    	                			minWidth: 100,
//    	    	                			format: '0,000',
//    	    	                			menuDisabled: true,
////    	    	    	                	sortable: false,
//    	    	    	                	autoSizeColumn: true,
//    	    	    	                	exportRenderer: true,
//        							        summaryType: 'sum',
//        							        summaryRenderer: function(value, summaryData, dataIndex) {
//        							        	return Math.round(value).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
//        							        }
//    	    	                		}
//    	    	                	]
//    	    	                },
//    	    	                {
//    	    	                	xtype: 'gridcolumn',
//    	    	                	text: '11월',
//    	    	                	style: 'text-align:center;',
//    	    	                	align: 'center',
//    	    	                	menuDisabled: true,
//    	    	                	sortable: false,
//    	    	                	columns: [
//    	    	                		{
//    	    	                			xtype: 'numbercolumn',
//    	    	    	                	dataIndex: 'MONTH11_QTY',
//    	    	    	                	text: '수량',
//    	    	    	                	style: 'text-align:center;',
//    	    	    	                	align: 'end',
//    	    	    	                	minWidth: 100,
//    	    	    	                	format: '0,000',
//    	    	    	                	menuDisabled: true,
////    	    	    	                	sortable: false,
//    	    	    	                	autoSizeColumn: true,
//    	    	    	                	exportRenderer: true,
//        							        summaryType: 'sum',
//        							        summaryRenderer: function(value, summaryData, dataIndex) {
//        							            return value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
//        							        }
//    	    	                		},
//    	    	                		{
//    	    	                			xtype: 'numbercolumn',
//    	    	                			dataIndex: 'MONTH11_AMT',
//    	    	                			text: '금액',
//    	    	                			style: 'text-align:center;',
//    	    	                			align: 'end',
//    	    	                			minWidth: 100,
//    	    	                			format: '0,000',
//    	    	                			menuDisabled: true,
////    	    	    	                	sortable: false,
//    	    	    	                	autoSizeColumn: true,
//    	    	    	                	exportRenderer: true,
//        							        summaryType: 'sum',
//        							        summaryRenderer: function(value, summaryData, dataIndex) {
//        							        	return Math.round(value).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
//        							        }
//    	    	                		}
//    	    	                	]
//    	    	                },
//    	    	                {
//    	    	                	xtype: 'gridcolumn',
//    	    	                	text: '12월',
//    	    	                	style: 'text-align:center;',
//    	    	                	align: 'center',
//    	    	                	menuDisabled: true,
//    	    	                	sortable: false,
//    	    	                	columns: [
//    	    	                		{
//    	    	                			xtype: 'numbercolumn',
//    	    	    	                	dataIndex: 'MONTH12_QTY',
//    	    	    	                	text: '수량',
//    	    	    	                	style: 'text-align:center;',
//    	    	    	                	align: 'end',
//    	    	    	                	minWidth: 100,
//    	    	    	                	format: '0,000',
//    	    	    	                	menuDisabled: true,
////    	    	    	                	sortable: false,
//    	    	    	                	autoSizeColumn: true,
//    	    	    	                	exportRenderer: true,
//        							        summaryType: 'sum',
//        							        summaryRenderer: function(value, summaryData, dataIndex) {
//        							            return value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
//        							        }
//    	    	                		},
//    	    	                		{
//    	    	                			xtype: 'numbercolumn',
//    	    	                			dataIndex: 'MONTH12_AMT',
//    	    	                			text: '금액',
//    	    	                			style: 'text-align:center;',
//    	    	                			align: 'end',
//    	    	                			minWidth: 100,
//    	    	                			format: '0,000',
//    	    	                			menuDisabled: true,
////    	    	    	                	sortable: false,
//    	    	    	                	autoSizeColumn: true,
//    	    	    	                	exportRenderer: true,
//        							        summaryType: 'sum',
//        							        summaryRenderer: function(value, summaryData, dataIndex) {
//        							        	return Math.round(value).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
//        							        }
//    	    	                		}
//    	    	                	]
//    	    	                }
//    	    	            ]
//    	    	        }
//    				]
//    			},
//    			{
//    				xtype: 'panel',
//    				title: '품목별',
//    				layout: {
//    					type: 'vbox',
//    					align: 'stretch'
//    				},
//    				items: [
//    					{
//    	    	            xtype: 'gridpanel',
//    	    	            itemId: 'grid_02',
//    	    	            flex: 1,
//    	    	            bind: {
//    	    					store: '{gridStore_02}'
//    	    				},
//    	    				padding: '10 0 0 0',
//    	    				columnLines: true,
//    	    				viewConfig: {
//    	    					emptyText: '<center>데이터가 없습니다.</center>',
//    	    					stripeRows: false,
//    	    					enableTextSelection: true,
//    	    					listeners: {
//    	    						refresh: function(dataview) {
//    	    							Ext.each(dataview.panel.columns, function(column) {
//    	    								if (column.autoSizeColumn == true) {
//    	    									column.autoSize();
//    	    								}
//    	    							});
//    	    						}
//    	    					}
//    	    				},
//					        features: [{
//					            ftype: 'summary',
//					            dock: 'bottom'
//					        }],
//    	    				plugins: [
//    	    					{ ptype: 'gridexporter' }
//    	    				],
//    	    	            columns: [
//    	    	            	{
//    	    	                    xtype: 'rownumberer',
//    	    	                    style: 'text-align:center;',
//    	    	                    align: 'center',
//    	    	                    minWidth: 50,
//    	    	                    menuDisabled: true,
//    	    	                    sortable: false
//    	    	                },
//    	    	                {
//
//    	    	                    xtype: 'gridcolumn',
//    	    	                    dataIndex: 'SEARCH_ITEM_NAME',
//    	    	                    text: '품목명',
//    	    	                    style: 'text-align:center;',
//    	    	                    align: 'left',
//    	    	                    minWidth: 120,
//    	    	                    menuDisabled: true,
////    	    	                    sortable: false,
//    	    	                    autoSizeColumn: true,
//    	    	                    summaryType: 'sum',
//							        summaryRenderer: function(value, summaryData, dataIndex) {
//							        	return '합계';
//							        }
//    	    	                },
//    	    	                {
//    	    	                	xtype: 'gridcolumn',
//    	    	                	text: 'Total',
//    	    	                	style: 'text-align:center;',
//    	    	                	align: 'center',
//    	    	                	menuDisabled: true,
//    	    	                	sortable: false,
//    	    	                	columns: [
//    	    	                		{
//    	    	                			xtype: 'numbercolumn',
//    	    	    	                	dataIndex: 'TOTAL_QTY',
//    	    	    	                	text: '수량',
//    	    	    	                	style: 'text-align:center;',
//    	    	    	                	align: 'end',
//    	    	    	                	minWidth: 100,
//    	    	    	                	format: '0,000',
//    	    	    	                	menuDisabled: true,
////    	    	    	                	sortable: false,
//    	    	    	                	autoSizeColumn: true,
//    	    	    	                	exportRenderer: true,
//        							        summaryType: 'sum',
//        							        summaryRenderer: function(value, summaryData, dataIndex) {
//        							            return value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
//        							        }
//    	    	                		},
//    	    	                		{
//    	    	                			xtype: 'numbercolumn',
//    	    	                			dataIndex: 'TOTAL_AMT',
//    	    	                			text: '금액',
//    	    	                			style: 'text-align:center;',
//    	    	                			align: 'end',
//    	    	                			minWidth: 100,
//    	    	                			format: '0,000',
//    	    	                			menuDisabled: true,
////    	    	    	                	sortable: false,
//    	    	    	                	autoSizeColumn: true,
//    	    	    	                	exportRenderer: true,
//        							        summaryType: 'sum',
//        							        summaryRenderer: function(value, summaryData, dataIndex) {
//        							        	return Math.round(value).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
//        							        }
//    	    	                		}
//    	    	                	]
//    	    	                },
//    	    	                {
//    	    	                	xtype: 'gridcolumn',
//    	    	                	text: '1Q',
//    	    	                	style: 'text-align:center;',
//    	    	                	align: 'center',
//    	    	                	menuDisabled: true,
//    	    	                	sortable: false,
//    	    	                	columns: [
//    	    	                		{
//    	    	                			xtype: 'numbercolumn',
//    	    	    	                	dataIndex: 'Q1_QTY',
//    	    	    	                	text: '수량',
//    	    	    	                	style: 'text-align:center;',
//    	    	    	                	align: 'end',
//    	    	    	                	minWidth: 100,
//    	    	    	                	format: '0,000',
//    	    	    	                	menuDisabled: true,
////    	    	    	                	sortable: false,
//    	    	    	                	autoSizeColumn: true,
//    	    	    	                	exportRenderer: true,
//        							        summaryType: 'sum',
//        							        summaryRenderer: function(value, summaryData, dataIndex) {
//        							            return value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
//        							        }
//    	    	                		},
//    	    	                		{
//    	    	                			xtype: 'numbercolumn',
//    	    	                			dataIndex: 'Q1_AMT',
//    	    	                			text: '금액',
//    	    	                			style: 'text-align:center;',
//    	    	                			align: 'end',
//    	    	                			minWidth: 100,
//    	    	                			format: '0,000',
//    	    	                			menuDisabled: true,
////    	    	    	                	sortable: false,
//    	    	    	                	autoSizeColumn: true,
//    	    	    	                	exportRenderer: true,
//        							        summaryType: 'sum',
//        							        summaryRenderer: function(value, summaryData, dataIndex) {
//        							        	return Math.round(value).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
//        							        }
//    	    	                		}
//    	    	                	]
//    	    	                },
//    	    	                {
//    	    	                	xtype: 'gridcolumn',
//    	    	                	text: '2Q',
//    	    	                	style: 'text-align:center;',
//    	    	                	align: 'center',
//    	    	                	menuDisabled: true,
//    	    	                	sortable: false,
//    	    	                	columns: [
//    	    	                		{
//    	    	                			xtype: 'numbercolumn',
//    	    	    	                	dataIndex: 'Q2_QTY',
//    	    	    	                	text: '수량',
//    	    	    	                	style: 'text-align:center;',
//    	    	    	                	align: 'end',
//    	    	    	                	minWidth: 100,
//    	    	    	                	format: '0,000',
//    	    	    	                	menuDisabled: true,
////    	    	    	                	sortable: false,
//    	    	    	                	autoSizeColumn: true,
//    	    	    	                	exportRenderer: true,
//        							        summaryType: 'sum',
//        							        summaryRenderer: function(value, summaryData, dataIndex) {
//        							            return value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
//        							        }
//    	    	                		},
//    	    	                		{
//    	    	                			xtype: 'numbercolumn',
//    	    	                			dataIndex: 'Q2_AMT',
//    	    	                			text: '금액',
//    	    	                			style: 'text-align:center;',
//    	    	                			align: 'end',
//    	    	                			minWidth: 100,
//    	    	                			format: '0,000',
//    	    	                			menuDisabled: true,
////    	    	    	                	sortable: false,
//    	    	    	                	autoSizeColumn: true,
//    	    	    	                	exportRenderer: true,
//        							        summaryType: 'sum',
//        							        summaryRenderer: function(value, summaryData, dataIndex) {
//        							        	return Math.round(value).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
//        							        }
//    	    	                		}
//    	    	                	]
//    	    	                },
//    	    	                {
//    	    	                	xtype: 'gridcolumn',
//    	    	                	text: '3Q',
//    	    	                	style: 'text-align:center;',
//    	    	                	align: 'center',
//    	    	                	menuDisabled: true,
//    	    	                	sortable: false,
//    	    	                	columns: [
//    	    	                		{
//    	    	                			xtype: 'numbercolumn',
//    	    	    	                	dataIndex: 'Q3_QTY',
//    	    	    	                	text: '수량',
//    	    	    	                	style: 'text-align:center;',
//    	    	    	                	align: 'end',
//    	    	    	                	minWidth: 100,
//    	    	    	                	format: '0,000',
//    	    	    	                	menuDisabled: true,
////    	    	    	                	sortable: false,
//    	    	    	                	autoSizeColumn: true,
//    	    	    	                	exportRenderer: true,
//        							        summaryType: 'sum',
//        							        summaryRenderer: function(value, summaryData, dataIndex) {
//        							            return value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
//        							        }
//    	    	                		},
//    	    	                		{
//    	    	                			xtype: 'numbercolumn',
//    	    	                			dataIndex: 'Q3_AMT',
//    	    	                			text: '금액',
//    	    	                			style: 'text-align:center;',
//    	    	                			align: 'end',
//    	    	                			minWidth: 100,
//    	    	                			format: '0,000',
//    	    	                			menuDisabled: true,
////    	    	    	                	sortable: false,
//    	    	    	                	autoSizeColumn: true,
//    	    	    	                	exportRenderer: true,
//        							        summaryType: 'sum',
//        							        summaryRenderer: function(value, summaryData, dataIndex) {
//        							        	return Math.round(value).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
//        							        }
//    	    	                		}
//    	    	                	]
//    	    	                },
//    	    	                {
//    	    	                	xtype: 'gridcolumn',
//    	    	                	text: '4Q',
//    	    	                	style: 'text-align:center;',
//    	    	                	align: 'center',
//    	    	                	menuDisabled: true,
//    	    	                	sortable: false,
//    	    	                	columns: [
//    	    	                		{
//    	    	                			xtype: 'numbercolumn',
//    	    	    	                	dataIndex: 'Q4_QTY',
//    	    	    	                	text: '수량',
//    	    	    	                	style: 'text-align:center;',
//    	    	    	                	align: 'end',
//    	    	    	                	minWidth: 100,
//    	    	    	                	format: '0,000',
//    	    	    	                	menuDisabled: true,
////    	    	    	                	sortable: false,
//    	    	    	                	autoSizeColumn: true,
//    	    	    	                	exportRenderer: true,
//        							        summaryType: 'sum',
//        							        summaryRenderer: function(value, summaryData, dataIndex) {
//        							            return value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
//        							        }
//    	    	                		},
//    	    	                		{
//    	    	                			xtype: 'numbercolumn',
//    	    	                			dataIndex: 'Q4_AMT',
//    	    	                			text: '금액',
//    	    	                			style: 'text-align:center;',
//    	    	                			align: 'end',
//    	    	                			minWidth: 100,
//    	    	                			format: '0,000',
//    	    	                			menuDisabled: true,
////    	    	    	                	sortable: false,
//    	    	    	                	autoSizeColumn: true,
//    	    	    	                	exportRenderer: true,
//        							        summaryType: 'sum',
//        							        summaryRenderer: function(value, summaryData, dataIndex) {
//        							        	return Math.round(value).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
//        							        }
//    	    	                		}
//    	    	                	]
//    	    	                },
//    	    	                {
//    	    	                	xtype: 'gridcolumn',
//    	    	                	text: '01월',
//    	    	                	style: 'text-align:center;',
//    	    	                	align: 'center',
//    	    	                	menuDisabled: true,
//    	    	                	sortable: false,
//    	    	                	columns: [
//    	    	                		{
//    	    	                			xtype: 'numbercolumn',
//    	    	    	                	dataIndex: 'MONTH1_QTY',
//    	    	    	                	text: '수량',
//    	    	    	                	style: 'text-align:center;',
//    	    	    	                	align: 'end',
//    	    	    	                	minWidth: 100,
//    	    	    	                	format: '0,000',
//    	    	    	                	menuDisabled: true,
////    	    	    	                	sortable: false,
//    	    	    	                	autoSizeColumn: true,
//    	    	    	                	exportRenderer: true,
//        							        summaryType: 'sum',
//        							        summaryRenderer: function(value, summaryData, dataIndex) {
//        							            return value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
//        							        }
//    	    	                		},
//    	    	                		{
//    	    	                			xtype: 'numbercolumn',
//    	    	                			dataIndex: 'MONTH1_AMT',
//    	    	                			text: '금액',
//    	    	                			style: 'text-align:center;',
//    	    	                			align: 'end',
//    	    	                			minWidth: 100,
//    	    	                			format: '0,000',
//    	    	                			menuDisabled: true,
////    	    	    	                	sortable: false,
//    	    	    	                	autoSizeColumn: true,
//    	    	    	                	exportRenderer: true,
//        							        summaryType: 'sum',
//        							        summaryRenderer: function(value, summaryData, dataIndex) {
//        							        	return Math.round(value).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
//        							        }
//    	    	                		}
//    	    	                	]
//    	    	                },
//    	    	                {
//    	    	                	xtype: 'gridcolumn',
//    	    	                	text: '02월',
//    	    	                	style: 'text-align:center;',
//    	    	                	align: 'center',
//    	    	                	menuDisabled: true,
//    	    	                	sortable: false,
//    	    	                	columns: [
//    	    	                		{
//    	    	                			xtype: 'numbercolumn',
//    	    	    	                	dataIndex: 'MONTH2_QTY',
//    	    	    	                	text: '수량',
//    	    	    	                	style: 'text-align:center;',
//    	    	    	                	align: 'end',
//    	    	    	                	minWidth: 100,
//    	    	    	                	format: '0,000',
//    	    	    	                	menuDisabled: true,
////    	    	    	                	sortable: false,
//    	    	    	                	autoSizeColumn: true,
//    	    	    	                	exportRenderer: true,
//        							        summaryType: 'sum',
//        							        summaryRenderer: function(value, summaryData, dataIndex) {
//        							            return value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
//        							        }
//    	    	                		},
//    	    	                		{
//    	    	                			xtype: 'numbercolumn',
//    	    	                			dataIndex: 'MONTH2_AMT',
//    	    	                			text: '금액',
//    	    	                			style: 'text-align:center;',
//    	    	                			align: 'end',
//    	    	                			minWidth: 100,
//    	    	                			format: '0,000',
//    	    	                			menuDisabled: true,
////    	    	    	                	sortable: false,
//    	    	    	                	autoSizeColumn: true,
//    	    	    	                	exportRenderer: true,
//        							        summaryType: 'sum',
//        							        summaryRenderer: function(value, summaryData, dataIndex) {
//        							        	return Math.round(value).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
//        							        }
//    	    	                		}
//    	    	                	]
//    	    	                },
//    	    	                {
//    	    	                	xtype: 'gridcolumn',
//    	    	                	text: '03월',
//    	    	                	style: 'text-align:center;',
//    	    	                	align: 'center',
//    	    	                	menuDisabled: true,
//    	    	                	sortable: false,
//    	    	                	columns: [
//    	    	                		{
//    	    	                			xtype: 'numbercolumn',
//    	    	    	                	dataIndex: 'MONTH3_QTY',
//    	    	    	                	text: '수량',
//    	    	    	                	style: 'text-align:center;',
//    	    	    	                	align: 'end',
//    	    	    	                	minWidth: 100,
//    	    	    	                	format: '0,000',
//    	    	    	                	menuDisabled: true,
////    	    	    	                	sortable: false,
//    	    	    	                	autoSizeColumn: true,
//    	    	    	                	exportRenderer: true,
//        							        summaryType: 'sum',
//        							        summaryRenderer: function(value, summaryData, dataIndex) {
//        							            return value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
//        							        }
//    	    	                		},
//    	    	                		{
//    	    	                			xtype: 'numbercolumn',
//    	    	                			dataIndex: 'MONTH3_AMT',
//    	    	                			text: '금액',
//    	    	                			style: 'text-align:center;',
//    	    	                			align: 'end',
//    	    	                			minWidth: 100,
//    	    	                			format: '0,000',
//    	    	                			menuDisabled: true,
////    	    	    	                	sortable: false,
//    	    	    	                	autoSizeColumn: true,
//    	    	    	                	exportRenderer: true,
//        							        summaryType: 'sum',
//        							        summaryRenderer: function(value, summaryData, dataIndex) {
//        							        	return Math.round(value).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
//        							        }
//    	    	                		}
//    	    	                	]
//    	    	                },
//    	    	                {
//    	    	                	xtype: 'gridcolumn',
//    	    	                	text: '4월',
//    	    	                	style: 'text-align:center;',
//    	    	                	align: 'center',
//    	    	                	menuDisabled: true,
//    	    	                	sortable: false,
//    	    	                	columns: [
//    	    	                		{
//    	    	                			xtype: 'numbercolumn',
//    	    	    	                	dataIndex: 'MONTH4_QTY',
//    	    	    	                	text: '수량',
//    	    	    	                	style: 'text-align:center;',
//    	    	    	                	align: 'end',
//    	    	    	                	minWidth: 100,
//    	    	    	                	format: '0,000',
//    	    	    	                	menuDisabled: true,
////    	    	    	                	sortable: false,
//    	    	    	                	autoSizeColumn: true,
//    	    	    	                	exportRenderer: true,
//        							        summaryType: 'sum',
//        							        summaryRenderer: function(value, summaryData, dataIndex) {
//        							            return value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
//        							        }
//    	    	                		},
//    	    	                		{
//    	    	                			xtype: 'numbercolumn',
//    	    	                			dataIndex: 'MONTH4_AMT',
//    	    	                			text: '금액',
//    	    	                			style: 'text-align:center;',
//    	    	                			align: 'end',
//    	    	                			minWidth: 100,
//    	    	                			format: '0,000',
//    	    	                			menuDisabled: true,
////    	    	    	                	sortable: false,
//    	    	    	                	autoSizeColumn: true,
//    	    	    	                	exportRenderer: true,
//        							        summaryType: 'sum',
//        							        summaryRenderer: function(value, summaryData, dataIndex) {
//        							        	return Math.round(value).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
//        							        }
//    	    	                		}
//    	    	                	]
//    	    	                },
//    	    	                {
//    	    	                	xtype: 'gridcolumn',
//    	    	                	text: '05월',
//    	    	                	style: 'text-align:center;',
//    	    	                	align: 'center',
//    	    	                	menuDisabled: true,
//    	    	                	sortable: false,
//    	    	                	columns: [
//    	    	                		{
//    	    	                			xtype: 'numbercolumn',
//    	    	    	                	dataIndex: 'MONTH5_QTY',
//    	    	    	                	text: '수량',
//    	    	    	                	style: 'text-align:center;',
//    	    	    	                	align: 'end',
//    	    	    	                	minWidth: 100,
//    	    	    	                	format: '0,000',
//    	    	    	                	menuDisabled: true,
////    	    	    	                	sortable: false,
//    	    	    	                	autoSizeColumn: true,
//    	    	    	                	exportRenderer: true,
//        							        summaryType: 'sum',
//        							        summaryRenderer: function(value, summaryData, dataIndex) {
//        							            return value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
//        							        }
//    	    	                		},
//    	    	                		{
//    	    	                			xtype: 'numbercolumn',
//    	    	                			dataIndex: 'MONTH5_AMT',
//    	    	                			text: '금액',
//    	    	                			style: 'text-align:center;',
//    	    	                			align: 'end',
//    	    	                			minWidth: 100,
//    	    	                			format: '0,000',
//    	    	                			menuDisabled: true,
////    	    	    	                	sortable: false,
//    	    	    	                	autoSizeColumn: true,
//    	    	    	                	exportRenderer: true,
//        							        summaryType: 'sum',
//        							        summaryRenderer: function(value, summaryData, dataIndex) {
//        							        	return Math.round(value).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
//        							        }
//    	    	                		}
//    	    	                	]
//    	    	                },
//    	    	                {
//    	    	                	xtype: 'gridcolumn',
//    	    	                	text: '06월',
//    	    	                	style: 'text-align:center;',
//    	    	                	align: 'center',
//    	    	                	menuDisabled: true,
//    	    	                	sortable: false,
//    	    	                	columns: [
//    	    	                		{
//    	    	                			xtype: 'numbercolumn',
//    	    	    	                	dataIndex: 'MONTH6_QTY',
//    	    	    	                	text: '수량',
//    	    	    	                	style: 'text-align:center;',
//    	    	    	                	align: 'end',
//    	    	    	                	minWidth: 100,
//    	    	    	                	format: '0,000',
//    	    	    	                	menuDisabled: true,
////    	    	    	                	sortable: false,
//    	    	    	                	autoSizeColumn: true,
//    	    	    	                	exportRenderer: true,
//        							        summaryType: 'sum',
//        							        summaryRenderer: function(value, summaryData, dataIndex) {
//        							            return value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
//        							        }
//    	    	                		},
//    	    	                		{
//    	    	                			xtype: 'numbercolumn',
//    	    	                			dataIndex: 'MONTH6_AMT',
//    	    	                			text: '금액',
//    	    	                			style: 'text-align:center;',
//    	    	                			align: 'end',
//    	    	                			minWidth: 100,
//    	    	                			format: '0,000',
//    	    	                			menuDisabled: true,
////    	    	    	                	sortable: false,
//    	    	    	                	autoSizeColumn: true,
//    	    	    	                	exportRenderer: true,
//        							        summaryType: 'sum',
//        							        summaryRenderer: function(value, summaryData, dataIndex) {
//        							        	return Math.round(value).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
//        							        }
//    	    	                		}
//    	    	                	]
//    	    	                },
//    	    	                {
//    	    	                	xtype: 'gridcolumn',
//    	    	                	text: '07월',
//    	    	                	style: 'text-align:center;',
//    	    	                	align: 'center',
//    	    	                	menuDisabled: true,
//    	    	                	sortable: false,
//    	    	                	columns: [
//    	    	                		{
//    	    	                			xtype: 'numbercolumn',
//    	    	    	                	dataIndex: 'MONTH7_QTY',
//    	    	    	                	text: '수량',
//    	    	    	                	style: 'text-align:center;',
//    	    	    	                	align: 'end',
//    	    	    	                	minWidth: 100,
//    	    	    	                	format: '0,000',
//    	    	    	                	menuDisabled: true,
////    	    	    	                	sortable: false,
//    	    	    	                	autoSizeColumn: true,
//    	    	    	                	exportRenderer: true,
//        							        summaryType: 'sum',
//        							        summaryRenderer: function(value, summaryData, dataIndex) {
//        							            return value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
//        							        }
//    	    	                		},
//    	    	                		{
//    	    	                			xtype: 'numbercolumn',
//    	    	                			dataIndex: 'MONTH7_AMT',
//    	    	                			text: '금액',
//    	    	                			style: 'text-align:center;',
//    	    	                			align: 'end',
//    	    	                			minWidth: 100,
//    	    	                			format: '0,000',
//    	    	                			menuDisabled: true,
////    	    	    	                	sortable: false,
//    	    	    	                	autoSizeColumn: true,
//    	    	    	                	exportRenderer: true,
//        							        summaryType: 'sum',
//        							        summaryRenderer: function(value, summaryData, dataIndex) {
//        							        	return Math.round(value).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
//        							        }
//    	    	                		}
//    	    	                	]
//    	    	                },
//    	    	                {
//    	    	                	xtype: 'gridcolumn',
//    	    	                	text: '08월',
//    	    	                	style: 'text-align:center;',
//    	    	                	align: 'center',
//    	    	                	menuDisabled: true,
//    	    	                	sortable: false,
//    	    	                	columns: [
//    	    	                		{
//    	    	                			xtype: 'numbercolumn',
//    	    	    	                	dataIndex: 'MONTH8_QTY',
//    	    	    	                	text: '수량',
//    	    	    	                	style: 'text-align:center;',
//    	    	    	                	align: 'end',
//    	    	    	                	minWidth: 100,
//    	    	    	                	format: '0,000',
//    	    	    	                	menuDisabled: true,
////    	    	    	                	sortable: false,
//    	    	    	                	autoSizeColumn: true,
//    	    	    	                	exportRenderer: true,
//        							        summaryType: 'sum',
//        							        summaryRenderer: function(value, summaryData, dataIndex) {
//        							            return value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
//        							        }
//    	    	                		},
//    	    	                		{
//    	    	                			xtype: 'numbercolumn',
//    	    	                			dataIndex: 'MONTH8_AMT',
//    	    	                			text: '금액',
//    	    	                			style: 'text-align:center;',
//    	    	                			align: 'end',
//    	    	                			minWidth: 100,
//    	    	                			format: '0,000',
//    	    	                			menuDisabled: true,
////    	    	    	                	sortable: false,
//    	    	    	                	autoSizeColumn: true,
//    	    	    	                	exportRenderer: true,
//        							        summaryType: 'sum',
//        							        summaryRenderer: function(value, summaryData, dataIndex) {
//        							        	return Math.round(value).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
//        							        }
//    	    	                		}
//    	    	                	]
//    	    	                },
//    	    	                {
//    	    	                	xtype: 'gridcolumn',
//    	    	                	text: '09월',
//    	    	                	style: 'text-align:center;',
//    	    	                	align: 'center',
//    	    	                	menuDisabled: true,
//    	    	                	sortable: false,
//    	    	                	columns: [
//    	    	                		{
//    	    	                			xtype: 'numbercolumn',
//    	    	    	                	dataIndex: 'MONTH9_QTY',
//    	    	    	                	text: '수량',
//    	    	    	                	style: 'text-align:center;',
//    	    	    	                	align: 'end',
//    	    	    	                	minWidth: 100,
//    	    	    	                	format: '0,000',
//    	    	    	                	menuDisabled: true,
////    	    	    	                	sortable: false,
//    	    	    	                	autoSizeColumn: true,
//    	    	    	                	exportRenderer: true,
//        							        summaryType: 'sum',
//        							        summaryRenderer: function(value, summaryData, dataIndex) {
//        							            return value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
//        							        }
//    	    	                		},
//    	    	                		{
//    	    	                			xtype: 'numbercolumn',
//    	    	                			dataIndex: 'MONTH9_AMT',
//    	    	                			text: '금액',
//    	    	                			style: 'text-align:center;',
//    	    	                			align: 'end',
//    	    	                			minWidth: 100,
//    	    	                			format: '0,000',
//    	    	                			menuDisabled: true,
////    	    	    	                	sortable: false,
//    	    	    	                	autoSizeColumn: true,
//    	    	    	                	exportRenderer: true,
//        							        summaryType: 'sum',
//        							        summaryRenderer: function(value, summaryData, dataIndex) {
//        							        	return Math.round(value).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
//        							        }
//    	    	                		}
//    	    	                	]
//    	    	                },
//    	    	                {
//    	    	                	xtype: 'gridcolumn',
//    	    	                	text: '10월',
//    	    	                	style: 'text-align:center;',
//    	    	                	align: 'center',
//    	    	                	menuDisabled: true,
//    	    	                	sortable: false,
//    	    	                	columns: [
//    	    	                		{
//    	    	                			xtype: 'numbercolumn',
//    	    	    	                	dataIndex: 'MONTH10_QTY',
//    	    	    	                	text: '수량',
//    	    	    	                	style: 'text-align:center;',
//    	    	    	                	align: 'end',
//    	    	    	                	minWidth: 100,
//    	    	    	                	format: '0,000',
//    	    	    	                	menuDisabled: true,
////    	    	    	                	sortable: false,
//    	    	    	                	autoSizeColumn: true,
//    	    	    	                	exportRenderer: true,
//        							        summaryType: 'sum',
//        							        summaryRenderer: function(value, summaryData, dataIndex) {
//        							            return value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
//        							        }
//    	    	                		},
//    	    	                		{
//    	    	                			xtype: 'numbercolumn',
//    	    	                			dataIndex: 'MONTH10_AMT',
//    	    	                			text: '금액',
//    	    	                			style: 'text-align:center;',
//    	    	                			align: 'end',
//    	    	                			minWidth: 100,
//    	    	                			format: '0,000',
//    	    	                			menuDisabled: true,
////    	    	    	                	sortable: false,
//    	    	    	                	autoSizeColumn: true,
//    	    	    	                	exportRenderer: true,
//        							        summaryType: 'sum',
//        							        summaryRenderer: function(value, summaryData, dataIndex) {
//        							        	return Math.round(value).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
//        							        }
//    	    	                		}
//    	    	                	]
//    	    	                },
//    	    	                {
//    	    	                	xtype: 'gridcolumn',
//    	    	                	text: '11월',
//    	    	                	style: 'text-align:center;',
//    	    	                	align: 'center',
//    	    	                	menuDisabled: true,
//    	    	                	sortable: false,
//    	    	                	columns: [
//    	    	                		{
//    	    	                			xtype: 'numbercolumn',
//    	    	    	                	dataIndex: 'MONTH11_QTY',
//    	    	    	                	text: '수량',
//    	    	    	                	style: 'text-align:center;',
//    	    	    	                	align: 'end',
//    	    	    	                	minWidth: 100,
//    	    	    	                	format: '0,000',
//    	    	    	                	menuDisabled: true,
////    	    	    	                	sortable: false,
//    	    	    	                	autoSizeColumn: true,
//    	    	    	                	exportRenderer: true,
//        							        summaryType: 'sum',
//        							        summaryRenderer: function(value, summaryData, dataIndex) {
//        							            return value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
//        							        }
//    	    	                		},
//    	    	                		{
//    	    	                			xtype: 'numbercolumn',
//    	    	                			dataIndex: 'MONTH11_AMT',
//    	    	                			text: '금액',
//    	    	                			style: 'text-align:center;',
//    	    	                			align: 'end',
//    	    	                			minWidth: 100,
//    	    	                			format: '0,000',
//    	    	                			menuDisabled: true,
////    	    	    	                	sortable: false,
//    	    	    	                	autoSizeColumn: true,
//    	    	    	                	exportRenderer: true,
//        							        summaryType: 'sum',
//        							        summaryRenderer: function(value, summaryData, dataIndex) {
//        							        	return Math.round(value).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
//        							        }
//    	    	                		}
//    	    	                	]
//    	    	                },
//    	    	                {
//    	    	                	xtype: 'gridcolumn',
//    	    	                	text: '12월',
//    	    	                	style: 'text-align:center;',
//    	    	                	align: 'center',
//    	    	                	menuDisabled: true,
//    	    	                	sortable: false,
//    	    	                	columns: [
//    	    	                		{
//    	    	                			xtype: 'numbercolumn',
//    	    	    	                	dataIndex: 'MONTH12_QTY',
//    	    	    	                	text: '수량',
//    	    	    	                	style: 'text-align:center;',
//    	    	    	                	align: 'end',
//    	    	    	                	minWidth: 100,
//    	    	    	                	format: '0,000',
//    	    	    	                	menuDisabled: true,
////    	    	    	                	sortable: false,
//    	    	    	                	autoSizeColumn: true,
//    	    	    	                	exportRenderer: true,
//        							        summaryType: 'sum',
//        							        summaryRenderer: function(value, summaryData, dataIndex) {
//        							            return value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
//        							        }
//    	    	                		},
//    	    	                		{
//    	    	                			xtype: 'numbercolumn',
//    	    	                			dataIndex: 'MONTH12_AMT',
//    	    	                			text: '금액',
//    	    	                			style: 'text-align:center;',
//    	    	                			align: 'end',
//    	    	                			minWidth: 100,
//    	    	                			format: '0,000',
//    	    	                			menuDisabled: true,
////    	    	    	                	sortable: false,
//    	    	    	                	autoSizeColumn: true,
//    	    	    	                	exportRenderer: true,
//        							        summaryType: 'sum',
//        							        summaryRenderer: function(value, summaryData, dataIndex) {
//        							        	return Math.round(value).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
//        							        }
//    	    	                		}
//    	    	                	]
//    	    	                }
//    	    	            ]
//    	    	        }
//    				]
//    			},
//    			{
//    				xtype: 'panel',
//    				title: '거래처/품목별',
//    				layout: {
//    					type: 'vbox',
//    					align: 'stretch'
//    				},
//    				items: [
//    					{
//    	    	            xtype: 'gridpanel',
//    	    	            itemId: 'grid_03',
//    	    	            flex: 1,
//    	    	            bind: {
//    	    					store: '{gridStore_03}'
//    	    				},
//    	    				padding: '10 0 0 0',
//    	    				columnLines: true,
//    	    				viewConfig: {
//    	    					emptyText: '<center>데이터가 없습니다.</center>',
//    	    					stripeRows: false,
//    	    					enableTextSelection: true,
//    	    					listeners: {
//    	    						refresh: function(dataview) {
//    	    							Ext.each(dataview.panel.columns, function(column) {
//    	    								if (column.autoSizeColumn == true) {
//    	    									column.autoSize();
//    	    								}
//    	    							});
//    	    						}
//    	    					}
//    	    				},
//    	    				features: [{
//					            ftype: 'summary',
//					            dock: 'bottom'
//					        }],
//    	    				plugins: [
//    	    					{ ptype: 'gridexporter' }
//    	    				],
//    	    	            columns: [
//    	    	            	{
//    	    	                    xtype: 'rownumberer',
//    	    	                    style: 'text-align:center;',
//    	    	                    align: 'center',
//    	    	                    minWidth: 50,
//    	    	                    menuDisabled: true,
//    	    	                    sortable: false
//    	    	                },
//    	    	                {
//
//    	    	                    xtype: 'gridcolumn',
//    	    	                    dataIndex: 'CUSTOMER_NAME',
//    	    	                    text: '거래처',
//    	    	                    style: 'text-align:center;',
//    	    	                    align: 'left',
//    	    	                    minWidth: 120,
//    	    	                    menuDisabled: true,
////    	    	                    sortable: false,
//    	    	                    autoSizeColumn: true
//    	    	                },
//    	    	                {
//    	    	                	xtype: 'gridcolumn',
//    	    	                	dataIndex: 'SEARCH_ITEM_NAME',
//    	    	                	text: '품목명',
//    	    	                	style: 'text-align:center;',
//    	    	                	align: 'left',
//    	    	                	minWidth: 120,
//    	    	                	menuDisabled: true,
////    	    	                	sortable: false,
//    	    	                	autoSizeColumn: true,
//    	    	                	summaryType: 'sum',
//							        summaryRenderer: function(value, summaryData, dataIndex) {
//							        	return '합계';
//							        }
//    	    	                },
//    	    	                {
//    	    	                	xtype: 'gridcolumn',
//    	    	                	text: 'Total',
//    	    	                	style: 'text-align:center;',
//    	    	                	align: 'center',
//    	    	                	menuDisabled: true,
//    	    	                	sortable: false,
//    	    	                	columns: [
//    	    	                		{
//    	    	                			xtype: 'numbercolumn',
//    	    	    	                	dataIndex: 'TOTAL_QTY',
//    	    	    	                	text: '수량',
//    	    	    	                	style: 'text-align:center;',
//    	    	    	                	align: 'end',
//    	    	    	                	minWidth: 100,
//    	    	    	                	format: '0,000',
//    	    	    	                	menuDisabled: true,
////    	    	    	                	sortable: false,
//    	    	    	                	autoSizeColumn: true,
//    	    	    	                	exportRenderer: true,
//        							        summaryType: 'sum',
//        							        summaryRenderer: function(value, summaryData, dataIndex) {
//        							            return value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
//        							        }
//    	    	                		},
//    	    	                		{
//    	    	                			xtype: 'numbercolumn',
//    	    	                			dataIndex: 'TOTAL_AMT',
//    	    	                			text: '금액',
//    	    	                			style: 'text-align:center;',
//    	    	                			align: 'end',
//    	    	                			minWidth: 100,
//    	    	                			format: '0,000',
//    	    	                			menuDisabled: true,
////    	    	    	                	sortable: false,
//    	    	    	                	autoSizeColumn: true,
//    	    	    	                	exportRenderer: true,
//        							        summaryType: 'sum',
//        							        summaryRenderer: function(value, summaryData, dataIndex) {
//        							        	return Math.round(value).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
//        							        }
//    	    	                		}
//    	    	                	]
//    	    	                },
//    	    	                {
//    	    	                	xtype: 'gridcolumn',
//    	    	                	text: '1Q',
//    	    	                	style: 'text-align:center;',
//    	    	                	align: 'center',
//    	    	                	menuDisabled: true,
//    	    	                	sortable: false,
//    	    	                	columns: [
//    	    	                		{
//    	    	                			xtype: 'numbercolumn',
//    	    	    	                	dataIndex: 'Q1_QTY',
//    	    	    	                	text: '수량',
//    	    	    	                	style: 'text-align:center;',
//    	    	    	                	align: 'end',
//    	    	    	                	minWidth: 100,
//    	    	    	                	format: '0,000',
//    	    	    	                	menuDisabled: true,
////    	    	    	                	sortable: false,
//    	    	    	                	autoSizeColumn: true,
//    	    	    	                	exportRenderer: true,
//        							        summaryType: 'sum',
//        							        summaryRenderer: function(value, summaryData, dataIndex) {
//        							            return value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
//        							        }
//    	    	                		},
//    	    	                		{
//    	    	                			xtype: 'numbercolumn',
//    	    	                			dataIndex: 'Q1_AMT',
//    	    	                			text: '금액',
//    	    	                			style: 'text-align:center;',
//    	    	                			align: 'end',
//    	    	                			minWidth: 100,
//    	    	                			format: '0,000',
//    	    	                			menuDisabled: true,
////    	    	    	                	sortable: false,
//    	    	    	                	autoSizeColumn: true,
//    	    	    	                	exportRenderer: true,
//        							        summaryType: 'sum',
//        							        summaryRenderer: function(value, summaryData, dataIndex) {
//        							        	return Math.round(value).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
//        							        }
//    	    	                		}
//    	    	                	]
//    	    	                },
//    	    	                {
//    	    	                	xtype: 'gridcolumn',
//    	    	                	text: '2Q',
//    	    	                	style: 'text-align:center;',
//    	    	                	align: 'center',
//    	    	                	menuDisabled: true,
//    	    	                	sortable: false,
//    	    	                	columns: [
//    	    	                		{
//    	    	                			xtype: 'numbercolumn',
//    	    	    	                	dataIndex: 'Q2_QTY',
//    	    	    	                	text: '수량',
//    	    	    	                	style: 'text-align:center;',
//    	    	    	                	align: 'end',
//    	    	    	                	minWidth: 100,
//    	    	    	                	format: '0,000',
//    	    	    	                	menuDisabled: true,
////    	    	    	                	sortable: false,
//    	    	    	                	autoSizeColumn: true,
//    	    	    	                	exportRenderer: true,
//        							        summaryType: 'sum',
//        							        summaryRenderer: function(value, summaryData, dataIndex) {
//        							            return value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
//        							        }
//    	    	                		},
//    	    	                		{
//    	    	                			xtype: 'numbercolumn',
//    	    	                			dataIndex: 'Q2_AMT',
//    	    	                			text: '금액',
//    	    	                			style: 'text-align:center;',
//    	    	                			align: 'end',
//    	    	                			minWidth: 100,
//    	    	                			format: '0,000',
//    	    	                			menuDisabled: true,
////    	    	    	                	sortable: false,
//    	    	    	                	autoSizeColumn: true,
//    	    	    	                	exportRenderer: true,
//        							        summaryType: 'sum',
//        							        summaryRenderer: function(value, summaryData, dataIndex) {
//        							        	return Math.round(value).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
//        							        }
//    	    	                		}
//    	    	                	]
//    	    	                },
//    	    	                {
//    	    	                	xtype: 'gridcolumn',
//    	    	                	text: '3Q',
//    	    	                	style: 'text-align:center;',
//    	    	                	align: 'center',
//    	    	                	menuDisabled: true,
//    	    	                	sortable: false,
//    	    	                	columns: [
//    	    	                		{
//    	    	                			xtype: 'numbercolumn',
//    	    	    	                	dataIndex: 'Q3_QTY',
//    	    	    	                	text: '수량',
//    	    	    	                	style: 'text-align:center;',
//    	    	    	                	align: 'end',
//    	    	    	                	minWidth: 100,
//    	    	    	                	format: '0,000',
//    	    	    	                	menuDisabled: true,
////    	    	    	                	sortable: false,
//    	    	    	                	autoSizeColumn: true,
//    	    	    	                	exportRenderer: true,
//        							        summaryType: 'sum',
//        							        summaryRenderer: function(value, summaryData, dataIndex) {
//        							            return value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
//        							        }
//    	    	                		},
//    	    	                		{
//    	    	                			xtype: 'numbercolumn',
//    	    	                			dataIndex: 'Q3_AMT',
//    	    	                			text: '금액',
//    	    	                			style: 'text-align:center;',
//    	    	                			align: 'end',
//    	    	                			minWidth: 100,
//    	    	                			format: '0,000',
//    	    	                			menuDisabled: true,
////    	    	    	                	sortable: false,
//    	    	    	                	autoSizeColumn: true,
//    	    	    	                	exportRenderer: true,
//        							        summaryType: 'sum',
//        							        summaryRenderer: function(value, summaryData, dataIndex) {
//        							        	return Math.round(value).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
//        							        }
//    	    	                		}
//    	    	                	]
//    	    	                },
//    	    	                {
//    	    	                	xtype: 'gridcolumn',
//    	    	                	text: '4Q',
//    	    	                	style: 'text-align:center;',
//    	    	                	align: 'center',
//    	    	                	menuDisabled: true,
//    	    	                	sortable: false,
//    	    	                	columns: [
//    	    	                		{
//    	    	                			xtype: 'numbercolumn',
//    	    	    	                	dataIndex: 'Q4_QTY',
//    	    	    	                	text: '수량',
//    	    	    	                	style: 'text-align:center;',
//    	    	    	                	align: 'end',
//    	    	    	                	minWidth: 100,
//    	    	    	                	format: '0,000',
//    	    	    	                	menuDisabled: true,
////    	    	    	                	sortable: false,
//    	    	    	                	autoSizeColumn: true,
//    	    	    	                	exportRenderer: true,
//        							        summaryType: 'sum',
//        							        summaryRenderer: function(value, summaryData, dataIndex) {
//        							            return value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
//        							        }
//    	    	                		},
//    	    	                		{
//    	    	                			xtype: 'numbercolumn',
//    	    	                			dataIndex: 'Q4_AMT',
//    	    	                			text: '금액',
//    	    	                			style: 'text-align:center;',
//    	    	                			align: 'end',
//    	    	                			minWidth: 100,
//    	    	                			format: '0,000',
//    	    	                			menuDisabled: true,
////    	    	    	                	sortable: false,
//    	    	    	                	autoSizeColumn: true,
//    	    	    	                	exportRenderer: true,
//        							        summaryType: 'sum',
//        							        summaryRenderer: function(value, summaryData, dataIndex) {
//        							        	return Math.round(value).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
//        							        }
//    	    	                		}
//    	    	                	]
//    	    	                },
//    	    	                {
//    	    	                	xtype: 'gridcolumn',
//    	    	                	text: '01월',
//    	    	                	style: 'text-align:center;',
//    	    	                	align: 'center',
//    	    	                	menuDisabled: true,
//    	    	                	sortable: false,
//    	    	                	columns: [
//    	    	                		{
//    	    	                			xtype: 'numbercolumn',
//    	    	    	                	dataIndex: 'MONTH1_QTY',
//    	    	    	                	text: '수량',
//    	    	    	                	style: 'text-align:center;',
//    	    	    	                	align: 'end',
//    	    	    	                	minWidth: 100,
//    	    	    	                	format: '0,000',
//    	    	    	                	menuDisabled: true,
////    	    	    	                	sortable: false,
//    	    	    	                	autoSizeColumn: true,
//    	    	    	                	exportRenderer: true,
//        							        summaryType: 'sum',
//        							        summaryRenderer: function(value, summaryData, dataIndex) {
//        							            return value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
//        							        }
//    	    	                		},
//    	    	                		{
//    	    	                			xtype: 'numbercolumn',
//    	    	                			dataIndex: 'MONTH1_AMT',
//    	    	                			text: '금액',
//    	    	                			style: 'text-align:center;',
//    	    	                			align: 'end',
//    	    	                			minWidth: 100,
//    	    	                			format: '0,000',
//    	    	                			menuDisabled: true,
////    	    	    	                	sortable: false,
//    	    	    	                	autoSizeColumn: true,
//    	    	    	                	exportRenderer: true,
//        							        summaryType: 'sum',
//        							        summaryRenderer: function(value, summaryData, dataIndex) {
//        							        	return Math.round(value).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
//        							        }
//    	    	                		}
//    	    	                	]
//    	    	                },
//    	    	                {
//    	    	                	xtype: 'gridcolumn',
//    	    	                	text: '02월',
//    	    	                	style: 'text-align:center;',
//    	    	                	align: 'center',
//    	    	                	menuDisabled: true,
//    	    	                	sortable: false,
//    	    	                	columns: [
//    	    	                		{
//    	    	                			xtype: 'numbercolumn',
//    	    	    	                	dataIndex: 'MONTH2_QTY',
//    	    	    	                	text: '수량',
//    	    	    	                	style: 'text-align:center;',
//    	    	    	                	align: 'end',
//    	    	    	                	minWidth: 100,
//    	    	    	                	format: '0,000',
//    	    	    	                	menuDisabled: true,
////    	    	    	                	sortable: false,
//    	    	    	                	autoSizeColumn: true,
//    	    	    	                	exportRenderer: true,
//        							        summaryType: 'sum',
//        							        summaryRenderer: function(value, summaryData, dataIndex) {
//        							            return value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
//        							        }
//    	    	                		},
//    	    	                		{
//    	    	                			xtype: 'numbercolumn',
//    	    	                			dataIndex: 'MONTH2_AMT',
//    	    	                			text: '금액',
//    	    	                			style: 'text-align:center;',
//    	    	                			align: 'end',
//    	    	                			minWidth: 100,
//    	    	                			format: '0,000',
//    	    	                			menuDisabled: true,
////    	    	    	                	sortable: false,
//    	    	    	                	autoSizeColumn: true,
//    	    	    	                	exportRenderer: true,
//        							        summaryType: 'sum',
//        							        summaryRenderer: function(value, summaryData, dataIndex) {
//        							        	return Math.round(value).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
//        							        }
//    	    	                		}
//    	    	                	]
//    	    	                },
//    	    	                {
//    	    	                	xtype: 'gridcolumn',
//    	    	                	text: '03월',
//    	    	                	style: 'text-align:center;',
//    	    	                	align: 'center',
//    	    	                	menuDisabled: true,
//    	    	                	sortable: false,
//    	    	                	columns: [
//    	    	                		{
//    	    	                			xtype: 'numbercolumn',
//    	    	    	                	dataIndex: 'MONTH3_QTY',
//    	    	    	                	text: '수량',
//    	    	    	                	style: 'text-align:center;',
//    	    	    	                	align: 'end',
//    	    	    	                	minWidth: 100,
//    	    	    	                	format: '0,000',
//    	    	    	                	menuDisabled: true,
////    	    	    	                	sortable: false,
//    	    	    	                	autoSizeColumn: true,
//    	    	    	                	exportRenderer: true,
//        							        summaryType: 'sum',
//        							        summaryRenderer: function(value, summaryData, dataIndex) {
//        							            return value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
//        							        }
//    	    	                		},
//    	    	                		{
//    	    	                			xtype: 'numbercolumn',
//    	    	                			dataIndex: 'MONTH3_AMT',
//    	    	                			text: '금액',
//    	    	                			style: 'text-align:center;',
//    	    	                			align: 'end',
//    	    	                			minWidth: 100,
//    	    	                			format: '0,000',
//    	    	                			menuDisabled: true,
////    	    	    	                	sortable: false,
//    	    	    	                	autoSizeColumn: true,
//    	    	    	                	exportRenderer: true,
//        							        summaryType: 'sum',
//        							        summaryRenderer: function(value, summaryData, dataIndex) {
//        							        	return Math.round(value).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
//        							        }
//    	    	                		}
//    	    	                	]
//    	    	                },
//    	    	                {
//    	    	                	xtype: 'gridcolumn',
//    	    	                	text: '4월',
//    	    	                	style: 'text-align:center;',
//    	    	                	align: 'center',
//    	    	                	menuDisabled: true,
//    	    	                	sortable: false,
//    	    	                	columns: [
//    	    	                		{
//    	    	                			xtype: 'numbercolumn',
//    	    	    	                	dataIndex: 'MONTH4_QTY',
//    	    	    	                	text: '수량',
//    	    	    	                	style: 'text-align:center;',
//    	    	    	                	align: 'end',
//    	    	    	                	minWidth: 100,
//    	    	    	                	format: '0,000',
//    	    	    	                	menuDisabled: true,
////    	    	    	                	sortable: false,
//    	    	    	                	autoSizeColumn: true,
//    	    	    	                	exportRenderer: true,
//        							        summaryType: 'sum',
//        							        summaryRenderer: function(value, summaryData, dataIndex) {
//        							            return value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
//        							        }
//    	    	                		},
//    	    	                		{
//    	    	                			xtype: 'numbercolumn',
//    	    	                			dataIndex: 'MONTH4_AMT',
//    	    	                			text: '금액',
//    	    	                			style: 'text-align:center;',
//    	    	                			align: 'end',
//    	    	                			minWidth: 100,
//    	    	                			format: '0,000',
//    	    	                			menuDisabled: true,
////    	    	    	                	sortable: false,
//    	    	    	                	autoSizeColumn: true,
//    	    	    	                	exportRenderer: true,
//        							        summaryType: 'sum',
//        							        summaryRenderer: function(value, summaryData, dataIndex) {
//        							        	return Math.round(value).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
//        							        }
//    	    	                		}
//    	    	                	]
//    	    	                },
//    	    	                {
//    	    	                	xtype: 'gridcolumn',
//    	    	                	text: '05월',
//    	    	                	style: 'text-align:center;',
//    	    	                	align: 'center',
//    	    	                	menuDisabled: true,
//    	    	                	sortable: false,
//    	    	                	columns: [
//    	    	                		{
//    	    	                			xtype: 'numbercolumn',
//    	    	    	                	dataIndex: 'MONTH5_QTY',
//    	    	    	                	text: '수량',
//    	    	    	                	style: 'text-align:center;',
//    	    	    	                	align: 'end',
//    	    	    	                	minWidth: 100,
//    	    	    	                	format: '0,000',
//    	    	    	                	menuDisabled: true,
////    	    	    	                	sortable: false,
//    	    	    	                	autoSizeColumn: true,
//    	    	    	                	exportRenderer: true,
//        							        summaryType: 'sum',
//        							        summaryRenderer: function(value, summaryData, dataIndex) {
//        							            return value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
//        							        }
//    	    	                		},
//    	    	                		{
//    	    	                			xtype: 'numbercolumn',
//    	    	                			dataIndex: 'MONTH5_AMT',
//    	    	                			text: '금액',
//    	    	                			style: 'text-align:center;',
//    	    	                			align: 'end',
//    	    	                			minWidth: 100,
//    	    	                			format: '0,000',
//    	    	                			menuDisabled: true,
////    	    	    	                	sortable: false,
//    	    	    	                	autoSizeColumn: true,
//    	    	    	                	exportRenderer: true,
//        							        summaryType: 'sum',
//        							        summaryRenderer: function(value, summaryData, dataIndex) {
//        							        	return Math.round(value).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
//        							        }
//    	    	                		}
//    	    	                	]
//    	    	                },
//    	    	                {
//    	    	                	xtype: 'gridcolumn',
//    	    	                	text: '06월',
//    	    	                	style: 'text-align:center;',
//    	    	                	align: 'center',
//    	    	                	menuDisabled: true,
//    	    	                	sortable: false,
//    	    	                	columns: [
//    	    	                		{
//    	    	                			xtype: 'numbercolumn',
//    	    	    	                	dataIndex: 'MONTH6_QTY',
//    	    	    	                	text: '수량',
//    	    	    	                	style: 'text-align:center;',
//    	    	    	                	align: 'end',
//    	    	    	                	minWidth: 100,
//    	    	    	                	format: '0,000',
//    	    	    	                	menuDisabled: true,
////    	    	    	                	sortable: false,
//    	    	    	                	autoSizeColumn: true,
//    	    	    	                	exportRenderer: true,
//        							        summaryType: 'sum',
//        							        summaryRenderer: function(value, summaryData, dataIndex) {
//        							            return value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
//        							        }
//    	    	                		},
//    	    	                		{
//    	    	                			xtype: 'numbercolumn',
//    	    	                			dataIndex: 'MONTH6_AMT',
//    	    	                			text: '금액',
//    	    	                			style: 'text-align:center;',
//    	    	                			align: 'end',
//    	    	                			minWidth: 100,
//    	    	                			format: '0,000',
//    	    	                			menuDisabled: true,
////    	    	    	                	sortable: false,
//    	    	    	                	autoSizeColumn: true,
//    	    	    	                	exportRenderer: true,
//        							        summaryType: 'sum',
//        							        summaryRenderer: function(value, summaryData, dataIndex) {
//        							        	return Math.round(value).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
//        							        }
//    	    	                		}
//    	    	                	]
//    	    	                },
//    	    	                {
//    	    	                	xtype: 'gridcolumn',
//    	    	                	text: '07월',
//    	    	                	style: 'text-align:center;',
//    	    	                	align: 'center',
//    	    	                	menuDisabled: true,
//    	    	                	sortable: false,
//    	    	                	columns: [
//    	    	                		{
//    	    	                			xtype: 'numbercolumn',
//    	    	    	                	dataIndex: 'MONTH7_QTY',
//    	    	    	                	text: '수량',
//    	    	    	                	style: 'text-align:center;',
//    	    	    	                	align: 'end',
//    	    	    	                	minWidth: 100,
//    	    	    	                	format: '0,000',
//    	    	    	                	menuDisabled: true,
////    	    	    	                	sortable: false,
//    	    	    	                	autoSizeColumn: true,
//    	    	    	                	exportRenderer: true,
//        							        summaryType: 'sum',
//        							        summaryRenderer: function(value, summaryData, dataIndex) {
//        							            return value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
//        							        }
//    	    	                		},
//    	    	                		{
//    	    	                			xtype: 'numbercolumn',
//    	    	                			dataIndex: 'MONTH7_AMT',
//    	    	                			text: '금액',
//    	    	                			style: 'text-align:center;',
//    	    	                			align: 'end',
//    	    	                			minWidth: 100,
//    	    	                			format: '0,000',
//    	    	                			menuDisabled: true,
////    	    	    	                	sortable: false,
//    	    	    	                	autoSizeColumn: true,
//    	    	    	                	exportRenderer: true,
//        							        summaryType: 'sum',
//        							        summaryRenderer: function(value, summaryData, dataIndex) {
//        							        	return Math.round(value).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
//        							        }
//    	    	                		}
//    	    	                	]
//    	    	                },
//    	    	                {
//    	    	                	xtype: 'gridcolumn',
//    	    	                	text: '08월',
//    	    	                	style: 'text-align:center;',
//    	    	                	align: 'center',
//    	    	                	menuDisabled: true,
//    	    	                	sortable: false,
//    	    	                	columns: [
//    	    	                		{
//    	    	                			xtype: 'numbercolumn',
//    	    	    	                	dataIndex: 'MONTH8_QTY',
//    	    	    	                	text: '수량',
//    	    	    	                	style: 'text-align:center;',
//    	    	    	                	align: 'end',
//    	    	    	                	minWidth: 100,
//    	    	    	                	format: '0,000',
//    	    	    	                	menuDisabled: true,
////    	    	    	                	sortable: false,
//    	    	    	                	autoSizeColumn: true,
//    	    	    	                	exportRenderer: true,
//        							        summaryType: 'sum',
//        							        summaryRenderer: function(value, summaryData, dataIndex) {
//        							            return value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
//        							        }
//    	    	                		},
//    	    	                		{
//    	    	                			xtype: 'numbercolumn',
//    	    	                			dataIndex: 'MONTH8_AMT',
//    	    	                			text: '금액',
//    	    	                			style: 'text-align:center;',
//    	    	                			align: 'end',
//    	    	                			minWidth: 100,
//    	    	                			format: '0,000',
//    	    	                			menuDisabled: true,
////    	    	    	                	sortable: false,
//    	    	    	                	autoSizeColumn: true,
//    	    	    	                	exportRenderer: true,
//        							        summaryType: 'sum',
//        							        summaryRenderer: function(value, summaryData, dataIndex) {
//        							        	return Math.round(value).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
//        							        }
//    	    	                		}
//    	    	                	]
//    	    	                },
//    	    	                {
//    	    	                	xtype: 'gridcolumn',
//    	    	                	text: '09월',
//    	    	                	style: 'text-align:center;',
//    	    	                	align: 'center',
//    	    	                	menuDisabled: true,
//    	    	                	sortable: false,
//    	    	                	columns: [
//    	    	                		{
//    	    	                			xtype: 'numbercolumn',
//    	    	    	                	dataIndex: 'MONTH9_QTY',
//    	    	    	                	text: '수량',
//    	    	    	                	style: 'text-align:center;',
//    	    	    	                	align: 'end',
//    	    	    	                	minWidth: 100,
//    	    	    	                	format: '0,000',
//    	    	    	                	menuDisabled: true,
////    	    	    	                	sortable: false,
//    	    	    	                	autoSizeColumn: true,
//    	    	    	                	exportRenderer: true,
//        							        summaryType: 'sum',
//        							        summaryRenderer: function(value, summaryData, dataIndex) {
//        							            return value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
//        							        }
//    	    	                		},
//    	    	                		{
//    	    	                			xtype: 'numbercolumn',
//    	    	                			dataIndex: 'MONTH9_AMT',
//    	    	                			text: '금액',
//    	    	                			style: 'text-align:center;',
//    	    	                			align: 'end',
//    	    	                			minWidth: 100,
//    	    	                			format: '0,000',
//    	    	                			menuDisabled: true,
////    	    	    	                	sortable: false,
//    	    	    	                	autoSizeColumn: true,
//    	    	    	                	exportRenderer: true,
//        							        summaryType: 'sum',
//        							        summaryRenderer: function(value, summaryData, dataIndex) {
//        							        	return Math.round(value).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
//        							        }
//    	    	                		}
//    	    	                	]
//    	    	                },
//    	    	                {
//    	    	                	xtype: 'gridcolumn',
//    	    	                	text: '10월',
//    	    	                	style: 'text-align:center;',
//    	    	                	align: 'center',
//    	    	                	menuDisabled: true,
//    	    	                	sortable: false,
//    	    	                	columns: [
//    	    	                		{
//    	    	                			xtype: 'numbercolumn',
//    	    	    	                	dataIndex: 'MONTH10_QTY',
//    	    	    	                	text: '수량',
//    	    	    	                	style: 'text-align:center;',
//    	    	    	                	align: 'end',
//    	    	    	                	minWidth: 100,
//    	    	    	                	format: '0,000',
//    	    	    	                	menuDisabled: true,
////    	    	    	                	sortable: false,
//    	    	    	                	autoSizeColumn: true,
//    	    	    	                	exportRenderer: true,
//        							        summaryType: 'sum',
//        							        summaryRenderer: function(value, summaryData, dataIndex) {
//        							            return value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
//        							        }
//    	    	                		},
//    	    	                		{
//    	    	                			xtype: 'numbercolumn',
//    	    	                			dataIndex: 'MONTH10_AMT',
//    	    	                			text: '금액',
//    	    	                			style: 'text-align:center;',
//    	    	                			align: 'end',
//    	    	                			minWidth: 100,
//    	    	                			format: '0,000',
//    	    	                			menuDisabled: true,
////    	    	    	                	sortable: false,
//    	    	    	                	autoSizeColumn: true,
//    	    	    	                	exportRenderer: true,
//        							        summaryType: 'sum',
//        							        summaryRenderer: function(value, summaryData, dataIndex) {
//        							        	return Math.round(value).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
//        							        }
//    	    	                		}
//    	    	                	]
//    	    	                },
//    	    	                {
//    	    	                	xtype: 'gridcolumn',
//    	    	                	text: '11월',
//    	    	                	style: 'text-align:center;',
//    	    	                	align: 'center',
//    	    	                	menuDisabled: true,
//    	    	                	sortable: false,
//    	    	                	columns: [
//    	    	                		{
//    	    	                			xtype: 'numbercolumn',
//    	    	    	                	dataIndex: 'MONTH11_QTY',
//    	    	    	                	text: '수량',
//    	    	    	                	style: 'text-align:center;',
//    	    	    	                	align: 'end',
//    	    	    	                	minWidth: 100,
//    	    	    	                	format: '0,000',
//    	    	    	                	menuDisabled: true,
////    	    	    	                	sortable: false,
//    	    	    	                	autoSizeColumn: true,
//    	    	    	                	exportRenderer: true,
//        							        summaryType: 'sum',
//        							        summaryRenderer: function(value, summaryData, dataIndex) {
//        							            return value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
//        							        }
//    	    	                		},
//    	    	                		{
//    	    	                			xtype: 'numbercolumn',
//    	    	                			dataIndex: 'MONTH11_AMT',
//    	    	                			text: '금액',
//    	    	                			style: 'text-align:center;',
//    	    	                			align: 'end',
//    	    	                			minWidth: 100,
//    	    	                			format: '0,000',
//    	    	                			menuDisabled: true,
////    	    	    	                	sortable: false,
//    	    	    	                	autoSizeColumn: true,
//    	    	    	                	exportRenderer: true,
//        							        summaryType: 'sum',
//        							        summaryRenderer: function(value, summaryData, dataIndex) {
//        							        	return Math.round(value).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
//        							        }
//    	    	                		}
//    	    	                	]
//    	    	                },
//    	    	                {
//    	    	                	xtype: 'gridcolumn',
//    	    	                	text: '12월',
//    	    	                	style: 'text-align:center;',
//    	    	                	align: 'center',
//    	    	                	menuDisabled: true,
//    	    	                	sortable: false,
//    	    	                	columns: [
//    	    	                		{
//    	    	                			xtype: 'numbercolumn',
//    	    	    	                	dataIndex: 'MONTH12_QTY',
//    	    	    	                	text: '수량',
//    	    	    	                	style: 'text-align:center;',
//    	    	    	                	align: 'end',
//    	    	    	                	minWidth: 100,
//    	    	    	                	format: '0,000',
//    	    	    	                	menuDisabled: true,
////    	    	    	                	sortable: false,
//    	    	    	                	autoSizeColumn: true,
//    	    	    	                	exportRenderer: true,
//        							        summaryType: 'sum',
//        							        summaryRenderer: function(value, summaryData, dataIndex) {
//        							            return value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
//        							        }
//    	    	                		},
//    	    	                		{
//    	    	                			xtype: 'numbercolumn',
//    	    	                			dataIndex: 'MONTH12_AMT',
//    	    	                			text: '금액',
//    	    	                			style: 'text-align:center;',
//    	    	                			align: 'end',
//    	    	                			minWidth: 100,
//    	    	                			format: '0,000',
//    	    	                			menuDisabled: true,
////    	    	    	                	sortable: false,
//    	    	    	                	autoSizeColumn: true,
//    	    	    	                	exportRenderer: true,
//        							        summaryType: 'sum',
//        							        summaryRenderer: function(value, summaryData, dataIndex) {
//        							        	return Math.round(value).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
//        							        }
//    	    	                		}
//    	    	                	]
//    	    	                }
//    	    	            ]
//    	    	        }
//    				]
//    			}
//    		]
//    	}
    ]

});