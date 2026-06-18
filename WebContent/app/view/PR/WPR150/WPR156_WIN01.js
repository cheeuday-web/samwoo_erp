/***************************************************************************
 * 프로그램명 : 생산관리>자산관리>자산등록 점검이력 탭 점검항목설정 도움화면
 * 파  일  명 : WPR156_WIN01.js
 * 작  성  자 : 손다연
 * 작  성  일 : 2020.02.27
 * 수정이력 
 *    1. 2020.02.27
 *       - 수정자   : 손다연
 *       - 수정내역 : 

 * 설      명 : 자산등록 점검이력 탭 점검항목설정 도움화면 view
 ***************************************************************************/

Ext.define('iPlusERP.view.PR.WPR150.WPR156_WIN01', {
	extend: 'Ext.window.Window',
	xtype: 'WPR156_WIN01',
	title: '점검항목 도움화면',
	width: 530,
	height: 800,
	constrain: true,
	maximizable: true,
	modal: true,
	resizable: false,
	scrollable: true,
    closeToolText: '닫기',
    layout: {
    	type: 'vbox',
    	align: 'stretch'
    },
	requires: [
		'iPlusERP.controller.PR.WPR150.WPR156_WIN01_CT',
		'iPlusERP.store.PR.WPR150.WPR156_WIN01_ST'
	],
	controller: 'WPR156_WIN01_CT',
	viewModel: {
		type: 'WPR156_WIN01_ST'
    },
    dockedItems: [
    	{
    		xtype: 'container',
    		flex: 1,
    		margin: '0 5 0 5',
    		items: [
    			{
    				xtype: 'fieldset',
    				margin: '5 5 5 5',
    				layout: {
    					type: 'vbox',
    					align: 'stretch'
    				},
    				collapsible: false,
    				title: '자산 정보',
    				items: [
    					{
    						xtype: 'fieldcontainer',
    						layout: {
    							type: 'hbox',
    							align: 'stretch'
    						},
    						margin: '0 0 1 0',
    						defaults: {
    							labelAlign: 'right',
    							labelSeparator: ' ',
    							labelWidth: 60,
    							editable: false,
    							readOnly: true,
    							readOnlyCls: 'fieldReadOnlyCls'
    						},
    						items: [
    							{
    								xtype: 'textfield',
    								itemId: 'EQUIP_SYS_CD',
    								fieldLabel: '관리코드'
    							},
    							{
    								xtype: 'textfield',
    								itemId: 'EQUIP_CD',
    								fieldLabel: '관리번호'
    							}
    						]
    					},
    					{
    						xtype: 'fieldcontainer',
    						layout: {
    							type: 'hbox',
    							align: 'stretch'
    						},
    						margin: 0,
    						defaults: {
    							labelAlign: 'right',
    							labelSeparator: ' ',
    							labelWidth: 60,
    							editable: false,
    							readOnly: true,
    							readOnlyCls: 'fieldReadOnlyCls'
    						},
    						items: [
    							{
    								xtype: 'textfield',
    								itemId: 'EQUIP_NM',
    								fieldLabel: '품명'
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
				store: '{gridStore_01}'
			},
			columnLines: true,
			viewConfig: {
				emptyText: '<center>데이터가 없습니다.</center>',
				stripeRows: false,
				enableTextSelection: true,
				getRowClass: function (record) { //멀티라인
					return 'multilineGridCls';
				}
			},
			plugins: [
				{
					ptype: 'cellediting',
					clicksToEdit: 1
				}
			],
			tbar: [
				{
					xtype: 'button',
					itemId: 'btn_addRow',
					text: '행추가',
					margin: '0 5 0 0',
					ui: 'btnCls_other2'
				},
				{
					xtype: 'button',
					itemId: 'btn_deleteRow',
					text: '행삭제',
					ui: 'btnCls_other2'
				},
				'->',
				{
					xtype: 'button',
					itemId: 'btn_onReg',
					text: '저장',
					margin: '0 5 0 0',
					ui: 'btnCls_other2'
				},
				{
					xtype: 'button',
					itemId: 'btn_onSetting',
					text: '적용',
					ui: 'btnCls_other2'
				}
			],
			columns: [
				{
					xtype: 'rownumberer',
					text: 'No',
					style: 'text-align:center;',
					align: 'center',
					width: 50,
					menuDisabled: true,
					sortable: false
				},
				{
					xtype: 'checkcolumn',
					dataIndex: 'SELECT_FLAG',
					text: '선택',
					style: 'text-align:center;',
					align: 'center',
					width: 50,
//					headerCheckbox: true,
					menuDisabled: true,
					sortable: false
				},
				{
					xtype: 'gridcolumn',
					dataIndex: 'INSPECT_SCOPE',
					text: '점검부분',
					style: 'text-align:center;',
					align: 'left',
					width: 100,
					menuDisabled: true,
					sortable: false,
					editor: {
						xtype: 'textfield'
					}
				},
				{
					xtype: 'gridcolumn',
					dataIndex: 'INSPECT_NAME',
					text: '점검항목',
					flex: 1,
					style: 'text-align:center;',
					align: 'left',
					menuDisabled: true,
					sortable: false,
					editor: {
						xtype: 'textfield'
					}
				}
			]
		}
	]
});