/***************************************************************************
 * 프로그램명 : 생산관리>자산관리>자산등록 중분류 도움화면
 * 파  일  명 : WPR152_WIN08.js
 * 작  성  자 : 손다연
 * 작  성  일 : 2020.02.26
 * 수정이력 
 *    1. 2020.02.26
 *       - 수정자   : 손다연
 *       - 수정내역 : 

 * 설      명 : 자산등록 중분류 도움화면 view
 ***************************************************************************/

Ext.define('iPlusERP.view.PR.WPR150.WPR152_WIN09', {
	extend: 'Ext.window.Window',
	xtype: 'WPR152_WIN09',
	title: '데이터 선택',
    width: 900,
	height: 700,
	modal: true,
	resizable: false,
	scrollable: true,	
    closeToolText: '닫기',
    layout: {
    	type: 'hbox',
    	align: 'stretch'
    },
	requires: [
		'iPlusERP.controller.PR.WPR150.WPR152_WIN09_CT',
		'iPlusERP.store.PR.WPR150.WPR152_WIN09_ST'
	],
	controller: 'WPR152_WIN09_CT',
	viewModel: {
		type: 'WPR152_WIN09_ST'
    },
    dockedItems: [ 
    	{
			xtype: 'commonToolbar3'
		}
	],
    tbar: [
		'->',
		{
			xtype: 'button',
			text: '닫기',
			ui: 'btnCls_other',
			itemId: 'onClose'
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
				stripeRows: false,
				enableTextSelection: true
			},
			tbar: [
				{
					xtype: 'fieldcontainer',
					layout: 'hbox',
					margin: '0 0 1 0',
					items: [
						{
							xtype: 'textfield',
							itemId: 'tf_Search',
							fieldLabel: '통합검색',
							labelAlign: 'right',
							labelSeparator: '',
							labelWidth: 60,
							width: 300,	                  
							checkChangeBuffer: 300,
                            enableKeyEvents: true,		
                            //readOnly: true,
							triggers: {
	                            clear: {
	                                cls: 'x-form-clear-trigger',
	                                handler: 'onClearTriggerClick',
	                                hidden: true
	                            }
	                        },
						},
					]
				}
			],
            columns: [
            	{ 
					xtype: 'rownumberer',				
					width: 40,							
					text: 'No'
				},
            	{ 
					xtype: 'checkcolumn',
                    text: '선택',
					align: 'center',
					sortable: false,
					menuDisabled: true,
					width: 50,
					dataIndex: 'SELECT'
				},
                {
                    xtype: 'gridcolumn',
                    style: 'text-align:center;',
                    align: 'left',
                    sortable: true,
					menuDisabled: true,
					draggable: false,
                    width: 80,
                    flex: 1,
                    dataIndex: 'CODE_NAME_FULL',
                    text: '데이터명'
                },
                {
                    xtype: 'gridcolumn',
                    style: 'text-align:center;',
                    align: 'center',
                    sortable: true,
					menuDisabled: true,
					draggable: false,
                    width: 80,
                    flex: 1,
                    dataIndex: 'CODE_ID2',
                    text: '데이터코드',
                    hidden: true
                }
            ]
        },
		{
        	itemId: 'panel_BtnAll',
			width: 50,
			layout: {type:'vbox', align:'center', pack: 'center'},
			style: 'border:1px solid #eee',
			items: [
				{
					xtype: 'button',
					itemId: 'btn_Right',
                    iconCls: 'fa fa-angle-right',
				},
				{
					xtype: 'button',
					itemId: 'btn_DoubleRight',
					margin: '5 0 20 0',
                    iconCls: 'fa fa-angle-double-right',
				},
				{
					xtype: 'button',
					itemId: 'btn_Left',
					margin: '5 0 0 0',
                    iconCls: 'fa fa-angle-left',
				},
				{
					xtype: 'button',
					itemId: 'btn_DoubleLeft',
					margin: '5 0 0 0',
                    iconCls: 'fa fa-angle-double-left',
				}
			]
		},
		{ 
			xtype: 'grid',
			title: '선택한 데이터',
			itemId: 'grid_02',
			flex: 1,
			bind: {
				store: '{store_02}'
			},
			viewConfig: {
				emptyText: '<center>데이터가 없습니다.</center>',
				stripeRows: false,
				enableTextSelection: false
			},
			tools: [
				{
					xtype: 'button',
					itemId: 'btn_Apply',
					text: '적용',
				}
			],
			columns: [
				{
					xtype: 'rownumberer',
					text: 'No',
					style: 'text-align:center;',
					align: 'center',
					width: 50,
					menuDisabled: true
				},
				{ 
					xtype: 'checkcolumn',
                    text: '선택',
					align: 'center',
					sortable: false,
					menuDisabled: true,
					width: 50,
					dataIndex: 'DELETE'
				},
                {
                    xtype: 'gridcolumn',
                    style: 'text-align:center;',
                    align: 'center',
                    sortable: true,
					menuDisabled: true,
					draggable: false,
                    width: 80,
                    flex: 1,
                    dataIndex: 'CODE_NAME_FULL',
                    text: '데이터명'
                }
			]
		}
	]
});