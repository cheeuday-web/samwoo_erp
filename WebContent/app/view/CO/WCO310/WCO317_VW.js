Ext.define('iPlusERP.view.CO.WCO310.WCO317_VW', {
    extend: 'Ext.panel.Panel',
    xtype: 'WCO317_VW',
    requires: [
    	'iPlusERP.controller.CO.WCO310.WCO317_CT',
		'iPlusERP.store.CO.WCO310.WCO317_ST'
    ],
	controller: 'WCO317_CT',
    viewModel: {
        type: 'WCO317_ST'
    },
	layout: 'fit',
    dockedItems: [ 
    	{
			xtype: 'commonToolbar4',
			baseParams: {
				MODULE_ID: 'A0000', // 프로그램 모듈 최상부모코드
				FORM_ID: 'WCO317_VW'	// 프로그램 화면명
			}
		},
		{
			xtype: 'container',
            flex: 1,
            margin: '0 10 0 10',
			items: [
				{
		            xtype: 'fieldset',
		            padding: '0 5 5 5',
		            collapsible: true,
		            items: [
		                {
		                    xtype: 'fieldcontainer',
		                    flex: 1,
		                    fieldLabel: 'Label',
                            margin: 0,
		                    hideLabel: true,
		                    layout: {
		                        type: 'hbox',
		                        align: 'stretch',
		                        padding: '0 0 1px 0'
		                    },
		                    items: [
		                    	{
		                            xtype: 'combobox',
		                            itemId: 'combo_01',
		                            margin: '0 25px 0 0',
		                            fieldLabel: '품목계정',
		                            labelAlign: 'right',
		                            labelSeparator: ' ',
		                            labelWidth: 60,
									queryMode: 'local',
									displayField: 'CODE_NAME',
									valueField: 'CODE_ID',
									bind: {
										store: '{storeCombo_01}'
									},
									value: '1120802',
									enableKeyEvents: true,
									editable: false,
									readOnly: true
		                        },
		                        {
		                            xtype: 'combobox',
		                            itemId: 'combo_02',
		                            margin: '0 25px 0 0',
		                            fieldLabel: '대분류',
		                            labelAlign: 'right',
		                            labelSeparator: ' ',
		                            labelWidth: 60,
									queryMode: 'local',
									displayField: 'CODE_NAME',
									valueField: 'CODE_ID',
									bind: {
										store: '{storeCombo_02}'
									},
									forceSelection: true,
									enableKeyEvents: true,
									triggers: {
								        clear: {
			                                cls: 'x-form-clear-trigger',
			                                hidden: true,
					                        hideOnReadOnly: false,
			                                handler: 'onClearTriggerClick'
			                            }
			                        }
		                        },
		                        {
		                            xtype: 'combobox',
		                            itemId: 'combo_03',
		                            margin: '0 25px 0 0',
		                            fieldLabel: '중분류',
		                            labelAlign: 'right',
		                            labelSeparator: ' ',
		                            labelWidth: 60,
									queryMode: 'local',
									displayField: 'CODE_NAME',
									valueField: 'CODE_ID',
									bind: {
										store: '{storeCombo_03}'
									},
									forceSelection: true,
									enableKeyEvents: true,
									triggers: {
								        clear: {
			                                cls: 'x-form-clear-trigger',
			                                hidden: true,
					                        hideOnReadOnly: false,
			                                handler: 'onClearTriggerClick'
			                            }
			                        }
		                        },
		                        {
		                            xtype: 'combobox',
		                            itemId: 'combo_04',
		                            margin: '0 25px 0 0',
		                            fieldLabel: '소분류',
		                            labelAlign: 'right',
		                            labelSeparator: ' ',
		                            labelWidth: 60,
									queryMode: 'local',
									displayField: 'CODE_NAME',
									valueField: 'CODE_ID',
									bind: {
										store: '{storeCombo_04}'
									},
									forceSelection: true,
									enableKeyEvents: true,
									triggers: {
								        clear: {
			                                cls: 'x-form-clear-trigger',
			                                hidden: true,
					                        hideOnReadOnly: false,
			                                handler: 'onClearTriggerClick'
			                            }
			                        }
		                        },
		                        {
		                            xtype: 'combobox',
		                            itemId: 'combo_05',
		                            margin: '0 25px 0 0',
		                            fieldLabel: '사용구분',
		                            labelAlign: 'right',
		                            labelSeparator: ' ',
		                            labelWidth: 60,
									queryMode: 'local',
									displayField: 'CODE_NAME_FULL',
									valueField: 'CODE_ID2',
									bind: {
										store: '{storeCombo_05}'
									},
									value: '0',
									forceSelection: true,
									enableKeyEvents: true,
									editable: false,
									triggers: {
								        clear: {
			                                cls: 'x-form-clear-trigger',
					                        hideOnReadOnly: false,
			                                handler: 'onClearTriggerClick'
			                            }
			                        }
		                        }
		                    ]
		                },
		                {
		                    xtype: 'fieldcontainer',
		                    flex: 1,
		                    fieldLabel: 'Label',
                            margin: 0,
		                    hideLabel: true,
		                    layout: {
		                        type: 'hbox',
		                        align: 'stretch',
		                        padding: '0 0 1px 0'
		                    },
		                    items: [
		                    	{
		                            xtype: 'textfield',
		                            itemId: 'tf_Search',
		                            margin: '0 50px 0 0',
		                            fieldLabel: '통합검색',
		                            labelAlign: 'right',
		                            labelSeparator: ' ',
		                            labelWidth: 60,
									enableKeyEvents: true,
									triggers: {
			                            clear: {
			                                cls: 'x-form-clear-trigger',
			                                handler: 'onClearTriggerClick',
			                                hidden: true
			                            }
			                        },			                        
									listeners: {
										buffer: 200,
										change: 'onChange',
			                            render: function(field) {
			                                this.searchField = field;
			                            }
									}
		                        },
		                        {
		                            xtype: 'button',
		                            itemId: 'btn_Move_WCO312_VW',
		                            text: '원재료마스터로 바로가기',
		                            margin: '0 5 0 0',
		                            iconCls: 'x-fa fa-pencil-square-o',
		                            hidden: true
		                        }
		                    ]
		                }
		            ]
		        }
			]
		}
    ],
    items: [
    	{
			flex: 1,
			layout: {
				type: 'hbox',
				align: 'stretch'
			},
			items: [
				{
		            xtype: 'gridpanel',
		            itemId: 'grid_01',
		            flex: 3,
		            dockedItems: [
		                {
		                    xtype: 'toolbar',
		                    dock: 'top',
		                    items: [
		                        {
		                            xtype: 'fieldcontainer',
		                            fieldLabel: '',
		                            labelSeparator: ' ',
		                            items: [
		        						{
		        							xtype: 'button',
		        							itemId: 'btn_LabelPrint',
		        							text: '라벨출력',
		        							ui: 'default-small',
		        							hidden : false
		        						},
		        						{
		        							xtype: 'component',
		        							hidden: true,
		        							html:	'<form id="printForm_WCO317">'
		        								+		'<input name="FACTORY_CODE">'
		        								+		'<input name="MATERIAL_CODE">'
//		        								+		'<input name="OPMAN_CODE">'
		        								+ 	'</form>'
		        						}
		                            ]
		                        }
		                    ]
		                }
		            ],
					bind: {
						store: '{store_01}'
					},
					viewConfig: {
						emptyText: '<center>데이터가 없습니다.</center>',
						stripeRows: true,
						enableTextSelection: true,
						getRowClass: function (record) {
							return (record.get('DELETE_FLAG') == '0') ? '' : 'boldText3';
						},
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
							width: 50,
							menuDisabled: true,
							sortable: false
		                },
		                {
		                    xtype: 'gridcolumn',
		                    style: 'text-align:center;',
							align: 'center',
		                    width: 50,
		                    dataIndex: 'MATERIAL_FLAG_NAME',
		                    text: '품목<br>계정',
							sortable: false,
							menuDisabled: true,
							autoSizeColumn: true
		                },
		                {
		                    xtype: 'gridcolumn',
		                    style: 'text-align:center;',
		                    width: 200,
		                    dataIndex: 'MATERIAL_NAME',
		                    text: '품목명',
							sortable: false,
							menuDisabled: true,
							autoSizeColumn: true
		                },
		                {
		                    xtype: 'gridcolumn',
		                    style: 'text-align:center;',
		                    width: 150,
		                    dataIndex: 'MATERIAL_SPEC',
		                    text: '규격',
							sortable: false,
							menuDisabled: true,
							autoSizeColumn: true
		                },
		                {
		                    xtype: 'gridcolumn',
		                    style: 'text-align:center;',
							align: 'center',
		                    width: 80,
		                    dataIndex: 'STORE_METHOD_NAME',
		                    text: '보관방법',
							sortable: false,
							menuDisabled: true,
							autoSizeColumn: true
		                },
		                {
		                    xtype: 'gridcolumn',
		                    style: 'text-align:center;',
							align: 'center',
		                    minWidth: 100,
		                    dataIndex: 'QUANTIFY_METHOD',
		                    text: '계량구분',
							sortable: false,
							menuDisabled: true,
							autoSizeColumn: true,
							editor: {
								xtype: 'combobox',
								queryMode: 'local',
								displayField: 'CODE_NAME_FULL',
								valueField: 'CODE_ID2',
								bind: {
									store: '{storeCombo_12}'
								},
								forceSelection: true,
		                    	allowBlank: false
							},
							renderer: 'onRenderer_QUANTIFY_METHOD'
		                },
		                {
		                    xtype: 'numbercolumn',
		                    style: 'text-align:center;',
		                    align: 'end',
		                    format: '0.000',
		                    dataIndex: 'WEIGHT_ERROR_MINUS',
		                    text: '계량오차(-)',
							sortable: false,
							menuDisabled: true,
							autoSizeColumn: true,
							editor: {
								xtype: 'numberfield',
		                        fieldStyle: 'text-align:right;',
		                        labelAlign: 'right',
		                        value: 0,
		                        maxValue: 0,
		                        decimalPrecision: 3,
								selectOnFocus: true,
								hideTrigger: true,
						        keyNavEnabled: false,
						        mouseWheelEnabled: false
							}
		                },
		                {
		                    xtype: 'numbercolumn',
		                    style: 'text-align:center;',
		                    align: 'end',
		                    format: '0.000',
		                    dataIndex: 'WEIGHT_ERROR_PLUS',
		                    text: '계량오차(+)',
							sortable: false,
							menuDisabled: true,
							autoSizeColumn: true,
							editor: {
								xtype: 'numberfield',
		                        fieldStyle: 'text-align:right;',
		                        labelAlign: 'right',
		                        labelSeparator: ' ',
		                        value: 0,
		                        minValue: 0,
		                        decimalPrecision: 3,
								selectOnFocus: true,
								hideTrigger: true,
						        keyNavEnabled: false,
						        mouseWheelEnabled: false
							}
		                }
		            ]
		        },
		        {
		            xtype: 'gridpanel',
		            itemId: 'grid_02',
		            flex: 1,
		            margin: '45 0 0 5',
					bind: {
						store: '{store_02}'
					},
					viewConfig: {
						emptyText: '<center>데이터가 없습니다.</center>',
						stripeRows: true,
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
							width: 50,
							menuDisabled: true,
							sortable: false
		                },
		                {
		                	xtype: 'checkcolumn',
		                    text: '선택',
		                    width: 60,
							style: 'text-align:center;',
							align: 'center',
							menuDisabled: true,
							sortable: false,
							dataIndex: 'WEIGHING_FLAG'
		                },
		                {
		                    xtype: 'gridcolumn',
		                    style: 'text-align:center;',
							align: 'center',
		                    width: 100,
		                    dataIndex: 'PROD_DEPT_NAME',
		                    text: '계량<br>부서',
							sortable: false,
							menuDisabled: true
		                }
		            ]
		        }
		    ]
    	}
    ]
});