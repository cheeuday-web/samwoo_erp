Ext.define('iPlusERP.view.CO.WCO800.WCO802', {
	extend: 'Ext.form.Panel',
	xtype: 'WCO802',
	title: 'TV별 노출페이지 설정',
	controller: 'WCO802',
	viewModel: {
		type: 'WCO802_ST'
	},
	layout: {
		type: 'vbox',
		align: 'stretch'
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
            title: replaceLocale('TV설정'),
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
            items: [
                {
                    xtype: 'fieldcontainer',
                    layout: {
                        type: 'vbox',
                        align: 'stretch'
                    },
                    items: [
                        {
                            xtype: 'fieldcontainer',
                            layout: 'hbox',
                            defaults: {
                                margin: '0 5 0 0'
                            },
                            items: [
                                {

                                    xtype: 'combobox',
                                    itemId: 'cboTV',
                                    emptyText: 'TV명',
                                    autoEl: {
                                        'data-qtip': "TV명"
                                    },
                                    queryMode: 'local',
                                    displayField: 'TV_NAME',
                                    valueField: 'TV_SEQ',
                                    bind: {
                                        store: '{storeCombo_TV}'
                                    },
                                    forceSelection: true
                                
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
			xtype: 'panel',
			flex: 1,
			layout: {
                type: 'hbox',
                align: 'stretch'
            },
			items: [
				{
					xtype: 'gridpanel',
					title: '미노출 페이지 목록',
					itemId: 'grid_01',
//					height: 600,
					flex:2,
					region: 'west',
					split: true,
					
					bind: {
						store: '{store_01}'
					},
					stateId: 'WCO802_gridMainInfor',
					viewConfig: {
						
						emptyText: '<center>' + replaceLocale('데이터가 없습니다.') + '</center>',
					},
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
				            items: [
				                {
				                    xtype: 'fieldcontainer',
				                    flex: 1,
				                    layout: {
				                        type: 'vbox',
				                        align: 'stretch'
				                    },
				                    items: [
				                        {
				                            xtype: 'fieldcontainer',
				                            flex: 1,
				                            layout: 'vbox',
				                            defaults: {
				                                margin: '0 5 5 0'
				                            },
				                            items: [
				                                
				                                {
				                                    xtype: 'textfield',
				                                    itemId: 'tfMngNo',
				                                    fieldLabel: '관리번호',
				                                    flex: 1,
				                                    inputType: 'search',
				                                    checkChangeBuffer: 300,
				                                    enableKeyEvents: true
				                                },
				                                {
				                                    xtype: 'textfield',
				                                    itemId: 'tfTitle',
				                                    fieldLabel: '제목',
				                                    flex: 1,
				                                    inputType: 'search',
				                                    checkChangeBuffer: 300,
				                                    enableKeyEvents: true
				                                },
				                                {
                									xtype: 'radiogroup',
                									width: 350,
                									itemId: 'rgSlideTypeFlag',
                									fieldLabel: '구 분',
                									columns:3,
                									vertical: true,
                									items: [
                										{ boxLabel: '전  체', name: 'rb_01', inputValue: '0', padding: '0 0 0 0', checked: true},
                										{ boxLabel: '사용자', name: 'rb_01', inputValue: '1', padding: '0 0 0 0'},
                										{ boxLabel: '시스템', name: 'rb_01', inputValue: '2', padding: '0 0 0 0'}
                									]
                								}
				                            ]
				                        }
				                    ]
				                }
				            ]
				        
							
						}
					],
					columns: [
						{
							xtype: 'rownumberer'
						},
						{
							xtype: 'checkcolumn',
							text: replaceLocale('선택'),
							dataIndex: 'CHECK_FLAG'
						},
						{
							xtype: 'gridcolumn',
							dataIndex: 'SLIDE_TITLE',
							text: replaceLocale('제목'),
							width: 200
							
						},
						{
							xtype: 'datecolumn',
							dataIndex: 'OPTIME',
							text: replaceLocale('등록일'),
							format: 'Y/m/d H:i'
						}
					]
				},
				{
                    xtype: 'panel',
                    layout: {
                        type: 'vbox',
                        align: 'stretch',
                        padding: '30 0 0 0'
                    },
                    split: true,
                    items: [
                        {
                            xtype: 'button',
                            itemId :  'itemInsert' ,
                            margin: '210 10 10 10',
                            padding: '18 10 34 10',
                            style: 'font-size:30px; border-radius:5px;',
                            iconCls: 'fa fa-angle-right',
                            text: ''
                        },
                        {
                            xtype: 'button',
                            margin: '20 10',
                            itemId :  'itemDelete' ,
                            padding: '18 10 34 10',
                            style: 'font-size:30px; border-radius:5px;',
                            iconCls: 'fa fa-angle-left',
                            text: ''
                        }
                    ]
				},
				{
					xtype: 'gridpanel',
					itemId: 'grid_02',
					title: '노출 페이지 목록',
					flex: 3,
					split: true,
					bind: {
						store: '{store_02}'
					},
					stateId: 'WCO802_gridDetailInfor',
					viewConfig: {
						
						emptyText: '<center>' + replaceLocale('데이터가 없습니다.') + '</center>',
						plugins: {
							gridviewdragdrop: {
								containerScroll: true
							}
						},
					},
					plugins: [
						{
							ptype: 'cellediting',
							clicksToEdit: 1
						}
					],
					columns: [
						{
							xtype: 'rownumberer'
						},
						{
							xtype: 'checkcolumn',
							text: replaceLocale('선택'),
							dataIndex: 'CHECK_FLAG'
						},
						{
							xtype: 'gridcolumn',
							dataIndex: 'SLIDE_TITLE',
							text: replaceLocale('제목'),
							
						},
						{
							xtype: 'gridcolumn',
							dataIndex: 'SLIDE_TIME',
							text: '<font color="#FF006C">*</font>' + replaceLocale('노출시간(초)'),
							editor: {
        						xtype: 'textfield',
        						selectOnFocus: true
        					}
						},
						{
							xtype: 'datecolumn',
							dataIndex: 'OPEN_START_DATE',
							text: '<font color="#FF006C">*</font>' + replaceLocale('사용시작일'),
							format: 'Y-m-d',
							editor: {
        						xtype: 'datefield',
        						itemId: 'grid_date_01',
								format: 'Ymd',
        						selectOnFocus: true
        						
        					}
						},
						{
							align: 'center',
							dataIndex: 'OPEN_START_TIME',
							text: '<font color="#FF006C">*</font>' + replaceLocale('사용시작시간'),
							renderer: 'onRenderer_02',
							editor: {
								xtype: 'combo',
								queryMode: 'local',
								displayField: 'CODE_NAME',
								valueField: 'CODE_SEQ',
								editable: false,
								allowBlank: false,
								bind: {
									store: '{storeCombo_02}'
								}
							}
						},
						{
							xtype: 'datecolumn',
							dataIndex: 'OPEN_END_DATE',
							text: '<font color="#FF006C">*</font>' + replaceLocale('사용종료일'),
							format: 'Y-m-d',
							editor: {
        						xtype: 'datefield',
        						itemId: 'grid_date_01',
								format: 'Ymd',
        						selectOnFocus: true
        						
        					}
						},
						{
                            align: 'center',
                            dataIndex: 'OPEN_END_TIME',
                            text: '<font color="#FF006C">*</font>' + replaceLocale('사용종료시간'),
                            text: '<font color="#FF006C">*</font> ',
                            renderer: 'onRenderer_02',
							editor: {
								xtype: 'combo',
								queryMode: 'local',
								displayField: 'CODE_NAME',
								valueField: 'CODE_SEQ',
								editable: false,
								allowBlank: false,
								bind: {
									store: '{storeCombo_02}'
								}
							}	
                        },	
						{
							xtype: 'gridcolumn',
							dataIndex: 'BASE_NAME',
							text: replaceLocale('등록자')
						},
						{
							xtype: 'datecolumn',
							dataIndex: 'OPTIME',
							text: replaceLocale('등록일'),
							format: 'Y/m/d H:i'
						}
					]
				}
			]
		}
	]
});
