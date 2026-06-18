Ext.define('iPlusERP.view.CO.WCO500.WCO501_WIN01', {
	extend: 'Ext.window.Window',
	xtype: 'WCO501_WIN01',
	title: '공정선택',
    width: '60%',
	height: '80%',
	modal: true,
	resizable: false,
	scrollable: true,	
	monitorResize: true,
    closeToolText: '닫기',
    layout: {
    	type: 'hbox',
    	align: 'stretch'
    },
	controller: 'WCO501_WIN01_CT',
	viewModel: {
		type: 'WCO501_WIN01_ST'
    },
	items: [
		{ 
			xtype: 'grid',
			itemId: 'grid_01',
			flex: 1,
			minWidth: 500,
			bind: {
				store: '{store_01}'
			},
			viewConfig: {
				emptyText: '<center>데이터가 없습니다.</center>',
				stripeRows: true,
				enableTextSelection: false,
				getRowClass: function (record) {
					return 'boldText2';	
				}
			},
			listeners: {
				itemdblclick: 'onitemdblclick'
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
							fieldLabel: '공정검색',
							labelAlign: 'right',
							labelSeparator: '',
							labelWidth: 60,
							width: 300,	                            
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
					width: 50,
					menuDisabled: true,
					sortable: false
				},
				{
					xtype: 'gridcolumn',
                    style: 'text-align:center;',
                    align: 'center',
                    dataIndex: 'WORKCENTER_NAME',
                    width: 80,
                    text: '공정그룹'
				},
				{
					text: '아이콘',
                    width: 80,
					style: 'text-align:center;',
					align: 'center',
					menuDisabled: true,
					sortable: false,
					dataIndex: 'WORK_CODE',
					renderer: 'onrendererPictuerColumn'
                },
				{
					xtype: 'gridcolumn',
                    style: 'text-align:center;',
                    dataIndex: 'WORK_NAME',
                    width: 100,
                    text: '공정명',
					renderer: 'onRenderer'
				},
				{
					xtype: 'gridcolumn',
                    width: 150,
                    style: 'text-align:center;',
                    dataIndex: 'WORK_NAME_ABBR',
                    text: '공정약어'
				},
                // {
                // 	xtype: 'checkcolumn', 
				// 	text: '생산<br>외주',
				// 	width: 50,
				// 	style: 'text-align:center;',
				// 	sortable: false,
				// 	stopSelection: true,
				// 	menuDisabled: true,
				// 	dataIndex: 'OUTORDER_FLAG'
                // },
                // {
                // 	xtype: 'checkcolumn', 
				// 	text: '구매<br>외주',
				// 	width: 50,
				// 	style: 'text-align:center;',
				// 	sortable: false,
				// 	stopSelection: true,
				// 	menuDisabled: true,
				// 	dataIndex: 'PUR_OUTORDER_FLAG'
                // },
                // {
                // 	xtype: 'checkcolumn', 
				// 	text: '공정<br>검사',
				// 	width: 50,
				// 	style: 'text-align:center;',
				// 	sortable: false,
				// 	stopSelection: true,
				// 	menuDisabled: true,
				// 	dataIndex: 'INSPECT_FLAG'
                // },
                // {
                // 	xtype: 'checkcolumn', 
				// 	text: '포장<br>공정',
				// 	width: 50,
				// 	style: 'text-align:center;',
				// 	sortable: false,
				// 	stopSelection: true,
				// 	menuDisabled: true,
				// 	dataIndex: 'PACKING_FLAG'
                // },
                // {
                // 	xtype: 'checkcolumn', 
				// 	text: '공정재고<br>관리',
				// 	width: 70,
				// 	style: 'text-align:center;',
				// 	sortable: false,
				// 	stopSelection: true,
				// 	menuDisabled: true,
				// 	dataIndex: 'STOCK_USE_FLAG'
                // },
                // {
                // 	xtype: 'checkcolumn', 
				// 	text: '이전공정<br>재고출고',
				// 	width: 70,
				// 	style: 'text-align:center;',
				// 	sortable: false,
				// 	stopSelection: true,
				// 	menuDisabled: true,
				// 	dataIndex: 'PRE_WORK_STOCK_OUT'
                // },
				// {
                // 	xtype: 'checkcolumn', 
				// 	text: '최종<br>공정',
				// 	width: 50,
				// 	style: 'text-align:center;',
				// 	sortable: false,
				// 	stopSelection: true,
				// 	menuDisabled: true,
				// 	dataIndex: 'LAST_WORK_FLAG'
				// },
				// {
				// 	xtype: 'checkcolumn', 
				// 	text: '계획설비<br>공정',
				// 	width: 70,
				// 	style: 'text-align:center;',
				// 	sortable: false,
				// 	stopSelection: true,
				// 	menuDisabled: true,
				// 	dataIndex: 'PLAN_EQUIP_FLAG'
				// },
				// {
				// 	xtype: 'checkcolumn', 
				// 	text: '실적설비<br>필수',
				// 	width: 70,
				// 	style: 'text-align:center;',
				// 	sortable: false,
				// 	stopSelection: true,
				// 	menuDisabled: true,
				// 	dataIndex: 'RESULT_EQUIP_FLAG'
				// }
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
			title: '<span style="font-weight:bold;color:#3892D4;">|</span> 선택한 공정목록',
			itemId: 'grid_02',
			flex: 1,
			bind: {
				store: '{store_02}'
			},
			ui: 'light',
			viewConfig: {
				emptyText: '<center>데이터가 없습니다.</center>',
				stripeRows: true,
				enableTextSelection: false
			},
			listeners: {
				itemdblclick: 'onitemdblclick'
			},
			tools: [
				{
					xtype: 'button',
					itemId: 'btn_Apply',
					text: '적용',
					ui: 'default-small'
				}
			],
			columns: [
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
                    dataIndex: 'WORKCENTER_NAME',
                    width: 80,
                    text: '공정그룹'
				},
				{
					xtype: 'gridcolumn',
                    style: 'text-align:center;',
                    dataIndex: 'WORK_NAME',
                    width: 100,
                    text: '공정명'
				},
				{
					xtype: 'gridcolumn',
					width: 150,
                    style: 'text-align:center;',
                    dataIndex: 'WORK_NAME_ABBR',
                    text: '공정약어'
				},
                // {
                // 	xtype: 'checkcolumn', 
				// 	text: '생산<br>외주',
				// 	width: 50,
				// 	style: 'text-align:center;',
				// 	sortable: false,
				// 	stopSelection: true,
				// 	menuDisabled: true,
				// 	dataIndex: 'OUTORDER_FLAG'
                // },
                // {
                // 	xtype: 'checkcolumn', 
				// 	text: '구매<br>외주',
				// 	width: 50,
				// 	style: 'text-align:center;',
				// 	sortable: false,
				// 	stopSelection: true,
				// 	menuDisabled: true,
				// 	dataIndex: 'PUR_OUTORDER_FLAG'
                // },
                // {
                // 	xtype: 'checkcolumn', 
				// 	text: '공정<br>검사',
				// 	width: 50,
				// 	style: 'text-align:center;',
				// 	sortable: false,
				// 	stopSelection: true,
				// 	menuDisabled: true,
				// 	dataIndex: 'INSPECT_FLAG'
                // },
                // {
                // 	xtype: 'checkcolumn', 
				// 	text: '포장<br>공정',
				// 	width: 50,
				// 	style: 'text-align:center;',
				// 	sortable: false,
				// 	stopSelection: true,
				// 	menuDisabled: true,
				// 	dataIndex: 'PACKING_FLAG'
                // },
                // {
                // 	xtype: 'checkcolumn', 
				// 	text: '공정재고<br>관리',
				// 	width: 70,
				// 	style: 'text-align:center;',
				// 	sortable: false,
				// 	stopSelection: true,
				// 	menuDisabled: true,
				// 	dataIndex: 'STOCK_USE_FLAG'
                // },
                // {
                // 	xtype: 'checkcolumn', 
				// 	text: '이전공정<br>재고출고',
				// 	width: 70,
				// 	style: 'text-align:center;',
				// 	sortable: false,
				// 	stopSelection: true,
				// 	menuDisabled: true,
				// 	dataIndex: 'PRE_WORK_STOCK_OUT'
                // },
				// {
                // 	xtype: 'checkcolumn', 
				// 	text: '최종<br>공정',
				// 	width: 50,
				// 	style: 'text-align:center;',
				// 	sortable: false,
				// 	stopSelection: true,
				// 	menuDisabled: true,
				// 	dataIndex: 'LAST_WORK_FLAG'
				// },
				// {
				// 	xtype: 'checkcolumn', 
				// 	text: '계획설비<br>공정',
				// 	width: 70,
				// 	style: 'text-align:center;',
				// 	sortable: false,
				// 	stopSelection: true,
				// 	menuDisabled: true,
				// 	dataIndex: 'PLAN_EQUIP_FLAG'
				// },
				// {
				// 	xtype: 'checkcolumn', 
				// 	text: '실적설비<br>필수',
				// 	width: 70,
				// 	style: 'text-align:center;',
				// 	sortable: false,
				// 	stopSelection: true,
				// 	menuDisabled: true,
				// 	dataIndex: 'RESULT_EQUIP_FLAG'
				// }
			]
		}
	]
});