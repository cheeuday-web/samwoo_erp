/***************************************************************************
 * 프로그램명 : 생산관리 > 기초정보 > 공정절차등록
 * 파  일  명 : WPR108_VW
 * 작  성  자 : 김유진
 * 작  성  일 : 2023.08.02
 * 테  이  블 : 	
 * 참조 테이블: 
 * 
 * 설      명 : 공정절차등록 view
 ***************************************************************************/
Ext.define('iPlusERP.view.PR.WPR100.WPR108_VW', {
    extend: 'Ext.panel.Panel',
    xtype: 'WPR108_VW',

    controller: 'WPR108',
    viewModel: {
        type: 'WPR108'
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

    items: [
        {
            xtype: 'tabpanel',
            itemId: 'tabpanel_Main',
            flex: 1,
            items: [
                {
                    title: replaceLocale('공정등록'),
                    itemId: 'tabpanel_01',
                    flex: 1,
                    layout: {
                        type: 'hbox',
                        align: 'stretch'
                    },
                    items: [
                        {
                            xtype: 'gridpanel',
                            itemId: 'gridWPR108_01',
                            flex: 1,
                            bind: {
                                store: '{storeWPR108_01}'
                            },
                            selModel: 'cellmodel',
                            columnLines: true,
                            viewConfig: {
                                enableTextSelection: true,
                                emptyText: '<center>' + replaceLocale('데이터가 없습니다.') + '</center>',
                                overItemCls: 'row-over-color-none'
                            },
                            plugins: [
                                {
                                    ptype: 'cellediting',
                                    clicksToEdit: 1,
                                },
                                {
                                    ptype: 'gridexporter'
                                }
                            ],
                            tbar: [
                                {
                                    xtype: 'combobox',
                                    itemId: 'cbo_UseFlag',
                                    fieldLabel: replaceLocale('사용구분'),
                                    labelAlign: 'right',
                                    labelSeparator: ' ',
                                    labelWidth: 50,
                                    queryMode: 'local',
                                    displayField: 'CODE_NAME',
                                    valueField: 'CODE_ID',
                                     bind: {
                                         store: '{cboStore_UseFlag}'
                                     },
                                    value: '0',
                                    hidden: true,
                                    editable: false,
                                    enableKeyEvents: true
                                },
                                {
                                    xtype: 'displayfield',
                                    value: '<span style="color:red"><i class="fa fa-info-circle" aria-hidden="true"></i> 아이콘을 더블클릭하여 이미지를 등록할 수 있습니다.</span>',
                                    margin: '0 0 -8 0'
                                },
                                '->',
                                {
									xtype: 'button',
									itemId: 'btn_Add01',
                                    text: replaceLocale('공정 추가'),
                                    ui: 'btnCls_other2'
                                },
                                {
                                    xtype: 'filefield',
                                    buttonText: replaceLocale('이미지'),
                                    buttonOnly: true,
                                    hidden: true
                                }
                            ],
                            columns: [
                                {
                                    xtype: 'rownumberer'
                                },
                                // {
                                //     text: replaceLocale('아이콘'),
                                //     cls: 'editColumnCls',
                                //     width: 80,
                                //     align: 'center',
                                //     dataIndex: 'WORK_CODE',
                                //     renderer: 'onrendererPictuerColumn'
                                // },
                                {
                                    xtype: 'gridcolumn',
                                    width: 100,
                                    dataIndex: 'WORK_NAME',
                                    text: '<font color="#FF006C">*</font>' + replaceLocale('공정명'),
                                    cls: 'editColumnCls',
                                    editor: {
                                        xtype: 'textfield',
                                        selectOnFocus: true,
                                        allowBlank: false
                                    }
                                },
                                {
                                    xtype: 'gridcolumn',
                                    width: 200,
                                    dataIndex: 'WORK_NAME_ABBR',
                                    text: replaceLocale('공정설명'),
                                    cls: 'editColumnCls',
                                    editor: {
                                        xtype: 'textfield',
                                        maxLength: 255,
                                        selectOnFocus: true
                                    }
                                },
                                {
                                    text: replaceLocale('공정그룹'),
                                    dataIndex: 'WORKCENTER_CODE',
                                    align: 'center',
                                    width: 80,
                                    cls: 'editColumnCls',
                                    editor: {
                                        xtype: 'combo',
                                        queryMode: 'local',
                                        displayField: 'WORKCENTER_NAME',
                                        valueField: 'WORKCENTER_CODE',
                                         bind: {
                                             store: '{cboStore_WorkCenter}'
                                         }
                                    },
                                    renderer: 'onRenderer_WorkCenter'
                                },
                                {
                                    xtype: 'checkcolumn',
                                    text: replaceLocale('미사용<br>여부'),
                                    width: 60,
                                    dataIndex: 'DELETE_FLAG'
                                },
                                {
                                    xtype: 'gridcolumn',
                                    align: 'center',
                                    dataIndex: 'OPMAN_NAME',
                                    text: replaceLocale('최종등록자'),
                                    width: 90
                                },
                                {
                                    xtype: 'datecolumn',
                                    width: 140,
                                    dataIndex: 'OPTIME',
                                    format: 'Y-m-d H:i:s',
                                    text: replaceLocale('최종변경일시'),
                                    editor : null,
                                    listeners: {
								        beforecheckchange: function(checkcolumn, rowIndex, checked, record) {
								                return false; // 체크 동작 비활성화
								        }
								    }
                                },
                                {
                                    xtype: 'actioncolumn',
                                    text: replaceLocale('삭제'),
                                    items: [
                                        {
                                            handler: 'onRemove_Item01',
                                            getClass: function (v, meta, rec) {
                                                return 'x-fas fa-minus-square';
                                            }
                                        }
                                    ]
                                }
                            ]
                        },
                    ]
                },
                {
                    title: replaceLocale('2. 공정유형 등록'),
                    itemId: 'tabpanel_02',
                    hidden : true,
                    flex: 1,
                    layout: {
                        type: 'hbox',
                        align: 'stretch'
                    },
                    items: [
                        {
                            xtype: 'gridpanel',
                            itemId: 'grid_02',
                            flex: 1.5,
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
                            plugins: [
                                {
                                    ptype: 'cellediting',
                                    clicksToEdit: 1,
                                },
                                {
                                    ptype: 'gridexporter'
                                }
                            ],
                            tbar: [
                                {
                                    xtype: 'displayfield',
                                    value: '<span style="color:red"><i class="fa fa-info-circle" aria-hidden="true"></i> 해당 화면은 공정유형을 등록하고 공정유형에 따라 공정을 설정하는 화면입니다.</span>',
                                    margin: '0 0 -8 0'
                                },
                                '->',
                                {
									xtype: 'button',
									itemId: 'btn_Add02',
                                    text: '공정유형 추가',
                                    ui: 'btnCls_other2'
                                }
                            ],
                            columns: [
                                {
                                    xtype: 'rownumberer'
                                },
                                {
                                    xtype: 'gridcolumn',
                                    width: 400,
                                    dataIndex: 'WORKORDER_NAME',
                                    text: '<font color="#FF006C">*</font>' + replaceLocale('공정유형'),
                                    cls: 'editColumnCls',
                                    editor: {
                                        xtype: 'textfield',
                                        selectOnFocus: true
                                    }
                                },
                                {
                                    xtype: 'numbercolumn',
                                    width: 50,
                                    dataIndex: 'WORK_CNT',
                                    format: '0,000',
                                    text: replaceLocale('공정<br>갯수')
                                },
                                {
                                    xtype: 'numbercolumn',
                                    width: 70,
                                    dataIndex: 'APPLY_CNT',
                                    format: '0,000',
                                    text: replaceLocale('적용품목<br>갯수')
                                },
                                {
                                    xtype: 'gridcolumn',
                                    align: 'center',
                                    dataIndex: 'OPMAN_NAME',
                                    text: replaceLocale('최종등록자'),
                                    width: 90
                                },
                                {
                                    xtype: 'datecolumn',
                                    width: 120,
                                    dataIndex: 'OPTIME',
                                    format: 'Y-m-d H:i:s',
                                    text: replaceLocale('최종변경일시')
                                },
                                {
                                    xtype: 'actioncolumn',
                                    text: replaceLocale('삭제'),
                                    width: 50,
                                    align: 'center',
                                    menuDisabled: true,
                                    sortable: false,
                                    autoSizeColumn: true,
                                    items: [
                                        {
                                            handler: 'onRemove_Item02',
                                            getClass: function (v, meta, rec) {
                                                return 'x-fas fa-minus-square';
                                            }
                                        }
                                    ]
                                }
                            ]
                        },
                        {
                            layout: { type: 'vbox', align: 'center', pack: 'center' },
                            style: 'border-right:1px solid #eee;',
                            bodyPadding: '0 5',
                            items: [
                                {
                                    xtype: 'component',
                                    html: '<span style="color:#3867E8;"><i class="fa fa-angle-double-right fa-4x" aria-hidden="true"></i></span>',
                                }
                            ]
                        },
                        {
                            xtype: 'gridpanel',
                            itemId: 'grid_03',
                             bind: {
                                 store: '{gridStore_03}'
                             },
                            flex: 1,
                            selModel: 'cellmodel',
                            columnLines: true,
                            viewConfig: {
                                enableTextSelection: true,
                                emptyText: '<center>' + replaceLocale('데이터가 없습니다.') + '</center>',
                                overItemCls: 'row-over-color-none'
                            },
                            plugins: [
                                {
                                    ptype: 'cellediting',
                                    clicksToEdit: 1,
                                },
                                {
                                    ptype: 'gridexporter'
                                }
                            ],
                            features: [{
                                ftype: 'summary',
                                dock: 'bottom',
                            }],
                            tbar: [
                                {
                                    xtype: 'displayfield',
                                    value: '<span style="color:red"><i class="fa fa-info-circle" aria-hidden="true"></i> 마우스를 드래그하여 공정순서를 변경할 수 있습니다.</span>',
                                    margin: '0 0 -8 0'
                                },
                                '->',
                                {
									xtype: 'button',
									itemId: 'btn_Add03',
                                    text: replaceLocale('공정 추가'),
                                    ui: 'btnCls_other2',
                                }
                            ],
                            columns: [
                                {
                                    xtype: 'rownumberer'
                                },
                                {
                                    xtype: 'gridcolumn',
                                    dataIndex: 'WORK_NAME',
                                    text: '<font color="#FF006C">*</font> ' + replaceLocale('공정명'),
                                    cls: 'editColumnCls',
                                    summaryRenderer: function (value, summaryData, dataIndex) {
                                        return "합계";
                                    }
                                },
                                {
                                    xtype: 'checkcolumn',
                                    dataIndex: 'LAST_FLAG',
                                    text: '<font color="#FF006C">*</font>' + replaceLocale('최종<br>공정'),
                                    width: 55,
                                    cls: 'editColumnCls',
                                },
                                {
                                    xtype: 'checkcolumn',
                                    dataIndex: 'OUTORDER_FLAG',
                                    width: 50,
                                    text: replaceLocale('외주<br>공정')
                                },
                                {
                                    xtype: 'checkcolumn',
                                    dataIndex: 'INSPECT_FLAG',
                                    width: 50,
                                    text: replaceLocale('검사<br>공정')
                                },
                                {
                                    xtype: 'numbercolumn',
                                    align: 'end',
                                    dataIndex: 'PROD_RATIO',
                                    width: 80,
                                    format: '0,000.0',
                                    text: replaceLocale('공정<br>가중치(%)'),
                                    sortable: false,
                                    editor: {
                                        xtype: 'numberfield',
                                        fieldStyle: 'text-align:right;',
                                        decimalPrecision: 3,
                                        selectOnFocus: true,
                                        hideTrigger: true,
                                        keyNavEnabled: false,
                                        mouseWheelEnabled: false
                                    },
                                    summaryType: 'sum',
                                    summaryRenderer: function (value, summaryData, dataIndex) {
                                        return Ext.util.Format.number(value, '0,000.000');
                                    }
                                },
                                {
                                    xtype: 'gridcolumn',
                                    align: 'center',
                                    dataIndex: 'REG_NAME',
                                    text: replaceLocale('최종등록자'),
                                    width: 90
                                },
                                {
                                    xtype: 'datecolumn',
                                    width: 120,
                                    dataIndex: 'CHANGE_TIME',
                                    format: 'Y-m-d H:i',
                                    text: replaceLocale('최종변경일시')
                                },
                                {
                                    xtype: 'actioncolumn',
                                    text: replaceLocale('삭제'),
                                    width: 50,
                                    align: 'center',
                                    items: [
                                        {
                                            handler: 'onRemove_Item03',
                                            getClass: function (v, meta, rec) {
                                                return 'x-fas fa-minus-square';
                                            }
                                        }
                                    ]
                                }
                            ]
                        }
                    ]
                },
                {
                    title: replaceLocale('3. 품목별 공정유형 설정'),
                    itemId: 'tabpanel_03',
                    hidden : true,
                    flex: 1,
                    layout: {
                        type: 'hbox',
                        align: 'stretch'
                    },
                    items: [
                        {
                            xtype: 'gridpanel',
                            itemId: 'grid_04',
                            flex: 1.5,
                             bind: {
                                 store: '{gridStore_04}'
                             },
                            selModel: 'cellmodel',
                            columnLines: true,
                            viewConfig: {
                                enableTextSelection: true,
                                emptyText: '<center>' + replaceLocale('데이터가 없습니다.') + '</center>',
                                overItemCls: 'row-over-color-none'
                            },
                            plugins: [
                                {
                                    ptype: 'cellediting',
                                    clicksToEdit: 1,
                                },
                                {
                                    ptype: 'gridexporter'
                                }
                            ],
                            tbar: [
                                {
                                    xtype: 'displayfield',
                                    value: '<span style="color:red;"><i class="fa fa-info-circle" aria-hidden="true"></i> 해당 화면은 공정유형을 선택하고 적용할 품목을 선택하는 화면입니다.</span>',
                                    margin: '0 0 -4 0'
                                }
                            ],
                            columns: [
                                {
                                    xtype: 'rownumberer'
                                },
                                {
                                    xtype: 'gridcolumn',
                                    width: 400,
                                    dataIndex: 'WORKORDER_NAME',
                                    text: replaceLocale('공정유형')
                                },
                                {
                                    xtype: 'numbercolumn',
                                    width: 50,
                                    dataIndex: 'WORK_CNT',
                                    format: '0,000',
                                    text: replaceLocale('공정<br>갯수')
                                },
                                {
                                    xtype: 'numbercolumn',
                                    width: 70,
                                    dataIndex: 'APPLY_CNT',
                                    format: '0,000',
                                    text: replaceLocale('적용품목<br>갯수')
                                },
                                {
                                    xtype: 'gridcolumn',
                                    align: 'center',
                                    dataIndex: 'OPMAN_NAME',
                                    text: replaceLocale('최종등록자'),
                                    width: 90
                                },
                                {
                                    xtype: 'datecolumn',
                                    width: 120,
                                    dataIndex: 'OPTIME',
                                    format: 'Y-m-d H:i:s',
                                    text: replaceLocale('최종변경일시')
                                }
                            ]
                        },
                        {
                            layout: { type: 'vbox', align: 'center', pack: 'center' },
                            style: 'border-right:1px solid #eee;',
                            bodyPadding: '0 5',
                            items: [
                                {
                                    xtype: 'component',
                                    html: '<span style="color:#3867E8;"><i class="fa fa-angle-double-right fa-4x" aria-hidden="true"></i></span>',
                                }
                            ]
                        },
                        {
                            xtype: 'grid',
                            itemId: 'grid_05',
                             bind: {
                                 store: '{gridStore_05}'
                             },
                            flex: 1,
                            selModel: 'cellmodel',
                            columnLines: true,
                            viewConfig: {
                                enableTextSelection: true,
                                emptyText: '<center>' + replaceLocale('데이터가 없습니다.') + '</center>',
                                overItemCls: 'row-over-color-none'
                            },
                            plugins: [
                                {
                                    ptype: 'cellediting',
                                    clicksToEdit: 1,
                                },
                                {
                                    ptype: 'gridexporter'
                                }
                            ],
                            tbar: [
                                {
                                    xtype: 'displayfield',
                                    value: '<span style="color:red;"><i class="fa fa-info-circle" aria-hidden="true"></i> 품목 추가시 저장이 함께 됩니다.</span>',
                                    margin: '0 0 -8 0'
                                },
                                '->',
                                {
									xtype: 'button',
									itemId: 'btn_Add04',
                                    text: replaceLocale('품목 추가'),
                                    ui: 'btnCls_other2',
                                }
                            ],
                            columns: [
                                {
                                    xtype: 'rownumberer'
                                },
                                {
                                    xtype: 'gridcolumn',
                                    dataIndex: 'MATERIAL_CODE',
                                    text: replaceLocale('품목코드'),
                                    align: 'center',
                                    width: gColdWidth_MaterialCode
                                },
                                {
                                    xtype: 'gridcolumn',
                                    dataIndex: 'MATERIAL_NAME',
                                    text: replaceLocale('품목명'),
                                    width: gColdWidth_MaterialName
                                },
                                {
                                    xtype: 'gridcolumn',
                                    style: 'text-align:center;',
                                    dataIndex: 'MATERIAL_SPEC',
                                    text: replaceLocale('규격'),
                                    width: gColdWidth_MaterialSpec
                                },
                                {
                                    xtype: 'gridcolumn',
                                    dataIndex: 'PART_NO',
                                    text: replaceLocale('Part No'),
                                    width: gColdWidth_PartNo
                                },
                                {
                                    xtype: 'gridcolumn',
                                    dataIndex: 'MANUFACTORY',
                                    text: replaceLocale('제조사'),
                                    width: gColdWidth_Manufactory
                                },
                                {
                                    xtype: 'actioncolumn',
                                    text: replaceLocale('삭제'),
                                    width: 50,
                                    align: 'center',
                                    items: [
                                        {
                                            handler: 'onRemove_Item04',
                                            getClass: function (v, meta, rec) {
                                                return 'x-fas fa-minus-square';
                                            }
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
});