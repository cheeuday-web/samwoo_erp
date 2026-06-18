/***************************************************************************
 * 프로그램명 : 생산관리>자산관리>자산등록 설치장소 도움화면
 * 파  일  명 : WPR152_WIN06.js
 * 작  성  자 : 손다연
 * 작  성  일 : 2020.03.03
 * 수정이력 
 *    1. 2020.03.03
 *       - 수정자   : 손다연
 *       - 수정내역 : 

 * 설      명 : 자산등록 설치장소 도움화면 view
 ***************************************************************************/

Ext.define('iPlusERP.view.PR.WPR150.WPR152_WIN06', {
	extend: 'Ext.window.Window',
	xtype: 'WPR152_WIN06',
	title: '설치위치 도움화면',
	width: 800,
	height: 600,
	constrain: true,
	modal: true,
	resizable: false,
	scrollable: true,
	closeToolText: '닫기',
	layout: {
		type: 'hbox',
		align: 'stretch'
	},
	requires: [
		'iPlusERP.controller.PR.WPR150.WPR152_WIN06_CT',
		'iPlusERP.store.PR.WPR150.WPR152_WIN06_ST'
	],
	controller: 'WPR152_WIN06_CT',
	viewModel: {
		type: 'WPR152_WIN06_ST'
	},
	dockedItems: [
		{
			xtype: 'toolbar',
			dock: 'bottom',
			//    		ui: 'footer',
			items: [
				'->',
				{
					xtype: 'button',
					text: '적용',
					itemId: 'onApply'
				},
				{
					xtype: 'button',
					text: '저장',
					itemId: 'onReg'
				},
				{
					xtype: 'button',
					text: '닫기',
					itemId: 'onClose'
				}
			]
		}
	],
	items: [
		{
			xtype: 'gridpanel',
			itemId: 'grid_01',
			flex: 1,
			margin: '0 5 0 0',
			bind: {
				store: '{gridStore_01}'
			},
			viewConfig: {
				emptyText: '<center>데이터가 없습니다.</center>',
				stripeRows: false,
				enableTextSelection: true
			},
			plugins: [{
				ptype: 'cellediting',
				clicksToEdit: 1
			}],
			tbar: [
				{
					xtype: 'button',
					itemId: 'btn_addRow01',
					text: '대분류 추가',
					ui: 'btnCls_other2'
				},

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
					xtype: 'gridcolumn',
					dataIndex: 'SETUP_PLACE_NAME1',
					text: '대분류명',
					style: 'text-align:center;',
					align: 'left',
					flex: 1,
					menuDisabled: true,
					sortable: false,
					editor: {
						xtype: 'textfield'
					}
				},
				{
					xtype: 'actioncolumn',
					text: '삭제',
					style: 'text-align:center;',
					align: 'center',
					width: 50,
					menuDisabled: true,
					sortable: false,
					items: [
						{
							handler: 'onDeleteRow',
							getClass: function (v, meta, rec) {
								return 'x-fas fa-minus-square';
							}
						}
					]
				}
			]
		},
		{
			xtype: 'gridpanel',
			itemId: 'grid_02',
			flex: 1,
			margin: '0 5 0 0',
			bind: {
				store: '{gridStore_02}'
			},
			viewConfig: {
				emptyText: '<center>데이터가 없습니다.</center>',
				stripeRows: false,
				enableTextSelection: true
			},
			plugins: [{
				ptype: 'cellediting',
				clicksToEdit: 1
			}],
			tbar: [
				{
					xtype: 'button',
					itemId: 'btn_addRow02',
					text: '중분류 추가',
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
					xtype: 'gridcolumn',
					dataIndex: 'SETUP_PLACE_NAME2',
					text: '중분류명',
					style: 'text-align:center;',
					align: 'left',
					flex: 1,
					menuDisabled: true,
					sortable: false,
					editor: {
						xtype: 'textfield'
					}
				},
				{
					xtype: 'actioncolumn',
					text: '삭제',
					style: 'text-align:center;',
					align: 'center',
					width: 50,
					menuDisabled: true,
					sortable: false,
					items: [
						{
							handler: 'onDeleteRow',
							getClass: function (v, meta, rec) {
								return 'x-fas fa-minus-square';
							}
						}
					]
				}
			]
		},
		{
			xtype: 'gridpanel',
			itemId: 'grid_03',
			flex: 1,
			margin: '0 5 0 0',
			bind: {
				store: '{gridStore_03}'
			},
			viewConfig: {
				emptyText: '<center>데이터가 없습니다.</center>',
				stripeRows: false,
				enableTextSelection: true
			},
			plugins: [{
				ptype: 'cellediting',
				clicksToEdit: 1
			}],
			hidden: true,
			tbar: [
				{
					xtype: 'button',
					itemId: 'btn_addRow03',
					text: '소분류 추가',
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
					xtype: 'gridcolumn',
					dataIndex: 'SETUP_PLACE_NAME3',
					text: '소분류명',
					style: 'text-align:center;',
					align: 'left',
					flex: 1,
					menuDisabled: true,
					sortable: false,
					editor: {
						xtype: 'textfield'
					}
				},
				{
					xtype: 'actioncolumn',
					text: '삭제',
					style: 'text-align:center;',
					align: 'center',
					width: 50,
					menuDisabled: true,
					sortable: false,
					items: [
						{
							handler: 'onDeleteRow',
							getClass: function (v, meta, rec) {
								return 'x-fas fa-minus-square';
							}
						}
					]
				}
			]
		}
	]
});