Ext.define('iPlusERP.view.CO.WCO600.WCO602', {
	extend: 'Ext.panel.Panel',
	xtype: 'WCO602',	
	title: '수리업체 사용자 등록',

	controller: 'WCO602',
	
	viewModel: {
		type: 'WCO602',        
        data: {
			MODULE_ID: 'A0000',
			FORM_ID: 'WCO602'
        }
	},
	
	layout: {
		type: 'hbox',
		align: 'stretch'
	},
	
    dockedItems: [
		{
			xtype: 'toolbar',
			docked: 'top',
			listeners: {
                boxready: 'onBoxReady_ToolBar'
			},
			items: [
				{
				   xtype: 'depthComponent'
				},
				'->',
				{
					xtype: 'button',
					itemId: 'onView',
					text: replaceLocale('조회'),
					iconCls: 'x-fas fa-search',
					ui: 'default-small',
					margin: '0 5 0 0',
					listeners: {
						click: 'onView'
					},
					hidden: true
				},
				{
					xtype: 'button',
					itemId: 'onReg',
					text: replaceLocale('저장'),
					iconCls: 'x-fas fa-save',
					ui: 'default-small',
					margin: '0 5 0 0',
					listeners: {
						click: 'onReg'
					},
					hidden: true
				},
				{
					xtype: 'closeButton'
				}
			]
		}
	],
	
	items: [
		{
			xtype: 'grid',
			itemId: 'grid_RC',
			title: '<i class="fas fa-grip-lines-vertical"></i> ' + replaceLocale('수리업체 목록'),
			ui: 'light',
			flex: 1,
			bind: {
				store: '{gridStore_RC}'
			},
			columns: [
				{
					xtype: 'rownumberer'
				},
				{
					text: replaceLocale('수리업체명'),
					width: 200,
					dataIndex: 'RC_NAME'
				},
				{
					text: replaceLocale('설명'),
					flex: 1,
					dataIndex: 'RC_ETC'
				}
			]
		},	
        {
            itemId: 'cp_Right',
            layout: {type:'vbox', align:'center', pack: 'center'},
            style: 'border-right:1px solid #eee;',
            bodyPadding: '0 10',
            items: [
                {
                    xtype: 'component',
                    html: '<span style="color:#00A0E9;"><i class="fa fa-angle-double-right fa-4x" aria-hidden="true"></i></span>',
                }
            ]
        },
		{
			xtype: 'grid',
			itemId: 'grid_RcUser',
			title: '<i class="fas fa-grip-lines-vertical"></i> ' + replaceLocale('수리업체별 사용자 목록'),
			ui: 'light',
    		flex: 2,
			bind: {
				store: '{gridStore_RcUser}'
			},
			tools: [
				{
					xtype: 'button',
					itemId: 'btn_AddUsers',
            		text: replaceLocale('사용자 추가'),
					ui: 'default-small',
            		handler: 'onBtn_AddUser'
            	}
			],
			columns: [
				{
					xtype: 'rownumberer'
				},
                { 
					xtype: 'actioncolumn',
		            text: replaceLocale('삭제'),
					align: 'center',  
                    items: [
                    	{
	                        iconCls: 'x-fas fa-minus-square', 
	                        handler: 'onUserRemove'
                    	}
                    ]
				},
                {
                    text: replaceLocale('회사코드'),
                    dataIndex: 'VD_NO'
                },
                {
                    text: replaceLocale('회사명'),
                    dataIndex: 'VD_NM_LOC',
                    width: 150
                },
                {
                    text: replaceLocale('사용자ID'),
                    dataIndex: 'USR_ID',
                    width: 150
                },
                {
                    text: replaceLocale('사용자명'),
                    dataIndex: 'USR_NM',
                    width: 150
                }
			]
		}
	]
});