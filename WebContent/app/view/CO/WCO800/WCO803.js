Ext.define('iPlusERP.view.CO.WCO800.WCO803', {
    extend: 'Ext.panel.Panel',
    xtype: 'WCO803',
    controller: 'WCO803',
    viewModel: 'WCO803_ST',

    layout: 'fit',
	dockedItems: [
		{
			xtype: 'commonToolbar2',
		} 
	],
	tbar:[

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
                                    text: '검색어',
                                    iconAlign: 'right',
                                    // iconCls: 'x-fa fa-caret-down',
                                    ui: 'btnCls_other3',
                                    ytype: true,
                                    menu: {
                                        plain: true,
                                        defaults: {
                                            padding: '5 0 0 0'
                                        },
                                        items: [
                                            {
                                                xtype: 'textfield',
                                                itemId: 'searchMngNo',
                                                emptyText: '관리번호',
                                                autoEl: {
                                                    'data-qtip': "관리번호"
                                                },
                                                enableKeyEvents: true
                                            },
                                            {
                                                xtype: 'textfield',
                                                itemId: 'searchBaseName',
                                                emptyText: '등록자',
                                                autoEl: {
                                                    'data-qtip': "등록자"
                                                },
                                                enableKeyEvents: true
                                            },
                                            {
                                                xtype: 'textfield',
                                                itemId: 'searchTitle',
                                                emptyText: '내용',
                                                autoEl: {
                                                    'data-qtip': "내용"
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
                                    xtype: 'button',
                                    text: '선택사항',
                                    iconAlign: 'right',
                                    // iconCls: 'x-fa fa-caret-down',
                                    ui: 'btnCls_other3',
                                    ytype: true,
                                    menu: {
                                        plain: true,
                                        defaults: {
                                            padding: '5 0 0 0'
                                        },
                                        items: [
                                            {
                                                xtype: 'tagfield',
            									itemId: 'cbo_TV',
                                                emptyText: 'TV명',
            									autoEl: {
            										'data-qtip': "TV명"
            									},
            									queryMode: 'local',
            									displayField: 'TV_NAME',
            									valueField: 'TV_SEQ',
            									bind: {
            										store: '{storeCombo_TV}'
            									},
            									publishes: 'value',
            									forceSelection: true,
            									filterPickList: true,
            									editable: true
                                            },
                                            {
                                                xtype: 'toolbar',
                                                padding: '5 0',
                                                items: [
                                                    {
                                                        xtype: 'button',
                                                        itemId: 'btn_OptionApply',
                                                        ui: 'btnCls_other2',
                                                        text: '적용하기'
                                                    },
                                                    '->',
                                                    {
                                                        xtype: 'button',
                                                        itemId: 'btn_OptionReset',
                                                        ui: 'btnCls_other3',
                                                        text: '초기화'
                                                    }
                                                ]
                                            }
                                        ]
                                    }
                                },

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
			bind: {
				store: '{store_01}'
			},
			selModel: 'cellmodel',
			columnLines: true,
			viewConfig: {
				emptyText: '<center>데이터가 없습니다.</center>',
				overItemCls: 'row-over-color-none',
			},
			plugins: [
				{
					ptype: 'cellediting',
					clicksToEdit: 1
				}
			],
            tbar: [
            	'->',
            	{
//            		xtype: 'addButton',
            		xtype: 'button',
					text: replaceLocale('행추가'),
					ui: 'btnCls_other2',
					handler: 'onBtnAddRow'
            	},
            	{
            		xtype: 'deleteButton',
					text: replaceLocale('행삭제'),
					ui: 'btnCls_other2'
            	}
            ],
            columns: [
            	{ 
					xtype: 'rownumberer',
				},
				{
					xtype: 'checkcolumn',
					text: replaceLocale('삭제'),
					dataIndex: 'DELETE',
					listeners: {
						beforecheckchange: function (column, rowIndex, checked, record) {
							var grid = column.up('grid');
							var store = grid.getStore();
						}
					}
				},
				{
					xtype: 'gridcolumn',
					dataIndex: 'MARQUEE_MEMO_NO',
					text: replaceLocale('관리번호'),
					
				},
				{
					xtype: 'gridcolumn',
					dataIndex: 'MARQUEE_MEMO_CNT',
					text: replaceLocale('공지(마퀴)내용'),
					flex: 1,
					editor: {
						xtype: 'textfield',
						selectOnFocus: true
					}
				},
				{
					xtype: 'datecolumn',
					dataIndex: 'OPTIME',
					text: replaceLocale('작성일'),
					format: 'Y/m/d H:i',
					width: 120,
				},
				{
					xtype: 'gridcolumn',
					dataIndex: 'BASE_NAME',
					text: replaceLocale('등록자')
				},
            ]
        }
    ]
});