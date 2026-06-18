Ext.define('iPlusERP.view.GW.WGW400.FrmBP115', {
	extend: 'Ext.form.Panel',
	xtype: 'FrmBP115',
	title: '공지사항 작성',

	controller: 'FrmBP115_CT',
	viewModel: {
		type: 'FrmBP115_VM',
		data: {
			MODULE_ID: 'W0000',
			FORM_ID: 'FrmBP115'
		}
	},

	dockedItems: [
		{
			xtype: 'commonToolbar2'
		}
	],

	items: [
		{
			xtype: 'container',
			flex: 1,
			padding: '10 0 0 10',
			items: [
				{
					xtype: 'fieldcontainer',
					layout: 'hbox',
					items: [
						{
							xtype: 'textfield',
							id: 'fieldValueFrmBP115_01',
							itemId: 'fieldValueFrmBP115_01',
							fieldLabel: replaceLocale('관리번호'),
							labelSeparator: '',
							readOnly: true,
							readOnlyCls: 'fieldReadOnlyCls'
						}
					]
				},
				{
					xtype: 'fieldcontainer',
					layout: 'hbox',
					items: [
						{
							xtype: 'combo',
							id: 'fieldValueFrmBP115_05',
							fieldLabel: replaceLocale('분류명'),
							afterLabelTextTpl: [
								'<span style="color:red;font-weight:bold" data-qtip="Required">*</span>'
							],
							labelSeparator: '',
							queryMode: 'local',
							displayField: 'COL_NAME',
							valueField: 'COL_SEQ',
							bind: {
								store: '{cboStore_Gubun}'
							},
							// listeners: {
							// 	select: function(cbo) {
							// 		Ext.getCmp('fieldValueFrmBP115_09').setHidden(cbo.getValue() == 2 ? false : true);
							// 	}
							// }
						},
						{
							padding: '0 25 0 0'
						},
						{
							xtype: 'textfield',
							id: 'fieldValueFrmBP115_09',
							fieldLabel: '권한설정',
							fieldStyle: 'background-color:#eee;',
							afterLabelTextTpl: [
								'<span style="color:red;font-weight:bold" data-qtip="Required">*</span>'
							],
							labelSeparator: '',
							editable: false,
							allowBlank: false,
							hidden: true,
							triggers: {
								search: {
									cls: 'x-form-search-trigger',
									handler: 'onSearch_Vd'
								}
							}
						}
					]
				},
				{
					xtype: 'fieldcontainer',
					layout: 'hbox',
					items: [
						{
							xtype: 'textfield',
							id: 'fieldValueFrmBP115_03',
							fieldLabel: replaceLocale('작성일'),
							labelSeparator: '',
							readOnly: true,
							readOnlyCls: 'fieldReadOnlyCls'
						},
						{
							padding: '0 25 0 0'
						},
						{
							xtype: 'datefield',
							id: 'fieldValueFrmBP115_04',
							fieldLabel: replaceLocale('게시종료일'),
							afterLabelTextTpl: [
								'<span style="color:red;font-weight:bold" data-qtip="Required">*</span>'
							],
							labelSeparator: '',
							value: Ext.Date.add(new Date(), Ext.Date.DAY, 7),
						}
					]
				},
				{
					xtype: 'fieldcontainer',
					layout: 'hbox',
					items: [
						{
							xtype: 'textfield',
							id: 'fieldValueFrmBP115_06',
							itemId: 'REG_MAN_NAME',
							fieldLabel: replaceLocale('작성자'),
							labelSeparator: '',
							readOnly: true,
							readOnlyCls: 'fieldReadOnlyCls',
							listeners: {
								afterrender: function () {
									this.setValue(gBaseName);
								}
							}
						},
						{
							padding: '0 25 0 0'
						},
						{
							xtype: 'textfield',
							id: 'fieldValueFrmBP115_07',
							fieldLabel: replaceLocale('작성부서'),
							labelSeparator: '',
							readOnly: true,
							readOnlyCls: 'fieldReadOnlyCls',
							listeners: {
								render: function () {
									this.setValue(gDeptName);
								}
							}
						},
						{
							padding: '0 25 0 0'
						},
						{
							xtype: 'checkboxfield',
							id: 'checkboxfieldFrmBP115_02',
							fieldLabel: replaceLocale('로그인시 팝업'),
							labelSeparator: '',
							value: false,
							listeners: {
								change: function (chkbox, newValue, oldValue, eOpts) {

								}
							}
						},
						{
							xtype: 'checkboxfield',
							itemId: 'cbf_TV',
							fieldLabel: replaceLocale('TV현황판 알림'),
							labelStyle: 'color:#008000;',
							labelSeparator: '',
							margin: '0 10 0 0',
							value: false,
							hidden: true
						},
						{
							xtype: 'checkboxfield',
							itemId: 'cbf_Notice',
							fieldLabel: replaceLocale('긴급공지'),
							labelStyle: 'color:#008000;',
							labelSeparator: '',
							value: false,
							hidden: true
						}
					]
				},
				{
					xtype: 'fieldcontainer',
					layout: 'hbox',
					items: [
						{
							xtype: 'textfield',
							id: 'fieldValueFrmBP115_08',
							fieldLabel: replaceLocale('제목'),
							afterLabelTextTpl: [
								'<span style="color:red;font-weight:bold" data-qtip="Required">*</span>'
							],
							labelSeparator: '',
							width: 575,
							allowBlank: false
						},
						{
							xtype: 'button',
							itemId: 'onOtherSave',
							text: replaceLocale('다른 이름으로 저장'),
							id: 'btn_CmdReSave_FrmBP115',
							margin: '0 5',
							// iconCls: 'x-fas fa-copy',
							// hidden: true,
							ui: 'btnCls_other2',
							handler: 'onCmdReSave'
						},
						{
							xtype: 'button',
							itemId: 'btn_Mode',
							text: replaceLocale('뷰모드전환'),
							// margin: '0 5',
							enableToggle: true,
							ui: 'btnCls_other2',
							handler: 'onchange_Mode'
						}
					]
				}
			]
		},
		{
			xtype: 'container',
			flex: 1,
			layout: 'hbox',
			scrollable: true,
			items: [
				{
					xtype: 'panel',
					title: replaceLocale('내용'),
					itemId: 'panel_Content',
					margin: '0 5 0 0',
					bodyCls: 'editorCls',
					bodyPadding: 5,
					width: 900,
					height: 820,
					scrollable: true,
					hidden: true
				},
				{
					xtype: 'component',
					itemId: 'panel_Content2',
					html: [
						'<div id="editorFrmBP115"></div>'
					],
					margin: '0 5 0 0',
					listeners: {
						render: function () {

							let locale = window.localStorage.getItem('lang').substring(0, 2);
							if (locale == 'zh') {
								locale = 'zh_cn';
							}

							editorFrmBP115 = new FroalaEditor('#editorFrmBP115', {
								key: Ext.manifest.froalaKey,
								attribution: false,
								charCounterCount: false,
								// placeholderText: '소개를 입력하세요.',
								width: 900,
								height: 820,

								fontFamily: {
									'맑은 고딕': '맑은 고딕',
									'돋움': '돋움',
									'굴림': '굴림',
									'바탕': '바탕',
									'궁서': '궁서',
									'Arial,Helvetica,sans-serif': 'Arial',
									'Georgia,serif': 'Georgia',
									'Impact,Charcoal,sans-serif': 'Impact',
									'Tahoma,Geneva,sans-serif': 'Tahoma',
									"'Times New Roman',Times,serif": 'Times New Roman',
									'Verdana,Geneva,sans-serif': 'Verdana'
								},

								fontFamilySelection: true,
								fontSizeSelection: true,

								language: locale,

								linkAlwaysBlank: true,

								toolbarButtons: {
									// Key represents the more button from the toolbar.
									moreText: {
										// List of buttons used in the  group.
										buttons: [
											'bold',
											'italic',
											'underline',
											'fontFamily',
											'fontSize',
											'textColor',
											'strikeThrough',
											'backgroundColor',
											'inlineClass',
											'inlineStyle',
											'clearFormatting',
										],

										// Alignment of the group in the toolbar.
										align: 'left',

										// By default, 3 buttons are shown in the main toolbar. The rest of them are available when using the more button.
										buttonsVisible: 3,
									},

									moreParagraph: {
										buttons: [
											'alignLeft',
											'alignCenter',
											'formatOLSimple',
											'alignRight',
											'alignJustify',
											'formatOL',
											'formatUL',
											'paragraphFormat',
											'paragraphStyle',
											'lineHeight',
											'outdent',
											'indent',
											'quote',
										],
										align: 'left',
										buttonsVisible: 3,
									},

									moreRich: {
										buttons: [
											'insertImage',
											'insertTable',
											'insertLink',
											'emoticons',
											'fontAwesome',
											'specialCharacters',
											'embedly',
											'insertHR',
										],
										align: 'left',
										buttonsVisible: 2,
									},

									moreMisc: {
										buttons: ['undo', 'redo', 'html', 'help'],
										align: 'right',
										buttonsVisible: 2,
									},
								},

								imageDefaultWidth: 0,
								imageDefaultAlign: 'left',
								imageAddNewLine: true,

								imageUploadURL: Ext.manifest.api_url + '/com/froala/examples/servlets/UploadImage',
								imageUploadParams: { returnUrl: Ext.manifest.froalaUrl + 'froalaImage/', gubunCode: '01' },
								imageAllowedTypes: ['jpeg', 'jpg', 'png'],
								imageMaxSize: 2 * 1024 * 1024,

								fileUpload: false,
								fileUploadURL: Ext.manifest.api_url + '/com/froala/examples/servlets/UploadFile',
								fileUploadParams: { returnUrl: Ext.manifest.froalaUrl + 'froalaFile/', gubunCode: '02' },
								fileUploadMethod: 'POST',
								fileMaxSize: 20 * 1024 * 1024,
								fileAllowedTypes: []
							})
						}
					}
				},
				{
					xtype: 'gridpanel',
					id: 'gridFrmBP115_04',
					itemId: 'ATTACH_GRID',
					title: replaceLocale('첨부파일'),
					width: 500,
					bind: {
						store: '{store_02}'
					},
					columns: [
						{
							xtype: 'rownumberer'
						},
						{
							text: replaceLocale('파일명'),
							flex: 1,
							dataIndex: 'DOCU_NAME',
							renderer: function (value, meta, record) {
								var FILE_EXT = record.get('FILE_EXT');
								if (FILE_EXT == 'pdf') {
									value = '<i class="far fa-file-pdf" style="font-size:15px;"></i> ' + value;
								} else if (FILE_EXT == 'xlsx' || FILE_EXT == 'xls') {
									value = '<i class="far fa-file-excel" style="font-size:15px;"></i> ' + value;
								} else if (FILE_EXT == 'zip') {
									value = '<i class="far fa-file-archive" style="font-size:15px;"></i> ' + value;
								} else if (FILE_EXT == 'docx' || FILE_EXT == 'doc') {
									value = '<i class="far fa-file-word" style="font-size:15px;"></i> ' + value;
								} else if (FILE_EXT == 'pptx' || FILE_EXT == 'ppt') {
									value = '<i class="far fa-file-powerpoint" style="font-size:15px;"></i> ' + value;
								} else if (FILE_EXT == 'txt') {
									value = '<i class="far fa-file-text" style="font-size:15px;"></i> ' + value;
								} else if (FILE_EXT == 'jpg' || FILE_EXT == 'jpeg' || FILE_EXT == 'png' || FILE_EXT == 'bmp' || FILE_EXT == 'gif') {
									value = '<i class="far fa-file-image" style="font-size:15px;"></i> ' + value;
								} else {
									value = '<i class="far fa-file" style="font-size:15px;"></i> ' + value;
								}

								if (Number(record.get('FILE_SIZE')) > 0) {
									value = value + ' (' + number_with_delimiter(number_to_human_size(Number(record.get('FILE_SIZE')))) + ')';
								}

								return '<div class="docuLink_css">' + value + '</div>';
							}
						},
						{
							text: replaceLocale('등록자'),
							align: 'center',
							dataIndex: 'BASE_NAME'
						},
						{
							text: replaceLocale('등록일'),
							align: 'center',
							dataIndex: 'OPTIME',
							renderer: function (value) {
								if (value.replace(/\s/g, "") != "") {
									value = value.substring(0, 4) + '-' + value.substring(4, 6) + '-' + value.substring(6, 8);
								}
								return value;
							}
						}
					],
					tools: [
						{
							xtype: 'button',
							text: replaceLocale('파일선택'),
							listeners: {
								click: 'onClick_filefield'
							}
						},
						{
							// DOCU_CODE
							xtype: 'textfield',
							id: 'hiddenValueFrmBP115_06',
							hidden: true
						}
					]
				},
				{
					xtype: 'form',
					itemId: 'formFile',
					hidden: true,
					items: [
						{
							xtype: 'filefield',
							id: 'filefieldFrmBP115_01',
							name: 'uploadFile',
							buttonText: replaceLocale('파일선택'),
							width: 70,
							buttonOnly: true,
							hideLabel: true,
							listeners: {
								afterrender: 'uploadAfterrender',
								change: 'uploadChange'
							}
						}
					]
				}
			]
		}
	]
});