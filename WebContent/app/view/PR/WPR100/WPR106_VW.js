/***************************************************************************
 * 프로그램명 : 생산관리>기초정보>공정작업자등록 
 * 파  일  명 : WPR106_VW.js
 * 작  성  자 : 김창영
 * 작  성  일 : 2019.10.08
 * 수정이력 
 *    1. 
 *       - 수정자   : 
 *       - 수정내역 : 

 * 설      명 : 공정작업자를 등록하는 view
 ***************************************************************************/
Ext.define('iPlusERP.view.PR.WPR100.WPR106_VW', {
    extend: 'Ext.panel.Panel',
    xtype: 'WPR106_VW',

    controller: 'WPR106_CT',
    viewModel: {
        type: 'WPR106_ST'
    },

    layout: {
		type: 'hbox', 
		align: 'stretch'
	},
   dockedItems: [
        {
            xtype: 'commonToolbar2',
        }
    ],
    items: [
    	{
            xtype: 'gridpanel',
            itemId: 'grid_01',
            flex: 1,
            title: '공정그룹',
            excelTitle: '공정그룹',
			bind: {
				store: '{store_01}'
			},
			columnLines: true,
			viewConfig: {
				emptyText: '<center>데이터가 없습니다.</center>',
				stripeRows: true,
				enableTextSelection: true
			},
			plugins: [
				{
					ptype: 'gridexporter' 
				}
			],
            columns: [
            	{ 
					xtype: 'rownumberer',
					text: 'No',
					align: 'center',						
					width: 30
				},
                {
                    xtype: 'gridcolumn',
                    itemId: 'WORKCENTER_NAME',
                    width: 200,
                    align: 'left',
                    style: 'text-align:center;',
                    dataIndex: 'WORKCENTER_NAME',
                    menuDisabled: true,
					sortable: true,
                    text: '공정그룹'
                },
                {
                	xtype: 'gridcolumn',
                    itemId: 'WORKER_NO',
                    width: 80,
                    align: 'end',
                    style: 'text-align:center;',
                    dataIndex: 'WORKER_NO',
                    menuDisabled: true,
					sortable: true,
                    text: '설정인원'
                }
            ]
        },
        {
            xtype: 'panel',
            flex: 2,
            layout: 'fit',
            items: [
                {
                    xtype: 'gridpanel',
                    itemId: 'grid_02',
                    excelTitle: '공정작업자 리스트',
                    flex: 2,
                    padding: '0 10px 10px 10px',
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
                    tbar: [
                    	'->',
                    	{
                    		xtype: 'button',
                    		itemId: 'onBtnNew',
                    		text: '행추가',
                    		ui: 'default-small'
                    	},
                    	{
                    		xtype: 'button',
                    		itemId: 'onBtnDelete',
                    		text: '행삭제',
                    		ui: 'default-small'
                    	}
                    ],
                    columns: [
                    	{ 
        					xtype: 'rownumberer',
        					text: 'No',
        					align: 'center',						
        					width: 30
        				},
        				 {
                            xtype: 'gridcolumn',
                            align: 'left',
                            style: 'text-align:center;',
                            menuDisabled: true,
        					sortable: true,
                            width: 150,
                            hidden : true,
                            dataIndex: 'PROD_DEPT_CODE',
                            text: '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>부서',
                        },
                        {
                            xtype: 'gridcolumn',
                            align: 'left',
                            style: 'text-align:center;',
                            menuDisabled: true,
        					sortable: true,
                            width: 150,
                            dataIndex: 'PROD_DEPT_NAME',
                            text: '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>부서',
                        },
                        {
                            xtype: 'gridcolumn',
                            style: 'text-align:center;',
                            width: 100,
                            itemId: 'WORKER_NAME',
                            dataIndex: 'WORKER_NAME',
                            menuDisabled: true,
        					sortable: true,
        					text: '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>작업자',
                            editor: {
								xtype: 'textfield',
								editable: false,
								selectOnFocus: true,
								triggers: {
									search: {
										cls: 'x-fa fa-search',
							            handler: 'onOpenWindow_Grid'
							        },
							        clear: {
		                                cls: 'x-form-clear-trigger',
		                                hidden: true,
				                        hideOnReadOnly: false,
		                                handler: 'onClearTrigger'
		                            }
		                        }
							}
                        },
                        {
                            xtype: 'checkcolumn',
                            style: 'text-align:center;',
                            width: 50,
                            menuDisabled: true,
        					sortable: true,
                            dataIndex: 'TEAM_LEADER_FLAG',
                            text: '조장',
                        },
                        {
                            style: 'text-align:center;',
                            align: 'left',
                            width: 80,
                            menuDisabled: true,
        					sortable: true,
                            dataIndex: 'DAYNIGHT_GBN',
                            text: '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>주야구분',
                            editor: {
           						xtype: 'combo',
           						queryMode: 'local',
           						displayField: 'CODE_NAME_FULL',
           						valueField: 'CODE_ID2',
           						menuDisabled: true,
           						sortable: false,
           						bind: {
           							store: '{cboStore_DAYNIGHT_GBN}'
           						}
           					},
           					exportRenderer: true,
           					renderer: 'onRenderer_cboStore_DAYNIGHT_GBN'
                        },
                        {
                        	xtype: 'gridcolumn',
                        	dataIndex: 'EQUIP_SYS_NAME',
                        	text: '설비',
                        	style: 'text-align:center;',
                        	align: 'left',
                        	width: 120,
                        	menuDisabled: true,
                        	sortable: false,
                        	hidden : true,
                        	editor: {
                        		xtype: 'textfield',
                        		editable: false,
                        		triggers: {
                        			search: {
                        				cls: 'x-fa fa-search',
                        				handler: 'onOpenWindow_Grid'
                        			},
                        			clear: {
		                                cls: 'x-form-clear-trigger',
		                                hidden: true,
				                        hideOnReadOnly: false,
		                                handler: 'onClearTrigger'
		                            }
                        		}
                        	}
                        }
                    ]
                }
            ]
        }
    ]

});