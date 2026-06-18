Ext.define('iPlusERP.view.MA.WMA360.WMA361_VW', {
	extend: 'Ext.panel.Panel',
	xtype: 'WMA361_VW',
	controller: 'WMA361_CT',
	viewModel: {
		type: 'WMA361_ST'
    },
    layout: {
        type: 'vbox',
        align: 'stretch'
    },
    dockedItems: [
    	{
			xtype: 'commonToolbar2'
        }
	],
    tbar: [
    	{
            xtype: 'fieldset',
            flex: 1,
            title: replaceLocale('상세검색'),
            collapsible: true,
            layout: {
                type: 'hbox',
                align: 'stretch'
            },
            defaults: {
                anchor: '100%',
                flex: 1,
                fieldDefaults: {
                    labelSeparator: ''
                }
            },
            items:[
            	{
                    xtype: 'fieldcontainer',
                    layout: {
                        type: 'vbox',
                        align: 'stretch'
                    },
                    items:[
                    	{
                            xtype: 'fieldcontainer',
                            layout: 'hbox',
                            defaults: {
                                margin: '0 5 0 0'
                            },
                            items:[
                            	{
									xtype: 'textfield',
									itemId: 'tfSallerName',
									name : 'CUSTOMER_NAME',
									emptyText: '구매처',
									autoEl: {
										'data-qtip': "구매처"
									},
									inputType: 'search',
									enableKeyEvents: true,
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
                                	fieldLabel: '구매처코드',
                                	itemId : 'tfSallerCode',
				                	name : 'CUSTOMER_CODE',
                                	hidden : true
                            	},
                                {
                            		xtype: 'fieldcontainer',
                            		layout: {
                            			type: 'hbox',
                            			align: 'stertch'
                            		},
                                    fieldLabel: '마감월',
                                    labelAlign: 'right',
                                    labelSeparator: ' ',
                                    labelWidth: 90,
                                    width: 370,
                                    items: [
                                    	{
                                    		xtype: 'button',
                                    		itemId: 'btn_ArrowLeft',
                                    		iconCls: 'x-fa fa-angle-left fa-2x'
                                    	},
                                    	{
                                    		xtype: 'datefield',
                                    		itemId: 'df_Search_Month',
                                    		fieldStyle: 'text-align:center;',
                                            labelWidth: 85,
                                            width: 120,
        									format: 'Y-m',
        									value: new Date(),
        		                            readOnlyCls: 'fieldReadOnlyCls',
        		                            readOnly: true,
        									editable: false
                                    	},
                                    	{
                                    		xtype: 'button',
                                    		itemId: 'btn_ArrowRight',
                                    		iconCls: 'x-fa fa-angle-right fa-2x'
                                    	}
                                    ]
                            	
                        		},
                        		{
                                    xtype: 'tbspacer',
                                    flex: 1
                                },
                                {
        							xtype: 'textfield',
                                    itemId: 'tf_Search',
                                    margin: '0 0 5 0',
                                    flex : 2,
                                    fieldLabel: '문자열검색',
                                    labelAlign: 'right',
                                    labelSeparator: ' ',
                                    labelWidth: 90,
                                    enableKeyEvents: true,
                                }
                            ]
                    	}
                    ]
            	}
            ]
    	}
    ],
    dockedItems: [
    	{
			xtype: 'commonToolbar2',
		},
    ],
	layout : {
		type : 'vbox',
		align : 'stretch'
	},
    items: [
    	{
            xtype: 'panel',
            flex: 1,
            layout: 'border',
            items: [
                {
                	xtype: 'gridpanel',
                    itemId : 'grid_01',
                    flex: 1,
                    region: 'west',
                    split : true,
                    hidden : true, 
                    bind: {
                    	store : '{store_01}'
                    },
                    plugins: [
        				{
	        				ptype: 'cellediting',
	        				clicksToEdit: 1
        				},
        				{
	        				ptype: 'gridexporter',
        				}
        			],
        			viewConfig: {
        				emptyText: '<center>조회내역이 없습니다.</center>',
        				stripeRows: false,
        				enableTextSelection: true,
        				getRowClass: function (record) {
        					
        					if (record.get('INPUT_CNT') != record.get('SETTLE_CNT')) {
								return 'boldText3';						
							} else {
								return 'boldText2';
							}
        				}
        			},
                    features: [{
                        ftype: 'summary',
                        dock: 'bottom'
                    }],        			
        			columns: [
        				{
                            xtype: 'rownumberer',
                            dataIndex: 'string',
                            text: 'No',
                            summaryType: 'sum',
                            summaryRenderer: function(value, summaryData, dataIndex, metaData) {
                                metaData.style = 'border-bottom:2px solid #32404E;color:#32404E';
                                return '합계';
                            }                            
                        },
                        {
                            xtype: 'checkcolumn',
                            style: 'text-align:center;',
                            width: 60,
                            dataIndex: 'INPUT_VC_FLAG',
                            align: 'center',
                            text: '매입처리<br>여부',
                            menuDisabled: false,
                            sortable: false,
                            disabled : true,
                            
                        }, 
                        {
                            xtype: 'checkcolumn',
                            style: 'text-align:left;',
                            width: 80,
                            dataIndex: 'INPUT_VC_NO',
                            align: 'center',
                            text: '',
                            menuDisabled: false,
                            hidden : true
                        }, 
                        {
                        	xtype : 'gridcolumn',
                        	align: 'center',
                            width: 100,
                            dataIndex: 'CUSTOMER_CODE',
                            text: '고객사코드',
                            menuDisabled: 'false',
                            sortable: false,
                            hidden : true
                        },
                        {
                        	xtype : 'gridcolumn',
                        	style: 'text-align:left;',
                            width: gColdWidth_CustomerName,
                            dataIndex: 'CUSTOMER_NAME',
                            text: '매입처',
                            menuDisabled: 'false',
                            sortable: false,
                        },
                        {
                        	xtype : 'numbercolumn',
                        	style: 'text-align:center;',
                            dataIndex: 'INPUT_CNT',
                            menuDisabled: 'false',
                            sortable: false,
                            align : 'end',
                            width:40,
                            format: '0,000',
//                            text: '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>수량',
                            text: '입고<br>건수',
                            menuDisabled: 'false'
                        },
                        {
                        	xtype : 'numbercolumn',
                        	style: 'text-align:center;',
                            dataIndex: 'INPUT_AMOUNT',
                            menuDisabled: 'false',
                            sortable: false,
                            align : 'end',
                            width:gColdWidth_Price,
                            format: '0,000.0',
//                            text: '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>수량',
                            text: '입고<br>금액',
                            menuDisabled: 'false',
                            summaryType: 'sum',
                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                if (value > 0) {
                                    metaData.style = 'border-bottom:2px solid #32404E;color:#32404E';
                                    return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                                    
                                }
                            }
                        },
                        {
                        	xtype : 'numbercolumn',
                        	style: 'text-align:center;',
                            dataIndex: 'SETTLE_CNT',
                            menuDisabled: 'false',
                            sortable: false,
                            align : 'end',
                            width:40,
                            format: '0,000',
//                            text: '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>수량',
                            text: '마감<br>건수',
                            menuDisabled: 'false'
                        },
                        {
                        	xtype : 'numbercolumn',
                        	style: 'text-align:center;',
                            dataIndex: 'SETTLE_AMOUNT',
                            menuDisabled: 'false',
                            sortable: false,
                            align : 'end',
                            width : gColdWidth_Price,
                            format: '0,000.0',
//                            text: '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>수량',
                            text: '마감<br>금액',
                            menuDisabled: 'false',
                            summaryType: 'sum',
                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                if (value > 0) {
                                    metaData.style = 'border-bottom:2px solid #32404E;color:#32404E';
                                    return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
                                    
                                }
                            }
                        },
                        {
                        	xtype : 'gridcolumn',
                        	align: 'left',
                            width: gColdWidth_BaseNm,
                            dataIndex: 'INPUT_EMP_NAME',
                            text: '담당자',
                            menuDisabled: 'false',
                            sortable: false,
//                            hidden : true
                        },
                        {
                        	xtype : 'gridcolumn',
                        	align: 'left',
                            width: gColdWidth_DeptNm,
                            dataIndex: 'INPUT_DEPT_NAME',
                            text: '담당부서',
                            menuDisabled: 'false',
                            sortable: false,
                        },
                        
        			]
        		
                },
                {
                    xtype: 'gridpanel',
					flex: 3,
					region: 'center',
                    itemId : 'grid_02',
                    bind: {
        				store: '{store_02}'
        			},
        			viewConfig: {
        				emptyText: '<center>데이터가 없습니다.</center>',
        				stripeRows: false,
        				enableTextSelection: true
        			},
        			plugins: [
        				{
        					ptype: 'cellediting',
        					clicksToEdit: 1,
        				},
        				{
        					ptype: 'gridexporter'
        				}
        			], 
        			features: [{
			            ftype: 'summary',
			            dock: 'bottom'
			        }],
                    columns: [
                        {
                            xtype: 'rownumberer',
                            dataIndex: 'string',
                            text: 'No',
                            locked : true,
                            summaryType: 'sum',
					        summaryRenderer: function(value, summaryData, dataIndex) {
					        	return '합계';
					        }
                        },
                        {
                            xtype: 'checkcolumn',
                            dataIndex: 'CHECK_FLAG',
            				headerCheckbox: true,
                            text: '선택',
                            menuDisabled: 'false',
                            sortable : false,
                            locked : true,
                            hidden : false,
                            listeners: {
                            	headercheckchange : 'onHeaderCheckChange'
                            }
                        }, 
                        {
                            xtype: 'checkcolumn',
                            dataIndex: 'INPUT_VC_FLAG',
            				headerCheckbox: false,
                            text: '매입전표<br>여부',
                            disabled : true,
                            locked : true,
                            hidden : true,
                        },
                        {
                            xtype: 'checkcolumn',
                            dataIndex: 'INPUT_CLOSING_FLAG',
            				headerCheckbox: false,
                            text: '매입마감<br>여부',
                            menuDisabled: 'false',
                            sortable: false,
                            disabled : true,
                            hidden : true
                        },
                        {
                        	xtype : 'gridcolumn',
                            dataIndex: 'CUSTOMER_NAME',
                            text: '매입처',
                            menuDisabled: 'false',
                            sortable: false,
                            locked : true,
                        },
                        {
                        	xtype: 'datecolumn',
                            dataIndex: 'VC_REQ_MONTH',
                            text: '마감월',
                            menuDisabled: 'false',
                            sortable: false,
                            lockable: false,
                            locked : true
                        },
                        {
                        	xtype: 'gridcolumn',
                            dataIndex: 'IMPORT_FLAG_NAME',
                            text: '수입<br>구분',
                            locked : true
                        },
                        {
                        	xtype: 'gridcolumn',
                            dataIndex: 'ORDER_GBN_NAME',
                            text: '발주<br>구분',
                            locked : true
                        },
                        {
                        	xtype: 'gridcolumn',
                            dataIndex: 'MATERIAL_CODE',
                            text: '품목코드',
                            menuDisabled: 'false',
                            sortable: false,
                            locked : true,
                            renderer: 'onRenderer'
                        },
                        {
                        	xtype: 'gridcolumn',
                            dataIndex: 'MATERIAL_NAME',
                            text: '품목명',
                            menuDisabled: 'false',
                            sortable: false,
                            locked : true,
                            renderer: 'onRenderer'
                        },
                        {
                        	xtype: 'gridcolumn',
                            dataIndex: 'MATERIAL_SPEC',
                            text: '규격',
                            menuDisabled: 'false',
                            sortable: false,
                            renderer: 'onRenderer'
                        },
                        {
                            xtype: 'gridcolumn',
                            dataIndex: 'PART_NO',
                            text: 'Part No',
        					menuDisabled: true,
        					renderer: 'onRenderer'
                        }, 
                        {
                            xtype: 'gridcolumn',
                            dataIndex: 'MANUFACTORY',
                            text: '제조사',
                            menuDisabled: 'false',
                            sortable: false,
                        },
                         
                        {
                        	xtype: 'gridcolumn',
                            dataIndex: 'UNIT_NAME',
                            text: '단위',
                        },
                        {
                            xtype: 'datecolumn',
                            dataIndex: 'EXPIRE_DATE',
        					menuDisabled: true,
                            sortable: false,
                            text: '유통기한',
                            hidden : true
                        },  
                        {
                            xtype: 'datecolumn',
                            dataIndex: 'MANUFACTURE_DATE',
        					menuDisabled: true,
                            sortable: false,
                            text: '제조일자',
                            hidden : true
                        },
                        {
                        	xtype : 'numbercolumn',
                            dataIndex: 'INPUT_QTY',
                            text: '입고량',
                            menuDisabled: 'false',
                            sortable: false,
                        },
                        {
                        	xtype : 'numbercolumn',
                            dataIndex: 'OLD_INPUT_QTY',
                            text: '기입고량',
                            menuDisabled: 'false',
                            sortable: false,
                            hidden : true
                        },
                        {
                        	xtype : 'numbercolumn',
                            dataIndex: 'CHA_QTY',
                            text: '차이량',
                            menuDisabled: 'false',
                            sortable: false,
                            hidden : true,
                            width: 120
                        },
                        {
                            xtype : 'numbercolumn',
                            dataIndex: 'INPUT_UPRICE',
                            text: '입고단가',
                            menuDisabled: 'false',
                            sortable: false,
                        },
                        {
                        	xtype: 'numbercolumn',
                            dataIndex: 'INPUT_AMOUNT',
                            text: '입고액',
                            menuDisabled: 'false',
                            sortable: false,
                            summaryType: 'sum',
        					summaryRenderer: function (value, summaryData, dataIndex, metaData) {
					        	if (value > 0) {
		                            metaData.style = 'border-bottom:2px solid #32404E;color:#32404E';
		                            return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
		                        }
					        }
                        },
                        {
                            xtype : 'numbercolumn',
                            dataIndex: 'INPUT_VAT_AMT',
                            text: '부가세',
                            menuDisabled: 'false',
                            sortable: false,
                        },
                        {
                        	xtype: 'gridcolumn',
                            dataIndex: 'WAREHOUSE_CODE',
                            text: '창고',
                            menuDisabled: 'false',
                            sortable: false,
                            hidden : true                        
                        },
                        {
                        	xtype: 'gridcolumn',
                            dataIndex: 'WAREHOUSE_NAME',
                            text: '창고',
                            menuDisabled: 'false',
                            sortable: false,
                        },
                        {
                        	xtype: 'gridcolumn',
                            dataIndex: 'WL_CODE',
                            text: 'LOCATION_CODE',
                            menuDisabled: 'false',
                            sortable: false,
                            hidden : true                        
                        },
                        {
                        	xtype: 'gridcolumn',
                            dataIndex: 'WL_NAME',
                            name: 'LOCATION_NAME',
                            text: 'LOCATION',
                            menuDisabled: 'false',
                            sortable: false,
							hidden : false
                        },
                        {
                            xtype: 'gridcolumn',
                            dataIndex: 'USE_NAME',
                            text: '사용</br>용도',
                            menuDisabled: 'false',
                            sortable: false
                        },
                        {
                        	xtype: 'gridcolumn',
                            dataIndex: 'REMARK',
                            text: '비고',
                            menuDisabled: 'false',
                            sortable: false,
                        },

                        {
                        	xtype: 'gridcolumn',
                            dataIndex: 'INPUT_NO',
                            text: '입고번호',
                            menuDisabled: 'false',
                            sortable: false,
                            lockable: false,
                            width: gColdWidth_MainKeyNo,
                            
                            
                        },
                        {
                            xtype: 'datecolumn',
                            dataIndex: 'INPUT_DATE',
        					menuDisabled: true,
                            sortable: false,
                            text: '입고일자',

                        },
                        {
                            xtype: 'gridcolumn',
                            dataIndex: 'INSPECT_NO',
                            text: 'INSPECT_NO',
                            menuDisabled: 'false',
                            sortable: false,
        					hidden : true
                        },
                        {
							 xtype : 'gridcolumn',
							 dataIndex: 'SYSTEM_LOT_NO',
							 text: '시스템<br>LOT번호',
							 menuDisabled: 'false',
							 sortable: false ,
							 hidden : true
                       }
        			]                
                }
            ]
        },
        {
            layout: 'center',
            style: 'border-bottom:1px solid #eee;',
            bodyPadding: '5 0',
            items: [
                {
                    xtype: 'fieldcontainer',
                    layout: 'hbox',
                    items: [
                        {
                            xtype: 'button',
                            itemId: 'btn_MoveOutPlan',
                            text: '<span style="font-size:14px;">매입전표처리대상 적용</span>',
                            ui: 'btnCls_other2',
                            padding: 7,
                            iconCls: 'x-fa fa-angle-double-down fa-2x',
                        },
                    ]
                }
            ]
        },
        {
            xtype: 'gridpanel',
			flex: 1,
            itemId : 'grid_03',
            bind: {
				store: '{store_03}'
			},
			viewConfig: {
				emptyText: '<center>데이터가 없습니다.</center>',
				stripeRows: false,
				enableTextSelection: true
			},
			plugins: [
				{
					ptype: 'cellediting',
					clicksToEdit: 1,
				},
				{
					ptype: 'gridexporter'
				}
			], 
			features: [{
	            ftype: 'summary',
	            dock: 'bottom'
	        }],
            tbar: [
                {
                	xtype: 'form',
                    itemId: 'form_Main',
                    flex : 1,
                    trackResetOnLoad: true, // form loadRecord시 초기값을 변경해줌
                    items: [
                        {
                            xtype: 'fieldset',
                            flex: 1,
                            collapsible: true,
                            title: '',
                            layout: {
                                type: 'vbox',
                                align: 'stretch'
                            },
                            items: [
                                {
                                    xtype: 'fieldcontainer',
                                    layout: 'hbox',
									defaults: {
										margin: '0 10 0 0'
									},
                                    items: [
                                        {
                                            xtype: 'textfield',
                                            itemId : 'tf_MainNo',
                                            name : 'INPUT_VC_NO',
                                            fieldLabel: '매입전표번호',
                                            inputType:'search',
        									triggers: {
												search: {
													cls: 'x-form-search-trigger',
							                        hideOnReadOnly: false,
										            handler: 'onOpenWindow'
										        }
					                        }
                                        },
                                        {
                                            xtype: 'datefield',
                                            itemId : 'df_AccDate',
                                            name : 'ACC_DATE',
                                            format : 'Y-m-d',
                                            fieldLabel: '회계일',
                                            value : new Date(),
        									editor: {
        										xtype: 'datefield',
        										format: 'Ymd',
        										selectOnFocus: true,
        										allowBlank: false
        									}
                                        },
                                        {
                                            xtype: 'datefield',
                                            itemId : 'df_JicDate',
                                            name : 'JIC_DATE',
                                            format : 'Y-m-d',
                                            fieldLabel: '지출요구일',
                                            value : new Date(),
        									editor: {
        										xtype: 'datefield',
        										format: 'Ymd',
        										selectOnFocus: true,
        										allowBlank: false
        									},
        		                            
                                        },   
                                        {
                                            xtype: 'textfield',
                                            name: 'INPUT_EMP_NAME',
                                            fieldLabel: '담당자',
                                            value: '관리자',
                                            readOnly : true,
        		                            readOnlyCls: 'fieldReadOnlyCls'
                                        },
                                        {
                                            xtype: 'textfield',
                                            name: 'INPUT_DEPT_NAME',
                                            fieldLabel: '담당부서',
                                            readOnly : true,
        		                            readOnlyCls: 'fieldReadOnlyCls',
                                        },
                                        {
                                            xtype: 'button',
                                            text: '전표처리',
                                            itemId: 'btn_Jeonpyo',
                                            ui: 'btnCls_other2',
                                            margin: '0 0 0 40',
                                            hidden : false
                                        },
                                        {
                                            xtype: 'button',
                                            text: '매입처리',
                                            hidden : true
                                        }
                                       
                                    ]
                                },
                                {
                                    xtype: 'fieldcontainer',
                                    layout: 'hbox',
									defaults: {
										margin: '0 10 0 0'
									},
                                    items: [
//                                        {
//                                            xtype: 'textfield',
//                                            name: 'INPUT_EMP_NAME',
//                                            fieldLabel: '담당자',
//                                            value: '관리자',
//                                            readOnly : true,
//        		                            readOnlyCls: 'fieldReadOnlyCls'
//                                        },
//                                        {
//                                            xtype: 'textfield',
//                                            name: 'INPUT_DEPT_NAME',
//                                            fieldLabel: '담당부서',
//                                            readOnly : true,
//        		                            readOnlyCls: 'fieldReadOnlyCls',
//                                        },
                                        {
                                            xtype: 'textfield',
                                            itemId : 'tf_CustName',
                                            name : 'CUSTOMER_NAME',
                                            fieldLabel: '구매처',
                                            readOnly : true,
        		                            readOnlyCls: 'fieldReadOnlyCls',
                                        },
                                        {
                                            xtype: 'textfield',
                                            fieldLabel: '변경일시',
                                            hidden : true
                                        },
                                        {

                                            xtype: 'textfield',
                                            itemId : 'tf_CustCode',
                                            name : 'CUSTOMER_CODE',
                                            fieldLabel: '구매처코드',
                                            hidden : false
                                        },
                                        {

                                            xtype: 'textfield',
                                            itemId : 'tf_BusinessNo',
                                            name : 'BUSINESS_NO',
                                            fieldLabel: '사업장번호',
                                            hidden : false
                                        },     
                                        {
                                            xtype: 'numberfield',
                                            itemId : 'nf_InputAmount',
                                            fieldStyle: 'text-align:right;',
                                            name : 'INPUT_AMOUNT',
                                            fieldLabel: '입고금액',
        		                            readOnly : true,
        		                            readOnlyCls: 'fieldReadOnlyCls',
                                        },
                                        {
                                            xtype: 'numberfield',
                                            itemId : 'nf_TaxAmount',
                                            fieldStyle: 'text-align:right;',
                                            fieldLabel: '부가세',
                                            readOnly : true,
                                            hidden : true
                                        },
                                        {
                                            xtype: 'numberfield',
                                            itemId : 'nf_SettleAmount',
                                            fieldStyle: 'text-align:right;',
                                            name : 'SETTLE_AMOUNT',
                                            fieldLabel: '매입결제금액',
        		                            readOnly : true,
        		                            readOnlyCls: 'fieldReadOnlyCls',
                                        },
                                        {
                                            xtype: 'textfield',
                                            fieldLabel: '변경자',
                                            hidden : true
                                        },
                                        {
                                            xtype: 'textfield',
                                            name : 'SLIP_FLAG',
                                            itemId : 'tf_Main_SlipFlag', 
                                            fieldLabel: '전표처리여부',
                                            hidden : true
                                        }
                                    ]
                                }
                            ]
                        }
                    ]
                },
            ],
            columns: [
                {
                    xtype: 'rownumberer',
                    text: 'No',
                    locked : true,
                    summaryType: 'sum',
			        summaryRenderer: function(value, summaryData, dataIndex) {
			        	return '합계';
			        }
                },
                { 
                    xtype: 'checkcolumn',
                    dataIndex: 'CHECK_FLAG',
    				headerCheckbox: true,
                    text: '선택',
                    menuDisabled: 'false',
                    sortable : false,
                    hidden : true
                }, 
                {
                    xtype: 'checkcolumn',
                    dataIndex: 'INPUT_VC_FLAG',
    				headerCheckbox: false,
                    text: '매입전표<br>여부',
                    disabled : true,
                    locked : true,
                    hidden : true,
                },
                {
                    xtype: 'checkcolumn',
                    dataIndex: 'INPUT_CLOSING_FLAG',
    				headerCheckbox: false,
                    text: '매입마감<br>여부',
                    menuDisabled: 'false',
                    sortable: false,
                    disabled : true,
                    hidden : true
                },

                {
                	xtype: 'datecolumn',
                    dataIndex: 'VC_REQ_MONTH',
                    text: '마감월',
                    menuDisabled: 'false',
                    sortable: false,
                    lockable: false,
                    locked : true
                },
                {
                	xtype: 'gridcolumn',
                    dataIndex: 'IMPORT_FLAG_NAME',
                    text: '수입<br>구분',
                    locked : true
                },
                {
                	xtype: 'gridcolumn',
                    dataIndex: 'ORDER_GBN_NAME',
                    text: '발주<br>구분',
                    locked : true
                },
                {
                	xtype: 'gridcolumn',
                    dataIndex: 'MATERIAL_CODE',
                    text: '품목코드',
                    menuDisabled: 'false',
                    sortable: false,
                    locked : true,
                    renderer: 'onRenderer'
                },
                {
                	xtype: 'gridcolumn',
                    dataIndex: 'MATERIAL_NAME',
                    text: '품목명',
                    menuDisabled: 'false',
                    sortable: false,
                    locked : true,
                    renderer: 'onRenderer'
                },
                {
                	xtype: 'gridcolumn',
                    dataIndex: 'MATERIAL_SPEC',
                    text: '규격',
                    menuDisabled: 'false',
                    sortable: false,
                    renderer: 'onRenderer'
                },
                {
                    xtype: 'gridcolumn',
                    dataIndex: 'PART_NO',
                    text: 'Part No',
					menuDisabled: true,
					renderer: 'onRenderer'
                }, 
                {
                    xtype: 'gridcolumn',
                    dataIndex: 'MANUFACTORY',
                    text: '제조사',
                    menuDisabled: 'false',
                    sortable: false,
                    width : gColdWidth_Manufactory
                },
                 
                {
                	xtype: 'gridcolumn',
                    dataIndex: 'UNIT_NAME',
                    text: '단위',
                },
                {
                    xtype: 'datecolumn',
                    dataIndex: 'EXPIRE_DATE',
					menuDisabled: true,
                    sortable: false,
                    text: '유통기한',
                    hidden : true
                },  
                {
                    xtype: 'datecolumn',
                    dataIndex: 'MANUFACTURE_DATE',
					menuDisabled: true,
                    sortable: false,
                    text: '제조일자',
                    hidden : true
                },
                {
                	xtype : 'numbercolumn',
                    dataIndex: 'INPUT_QTY',
                    text: '입고량',
                    menuDisabled: 'false',
                    sortable: false,
                },
                {
                	xtype : 'numbercolumn',
                    dataIndex: 'OLD_INPUT_QTY',
                    text: '기입고량',
                    menuDisabled: 'false',
                    sortable: false,
                    hidden : true
                },
                {
                	xtype : 'numbercolumn',
                    dataIndex: 'CHA_QTY',
                    text: '차이량',
                    menuDisabled: 'false',
                    sortable: false,
                    hidden : true,
                },
                {
                    xtype : 'numbercolumn',
                    dataIndex: 'INPUT_UPRICE',
                    text: '입고단가',
                    menuDisabled: 'false',
                    sortable: false,
                },
                {
                	xtype: 'numbercolumn',
                    dataIndex: 'INPUT_AMOUNT',
                    text: '입고액',
                    menuDisabled: 'false',
                    sortable: false,
                    summaryType: 'sum',
					summaryRenderer: function (value, summaryData, dataIndex, metaData) {
			        	if (value > 0) {
                            metaData.style = 'border-bottom:2px solid #32404E;color:#32404E';
                            return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                        }
			        }
                },
                {
                	xtype: 'gridcolumn',
                    dataIndex: 'WAREHOUSE_CODE',
                    text: '창고',
                    menuDisabled: 'false',
                    sortable: false,
                    hidden : true                        
                },
                {
                	xtype: 'gridcolumn',
                    dataIndex: 'WAREHOUSE_NAME',
                    text: '창고',
                    menuDisabled: 'false',
                    sortable: false,
                },
                {
                	xtype: 'gridcolumn',
                    dataIndex: 'WL_CODE',
                    text: 'LOCATION_CODE',
                    menuDisabled: 'false',
                    sortable: false,
                    hidden : true                        
                },
                {
                	xtype: 'gridcolumn',
                    dataIndex: 'WL_NAME',
                    name: 'LOCATION_NAME',
                    text: 'LOCATION',
                    menuDisabled: 'false',
                    sortable: false,
					hidden : false
                },
                {
                    xtype: 'gridcolumn',
                    dataIndex: 'USE_NAME',
                    text: '사용</br>용도',
                    menuDisabled: 'false',
                    sortable: false
                },
                {
                	xtype: 'gridcolumn',
                    dataIndex: 'REMARK',
                    text: '비고',
                    menuDisabled: 'false',
                    sortable: false,
                },

                {
                	xtype: 'gridcolumn',
                    dataIndex: 'INPUT_NO',
                    text: '입고번호',
                    menuDisabled: 'false',
                    sortable: false,
                    lockable: false,
                    width: gColdWidth_MainKeyNo,
                    
                    
                },
                {
                    xtype: 'datecolumn',
                    style: 'text-align:center;',
                    dataIndex: 'INPUT_DATE',
					menuDisabled: true,
                    sortable: false,
                    text: '입고일자',

                },
                {
                    xtype: 'gridcolumn',
                    dataIndex: 'INSPECT_NO',
                    text: 'INSPECT_NO',
                    menuDisabled: 'false',
                    sortable: false,
					hidden : true
                },
                {
					 xtype : 'gridcolumn',
					 dataIndex: 'SYSTEM_LOT_NO',
					 text: '시스템<br>LOT번호',
					 menuDisabled: 'false',
					 sortable: false ,
					 hidden : true
               }
			]  	
        }
    ]
});