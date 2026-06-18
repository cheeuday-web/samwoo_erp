/***************************************************************************
 * 프로그램명 : 기준정보 > 전자결재관리 > 기안업무구분등록
 * 파  일  명 : FrmST102
 * 작  성  자 : 김유진
 * 작  성  일 : 2023.07.28
 * 테  이  블 : TSA317	
 * 참조 테이블: TSA317D, TIN114, TEA121
 * 
 * 설      명 : 기안업무구분등록 view
 ***************************************************************************/
Ext.define('iPlusERP.view.CO.WCO300.FrmST102', {
    extend: 'Ext.panel.Panel',
    xtype: 'FrmST102',

    controller: 'FrmST102',
    viewModel: {
        type: 'FrmST102'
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
            xtype: 'grid',
            itemId: 'gridFrmST102_01',
            title: replaceLocale('기안업무구분'),
            flex: 1,
            bind: {
                store: '{storeFrmST102_01}'
            },
            selModel: 'cellmodel',
            columnLines: true,
            viewConfig: {
                enableTextSelection: true,
                emptyText: '<center>' + replaceLocale('데이터가 없습니다.') + '</center>',
                overItemCls: 'row-over-color-none',
                plugins: {
                    dragGroup: 'FrmST102_01DDGroup',
                    dropGroup: 'FrmST102_01DDGroup',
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
                    itemId: 'onSetting',
                    text: replaceLocale('분류설정'),
                    ui: 'btnCls_other2',
                    handler: 'onSettingCate'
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
                            if (record.get('VIEW_SEQ') == 0) {
                                store.remove(record);
                            }
                        }
                    }
                },
                {
                    text: '<font color="#FF006C">*</font>' + replaceLocale('구분명'),
                    width: 300,
                    dataIndex: 'CODE_NAME',
                    cls: 'editColumnCls',
                    editor: {
                        xtype: 'textfield',
                    }
                },
                {
                    text: '<font color="#FF006C">*</font>' + replaceLocale('분류'),
                    align: 'center',
                    dataIndex: 'CATA_CODE',
                    cls: 'editColumnCls',
                    editor: {
                        xtype: 'combo',
                        queryMode: 'local',
                        displayField: 'CODE_NAME_FULL',
                        valueField: 'CODE_ID2',
                        bind: {
                            store: '{cboCATA_CODE}'
                        },
                    },
                    renderer: 'onRenderer_CATA_CODE',
                },
                {
                    text: '<font color="#FF006C">*</font>' + replaceLocale('사용기안서'),
                    align: 'center',
                    dataIndex: 'EABUS_NO',
                    cls: 'editColumnCls',
                    editor: {
                        xtype: 'combo',
                        queryMode: 'local',
                        displayField: 'CODE_NAME_FULL',
                        valueField: 'CODE_ID2',
                        bind: {
                            store: '{cboEABUS_NO}'
                        },
                    },
                    renderer: 'onRenderer_EABUS_NO'
                },
                {
                    text: replaceLocale('등록자'),
                    align: 'center',
                    dataIndex: 'BASE_NAME'
                },
                {
                    xtype: 'datecolumn',
                    text: replaceLocale('등록일'),
                    width: 150,
                    dataIndex: 'OPTIME',
                    editor: null,
                    format: 'Y/m/d H:i'
                }
            ]
        }
    ]
});