/***************************************************************************
 * 프로그램명 : 일정관리 > 일정목록 
 * 파  일  명 : FrmBP111_02_Window
 * 작  성  자 : 김유진
 * 작  성  일 : 2023.08.17
 * 테  이  블 : TCO741 , TIN114
 * 참조 테이블: 
 * 
 * 설      명 : 일정목록 view
 ***************************************************************************/
Ext.define('iPlusERP.view.GW.WGW100.FrmBP111_02_Window', {
    extend: 'Ext.window.Window',
    xtype: 'FrmBP111_02_Window',
    title: '일정목록',

    controller: 'FrmBP111_02_Window',
    viewModel: {
        type: 'FrmBP111_02_Window'
    },

    width: '60%',
    height: 500,

    layout: {
        type: 'vbox',
        align: 'stretch',
    },

    items: [
        {
            xtype: 'grid',
            itemId: 'gridFrmBP111_02_window',
            //title: replaceLocale('일정목록'),
            flex: 1,
            bind: {
                store: '{storeFrmBP111_02_Win}'
            },
            selModel: 'cellmodel',
            columnLines: true,
            viewConfig: {
                enableTextSelection: true,
                emptyText: '<center>' + replaceLocale('데이터가 없습니다.') + '</center>',
                overItemCls: 'row-over-color-none',
            },
            plugins: [
                {
                    ptype: 'cellediting',
                    clicksToEdit: 1
                },
                {
                    ptype: 'gridexporter'
                }
            ],
            tbar: [
                {
                    xtype: 'datefield',
                    itemId: 'df_fieldDate',
                    width: 75,
                    format: 'Y.m',
                    fieldStyle: 'font-weight:bold;text-align:center;',
                    margin: '0 1 0 0',
                    readOnly: true,
                    value: new Date()
                },
                {
                    xtype: 'textfield',
                    itemId: 'df_FromTo',
                    width: 110,
                    fieldStyle: 'font-weight:bold;text-align:center;',
                    readOnly: true
                },
                {
                    xtype: 'segmentedbutton',
                    itemId: 'segBtn_01',
                    allowToggle: false,
                    items: [
                        {
                            text: replaceLocale('<'),
                            handler: 'onPreMonth'
                        },
                        {
                            text: replaceLocale('>'),
                            handler: 'onNextMonth'
                        },
                        {
                            text: replaceLocale('오늘'),
                            handler: 'onToday'
                        }
                    ]
                },
                {
                    xtype: 'segmentedbutton',
                    itemId: 'segBtn_02',
                    allowToggle: true,
                    items: [
                        {
                            text: replaceLocale('주간'),
                            handler: 'onToday'
                        },
                        {
                            text: replaceLocale('월간'),
                            pressed: true,
                            handler: 'onToday'
                        }
                    ]
                },
                '->',
                {
                    xtype: 'component',
                    dock: 'right',
                    html: '<span style="color:red;">※ 개인일정일 경우만 등록, 수정, 삭제가 가능합니다.</span>'
                }
            ],
            columns: [
                {
                    xtype: 'checkcolumn',
                    text: replaceLocale('선택'),
                    headerCheckbox: true,
                    dataIndex: 'SELECT'
                },
                {
                    xtype: 'actioncolumn',
                    text: replaceLocale('추가'),
                    align: 'center',
                    items: [
                        {
                            iconCls: 'fas fa-plus-square', //'x-far fa-plus-square',
                            handler: 'onCalCopy'
                        }
                    ]
                },
                {
                    text: replaceLocale('일자'),
                    columns: [
                        {
                            xtype: 'datecolumn',
                            text: replaceLocale('시작일자'),
                            dataIndex: 'START_DATE',
                            cls: 'editColumnCls',
                            editor: {
                                xtype: 'datefield',
                                itemId: 'datefield',
                                listeners: {
                                    change: 'onchange'
                                }
                            }
                        },
                        {
                            text: replaceLocale('요일'),
                            align: 'center',
                            width: 50,
                            dataIndex: 'START_DAY',
                            renderer: function (value, meta, rec) {
                                var week = new Array('일', '월', '화', '수', '목', '금', '토');
                                var today = new Date(rec.get('START_DATE')).getDay();
                                var todayLabel = week[today];

                                if (todayLabel == '토' || todayLabel == '일') {
                                    if (rec.get('MODIFY_FLAG') == '1') {
                                        todayLabel = '<span style="color:red;font-weight:bold;">' + todayLabel + '</span>'
                                    } else {
                                        todayLabel = '<span style="color:red;">' + todayLabel + '</span>'
                                    }
                                }
                                return todayLabel;
                            }
                        },
                        {
                            text: replaceLocale('시간'),
                            dataIndex: 'START_TIME',
                            align: 'center',
                            width: 80,
                            cls: 'editColumnCls',
                            renderer: 'onrenderer_START_TIME',
                            editor: {
                                xtype: 'combo',
                                itemId: 'combo',
                                reference: 'grid_combo_01',
                                queryMode: 'local',
                                displayField: 'CODE_NAME',
                                valueField: 'CODE_SEQ',
                                editable: false,
                                allowBlank: false,
                                bind: {
                                    store: '{cboTime}'
                                },
                                listeners: {
                                    change: 'onchange'
                                }
                            }
                        },
                        {
                            xtype: 'datecolumn',
                            text: replaceLocale('종료일자'),
                            dataIndex: 'END_DATE',
                            cls: 'editColumnCls',
                            editor: {
                                xtype: 'datefield',
                                // allowBlank: false,
                                listeners: {
                                    change: 'onchange'
                                }
                            }
                        },
                        {
                            text: replaceLocale('요일'),
                            align: 'center',
                            width: 50,
                            dataIndex: 'END_DAY',
                            renderer: function (value, meta, rec) {
                                var week = new Array('일', '월', '화', '수', '목', '금', '토');
                                var today = new Date(rec.get('END_DATE')).getDay();
                                var todayLabel = week[today];

                                if (todayLabel == '토' || todayLabel == '일') {
                                    if (rec.get('MODIFY_FLAG') == '1') {
                                        todayLabel = '<span style="color:red;font-weight:bold;">' + todayLabel + '</span>'
                                    } else {
                                        todayLabel = '<span style="color:red;">' + todayLabel + '</span>'
                                    }
                                }
                                return todayLabel;
                            }
                        },
                        {
                            text: replaceLocale('시간'),
                            dataIndex: 'END_TIME',
                            align: 'center',
                            width: 80,
                            renderer: 'onrenderer_END_TIME',
                            cls: 'editColumnCls',
                            editor: {
                                xtype: 'combo',
                                reference: 'grid_combo_02',
                                queryMode: 'local',
                                displayField: 'CODE_NAME',
                                valueField: 'CODE_SEQ',
                                editable: false,
                                allowBlank: false,
                                bind: {
                                    store: '{cboTime2}'
                                },
                                listeners: {
                                    change: 'onchange'
                                }
                            }
                        }
                    ]
                },
                {
                    text: '<font color="#FF006C">*</font>' + replaceLocale('제목'),
                    minWidth: 150,
                    maxWidth: 300,
                    flex: 1,
                    dataIndex: 'TITLE',
                    cls: 'editColumnCls',
                    editor: {
                        xtype: 'textfield',
                        itemId: 'textfield',
                        listeners: {
                            change: 'onchange'
                        }
                    },
                    renderer: function (value, meta, record) {
                        if (record.get('MODIFY_FLAG') == '1') {
                            meta.tdStyle = 'font-weight:bold;';
                        }
                        return value;
                    }
                },
                {
                    text: replaceLocale('내용'),
                    flex: 1,
                    minWidth: 200,
                    dataIndex: 'BIGO',
                    cls: 'editColumnCls',
                    editor: {
                        xtype: 'textfield',
                        itemId: 'textfield',
                        listeners: {
                            change: 'onchange'
                        }
                    },
                    renderer: function (value, meta, record) {
                        if (record.get('MODIFY_FLAG') == '1') {
                            meta.tdStyle = 'font-weight:bold;';
                        }
                        return value;
                    }
                },
                {
                    text: replaceLocale('일정구분'),
                    width: 70,
                    align: 'center',
                    dataIndex: 'CALENDAR_NAME'
                }
            ]
        }
    ],
    buttons: [
        {
            xtype: 'button',
            text: replaceLocale('삭제'),
            handler: 'onSelectDel'
        },
        '->',
        {
            xtype: 'button',
            text: replaceLocale('선택건 저장'),
            handler: 'onSelectReg'
        },
        {
            text: replaceLocale('닫기'),
            ui: 'btnCls_other5',
            listeners: {
                click: function (btn) {
                    btn.up('window').close();
                }
            }
        }
    ]
});