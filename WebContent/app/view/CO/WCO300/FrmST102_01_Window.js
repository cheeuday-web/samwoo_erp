/***************************************************************************
 * 프로그램명 : 기준정보 > 전자결재관리 > 기안업무구분등록 window
 * 파  일  명 : FrmST102_01_Window
 * 작  성  자 : 김유진
 * 작  성  일 : 2023.07.28
 * 테  이  블 : TSA317D	
 * 
 * 설      명 : 기안업무구분등록window view
 ***************************************************************************/
Ext.define('iPlusERP.view.CO.WCO300.FrmST102_01_Window', {
    extend: 'Ext.window.Window',
    xtype: 'FrmST102_01_Window',
    title: '기안업무구분 분류설정',

    controller: 'FrmST102_01_Window',
    viewModel: {
        type: 'FrmST102_01_Window'
    },

    width: 400,
    height: 500,
    scrollable: true,

    layout: {
        type: 'vbox',
        align: 'stretch',
    },

    items: [
        {
            xtype: 'grid',
            itemId: 'gridFrmST102_01_Window',
            title: replaceLocale('분류설정'),
            flex: 1,
            columnLines: true,
            bind: {
                store: '{storeFrmST102_01_Win}'
            },
            selModel: 'cellmodel',
            columnLines: true,
            viewConfig: {
                enableTextSelection: true,
                emptyText: '<center>' + replaceLocale('데이터가 없습니다.') + '</center>',
                overItemCls: 'row-over-color-none',
                plugins: {
                    dragGroup: 'FrmST102_01_Win_DDGroup',
                    dropGroup: 'FrmST102_01_Win_DDGroup',
                    ptype: 'gridviewdragdrop',
                    appendOnly: true
                }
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
                    itemId: 'onNew',
                    text: replaceLocale('분류 추가'),
                    ui: 'btnCls_other2',
                    margin: '0 5 0 0',
                    handler: 'onNew'
                },
                {
                    xtype: 'button',
                    itemId: 'onDel',
                    text: replaceLocale('삭제'),
                    ui: 'btnCls_other2',
                    handler: 'onDelete'
                }
            ],
            columns: [
                {
                    xtype: 'rownumberer'
                },
                {
                    xtype: 'checkcolumn',
                    text: replaceLocale('삭제'),
                    dataIndex: 'DELETE',
                    listeners: {
                        beforecheckchange: function (column, rowIndex, checked, record) {
                            var grid = column.up('grid');
                            var store = grid.getStore();
                            if (record.get('VIEW_SEQ') == 0) {
                                store.remove(record);
                            }
                        }
                    }
                },
                {
                    text: '<font color="#FF006C">*</font>' + replaceLocale('분류'),
                    flex: 1,
                    dataIndex: 'CODE_NAME',
                    cls: 'editColumnCls',
                    editor: {
                        xtype: 'textfield',
                        allowBlank: false,
                        selectOnFocus: true
                    }
                }
            ]
        }
    ],
    buttons: [
        {
            xtype: 'button',
            itemId: 'onReg',
            text: replaceLocale('저장'),
            margin: '0 5 0 0',
            handler: 'onReg'
        },
        {
            xtype: 'button',
            text: replaceLocale('닫기'),
            ui: 'btnCls_other5',
            handler: function (btn) {
                btn.up('window').close();
            }
        },
    ]
});