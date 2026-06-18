/***************************************************************************
 * 프로그램명 : 생산관리 > 기초정보 > 제품별 공정 현황
 * 파  일  명 : WPR113
 * 작  성  자 : 박우재
 * 작  성  일 : 2023.09.13
 * 테  이  블 : 	
 * 참조 테이블: 
 * 
 * 설      명 : 제품별 공정 현황 view
 ***************************************************************************/
Ext.define('iPlusERP.view.PR.WPR110.WPR113', {
    extend: 'Ext.panel.Panel',
    xtype: 'WPR113',

    controller: 'WPR113',
    viewModel: {
        type: 'WPR113'
    },

    layout: {
        type: 'vbox',
        align: 'stretch',
    },

    dockedItems: [
        {
            xtype: 'commonToolbar2',
        }
    ],
    tbar: [
    	{
			xtype: 'fieldset',
			title: replaceLocale('상세검색'),
            flex: 1,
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
					items: [
						{
							xtype: 'fieldcontainer',
							layout: 'hbox',
							defaults: {
								flex: 1,
								margin: '0 5 0 0'
							},
							items: [
								{
									xtype: 'button',
									ytype: true,
									text: '검색어',
									iconAlign: 'right',
									// iconCls: 'x-fa fa-caret-down',
									ui: 'btnCls_other3',
									menu: {
										plain: true,
										defaults: {
											padding: '5 0 0 0'
										},
										items: [
											{
												xtype: 'textfield',
												itemId: 'txtMaterialCode',
												emptyText: '품목코드검색',
												autoEl: {
													'data-qtip': "품목코드검색"
												},
												enableKeyEvents: true
											},
											{
												xtype: 'textfield',
												itemId: 'txtMaterialName',
												emptyText: '품목명검색',
												autoEl: {
													'data-qtip': "품목명검색"
												},
												enableKeyEvents: true
											},
											{
												xtype: 'textfield',
												itemId: 'txtMaterialSpec',
												emptyText: '규격검색',
												autoEl: {
													'data-qtip': "규격검색"
												},
												enableKeyEvents: true
											},
											{
												xtype: 'textfield',
												itemId: 'txtManuFactory',
												emptyText: '제조사검색',
												autoEl: {
													'data-qtip': "제조사검색"
												},
												enableKeyEvents: true
											},
											{
												xtype: 'textfield',
												itemId: 'txtPartNo',
												emptyText: 'Part No검색',
												autoEl: {
													'data-qtip': "Part No검색"
												},
												enableKeyEvents: true
											},
											{
												xtype: 'textfield',
												itemId: 'txtDrawingNo',
												emptyText: '도면번호검색',
												autoEl: {
													'data-qtip': "도면번호검색"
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
									//ytype: true,
									menu: {
										plain: true,
										defaults: {
											padding: '5 0 0 0'
										},
										items: [
											{
												xtype: 'combobox',
												itemId: 'cbo_Factory',
												emptyText: '사업장',
												autoEl: {
													'data-qtip': "사업장"
												},
												queryMode: 'local',
                    							displayField: 'CODE_NAME',
                    							valueField: 'CODE_ID',
												bind: {
													store: '{storeCombo_01}'
												},
												forceSelection: true,
												hidden: true
											},
											{
												xtype: 'combobox',
												itemId: 'cbo_Account',
												emptyText: '계정분류검색',
												autoEl: {
													'data-qtip': "계정분류검색"
												},
												queryMode: 'local',
                    							displayField: 'CODE_NAME',
                    							valueField: 'CODE_ID',
												bind: {
													store: '{storeCombo_01}'
												},
												forceSelection: true,
											},
											{
												xtype: 'combobox',
												itemId: 'combo_01',
												emptyText: '대분류',
												autoEl: {
													'data-qtip': "대분류"
												},
												queryMode: 'local',
                    							displayField: 'CODE_NAME',
                    							valueField: 'CODE_ID',
												bind: {
													store: '{storeCombo_02}'
												},
												forceSelection: true,
											},
											{
												xtype: 'combobox',
												itemId: 'combo_02',
												emptyText: '중분류',
												autoEl: {
													'data-qtip': "중분류"
												},
												queryMode: 'local',
                    							displayField: 'CODE_NAME',
                    							valueField: 'CODE_ID',
												bind: {
													store: '{storeCombo_03}'
												},
												forceSelection: true,
											},
											{
												xtype: 'combobox',
												itemId: 'combo_03',
												emptyText: '소분류',
												autoEl: {
													'data-qtip': "소분류"
												},
												queryMode: 'local',
                    							displayField: 'CODE_NAME',
                    							valueField: 'CODE_ID',
												bind: {
													store: '{storeCombo_04}'
												},
												forceSelection: true,
											},
											{
												xtype: 'combobox',
												itemId: 'cbo_Lot',
												emptyText: 'Lot관리',
												autoEl: {
													'data-qtip': "Lot관리"
												},
												queryMode: 'local',
                    							displayField: 'CODE_NAME',
                    							valueField: 'CODE_ID',
												bind: {
													store: '{storeCombo_01}'
												},
												hidden : true,
												forceSelection: true,
											},
											{
												xtype: 'combobox',
												itemId: 'cbo_RoHS',
												emptyText: 'RoHS적용',
												autoEl: {
													'data-qtip': "RoHS적용"
												},
												queryMode: 'local',
                    							displayField: 'CODE_NAME',
                    							valueField: 'CODE_ID',
												bind: {
													store: '{storeCombo_01}'
												},
												hidden : true,
												forceSelection: true,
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
				                {
				                    xtype: 'checkbox', 
				                    itemId: 'ck_NoShow',
				                    boxLabel: '<span style="color: blue;">설정된 품목만 조회</span>'
				                },
				                {
		                            xtype: 'textfield',
		                            itemId: 'tf_Search',
		                            margin: '0 5 0 100',
		                            fieldLabel: replaceLocale('통합검색'),
		                            emptyText: '품목코드, 품목명, 규격으로 검색',
		                            enableKeyEvents: true,
		                            width : 1000,
		                            listeners: {
		                                keyup: 'onKeyUp_Search'
		                            }
		                        }
							]
						}
					]
				}
			]
		},
    ],
    items: [
        {
            xtype: 'gridpanel',
            itemId: 'grid_01',
            title: replaceLocale('제품별 공정 현황'),
            flex: 1,
            bind: {
                store: '{gridStore_01}'
            },
            selModel: 'cellmodel',
            columnLines: true,
            viewConfig: {
                enableTextSelection: true,
                emptyText: '<center>' + replaceLocale('데이터가 없습니다.') + '</center>',
                overItemCls: 'row-over-color-none'
            },
            plugins: [
            ],
            tools: [
            	{
					xtype: 'button',
					itemId: 'btn_MoveSetting',
		            margin: '0 5 0 0',
					text: replaceLocale('품목별 공정 설정으로 이동'),
					ui: 'btnCls_other2',
				},    
            ],
            columns: [
                {
                    xtype: 'rownumberer',
                },
                {
                    xtype: 'checkcolumn',
                    dataIndex: 'SETTING_FLAG',
                    text: replaceLocale('설정')	,
                    listeners: {
                        beforecheckchange: function (checkcolumn, rowIndex, checked, record) {
                            return false; // 체크 동작 비활성화
                        },
                    },
                },
                {
                    xtype: 'gridcolumn',
                    dataIndex: 'MATERIAL_CODE',
                    text: replaceLocale('품목코드'),
                },
                {
                    xtype: 'gridcolumn',
                    dataIndex: 'MATERIAL_NAME',
                    text: replaceLocale('품목명')
                },
                {
                    xtype: 'gridcolumn',
                    dataIndex: 'MATERIAL_SPEC',
                    text: replaceLocale('규격'),
                },
                {
                    xtype: 'gridcolumn',
                    dataIndex: 'PLANT_NAME',
                    width : 80,
                    text: replaceLocale('사업부'),
                },
                {
                    xtype: 'numbercolumn',
                    dataIndex: 'LABOR_COST',
                    text: replaceLocale('직접노무비'),
                    align: 'end',
                    format: '0.00'
                },
                {
                    xtype: 'numbercolumn',
                    dataIndex: 'CNT',
                    text: replaceLocale('공정 갯수'),
                },
            ]
        },
        {
			xtype: 'panel',
			layout: {
				type: 'hbox',
				align: 'stretch'
			},
			flex: 2,
			items: [
				{
		            xtype: 'gridpanel',
		            itemId: 'grid_02',
		            title: replaceLocale('공정절차정보 내역'),
		            margin: '0 5 0 0',
		            flex: 2,
		            bind: {
		                 store: '{gridStore_02}'
		            },
		            selModel: 'cellmodel',
		            columnLines: true,
		            viewConfig: {
		                enableTextSelection: true,
		                emptyText: '<center>' + replaceLocale('데이터가 없습니다.') + '</center>',
		                overItemCls: 'row-over-color-none'
		            },
		            features: [
		                {
		                    ftype: 'summary',
		                    dock: 'top',
		                },
		            ],
		            plugins: [
		            ],
		            columns: [
		            	{
		                    xtype: 'rownumberer',
		                },
		                {
		                    xtype: 'gridcolumn',
		                    dataIndex: 'WORK_SEQ',
		                    text: replaceLocale('공정<br>순서'),
		                    align: 'end'
		                },
		                {
		                    xtype: 'gridcolumn',
		                    dataIndex: 'WORK_NAME',
		                    text: replaceLocale('공정명')
		                },
		                {
		                    xtype: 'gridcolumn',
		                    dataIndex: 'WORK_PLACE_NAME',
		                    text: replaceLocale('작업장')
		                },
		                {
		                    xtype: 'gridcolumn',
		                    dataIndex: 'MATERIAL_CODE',
		                    text: replaceLocale('품목코드')
		                },
		                {
		                    xtype: 'gridcolumn',
		                    dataIndex: 'MATERIAL_NAME',
		                    text: replaceLocale('공정생산품명')
		                },
		                {
		                    xtype: 'gridcolumn',
		                    dataIndex: 'MATERIAL_SPEC',
		                    text: replaceLocale('규격')
		                },
		                {
		                    xtype: 'gridcolumn',
		                    dataIndex: 'UNIT_NAME',
		                    text: replaceLocale('단위')
		                },
		                {
		                    xtype: 'gridcolumn',
		                    dataIndex: 'PLANT_NAME',
		                    text: replaceLocale('사업장')
		                },
		                {
		                    xtype: 'gridcolumn',
		                    dataIndex: 'REQ_QTY',
		                    text: replaceLocale('단위소요량'),
		                    align: 'end',
		                    format: '0.0'
		                },
						{
							xtype: 'checkcolumn',
							dataIndex: 'OUT_SOURCING_FLAG',
		                    text: replaceLocale('외주<br>공정'),
		       				editor : null,
		       				listeners: {
						        beforecheckchange: function(checkcolumn, rowIndex, checked, record) {
						                return false; // 체크 동작 비활성화
						    	}
						    }
						},
						{
							xtype: 'checkcolumn',
							dataIndex: 'LAST_WORK_FLAG',
		                    text: replaceLocale('최종<br>공정'),
		       				editor : null,
		       				listeners: {
						        beforecheckchange: function(checkcolumn, rowIndex, checked, record) {
						                return false; // 체크 동작 비활성화
						    	}
						    }
						},
		                {
		                    xtype: 'gridcolumn',
		                    dataIndex: 'MAN_HOUR',
		                    text: replaceLocale('공수<br>(sec)'),
		                    align: 'end',
		                    format: '0.00',
                            summaryType: 'sum',
		                    summaryRenderer: function (value, summaryData, dataIndex, metaData) {
		                        if (value > 0) {
		                            metaData.style = 'border-bottom:2px solid #3867E8;color:#3867E8';
		                            return value > 0 ? Ext.util.Format.number(value, '0,000.00') : '';
		                        }
		                    }
		                },
		                {
		                    xtype: 'gridcolumn',
		                    dataIndex: 'MAN_RATE',
		                    text: replaceLocale('임율<br>(원/sec)'),
		                    align: 'end',
		                    format: '0.00'
		                },
		                {
		                    xtype: 'gridcolumn',
		                    dataIndex: 'LABOR_COST',
		                    text: replaceLocale('조립비<br>(원)'),
		                    align: 'end',
		                    format: '0.00',
                            summaryType: 'sum',
		                    summaryRenderer: function (value, summaryData, dataIndex, metaData) {
		                        if (value > 0) {
		                            metaData.style = 'border-bottom:2px solid #3867E8;color:#3867E8';
		                            return value > 0 ? Ext.util.Format.number(value, '0,000.00') : '';
		                        }
		                    }
		                },
		                {
		                    xtype: 'gridcolumn',
		                    dataIndex: 'IN_MAN_RATE',
		                    text: replaceLocale('사내임율<br>(원/sec)'),
		                    align: 'end',
		                    format: '0.00'
		                },
		                {
		                    xtype: 'gridcolumn',
		                    dataIndex: 'OUT_MAN_RATE',
		                    text: replaceLocale('외주임율<br>(원/sec)'),
		                    align: 'end',
		                    format: '0.00'
		                },
		                {
		                    xtype: 'gridcolumn',
		                    dataIndex: 'CHANGE_MAN_NAME',
		                    text: replaceLocale('최종등록자'),
		                    align: 'center'
		                    
		                },
		                {
                            text: replaceLocale('최종등록일'),
                            width : 130,
                            align: 'center',
                            dataIndex: 'OPTIME2',
		                    renderer: function(value) {
						        if (!value || value.length < 12) return value; // 유효성 검사
						
						        // 12자리 문자열 → 날짜 포맷 변환
						        var year = value.substring(0, 4);
						        var month = value.substring(4, 6);
						        var day = value.substring(6, 8);
						        var hour = value.substring(8, 10);
						        var minute = value.substring(10, 12);
						        
						        return year + '-' + month + '-' + day + ' ' + hour + ':' + minute;
						    }
                        }
		            ]
		        },
		        {
		            xtype: 'gridpanel',
		            itemId: 'grid_03',
		            title: replaceLocale('기타 노무비 내역'),
		            flex: 1,
		            bind: {
		                 store: '{gridStore_03}'
		            },
		            selModel: 'cellmodel',
		            columnLines: true,
		            viewConfig: {
		                enableTextSelection: true,
		                emptyText: '<center>' + replaceLocale('데이터가 없습니다.') + '</center>',
		                overItemCls: 'row-over-color-none'
		            },
		            features: [
		                {
		                    ftype: 'summary',
		                    dock: 'top',
		                },
		            ],
		            plugins: [
		            ],
		            columns: [
		            	{
		                    xtype: 'rownumberer',
		                },
		                {
		                    xtype: 'gridcolumn',
		                    dataIndex: 'COL_NAME',
		                    text: replaceLocale('기타노무비 <br>항목명')
		                },
		                {
		                    xtype: 'gridcolumn',
		                    dataIndex: 'MAN_HOUR',
		                    text: replaceLocale('공수<br>(sec)'),
		                    align: 'end',
		                    format: '0.00',
                            summaryType: 'sum',
		                    summaryRenderer: function (value, summaryData, dataIndex, metaData) {
		                        if (value > 0) {
		                            metaData.style = 'border-bottom:2px solid #3867E8;color:#3867E8';
		                            return value > 0 ? Ext.util.Format.number(value, '0,000.00') : '';
		                        }
		                    }
		                },
		                {
		                    xtype: 'gridcolumn',
		                    dataIndex: 'MAN_RATE',
		                    text: replaceLocale('임율<br>(원/sec)'),
		                    align: 'end',
		                    format: '0.00'
		                },
		                {
		                    xtype: 'gridcolumn',
		                    dataIndex: 'AMT',
		                    text: replaceLocale('금액<br>(원)'),
		                    align: 'end',
                            summaryType: 'sum',
		                    summaryRenderer: function (value, summaryData, dataIndex, metaData) {
		                        if (value > 0) {
		                            metaData.style = 'border-bottom:2px solid #3867E8;color:#3867E8';
		                            return value > 0 ? Ext.util.Format.number(value, '0,000.00') : '';
		                        }
		                    }
		                },
		                {
		                    xtype: 'gridcolumn',
		                    dataIndex: 'PLANT_NAME',
		                    text: replaceLocale('사업장')
		                },
		                {
		                    xtype: 'gridcolumn',
		                    dataIndex: 'CHANGE_MAN_NAME',
		                    text: replaceLocale('최종등록자'),
		                },
		                {
	                        text: replaceLocale('최종등록일'),
	                        width : 130,
	                        align: 'center',
	                        dataIndex: 'OPTIME2',
		                    renderer: function(value) {
						        if (!value || value.length < 12) return value; // 유효성 검사
						
						        // 12자리 문자열 → 날짜 포맷 변환
						        var year = value.substring(0, 4);
						        var month = value.substring(4, 6);
						        var day = value.substring(6, 8);
						        var hour = value.substring(8, 10);
						        var minute = value.substring(10, 12);
						        
						        return year + '-' + month + '-' + day + ' ' + hour + ':' + minute;
					    }
                    }
		            ]
		        },
			]
        }
    ]
});