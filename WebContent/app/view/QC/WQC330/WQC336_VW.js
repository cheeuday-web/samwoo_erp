/***************************************************************************
 * 프로그램명 : 품질관리>시정조치요구/결과>부적합접수/처리등록 현황
 * 파  일  명 : WQC336_VW
 * 작  성  자 : 김남기
 * 작  성  일 : 2020.10.23
 * 수정이력 
 *    1. 2020.10.23
 *       - 수정자   : 김남기
 *       - 수정내역 : 

 * 설      명 : 부적합접수/처리등록 현황
 ***************************************************************************/
Ext.define('iPlusERP.view.QC.WQC330.WQC336_VW', {
	extend: 'Ext.panel.Panel',
	xtype: 'WQC336_VW',
	controller: 'WQC336_CT',
	viewModel: {
		type: 'WQC336_ST'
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
//	{
//        xtype: 'fieldcontainer',
//        layout: 'hbox',
//        items: [                        
//            {
//                xtype: 'button',
//                itemId: 'btn_Move_WQC335',
//                text: '부적합접수/처리등록으로 이동',
//                ui: 'btnCls_other2'
//            },
//            {
//            	xtype: 'button',
//            	itemId: 'btn_Excel',
//            	text: 'Excel 테스트',
//            	ui: 'btnCls_other2',
//            	hidden: true
//            },
//        ]
//    },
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
									xtype: 'button',
									itemId: 'btn_SearchDate01',
									dfLink: 'df_Search01',
									text: '발생일',
									iconAlign: 'right',
									// iconCls: 'x-fa fa-caret-down',
									ui: 'btnCls_other3',
									ytype: true,
									menu: {
										plain: true,
										items: [
											{ text: '기본', gubun: '00', handler: 'onBtn_Menu_Click' },
											{ text: '1일', gubun: '01', handler: 'onBtn_Menu_Click' },
											{ text: '1주', gubun: '02', handler: 'onBtn_Menu_Click' },
											{ text: '1개월', gubun: '03', handler: 'onBtn_Menu_Click' },
											{ text: '1년', gubun: '04', handler: 'onBtn_Menu_Click' },
											{ xtype: 'menuseparator' },
											{ text: '직접입력' },
											{
												xtype: 'datefield',
												itemId: 'df_Search01_FromDate',
												emptyText: 'From',
												padding: '5 0',
												value: Ext.Date.add(new Date(), Ext.Date.MONTH, -1),
												width: 130
											},
											{
												xtype: 'datefield',
												itemId: 'df_Search01_ToDate',
												emptyText: 'To',
												width: 130,
												value: new Date()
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
									}
								},
								{
									xtype: 'button',
									ytype: true,
									text: '검색어',
									iconAlign: 'right',
									// iconCls: 'x-fa fa-caret-down',
									ui: 'btnCls_other3',
									menu: {
										plain: true,
										defaults: {
											padding: '5 0 0 0'
										},
										items: [
											{
												xtype: 'textfield',
												itemId: 'searchItem',
												emptyText: '자재통합검색',
												autoEl: {
													'data-qtip': "자재통합검색"
												},
												enableKeyEvents: true
											},
											{
												xtype: 'textfield',
												itemId: 'searchIncongruityReqNo',
												emptyText: 'NC No',
												autoEl: {
													'data-qtip': "NC No"
												},
												enableKeyEvents: true
											},
											{
												xtype: 'toolbar',
												padding: '5 0',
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
														text: '초기화'
													}
												]
											}
										]
									}
								},
								{
        							xtype: 'tbspacer',
        							flex: 1
        						},
        						{
        							xtype: 'textfield',
        							itemId: 'tf_Search',
        							fieldLabel: '통합검색',
        							labelAlign: 'right',
        							labelSeparator: '',
        							labelWidth: 60,
        							flex: 1,     
        							checkChangeBuffer: 300,         
                                    enableKeyEvents: true,		
        							triggers: {
        	                            clear: {
        	                                cls: 'x-form-clear-trigger',
        	                                handler: 'onClearTriggerClick',
        	                                hidden: true
        	                            }
        	                        }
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
			xtype: 'WQC330_GRID01',
			itemId: 'grid_01',
			flex: 1,
			bind: {
				store: '{store_01}'
			},
		}
	]
});