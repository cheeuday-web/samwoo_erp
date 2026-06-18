/***************************************************************************
 * 프로그램명 : 구매자재관리 > 수불관리 > 수불마감
 * 파  일  명 : WMA631_VW
 * 작  성  자 : 손다연
 * 작  성  일 : 2020.03.25
 * 수정이력 
 *    1. 2020.03.25
 *       - 수정자   : 
 *       - 수정내역 : 

 * 설      명 : 수불마감 view
 ***************************************************************************/
Ext.define('iPlusERP.view.MA.WMA600.WMA631_VW', {
    extend: 'Ext.panel.Panel',
    xtype: 'WMA631_VW',

    controller: 'WMA631_CT',
    viewModel: {
        type: 'WMA631_ST'
    },
    layout: {
        type: 'vbox',
        align: 'stretch'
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
			title: replaceLocale('수불마감'),
			collapsible: true,
			layout: {
				type: 'vbox',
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
						type: 'hbox',
						align: 'stretch'
					},
					items: [
						{	
							xtype: 'fieldcontainer',
							items: [
								{
									xtype: 'fieldcontainer',
									items: [
										{
											xtype: 'fieldcontainer',
											layout: 'hbox',
											defaults: {
												flex: 1,
												margin: '0 5 0 0'
											},
											items: [
												{
				                                    xtype: 'combobox',
				                                    itemId : 'cboFactory',
				                                    fieldLabel: '회사명',
				                                    beforeLabelTextTpl: [
									                    '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>'
										            ],
				                                    queryMode: 'local',
				                                    displayField: 'CODE_NAME',
													valueField: 'CODE_ID', 
													bind: {
														store: '{cboStore_Factory}'
													},
													editable: false
				                                }
											]
										}
									]
								},
								{
									xtype: 'fieldcontainer',
									items: [
										{
											xtype: 'fieldcontainer',
											layout: 'hbox',
											defaults: {
												flex: 1,
												margin: '0 5 0 0'
											},
											items: [
												{
						                            xtype: 'combobox',
						                            itemId: 'cboWareHouseType',
						                            fieldLabel: '창고구분',
						                            beforeLabelTextTpl: [
									                    '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>'
									                ],
						                            queryMode: 'local',
													displayField: 'CODE_NAME',
													valueField: 'CODE_ID',
													bind: {
														store: '{storeCombo_05}'
													},
													value: '3',
													editable: false
						                        },
											]
										}
									]
								},
								{
					                  xtype: 'fieldcontainer',
					                  layout: {
					                      type: 'hbox',
					                      align: 'stretch'
					                  },
					                  items: [
					                  	{
											xtype: 'label',
											html: '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>' + '마감년월',
											beforeLabelTextTpl: [
							                    '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>'
								            ],
								            margin: '0 50 0 0',
										},
										{
					                  		xtype: 'button',
					                  		itemId: 'btn_ArrowLeft_From',
					                  		iconCls: 'x-fa fa-angle-left fa-2x'
					                  	},
					                  	{
					                  		xtype: 'datefield',
					                  		itemId: 'df_YearMonth_From',
					                  		fieldStyle: 'text-align:center;',
												readOnlyCls: 'fieldReadOnlyCls',
					                  		format: 'Y-m',
					                  		width: 75,
					                  		margin: 0,
					                  		value: new Date(),
												readOnly: true,
												editable: false
					                  	},
										{
					                  		xtype: 'button',
					                  		itemId: 'btn_ArrowRight_From',
					                  		iconCls: 'x-fa fa-angle-right fa-2x'
					                  	},
											{
					                  		xtype: 'button',
					                  		itemId: 'btn_ArrowLeft_To',
					                  		iconCls: 'x-fa fa-angle-left fa-2x',
					                  		margin: '0 0 0 10'
					                  	},
					                  	{
					                  		xtype: 'datefield',
					                  		itemId: 'df_YearMonth_To',
					                  		fieldStyle: 'text-align:center;',
												readOnlyCls: 'fieldReadOnlyCls',
					                  		format: 'Y-m',
					                  		width: 75,
					                  		margin: 0,
					                  		value: new Date(),
												readOnly: true,
												editable: false
					                  	},
											{
					                  		xtype: 'button',
					                  		itemId: 'btn_ArrowRight_To',
					                  		iconCls: 'x-fa fa-angle-right fa-2x'
					                  	},
					                  	{
					                  		xtype: 'button',
					                  		itemId: 'btn_Supply_Close',
					                  		text: '수불 월마감',
					                  		margin: '0 0 0 20'
					                  	}
					                ]
					            }
							]
						},
						{
                        	xtype: 'fieldcontainer',
                        	layout: {
                        		type: 'vbox',
                        		align: 'stretch'
                        	},
                        	margin: '0 0 0 20',
                        	items: [
                        		{
                                    xtype: 'fieldcontainer',
                                    layout: {
                                        type: 'hbox',
                                        align: 'stretch'
                                    },
                                    defaults: {
                                    	labelAlign: 'right',
                                    	labelSeparator: ' ',
                                    	labelWidth: 90
                                    },
                                    items: [
                                    	{
                                    		xtype: 'displayfield',
                                    		itemId: 'display_FinalYearMonth',
                                    		margin: '0 0 -8 25',
                                    		value: ''
                                    	},
                                    	{
                                    		xtype: 'datefield',
                                    		itemId: 'df_FinalYearMonth',
                                    		fieldLabel: '최종마감월',
                                    		fieldStyle: 'text-align:center; font-weight:bold;',
        									readOnlyCls: 'fieldReadOnlyCls',
                                    		format: 'Y-m',
                                    		width: 160,
        									readOnly: true,
        									editable: false,
        									hidden: true
                                    	}
                                    ]
                                },
                                {
                                	xtype: 'fieldcontainer',
                                	layout: {
                                		type: 'hbox',
                                		align: 'stretch'
                                	},
                                	items: [
                                		{
                                    		xtype: 'displayfield',
                                    		margin: '0 0 -8 25',
                                    		value: '<span style="color:' + gPointColor3 + '; font-weight:bold;">출고단가산출법</span> <span style="font-weight:bold;">: 이동평균법</span> (☞ 재고단가 = 이월금액+당월입고액 / 이월수량+당월입고수량)'
                                    	}
                                	]
                                },
                                {
                                	xtype: 'fieldcontainer',
                                	layout: {
                                		type: 'hbox',
                                		align: 'stretch'
                                	},
                                	items: [
                                    	{
                                    		xtype: 'displayfield',
                                    		margin: '0 0 -8 25',
                                    		value: '<span style="font-weight:bold;">☜ 수불마감은 해당월의 데이터 양에 따라 소요시간이 결정됩니다.</span>'
                                    	}
                                	]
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
    		xtype: 'tabpanel',
    		flex: 2,
    		margin: '0 5 0 5',
    		activeTab: 0,
    		items: [
    			{
        			xtype: 'panel',
        			title: '실행로그',
        			itemId: 'panel_01',
        			layout: {
        				type: 'vbox',
        				align: 'stretch'
        			},
        			items: [
        				{
                    		xtype: 'displayfield',
                    		itemId: 'LOG_FIELD',
                    		margin: '0 0 -8 25',
                    		value: ''
//                    		value: '<span style="font-weight:bold;">☜ 수불마감은 해당월의 데이터 양에 따라 소요시간이 결정됩니다.</span>'
                    	}
        			]
        		}
    		]
    	}
    ]
});