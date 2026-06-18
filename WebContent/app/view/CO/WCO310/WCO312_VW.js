Ext.define('iPlusERP.view.CO.WCO310.WCO312_VW', {
    extend: 'Ext.panel.Panel',
    xtype: 'WCO312_VW',
    requires: [
    	'iPlusERP.controller.CO.WCO310.WCO312_CT',
		'iPlusERP.store.CO.WCO310.WCO312_ST'
    ],
	controller: 'WCO312_CT',
    viewModel: {
        type: 'WCO312_ST'
    },
	layout: {
		type: 'border',
		align: 'stretch'
	},
    dockedItems: [ 
    	{
			xtype: 'commonToolbar4',
			baseParams: {
				MODULE_ID: 'A0000', // 프로그램 모듈 최상부모코드
				FORM_ID: 'WCO312_VW'	// 프로그램 화면명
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
									checkChangeBuffer: 300,
									enableKeyEvents: true,
									triggers: {
			                            clear: {
			                                cls: 'x-form-clear-trigger',
			                                handler: 'onClearTriggerClick',
			                                hidden: true
			                            }
			                        },			                        
									listeners: {
										change: 'onChange',
			                            render: function(field) {
			                                this.searchField = field;
			                            }
									}
		                        },
		                        {
		                            xtype: 'button',
		                            itemId: 'btn_SaveAs',
		                            text: '다른 이름으로 저장',
		                            iconCls: 'x-fa fa-files-o'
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
            region: 'west',
            width: 360,
            minWidth: 360,
			bind: {
				store: '{store_01}'
			},
	        split: true,
			viewConfig: {
				emptyText: '<center>데이터가 없습니다.</center>',
				stripeRows: true,
				enableTextSelection: true,
				getRowClass: function (record) {
					return (record.get('DELETE_FLAG') == '0') ? '' : 'boldText3';
				}
			},
            columns: [
                {
                	xtype: 'rownumberer',
        					text: 'No'
                },
                {
                    xtype: 'gridcolumn',
                    style: 'text-align:center;',
					align: 'center',
                    width: 50,
                    dataIndex: 'MATERIAL_FLAG_NAME',
                    text: '품목<br>계정'
                },
                {
                    xtype: 'gridcolumn',
                    style: 'text-align:center;',
                    width: 200,
                    dataIndex: 'MATERIAL_NAME',
                    text: '품목명',
					renderer: 'onRenderer'
                },
                {
                    xtype: 'gridcolumn',
                    style: 'text-align:center;',
                    width: 150,
                    dataIndex: 'MATERIAL_SPEC',
                    text: '규격',
					renderer: 'onRenderer'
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
                    width: 80,
                    dataIndex: 'STORE_METHOD_NAME',
                    text: '보관방법'
                },
                {
                    xtype: 'gridcolumn',
                    style: 'text-align:center;',
					align: 'center',
                    width: 80,
                    dataIndex: 'QUANTIFY_METHOD_NAME',
                    text: '계량구분'
                },
                {
                    xtype: 'gridcolumn',
                    style: 'text-align:center;',
					align: 'center',
                    width: 70,
                    dataIndex: 'UNIT_NAME',
                    text: '기본단위'
                },
//                {
//                    xtype: 'numbercolumn',
//                    style: 'text-align:center;',
//                    dataIndex: 'UNIT_WEIGHT',
//                    align: 'end',
//                    format: '0,000.0000',
//                    text: '단위중량<br>(KG/EA)'
//                },
//                {
//                    xtype: 'numbercolumn',
//                    style: 'text-align:center;',
//                    align: 'end',
//                    format: '0,000.0000',
//                    dataIndex: 'PACKING_WEIGHT',
//                    text: 'PKG중량<br>(KG/BOX)'
//                },
//                {
//                    xtype: 'numbercolumn',
//                    style: 'text-align:center;',
//                    dataIndex: 'PACKING_EA',
//                    align: 'end',
//                    format: '0,000.0000',
//                    text: 'PKG수량<br>(EA/BOX)'
//                },
//                {
//                    xtype: 'numbercolumn',
//                    style: 'text-align:center;',
//                    align: 'end',
//                    format: '0,000.0000',
//                    dataIndex: 'PALET_BOX_EA',
//                    text: 'PLT<br>(BOX/PALET)'
//                },
                {
                    xtype: 'numbercolumn',
                    style: 'text-align:center;',
                    align: 'end',
                    format: '0,000',
                    dataIndex: 'EXPIRY_DAY_CNT',
                    text: '유통기한<br>(일수)'
                },
                {
                    xtype: 'numbercolumn',
                    style: 'text-align:center;',
                    align: 'end',
                    format: '0,000',
                    dataIndex: 'EXPIRY_MONTH_CNT',
                    text: '유통기한<br>(달수)'
                },
                {
                    xtype: 'numbercolumn',
                    style: 'text-align:center;',
                    align: 'end',
                    format: '0,000',
                    dataIndex: 'DEFROST_TIME',
                    text: '해동시간(H)'
                },
//                {
//                    xtype: 'gridcolumn',
//                    style: 'text-align:center;',
//					align: 'center',
//                    width: 70,
//                    dataIndex: 'UNIT_STORE_NAME',
//                    text: '입고단위'
//                },
//                {
//                    xtype: 'gridcolumn',
//                    style: 'text-align:center;',
//					align: 'center',
//                    width: 70,
//                    dataIndex: 'UNIT_SALE_NAME',
//                    text: '단가단위'
//                },
//                {
//                    xtype: 'gridcolumn',
//                    style: 'text-align:center;',
//					align: 'center',
//                    width: 70,
//                    dataIndex: 'UNIT_PURCHASE_NAME',
//                    text: '발주단위'
//                },
//                {
//                    xtype: 'gridcolumn',
//                    style: 'text-align:center;',
//					align: 'center',
//                    width: 70,
//                    dataIndex: 'UNIT_PACKING_NAME',
//                    text: '포장단위'
//                },
//                {
//                    xtype: 'numbercolumn',
//                    style: 'text-align:center;',
//                    align: 'end',
//                    dataIndex: 'CONVERSION_FACTOR',
//                    format: '0,000.0000',
//                    text: '변환계수<br>(단가< >발주)'
//                },
//                {
//                    xtype: 'numbercolumn',
//                    style: 'text-align:center;',
//                    align: 'end',
//                    dataIndex: 'CONVERSION_FACTOR_OI',
//                    format: '0,000.0000',
//                    text: '변환계수<br>(발주< >입고)'
//                },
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
//                {
//                    xtype: 'numbercolumn',
//                    style: 'text-align:center;',
//                    align: 'end',
//                    dataIndex: 'SAFE_INVOICE',
//                    format: '0,000.0000',
//                    text: '안전재고'
//                },
//                {
//                    xtype: 'numbercolumn',
//                    style: 'text-align:center;',
//                    align: 'end',
//                    dataIndex: 'STANDARD_PRICE',
//                    format: '0,000.0000',
//                    text: '표준단가'
//                },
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
//                    columns: [
//                        {
//                            xtype: 'gridcolumn',
//                            style: 'text-align:center;',
//                            dataIndex: 'QC_KIND_NAME1',
//                            text: '대분류'
//                        },
//                        {
//                            xtype: 'gridcolumn',
//                            style: 'text-align:center;',
//                            dataIndex: 'QC_KIND_NAME2',
//                            text: '중분류'
//                        }
//                    ]
//                },
//                {
//                    xtype: 'gridcolumn',
//                    style: 'text-align:center;',
//                    dataIndex: 'ETC',
//                    text: '비고'
//                },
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
        },
        {
            xtype: 'tabpanel',
            flex: 1,
            region: 'center',
            activeTab: 0,
			deferredRender: false,
            scrollable: true,
            items: [
                {
                	xtype: 'form',
                	itemId: 'form_Detail',
                    title: '세부정보',
                    flex: 1,
                    minWidth: 1255,
                    layout: {
                        type: 'vbox',
                        align: 'stretch'
                    },
                    trackResetOnLoad: true, // form loadRecord시 초기값을 변경해줌
                    scrollable: true,
                    items: [
                    	{
                            xtype: 'fieldset',
                            title: '기본정보',
                            margin: '0 10 0 10',
                            padding: '0 5 5 5',
                            layout: {
                                type: 'vbox',
                                align: 'stretch'
                            },
                            collapsible: true,
                            items: [
                                {
                                    xtype: 'fieldcontainer',
                                    flex: 1,
                                    margin: 0,
                                    fieldLabel: 'Label',
                                    hideLabel: true,
                                    layout: {
                                        type: 'vbox',
                                        align: 'stretch',
                                        padding: '0 0 1px 0'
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
                                                    xtype: 'combobox',
                                                    itemId: 'combo_06',
                                                    name: 'MATERIAL_FLAG',
                                                    margin: '0 25px 0 0',
                                                    fieldLabel: '품목계정',
        							                beforeLabelTextTpl: [
        							                    '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>'
        							                ],
                                                    labelAlign: 'right',
                                                    labelSeparator: ' ',
                									queryMode: 'local',
                									displayField: 'CODE_NAME',
                									valueField: 'CODE_ID',
                									bind: {
                										store: '{storeCombo_01}'
                									},
                									value: '1120802',
                									allowBlank: false,
                                                	readOnly: true
                                                },
                                                {
                                                    xtype: 'combobox',
                                                    name: 'DATA_AUDIT_FLAG',
                                                    margin: '0 25px 0 0',
                                                    fieldLabel: '확정여부',
        							                beforeLabelTextTpl: [
        							                    '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>'
        							                ],
                                                    labelAlign: 'right',
                                                    labelSeparator: ' ',
                									queryMode: 'local',
                									displayField: 'CODE_NAME',
                									valueField: 'CODE_ID',
                									bind: {
                										store: '{cboStore_DATA_AUDIT_FLAG}'
                									},
                									allowBlank: false,
                									forceSelection: true
                                                },
                                                {
                                                    xtype: 'textfield',
                                                    name: 'DATA_AUDITER_NAME',
                                                    margin: '0 25px 0 0',
                                                    fieldLabel: '확정자',
//        							                beforeLabelTextTpl: [
//        							                    '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>'
//        							                ],
                                                    labelAlign: 'right',
                                                    labelSeparator: ' ',
                                                    readOnlyCls: 'fieldReadOnlyCls',
                                                    readOnly: true,
        											editable: false
                                                },
                                                {
                                                    xtype: 'datefield',
                                                    name: 'DATA_AUDIT_TIME',
                                                    margin: '0 25px 0 0',
                                                    fieldLabel: '확정일자',
//        							                beforeLabelTextTpl: [
//        							                    '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>'
//        							                ],
                                                    labelAlign: 'right',
                                                    labelSeparator: ' ',
        											format: 'Y-m-d H:i:s',
                                                    readOnlyCls: 'fieldReadOnlyCls',
                                                    readOnly: true,
        											editable: false
//        											allowBlank: false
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
                                                    xtype: 'textfield',
                                                    itemId: 'MATERIAL_CODE',
                                                    name: 'MATERIAL_CODE',
                                                    margin: '0 25px 0 0',
                                                    fieldLabel: '품목코드',
        							                beforeLabelTextTpl: [
        							                    '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>'
        							                ],
                                                    labelAlign: 'right',
                                                    labelSeparator: ' ',
                                                    readOnlyCls: 'fieldReadOnlyCls',
                                                    readOnly: true,
        											editable: false
                                                },
                                                {
                                                    xtype: 'combobox',
                                                    name: 'ITEM_KIND1',
                                                    itemId: 'combo_07',
                                                    margin: '0 25px 0 0',
                                                    fieldLabel: '대분류',
        							                beforeLabelTextTpl: [
        							                    '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>'
        							                ],
                                                    labelAlign: 'right',
                                                    labelSeparator: ' ',
                									queryMode: 'local',
                									displayField: 'CODE_NAME',
                									valueField: 'CODE_ID',
                									bind: {
                										store: '{storeCombo_07}'
                									},
                									forceSelection: true,
                                                	allowBlank: false
                                                },
                                                {
                                                    xtype: 'combobox',
                                                    name: 'ITEM_KIND2',
                                                    itemId: 'combo_08',
                                                    margin: '0 25px 0 0',
                                                    fieldLabel: '중분류',
        							                beforeLabelTextTpl: [
        							                    '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>'
        							                ],
                                                    labelAlign: 'right',
                                                    labelSeparator: ' ',
                									queryMode: 'local',
                									displayField: 'CODE_NAME',
                									valueField: 'CODE_ID',
                									bind: {
                										store: '{storeCombo_08}'
                									},
                									forceSelection: true,
                                                	allowBlank: false
                                                },
                                                {
                                                    xtype: 'combobox',
                                                    name: 'ITEM_KIND3',
                                                    itemId: 'combo_09',
                                                    margin: '0 25px 0 0',
                                                    fieldLabel: '소분류',
        							                beforeLabelTextTpl: [
        							                    '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>'
        							                ],
                                                    labelAlign: 'right',
                                                    labelSeparator: ' ',
                									queryMode: 'local',
                									displayField: 'CODE_NAME',
                									valueField: 'CODE_ID',
                									bind: {
                										store: '{storeCombo_09}'
                									},
                									forceSelection: true,
                                                	allowBlank: false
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
                                                    xtype: 'textfield',
                                                    name: 'MATERIAL_NAME',
                                                    margin: '0 25px 0 0',
                                                    width: 575,
                                                    fieldLabel: '품목명',
        							                beforeLabelTextTpl: [
        							                    '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>'
        							                ],
                                                    labelAlign: 'right',
                                                    labelSeparator: ' ',
                                                    allowBlank: false
                                                },
                		                        {
                		                            xtype: 'textfield',
                		                            itemId: 'tf_MAKER_CUST',
                									name: 'MAKER_CUST_NAME',
                									fieldLabel: '제조사',
                		                            labelAlign: 'right',
                		                            labelSeparator: ' ',
                		                            tagField: 'MAKER_CUST',
                                                    margin: '0 25px 0 0',
                									enableKeyEvents: true,
                									triggers: {
                										search: {
                											cls: 'x-form-search-trigger',
                								            handler: 'onOpenWindow'
                								        },
                								        clear: {
                			                                cls: 'x-form-clear-trigger',
                			                                hidden: true,
                			                                handler: 'onClearTrigger'
                			                            }
                			                        }
                		                        },
                		                        {
                		                        	xtype: 'textfield',
                		                        	name: 'MAKER_CUST',
                		                        	hidden: true
                		                        },
                		                        {
                		                            xtype: 'textfield',
                		                            itemId: 'tf_COUNTRYOFORIN',
                									name: 'COUNTRYOFORIN_NAME',
                									fieldLabel: '원산지',
                		                            labelAlign: 'right',
                		                            labelSeparator: ' ',
                                                    fieldGubun: '156',
                		                            tagField: 'COUNTRYOFORIN_CODE',
                									enableKeyEvents: true,
                									editable: false,
                									triggers: {
                										search: {
                											cls: 'x-form-search-trigger',
                								            handler: 'onOpenWindow'
                								        },
                								        clear: {
                			                                cls: 'x-form-clear-trigger',
                			                                hidden: true,
                			                                handler: 'onClearTrigger'
                			                            }
                			                        }
                		                        },
                		                        {
                		                        	xtype: 'textfield',
                		                        	name: 'COUNTRYOFORIN_CODE',
                		                        	hidden: true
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
                                                    xtype: 'textfield',
                                                    name: 'MATERIAL_SPEC',
                                                    margin: '0 25px 0 0',
                                                    width: 575,
                                                    fieldLabel: '규격',
//        							                beforeLabelTextTpl: [
//        							                    '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>'
//        							                ],
                                                    labelAlign: 'right',
                                                    labelSeparator: ' ',
//                									allowBlank: false
                                                },
                		                        {
                		                            xtype: 'textfield',
                		                            itemId: 'tf_SUPPLIER_CUST',
                									name: 'SUPPLIER_CUST_NAME',
                									fieldLabel: '공급처(판매처)',
                		                            labelAlign: 'right',
                		                            labelSeparator: ' ',
                		                            labelWidth: 100,
                                                    margin: '0 25px 0 0',
                		                            tagField: 'SUPPLIER_CUST',
                									enableKeyEvents: true,
                									triggers: {
                										search: {
                											cls: 'x-form-search-trigger',
                								            handler: 'onOpenWindow'
                								        },
                								        clear: {
                			                                cls: 'x-form-clear-trigger',
                			                                hidden: true,
                			                                handler: 'onClearTrigger'
                			                            }
                			                        }
                		                        },
                		                        {
                		                        	xtype: 'textfield',
                		                        	name: 'SUPPLIER_CUST',
                		                        	hidden: true
                		                        },
                		                        {
                		                            xtype: 'combobox',
                		                            itemId: 'cbo_UseFlag',
                		                            name: 'DELETE_FLAG',
                		                            fieldLabel: '사용구분',
        							                beforeLabelTextTpl: [
        							                    '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>'
        							                ],
                		                            labelAlign: 'right',
                		                            labelSeparator: ' ',
                									queryMode: 'local',
                									displayField: 'CODE_NAME_FULL',
                									valueField: 'CODE_ID2',
                									bind: {
                										store: '{storeCombo_05}'
                									},
                									value: '0',
                									forceSelection: true,
                									enableKeyEvents: true,
                                                	allowBlank: false
                		                        }
                                            ]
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
                                            xtype: 'fieldcontainer',
                                            margin: 0,
                                            fieldLabel: 'Label',
                                            hideLabel: true,
                                            layout: {
                                                type: 'vbox',
                                                align: 'stretch',
                                                padding: '0 0 1px 0'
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
                                                            xtype: 'combobox',
                                                            name: 'STORE_METHOD',
                                                            margin: '0 25 0 0',
                                                            fieldLabel: '보관방법',
//                							                beforeLabelTextTpl: [
//                							                    '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>'
//                							                ],
                                                            labelAlign: 'right',
                                                            labelSeparator: ' ',
                        									queryMode: 'local',
                        									displayField: 'CODE_NAME_FULL',
                        									valueField: 'CODE_ID2',
                        									bind: {
                        										store: '{storeCombo_11}'
                        									},
                        									forceSelection: true,
//                                                        	allowBlank: false
                                                        },
                                                        {
                                                            xtype: 'combobox',
                                                            name: 'QUANTIFY_METHOD',
                                                            margin: '0 25 0 0',
                                                            fieldLabel: '계량구분',
//                							                beforeLabelTextTpl: [
//                							                    '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>'
//                							                ],
                                                            labelAlign: 'right',
                                                            labelSeparator: ' ',
                        									queryMode: 'local',
                        									displayField: 'CODE_NAME_FULL',
                        									valueField: 'CODE_ID2',
                        									bind: {
                        										store: '{storeCombo_12}'
                        									},
                        									forceSelection: true,
//                                                        	allowBlank: false
                                                        },
                                                        {
                                                            xtype: 'fieldcontainer',
                                                            flex: 1,
                                                            margin: 0,
                                                            fieldLabel: '계량오차',
                                                            labelAlign: 'right',
                                                            labelSeparator: ' ',
                                                            layout: {
                                                                type: 'hbox',
                                                                align: 'stretch',
                                                                padding: '0 0 1px 0'
                                                            },
                                                            items: [
                                                                {
                                                                	 xtype: 'numberfield',
                                                                     name: 'WEIGHT_ERROR_MINUS',
                                                                     margin: '0 5 0 0',
                                                                     fieldStyle: 'text-align:right;',
                                                                     labelAlign: 'right',
                                                                     labelSeparator: ' ',
                                                                     width: 75,
                                                                     value: 0,
                                                                     maxValue: 0,
                                                                     decimalPrecision: 3,
//                                                                     allowBlank: false,
                             										selectOnFocus: true,
                             										hideTrigger: true,
                             								        keyNavEnabled: false,
                             								        mouseWheelEnabled: false
                                                                },
                                                                {
                                                                	xtype: 'displayfield',
                                                                	value: '~',
                                                                	margin: '0 0 -8 0'
                                                                },
                                                                {
                                                                	 xtype: 'numberfield',
                                                                     name: 'WEIGHT_ERROR_PLUS',
                                                                     margin: '0 0 0 5',
                                                                     fieldStyle: 'text-align:right;',
                                                                     labelAlign: 'right',
                                                                     labelSeparator: ' ',
                                                                     value: 0,
                                                                     minValue: 0,
                                                                     width: 75,
                                                                     decimalPrecision: 3,
//                                                                     allowBlank: false,
                             										selectOnFocus: true,
                             										hideTrigger: true,
                             								        keyNavEnabled: false,
                             								        mouseWheelEnabled: false
                                                                }
                                                            ]
                                                        }
                                                    ]
                                                },
                                                {
                                                    xtype: 'fieldcontainer',
                                                    margin: '9 0 10 0',
                                                    style: 'border-top:1px dashed #b3e7ff;',
                                                    fieldLabel: 'Label',
                                                    hideLabel: true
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
                                                            name: 'UNIT',
                                                            margin: '0 25px 0 0',
                                                            fieldLabel: '기본단위',
//                							                beforeLabelTextTpl: [
//                							                    '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>'
//                							                ],
                                                            labelAlign: 'right',
                                                            labelSeparator: ' ',
                        									queryMode: 'local',
                        									displayField: 'CODE_NAME_FULL',
                        									valueField: 'CODE_ID2',
                        									bind: {
                        										store: '{storeCombo_13}'
                        									},
//                        									allowBlank: false,
                        									forceSelection: true
                                                        },
                                                        {
                                                            xtype: 'numberfield',
                                                            name: 'UNIT_WEIGHT',
                                                            margin: '0 25px 0 0',
                                                            fieldLabel: '단위중량(KG/EA)',
//                							                beforeLabelTextTpl: [
//                							                    '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>'
//                							                ],
                                                            fieldStyle: 'text-align:right;',
                                                            labelAlign: 'right',
                                                            labelSeparator: ' ',
                                                            value: 0,
                                                            decimalPrecision: 4,
//                                                            allowBlank: false,
                    										selectOnFocus: true,
                    										hideTrigger: true,
                    								        keyNavEnabled: false,
                    								        mouseWheelEnabled: false
                                                        },
                                                        {
                                                         	xtype: 'textfield',
                                                            name: 'ITEM_BARCODE',
                                                            fieldLabel: '바코드',
                                                            labelAlign: 'right',
                                                            labelSeparator: ' ',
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
                                                            xtype: 'numberfield',
                                                            name: 'PACKING_WEIGHT',
                                                            margin: '0 25px 0 0',
                                                            fieldLabel: 'PKG중량<br>(KG/BOX)',
//                							                beforeLabelTextTpl: [
//                							                    '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>'
//                							                ],
                                                            fieldStyle: 'text-align:right;',
                                                            labelAlign: 'right',
                                                            labelSeparator: ' ',
                                                            value: 0,
                                                            decimalPrecision: 4,  
//                        									allowBlank: false,
                    										selectOnFocus: true,
                    										hideTrigger: true,
                    								        keyNavEnabled: false,
                    								        mouseWheelEnabled: false
                                                        },
                                                        {
                                                            xtype: 'numberfield',
                                                            name: 'PACKING_EA',
                                                            margin: '0 25px 0 0',
                                                            fieldLabel: 'PKG수량<br>(EA/BOX)',
//                							                beforeLabelTextTpl: [
//                							                    '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>'
//                							                ],
                                                            fieldStyle: 'text-align:right;',
                                                            labelAlign: 'right',
                                                            labelSeparator: ' ',
                                                            value: 0,
                                                            decimalPrecision: 4,  
//                        									allowBlank: false,
                    										selectOnFocus: true,
                    										hideTrigger: true,
                    								        keyNavEnabled: false,
                    								        mouseWheelEnabled: false
                                                        },
                                                        {
                                                            xtype: 'numberfield',
                                                            name: 'PALET_BOX_EA',
                                                            margin: '0 25px 0 0',
                                                            fieldLabel: 'PLT<br>(BOX/PALET)',
//                							                beforeLabelTextTpl: [
//                							                    '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>'
//                							                ],
                                                            fieldStyle: 'text-align:right;',
                                                            labelAlign: 'right',
                                                            labelSeparator: ' ',
                                                            value: 0,
                                                            decimalPrecision: 4,  
//                        									allowBlank: false,
                    										selectOnFocus: true,
                    										hideTrigger: true,
                    								        keyNavEnabled: false,
                    								        mouseWheelEnabled: false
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
                                                            xtype: 'numberfield',
                                                            name: 'EXPIRY_DAY_CNT',
                                                            margin: '0 25 0 0',
                                                            fieldLabel: '유통기한(일수)',
//                							                beforeLabelTextTpl: [
//                							                    '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>'
//                							                ],
                                                            fieldStyle: 'text-align:right;',
                                                            labelAlign: 'right',
                                                            labelSeparator: ' ',
                                                            value: 0,
                                                            decimalPrecision: 0,  
//                        									allowBlank: false,
                    										selectOnFocus: true,
                    										hideTrigger: true,
                    								        keyNavEnabled: false,
                    								        mouseWheelEnabled: false
                                                        },
                                                        {
                                                            xtype: 'numberfield',
                                                            name: 'EXPIRY_MONTH_CNT',
                                                            margin: '0 25 0 0',
                                                            fieldLabel: '유통기한(달수)',
//                							                beforeLabelTextTpl: [
//                							                    '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>'
//                							                ],
                                                            fieldStyle: 'text-align:right;',
                                                            labelAlign: 'right',
                                                            labelSeparator: ' ',
                                                            value: 0,
                                                            decimalPrecision: 0,  
//                        									allowBlank: false,
                    										selectOnFocus: true,
                    										hideTrigger: true,
                    								        keyNavEnabled: false,
                    								        mouseWheelEnabled: false
                                                        }
                                                    ]
                                                },
                                                {
                                                    xtype: 'fieldcontainer',
                                                    flex: 1,
                                                    margin: '9 0 10 0',
                                                    style: 'border-top:1px dashed #b3e7ff;',
                                                    fieldLabel: 'Label',
                                                    hideLabel: true
                                                },
                                                {
                                                    xtype: 'fieldcontainer',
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
                                                            name: 'UNIT_STORE',
                                                            margin: '0 25px 0 0',
                                                            fieldLabel: '입고단위',
//                							                beforeLabelTextTpl: [
//                							                    '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>'
//                							                ],
                                                            labelAlign: 'right',
                                                            labelSeparator: ' ',
                        									queryMode: 'local',
                        									displayField: 'CODE_NAME_FULL',
                        									valueField: 'CODE_ID2',
                        									bind: {
                        										store: '{storeCombo_13}'
                        									},
//                        									allowBlank: false,
                        									forceSelection: true
                                                        },
                                                        {
                                                            xtype: 'combobox',
                                                            name: 'UNIT_PURCHASE',
                                                            margin: '0 25px 0 0',
                                                            fieldLabel: '발주단위',
//                							                beforeLabelTextTpl: [
//                							                    '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>'
//                							                ],
                                                            labelAlign: 'right',
                                                            labelSeparator: ' ',
                        									queryMode: 'local',
                        									displayField: 'CODE_NAME_FULL',
                        									valueField: 'CODE_ID2',
                        									bind: {
                        										store: '{storeCombo_13}'
                        									},
//                        									allowBlank: false,
                        									forceSelection: true
                                                        },
                                                        {
                                                            xtype: 'numberfield',
                                                            name: 'CONVERSION_FACTOR',
                                                            margin: '0 25px 0 0',
                                                            fieldLabel: '변환계수(단가< >발주)',
                                                            labelWidth: 130,
                                                            width: 275,
//                							                beforeLabelTextTpl: [
//                							                    '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>'
//                							                ],
                                                            fieldStyle: 'text-align:right;',
                                                            labelAlign: 'right',
                                                            labelSeparator: ' ',
                                                            value: 0,
                                                            decimalPrecision: 4,  
//                        									allowBlank: false,
                    										selectOnFocus: true,
                    										hideTrigger: true,
                    								        keyNavEnabled: false,
                    								        mouseWheelEnabled: false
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
                                                            name: 'UNIT_SALE',
                                                            margin: '0 25 0 0',
                                                            fieldLabel: '단가단위',
//                							                beforeLabelTextTpl: [
//                							                    '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>'
//                							                ],
                                                            labelAlign: 'right',
                                                            labelSeparator: ' ',
                        									queryMode: 'local',
                        									displayField: 'CODE_NAME_FULL',
                        									valueField: 'CODE_ID2',
                        									bind: {
                        										store: '{storeCombo_13}'
                        									},
//                        									allowBlank: false,
                        									forceSelection: true
                                                        },
                                                        {
                                                        	xtype: 'combobox',
                                                            name: 'UNIT_PACKING',
                                                            margin: '0 25 0 0',
                                                            fieldLabel: '포장단위',
//                							                beforeLabelTextTpl: [
//                							                    '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>'
//                							                ],
                                                            labelAlign: 'right',
                                                            labelSeparator: ' ',
                        									queryMode: 'local',
                        									displayField: 'CODE_NAME_FULL',
                        									valueField: 'CODE_ID2',
                        									bind: {
                        										store: '{storeCombo_13}'
                        									},
//                        									allowBlank: false,
                        									forceSelection: true
                                                        },
                                                        {
                                                            xtype: 'numberfield',
                                                            name: 'CONVERSION_FACTOR_OI',
                                                            margin: '0 25px 0 0',
                                                            fieldLabel: '변환계수(발주< >입고)',
                                                            labelWidth: 130,
                                                            width: 275,
//                							                beforeLabelTextTpl: [
//                							                    '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>'
//                							                ],
                                                            fieldStyle: 'text-align:right;',
                                                            labelAlign: 'right',
                                                            labelSeparator: ' ',
                                                            value: 0,
                                                            decimalPrecision: 4,  
//                        									allowBlank: false,
                    										selectOnFocus: true,
                    										hideTrigger: true,
                    								        keyNavEnabled: false,
                    								        mouseWheelEnabled: false
                                                        }
                                                    ]
                                                },
                                                {
                                                    xtype: 'fieldcontainer',
                                                    flex: 1,
                                                    margin: '9 0 10 0',
                                                    style: 'border-top:1px dashed #b3e7ff;',
                                                    fieldLabel: 'Label',
                                                    hideLabel: true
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
                                                            name: 'STOCK_USE_FLAG',
                                                            margin: '0 25px 0 0',
                                                            fieldLabel: '재고사용',
//                							                beforeLabelTextTpl: [
//                							                    '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>'
//                							                ],
                                                            labelAlign: 'right',
                                                            labelSeparator: ' ',
                        									queryMode: 'local',
                        									displayField: 'CODE_NAME',
                        									valueField: 'CODE_ID',
                        									bind: {
                        										store: '{storeCombo_16}'
                        									},
//                        									allowBlank: false,
                        									forceSelection: true
                                                        },
                                                        {
                                                            xtype: 'numberfield',
                                                            name: 'SAFE_INVOICE',
                                                            margin: '0 25px 0 0',
                                                            fieldLabel: '안전재고',
                                                            fieldStyle: 'text-align:right;',
                                                            labelAlign: 'right',
                                                            labelSeparator: ' ',
                                                            decimalPrecision: 0,  
                                                            value: 0,
                    										selectOnFocus: true,
                    										hideTrigger: true,
                    								        keyNavEnabled: false,
                    								        mouseWheelEnabled: false
                                                        },
                                                        {
                                                            xtype: 'numberfield',
                                                            name: 'DEFROST_TIME',
                                                            margin: '0 5 0 0',
                                                            fieldLabel: '해동시간(H)',
//                							                beforeLabelTextTpl: [
//                							                    '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>'
//                							                ],
                                                            labelWidth: 130,
                                                            width: 275,
                                                            fieldStyle: 'text-align:right;',
                                                            labelAlign: 'right',
                                                            labelSeparator: ' ',
                                                            value: 0,
                                                            decimalPrecision: 0,
//                                                            allowBlank: false,
                    										selectOnFocus: true,
                    										hideTrigger: true,
                    								        keyNavEnabled: false,
                    								        mouseWheelEnabled: false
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
                                                            xtype: 'numberfield',
                                                            name: 'STANDARD_PRICE',
                                                            margin: '0 25px 0 0',
                                                            fieldLabel: '표준단가',
                                                            fieldStyle: 'text-align:right;',
                                                            labelAlign: 'right',
                                                            labelSeparator: ' ',
                                                            decimalPrecision: 4,  
                                                            value: 0,
                    										selectOnFocus: true,
                    										hideTrigger: true,
                    								        keyNavEnabled: false,
                    								        mouseWheelEnabled: false
                                                        },
                                                        {
                                                            xtype: 'numberfield',
                                                            name: 'LEAD_TIME',
                                                            margin: '0 25px 0 0',
                                                            fieldLabel: '구매소요일',
                                                            fieldStyle: 'text-align:right;',
                                                            labelAlign: 'right',
                                                            labelSeparator: ' ',
                                                            decimalPrecision: 0,  
                                                            value: 0,
                    										selectOnFocus: true,
                    										hideTrigger: true,
                    								        keyNavEnabled: false,
                    								        mouseWheelEnabled: false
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
                                                            name: 'INSPECTFLAG',
                                                            margin: '0 25px 0 0',
                                                            fieldLabel: '검사여부',
//                							                beforeLabelTextTpl: [
//                							                    '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>'
//                							                ],
                                                            labelAlign: 'right',
                                                            labelSeparator: ' ',
                        									queryMode: 'local',
                        									displayField: 'CODE_NAME',
                        									valueField: 'CODE_ID',
                        									bind: {
                        										store: '{storeCombo_14}'
                        									},
//                        									allowBlank: false,
                        									forceSelection: true
                                                        },
                                                        {
                                                            xtype: 'combobox',
                                                            name: 'LOT_FLAG',
                                                            margin: '0 25 0 0',
                                                            fieldLabel: 'LOT관리여부',
//                							                beforeLabelTextTpl: [
//                							                    '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>'
//                							                ],
                                                            labelAlign: 'right',
                                                            labelSeparator: ' ',
                        									queryMode: 'local',
                        									displayField: 'CODE_NAME',
                        									valueField: 'CODE_ID',
                        									bind: {
                        										store: '{storeCombo_15}'
                        									},
//                        									allowBlank: false,
                        									forceSelection: true
                                                        }
                                                    ]
                                                },
                                                {
                                                    xtype: 'fieldcontainer',
                                                    flex: 1,
                                                    margin: '9 0 10 0',
                                                    style: 'border-top:1px dashed #b3e7ff;',
                                                    fieldLabel: 'Label',
                                                    hideLabel: true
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
                                                            name: 'QC_KIND_NAME1',
                                                            margin: '0 25 0 0',
                                                            fieldLabel: '식품유형(대분류)',
                                                            labelAlign: 'right',
                                                            labelSeparator: ' ',
                                                            readOnlyCls: 'fieldReadOnlyCls',
                                                            readOnly: true,
                         									editable: false,
                         									triggers: {
                         										search: {
                         											cls: 'x-form-search-trigger',
                         								            handler: 'onOpenWindow'
                         								        }
                         			                        }
                                                        },
                     		                        	{
                         		                        	xtype: 'textfield',
                         		                        	name: 'QC_KIND1',
                         		                        	hidden: true
                         		                        },
                                                        {
                                                         	xtype: 'textfield',
                                                            name: 'QC_KIND_NAME2',
                                                            margin: '0 25 0 0',
                                                            fieldLabel: '식품유형(중분류)',
                                                            labelAlign: 'right',
                                                            labelSeparator: ' ',
                                                            readOnlyCls: 'fieldReadOnlyCls',
                                                            readOnly: true,
                         									editable: false,
                         									triggers: {
                         										search: {
                         											cls: 'x-form-search-trigger',
                         								            handler: 'onOpenWindow'
                         								        }
                         			                        }
                                                        },
                         		                        {
                         		                        	xtype: 'textfield',
                         		                        	name: 'QC_KIND2',
                         		                        	hidden: true
                         		                        }
                                                    ]
                                                },
                                                {
                                                    xtype: 'fieldcontainer',
                                                    margin: 0,
                                                    width: 575,
                                                    fieldLabel: 'Label',
                                                    hideLabel: true,
                                                    labelAlign: 'right',
                                                    layout: {
                                                        type: 'hbox',
                                                        align: 'stretch',
                                                        padding: '0 0 1px 0' 
                                                    },
                                                    items: [
                                                        {
                                                            xtype: 'textfield',
                                                            name: 'ETC',
                                                            margin: '0 25 0 0',
                                                            width: 575,
                                                            fieldLabel: '비 고',
                                                            labelAlign: 'right',
                                                            labelSeparator: ' '
                                                        }
                                                    ]
                                                }
                                            ]
                                        },
                                        {
                                            xtype: 'panel',
                                            title: '원재료 이미지',
                                            reference: 'imagePanel',
                                            layout: 'card',
                                            ui: 'panelCls_10',
                                            maxWidth: 300,	
                                            maxHeight: 350,
                                            tools: [
                                            	{
                                            		xtype: 'displayfield',
                                            		margin: '0 5 -8 0',
                                            		value: '<span style="color:#fff">최적 사이즈 300px X 300px</span>'
                                            	}
                                            ],
                                            bbar: [
                                            	{
	                                                itemId: 'onCreateImage',
	                                                text: '등록',
	                                                ui: 'default-small',
	                                                handler: 'onCreateImage'
	                                            },
                                            	'->',
                                            	{
	                                                itemId: 'card-prev',
	                                                text: '&laquo; 이전',
	                                                ui: 'default-small',
	                                                handler: 'showPrevious',
	                                                disabled: true
	                                            },
	                                            {
	                                                itemId: 'card-next',
	                                                text: '다음 &raquo;',
	                                                ui: 'default-small',
	                                                handler: 'showNext',
	                                                disabled: true
	                                            }
                                            ],
                                            items: [
                                            	{
	                       							xtype: 'image',
	                       							itemId: 'card02-0',	
                                                    src: 'resources/images/default_item_image.jpg',	
                                                    style: 'border:1px solid #d0d0d0; background:#fff;',
                                                    flex: 1
	                       						}
                                            ]
                                        }
                                    ]
                                }
                            ]
                        },
                        {
                        	xtype: 'grid',
                        	title: 'InterLock 상태',
                			bind: {
                				store: '{gridStore_InterLockStatus}'
                			},
                			viewConfig: {
                				emptyText: '<center>데이터가 없습니다.</center>',
                				stripeRows: true,
                				enableTextSelection: true,
								getRowClass: function (record) {
									if (record.get('INTER_LOCK_FLAG') == '1') {
										return 'boldText3';
									}
								}
                			},
                			columns: [
                                {
                                    xtype: 'gridcolumn',
                                    style: 'text-align:center;',
                                    align: 'center',
                                    width: 100,
                                    dataIndex: 'INTER_LOCK_GBN_CODE',
                                    text: '업무',
                                    renderer: 'onRenderer_INTER_LOCK_GBN_CODE'
                                },
                                {
                                    xtype: 'gridcolumn',
                                    style: 'text-align:center;',
                                    align: 'center',
                                    defaultWidth: 60,
                                    dataIndex: 'INTER_LOCK_FLAG_NAME',
                                    text: '상태'
                                },
                                {
                                    xtype: 'datecolumn',
                                    style: 'text-align:center;',
                                    width: 130,
                                    align: 'center',
                                    dataIndex: 'INTER_LOCK_APPLY_TIME',
                                    text: '적용일시',
                                    renderer: function(value) {
                                    	return value.substring(0,4) + '-' + value.substring(4,6) + '-' + value.substring(6,8) + ' ' + value.substring(8,10) + ':' + value.substring(10,12)
                                    }
                                },
                                {
                                    xtype: 'gridcolumn',
                                    style: 'text-align:center;',
                                    width: 350,
                                    defaultWidth: 60,
                                    dataIndex: 'INTER_LOCK_CNT',
                                    text: '사유'
                                },
                                {
                                    xtype: 'gridcolumn',
                                    style: 'text-align:center;',
                                    defaultWidth: 60,
                                    dataIndex: 'REG_MAN_NAME',
                                    text: '등록자'
                                },
                                {
                                    xtype: 'datecolumn',
                                    style: 'text-align:center;',
                                    width: 130,
                                    align: 'center',
                                    dataIndex: 'REG_TIME',
                                    text: '등록일시',
                                    renderer: function(value) {
                                    	return value.substring(0,4) + '-' + value.substring(4,6) + '-' + value.substring(6,8) + ' ' + value.substring(8,10) + ':' + value.substring(10,12)
                                    }
                                }
                            ]
                        }
                    ]
                },
                {
                	xtype: 'form',
                	itemId: 'form_InterLock',
                    title: 'InterLock',
                    layout: {
                    	type: 'vbox',
                    	align: 'stretch'
                    },
                    disabled: true,
                    items: [
                        {
                            xtype: 'gridpanel',
                            flex: 1,
                			bind: {
                				store: '{gridStore_InterLock}'
                			},
                			viewConfig: {
                				emptyText: '<center>데이터가 없습니다.</center>',
                				stripeRows: true,
                				enableTextSelection: true
                			},
                            tbar: [
                            	{
                                    xtype: 'fieldset',
                                    flex: 1,
                                    margin: '0 10 0 10',
									padding: '0 5 5 5',
                                    collapsible: true,
                                    layout: {
                                        type: 'vbox',
                                        align: 'stretch'
                                    },
                                    items: [
                                        {
                                            xtype: 'fieldcontainer',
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
                                                    itemId: 'cboINTER_LOCK_GBN_CODE',
                                                    name: 'INTER_LOCK_GBN_CODE',
                                                    margin: '0 25px 0 0',
                                                    fieldLabel: '등록업무',
                                                    labelAlign: 'right',
                                                    labelSeparator: ' ',
                                                    labelWidth: 60,
                									queryMode: 'local',
                									displayField: 'CODE_NAME_FULL',
                									valueField: 'CODE_ID2',
                									bind: {
                										store: '{cboStore_INTER_LOCK_GBN_CODE}'
                									},
                									editable: false,
                									allowBlank: false
                                                },
                								{
                									xtype: 'segmentedbutton',
                                                    name: 'INTER_LOCK_FLAG',
                						            items: [
                						            	{
                						            		text: 'Interlock설정',
                						            		itemId: 'segBtn01',
                											glyph: 'xf023@FontAwesome',
                						            		ui: 'default-small',
                						                    iconAlign: 'right',
                							                pressed: true
                						            	},
                						            	{
                						            		itemId: 'segBtn02',
                											glyph: 'xf09c@FontAwesome',
                								            iconAlign: 'right',
                						            		ui: 'default-small',
                						            		disabled: true
                						            	}
                						            ]
                								},
                                                {
                                                    xtype: 'datefield',
                                                    name: 'INTER_LOCK_APPLY_DATE',
                                                    margin: '0 5 0 0',
                                                    fieldLabel: '적용일시',
                                                    labelAlign: 'right',
                                                    labelSeparator: ' ',
                                                    labelWidth: 60,
        											format: 'Y-m-d',
        											editable: false,
                									allowBlank: false,
        											value: new Date()
                                                },
                                                {
                                                	xtype: 'combo',
                                                    name: 'INTER_LOCK_APPLY_TIME',
                                                    labelWidth: 60,
                                                    width: 120,
                                                    minValue: '0800',
                                                    maxValue: '0730',
                                                    increment: 30,
                                                    margin: '0 0 0 5',
                                                    value: Ext.util.Format.date(new Date(), 'H30'),
                									queryMode: 'local',
                									displayField: 'CODE_NAME',
                									valueField: 'CODE_ID',
                									bind: {
                										store: '{cboStore_INTER_LOCK_APPLY_TIME}'
                									},
                									editable: false,
                									allowBlank: false
                                                }
                                            ]
                                        },
                                        {
                                            xtype: 'fieldcontainer',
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
                                                    name: 'INTER_LOCK_CNT',
                                                    margin: '0 25 0 0',
                                                    width: 495,
                                                    fieldLabel: '등록사유',
                                                    labelAlign: 'right',
                                                    labelSeparator: ' ',
                                                    labelWidth: 60,
                									allowBlank: false
                                                }
                                            ]
                                        },
                                        {
                                            xtype: 'fieldcontainer',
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
                                                    xtype: 'button',
                                                    itemId: 'BtnInterLock',
                                                    margin: '10 0 0 0',
                                                    text: 'Interlock 실행'
                                                }
                                            ]
                                        }
                                    ]
                                }
                            ],
                            columns: [
                                {
                                	xtype: 'rownumberer',
        					text: 'No'
                                },
                                {
                                    xtype: 'gridcolumn',
                                    style: 'text-align:center;',
                                    align: 'center',
                                    width: 100,
                                    dataIndex: 'INTER_LOCK_GBN_CODE',
                                    text: '등록업무',
                                    renderer: 'onRenderer_INTER_LOCK_GBN_CODE'
                                },
                                {
                                    xtype: 'gridcolumn',
                                    style: 'text-align:center;',
                                    align: 'center',
                                    defaultWidth: 50,
                                    dataIndex: 'INTER_LOCK_FLAG_NAME',
                                    text: '상태'
                                },
                                {
                                    xtype: 'datecolumn',
                                    style: 'text-align:center;',
                                    width: 130,
                                    align: 'center',
                                    dataIndex: 'INTER_LOCK_APPLY_TIME',
                                    text: '적용일시',
                                    renderer: function(value) {
                                    	return value.substring(0,4) + '-' + value.substring(4,6) + '-' + value.substring(6,8) + ' ' + value.substring(8,10) + ':' + value.substring(10,12)
                                    }
                                },
                                {
                                    xtype: 'gridcolumn',
                                    style: 'text-align:center;',
                                    width: 350,
                                    defaultWidth: 60,
                                    dataIndex: 'INTER_LOCK_CNT',
                                    text: '등록사유'
                                },
                                {
                                    xtype: 'gridcolumn',
                                    style: 'text-align:center;',
                                    defaultWidth: 60,
                                    dataIndex: 'REG_MAN_NAME',
                                    text: '등록자'
                                },
                                {
                                    xtype: 'datecolumn',
                                    style: 'text-align:center;',
                                    width: 130,
                                    align: 'center',
                                    dataIndex: 'REG_TIME',
                                    text: '등록일시',
                                    renderer: function(value) {
                                    	return value.substring(0,4) + '-' + value.substring(4,6) + '-' + value.substring(6,8) + ' ' + value.substring(8,10) + ':' + value.substring(10,12)
                                    }
                                }
                            ]
                        }
                    ]
                },
                {
                	xtype: 'form',
                	itemId: 'form_Docu',
                    title: '첨부파일',
                    layout: 'fit',
                    disabled: true,
                    items: [
                        {
                            xtype: 'gridpanel',
                            itemId: 'grid_Docu',
                            flex: 1,
                            bind: {
                            	store: '{gridStore_Docu}'
                            },
							viewConfig: {
								emptyText: '<center>첨부파일이 없습니다.</center>',
								stripeRows: true,
								enableTextSelection: false
							},
							tbar: [
								'->',
								{
									xtype: 'filefield',
									name: 'uploadFile',
									labelSeparator: '',
									emptyText: '첨부파일을 선택해주세요.',
									buttonText: '파일선택',
									buttonOnly: true,
									ui: 'default-small',
									listeners:{ 
										afterrender : 'uploadAfterrender',
										change: 'uploadChange'
									}
								}
							],
							columns: [
								{
									xtype: 'rownumberer',
        					text: 'No'
								},
								{
									text: '파일명',
									flex: 1,
									style: 'text-align:center;',
									align: 'left',
									menuDisabled: true,
									dataIndex: 'DOCU_NAME',
									renderer: function(value, meta, record) {
										var FILE_EXT = record.get('FILE_EXT');
										if (FILE_EXT == 'pdf') {
											value = '<i class="far fa-file-pdf" style="font-size:14px;"></i> ' + value;
										} else if (FILE_EXT == 'xlsx' || FILE_EXT == 'xls') {
											value = '<i class="far fa-file-excel" style="font-size:14px;"></i> ' + value;
										} else if (FILE_EXT == 'zip') {
											value = '<i class="far fa-file-archive" style="font-size:14px;"></i> ' + value;
										} else if (FILE_EXT == 'docx' || FILE_EXT == 'doc') {
											value = '<i class="far fa-file-word" style="font-size:14px;"></i> ' + value;
										} else if (FILE_EXT == 'pptx' || FILE_EXT == 'ppt') {
											value = '<i class="far fa-file-powerpoint" style="font-size:14px;"></i> ' + value;
										} else if (FILE_EXT == 'txt') {
											value = '<i class="far fa-file-alt" style="font-size:14px;"></i> ' + value;
										} else if (FILE_EXT == 'jpg' || FILE_EXT == 'jpeg' || FILE_EXT == 'png' || FILE_EXT == 'bmp' || FILE_EXT == 'gif') {
											value = '<i class="far fa-file-image" style="font-size:14px;"></i> ' + value;
										} else {
											value = '<i class="far fa-file" style="font-size:14px;"></i> ' + value;
										}
										
										if (Number(record.get('FILE_SIZE')) > 0) {
											value = value + ' (' + number_with_delimiter(number_to_human_size(Number(record.get('FILE_SIZE')))) + ')';
										}
										
//										if (record.get('DOWNLOAD_TERM_FLAG') == '1') {
//											value = '<div style="color:#919191;">' + value + '</div>';
//										}
										
										return '<div class="docuLink_css">' + value + '</div>';
									}
								},
								{
									text: '등록자',
									width: 80,
									style: 'text-align:center;',
									align: 'center',
									menuDisabled: true,
									sortable: false,
									dataIndex: 'BASE_NAME'
								},
								{
									text: '등록일',
									width: 100,
									style: 'text-align:center;',
									align: 'center',
									menuDisabled: true,
									sortable: false,
									dataIndex: 'OPTIME',
									renderer: function(value) {
										if (value.replace(/\s/g,"") != "") {
											value = value.substring(0,4) + '-' + value.substring(4,6) + '-' + value.substring(6,8);
										}
										return value;
									}
								},
				                {
				                	xtype: 'actioncolumn',
				                	width: 40,
									style: 'text-align:center;',
									align: 'center',
				                    menuDisabled: true,
				                    sortable: false,
				                    items: [
				                    	{
					                        iconcls: 'x-form-search-trigger',
					                        tooltip: '열람이력',
					                        style: 'margin:0 5px 0 0;',
					                        handler: 'onOpenDocu',			                                          
                                            getTip: function(v, meta, rec) {          
                                                if (Number(rec.get('VIEW_CNT')) > 0) {                                                                      
                                                	return '열람이력';
                                                } else {
                                                	return '';
                                                }
                                            },		                                          
                                            getClass: function(v, meta, rec) {          
                                                if(Number(rec.get('VIEW_CNT')) > 0) {                                                                      
                                                	return 'x-fa fa-search';
                                                }
                                            }
				                    	}
				                    ]
				                },
				                {
				                	xtype: 'actioncolumn',
				                	width: 40,
									style: 'text-align:center;',
									align: 'center',
				                    menuDisabled: true,
				                    sortable: false,
				                    items: [
				                    	{
					                        iconCls: 'x-fas fa-minus-square',
					                        tooltip: '파일삭제',
					                        style: 'margin:0 5px 0 0;',
					                        handler: 'onDelDocu'
				                    	}
				                    ]
				                }
							]
                        }
                    ]
                }
            ]
        }
    ]
});