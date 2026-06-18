
Ext.define('iPlusERP.view.AC.P0001.FrmAC101', {
	extend: 'Ext.panel.Panel',
    xtype: 'FrmAC101',
	
	
	controller: 'FrmAC101_CT',
	viewModel: {
	  type: 'FrmAC101_ST',
	},
	dockedItems: [
	    {
	      xtype: 'commonToolbar2',
	    },
	 ],
    items: [
        {
            xtype: 'panel',
            region: 'center',
            layout: {
                type: 'vbox',
                align: 'stretch'
            },
            items: [
                {
                    xtype: 'toolbar',
                    items: [
                        {
                            xtype: 'fieldset',
                            flex: 1,
                            collapsible: true,
                            title: '조회조건',
                            layout: {
                                type: 'vbox',
                                align: 'stretch'
                            },
                            items: [
                                {
                                    xtype: 'fieldcontainer',
                                    flex: 1,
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
	                                    		margin: '0 25px 0 0',
	                                    		fieldLabel: '회사명', 
	                                    		labelAlign: 'right',
	                                    		labelSeparator: ' ',
	                                    		itemId : 'cboRegPlant',
	                                    		labelWidth: 60,
	                                    		editable: false,
	                                    		queryMode: 'local', 
	                                    		displayField: 'CODE_NAME_FULL',
	                                    		valueField: 'CODE_ID2',
	                                    		bind: {
	                                    			store: '{storeCombo_Plant}'
	                                    		}     
                                    		},
                                    		{
                                        		xtype: 'fieldcontainer',
                                        		itemId: 'search_year',
                                        		margin: '0 25px 0 0',
                                        		layout: {
                                        			type: 'hbox',
                                        			align: 'stertch'
                                        		},
                                                fieldLabel: '사업년도',
                                                labelAlign: 'right',
                                                labelSeparator: ' ',
                                                labelWidth: 60,
                                                items: [
                                                	{
                                                		xtype: 'button',
                                                		itemId: 'btn_ArrowLeft',
                                                		iconCls: 'x-fa fa-angle-left fa-2x'
                                                	},
                                                	{
                                                		xtype: 'datefield',
                                                		itemId: 'serchYear',
                                                		fieldStyle: 'text-align:center;',
                                                		width: 100,
            											format: 'Y',
            											value: new Date(),
            											editable: false,
            											readOnly: true
                                                	},
                                                	{
                                                		xtype: 'button',
                                                		itemId: 'btn_ArrowRight',
                                                		iconCls: 'x-fa fa-angle-right fa-2x'
                                                	}
                                                ]
                                        	},
                                            {
                                                xtype: 'textfield',
                                                margin: '0 25px 0 -50',
                                        		itemId : 'searchActName',
                                                fieldLabel: '계정과목명',
                            					enableKeyEvents: true,
                            					labelAlign: 'right',
                                                labelSeparator: ' ',
                                                labelWidth: 60,
                                                checkChangeBuffer: 300,
                                                enableKeyEvents: true,
                                                emptyText: 'Enter로 검색하세요.',
                                                triggers: {
                                                    clear: {
                                                        cls: 'x-form-clear-trigger',
                                                        handler: 'onClearTriggerClick',
                                                        hidden: true
                                                    }
                                                }
                                            },
                                            {
                                                xtype: 'displayfield',
                                                itemId: 'df_infoMsg',
                                                margin: '0 0 -8 0',
                                                value: '<span style="color:red;">* ' 
                                                		+ (Number(Ext.util.Format.date(new Date(), 'Y')) + 1) + '년도 기준 전기금액을 입력합니다.</span>'
                                            },
                                    ]
                                }
                            ]
                        }
                    ]
                },
                {
                    xtype: 'tabpanel',
                    flex: 1,
//                    margin: '0 10px 0 10px',
//                    bodyPadding: '10px 0 0 0',
                    activeTab: 0,
                    items: [
                        {
                            xtype: 'panel',
                            flex: 1,
                            title: '계정과목별이월금액입력',
                            layout: {
                                type: 'vbox',
                                align: 'stretch'
                            },
                            items: [
                                {
                                    xtype: 'gridpanel',
                                    itemId : 'mainGrid',
                                    bind : {
                                    	store : '{store_MainGrid}'
                                    },
                                    flex: 1,
                            		viewConfig: {
                        				emptyText: '<center>데이터가 없습니다.</center>',
                        				stripeRows: false,
                        				enableTextSelection: true
                        			},
                                    columnLines: true,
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
                                            width: gColdWidth_RowNumber3,
                                            dataIndex: 'string',
                                            text: 'No'
                                        },
                                        {
                                            xtype: 'gridcolumn',
                                            style: 'text-align:center;',
                                            text: '구분',
                                            columns: [
                                                {
                                                    xtype: 'gridcolumn',
                                                    style: 'text-align:center;',
                                                    width: 120,
                                                    dataIndex : 'GROUP_NAME',
                                                    text: '계정구분',
                                                	renderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                		
                                    	                   var first = !rowIndex ||( value !== store.getAt(rowIndex - 1).get('GROUP_NAME')),
                                    	                    	 last = rowIndex >= store.getCount() - 1 || value !== store.getAt(rowIndex + 1).get('GROUP_NAME');
                                    	                    meta.css += 'row-span' + (first ? ' row-span-first' : '') +  (last ? ' row-span-last' : '');
                                    	                    if (first) {
                                    	                        var i = rowIndex + 1;
                                    	                        while (i < store.getCount() && value === store.getAt(i).get('GROUP_NAME')) {
                                    	                            i++;
                                    	                        }
                                    	                        var rowHeight = 20, padding = 6,
                                    	                            height = (rowHeight * (i - rowIndex) - padding) + 'px';
                                    	                        meta.attr = 'style="height:' + height + ';line-height:' + height + ';"';
                                    	                    }                			
                                                		
                                	                    return first ? value : '';
                                                	},
                                                	exportStyle: {
        						                    	width: 200
        						                    },
        						                    exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                                 	                   var first = !rowIndex ||( value !== store.getAt(rowIndex - 1).get('GROUP_NAME')),
                                 	                    	 last = rowIndex >= store.getCount() - 1 || value !== store.getAt(rowIndex + 1).get('GROUP_NAME');
                                 	                    if (first) {
                                 	                        var i = rowIndex + 1;
                                 	                        while (i < store.getCount() && value === store.getAt(i).get('GROUP_NAME')) {
                                 	                            i++;
                                 	                        }
                                 	                        var rowHeight = 20, padding = 6,
                                 	                            height = (rowHeight * (i - rowIndex) - padding) + 'px';
                                 	                    }                			
                                             		
                             	                    return first ? value : '';
        						                    },
                                                },
                                                {
                                                    xtype: 'gridcolumn',
                                                    style: 'text-align:center;',
                                                    width: 150,
                                                    dataIndex : 'GROUP_NAME2',
                                                    text: '계정구분2',
                                                    renderer: function (value, meta, record, rowIndex, colIndex, store) {
                                                    		
                                     	                   var first = !rowIndex ||( value !== store.getAt(rowIndex - 1).get('GROUP_NAME2')),
                                     	                    	 last = rowIndex >= store.getCount() - 1 || value !== store.getAt(rowIndex + 1).get('GROUP_NAME2');
                                     	                    meta.css += 'row-span' + (first ? ' row-span-first' : '') +  (last ? ' row-span-last' : '');
                                     	                    if (first) {
                                     	                        var i = rowIndex + 1;
                                     	                        while (i < store.getCount() && value === store.getAt(i).get('GROUP_NAME2')) {
                                     	                            i++;
                                     	                        }
                                     	                        var rowHeight = 20, padding = 6,
                                     	                            height = (rowHeight * (i - rowIndex) - padding) + 'px';
                                     	                        meta.attr = 'style="height:' + height + ';line-height:' + height + ';"';
                                     	                    }                			
                                                 		
                                 	                    return first ? value : '';
                                                 	},
                                                 	exportStyle: {
        						                    	width: 200
        						                    },
        						                    exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
                                 	                   var first = !rowIndex ||( value !== store.getAt(rowIndex - 1).get('GROUP_NAME2')),
                                 	                    	 last = rowIndex >= store.getCount() - 1 || value !== store.getAt(rowIndex + 1).get('GROUP_NAME2');
                                 	                    if (first) {
                                 	                        var i = rowIndex + 1;
                                 	                        while (i < store.getCount() && value === store.getAt(i).get('GROUP_NAME2')) {
                                 	                            i++;
                                 	                        }
                                 	                        var rowHeight = 20, padding = 6,
                                 	                            height = (rowHeight * (i - rowIndex) - padding) + 'px';
                                 	                    }                			
                                             		
                             	                    return first ? value : '';
        						                    },
                                                },
                                                {
                                                    xtype: 'gridcolumn',
                                                    style: 'text-align:center;',
                                                    dataIndex : 'ACT_NAME',
                                                    width: 150,
                                                    text: '계정과목명',
                                                    exportStyle: {
        						                    	width: 200
        						                    },
        						                    renderer: 'onRenderer_Search2',
                                                }

                                            ]
                                        },
	                                    {
	                                        xtype: 'gridcolumn',
	                                        style: 'text-align:center;',
	                                        width: 50,
	                                        align: 'center',
	                                        dataIndex: 'ACT_DC_NAME',
	                                        text: '차대<br>구분',
	                                        exportStyle: {
	                                        	alignment: { horizontal: 'center' },
						                    	width: 100
						                    },
	                                    },
	                                    {
	                                        xtype: 'numbercolumn',
	                                        style: 'text-align:center;',
	                                        width: gColdWidth_AccAmount,
	                                        format : '0,000',
	                                        align: 'end',
	                                        dataIndex: 'ALL_AMT',
	                                        text: '합계',
	                                        exportStyle: {
						                    	alignment: { horizontal: 'right' },
						                    	width: 200
						                    },
						                    exportRenderer: function(value, meta, record, rowIndex, colIndex, store) {
						                    	if (parseInt(value) != 0) {
						                    		value = Ext.util.Format.number(value, '0,000');
						                    	} else {
						                    		value = '0';
						                    	}
						                    	return value;
						                    },
	                                    },
//	                                    {
//	                                        xtype: 'gridcolumn',
//	                                        style: 'text-align:center;',
//	                                        text: '차변',
//	                                        columns: [
	                                            {
	                                                xtype: 'numbercolumn',
	                                                style: 'text-align:center;',
	                                                width: gColdWidth_AccAmount,
	                                                align: 'end',
	    	                                        format : '0,000',
	    	                                        dataIndex: 'CASH_DR_AMT',
	    	                                        hidden : true,
	                                                text: '현금',
                                                	editor: {
                                						xtype: 'numberfield',
                										selectOnFocus: true,
                										hideTrigger: true,
                								        keyNavEnabled: false,
                                                        decimalPrecision: 0, 
                								        mouseWheelEnabled: false
                                					}
	                                            },
	                                            {
	                                                xtype: 'numbercolumn',
	                                                style: 'text-align:center;',
	                                                width: gColdWidth_AccAmount,
	                                                align: 'end',
	    	                                        format : '0,000',
	    	                                        dataIndex: 'TRAN_DR_AMT',
	                                                text: '차변',
                                                	editor: {
                                						xtype: 'numberfield',
                										selectOnFocus: true,
                										hideTrigger: true,
                								        keyNavEnabled: false,
                                                        decimalPrecision: 0, 
                								        mouseWheelEnabled: false
                                					},
                                					exportStyle: {
        						                    	alignment: { horizontal: 'right' },
        						                    	width: 200
        						                    },
        						                    exportRenderer: function(value, meta, record, rowIndex, colIndex, store) {
        						                    	if (parseInt(value) != 0) {
        						                    		value = Ext.util.Format.number(value, '0,000');
        						                    	} else {
        						                    		value = '0';
        						                    	}
        						                    	return value;
        						                    },
	                                            },
//	                                        ]
//	                                    },
//	                                    {
//	                                        xtype: 'gridcolumn',
//	                                        style: 'text-align:center;',
//	                                        text: '대변',
//	                                        columns: [
	                                            {
	                                                xtype: 'numbercolumn',
	                                                style: 'text-align:center;',
	                                                width: gColdWidth_AccAmount,
	                                                align: 'end',
	    	                                        dataIndex: 'CASH_CR_AMT',
	    	                                        format : '0,000',
	    	                                        hidden : true,
	                                                text: '현금',
                                                	editor: {
                                						xtype: 'numberfield',
                										selectOnFocus: true,
                										hideTrigger: true,
                								        keyNavEnabled: false,
                                                        decimalPrecision: 0, 
                								        mouseWheelEnabled: false
                                					}
	                                            },
	                                            {
	                                                xtype: 'numbercolumn',
	                                                style: 'text-align:center;',
	                                                width: gColdWidth_AccAmount,
	                                                align: 'end',
	    	                                        dataIndex: 'TRAN_CR_AMT',
	    	                                        format : '0,000',
	                                                text: '대변',
                                                	editor: {
                                						xtype: 'numberfield',
                										selectOnFocus: true,
                										hideTrigger: true,
                								        keyNavEnabled: false,
                                                        decimalPrecision: 0, 
                								        mouseWheelEnabled: false
                                					},
                                					exportStyle: {
        						                    	alignment: { horizontal: 'right' },
        						                    	width: 200
        						                    },
        						                    exportRenderer: function(value, meta, record, rowIndex, colIndex, store) {
        						                    	if (parseInt(value) != 0) {
        						                    		value = Ext.util.Format.number(value, '0,000');
        						                    	} else {
        						                    		value = '0';
        						                    	}
        						                    	return value;
        						                    },
	                                            }
//	                                        ]
//	                                    }
                                   ]
                                }
                            ]
                        },
//                        {
//                            xtype: 'panel',
//                            title: '계정과목별집계',
//                            items: [
//                                {
//                                    xtype: 'gridpanel',
//                                    height: 600,
//                                    columns: [
//                                        {
//                                            xtype: 'rownumberer',
//                                            style: 'text-align:center;',
//                                            align: 'center',
//                                            dataIndex: 'string',
//                                            text: ''
//                                        },
//                                        {
//                                            xtype: 'numbercolumn',
//                                            style: 'text-align:center;',
//                                            align: 'center',
//                                            dataIndex: 'string',
//                                            text: '계정과목코드'
//                                        },
//                                        {
//                                            xtype: 'gridcolumn',
//                                            style: 'text-align:center;',
//                                            width: 400,
//                                            dataIndex: 'string',
//                                            text: '계정과목'
//                                        },
//                                        {
//                                            xtype: 'gridcolumn',
//                                            style: 'text-align:center;',
//                                            text: '이월잔액',
//                                            columns: [
//                                                {
//                                                    xtype: 'numbercolumn',
//                                                    style: 'text-align:center;',
//                                                    width: 150,
//                                                    align: 'end',
//                                                    text: '합계'
//                                                },
//                                                {
//                                                    xtype: 'numbercolumn',
//                                                    style: 'text-align:center;',
//                                                    width: 150,
//                                                    align: 'end',
//                                                    text: '차변합계'
//                                                },
//                                                {
//                                                    xtype: 'numbercolumn',
//                                                    style: 'text-align:center;',
//                                                    width: 150,
//                                                    align: 'end',
//                                                    text: '대변합계'
//                                                }
//                                            ]
//                                        }
//                                    ]
//                                }
//                            ]
//                        }
                    ]
                }
            ]
        }
    ]

});