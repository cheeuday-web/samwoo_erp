/***************************************************************************
 * 프로그램명 : 생산관리>자산관리>설비등록 - 관리부서 도움화면
 * 파  일  명 : WPR151_WIN01.js
 * 작  성  자 : 손다연
 * 작  성  일 : 2019.04.08
 * 수정이력 
 *    1. 2019.04.08
 *       - 수정자   : 손다연
 *       - 수정내역 : 

 * 설      명 : 설비등록 - 관리부서 도움화면 view
 ***************************************************************************/

Ext.define('iPlusERP.view.PR.WPR150.WPR151_WIN01', {
	extend: 'Ext.window.Window',
	xtype: 'WPR151_WIN01',
	title: '항목선택',
//    width: 500,
//	height: 600,
	width: '30%',
	height: '60%',
	constrain: true,
	maximizable: true,
	modal: true,
	resizable: false,
	scrollable: true,	
    closeToolText: '닫기',
    layout: 'fit',
	requires: [
		'iPlusERP.controller.PR.WPR150.WPR151_WIN01_CT',
		'iPlusERP.store.PR.WPR150.WPR151_WIN01_ST'
	],
	controller: 'WPR151_WIN01_CT',
	viewModel: {
		type: 'WPR151_WIN01_ST'
    },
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
				stripeRows: true,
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
							fieldLabel: '검색어',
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
							},
							listeners: {
								render: function(field) {
									this.searchField = field;
								}
							}
						}
					]
				}
			],
			columns: [
				{
					xtype: 'rownumberer',
					width: 50,
					menuDisabled: true,
					sortable: false
				},
				{
					xtype: 'gridcolumn',
					dataIndex: 'CODE_NAME_FULL',
					text: '항목명',
					flex: 1,
					style: 'text-align:center;',
					align: 'left',
					menuDisabled: true,
					sortable: false
				}
			]
		}
	]
});