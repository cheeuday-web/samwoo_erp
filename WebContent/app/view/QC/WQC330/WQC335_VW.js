/***************************************************************************
 * 프로그램명 : 품질관리>시정조치요구/결과>부적합접수/처리등록
 * 파  일  명 : WQC335_VW
 * 작  성  자 : 김남기
 * 작  성  일 : 2020.10.23
 * 수정이력 
 *    1. 2020.10.23
 *       - 수정자   : 김남기
 *       - 수정내역 : 

 * 설      명 : 부적합접수/처리등록
 ***************************************************************************/
Ext.define('iPlusERP.view.QC.WQC330.WQC335_VW', {
	extend: 'Ext.panel.Panel',
	xtype: 'WQC335_VW',
	controller: 'WQC335_CT',
	viewModel: 'WQC335_ST',
	layout: {
		type: 'vbox',
		align: 'stretch'
	},
	dockedItems: [
		{
			xtype: 'commonToolbar2'
		}
	],
	items: [
	{
		flex: 1,
		scrollable: true,
		layout: {
			type: 'vbox',
			align: 'stretch'
		},
		items: [
		{
			xtype: 'form',
			itemId: 'form_status',
			trackResetOnLoad: true,
			margin: '5 0 0 0',
			layout: {
				type: 'hbox',
				align: 'stretch'
			},
			items: [
			{
				xtype: 'textfield',
				fieldLabel: '상태',
				fieldGubun: '341',
				allowBlank: false,
				name: 'STATUS_FLAG_NAME',
				itemId: 'tf_STATUS_FLAG_NAME',
				beforeLabelTextTpl: ['<span style="color:red;font-weight:bold" data-qtip="Required">*</span>'],
				labelAlign: 'right',
				labelSeparator: ' ',
				inputType:'search',
				triggers: {
					search: {
						cls: 'x-form-search-trigger',
                        hideOnReadOnly: false,
			            handler: 'onOpenWindow'
			        }
                }
			},
			{
				xtype: 'textfield',
				name: 'STATUS_FLAG',
				itemId: 'tf_STATUS_FLAG',
				hidden: true
			},
			{
				xtype: 'checkboxfield',
				itemId: 'chk_INCOM_FLAG',
				name: 'INCOM_FLAG',
				fieldLabel: '',
				boxLabel: '검사연동 사용',
				margin: '0 0 1 5',
				hidden: true
			}]
		},

		{
			layout: 'hbox',
			minWidth: 1120,
			items: [{
				xtype: 'form',
				itemId: 'form_D2',
				trackResetOnLoad: true, // form loadRecord시 초기값을 변경해줌
				layout: {
					type: 'vbox',
					align: 'stretch'
				},
				items: [
				{
					xtype: 'fieldset',
					title: '<span style="color:' + gPointColor2 + ';font-weight:bold;">접&nbsp;&nbsp;&nbsp;수 (D2)</span>',margin: '0 0 3 160',
					style: 'border:2px solid ' + gPointColor2,
					collapsible: true,
					layout: 'hbox',
					margin: '5 5',
					items: [
					{
						layout: {
							type: 'hbox',
							align: 'stretch'
						},
						items: [
						{
							layout: {
								type: 'vbox',
								align: 'stretch'
							},
							items: [
							{
								xtype: 'fieldcontainer',
								layout: 'hbox',
								fieldDefaults: {
									labelWidth: 90
								},
								items: [
								{
									xtype: 'textfield',
									fieldLabel: 'NC No.',
									//															readOnly: true,
									//															allowBlank: false,
									//															readOnlyCls: 'fieldReadOnlyCls',
									name: 'INCONGRUITY_REQ_NO',
									itemId: 'inconGruityReqNo',
									beforeLabelTextTpl: ['<span style="color:red;font-weight:bold" data-qtip="Required">*</span>'],
									labelAlign: 'right',
									labelSeparator: ' ',
									editable: false,
									inputType:'search',
									triggers: {
										search: {
											cls: 'x-form-search-trigger',
					                        hideOnReadOnly: false,
								            handler: 'onOpenWindow'
								        }
			                        }
								},
								{
									xtype: 'datefield',
									fieldLabel: '발생일',
									format: 'Y-m-d',
									name: 'REQ_TIME',
									//															itemId: 'dtOrderDate',
									beforeLabelTextTpl: ['<span style="color:red;font-weight:bold" data-qtip="Required">*</span>'],
									labelAlign: 'right',
									labelSeparator: ' ',
									editable: false,
									allowBlank: false,
									readOnlyCls: 'fieldReadOnlyCls',
									value: new Date()
								}]
							},
							{
								xtype: 'fieldcontainer',
								layout: 'hbox',
								fieldDefaults: {
									labelWidth: 90
								},
								items: [
								{
									xtype: 'combobox',
									itemId: 'cboPlant',
									name: 'PLANT_CODE',
									fieldLabel: '사업장',
									beforeLabelTextTpl: ['<span style="color:red;font-weight:bold" data-qtip="Required">*</span>'],
									labelAlign: 'right',
									labelSeparator: ' ',
									queryMode: 'local',
									displayField: 'CODE_NAME',
									valueField: 'CODE_ID',
									bind: {
										store: '{cboStore_Plant}'
									},
									value: '001',
									allowBlank: false,
									forceSelection: true,
									editable: false
								},
								{
									xtype: 'textfield',
									fieldLabel: '발생구분',
									fieldGubun: '335',
									allowBlank: false,
									name: 'LINK_GBN_NAME',
									//															itemId: 'itemid',
									beforeLabelTextTpl: ['<span style="color:red;font-weight:bold" data-qtip="Required">*</span>'],
									labelAlign: 'right',
									labelSeparator: ' ',
									inputType:'search',
									triggers: {
										search: {
											cls: 'x-form-search-trigger',
					                        hideOnReadOnly: false,
								            handler: 'onOpenWindow'
								        }
			                        },
									editable: false
								},
								{
									xtype: 'textfield',
									name: 'LINK_GBN',
									hidden: true
								},
								{
									xtype: 'textfield',
									fieldLabel: '관계번호',
									allowBlank: false,
									name: 'LINK_NO',
									beforeLabelTextTpl: ['<span style="color:red;font-weight:bold" data-qtip="Required">*</span>'],
									labelAlign: 'right',
									labelSeparator: ' '
								}]
							},
							{
								xtype: 'fieldcontainer',
								layout: 'hbox',
								fieldDefaults: {
									labelWidth: 90
								},
								items: [
								{
									xtype: 'fieldset',
									title: '<span style="color:' + gPointColor2 + ';font-weight:bold;">제품정보</span>',
									collapsible: true,
									layout: 'vbox',
									margin: '0 5',
									items: [
									{
										xtype: 'textfield',
										fieldLabel: 'S/No',
										//																	readOnly: true,
										//																	allowBlank: false,
										//																	readOnlyCls: 'fieldReadOnlyCls',
										name: 'PARENT_SNO',
										//																	itemId: 'itemid',
										labelAlign: 'right',
										labelSeparator: ' '
									},
									{
										xtype: 'textfield',
										fieldLabel: '품목코드',
										//																	allowBlank: false,
										name: 'PARENT_ITEM_CODE',
										itemId: 'tf_parentItemCode',
										labelAlign: 'right',
										labelSeparator: ' ',
										editable: false,
										inputType:'search',
										triggers: {
											search: {
												cls: 'x-form-search-trigger',
						                        hideOnReadOnly: false,
									            handler: 'onOpenWindow'
									        }
				                        }
									},
									{
										xtype: 'textfield',
										fieldLabel: '품목명',
										width: 365,
										readOnly: true,
										//																	allowBlank: false,
										readOnlyCls: 'fieldReadOnlyCls',
										name: 'PARENT_ITEM_NAME',
										itemId: 'tf_parentItemName',
										labelAlign: 'right',
										labelSeparator: ' '
									},
									{
										xtype: 'textfield',
										fieldLabel: '규격',
										width: 365,
										readOnly: true,
										//																	allowBlank: false,
										readOnlyCls: 'fieldReadOnlyCls',
										name: 'PARENT_ITEM_SPEC',
										itemId: 'tf_parentItemSpec',
										labelAlign: 'right',
										labelSeparator: ' '
									},
									{
										xtype: 'textfield',
										fieldLabel: '모듈코드',
										//																	allowBlank: false,
										name: 'MODULE_ITEM_CODE',
										itemId: 'tf_moduleItemCode',
										labelAlign: 'right',
										labelSeparator: ' ',
										inputType:'search',
										triggers: {
											search: {
												cls: 'x-form-search-trigger',
						                        hideOnReadOnly: false,
									            handler: 'onOpenWindow'
									        }
				                        }
									},
									{
										xtype: 'textfield',
										fieldLabel: '모듈명',
										width: 365,
										readOnly: true,
										//																	allowBlank: false,
										readOnlyCls: 'fieldReadOnlyCls',
										name: 'MODULE_ITEM_NAME',
										itemId: 'tf_moduleItemName',
										labelAlign: 'right',
										labelSeparator: ' '
									},
									{
										xtype: 'textfield',
										fieldLabel: '모듈규격',
										width: 365,
										readOnly: true,
										//																	allowBlank: false,
										readOnlyCls: 'fieldReadOnlyCls',
										name: 'MODULE_ITEM_SPEC',
										itemId: 'tf_moduleItemSpec',
										labelAlign: 'right',
										labelSeparator: ' '
									}, ]
								},
								{
									xtype: 'fieldset',
									title: '<span style="color:' + gPointColor2 + ';font-weight:bold;">자재정보</span>',
									collapsible: true,
									layout: 'vbox',
									margin: '0 5',
									items: [
									{
										xtype: 'textfield',
										fieldLabel: 'S/No',
										//																	readOnly: true,
										//																	allowBlank: false,
										//																	readOnlyCls: 'fieldReadOnlyCls',
										name: 'TARGET_SNO',
										//																	itemId: 'itemid',
										labelAlign: 'right',
										labelSeparator: ' '
									},
									{
										xtype: 'textfield',
										fieldLabel: '품목코드',
										allowBlank: false,
										name: 'TARGET_ITEM_CODE',
										itemId: 'tf_targetItemCode',
										beforeLabelTextTpl: ['<span style="color:red;font-weight:bold" data-qtip="Required">*</span>'],
										labelAlign: 'right',
										labelSeparator: ' ',
										editable: false,
										inputType:'search',
										triggers: {
											search: {
												cls: 'x-form-search-trigger',
						                        hideOnReadOnly: false,
									            handler: 'onOpenWindow'
									        }
				                        }
									},
									{
										xtype: 'textfield',
										fieldLabel: '제조사',
										readOnly: true,
										//																	allowBlank: false,
										readOnlyCls: 'fieldReadOnlyCls',
										name: 'TARGET_MANUFACTORY',
										itemId: 'tf_targetItemManufactory',
										labelAlign: 'right',
										labelSeparator: ' '
									},
									{
										xtype: 'textfield',
										fieldLabel: '품목명',
										width: 365,
										readOnly: true,
										//																	allowBlank: false,
										readOnlyCls: 'fieldReadOnlyCls',
										name: 'TARGET_ITEM_NAME',
										itemId: 'tf_targetItemName',
										labelAlign: 'right',
										labelSeparator: ' '
									},
									{
										xtype: 'textfield',
										fieldLabel: '규격',
										width: 365,
										readOnly: true,
										//																	allowBlank: false,
										readOnlyCls: 'fieldReadOnlyCls',
										name: 'TARGET_ITEM_SPEC',
										itemId: 'tf_targetItemSpec',
										labelAlign: 'right',
										labelSeparator: ' '
									}, ]
								}]
							},
							{
								xtype: 'fieldcontainer',
								layout: 'hbox',
								fieldDefaults: {
									labelWidth: 105
								},
								items: [
								{
									xtype: 'textareafield',
									name: 'REQ_TXT',
									fieldLabel: '불량현상',
									labelAlign: 'right',
									labelSeparator: ' ',
									width: 800,
								}]
							}]
						},
						{
							layout: {
								type: 'vbox',
								align: 'stretch'
							},
							items: [
							{
								layout: {
									type: 'hbox',
									align: 'stretch'
								},
								margin: '0 0 3 160',
								items: [
								{
									xtype: 'button',
									itemId: 'btn_D2Add',
									text: '접수등록',
									ui: 'btnCls_other2',
								},
								{
									xtype: 'button',
									itemId: 'btn_D2Delete',
									text: '삭제',
									ui: 'btnCls_other2',
								}, ]
							},
							{
								xtype: 'fieldcontainer',
								layout: 'vbox',
								fieldDefaults: {
									labelWidth: 90
								},
								items: [
								{
									xtype: 'datefield',
									fieldLabel: '등록일시',
									readOnly: true,
									//															allowBlank: false,
									readOnlyCls: 'fieldReadOnlyCls',
									name: 'OPTIME',
									format: 'Y-m-d H:i',
									//															itemId: 'itemid',
									labelAlign: 'right',
									labelSeparator: ' '
								},
								{
									xtype: 'textfield',
									fieldLabel: '등록자',
									readOnly: true,
									//															allowBlank: false,
									readOnlyCls: 'fieldReadOnlyCls',
									name: 'OPMAN_NAME',
									//															itemId: 'itemid',
									labelAlign: 'right',
									labelSeparator: ' '
								},
								{
									xtype: 'textfield',
									name: 'OPMAN_CODE',
									hidden: true
								},
								{
									xtype: 'datefield',
									fieldLabel: '변경일시',
									readOnly: true,
									//															allowBlank: false,
									readOnlyCls: 'fieldReadOnlyCls',
									name: 'OPTIME2',
									format: 'Y-m-d H:i',
									//															itemId: 'itemid',
									labelAlign: 'right',
									labelSeparator: ' '
								},
								{
									xtype: 'textfield',
									fieldLabel: '변경자',
									readOnly: true,
									//															allowBlank: false,
									readOnlyCls: 'fieldReadOnlyCls',
									name: 'OPMAN_NAME2',
									//															itemId: 'itemid',
									labelAlign: 'right',
									labelSeparator: ' '
								},
								{
									xtype: 'textfield',
									name: 'OPMAN_CODE2',
									hidden: true
								},
								{
									xtype: 'displayfield',
									value: '&nbsp;'
								},
								{
									xtype: 'textfield',
									fieldLabel: '조치부서',
									//															readOnly: true,
									allowBlank: false,
									//															readOnlyCls: 'fieldReadOnlyCls',
									name: 'PLAN_DEPT_NAME',
									//															itemId: 'itemid',
									beforeLabelTextTpl: ['<span style="color:red;font-weight:bold" data-qtip="Required">*</span>'],
									labelAlign: 'right',
									labelSeparator: ' ',
									editable: false,
									inputType:'search',
									triggers: {
										search: {
											cls: 'x-form-search-trigger',
					                        hideOnReadOnly: false,
								            handler: 'onOpenWindow'
								        }
			                        }
								},
								{
									xtype: 'textfield',
									name: 'PLAN_DEPT',
									hidden: true
								},
								{
									xtype: 'textfield',
									fieldLabel: '부품군',
									readOnly: true,
									allowBlank: false,
									readOnlyCls: 'fieldReadOnlyCls',
									name: 'INCON_GBN1_NAME',
									//															itemId: 'itemid',
									beforeLabelTextTpl: ['<span style="color:red;font-weight:bold" data-qtip="Required">*</span>'],
									labelAlign: 'right',
									labelSeparator: ' ',
								},
								{
									xtype: 'textfield',
									name: 'INCON_GBN1',
									hidden: true
								},
								{
									xtype: 'textfield',
									fieldLabel: '불량유형',
									//															readOnly: true,
									allowBlank: false,
									//															readOnlyCls: 'fieldReadOnlyCls',
									name: 'INCON_GBN2_NAME',
									//															itemId: 'itemid',
									beforeLabelTextTpl: ['<span style="color:red;font-weight:bold" data-qtip="Required">*</span>'],
									labelAlign: 'right',
									labelSeparator: ' ',
									editable: false,
									inputType:'search',
									triggers: {
										search: {
											cls: 'x-form-search-trigger',
					                        hideOnReadOnly: false,
								            handler: 'onOpenWindow'
								        }
			                        }
								},
								{
									xtype: 'textfield',
									name: 'INCON_GBN2',
									hidden: true
								},
								{
									xtype: 'numberfield',
									fieldLabel: '부적합수량',
									//															readOnly: true,
									allowBlank: false,
									//															readOnlyCls: 'fieldReadOnlyCls',
									name: 'ISSUE_QTY',
									//															itemId: 'itemid',
									beforeLabelTextTpl: ['<span style="color:red;font-weight:bold" data-qtip="Required">*</span>'],
									labelAlign: 'right',
									labelSeparator: ' '
								},
								{
									xtype: 'numberfield',
									fieldLabel: '총수량',
									//															readOnly: true,
									allowBlank: false,
									//															readOnlyCls: 'fieldReadOnlyCls',
									name: 'TOT_QTY',
									//															itemId: 'itemid',
									beforeLabelTextTpl: ['<span style="color:red;font-weight:bold" data-qtip="Required">*</span>'],
									labelAlign: 'right',
									labelSeparator: ' '
								},
								{
									xtype: 'numberfield',
									fieldLabel: '불량율(%)',
									//															readOnly: true,
									allowBlank: false,
									//															readOnlyCls: 'fieldReadOnlyCls',
									name: 'NG_PER',
									//															itemId: 'itemid',
									beforeLabelTextTpl: ['<span style="color:red;font-weight:bold" data-qtip="Required">*</span>'],
									labelAlign: 'right',
									labelSeparator: ' '
								}
								]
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
				xtype: 'form',
				width: 500,
	        	itemId: 'form_Docu',
//	            disabled: true,
	        	scrollable: true,
	            title: '<span style="font-weight:bold;color:#3892D4;">|</span> 첨부파일',
	            items: [
					{
						xtype: 'grid',
						itemId: 'grid_Docu',
						scrollable: true,
						ui: 'light',		
						bind: {
							store: '{gridStore_Docu}'
						},
						hideHeaders: true,	
						headerBorders: false,
						viewConfig: {
							overItemCls: 'row-over-color-none',
							emptyText: '<center>등록된 파일이 없습니다.</center>',
							stripeRows: false,
							enableTextSelection: false,
							getRowClass: function (record) {
								return 'boldText2';
							}
						},
						selModel: 'cellmodel',
						tools: [
							{
								xtype: 'filefield',
								name: 'uploadFile',
								fieldCls: 'fieldCls',
								labelSeparator: '',
			                    labelAlign: 'right',
								ui: 'btnCls_other2',
								emptyText: '첨부파일을 선택해주세요.',
								buttonText: '파일선택',
								buttonOnly: true,
								listeners:{ 
									afterrender : 'uploadAfterrender',
									change: 'uploadChange'
								}
							},
						],
						columns: [
							{
								xtype: 'rownumberer',
								text: 'No'
							},
							{
								text: '파일명',
								flex: 1,
								style: 'text-align:center;',
								align: 'left',
								menuDisabled: true,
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
									
									return '<div class="docuLink_css">' + value + '</div>';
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
								text: '등록일',
								width: 100,
								style: 'text-align:center;',
								align: 'center',
								menuDisabled: true,
								sortable: false,
								dataIndex: 'OPTIME',
								renderer: function(value) {
									return Ext.util.Format.date(value, 'Y-m-d');
								}
							},
			                {
			                	xtype: 'actioncolumn',
			                	width: 40,
								style: 'text-align:center;',
								align: 'center',
			                    menuDisabled: true,
			                    sortable: false,
			                    items: [
			                    	{
				                        iconCls: 'x-fas fa-minus-square',
				                        tooltip: '파일삭제',
				                        style: 'margin:0 5px 0 0;',
				                        handler: 'onDelDocu'
			                    	}
			                    ]
			                }
						]
					}
				]
			},
			]
		},
		
					
		{
			xtype: 'form',
			itemId: 'form_D3',
			minWidth: 1120,
			trackResetOnLoad: true, // form loadRecord시 초기값을 변경해줌
			layout: {
				type: 'hbox',
				align: 'stretch'
			},
			items: [
			{
				xtype: 'fieldset',
				title: '<span style="color:' + gPointColor2 + ';font-weight:bold;">조&nbsp;&nbsp;&nbsp;치 (D3, D4)</span>',
				style: 'border:2px solid ' + gPointColor2,
				collapsible: true,
				layout: 'hbox',
				margin: '5 5',
				width:'100%',
				items: [
				{
					layout: {
						type: 'hbox',
						align: 'stretch'
					},
					items: [
					{
						layout: {
							type: 'vbox',
							align: 'stretch'
						},
						items: [
						{
							xtype: 'fieldcontainer',
							layout: 'hbox',
							fieldDefaults: {
								labelWidth: 90
							},
							items: [
							{
								xtype: 'textfield',
								fieldLabel: '담당자',
								//															readOnly: true,
								allowBlank: false,
								//															readOnlyCls: 'fieldReadOnlyCls',
								name: 'PLAN_CHARGE_NAME',
								//															itemId: 'itemid',
								beforeLabelTextTpl: ['<span style="color:red;font-weight:bold" data-qtip="Required">*</span>'],
								labelAlign: 'right',
								labelSeparator: ' ',
								editable: false,
								inputType:'search',
								triggers: {
									search: {
										cls: 'x-form-search-trigger',
				                        hideOnReadOnly: false,
							            handler: 'onOpenWindow'
							        }
		                        }
							},
							{
								xtype: 'textfield',
								name: 'PLAN_CHARGE',
								hidden: true
							},
							{
								xtype: 'textfield',
								fieldLabel: '조치 제조사',
								fieldGubun: '337',
								//															readOnly: true,
								allowBlank: false,
								//															readOnlyCls: 'fieldReadOnlyCls',
								name: 'D3MANUFACTORY_NAME',
								//															itemId: 'itemid',
								beforeLabelTextTpl: ['<span style="color:red;font-weight:bold" data-qtip="Required">*</span>'],
								labelAlign: 'right',
								labelSeparator: ' ',
								editable: false,
								inputType:'search',
								triggers: {
									search: {
										cls: 'x-form-search-trigger',
				                        hideOnReadOnly: false,
							            handler: 'onOpenWindow'
							        }
		                        }
							},
							{
								xtype: 'textfield',
								name: 'D3MANUFACTORY',
								hidden: true
							}, ]
						},
						{
							xtype: 'fieldcontainer',
							layout: 'hbox',
							fieldDefaults: {
								labelWidth: 90
							},
							items: [
							{
								xtype: 'textfield',
								fieldLabel: '판정',
								fieldGubun: '336',
								//															readOnly: true,
								allowBlank: false,
								//															readOnlyCls: 'fieldReadOnlyCls',
								name: 'D3CONFIRM_NAME',
								//															itemId: 'itemid',
								beforeLabelTextTpl: ['<span style="color:red;font-weight:bold" data-qtip="Required">*</span>'],
								labelAlign: 'right',
								labelSeparator: ' ',
								editable: false,
								inputType:'search',
								triggers: {
									search: {
										cls: 'x-form-search-trigger',
				                        hideOnReadOnly: false,
							            handler: 'onOpenWindow'
							        }
		                        }
							},
							{
								xtype: 'textfield',
								name: 'D3CONFIRM',
								hidden: true
							},
							{
								xtype: 'textfield',
								fieldLabel: '임시조치',
								fieldGubun: '338',
								//															readOnly: true,
								allowBlank: false,
								//															readOnlyCls: 'fieldReadOnlyCls',
								name: 'D3SOLUTION_NAME',
								//															itemId: 'itemid',
								beforeLabelTextTpl: ['<span style="color:red;font-weight:bold" data-qtip="Required">*</span>'],
								labelAlign: 'right',
								labelSeparator: ' ',
								editable: false,
								inputType:'search',
								triggers: {
									search: {
										cls: 'x-form-search-trigger',
				                        hideOnReadOnly: false,
							            handler: 'onOpenWindow'
							        }
		                        }
							},
							{
								xtype: 'textfield',
								name: 'D3SOLUTION',
								hidden: true
							}, ]
						},
						{
							xtype: 'fieldcontainer',
							layout: 'hbox',
							fieldDefaults: {
								labelWidth: 90
							},
							items: [
							{
								xtype: 'datefield',
								fieldLabel: '확인일',
								format: 'Y-m-d',
								name: 'ACTION_RECEIVE_DATE',
								//															itemId: 'dtOrderDate',
								beforeLabelTextTpl: ['<span style="color:red;font-weight:bold" data-qtip="Required">*</span>'],
								labelAlign: 'right',
								labelSeparator: ' ',
								editable: false,
								allowBlank: false,
								//															readOnlyCls: 'fieldReadOnlyCls',
								value: new Date()
							}]
						},
						{
							xtype: 'fieldcontainer',
							layout: 'hbox',
							fieldDefaults: {
								labelWidth: 90
							},
							items: [
							{
								xtype: 'textareafield',
								name: 'D3CAUSE',
								fieldLabel: '불량분석',
								labelAlign: 'right',
								labelSeparator: ' ',
								width: 800,
							}]
						}]
					},
					{
						layout: {
							type: 'vbox',
							align: 'stretch'
						},
						items: [
						{
							layout: {
								type: 'hbox',
								align: 'stretch'
							},
							margin: '0 0 3 160',
							items: [
							{
								xtype: 'button',
								itemId: 'btn_D3Add',
								text: '조치등록',
								ui: 'btnCls_other2',
							},
							{
								xtype: 'button',
								itemId: 'btn_D3Delete',
								text: '삭제',
								ui: 'btnCls_other2',
							}, ]
						},
						{
							xtype: 'fieldcontainer',
							layout: 'vbox',
							fieldDefaults: {
								labelWidth: 90
							},
							items: [
							{
								xtype: 'datefield',
								fieldLabel: '등록일시',
								readOnly: true,
								//															allowBlank: false,
								readOnlyCls: 'fieldReadOnlyCls',
								name: 'D3OPTIME',
								format: 'Y-m-d H:i',
								//															itemId: 'itemid',
								labelAlign: 'right',
								labelSeparator: ' '
							},
							{
								xtype: 'textfield',
								fieldLabel: '등록자',
								readOnly: true,
								//															allowBlank: false,
								readOnlyCls: 'fieldReadOnlyCls',
								name: 'D3OPMAN_NAME',
								//															itemId: 'itemid',
								labelAlign: 'right',
								labelSeparator: ' '
							},
							{
								xtype: 'textfield',
								name: 'D3OPMAN_CODE',
								hidden: true
							},
							{
								xtype: 'datefield',
								fieldLabel: '변경일시',
								readOnly: true,
								//															allowBlank: false,
								readOnlyCls: 'fieldReadOnlyCls',
								name: 'D3OPTIME2',
								format: 'Y-m-d H:i',
								//															itemId: 'itemid',
								labelAlign: 'right',
								labelSeparator: ' '
							},
							{
								xtype: 'textfield',
								fieldLabel: '변경자',
								readOnly: true,
								//															allowBlank: false,
								readOnlyCls: 'fieldReadOnlyCls',
								name: 'D3OPMAN_NAME2',
								//															itemId: 'itemid',
								labelAlign: 'right',
								labelSeparator: ' '
							},
							{
								xtype: 'textfield',
								name: 'D3OPMAN_CODE2',
								hidden: true
							}, ]
						}]
					}]
				}, ]
			}, ]
		},
		{
			xtype: 'form',
			itemId: 'form_D5',
			style: 'border:2px solid ' + gPointColor2,
			//					collapsible: true,
			minWidth: 1120,
			trackResetOnLoad: true, // form loadRecord시 초기값을 변경해줌
			layout: {
				type: 'vbox',
				align: 'stretch'
			},
			margin: '5 5',
			items: [
			{
				xtype: 'fieldset',
				title: '<span style="color:' + gPointColor2 + ';font-weight:bold;">개&nbsp;&nbsp;&nbsp;선 (D5, D6, D7)</span>',
				style: 'border:0px',
				collapsible: true,
				layout: {
					type: 'hbox',
					align: 'stretch'
				},
				margin: '5 5',
				items: [
				{
					layout: {
						type: 'hbox',
						align: 'stretch'
					},
					items: [
					{
						layout: {
							type: 'vbox',
							align: 'stretch'
						},
						items: [
						{
							xtype: 'fieldcontainer',
							layout: 'hbox',
							fieldDefaults: {
								labelWidth: 90
							},
							items: [
							{
								xtype: 'textfield',
								fieldLabel: '횡전개(범위)',
								fieldGubun: '339',
								//															readOnly: true,
								allowBlank: false,
								//															readOnlyCls: 'fieldReadOnlyCls',
								name: 'ACTION_SCALE_NAME',
								//															itemId: 'itemid',
								beforeLabelTextTpl: ['<span style="color:red;font-weight:bold" data-qtip="Required">*</span>'],
								labelAlign: 'right',
								labelSeparator: ' ',
								editable: false,
								inputType:'search',
								triggers: {
									search: {
										cls: 'x-form-search-trigger',
				                        hideOnReadOnly: false,
							            handler: 'onOpenWindow'
							        }
		                        }
							},
							{
								xtype: 'textfield',
								name: 'ACTION_SCALE',
								hidden: true
							},
							{
								xtype: 'datefield',
								fieldLabel: '조치 완료일',
								format: 'Y-m-d',
								name: 'ACTION_FINAL_DATE',
								//															itemId: 'dtOrderDate',
								beforeLabelTextTpl: ['<span style="color:red;font-weight:bold" data-qtip="Required">*</span>'],
								labelAlign: 'right',
								labelSeparator: ' ',
								editable: false,
								allowBlank: false,
								//															readOnlyCls: 'fieldReadOnlyCls',
								value: new Date()
							}]
						},
						{
							xtype: 'fieldcontainer',
							layout: 'hbox',
							fieldDefaults: {
								labelWidth: 90
							},
							items: [
							{
								xtype: 'textfield',
								fieldLabel: '재발여부',
								fieldGubun: '340',
								//															readOnly: true,
								allowBlank: false,
								//															readOnlyCls: 'fieldReadOnlyCls',
								name: 'REPEAT_FLAG_NAME',
								//															itemId: 'itemid',
								beforeLabelTextTpl: ['<span style="color:red;font-weight:bold" data-qtip="Required">*</span>'],
								labelAlign: 'right',
								labelSeparator: ' ',
								editable: false,
								inputType:'search',
								triggers: {
									search: {
										cls: 'x-form-search-trigger',
				                        hideOnReadOnly: false,
							            handler: 'onOpenWindow'
							        }
		                        }
							},
							{
								xtype: 'textfield',
								name: 'REPEAT_FLAG',
								hidden: true
							},
							{
								xtype: 'textfield',
								fieldLabel: '조치 처리자',
								//															readOnly: true,
								allowBlank: false,
								//															readOnlyCls: 'fieldReadOnlyCls',
								name: 'ACTION_CHARGE_NAME',
								//															itemId: 'itemid',
								beforeLabelTextTpl: ['<span style="color:red;font-weight:bold" data-qtip="Required">*</span>'],
								labelAlign: 'right',
								labelSeparator: ' ',
								editable: false,
								inputType:'search',
								triggers: {
									search: {
										cls: 'x-form-search-trigger',
				                        hideOnReadOnly: false,
							            handler: 'onOpenWindow'
							        }
		                        }
							},
							{
								xtype: 'textfield',
								name: 'ACTION_CHARGE',
								hidden: true
							},
							{
								xtype: 'datefield',
								fieldLabel: '개선품 적용일',
								format: 'Y-m-d',
								name: 'CLEAR_INPUT_DATE',
								//															itemId: 'dtOrderDate',
								beforeLabelTextTpl: ['<span style="color:red;font-weight:bold" data-qtip="Required">*</span>'],
								labelAlign: 'right',
								labelSeparator: ' ',
								editable: false,
								allowBlank: false,
								//															readOnlyCls: 'fieldReadOnlyCls',
								value: new Date()
							}]
						},
						{
							xtype: 'fieldcontainer',
							layout: 'hbox',
							fieldDefaults: {
								labelWidth: 90
							},
							items: [
							{
								xtype: 'textareafield',
								name: 'BASIC_CAUSE_TXT',
								fieldLabel: '근본원인',
								labelAlign: 'right',
								labelSeparator: ' ',
								width: 800,
							}]
						},
						{
							xtype: 'fieldcontainer',
							layout: 'hbox',
							fieldDefaults: {
								labelWidth: 90
							},
							items: [
							{
								xtype: 'textareafield',
								name: 'LEAK_CAUSE_TXT',
								fieldLabel: '유출원인',
								labelAlign: 'right',
								labelSeparator: ' ',
								width: 800,
							}]
						}, ]
					},
					{
						layout: {
							type: 'vbox',
							align: 'stretch'
						},
						items: [
						{
							layout: {
								type: 'hbox',
								align: 'stretch'
							},
							margin: '0 0 3 160',
							items: [
							{
								xtype: 'button',
								itemId: 'btn_D5Add',
								text: '개선등록',
								ui: 'btnCls_other2',
							},
							{
								xtype: 'button',
								itemId: 'btn_D5Delete',
								text: '삭제',
								ui: 'btnCls_other2',
							}, ]
						},
						{
							xtype: 'fieldcontainer',
							layout: 'vbox',
							fieldDefaults: {
								labelWidth: 90
							},
							items: [
							{
								xtype: 'datefield',
								fieldLabel: '등록일시',
								readOnly: true,
								//															allowBlank: false,
								readOnlyCls: 'fieldReadOnlyCls',
								name: 'ACTION_OPTIME',
								format: 'Y-m-d H:i',
								//															itemId: 'itemid',
								labelAlign: 'right',
								labelSeparator: ' '
							},
							{
								xtype: 'textfield',
								fieldLabel: '등록자',
								readOnly: true,
								//															allowBlank: false,
								readOnlyCls: 'fieldReadOnlyCls',
								name: 'ACTION_OPMAN_NAME',
								//															itemId: 'itemid',
								labelAlign: 'right',
								labelSeparator: ' '
							},
							{
								xtype: 'textfield',
								name: 'ACTION_OPMAN',
								hidden: true
							},
							{
								xtype: 'datefield',
								fieldLabel: '변경일시',
								readOnly: true,
								//															allowBlank: false,
								readOnlyCls: 'fieldReadOnlyCls',
								name: 'ACTION_OPTIME2',
								format: 'Y-m-d H:i',
								//															itemId: 'itemid',
								labelAlign: 'right',
								labelSeparator: ' '
							},
							{
								xtype: 'textfield',
								fieldLabel: '변경자',
								readOnly: true,
								//															allowBlank: false,
								readOnlyCls: 'fieldReadOnlyCls',
								name: 'ACTION_OPMAN_NAME2',
								//															itemId: 'itemid',
								labelAlign: 'right',
								labelSeparator: ' '
							},
							{
								xtype: 'textfield',
								name: 'ACTION_OPMAN2',
								hidden: true
							}, ]
						}]
					}]
				}, ]
			},
			{
				xtype: 'panel',
				layout: {
					type: 'vbox',
					//								align: 'stretch'
				},
				height: 300,
				margin: '5 5',
				items: [
				{
					xtype: 'gridpanel',
					itemId: 'grid_01',
					title: '유출대책',
					flex: 1,
					width: 810,
					style: 'border: 1px solid #E7E7E7',
					bind: {
						store: '{gridStore_01}'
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
					}],
					tools: [
					{
						xtype: 'button',
						iconCls: 'x-fa fa-plus',
						handler: 'onAddRow'
					}],
					columns: [
					{
						xtype: 'rownumberer',
						text: 'No',
					},
					{
						xtype: 'gridcolumn',
						dataIndex: 'REMARK',
						text: '대책',
						flex: 1,
						menuDisabled: true,
						draggable: false,
						editor: {
							xtype: 'textfield'
						}
					},
					{
						xtype: 'datecolumn',
						dataIndex: 'ACTION_DATE',
						text: '적용일',
						format: 'Y-m-d',
						align: 'center',
						width: 80,
						menuDisabled: true,
						draggable: false,
						editor: {
							xtype: 'datefield',
							format: 'Y-m-d',
							editable: false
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
							iconCls: 'x-fas fa-minus-square',
							handler: 'onDeleteRow'
						}]
					}, ]
				},
				{
					xtype: 'gridpanel',
					itemId: 'grid_02',
					title: '개선대책',
					flex: 1,
					width: 810,
					margin: '5 0 0 0',
					style: 'border: 1px solid #E7E7E7',
					bind: {
						store: '{gridStore_02}'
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
					}],
					tools: [
					{
						xtype: 'button',
						iconCls: 'x-fa fa-plus',
						handler: 'onAddRow'
					}],
					columns: [
					{
						xtype: 'rownumberer',
						text: 'No',
					},
					{
						xtype: 'gridcolumn',
						dataIndex: 'REMARK',
						text: '대책',
						flex: 1,
						menuDisabled: true,
						draggable: false,
						editor: {
							xtype: 'textfield'
						}
					},
					{
						xtype: 'datecolumn',
						dataIndex: 'ACTION_DATE',
						text: '적용일',
						format: 'Y-m-d',
						align: 'center',
						width: 80,
						menuDisabled: true,
						draggable: false,
						editor: {
							xtype: 'datefield',
							format: 'Y-m-d',
							editable: false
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
							iconCls: 'x-fas fa-minus-square',
							handler: 'onDeleteRow'
						}]
					}, ]
				}, ]
			},
			{
				xtype: 'fieldset',
				style: 'border:0px',
				layout: {
					type: 'hbox',
					align: 'stretch'
				},
				margin: '5 5',
				items: [
				{
					xtype: 'fieldcontainer',
					layout: 'hbox',
					fieldDefaults: {
						labelWidth: 90
					},
					items: [
					{
						xtype: 'textareafield',
						name: 'MEASURE_LEAK_CAUSE_TXT',
						fieldLabel: '유효성확인',
						labelAlign: 'right',
						labelSeparator: ' ',
						width: 800,
					}]
				}, ]
			}]
		},
		{
			xtype: 'form',
			itemId: 'form_D8',
			minWidth: 1120,
			trackResetOnLoad: true, // form loadRecord시 초기값을 변경해줌
			layout: {
				type: 'vbox',
				align: 'stretch'
			},
			items: [
			{
				xtype: 'fieldset',
				title: '<span style="color:' + gPointColor2 + ';font-weight:bold;">승&nbsp;&nbsp;&nbsp;인 (D8)</span>',
				style: 'border:2px solid ' + gPointColor2,
				collapsible: true,
				layout: 'hbox',
				margin: '5 5',
				items: [
				{
					layout: {
						type: 'hbox',
						align: 'stretch'
					},
					items: [
					{
						layout: {
							type: 'vbox',
							align: 'stretch'
						},
						items: [
						{
							xtype: 'fieldcontainer',
							layout: 'vbox',
							fieldDefaults: {
								labelWidth: 90
							},
							items: [
							{
								xtype: 'datefield',
								fieldLabel: '승인일',
								format: 'Y-m-d',
								name: 'ACTION_CONFIRM_DATE',
								//															itemId: 'dtOrderDate',
								beforeLabelTextTpl: ['<span style="color:red;font-weight:bold" data-qtip="Required">*</span>'],
								labelAlign: 'right',
								labelSeparator: ' ',
								editable: false,
								allowBlank: false,
								//															readOnlyCls: 'fieldReadOnlyCls',
								value: new Date()
							},
							{
								xtype: 'textfield',
								fieldLabel: '승인자',
								//															readOnly: true,
								allowBlank: false,
								//															readOnlyCls: 'fieldReadOnlyCls',
								name: 'CONFIRM_CHARGE_NAME',
								//															itemId: 'itemid',
								beforeLabelTextTpl: ['<span style="color:red;font-weight:bold" data-qtip="Required">*</span>'],
								labelAlign: 'right',
								labelSeparator: ' ',
								editable: false,
								inputType:'search',
								triggers: {
									search: {
										cls: 'x-form-search-trigger',
				                        hideOnReadOnly: false,
							            handler: 'onOpenWindow'
							        }
		                        }
							},
							{
								xtype: 'textfield',
								name: 'CONFIRM_CHARGE',
								hidden: true
							}, ]
						}, ]
					},
					{
						layout: {
							type: 'vbox',
							align: 'stretch'
						},
						margin: '0 0 0 540',
						items: [
						{
							layout: {
								type: 'hbox',
								align: 'stretch'
							},
							margin: '0 0 3 160',
							items: [
							{
								xtype: 'button',
								itemId: 'btn_D8Add',
								text: '승인등록',
								ui: 'btnCls_other2',
							},
							{
								xtype: 'button',
								itemId: 'btn_D8Delete',
								text: '삭제',
								ui: 'btnCls_other2',
							}, ]
						},
						{
							xtype: 'fieldcontainer',
							layout: 'vbox',
							fieldDefaults: {
								labelWidth: 90
							},
							items: [
							{
								xtype: 'datefield',
								fieldLabel: '등록일시',
								readOnly: true,
								//															allowBlank: false,
								readOnlyCls: 'fieldReadOnlyCls',
								name: 'D8OPTIME',
								format: 'Y-m-d H:i',
								//															itemId: 'itemid',
								labelAlign: 'right',
								labelSeparator: ' '
							},
							{
								xtype: 'textfield',
								fieldLabel: '등록자',
								readOnly: true,
								//															allowBlank: false,
								readOnlyCls: 'fieldReadOnlyCls',
								name: 'D8OPMAN_NAME',
								//															itemId: 'itemid',
								labelAlign: 'right',
								labelSeparator: ' '
							},
							{
								xtype: 'textfield',
								name: 'D8OPMAN_CODE',
								hidden: true
							},
							{
								xtype: 'datefield',
								fieldLabel: '변경일시',
								readOnly: true,
								//															allowBlank: false,
								readOnlyCls: 'fieldReadOnlyCls',
								name: 'D8OPTIME2',
								format: 'Y-m-d H:i',
								//															itemId: 'itemid',
								labelAlign: 'right',
								labelSeparator: ' '
							},
							{
								xtype: 'textfield',
								fieldLabel: '변경자',
								readOnly: true,
								//															allowBlank: false,
								readOnlyCls: 'fieldReadOnlyCls',
								name: 'D8OPMAN_NAME2',
								//															itemId: 'itemid',
								labelAlign: 'right',
								labelSeparator: ' '
							},
							{
								xtype: 'textfield',
								name: 'D8OPMAN_CODE2',
								hidden: true
							}, ]
						}]
					}]
				}, ]
			}, ]
		}, ]
	}]
});
