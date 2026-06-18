Ext.define('iPlusERP.view.CO.WCO310.WCO316_VW', {
    extend: 'Ext.panel.Panel',
    xtype: 'WCO316_VW',
    requires: [
    	'iPlusERP.controller.CO.WCO310.WCO316_CT',
		'iPlusERP.store.CO.WCO310.WCO316_ST'
    ],
	controller: 'WCO316_CT',
    viewModel: {
        type: 'WCO316_ST'
    },
	layout: 'fit',
    dockedItems: [ 
    	{
			xtype: 'commonToolbar4',
			baseParams: {
				MODULE_ID: 'A0000', // 프로그램 모듈 최상부모코드
				FORM_ID: 'WCO316_VW'	// 프로그램 화면명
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
									value: '1120902',
									readOnly: true,
									enableKeyEvents: true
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
		                            itemId: 'btn_Move_WCO313_VW',
		                            text: '부재료마스터로 바로가기',
		                            margin: '0 5 0 0',
		                            iconCls: 'x-fa fa-pencil-square-o'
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
            xtype: 'gridpanel',
            itemId: 'grid_01',
            flex: 1,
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
                    minWidth: 50,
                    dataIndex: 'MATERIAL_FLAG_NAME',
                    text: '품목<br>계정',
//					sortable: false,
					menuDisabled: true,
					autoSizeColumn: true
                },
                {
                    xtype: 'gridcolumn',
                    style: 'text-align:center;',
                    minWidth: 200,
                    dataIndex: 'MATERIAL_NAME',
                    text: '품목명',
//					sortable: false,
					menuDisabled: true,
					autoSizeColumn: true
                },
                {
                    xtype: 'gridcolumn',
                    style: 'text-align:center;',
                    minWidth: 150,
                    dataIndex: 'MATERIAL_SPEC',
                    text: '규격',
//					sortable: false,
					menuDisabled: true,
					autoSizeColumn: true
                },
//                {
//                    xtype: 'gridcolumn',
//                    style: 'text-align:center;',
//                    text: '분류(제조)',
//                    columns: [
//                        {
//                            xtype: 'gridcolumn',
//                            style: 'text-align:center;',
//                            dataIndex: 'ITEM_KIND_NAME1',
//                            text: '대분류'
//                        },
//                        {
//                            xtype: 'gridcolumn',
//                            style: 'text-align:center;',
//                            dataIndex: 'ITEM_KIND_NAME2',
//                            text: '중분류'
//                        },
//                        {
//                            xtype: 'gridcolumn',
//                            style: 'text-align:center;',
//                            dataIndex: 'ITEM_KIND_NAME3',
//                            text: '소분류'
//                        }
//                    ]
//                },
                {
                    xtype: 'gridcolumn',
                    style: 'text-align:center;',
					align: 'center',
					minWidth: 80,
                    dataIndex: 'STORE_METHOD_NAME',
                    text: '보관방법',
//					sortable: false,
					menuDisabled: true,
					autoSizeColumn: true
                },
                {
                    xtype: 'gridcolumn',
                    style: 'text-align:center;',
					align: 'center',
					minWidth: 80,
                    dataIndex: 'QUANTIFY_METHOD_NAME',
                    text: '계량구분',
//					sortable: false,
					menuDisabled: true,
					autoSizeColumn: true
                },
                {
                    xtype: 'gridcolumn',
                    style: 'text-align:center;',
					align: 'center',
					minWidth: 70,
                    dataIndex: 'UNIT_NAME',
                    text: '기본단위',
//					sortable: false,
					menuDisabled: true,
					autoSizeColumn: true
                },
                {
                    xtype: 'numbercolumn',
                    style: 'text-align:center;',
                    dataIndex: 'UNIT_WEIGHT',
                    align: 'end',
                    format: '0,000.0000',
                    text: '단위중량<br>(KG/EA)',
//					sortable: false,
					menuDisabled: true,
					autoSizeColumn: true
                },
                {
                    xtype: 'numbercolumn',
                    style: 'text-align:center;',
                    align: 'end',
                    format: '0,000.0000',
                    dataIndex: 'PACKING_WEIGHT',
                    text: 'PKG중량<br>(KG/BOX)',
//					sortable: false,
					menuDisabled: true,
					autoSizeColumn: true
                },
                {
                    xtype: 'numbercolumn',
                    style: 'text-align:center;',
                    dataIndex: 'PACKING_EA',
                    align: 'end',
                    format: '0,000.0000',
                    text: 'PKG수량<br>(EA/BOX)',
//					sortable: false,
					menuDisabled: true,
					autoSizeColumn: true
                },
                {
                    xtype: 'numbercolumn',
                    style: 'text-align:center;',
                    align: 'end',
                    format: '0,000.0000',
                    dataIndex: 'PALET_BOX_EA',
                    text: 'PLT<br>(BOX/PALET)',
//					sortable: false,
					menuDisabled: true,
					autoSizeColumn: true
                },
                {
                    xtype: 'numbercolumn',
                    style: 'text-align:center;',
                    align: 'end',
                    format: '0,000',
                    dataIndex: 'EXPIRY_DAY_CNT',
                    text: '유통기한<br>(일수)',
//					sortable: false,
					menuDisabled: true,
					autoSizeColumn: true
                },
                {
                    xtype: 'numbercolumn',
                    style: 'text-align:center;',
                    align: 'end',
                    format: '0,000',
                    dataIndex: 'EXPIRY_MONTH_CNT',
                    text: '유통기한<br>(달수)',
//					sortable: false,
					menuDisabled: true,
					autoSizeColumn: true
                },
                {
                    xtype: 'numbercolumn',
                    style: 'text-align:center;',
                    align: 'end',
                    format: '0,000',
                    dataIndex: 'DEFROST_TIME',
                    text: '해동시간(H)',
//					sortable: false,
					menuDisabled: true,
					autoSizeColumn: true
                },
                {
                    xtype: 'gridcolumn',
                    style: 'text-align:center;',
					align: 'center',
					minWidth: 70,
                    dataIndex: 'UNIT_STORE_NAME',
                    text: '입고단위',
//					sortable: false,
					menuDisabled: true,
					autoSizeColumn: true
                },
                {
                    xtype: 'gridcolumn',
                    style: 'text-align:center;',
					align: 'center',
					minWidth: 70,
                    dataIndex: 'UNIT_SALE_NAME',
                    text: '단가단위',
//					sortable: false,
					menuDisabled: true,
					autoSizeColumn: true
                },
                {
                    xtype: 'gridcolumn',
                    style: 'text-align:center;',
					align: 'center',
					minWidth: 70,
                    dataIndex: 'UNIT_PURCHASE_NAME',
                    text: '발주단위',
//					sortable: false,
					menuDisabled: true,
					autoSizeColumn: true
                },
                {
                    xtype: 'gridcolumn',
                    style: 'text-align:center;',
					align: 'center',
					minWidth: 70,
                    dataIndex: 'UNIT_PACKING_NAME',
                    text: '포장단위',
//					sortable: false,
					menuDisabled: true,
					autoSizeColumn: true
                },
                {
                    xtype: 'numbercolumn',
                    style: 'text-align:center;',
                    align: 'end',
                    dataIndex: 'CONVERSION_FACTOR',
                    format: '0,000.0000',
                    text: '변환계수<br>(단가< >발주)',
//					sortable: false,
					menuDisabled: true,
					autoSizeColumn: true
                },
                {
                    xtype: 'numbercolumn',
                    style: 'text-align:center;',
                    align: 'end',
                    dataIndex: 'CONVERSION_FACTOR_OI',
                    format: '0,000.0000',
                    text: '변환계수<br>(발주< >입고)',
//					sortable: false,
					menuDisabled: true,
					autoSizeColumn: true
                },
//                {
//                    xtype: 'gridcolumn',
//                    style: 'text-align:center;',
//					align: 'center',
//                    dataIndex: 'STOCK_USE_FLAG_NAME',
//                    text: '재고사용',
//                    renderer: function(value) {
//                    	if (value == '1') {
//                    		value = '사용';
//                    	} else {
//                    		value = '미사용';
//                    	}
//                    	return value;
//                    }
//                },
                {
                    xtype: 'numbercolumn',
                    style: 'text-align:center;',
                    align: 'end',
                    dataIndex: 'SAFE_INVOICE',
                    format: '0,000.0000',
                    text: '안전재고',
//					sortable: false,
					menuDisabled: true,
					autoSizeColumn: true
                },
                {
                    xtype: 'numbercolumn',
                    style: 'text-align:center;',
                    align: 'end',
                    dataIndex: 'STANDARD_PRICE',
                    format: '0,000.0000',
                    text: '표준단가',
//					sortable: false,
					menuDisabled: true,
					autoSizeColumn: true
                },
//                {
//                    xtype: 'numbercolumn',
//                    style: 'text-align:center;',
//                    align: 'end',
//                    dataIndex: 'LEAD_TIME',
//                    format: '0,000',
//                    text: '구매소요일'
//                },
//                {
//                	xtype: 'checkcolumn',
//                    text: '검사<br>여부',
//					align: 'center',
//					sortable: false,
//					menuDisabled: true,
//					width: 50,
//					dataIndex: 'INSPECTFLAG'
//                },
//                {
//                	xtype: 'checkcolumn',
//                    text: 'LOT관리<br>여부',
//					align: 'center',
//					sortable: false,
//					menuDisabled: true,
//					width: 70,
//					dataIndex: 'LOT_FLAG'
//                },
//                {
//                    xtype: 'gridcolumn',
//                    style: 'text-align:center;',
//                    text: '식품유형',
//					sortable: false,
//					menuDisabled: true,
//					autoSizeColumn: true,
//                    columns: [
//                        {
//                            xtype: 'gridcolumn',
//                            style: 'text-align:center;',
//                            dataIndex: 'QC_KIND_NAME1',
//                            text: '대분류',
//        					sortable: false,
//        					menuDisabled: true,
//        					autoSizeColumn: true
//                        },
//                        {
//                            xtype: 'gridcolumn',
//                            style: 'text-align:center;',
//                            dataIndex: 'QC_KIND_NAME2',
//                            text: '중분류',
//        					sortable: false,
//        					menuDisabled: true,
//        					autoSizeColumn: true
//                        }
//                    ]
//                },
                {
                    xtype: 'gridcolumn',
                    style: 'text-align:center;',
                    dataIndex: 'ETC',
                    text: '비고',
//					sortable: false,
					menuDisabled: true,
					autoSizeColumn: true
                },
//                {
//                    xtype: 'gridcolumn',
//                    style: 'text-align:center;',
//					align: 'center',
//                    dataIndex: 'BASE_NAME1',
//                    text: '등록자'
//                },
//                {
//                    xtype: 'gridcolumn',
//                    width: 130,
//                    style: 'text-align:center;',
//					align: 'center',
//                    dataIndex: 'OPTIME1',
//                    text: '등록일시',
//                    renderer: function(value) {
//                    	if (value.trim() != '') {
//                    		return value.substring(0,4) + '-' + value.substring(4,6) + '-' + value.substring(6,8) + ' ' + value.substring(8,10) + ':' + value.substring(10,12)
//                    	}
//                    }
//                },
//                {
//                    xtype: 'gridcolumn',
//                    style: 'text-align:center;',
//					align: 'center',
//                    dataIndex: 'BASE_NAME2',
//                    text: '변경자'
//                },
//                {
//                    xtype: 'gridcolumn',
//                    width: 130,
//                    style: 'text-align:center;',
//					align: 'center',
//                    dataIndex: 'OPTIME2',
//                    text: '변경일시',
//                    renderer: function(value) {
//                    	if (value.trim() != '') {
//                    		return value.substring(0,4) + '-' + value.substring(4,6) + '-' + value.substring(6,8) + ' ' + value.substring(8,10) + ':' + value.substring(10,12)
//                    	}
//                    }
//                }
            ]
        }
    ]
});