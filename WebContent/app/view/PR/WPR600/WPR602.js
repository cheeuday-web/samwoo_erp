/***************************************************************************
 * 프로그램명 : 생산/개발관리 > RFID 관리 > 파렛트 입출현황
 * 파  일  명 : WPR601
 * 작  성  자 : 김유진
 * 작  성  일 : 2023.06.26
 * 테  이  블 : TMA810	
 * 참조 테이블: TMA823, TCO601 
 * 
 * 설      명 : 파렛트 입출현황 view
 ***************************************************************************/
Ext.define('iPlusERP.view.PR.WPR600.WPR602', {
    extend: 'Ext.panel.Panel',
    xtype: 'WPR602',

    controller: 'WPR602',
    viewModel: {
        type: 'WPR602'
    },

    layout: {
        type: 'vbox',
        align: 'stretch',
    },

    dockedItems: [
        {
            xtype: 'commonToolbar2',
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
				margin: '0 5 0 0',
				fieldDefaults: {
					labelSeparator: ''
				}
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
                                    xtype: 'combo',
                                    itemId: 'tf_PLANT_CODE',
                                    fieldLabel: replaceLocale('사업장'),
                                    queryMode: 'local',
                                    displayField: 'CODE_NAME',
							        valueField: 'CODE_ID',
                                    bind: {
                                        store: '{cboStore_plantCode}'
                                    },
                                    listeners: {
                                        render: function(cbo) {
                                            cbo.setValue('999');
                                        }
                                    }
                                }
							]
						},
						{
							xtype: 'fieldcontainer',
							fieldLabel: replaceLocale('입출일'),
							layout: 'hbox',
							defaults: {
								flex: 1,
								margin: '0 5 0 0'
							},
							items: [
                                {
                                    xtype: 'datefield',
                                    value: Ext.Date.add(new Date(), Ext.Date.MONTH, -1),
                                    itemId: 'df_Search01_FromDate',
                                    enableKeyEvents: true,
                                    listeners: {
                                        keyup: 'onKeyUp_Search'
                                    }
                                },
                                {
                                    xtype: 'datefield',
                                    itemId: 'df_Search01_ToDate',
                                    value: new Date(),
                                    enableKeyEvents: true,
                                    listeners: {
                                        keyup: 'onKeyUp_Search'
                                    }
                                },
							]
						}
					]
				},
				{
					xtype: 'fieldcontainer',
					items: [
						{
							xtype: 'textfield',
                            name: 'CUSTOMER_NAME',
                            itemId: 'tf_CUSTOMER_NAME',
                            fieldLabel: replaceLocale('입출처'),
                            inputType: 'search',
                            enableKeyEvents: true,
                            triggers: {
                                search: {
                                    cls: 'x-form-search-trigger',
                                    handler: 'onSearchCustomer'
                                }
                            },
                            listeners: {
                                keyup: 'onKeyUpCustomer',
                                change: function(field, value) {
                                    if (field.getValue().length == 0) {
                                        field.setCodeValue('');
                                    }
                                }
                            }
                        },
                        {
                            xtype: 'checkboxfield',
                            name: 'select',
                            itemId: 'cf_select',
                            fieldLabel: replaceLocale('이력조회'),
                            listeners: {
                                render: function(cf) {
                                    cf.setValue('1');  // 기본상태: 체크된 상태
                                }
                            }
                        }
                    ]
				}
			]
		}
	],

    items: [
        {
            xtype: 'grid',
            title: replaceLocale('파렛트 입출현황'),
            flex: 1,
            itemId: 'gridWPR602_01',
            stateId: 'WPR602_gridWPR602_01',
            bind: {
                store: '{storeWPR602_01}'
            },
            viewConfig: {
				getRowClass: function (record) {
                    // 폐기일
                    if (record.get('DISPOSAL_STATUS'))
                    {
                        if(record.get('IO_DATE') > record.get('DISPOSAL_STATUS') ) {
                            return 'textChangeColor_red'
                        }
                    }
                    // 판매일
                    if (record.get('SALE_STATUS'))
                    {
                        if (record.get('IO_DATE') > record.get('SALE_STATUS') ) {
                            return 'textChangeColor_red'
                        }
                    }
				},
            },
            columns: [
                {
                    xtype: 'rownumberer'
                },
                {
                    text: replaceLocale('사업장'),
                    dataIndex: 'PLANT_CODE',
                    width: 120,
                    align: 'center',
                    renderer: 'onRenderer_PLANT_CODE'
                },
                {
                    xtype: 'datecolumn',
                    text: replaceLocale('입출일'),
                    dataIndex: 'IO_DATE',
                    width: 120,
                    editor: {
						xtype: 'datefield',
					}
                },
                {
                    xtype: 'datecolumn',
                    text:  replaceLocale('입출시간'),
                    dataIndex: 'IO_TIME',
                    width: 120,
                    editor: {
						xtype: 'datefield',
					},
                    format: 'H:i:s' 
                },
                {
                    text: replaceLocale('입출구분'),
                    dataIndex: 'IO_FLAG',
                    width: 80,
                    align: 'center',
                    renderer: 'onRendererIoFlag'
                },
                {
                    text: replaceLocale('파렛트번호'),
                    dataIndex: 'PALLET_CODE',
                    align: 'center',
                    width: 110
                },
                {
                    text: replaceLocale('RFID태그관리번호'),
                    dataIndex: 'RFID_TAG_CODE',
                    width: 180,
                    align:  'center'
                },
                {
                    text: replaceLocale('입출처'),
                    dataIndex: 'IO_CUSTOMER',
                    align: 'center',
                    width: 180
                },
                {
                    text: replaceLocale('등록구분'),
                    dataIndex: 'IO_TYPE', 
                    align: 'center',
                    width: 100,
                    renderer: 'onRendererIoType'
                },
                {
                    xtype: 'datecolumn',
                    text: replaceLocale('판매일'),
                    dataIndex: 'SALE_STATUS',      // 파렛트 상태가 판매인 경우
                    width: 120,
                    editor: {
						xtype: 'datefield',
					}
                },
                {
                    xtype: 'datecolumn',
                    text: replaceLocale('폐기일'),
                    dataIndex: 'DISPOSAL_STATUS', // 파렛트 상태가 폐기인 경우
                    width: 120,
                    editor: {
						xtype: 'datefield',
					}
                },
                {
                    xtype: 'actioncolumn',
                    width: 50,
                    dataIndex: 'PALLET_PICTURE',
                    text: '사진',
                    align: 'center',
                    items: [
                       {
                          iconcls: 'x-form-search-trigger',
                          tooltip: '사진보기',
                          style: 'margin:0 5px 0 0;',
                          handler: 'onOpenImage',          
                       }
                    ]
                 }
            ]
        }
    ]
});