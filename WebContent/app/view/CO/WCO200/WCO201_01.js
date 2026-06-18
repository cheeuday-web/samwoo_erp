Ext.define('iPlusERP.view.CO.WCO200.WCO201_01', {
	extend: 'Ext.Panel',
    xtype: 'WCO201_01',
    title: '파트너정보 상세',

    controller: 'WCO201_01',
	
    viewModel: {
		type: 'WCO201_01',
		 data: {
	            MODULE_ID: 'B0000',
	            FORM_ID: 'WCO201_01'
	        }
    },
    
    layout: {
        type: 'vbox',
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
		               xtype: 'component',
		               itemId: 'cp_Depth'
	            },
				'->',
				{
                    xtype: 'button',
                    itemId: 'btn_Save',
                    margin: '0 3 0 0',
                    text: replaceLocale('저장'),
                    iconCls: 'x-fas fa-save',
                    ui: 'default-small',
                    listeners: {
						click: 'onSave'
					}
                },
                {
					xtype: 'closeButton',
				}
			]
		}
	],
            
    items: [
        {
            xtype: 'form',
            itemId: 'form_01',
            ui: 'light',
            items: [
                {
                    xtype: 'fieldset',
                    title: replaceLocale('파트너정보'),
                    layout: {
                        type: 'hbox',
                        align: 'stretch'
                    },
                    defaults: {
                        xtype: 'fieldcontainer',
                        flex: 1,
                        fieldDefaults: {
                            labelSeparator: ''
                        }
                    },
                    items: [
                        {
                            itemId: 'fcItems1',
                            items: [
                                {
                                    xtype: 'textfield',
                                    name: 'VD_CD',
                                    fieldLabel: replaceLocale('파트너코드'),
                                    width: '60%',
                                    labelWidth: 120,
                                    readOnly: true,
                                    readOnlyCls: 'fieldReadOnlyCls',                                    
                                },
                                {
									xtype: 'textfield',
									name: 'VD_SN',
									hidden: true
								},
                                {
                                    xtype: 'textfield',
                                    name: 'VD_NM_LOC',
                                    fieldLabel: replaceLocale('파트너명'),
                                    width: '60%',
                                    labelWidth: 120,
                            		readOnly: true,
                                    readOnlyCls: 'fieldReadOnlyCls',
                                },
                                {
                                    xtype: 'textfield',
                                    name: 'PHONE_NO',
                                    fieldLabel: replaceLocale('전화번호'),
                                    width: '60%',
                                    labelWidth: 120,
                            		readOnly: true,
                                    readOnlyCls: 'fieldReadOnlyCls',
                                    listeners: {
                                        render: function (field) {
                                            field.setHidden(gUsrCls == 'S' ? true : false);
                                        }
                                    }
                                },
                                {
                                    xtype: 'textfield',
                                    name: 'FAX_NO',
                                    fieldLabel: replaceLocale('FAX번호'),
                                    width: '60%',
                                    labelWidth: 120,                                    
                                    readOnly: true,
                                    readOnlyCls: 'fieldReadOnlyCls',                                    
                                },
                                {
                                    xtype: 'textfield',
                                    name: 'CATE_CD1',
                                    fieldLabel: replaceLocale('파트너분류1'),
                                    hidden : true,                                                                
                                },
                                {
                                    xtype: 'textfield',
                                    name: 'CATE_CD2',
                                    fieldLabel: replaceLocale('파트너분류2'),
                                    hidden : true,
                                },
                                {
                                    xtype: 'textfield',
                                    name: 'CATE_CD3',
                                    fieldLabel:replaceLocale('파트너분류3'),
                                    hidden : true,       
                                },
                                {
                                    xtype: 'textfield',
                                    name: 'CATE_CD4',
                                    fieldLabel: replaceLocale('파트너분류4'),
                                    hidden : true,       
                                },
                                {
                                    xtype: 'textfield',
                                    name: 'CATE_NM',
                                    itemId: 'tf_CATE_NM',
                                    width:'60%',
                                    fieldLabel:replaceLocale('파트너분류명'),
                                    labelWidth: 120,
                                    editable: false,
                                    triggers: {
										search: {
											cls: 'x-form-search-trigger',
											handler: 'onOpenWindow'
										}
									},
                                },
                                {
									xtype: 'fieldcontainer',
									fieldLabel: replaceLocale('블랙리스트지정여부'),
									combineErrors: true,
									labelWidth: 110,
									msgTarget: 'side',
									layout: 'hbox',
									defaults: {
										flex: 1,
										hideLabel: true,
										margin: '0 5 0 0'
									},
									items: [
										{
											xtype: 'checkboxfield',											
											margin: '0 10 0 10',
											name: 'BLAK_LIST_YN',
											itemId : 'chk_BlackValue',
										},
										{
											xtype: 'datefield',
											width: 145,
											name: 'BLAK_LIST_DT',
											itemId : 'tf_BlackDT',
											readOnly: true,
			                                readOnlyCls: 'fieldReadOnlyCls', 
			                                value: new Date()
										},
									]
								},
                                {
                                    xtype: 'textareafield',
                                    name: 'BLAK_LIST_REM',
                                    itemId : 'tf_BlackVREM',
                                    fieldLabel: replaceLocale('블랙리스트지정사유'),
                                    width: '95%',
                                    height: '50px',
                                    labelWidth: 120,
                                    readOnly: true,
                                    readOnlyCls: 'fieldReadOnlyCls', 
                                },
                                {
									xtype: 'fieldcontainer',
									fieldLabel: replaceLocale('할인등급지정일자'),
									combineErrors: true,
									labelWidth: 120,
									msgTarget: 'side',
									layout: 'hbox',
									defaults: {
										flex: 1,
										hideLabel: true,
										margin: '0 5 0 0'
									},
									items: [
										{
											xtype: 'datefield',											
											name: 'DISC_CLS_SD',
											itemId: 'RPT_FORM_DATE',
											value: Ext.Date.add(new Date(),Ext.Date.DAY, -7)
										},
										{
											xtype: 'datefield',
											padding: '0 0 0 10',
											name: 'DISC_CLS_ED',
											value: new Date()
										},
									]
                                },
                                {
									xtype: 'fieldcontainer',
									fieldLabel: replaceLocale('RMA단가 마스터'),	
									inputType: 'search',
									labelWidth: 120,
									combineErrors: true,
									msgTarget: 'side',
									layout: 'hbox',
									defaults: {
										flex: 1,
										hideLabel: true
									},
									items: [
										{
											xtype: 'textfield',
											itemId: 'tf_RmaPrice',
											name : 'RMA_PRICE_CHECK',
											fieldLabel: replaceLocale('RMA단가 마스터'),
											labelWidth: 140,
											editable: false,
											triggers: {
												search: {
													cls: 'x-form-search-trigger',
													handler: 'onOpenWindow'
												}
											},
											listeners: {
												keyup: 'onKeyUp_PriceCD'
											}
										},
										{
											xtype: 'displayfield',	
											margin: '0 0 -4 5',
											fieldStyle: 'color:red;',
                                            value: '<i class="fas fa-info-circle"></i> 돋보기 클릭 설정하세요.'
										},
                                        {
                                            xtype: 'textfield',
                                            name: 'RMA_PRICE_CD',
                                            hidden: true
                                        },
										{
											xtype: 'displayfield',	
											name: 'RMA_PRICE_NM',
											fieldStyle: 'font-weight:bold;',
                                            hidden: true
										}
									]
								      						
                                },
                                {
                                    xtype: 'combo',
                                    name: 'PART_DISC_CLS',
                                    fieldLabel: replaceLocale('부품할인등급'),
                                    labelWidth: 120,
                                    queryMode: 'local',
                                    displayField: 'CODE_NAME',
									valueField: 'CODE_ID',
                                    hidden: true,
									bind: {
										store: '{cboStore_V003}'
									},
                                },
                                {
                                    xtype: 'combo',
                                    name: 'RMA_DISC_CLS',
                                    fieldLabel: replaceLocale('RMA할인등급'),
                                    labelWidth: 120,
                                    queryMode: 'local',
                                    displayField: 'CODE_NAME',
									valueField: 'CODE_ID',
                                    hidden: true,
									bind: {
										store: '{cboStore_V079}'
									},
                                },
                                {
                                    xtype: 'combo',
                                    name: 'TRANS_PAY_CD',
                                    fieldLabel: replaceLocale('택배요금코드'),
                                    labelWidth: 120,
                                    queryMode: 'local',
                                    displayField: 'CODE_NAME',
									valueField: 'CODE_ID',
									bind: {
										store: '{cboStore_V020}'
									},
                                },
                                {
                                    xtype: 'combo',
                                    name: 'CENTER_YN',
                                    fieldLabel: replaceLocale('수리센터여부'),
                                    labelWidth: 120,
                                    queryMode: 'local',
                                    displayField: 'CODE_NAME',
									valueField: 'CODE_ID',
									bind: {
										store: '{cboStore_V005}'
									},
                                },
                                {
        							xtype: 'fieldcontainer',
        							items: [
        								{
        									xtype: 'fieldcontainer',
        									fieldLabel: replaceLocale('운송수단'),
        									labelWidth: 120,
        									combineErrors: true,
        									msgTarget: 'side',
        									layout: 'hbox',
        									defaults: {
        										flex: 1,
        										hideLabel: true,
        										margin: '0 5 0 0'
        									},
        									items: [
        										{
        											xtype: 'combo',        											
        											name : 'TRNS_TYPE_CD',
        											fieldLabel: replaceLocale('운송수단'),
        											labelWidth: 120,
        											margin: '0 5 0 0',
        											queryMode: 'local',
        											displayField: 'CODE_NAME',
        											valueField: 'CODE_ID',
        											bind: {
        												store: '{cboStore_V040}'
        											},
        										},
        										{
        											xtype: 'combo',
        											name: 'TRNS_TYPE_CD2',
        											queryMode: 'local',
        											displayField: 'CODE_NAME',
        											valueField: 'CODE_ID',
        											bind: {
        												store: '{cboStore_V041}'
        											},
        										}
        									]
        								},
        							]        						
                                },
                                {
                                    xtype: 'combo',
                                    name:'PYMT_TERM_CD',
                                    margin: '-5 5 5 0',
                                    labelWidth: 120,
                                    fieldLabel: replaceLocale('수금조건'),
                            		readOnly: true,
                                    readOnlyCls: 'fieldReadOnlyCls',
                                    queryMode: 'local',
									displayField: 'CODE_NAME',
									valueField: 'CODE_ID',
                                    bind: {
										store: '{cboStore_V042}'
									},                                
                                },
                                {
                                    xtype: 'textfield',
                                    name: 'ATT_NO',
                                    fieldLabel: replaceLocale('첨부번호'),
                                    labelWidth: 120, 
                                    hidden: true
                                },
                                {
                                    xtype: 'textareafield',
                                    name: 'REM',
                                    fieldLabel: replaceLocale('비고'),
                                    width: '95%',
                                    height: '50px',
                                    labelWidth: 120, 
                                },
                                {
                                	xtype: 'form',
                                	itemId: 'formFile',
                                	items: [
                                		{	
		        							xtype: 'grid',
		        							itemId: 'grid_File',
		        							title: replaceLocale('첨부파일'),
		        							iconCls: 'x-fas fa-grip-lines-vertical',
		        							ui: 'light',
		        							height: 200,
		        							width: 450,
		        							bind: '{gridStore_01}',
		        							columns: [
		        								{ 
	                             					xtype: 'actioncolumn',
	                             		            text: replaceLocale('삭제'),
	                             					align: 'center',
	                                                items: [
	                                                 	{
	                                                 		iconCls: 'x-fas fa-minus-square',
	                             	                        handler: 'onRowRemove'
	                                                 	}
	                                                 ]
	                             				},
		        								{
		        									text: replaceLocale('파일명'),
		        									width: 300,
		        									dataIndex: 'DOCU_NAME',
		        									renderer: function(value, meta, record) {
		        										var FILE_EXT = record.get('FILE_EXT');
														if (FILE_EXT == 'pdf') {
															value = '<i class="far fa-file-pdf" style="font-size:14px;"></i> ' + value;
														} else if (FILE_EXT == 'xlsx' || FILE_EXT == 'xls') {
															value = '<i class="far fa-file-excel" style="font-size:14px;"></i> ' + value;
														} else if (FILE_EXT == 'zip') {
															value = '<i class="far fa-file-archive" style="font-size:14px;"></i> ' + value;
														} else if (FILE_EXT == 'docx' || FILE_EXT == 'doc') {
															value = '<i class="far fa-file-word" style="font-size:14px;"></i> ' + value;
														} else if (FILE_EXT == 'pptx' || FILE_EXT == 'ppt') {
															value = '<i class="far fa-file-powerpoint" style="font-size:14px;"></i> ' + value;
														} else if (FILE_EXT == 'txt') {
															value = '<i class="far fa-file-alt" style="font-size:14px;"></i> ' + value;
														} else if (FILE_EXT == 'jpg' || FILE_EXT == 'jpeg' || FILE_EXT == 'png' || FILE_EXT == 'bmp' || FILE_EXT == 'gif') {
															value = '<i class="far fa-file-image" style="font-size:14px;"></i> ' + value;
														} else {
															value = '<i class="far fa-file" style="font-size:14px;"></i> ' + value;
														}
		        										
		        										if (Number(record.get('FILE_SIZE')) > 0) {
		        											value = value + ' (' + number_with_delimiter(number_to_human_size(Number(record.get('FILE_SIZE')))) + ')';
		        										}
		        										
		        										return '<div class="docuLink_css">' + value + '</div>';
		        									}
		        								},
		        								{
		        									xtype:'numbercolumn',
		        									format: '0,000',
		        									text: replaceLocale('신청자명'),
		        									align: 'end',
		        									width: 80,
		        									dataIndex: 'FILE_SIZE',
		        								}
		        							]        		        						
										}
                                	]
                                },
                            ]
                        },
                        {
                            itemId: 'fcItems2',
                            items: [
                                {
                                    xtype: 'combo',
                                    name: 'AREA_USR_ID',
                                    labelWidth: 130,
                                    fieldLabel: replaceLocale('지역담당자'),
                                    queryMode: 'local',
                                    displayField: 'CODE_NAME',
									valueField: 'CODE_ID',
									bind: {
										store: '{cboStore_V001}'
									},
                                },
                                {
                                    xtype: 'textfield',
                                    name: 'WT_NM',
                                    labelWidth: 130,
                                    fieldLabel: replaceLocale('대표자'),
                                    name: 'REP_NM_LOC',
                            		readOnly: true,
                                    readOnlyCls: 'fieldReadOnlyCls',
                                    listeners: {
                                        render: function (field) {
                                            field.setHidden(gUsrCls == 'S' ? true : false);
                                        }
                                    }
                                },
                                {
                                    xtype: 'textfield',
                                    name: 'EMAIL',
                                    labelWidth: 130,
                                    fieldLabel :replaceLocale('이메일'),
                            		readOnly: true,                            		
                                    readOnlyCls: 'fieldReadOnlyCls',
                                },
                                {
                                    xtype: 'textfield',
                                    name: 'BIZ_REG_NO',
                                    labelWidth: 130,
                                    fieldLabel: replaceLocale('사업자번호'),
                            		readOnly: true,                            		
                                    readOnlyCls: 'fieldReadOnlyCls',
                                },
                                {
                                    xtype: 'textfield',
                                    name: 'CURRENCY',
                                    labelWidth: 130,
                                    fieldLabel: replaceLocale('기본통화'),
                            		readOnly: true,                            		
                                    readOnlyCls: 'fieldReadOnlyCls',
                                },
                                {
                                    xtype: 'combo',
                                    name: 'NAT_CD',
                                    labelWidth: 130,
                                    fieldLabel: replaceLocale('국가'),                            		
                            		readOnly: true,
                                    readOnlyCls: 'fieldReadOnlyCls',
                                    queryMode: 'local',
									displayField: 'CODE_NAME',
									valueField: 'CODE_ID',
                                    bind: {
										store: '{cboStore_C001}'
									},
                                },    
                                {
									xtype: 'fieldcontainer',
									fieldLabel: replaceLocale('판매단가 마스터'),			
									labelWidth: 130,
									inputType: 'search',
									combineErrors: true,
									msgTarget: 'side',
									layout: 'hbox',
									margin : '100 0 0 0',
									defaults: {
										flex: 1,
										hideLabel: true,
									},
									items: [
										{
											xtype: 'textfield',
											itemId: 'tf_Price',
											name : 'PRICE_CHECK',	
											fieldLabel: replaceLocale('판매단가 마스터'),
											labelWidth: 140,    
											editable: false,
											triggers: {
												search: {
													cls: 'x-form-search-trigger',
													handler: 'onOpenWindow'
												}
											},
											listeners: {
												keyup: 'onKeyUp_PriceCD'
											}
										},
										{
											xtype: 'displayfield',	
											margin: '0 0 -4 5',
											fieldStyle: 'color:red;',
                                            value: '<i class="fas fa-info-circle"></i> 돋보기 클릭 설정하세요.'
										},
                                        {
                                            xtype: 'textfield',
                                            name: 'PRICE_CD',
                                            hidden: true
                                        },
										{
											xtype: 'displayfield',	
											name: 'PRICE_NM',
											// margin: '0 0 -4 5',
											fieldStyle: 'font-weight:bold;',
                                            hidden: true
										}
									]
                                },
                                {
                                    xtype: 'combo',
                                    name: 'ACCY_DISC_CLS',
                                    labelWidth: 130,
                                    fieldLabel: replaceLocale('악세사리할인등급'),
                                    queryMode: 'local',
									displayField: 'CODE_NAME',
									valueField: 'CODE_ID',
                                    hidden: true,
                                    bind: {
										store: '{cboStore_V004}'
									},
                                },
                                {
                                    xtype: 'combo',
                                    margin : '5 0 0 0',
                                    name: 'RECV_CD',
                                    labelWidth: 130,
                                    fieldLabel: replaceLocale('접수구분'),
                                    queryMode: 'local',
									displayField: 'CODE_NAME',
									valueField: 'CODE_ID',
                                    bind: {
										store: '{cboStore_V018}'
									},
                                },
                                {
                                    xtype: 'combo',
                                    margin : '5 0 0 0',
                                    name : 'PAY_CD',
                                    labelWidth: 130,
                                    fieldLabel: replaceLocale('결제여부'),
                                    queryMode: 'local',
									displayField: 'CODE_NAME',
									valueField: 'CODE_ID',
                                    bind: {
										store: '{cboStore_V031}'
									},
                                },
                                {
                                    xtype: 'textfield',
                                    margin : '30 0 0 0',
                                    name: 'TRNS_TYPE_REM',
                                    labelWidth: 130,
                                    fieldLabel:replaceLocale('Courier Account No.'),
                                },
                                {
                                    xtype: 'combo',
                                    name: 'SURI_CUSTOMER',
                                    margin : '5 0 0 0',
                                    labelWidth: 130,
                                    fieldLabel: replaceLocale('수리업체'),
                                    queryMode: 'local',
									displayField: 'RC_NAME',
                                    valueField: 'RC_CODE',
                                    editable: true,
                                    bind: {
										store: '{cboStore_SuriCustomer}'
									},
                                },
                            ]
                        }
                    ]
                },
                {
                    xtype: 'fieldset',
                    title: 'Delivery to',
                    collapsible: true,
                    layout: {
                        type: 'hbox',
                        align: 'stretch'
                    },
                    defaults: {
                        xtype: 'fieldcontainer',
                        flex: 1,
                        fieldDefaults: {
                            labelSeparator: ''
                        }
                    },
                    items: [
                        {
                            items: [
                                {
                                    xtype: 'fieldcontainer',
                                    layout: 'hbox',
                                    items: [
                                        {
                                            xtype: 'textfield',
                                            name: 'DLVR_VD_NM',
                                            width: 520,
                                            fieldLabel: replaceLocale('회사명'),                                            
                                            labelWidth: 120,
                                            margin: '0 5 0 0',
                                        }
                                    ]
                                },
                                {
                                    xtype: 'textfield',
                                    name: 'DLVR_CITY_LOC',
                                    fieldLabel: replaceLocale('상세주소'),  
                                    width: '65%',
                                    labelWidth: 120,
                                },
                                {
                                    xtype: 'textfield',
                                    name: 'DLVR_DTL_ADDR_1_LOC',
                                    fieldLabel: replaceLocale('번지/호수'),
                                    width: '65%',
                                    labelWidth: 120,
                                    hidden :true,
                                },
                                {
                                    xtype: 'textfield',
                                    name: 'DLVR_DTL_ADDR_2_LOC',
                                    fieldLabel: replaceLocale('번지/호수'),
                                    width: '65%',
                                    labelWidth: 120,
                                },
                                {
                                    xtype: 'textfield',
                                    name: 'DLVR_DTL_ADDR_3_LOC',
                                    fieldLabel: replaceLocale('주소3'),
                                    width: '65%',
                                    labelWidth: 120,                           
                                },
                                {
                                    xtype: 'textfield',
                                    name: 'DLVR_DTL_ADDR_4_LOC',
                                    fieldLabel: replaceLocale('주소4'),
                                    width: '65%',
                                    labelWidth: 120,
                                },
                                {
                                    xtype: 'textfield',
                                    name: 'DLVR_DTL_ADDR_5_LOC',
                                    fieldLabel: replaceLocale('주소5'),
                                    width: '65%',
                                    labelWidth: 120,
                                },
                                {
                                    xtype: 'combo',
                                    name: 'DLVR_NAT_CD',
                                    itemId: 'cbo_DLVR_NAT_CD',
                                    fieldLabel: replaceLocale('국가'),
                                    labelWidth: 120,
                                    queryMode: 'local',
									displayField: 'CODE_NAME',
									valueField: 'CODE_ID',
                                    bind: {
										store: '{cboStore_C001}'
									},
                                },
                                {
                                    xtype: 'textfield',
                                    name: 'DLVR_POST_NO',
                                    fieldLabel: replaceLocale('우편번호'),
                                    labelWidth: 120,
                                },
                                {
                                    xtype: 'textfield',
                                    name: 'DLVR_HP_NO',
                                    fieldLabel: replaceLocale('핸드폰'),
                                    labelWidth: 120,
                                },
                                {
                                    xtype: 'textfield',
                                    name: 'VD_STS',
                                    fieldLabel: replaceLocale('협력사상태'),
                                    hidden: true,
                                },
                            ]
                        },
                        {
                            items: [
                                {
                                    xtype: 'textfield',
                                    name: 'DLVR_RECV_NM',
                                    labelWidth: 130,
                                    width: '65%',
                                    fieldLabel: replaceLocale('이름'),
                                },
                                {
                                    xtype: 'textfield',
                                    name: 'DLVR_VD_NM3',
                                    labelWidth: 130,
                                    width: '65%',
                                    fieldLabel: replaceLocale('이름2'),
                                },
                                {
                                    xtype: 'textfield',
                                    name: 'DLVR_VD_NM4',
                                    labelWidth: 130,
                                    width: '65%',
                                    fieldLabel :replaceLocale('이름3'),
                                },                            
                                {
                                    xtype: 'combo',
                                    name: 'DLVR_LOC_CD',
                                    itemId: 'cbo_DLVR_LOC_CD',
                                    labelWidth: 130,
                                    margin : '90 0 0 0',
                                    fieldLabel: replaceLocale('지역'),
                                    queryMode: 'local',
                                    displayField: 'CODE_NAME',
									valueField: 'CODE_ID',
                                    bind: {
										store: '{cboStore_KR}'
									},
                                },
                                {
                                    xtype: 'textfield',
                                    name: 'DLVR_PHONE_NO',
                                    margin : '5 0 0 0',
                                    labelWidth: 130,
                                    fieldLabel: replaceLocale('전화번호'),
                                },
                                {
                                    xtype: 'textfield',
                                    margin : '5 0 0 0',
                                    name: 'DLVR_EMAIL',
                                    labelWidth: 130,
                                    fieldLabel: replaceLocale('이메일'),
                                },
                            ]
                        }
                    ]                
                },
                {	
					xtype: 'grid',
					itemId: 'grid_Partner',
					title: replaceLocale('파트너 담당자'),
					iconCls: 'x-fas fa-grip-lines-vertical',
					ui: 'light',
					bind: '{gridStore_03}',
					plugins: [{
        				ptype: 'cellediting',
        				clicksToEdit: 1
        			}],
					height: 200,
					ui: 'light',
					tools: [
						{
							xtype: 'button',
							text: replaceLocale('추가'),
							itemId: 'onBtnNew',
							iconCls :'x-fas fa-plus',
							ui: 'default-small'
						}
					],
					columns: [
						{
							xtype: 'rownumberer'
						},
						{
							xtype: 'actioncolumn',
							text: replaceLocale('삭제'),
							editor: null,
							items: [
								{
									iconCls: 'x-fas fa-minus-square',
									handler: 'onRemove_User'
								}
							]
						},
						{
							xtype: 'gridcolumn',
							text: replaceLocale('담당자명'),									
							dataIndex: 'USR_NM',
							width: 150,
							editor: {
								xtype: 'textfield'
							}
						},
						{
							xtype: 'gridcolumn',
							text: replaceLocale('이메일'),
							width: 120,
							dataIndex: 'EMAIL',
							editor: {
								xtype: 'textfield'
							}
						},
						{
							xtype: 'gridcolumn',
							text: replaceLocale('전화번호'),
							width: 120,
							dataIndex: 'PHONE_NO',
							editor: {
								xtype: 'textfield'
							}
						},
						{
							xtype: 'gridcolumn',
							text: replaceLocale('핸드폰번호'),
							width: 120,
							dataIndex: 'HP_NO',
							editor: {
								xtype: 'textfield'
							}
						},
						{
							xtype: 'checkcolumn',
							text: replaceLocale('사용여부'),
							width: 80,
							dataIndex: 'USE_YN',
							editor: null
						},
						{
							xtype: 'checkcolumn',
							text: replaceLocale('주사용자'),
							width: 80,
							dataIndex: 'MAIN_USE_YN',
							editor: null
						},
						{
                            xtype: 'gridcolumn',
                            style: 'text-align:center;',
                            width: 300,
                            dataIndex: 'REM',
                            text: replaceLocale('비고'),
        					editor: {
        						xtype: 'textfield',
        					}
						}
					]
				}
            ]
        },
    ]
});