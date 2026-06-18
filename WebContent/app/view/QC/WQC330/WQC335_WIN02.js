/***************************************************************************
 * 프로그램명 : 품질관리>시정조치요구/결과>부적합접수/처리등록 도움폼
 * 파  일  명 : WQC335_WIN02
 * 작  성  자 : 김남기
 * 작  성  일 : 2020.10.23
 * 수정이력 
 *    1. 2020.10.23
 *       - 수정자   : 김남기
 *       - 수정내역 : 

 * 설      명 : 부적합접수/저리등록 내역 선택 도움폼
 ***************************************************************************/
Ext.define('iPlusERP.view.QC.WQC330.WQC335_WIN02', {
	extend: 'Ext.window.Window',
	xtype: 'WQC335_WIN02',
	title: '부적합접수 내역 선택',
	width: '80%',
	height: '80%',
	modal: true,
	resizable: false,
	scrollable: true,	
    closeToolText: '닫기',
    layout: {
    	type: 'vbox',
    	align: 'stretch'
    },    
	controller: 'WQC336_CT',	
	viewModel: 'WQC336_ST',
	dockedItems: [
		{
			xtype: 'container',
            flex: 1,
            margin: '0 10 0 10',
			items : [
				{
					xtype: 'fieldset',
                    flex: 1,
                    padding: '0 5 5 5',
                    collapsible: true,
                    title: '',
                    itemid :'serchItem',
                    layout: {
                        type: 'vbox',
                        align: 'stretch'
                    },
                    items: [
                    	{

							xtype: 'fieldcontainer',
							layout: 'hbox',
							margin: 0,
							items: [
                                {
                                	xtype: 'button',
                                	itemId: 'btn_SearchDate01',
                                    dfLink: 'df_Search01',
                                    text: '발생일',
                                    iconAlign: 'right',
                                    // iconCls: 'x-fa fa-caret-down',
                                    ui: 'btnCls_other3',
                                    menu: [
                                    	{text: '기본', gubun: '00', handler: 'onBtn_Menu_Click'},
                                    	{text: '1일', gubun: '01', handler: 'onBtn_Menu_Click'},
                                    	{text: '1주', gubun: '02', handler: 'onBtn_Menu_Click'},
                                    	{text: '1개월', gubun: '03', handler: 'onBtn_Menu_Click'},
                                    	{text: '1년', gubun: '04', handler: 'onBtn_Menu_Click'},
                        				{xtype: 'menuseparator'},
                        			    {text: '직접입력'},
                        			    {
                        			    	xtype: 'datefield',
                        			    	itemId: 'df_Search01_FromDate',
                        			    	emptyText: 'To',
                        			    	format: 'Y-m-d',
                        			    	width: 120,
                                            value: Ext.Date.add(new Date(), Ext.Date.MONTH, -1),
                                            editable: false
                        			    },
                        			    {
                        			    	xtype: 'datefield',
                        			    	itemId: 'df_Search01_ToDate',
                        			    	emptyText: 'From',
                        			    	format: 'Y-m-d',
                        			    	width: 120,
                        			    	value: new Date(),
                                            editable: false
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
                            	},
                            	{
                                	xtype: 'button',
        							ytype: true,
                                    text: '검색어',
                                    iconAlign: 'right',
                                    // iconCls: 'x-fa fa-caret-down',
                			    	ui: 'btnCls_other3',
                                    menu: [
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
        										'data-qtip': "MC No"
        									},
        									enableKeyEvents: true
                            			},
                        				{
                        					xtype: 'toolbar',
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
                                			    	iconCls: 'x-fa fa-refresh',
                                			    	text: '초기화'
                                			    }
                        					]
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
                    	},
                    ]
				},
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