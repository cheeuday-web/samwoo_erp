/***************************************************************************
 * 프로그램명 : 품질관리>기준정보>성적서등록
 * 파  일  명 : WQC203_VW
 * 작  성  자 : 김창영
 * 작  성  일 : 2020.08.07
 * 수정이력 
 *    1. 2020.08.07
 *       - 수정자   : 김창영
 *       - 수정내역 : 

 * 설      명 : 성적서양식등록 View
 ***************************************************************************/

Ext.define('iPlusERP.view.QC.WQC200.WQC203_VW', {
    extend: 'Ext.panel.Panel',
    xtype: 'WQC203_VW',
    
    controller: 'WQC203_CT',
    viewModel: {
    	type: 'WQC203_ST'
    },
    flex: 1,
    layout: {
        type: 'vbox',
        align: 'stretch'
    },
    dockedItems: [
    	{
			xtype: 'commonToolbar2',
		}
	],
    items: [
        {
            xtype: 'panel',
            flex: 1,
            layout: {
                type: 'hbox',
                align: 'stretch',
                padding: '0 10'
            },
            items: [
                {
                    xtype: 'gridpanel',
                    flex: 0.9,
                    itemId: 'mainGrid',
                    margin: '0 10 0 0',
                    padding: 0,
                    dockedItems: [
                        {
                            xtype: 'toolbar',
                            dock: 'top',
                            padding: '0 0 5 0',
                            items: [
                                {
                                    xtype: 'fieldset',
                                    width: 760,
                                    scrollable: 'horizontal',
                                    padding: '0 0 5 10',
                                    collapsible: true,
                                    title: '<span style="color:' + gPointColor2 + ';font-weight:bold;">조회조건</span>',
                					style: 'border:2px solid ' + gPointColor2,  
                                    layout: {
                                        type: 'hbox',
                                        align: 'stretch'
                                    },
                                    items: [
                                        {
                                            xtype: 'fieldcontainer',
                                            margin: '0 0 0 0',
                                            padding: '0 0 1 0',
                                            fieldLabel: 'Label',
                                            hideLabel: true,
                                            layout: {
                                                type: 'vbox',
                                                align: 'stretch'
                                            },
                                            items: [
                                            	{
                                                    xtype: 'fieldcontainer',
                                                    margin: '0 0 0 35',
                                                    padding: '0 0 1 0',
                                                    fieldLabel: 'Label',
                                                    hideLabel: true,
                                                    layout: {
                                                        type: 'hbox',
                                                        align: 'stretch'
                                                    },
                                                    items: [
                                                    	{
                        									xtype: 'combobox',
                        									itemId: 'cboPlant',
                        									width: 150,
                        									fieldLabel: '사업장',
                                                            labelAlign: 'right',
                                                            labelSeparator: ' ',
                                                            labelWidth: 55,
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
                        									value: '001'
                        								},
                        								{
                                                            xtype: 'tagfield',
                        									itemId: 'cbo_OrderGubun2',
//                        									margin: '0 15 0 188',
//                                                            width: 325,
                                                            emptyText: '수주구분(중)',
                        									autoEl: {
                        										'data-qtip': "수주구분(중)"
                        									},
                        									queryMode: 'local',
                        									displayField: 'CODE_NAME',
                        									valueField: 'CODE_ID',
                        									bind: {
                        										store: '{cboStore_GBN5}'
                        									},
                        									publishes: 'value',
                        									forceSelection: true,
	                    									editable: true,
                        									filterPickList: true
                                            			},
                                                        {
                        									xtype: 'combobox',
                        									itemId: 'cbo_InspectFlag',
                        									margin: '0 0 0 21.5',
                        									fieldLabel: '성적서 등록여부',
                        									labelAlign: 'right',
                        									labelSeparator: ' ',
                        									labelWidth: 90,
                        									width: 280,
                        									queryMode: 'local',
                        									displayField: 'CODE_NAME',
                        									valueField: 'CODE_ID',
                        									bind: {
                        										store: '{cboStore_InspectFlag}'
                        									},
                        									value: '0',
                        									editable: false
                        								},
                                                    ]
                                                },
                                                {
                                                    xtype: 'fieldcontainer',
                                                    margin: '0 0 0 35',
                                                    padding: '0 0 1 0',
                                                    fieldLabel: 'Label',
                                                    hideLabel: true,
                                                    layout: {
                                                        type: 'hbox',
                                                        align: 'stretch'
                                                    },
                                                    items: [
                                                        {
                                                            xtype: 'datefield',
                                                            margin: '0 0 1 15',
                                                            width: 150,
                                                            format : 'Y-m-d',
                                                            itemId: 'Prod_To_Date',
                                                            fieldLabel: '출하일',
                                                            labelAlign: 'right',
                                                            labelSeparator: ' ',
                                                            labelWidth: 40,
                                                            value: Ext.Date.add(new Date(),Ext.Date.DAY, -7)
                                                        },
                                                        {
                                                            xtype: 'label',
                                                            padding: '5 7 0 7',
                                                            text: '~'
                                                        },
                                                        {
                                                            xtype: 'datefield',
                                                            margin: '0 10 0 0',
                                                            width: 111,
                                                            format : 'Y-m-d',
                                                            itemId: 'Prod_From_Date',
                                                            labelAlign: 'right',
                                                            labelSeparator: ' ',
                                                            labelWidth: 60,
                                                            value : new Date()
                                                        },
                                                        {

                                                            xtype: 'fieldcontainer',
                                                            margin: '0 0 0 25',
                                                            padding: '0 0 1 0',
                                                            fieldLabel: 'Label',
                                                            hideLabel: true,
                                                            layout: {
                                                                type: 'hbox',
                                                                align: 'stretch'
                                                            },
                                                            items: [
                                                            	{
                                                                    xtype: 'checkboxfield',
                                                                    itemId: 'ORDER_CHECK',
                                                                    margin: '0 0 0 0',
                                                                    labelAlign: 'right',
                                                                    boxLabel: '',
                                                                    value: false
                                                                },
                                                                {
                                                                    xtype: 'datefield',
                                                                    margin: '0 0 1 0',
                                                                    width: 180,
                                                                    format : 'Y-m-d',
                                                                    itemId : 'Order_To_Date',
                                                                    fieldLabel: '수주접수일',
                                                                    labelAlign: 'right',
                                                                    labelSeparator: ' ',
                                                                    labelWidth: 65,
                                                                    value: Ext.Date.add(new Date(),Ext.Date.DAY, -7)
                                                                },
                                                                {
                                                                    xtype: 'label',
                                                                    padding: '5 7 0 7',
                                                                    text: '~'
                                                                },
                                                                {
                                                                    xtype: 'datefield',
                                                                    margin: '0 10 0 0',
                                                                    width: 110,
                                                                    itemId : 'Order_From_Date',
                                                                    format : 'Y-m-d',
                                                                    labelAlign: 'right',
                                                                    labelSeparator: ' ',
                                                                    labelWidth: 60,
                                                                    value : new Date()
                                                                }
                                                            ]
                                                        
                                                        }
                                                        
                                                    ]
                                                },
                                                
                                                {
                                                    xtype: 'fieldcontainer',
                                                    flex: 1,
                                                    margin: '0 0 1 0',
                                                    padding: '0 0 1 0',
                                                    fieldLabel: 'Label',
                                                    hideLabel: true,
                                                    layout: {
                                                        type: 'hbox',
                                                        align: 'stretch'
                                                    },
                                                    items: [
                                                    	{
                                                            xtype: 'textfield',
                                                            margin: '0 13 0 0',
                                                            flex: 1,
                                                            itemId : 'tf_Customer_Name',
                                                            fieldLabel: '수주처통합검색',
                                                            enableKeyEvents: true,
                                                            labelAlign: 'right',
                                                            labelSeparator: ' ',
                                                            labelWidth: 90,
                                                            triggers: {
                 										        clear: {
                 					                                cls: 'x-form-clear-trigger',
                 							                        hideOnReadOnly: false,
                 							                        hidden: true,
                 					                                handler: 'onClearTrigger'
                 					                            }
                 											}
                                                        }
                                                    ]
                                                },
                                                {
                                                    xtype: 'fieldcontainer',
                                                    flex: 1,
                                                    margin: '0 0 1 0',
                                                    padding: '0 0 1 0',
                                                    fieldLabel: 'Label',
                                                    hideLabel: true,
                                                    layout: {
                                                        type: 'hbox',
                                                        align: 'stretch'
                                                    },
                                                    items: [
                                                    	{
                                                            xtype: 'textfield',
                                                            margin: '0 13 0 0',
                                                            flex: 1,
                                                            itemId : 'tf_Item_Name',
                                                            fieldLabel: '품목통합검색',
                                                            emptyText: '폼목코드, 품목명, 규격, Part No, 제조사, S/No, 제조번호',
                                                            enableKeyEvents: true,
                                                            labelAlign: 'right',
                                                            labelSeparator: ' ',
                                                            labelWidth: 90,
                                                            triggers: {
                 										        clear: {
                 					                                cls: 'x-form-clear-trigger',
                 							                        hideOnReadOnly: false,
                 							                        hidden: true,
                 					                                handler: 'onClearTrigger'
                 					                            }
                 											}
                                                        },
                                                    ]
                                                },
                                            ]
                                        }
                                    ]
                                }
                            ]
                        }
                    ],
                    bind: {
        				store: '{gridStore_01}'
        			},
//        			columnLines: true,
        			viewConfig: {
        				emptyText: '<center>데이터가 없습니다.</center>',
        				stripeRows: false,
        				enableTextSelection: true,        				
        			},
        			plugins: [
        				{
        					ptype: 'gridexporter'
        				}
        			],
        			features: [
        				{
        					ftype: 'summary',
        					dock: 'bottom'
        				}
        			],        			
                    columns: [
                        {
                            xtype: 'rownumberer',
                            style: 'text-align:center;',
                            align: 'center',
                            menuDisabled: true,
            				sortable: false,
            				draggable: false,
                            dataIndex: 'string',
                            text: 'No'
                        },
                        {
                            xtype: 'gridcolumn',
                            style: 'text-align:center;',                            
                            width: 50,
                            align: 'center',
                            dataIndex: 'INSPECT_FLAG',
                            sortable: true,
        					menuDisabled: true,
                            text: '성적서',
                            renderer: function (value, meta, record) {
                                if (value == '1') {
                                	meta.tdStyle = 'border:1px solid #3867E8;color:#3867E8;';
                                    value = '등록';
                                } else {
                                    meta.tdStyle = 'background-color:#03CF5D;border:1px solid #03CF5D;color:#fff;';
                                    value = '미등록';
                                } 
                                return value;
                            }
                        },
                        {
        					xtype: 'gridcolumn',
        					dataIndex: 'M_CUSTOMER_NAME',
        					text: '거래처',
        					width: gColdWidth_CustomerName,
        					exportStyle: {
                            	width: 400
        					},
        				},
                        {
                            xtype: 'gridcolumn',
                            style: 'text-align:center;',
                            align: 'center',
                            width: gColdWidth_MainKeyNo,
                            dataIndex: 'ORDER_NO',
                            menuDisabled: true,
                            draggable: false,
            				sortable: false,
                            text: '수주번호'
                        },
                        {
                            xtype: 'gridcolumn',
                            style: 'text-align:center;',
                            align: 'center',
                            width: gColdWidth_MainKeyNo,
                            dataIndex: 'SHIPPING_NO',
                            menuDisabled: true,
                            draggable: false,
            				sortable: false,
                            text: '출하번호'
                        },
                        {
                        	xtype: 'numbercolumn',
                        	style: 'text-align:center;',
                        	align: 'end',
                        	hidden: true,
                        	dataIndex: 'SHIP_UNIT_QTY',
                        	width: 50,
                        	text: '수량',
                        	format: '0,000.0'
                        },
        				{
        					xtype: 'gridcolumn',
        					align: 'left',
        					dataIndex: 'M_SALE_CHARGE_NAME',
        					width : 70,
        					text: '영업담당자',
        					exportStyle: {
                            	width: 140
                            },
        				},
        				{
        					xtype: 'gridcolumn',
        					dataIndex: 'ORDER_GUBUN_NAME1',
        					align: 'left',
        					width : 70,
        					text: '수주구분<br>(대)',
        					exportStyle: {
                            	width: 140
                            },
        				},
        				{
        					xtype: 'gridcolumn',
        					dataIndex: 'ORDER_GUBUN_NAME2',
        					align: 'left',
        					width : 70,
        					text: '수주구분<br>(중)',
        					exportStyle: {
                            	width: 140
                            },
        				},
        				{
        					xtype: 'gridcolumn',
        					dataIndex: 'ORDER_GUBUN_NAME3',
        					align: 'left',
        					width : 70,
        					text: '수주구분<br>(소)',
        					exportStyle: {
                            	width: 140
                            },
        				},
        				{
        					xtype: 'gridcolumn',
        					dataIndex: 'M_ORDER_GBN',
        					align: 'center',
        					width : 60,
        					text: '회계구분',
        					renderer: 'onRenderer_OrderGbn',
        					exportRenderer: true,
        					exportStyle: {
        						alignment: { horizontal: 'center' },
                            	width: 140
                            },
        				},
        				{
        					xtype: 'datecolumn',
        					align: 'center',
        					format : 'Y-m-d',
        					dataIndex: 'M_ORDER_DATE',
        					width: 80,
        					text: '수주일',
        					exportRenderer: true,
        					exportStyle: {
        						alignment: { horizontal: 'center' },
                            	width: 140
                            },
        				},
        				{
        					xtype: 'datecolumn',
        					align: 'center',
        					format : 'Y-m-d',
        					dataIndex: 'SHIPPLAN_DATE',
        					width: 80,
        					text: '배송일',
        					exportRenderer: true,
        					exportStyle: {
        						alignment: { horizontal: 'center' },
                            	width: 140
                            },
        				},
        				{
        					xtype: 'datecolumn',
        					align: 'center',
        					format : 'Y-m-d',
        					dataIndex: 'SHIPPING_DATE',
        					width: 80,
        					text: '출하일',
        					exportRenderer: true,
        					exportStyle: {
        						alignment: { horizontal: 'center' },
                            	width: 140
                            },
        				},
        				{
        					xtype: 'gridcolumn',
        					dataIndex: 'MATERIAL_CODE',
        					align: 'center',
        					text: '품목코드',
        					width: gColdWidth_MaterialCode,
        					exportStyle: {
                            	width: 140
                            },
        				},
        				{
        					xtype: 'gridcolumn',
        					dataIndex: 'MATERIAL_NAME',
        					text: '품목명',
        					width: gColdWidth_MaterialName,
        					exportStyle: {
                            	width: 400
                            },
        				},
        				{
        					xtype: 'gridcolumn',
        					dataIndex: 'MATERIAL_SPEC',
        					text: '규격',
        					width: gColdWidth_MaterialSpec,
        					exportStyle: {
                            	width: 400
                            },
        				},
        				{
        					xtype: 'gridcolumn',
        					dataIndex: 'PART_NO',
        					text: 'Part No',
        					width: gColdWidth_PartNo,
        					exportStyle: {
                            	width: 400
                            },
        				},
        				{
        					xtype: 'gridcolumn',
        					dataIndex: 'MANUFACTORY',
        					text: '제조사',
        					width: gColdWidth_Manufactory,
        					exportStyle: {
                            	width: 140
                            },
        				},
        				{
        					xtype: 'gridcolumn',
        					align: 'center',
        					width: 40,
        					dataIndex: 'UNIT_NAME',
        					text: '단위',
        					exportStyle: {
        						alignment: { horizontal: 'center' },
                            	width: 100
                            },
        				},
        				{
        					xtype: 'numbercolumn',
        					align: 'end',
        					dataIndex: 'ORDER_UNIT_QTY',
        					width: 80,
        					text: '출하계획량',
        					exportRenderer: true,
                            exportStyle: {
        						alignment: { horizontal: 'right' },
                            	width: 120
                            },
        				},
        				{
        					xtype: 'numbercolumn',
        					align: 'end',
        					dataIndex: 'SHIP_UNIT_QTY',
        					width: 80,
        					text: '출하량',
        					summaryType: 'sum',
        					summaryRenderer: function(value, summaryData, dataIndex, metaData) {
        						if (value > 0) {
        							metaData.style = 'border-bottom:2px solid #3867E8;color:#3867E8';
        							return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
        						}
        					},
        					exportRenderer: true,
                            exportStyle: {
        						alignment: { horizontal: 'right' },
                            	width: 120
                            },
                            exportSummaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                if (value > 0) {
                                    return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                }
                            },
        				},
        				{
        					xtype: 'gridcolumn',                    
        					dataIndex: 'SERIAL_NO',
        					text: 'S/NO',
        					autoSizeColumn: true,
        					exportStyle: {
                            	width: 400
                            },
        				},
        				{
        					xtype: 'gridcolumn',                    
        					dataIndex: 'PRODUCT_SERIAL_NO',
        					text: '제조번호',
        					autoSizeColumn: true,
        					exportStyle: {
                            	width: 200
        					},
        				},
        				{
        					xtype: 'datecolumn',
        					align: 'center',
        					format: 'Y-m-d',
        					dataIndex: 'DELIVERY_DATE',
        					text: '납기일',
        					exportRenderer: true,
        					exportStyle: {
        						alignment: { horizontal: 'center' },
                            	width: 140
                            },
        				},
        				{
        					xtype: 'gridcolumn',
        					width: 150,
        					dataIndex: 'ORDER_DESC',
        					text: '비고(수주)',
        					exportStyle: {
                            	width: 200
                            },
        				},
        				{
        					xtype: 'gridcolumn',
        					width: 150,
        					dataIndex: 'SHIP_DESC',
        					text: '비고(출하)',
        					exportStyle: {
                            	width: 200
                            },
        				},
        				{
        					xtype: 'gridcolumn',
        					width: 150,
        					dataIndex: 'SHIPPLAN_DESC',
        					text: '비고(출하계획)',
        					exportStyle: {
                            	width: 200
                            },
        				},
        				{
        					xtype: 'gridcolumn',                    
        					dataIndex: 'CS_NO',
        					text: 'C/S No',
        					autoSizeColumn: true,
        					exportStyle: {
                            	width: 140
        					},
        				},
        				{
        					xtype: 'datecolumn',                    
        					dataIndex: 'PO_DATE',
        					align: 'center',
        					width: 80,
        					format: 'Y-m-d',
        					text: 'PO일자',
        					exportRenderer: true,
        					exportStyle: {
        						alignment: { horizontal: 'center' },
                            	width: 140
        					},
        				},
        				{
        					xtype: 'gridcolumn',                    
        					dataIndex: 'PO_NO',
        					width: 80,
        					text: 'PO/No',
        					exportStyle: {
                            	width: 140
        					},
        				},
        				{
        					xtype: 'gridcolumn',                    
        					dataIndex: 'PR',
        					width: 80,
        					text: 'PR',
        					exportStyle: {
                            	width: 140
        					},
        				},
        				{
        					xtype: 'gridcolumn',                    
        					dataIndex: 'CUST_ITEM_CODE',
        					width: 80,
        					text: '업체품목코드',
        					exportStyle: {
                            	width: 200
        					},
        				}
                    ],
                },
                {
//	            	xtype: 'panel',
	            	flex: 1,
	            	region: 'center',
	            	scrollable: true,
	            	layout: {
	            		type: 'vbox',
	            		align: 'stretch'
	            	},
	            	items: [
	            		{
	                        xtype: 'form',
	                        itemId: 'form_01',
	                        width: 1050,
	                        trackResetOnLoad: true,
	                        layout: {
	                            type: 'hbox',
	                            align: 'stretch'
	                        },
	                        items: [	                        	
                                {
                                    xtype: 'fieldset',
									title: '<span style="color:' + gPointColor2 + ';font-weight:bold;">성적서 등록 및 메인</span>',
									style: 'border:2px solid ' + gPointColor2,
									collapsible: true,
									margin: '0 0 8 0',
									height: 180,
									padding: '0 10 6 10',
									flex: 2.3,
									layout: 'hbox',				                   
                                    items: [
                                    	{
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
	                                                    padding: '0 0 1px 0'
	                                                },
	                                                items: [
	                                                	 {
	                                                        xtype: 'textfield',
	                                                        itemId: 'tf_INSPECT_NO',
	                                                        name: 'INSPECT_NO',
	                                                        margin: '0 25 0 0',
	                                                        fieldLabel: '검사번호',
	                                                        labelAlign: 'right',
	                                                        width: 334,
	                                                        labelSeparator: ' ',
	                                                        labelWidth: 90,
	                                                        editable: false,
	                                                        readOnly: true,	
	                                                        hidden: true,
		                                                },
	                                                    {
	                                                        xtype: 'textfield',
	                                                        itemId: 'tf_ORDER_NO',
	                                                        name: 'M_CUSTOMER_NAME',
	                                                        margin: '0 25 0 0',
	                                                        fieldLabel: '거래처',
	                                                        labelAlign: 'right',
	                                                        width: 334,
	                                                        labelSeparator: ' ',
	                                                        labelWidth: 90,
	                                                        editable: false,
	                                                        readOnly: true, 
	                                                    },
	                                                    {
	                                                        xtype: 'textfield',
	                                                        itemId: 'tf_ORDER_DATE',
	                                                        name: 'MATERIAL_NAME',
	                                                        margin: '0 25 0 0',
	                                                        width: 334,
	                                                        fieldLabel: '제품명',
	                                                        labelAlign: 'right',
	                                                        labelSeparator: ' ',
	                                                        labelWidth: 90,
	                                                        readOnly: true, 
	                                                        allowBlank: false,
	                                                    },
	                                                ]
	                                            },
	                                            {

	                                                xtype: 'fieldcontainer',
	                                                flex: 1,
	                                                margin: 0,
	                                                fieldLabel: 'Label',
	                                                hideLabel: true,
	                                                layout: {
	                                                    type: 'hbox',
	                                                    align: 'stretch',
	                                                    padding: '0 0 1px 0'
	                                                },
	                                                items: [
	                                                	{
	                                                        xtype: 'textfield',
	                                                        name: 'SERIAL_NO',
	                                                        margin: '0 25 0 0',
	                                                        fieldLabel: 'S/No',
	                                                        width: 334,
	                                                        labelAlign: 'right',
	                                                        labelSeparator: ' ',
	                                                        labelWidth: 90,
	                                                        editable: false,
	                                                        readOnly: true, 
	                                                    },
	                                                    {
	                                                        xtype: 'textfield',
	                                                        name: 'MATERIAL_SPEC',
	                                                        width: 334,
	                                                        margin: '0 25 0 0',
	                                                        fieldLabel: '제품규격',
	                                                        labelAlign: 'right',
	                                                        labelSeparator: ' ',
	                                                        labelWidth: 90,
	                                                        enableKeyEvents: true,
	            											readOnly: true, 
	                                                    },
	                                                ]
	                                            },
	                                            {
	                                                xtype: 'fieldcontainer',
	                                                flex: 1,
	                                                margin: 0,
	                                                fieldLabel: 'Label',
	                                                hideLabel: true,
	                                                layout: {
	                                                    type: 'hbox',
	                                                    align: 'stretch',
	                                                    padding: '0 0 1px 0'
	                                                },
	                                                items: [
	                                                    {
	                                                        xtype: 'numberfield',
	                                                        name: 'SHIP_UNIT_QTY',
	                                                        margin: '0 25 0 0',
	                                                        foramt : '0,000.0',
	                                                        fieldLabel: '출고량',
	                                                        width: 334,
	                                                        labelAlign: 'right',
	                                                        decimalPrecision: 1, 
	                                                        labelSeparator: ' ',
	                                                        labelWidth: 90,
	                                                        editable: false,	                                                        
	                                                        readOnly: true, // 여기2
	                                                    },
	                                                    {
	                                                        xtype: 'datefield',
	                                                        itemId : 'tf_Shipping_Date',
	                                                        name: 'SHIPPING_DATE',
	                                                        margin: '0 25 0 0',
	                                                        fieldLabel: '출고날짜',
	                                                        format : 'Y-m-d',
	                                                        labelAlign: 'right',
	                                                        labelSeparator: ' ',
	                                                        labelWidth: 90,
	                                                        readOnly: true,
	                                                        editable: false,
	                                                    },
	                                                ]
	                                            },
	                                            {
	                                                xtype: 'fieldcontainer',
	                                                flex: 1,
	                                                margin: 0,
	                                                fieldLabel: 'Label',
	                                                hideLabel: true,
	                                                layout: {
	                                                    type: 'hbox',
	                                                    align: 'stretch',
	                                                    padding: '0 0 1px 0'
	                                                },
	                                                items: [
	                                                	{
	                                                        xtype: 'textfield',
	                                                        name: 'INSPECT_CHARGE',
	                                                        margin: '0 10 0 0',
	                                                        width: 334,
	                                                        fieldLabel: '검사자 ',
	                                                        labelAlign: 'right',	                                                        
	                                                        labelSeparator: ' ',
	                                                        labelWidth: 90,
	                                                        enableKeyEvents: true,
	                                                        hidden: true
	                                                    },
	                                                    {
	                                                        xtype: 'textfield',
	                                                        name: 'INSPECT_CHARGE_NAME',
	                                                        margin: '0 10 0 0',
	                                                        width: 334,
	                                                        fieldLabel: '검사자 ',
	                                                        labelAlign: 'right',	                                                        
	                                                        labelSeparator: ' ',
	                                                        labelWidth: 90,
	                                                        readOnly: true,
	                                                        enableKeyEvents: true,
	                                                    },
	                                                    {
	                                                        xtype: 'datefield',
	                                                        itemId: 'tf_Inspect_Date',
	                                                        name: 'INSPECT_DATE',
	                                                        margin: '0 0 0 15',
	                                                        fieldLabel: '검사일',
	                                                        format : 'Y-m-d',
	                                                        readOnlyCls: 'fieldReadOnlyCls',
	                                                        labelAlign: 'right',
	                                                        labelSeparator: ' ',
	                                                        labelWidth: 90,
	                                                        allowBlank: false,
	                                                        value: new Date(),
	                                                        editable: false,
	                                                    }
	                                                ]
	                                            },
	                                            {
	                                                xtype: 'fieldcontainer',
	                                                flex: 1,
	                                                margin: 0,
	                                                fieldLabel: 'Label',
	                                                hideLabel: true,
	                                                layout: {
	                                                    type: 'hbox',
	                                                    align: 'stretch',
	                                                    padding: '0 0 1px 0'
	                                                },
	                                                items: [
	                                                    {
	                                                        xtype: 'combobox',
	                                                        itemId: 'tf_Inspect_AgreeMent',
	                                                        name: 'INSPECT_AGREEMENT',
	                                                        margin: '0 25 0 0',
	                                                        fieldLabel: '검사방법',
	                                                        labelAlign: 'right',
	                                                        width: 334,
	                                                        labelSeparator: ' ',
	                                                        queryMode: 'local',
	                                                        displayField: 'CODE_NAME',
	                    									valueField: 'CODE_ID',
	                    									bind: {
	                    										store: '{store_AgreeMent}'
	                    									},
	                                                        labelWidth: 90,
	                                                        forceSelection: true,
	                    									enableKeyEvents: true,
	                    									allowBlank: false,
	                    									editable: true
	                                                    },
	                                                    {
	                                                        xtype: 'combobox',	                                                        
	                                                        name: 'TOTAL_RESULT',
	                                                        margin: '0 25 0 0',
	                                                        fieldLabel: '종합판정',
	                                                        labelAlign: 'right',
	                                                        width: 334,
	                                                        labelSeparator: ' ',
	                                                        queryMode: 'local',
	                                                        displayField: 'CODE_NAME',
	                    									valueField: 'CODE_ID',
	                    									bind: {
	                    										store: '{storeCombo_Total_Result}'
	                    									},
	                                                        labelWidth: 90,
	                                                        forceSelection: true,
	                    									enableKeyEvents: true,
	                    									allowBlank: false,
	                    									editable: true,
	                    									value: '001'
	                                                    },
	                                                ]
	                                            },
	                                            {
	                                                xtype: 'fieldcontainer',
	                                                flex: 1,
	                                                margin: 0,
	                                                fieldLabel: 'Label',
	                                                hideLabel: true,
	                                                layout: {
	                                                    type: 'hbox',
	                                                    align: 'stretch',
	                                                    padding: '0 0 1px 0'
	                                                },
	                                                items: [
	                                                    {
	                                                        xtype: 'textfield',
	                                                        itemId : 'tf_Inspect_Memo',
	                                                        name: 'INSPECT_MEMO',
	                                                        width: 695,
	                                                        margin: '0 25 0 0',
	                                                        fieldLabel: '특이사항',
	                                                        readOnlyCls: 'fieldReadOnlyCls',
	                                                        labelAlign: 'right',
	                                                        labelSeparator: ' ',
	                                                        labelWidth: 90
	                                                    }
	                                                ]
	                                            },
                                    		]
                                    	}
                                    ]
                                },
	                        ]
	                    },
	                    {	                       
		                    xtype: 'gridpanel',
		                    itemId: 'grid_02',
		                    flex: 1,
		                    margin: 0,
		                    padding: 0,
		                    bind: {
                            	store: '{gridStore_02}'
                            },
                            viewConfig: {
                          	  emptyText: '<center>데이터가 없습니다.</center>',
            					  stripeRows: false,
                				  enableTextSelection: true                                	  
                            },
                            plugins: [
                            	{
                            		ptype: 'cellediting',
                            		clicksToEdit: 1
                            	},
                            	{
                            		ptype: 'gridexporter'
                            	}
                            ],		                    
		                    columns: [
		                        {
		                            xtype: 'rownumberer',
		                            style: 'text-align:center;',
		                            align: 'center',
		                            dataIndex: 'string',
		                            text: 'No'
		                        },
		                        {
		                            xtype: 'gridcolumn',
		                            style: 'text-align:center;',
		                            width: 250,
		                            menuDisabled: true,
		                            draggable: false,
		            				sortable: false,
		                            dataIndex: 'INSPECT_ITEM_NAME',
		                            text: '검사항목'
		                        },
		                        {
		                            xtype: 'gridcolumn',
		                            style: 'text-align:center;',
		                            width: 250,
		                            menuDisabled: true,
		                            draggable: false,
		            				sortable: false,
		                            dataIndex: 'INSPECT_STD_DESC',
		                            text: '검사기준'
		                        },
		                        {
		                            xtype: 'gridcolumn',
		                            style: 'text-align:center;',
		                            width: 60,
		                            menuDisabled: true,
		                            draggable: false,
		            				sortable: false,
		                            dataIndex: 'INSPECT_VALUE',
		                            text: '실측치',
		                            editor: {
                                    	xtype: 'textfield',
                						selectOnFocus: true,
                						editable: true
                                    }
		                        },
		                        {
		                            xtype: 'gridcolumn',
		                            style: 'text-align:center;',
		                            width: 60,
		                            menuDisabled: true,
		                            draggable: false,
		            				sortable: false,
		                            dataIndex: 'INSPECT_RESULT',
		                            text: '검사결과',
		                            editor: {
                                    	xtype: 'textfield',
                						selectOnFocus: true,
                						editable: true
                                    }
		                        }
		                     ],
			              }
			           ]
                	},
                	{
        	    		xtype: 'component',
        	    		hidden: true,
        	    		html:	'<form id="printForm_WQC203">'
    						+		'<input name="FACTORY_CODE">'
    						+		'<input name="INSPECT_NO">'
    						+		'<input name="SHIPPING_NO">'
    						+		'<input name="CUSTOMER_CODE">'
    						+		'<input name="OPMAN_CODE">'
    						+ 	'</form>'
        	    	}
                ]
        	}
      ]

});