/***************************************************************************
 * 프로그램명 : 영업정보 - 업종 win View
 * 파  일  명 : WSA312_WIN02_VW
 * 작  성  자 : 김유진
 * 작  성  일 : 2023.10.27
 * 테  이  블 : 
 * 참조 테이블: 
 * 수정이력 
 *    1. 
 *       - 수정자   : 
 *       - 수정내역 : 

 * 설      명 : 영업정보 - 업종 win view
 ***************************************************************************/
Ext.define('iPlusERP.view.SA.WSA310.WSA312_WIN02', {
    extend: 'Ext.window.Window',
    xtype: 'WSA312_WIN02',
    title: replaceLocale('업종 설정'),

    controller: 'WSA312_WIN02',
    viewModel: 'WSA312_WIN02',

    width: 800,
    height: '70%',
    minHeight: 500,

    layout: {
        type: 'hbox',
        align: 'stretch'
    },



    items: [
        {
            xtype: 'gridpanel',
            title: replaceLocale('전체 업종 List'),
            itemId: 'gridCustItemList',
            flex: 1,
            scrollable: true,
            bind: {
                store: '{storeCustItemList}'
            },
            // selModel: 'cellmodel',
            columnLines: true,
            viewConfig: {
                enableTextSelection: true,
                emptyText: '<center>' + replaceLocale('데이터가 없습니다.') + '</center>',
                //overItemCls: 'row-over-color-none'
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
            tools: [
                {
                    xtype: 'button',
                    itemId: 'BtnNew',
                    margin: '0 5 0 0',
                    ui: 'btnCls_other2',
                    text: replaceLocale('행추가')
                },
                {
                    xtype: 'button',
                    itemId: 'BtnDelete',
                    margin: '0 5 0 0',
                    ui: 'btnCls_other2',
                    text: replaceLocale('행삭제')
                },
            ],
            columns: [
                {
                    xtype: 'rownumberer',
                },
                {
                    xtype: 'checkcolumn',
                    text: replaceLocale('선택'),
                    dataIndex: 'SELECT',
                    listeners: {
                        beforecheckchange: function (column, rowIndex, checked, record) {
                            var grid = column.up('grid');
                            var store = grid.getStore();

                            if (record.crudState == 'C') {
                                if (!record.get('CODE_ID2') || !record.get('CODE_NAME_FULL')) {
                                    store.remove(record);
                                }
                            }
                        }
                    }
                },
                {
                    text: replaceLocale('코드'),
                    dataIndex: 'CODE_ID2',
                    align: 'center',
                    width: 80,
                    renderer: function (value, meta, record) {
                        meta.tdCls = 'fontImpotantCls';
                        return value;
                    },

                },
                {
                    text: replaceLocale('항목명'),
                    dataIndex: 'CODE_NAME_FULL',
                    width: 130,
                    editor: {
                        xtype: 'textfield',
                    }
                }
            ]
        },
        {
            width: 50,
            itemId: 'multiBtn',
            layout: { type: 'vbox', align: 'center', pack: 'center' },
            style: 'border-left:1px solid #eee;border-right:1px solid #eee;',
            items: [
                {
                    xtype: 'button',
                    itemId: 'btn_Right',
                    iconCls: 'x-fa fa-angle-right',
                    ui: 'btnCls_other2'
                },
                {
                    xtype: 'button',
                    itemId: 'btn_DoubleRight', //전체선택
                    margin: '5 0 20 0',
                    iconCls: 'x-fa fa-angle-double-right',
                    ui: 'btnCls_other2'
                },
                {
                    xtype: 'button',
                    itemId: 'btn_Left',
                    margin: '5 0 0 0',
                    iconCls: 'x-fa fa-angle-left',
                    ui: 'btnCls_other2'
                },
                {
                    xtype: 'button',
                    itemId: 'btn_DoubleLeft',
                    margin: '5 0 0 0',
                    iconCls: 'x-fa fa-angle-double-left',
                    ui: 'btnCls_other2'
                }
            ]
        },
        {
            xtype: 'gridpanel',
            title: replaceLocale('영업 업종'),
            itemId: 'gridCustItem',
            margin: '0 0 0 10',
            scrollable: true,
            flex: 1,
            bind: {
                store: '{storeCustItem}'
            },
            // selModel: 'cellmodel',
            columnLines: true,
            viewConfig: {
                enableTextSelection: true,
                emptyText: '<center>' + replaceLocale('데이터가 없습니다.') + '</center>',
                //overItemCls: 'row-over-color-none'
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
            tools: [
                {
                    xtype: 'button',
                    itemId: 'BtnDeleteCustItem',
                    ui: 'btnCls_other2',
                    text: replaceLocale('행삭제')
                },
            ],
            columns: [
                {
                    xtype: 'rownumberer'
                },
                {
                    xtype: 'checkcolumn',
                    text: replaceLocale('선택'),
                    dataIndex: 'DELETE'
                },
                {
                    xtype: 'checkcolumn',
                    text: replaceLocale('기본'),
                    dataIndex: 'DEFAULT_FLAG',
                    listeners: {
                        beforecheckchange: function (column, rowIndex, checked, record) {
                            var grid = column.up('grid');
                          console.log()
                            var store = grid.getStore();
                            if (checked) {
                                store.each(function (rec) {
                                    if (rec !== record && rec.get('DEFAULT_FLAG')) {
                                        rec.set('DEFAULT_FLAG', false);
                                    }
                                });
                            }
                        }
                    }   




                },
                {
                    text: replaceLocale('코드'),
                    dataIndex: 'CODE_ID2',
                    align: 'center',
                    renderer: function (value, meta, record) {
                        meta.tdCls = 'fontImpotantCls';
                        return value;
                    }
                },
                {
                    text: replaceLocale('항목명'),
                    dataIndex: 'CODE_NAME_FULL'
                }
            ]
        }
    ],
    bbar: {
        ui: 'footer',
        items: [
            '->',
            {
                xtype: 'button',
                itemId: 'btn_Apply',
                text: replaceLocale('저장')
            },
            {
                xtype: 'button',
                text: replaceLocale('닫기'),
                ui: 'btnCls_other5',
                listeners: {
                    click: function (btn) {
                        btn.up('window').close();
                    }
                }
            }
        ]
    }
});
