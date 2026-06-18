Ext.define('iPlusERP.view.GW.WGW200.FrmBP118', {
	extend: 'Ext.panel.Panel',
	xtype: 'FrmBP118',
	controller: 'FrmBP118_CT',
	viewModel: {
		type: 'FrmBP118_ST'
    },
	dockedItems: [
		{
			xtype: 'commonToolbar4',
			baseParams: {
				MODULE_ID: 'W0000',
				FORM_ID: 'FrmBP118'
			}
		}
	],
	layout: {
		type: 'vbox',
		align: 'stretch'
	},
	items: [
		{
			xtype:'fieldset',
			title: replaceLocale('상세검색'),
			margin: '0 5',
			collapsible: true,
			scrollable: true,
			layout: {
				type: 'vbox',
				align: 'stretch'
			},
			items: [
				{
					xtype: 'fieldcontainer',
					layout: 'hbox',
					items: [
						{
							xtype: 'button',
							itemId: 'btn_SearchDate01',
							dfLink: 'df_Search01',
							text: '등록일',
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
									itemId: 'df_Search01_ToDate',
									emptyText: 'To',
									format: 'Y-m-d',
									width: 120,
									value: Ext.Date.add(new Date(), Ext.Date.MONTH, -12),
									editable: false
								},
								{
									xtype: 'datefield',
									itemId: 'df_Search01_FromDate',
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
									itemId: 'tf_FILE_NAME',
									emptyText: '문서명',
									autoEl: {
										'data-qtip': "문서명"
									},
									enableKeyEvents: true
								},
								{
									xtype: 'textfield',
									itemId: 'tf_FILE_NO',
									emptyText: '문서번호',
									autoEl: {
										'data-qtip': "문서번호"
									},
									enableKeyEvents: true,
									hidden: true
								},
								{
									xtype: 'textfield',
									itemId: 'tf_REG_MAN_NAME',
									emptyText: '등록자',
									autoEl: {
										'data-qtip': "등록자"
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
							xtype: 'button',
							text: '선택사항',
							iconAlign: 'right',
							// iconCls: 'x-fa fa-caret-down',
							ui: 'btnCls_other3',
							menu: [
								{
									xtype: 'combo',
									itemId: 'cbo_COL',
									emptyText: '분류명',
									autoEl: {
										'data-qtip': "분류명"
									},
									queryMode: 'local',
									displayField: 'COL_NAME',
									valueField: 'COL_SEQ',
									bind: {
										store: '{GetDocuStdCboSet}'
									},
									forceSelection: true
								},
								{
									xtype: 'combo',
									itemId: 'cbo_STATUS_GBN1',
									emptyText: '조회구분',
									autoEl: {
										'data-qtip': "조회구분"
									},
									queryMode: 'local',
									displayField: 'STATUS_GBN_NAME',
									valueField: 'STATUS_GBN',
									bind: {
										store: '{cboStore_STATUS_GBN1}'
									},
									value: '0',
									editable: false,
									forceSelection: true
								},
								{
									xtype: 'toolbar',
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
											iconCls: 'x-fa fa-refresh',
											text: '초기화'
										}
									]
								}
							]                                
						}
					]
				}
			]
		},
		{
			xtype: 'grid',
			itemId: 'ATTACH_GRID',
			flex: 1,
			bind: {
				store: '{store_01}'
			},
			viewConfig: {
				emptyText: '<center>공개자료가 없습니다.</center>',
				stripeRows: true,
				enableTextSelection: true,
				listeners: {
					itemcontextmenu: 'gridCommon_RMenu'
				}
			},
		    plugins: [{
		    	ptype: 'gridexporter'
		    }],
			columns: [
				{
					text: '구분',
					width: 80,
					style: 'text-align:center;',
					align: 'center',
					menuDisabled: true,
					dataIndex: 'COL_NAME'
				},
				{
					text: '문서번호',
					width: 120,
					style: 'text-align:center;',
					align: 'left',
					menuDisabled: true,
					dataIndex: 'DOCU_NO'
				},
				{
					text: '문서명',
					width: 400,
					style: 'text-align:center;',
					align: 'left',
					menuDisabled: true,
					sortable: false,
				    exportRenderer: true,
					dataIndex: 'DOCU_NAME',
					renderer: function(value, meta, record) {
						var FILE_EXT = record.get('FILE_EXT');
						if (FILE_EXT == 'pdf') {
							value = '<i class="fa fa-file-pdf-o" aria-hidden="true" style="font-size:14px;"></i> ' + value;
						} else if (FILE_EXT == 'xlsx' || FILE_EXT == 'xls') {
							value = '<i class="fa fa-file-excel-o" aria-hidden="true" style="font-size:14px;"></i> ' + value;
						} else if (FILE_EXT == 'zip') {
							value = '<i class="fa fa-file-archive-o" aria-hidden="true" style="font-size:14px;"></i> ' + value;
						} else if (FILE_EXT == 'docx' || FILE_EXT == 'doc') {
							value = '<i class="fa fa-file-word-o" aria-hidden="true" style="font-size:14px;"></i> ' + value;
						} else if (FILE_EXT == 'pptx' || FILE_EXT == 'ppt') {
							value = '<i class="fa fa-file-powerpoint-o" aria-hidden="true" style="font-size:14px;"></i> ' + value;
						} else if (FILE_EXT == 'txt') {
							value = '<i class="fa fa-file-text-o" aria-hidden="true" style="font-size:14px;"></i> ' + value;
						} else if (FILE_EXT == 'jpg' || FILE_EXT == 'jpeg' || FILE_EXT == 'png' || FILE_EXT == 'bmp' || FILE_EXT == 'gif') {
							value = '<i class="fa fa-file-image-o" aria-hidden="true" style="font-size:14px;"></i> ' + value;
						} else {
							value = '<i class="fa fa-file-o" aria-hidden="true" style="font-size:14px;"></i> ' + value;
						}
						
						if (Number(record.get('FILE_SIZE')) > 0) {
							value = value + ' (' + number_with_delimiter(number_to_human_size(Number(record.get('FILE_SIZE')))) + ')';
						}
						
						if (record.get('REG_CODE').trim() != gUserId) {
							if (record.get('ME_VIEW_FLAG') == 0) {
								value = value + ' <img src=resources/images/new2.png>';
							} 
						}
						return value;
					}
				},
				{
					text: '담당부문',
					width: 100,
					style: 'text-align:center;',
					align: 'left',
					menuDisabled: true,
					dataIndex: 'CHARGE_DEPT_NAME'
				},
				{
					text: replaceLocale('AS담당자'),
					width: 80,
					style: 'text-align:center;',
					align: 'center',
					menuDisabled: true,
					dataIndex: 'CHARGE_NAME'
				},
				{
					xtype: 'datecolumn',
					text: '제정일자',
					width: 100,
					align: 'center',
					format: 'Y-m-d',
					menuDisabled: true,
					sortable: false,
				    exportRenderer: true,
					dataIndex: 'CREATE_DATE'
				},
				{
					xtype: 'datecolumn',
					text: '개정일자',
					width: 100,
					align: 'center',
					format: 'Y-m-d',
					menuDisabled: true,
					sortable: false,
				    exportRenderer: true,
					dataIndex: 'RE_CREATE_DATE'
				},
				{
					text: 'Ver',
					width: 50,
					style: 'text-align:center;',
					align: 'end',
					menuDisabled: true,
					dataIndex: 'VERSION'
				},
				{
					text: '문서설명',
					flex: 1,
					style: 'text-align:center;',
					align: 'left',
					menuDisabled: true,
					sortable: false,
					dataIndex: 'DOCU_DESC',
					renderer: function(value, meta, record) {
						meta.tdAttr = 'data-qtip="' + value.replace(/(\r\n|\n)/g, "<br/>") + '"';
						
						return value;
					}
				},
				{
					text: '등록자',
					width: 80,
					style: 'text-align:center;',
					align: 'center',
					menuDisabled: true,
					sortable: false,
					dataIndex: 'BASE_NAME'
				},
				{
					xtype: 'datecolumn',
					text: '등록일',
					width: 100,
					align: 'center',
					format: 'Y-m-d',
					menuDisabled: true,
					sortable: false,
				    exportRenderer: true,
					dataIndex: 'REG_DATE'
				},
				{
					text: '조회수',
					width: 70,
					style: 'text-align:center;',
					align: 'center',
					menuDisabled: true,
					sortable: false,
					dataIndex: 'VIEW_CNT'
				},
                {
                	xtype: 'actioncolumn',
                	width: 40,
					align: 'center',
                    menuDisabled: true,
                    sortable: false,
                    items: [
                    	{
	                        iconcls: 'x-form-search-trigger',
	                        tooltip: '열람이력',
	                        handler: 'onOpenDocu',			                                          
                            getClass: function(v, meta, rec) {          
                                if(Number(rec.get('VIEW_CNT')) > 0) {                                                                      
                                	return 'x-fa fa-search';
                                }
                            }
                    	}
                    ]
                }
			],
			features: [{
				ftype:'grouping',
				// collapsible: false,
				startCollapsed: true,
				groupHeaderTpl: '<font style="font-weight:bold;color:#000;">{name}</font> ({children.length})',
				expandTip: '열기. CTRL + 클릭시 다른 모든 항목 닫힘',
			    collapseTip: '닫기. CTRL + 클릭시 다른 모든 항목 닫힘'
			}],
			listeners: {
				itemdblclick: 'onitemdblclick'
			},
			tbar: [
				{
					xtype: 'fieldcontainer',
					flex: 1,
					items: [
						{
							xtype: 'toolbar',
							padding: 0,
							items: [
								{
									xtype: 'button',
									itemId: 'btnNew',
									text: '신규등록',
									ui: 'btnCls_other2',
									disabled: true,
									handler: 'onBtnNew'
								},
								{
									xtype: 'button',
									itemId: 'btnModify',
									text: '수정',
									ui: 'btnCls_other2',
									disabled: true,
									handler: 'onBtnModify' 
								},
								{
									xtype: 'button',
									itemId: 'btnSet',
									text: '설정',
									ui: 'btnCls_other2',
									disabled: true,
									hidden: true,
									handler: 'onBtnSet'
								}
							]
						},
						// {
						// 	xtype:'fieldset',
						// 	collapsible: true,
						// 	collapsed: false,
						// 	flex: 1,
						// 	padding: '0 5 5 5',
						// 	items :[
						// 		{
						// 			xtype: 'fieldcontainer',
						// 			layout: 'hbox',
						// 			margin: '0 0 1 0',
						// 			items: [
						// 				{
						// 					xtype: 'combo',
						// 					itemId: 'combo_01',
						// 					fieldLabel: '분 류 명',
						// 					labelSeparator: '',
						// 					labelAlign: 'right',
						// 					labelWidth: 60,
						// 					width: 220,
						// 					bind: {
						// 						store: '{GetDocuStdCboSet}'
						// 					},											
						// 					queryMode: 'local',
						// 					displayField: 'COL_NAME',
						// 					valueField: 'COL_SEQ',
						// 					enableKeyEvents: true,
						// 					forceSelection: true,
						// 					editable: false
						// 				},
						// 				{
						// 					xtype: 'checkboxfield',
						// 					itemId: 'CHK_REG_DATE',
						// 					padding: '0 0 0 8',
						// 					value: false,
						// 					listeners: {
						// 						change: 'onChange'
						// 					}
						// 				},
						// 				{
						// 					xtype: 'datefield',
						// 					itemId: 'date_01',
						// 					fieldLabel: '등 록 일',
						// 					labelSeparator: '',
						// 					labelAlign: 'right',
						// 					format: 'Y-m-d',
						// 					invalidText: '올바른 날짜 형식이 아닙니다.',
						// 					labelWidth: 60,
						// 					width: 220,
						// 					enableKeyEvents: true,
						// 					disabled: true,
						// 					editable: false,
						// 					value: new Date(),
						// 					listeners: {
						// 						afterrender: function(value) {
						// 							var settingDate = new Date();
						// 							settingDate.setMonth(settingDate.getMonth()-12);
						// 							this.setValue(settingDate);
						// 						}
						// 					}
						// 				},
						// 				{
						// 					xtype: 'label',
						// 					text: '~',                                            
						// 					margin: '8 10 0 10'
						// 				},
						// 				{
						// 					xtype: 'datefield',
						// 					itemId: 'date_02',
						// 					format: 'Y-m-d',
						// 					invalidText: '올바른 날짜 형식이 아닙니다.',
						// 					labelWidth: 60,
						// 					width: 155,
						// 					enableKeyEvents: true,
						// 					disabled: true,
						// 					editable: false,
						// 					value: new Date()
						// 				}
						// 			]
						// 		},
						// 		{
						// 			xtype: 'fieldcontainer',
						// 			layout: 'hbox',
						// 			margin: '0 0 1 0',
						// 			hidden: true,
						// 			items: [
						// 				{
						// 					xtype: 'textfield',
						// 					itemId: 'DOCU_CODE',
						// 					fieldLabel: '시스템번호',
						// 					labelSeparator: '',
						// 					labelAlign: 'right',
						// 					enableKeyEvents: true,
						// 					labelWidth: 60,
						// 					width: 220
						// 				}
						// 			]
						// 		},
						// 		{
						// 			xtype: 'fieldcontainer',
						// 			layout: 'hbox',
						// 			margin: '0 0 1 0',
						// 			items: [
						// 				{
						// 					xtype: 'textfield',
						// 					itemId: 'DOCU_NAME',
						// 					fieldLabel: '문서명',
						// 					enableKeyEvents: true,
						// 					labelSeparator: '',
						// 					labelAlign: 'right',
						// 					margin: '0 26 0 0',
						// 					labelWidth: 60,
						// 					width: 220
						// 				},
						// 				{
						// 					xtype: 'textfield',
						// 					itemId: 'REG_MAN_NAME',
						// 					fieldLabel: '등 록 자',
						// 					labelSeparator: '',
						// 					labelAlign: 'right',
						// 					enableKeyEvents: true,
						// 					labelWidth: 60,
						// 					width: 220
						// 				},
						// 				{
						// 					xtype: 'tbspacer',
						// 					width: 8
						// 				},
						// 				{
						// 					xtype: 'checkboxfield',
						// 					itemId: 'CHK',
						// 					fieldLabel: '신규만 조회',	
						// 					labelSeparator: '',
						// 					labelAlign: 'right',
						// 					labelWidth: 70,
						// 					value: false
						// 				}
						// 			]
						// 		}
						// 	]
						// }
					]
				}
			]
		}
	]
});