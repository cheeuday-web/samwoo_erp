/***************************************************************************
 * 프로그램명 : 생산관리>자산관리>자산등록 관리코드 도움화면
 * 파  일  명 : WPR152_WIN01.js
 * 작  성  자 : 손다연
 * 작  성  일 : 2020.02.24
 * 수정이력 
 *    1. 2020.02.24
 *       - 수정자   : 손다연
 *       - 수정내역 : 

 * 설      명 : 자산등록 관리코드 도움화면 view
 ***************************************************************************/

Ext.define('iPlusERP.view.PR.WPR150.WPR152_WIN01', {
	extend: 'Ext.window.Window',
	xtype: 'WPR152_WIN01',
	title: '등록내역',
	width: '60%',
	height: '60%',
	constrain: true,
	maximizable: true,
	modal: true,
	resizable: false,
	scrollable: true,	
    closeToolText: '닫기',
    layout: 'fit',
	requires: [
		'iPlusERP.controller.PR.WPR150.WPR152_WIN01_CT',
		'iPlusERP.store.PR.WPR150.WPR152_WIN01_ST'
	],
	controller: 'WPR152_WIN01_CT',
	viewModel: {
		type: 'WPR152_WIN01_ST'
    },
	items: [
		{
			xtype: 'gridpanel',
			itemId: 'grid_01',
			title: '관리자산 등록내역',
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
			tools: [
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
							labelWidth: 80,
							width: 250,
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
					dataIndex: 'EQUIP_SYS_CD',
					text: '관리코드',
					width: 80,
					style: 'text-align:center;',
					align: 'center',
					menuDisabled: true,
					sortable: false
				},
				{
					xtype: 'gridcolumn',
					dataIndex: 'EQUIP_CD',
					text: '관리번호',
					width: 100,
					style: 'text-align:center;',
					align: 'left',
					menuDisabled: true,
					sortable: false
				},
				{
					xtype: 'gridcolumn',
					dataIndex: 'EQUIP_NM',
					text: '품명',
//					width: 150,
					flex: 1,
					style: 'text-align:center;',
					align: 'left',
					menuDisabled: true,
					sortable: false
				},
				{
					xtype: 'gridcolumn',
					dataIndex: 'EQUIP_SPEC',
					text: '모델',
					width: 100,
					style: 'text-align:center;',
					align: 'left',
					menuDisabled: true,
					sortable: false
				},
				{
					xtype: 'gridcolumn',
					dataIndex: 'SPEC',
					text: '규격1',
					width: 100,
					style: 'text-align:center;',
					align: 'left',
					menuDisabled: true,
					sortable: false
				},
				{
					xtype: 'gridcolumn',
					dataIndex: 'SPEC2',
					text: '규격2',
					width: 100,
					style: 'text-align:center;',
					align: 'left',
					menuDisabled: true,
					sortable: false
				},
				{
					xtype: 'gridcolumn',
					dataIndex: 'PROD_NO',
					text: '제조번호',
					width: 100,
					style: 'text-align:center;',
					align: 'left',
					menuDisabled: true,
					sortable: false
				},
				{
					xtype: 'gridcolumn',
					dataIndex: 'MAK_CUST',
					text: '제조사',
					width: 100,
					style: 'text-align:center;',
					align: 'left',
					menuDisabled: true,
					sortable: false
				}
			]
		}
	]
});