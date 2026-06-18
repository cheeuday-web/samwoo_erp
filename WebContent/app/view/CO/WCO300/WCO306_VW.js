/***************************************************************************
 * 프로그램명 : 영업관리 > 기초정보 > 거래처별판매단가 등록 
 * 파  일  명 : WCO306_VW.js
 * 작  성  자 : 박선희
 * 작  성  일 : 2019.04.04
 * 테  이  블 : TCO601	
 * 참조 테이블: TSA101, TCO101
 * 
 * 수정이력 
 *    1. 2019.04.04
 *       - 수정자   : 박선희
 *       - 수정내역 : 
 *    2. 2019.10.28
 *       - 수정자   : 김창영
 *       - 수정내역 : 선택 항목 추가

 * 설      명 : 거래처별 판매단가를 등록하는 view
 ***************************************************************************/
Ext.define('iPlusERP.view.CO.WCO300.WCO306_VW', {
    extend: 'Ext.panel.Panel',
    xtype: 'WCO306_VW',

    controller: 'WCO306',
    viewModel: {
        type: 'WCO306'
    },

    layout: {
        type: 'vbox',
        align: 'stretch'
    },

    dockedItems: [
        {
            xtype: 'commonToolbar2'
        }
    ],

    tbar: [
        {
            xtype: 'fieldset',
            width: '100%',
            title: replaceLocale('상세검색'),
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
                                    xtype: 'textfield',
                                    itemId: 'txtSearchCustomerCode',
                                    fieldLabel: replaceLocale('거래처통합검색')
                                }
                            ]
                        }
                    ]
                },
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
                                    xtype: 'combobox',
                                    itemId: 'UnitPriceFlag',
                                    fieldLabel: replaceLocale('단가등록여부'),
                                    queryMode: 'local',
                                    displayField: 'CODE_NAME',
                                    valueField: 'CODE_ID',
                                    bind: {
                                        store: '{cboStoreUnitPriceFlag}'
                                    },
                                    value: '0'
                                }
                            ]
                        }
                    ]
                }
            ]
        }
    ],

    items: [
        {
            flex: 1,
            layout: {
                type: 'border',
                align: 'stretch'
            },
            items: [
                {
                    xtype: 'gridpanel',
                    itemId: 'gridCustInfor',
                    region: 'west',
                    width: 350,
                    minWidth: 350,
                    bind: {
                        store: '{storeCustInfor}'
                    },
                    split: true,
                    columns: [
                        {
                            xtype: 'rownumberer'
                        },
                        {
                            align: 'center',
                            width: 50,
                            dataIndex: 'MAT_CNT',
                            text: replaceLocale('등록</br>건수')
                        },
                        {
                            xtype: 'gridcolumn',
                            width: 140,
                            dataIndex: 'CUSTOMER_NAME',
                            text: replaceLocale('거래처명'),
                            renderer: function (value, meta, record) {
                                meta.tdCls = 'fontImpotantCls';
                                return value;
                            }
                        },
                        {
                            xtype: 'gridcolumn',
                            align: 'center',
                            dataIndex: 'BUSINESS_NO',
                            text: replaceLocale('사업자번호'),
                            renderer: 'onBusinessNoRenderer'
                        },
                        {
                            xtype: 'gridcolumn',
                            width: 120,
                            dataIndex: 'CUSTOMER_NAME_ABBR',
                            text: replaceLocale('거래처약어')
                        },
                        {
                            xtype: 'gridcolumn',
                            width: 120,
                            dataIndex: 'CUSTOMER_NAME_ENG',
                            text: replaceLocale('거래처영문명')
                        },
                        {
                            xtype: 'gridcolumn',
                            dataIndex: 'PRESIDENT_NAME',
                            width: 120,
                            align: 'center',
                            text: replaceLocale('대표자한글명')
                        },
                        {
                            xtype: 'gridcolumn',
                            width: 120,
                            dataIndex: 'PRESIDENT_NAME_ENG',
                            text: replaceLocale('대표자영문명')
                        },
                        {
                            xtype: 'datecolumn',
                            dataIndex: 'ESTABLISHMENT_DATE',
                            text: replaceLocale('설립일')
                        },
                        {
                            xtype: 'gridcolumn',
                            width: 120,
                            dataIndex: 'JURID_NO',
                            align: 'center',
                            text: replaceLocale('법인번호<br>(주민번호)'),
                            renderer: 'onJuridNoRenderer'
                        },
                        {
                            xtype: 'gridcolumn',
                            width: 120,
                            dataIndex: 'BUSINESS_STATUS_1',
                            text: replaceLocale('업태')
                        },
                        {
                            xtype: 'gridcolumn',
                            width: 120,
                            dataIndex: 'BUSINESS_ITEM_1',
                            text: replaceLocale('종목')
                        },
                        {
                            xtype: 'gridcolumn',
                            dataIndex: 'POST_CODE',
                            align: 'center',
                            text: replaceLocale('우편번호')
                        },
                        {
                            xtype: 'gridcolumn',
                            width: 250,
                            dataIndex: 'ADDRESS',
                            text: replaceLocale('주소한글')
                        },
                        {
                            xtype: 'gridcolumn',
                            width: 250,
                            dataIndex: 'ADDRESS_ENG',
                            text: replaceLocale('주소영문')
                        },
                        {
                            xtype: 'gridcolumn',
                            width: 120,
                            dataIndex: 'TELEPHONE_NO',
                            align: 'center',
                            text: replaceLocale('대표전화번호')
                        },
                        {
                            xtype: 'gridcolumn',
                            width: 120,
                            dataIndex: 'FACSIMILE_NO',
                            align: 'center',
                            text: replaceLocale('팩스번호')
                        },
                        {
                            xtype: 'gridcolumn',
                            dataIndex: 'HOMEPAGE',
                            width: 200,
                            text: replaceLocale('홈페이지')
                        },
                        {
                            xtype: 'gridcolumn',
                            width: 120,
                            dataIndex: 'EMAIL_ADDRESS',
                            text: replaceLocale('대표E-MAIL')
                        },
                        {
                            xtype: 'gridcolumn',
                            width: 80,
                            align: 'center',
                            dataIndex: 'CHARGE_EMP_NAME',
                            text: replaceLocale('주담당자')
                        },
                        {
                            xtype: 'gridcolumn',
                            width: 80,
                            align: 'center',
                            dataIndex: 'CHARGE_DEPT_NAME',
                            text: replaceLocale('담당부서')
                        }
                    ]
                },
                {
                    xtype: 'tabpanel',
                    flex: 1,
                    region: 'center',
                    scrollable: true,
                    bodyPadding: '5 5 0 5',
                    items: [
                        {
                            title: replaceLocale('판매단가 설정'),
                            layout: {
                                type: 'vbox',
                                align: 'stretch'
                            },
                            items: [
                                {
                                    xtype: 'gridpanel',
                                    itemId: 'gridUnitSales',
                                    flex: 2,
                                    title: replaceLocale('판매단가'),
                                    bind: {
                                        store: '{storeUnitSales}'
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
                                        {
                                            xtype: 'button',
                                            itemId: 'btn_AddMaterial',
                                            text: replaceLocale('품목 추가'),
                                            ui: 'btnCls_other2'
                                        },
                                    ],
                                    columns: [
                                        {
                                            xtype: 'rownumberer',
                                            text: replaceLocale('No')
                                        },
                                        {
                                            xtype: 'checkcolumn',
                                            dataIndex: 'CHECK_FLAG',
                                            headerCheckbox: true,
                                            text: replaceLocale('선택'),
                                            listeners: {
                                                beforecheckchange: function (column, rowIndex, checked, record) {
                                                    var grid = column.up('grid');
                                                    var store = grid.getStore();

                                                    if (record.crudState == 'C') {
                                                        if (!record.get('MATERIAL_CODE') || !record.get('MATERIAL_NAME')) {
                                                            store.remove(record);
                                                        }
                                                    }
                                                }
                                            }
                                        },
                                        {
                                            xtype: 'checkcolumn',
                                            dataIndex: 'DEFAULT_CUST',
                                            text: replaceLocale('기본')
                                        },
                                        {
                                            xtype: 'gridcolumn',
                                            align: 'center',
                                            width: 80,
                                            dataIndex: 'MATERIAL_CODE',
                                            text: replaceLocale('품목코드'),
                                            renderer: function (value, meta, record) {
                                                meta.tdCls = 'fontImpotantCls';
                                                return value;
                                            }
                                        },
                                        {
                                            xtype: 'gridcolumn',
                                            width: 300,
                                            dataIndex: 'MATERIAL_NAME',
                                            text: '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>'
                                                + replaceLocale('품목명'),
                                            cls: 'editColumnCls',
                                            editor: {
                                                xtype: 'textfield',
                                                enableKeyEvents: true,
                                                selectOnFocus: true,
                                                editable: true,
                                                triggers: {
                                                    search: {
                                                        cls: 'x-form-search-trigger',
                                                        handler: 'onSearchMaterial'
                                                    }
                                                },
                                                listeners: {
                                                    keyup: 'onKeyUpMaterial',
                                                    change: function (field, value) {
                                                        if (field.getValue().length == 0) {
                                                            field.setCodeValue('');
                                                        }
                                                    }
                                                }
                                            },
                                        },
                                        {
                                            xtype: 'gridcolumn',
                                            width: 150,
                                            dataIndex: 'MATERIAL_SPEC',
                                            text: replaceLocale('규격')
                                        },
                                        {
                                            xtype: 'gridcolumn',
                                            align: 'center',
                                            dataIndex: 'UPRICE_UNIT',
                                            text: replaceLocale('단가단위'),
                                            renderer: 'onRenderer_PriceUnit'
                                        },
                                        {
                                            xtype: 'gridcolumn',
                                            align: 'center',
                                            dataIndex: 'VAT_FLAG',
                                            text: '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>'
                                                + replaceLocale('부가세구분'),
                                            cls: 'editColumnCls',
                                            editor: {
                                                xtype: 'combo',
                                                queryMode: 'local',
                                                itemId: 'detailVatFlag',
                                                displayField: 'CODE_NAME',
                                                valueField: 'CODE_ID',
                                                editable: false,
                                                //allowBlank: false,
                                                bind: {
                                                    store: '{cboStore_VatFlag}'
                                                }
                                            },
                                            renderer: 'onRenderer_VatFlag'
                                        },
                                        {
                                            xtype: 'gridcolumn',
                                            align: 'center',
                                            width: 120,
                                            dataIndex: 'VAT_IN_FLAG',
                                            text: '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>'
                                                + replaceLocale('부가세포함여부'),
                                            cls: 'editColumnCls',
                                            editor: {
                                                xtype: 'combo',
                                                queryMode: 'local',
                                                itemId: 'detailVatInFlag',
                                                displayField: 'CODE_NAME',
                                                valueField: 'CODE_ID',
                                                editable: false,
                                                //allowBlank: false,
                                                bind: {
                                                    store: '{cboStore_VatInFlag}'
                                                }
                                            },
                                            renderer: 'onRenderer_VatInFlag'
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'INPUT_UPRICE',
                                            text: '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>'
                                                + replaceLocale('원화단가'),
                                            format: '0,000.00',
                                            cls: 'editColumnCls',
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'FOR_UPRICE',
                                            text: replaceLocale('외화단가'),
                                            format: '0,000.00',
                                            cls: 'editColumnCls'
                                        },
                                        {
                                            xtype: 'gridcolumn',
                                            align: 'center',
                                            dataIndex: 'CURRENCY_CODE',
                                            text: '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>'
                                                + replaceLocale('외화통화'),
                                            cls: 'editColumnCls',
                                            editor: {
                                                xtype: 'combo',
                                                queryMode: 'local',
                                                itemId: 'detailVatInFlag',
                                                displayField: 'CODE_NAME',
                                                valueField: 'CODE_ID',
                                                editable: false,
                                                //allowBlank: false,
                                                bind: {
                                                    store: '{cboStore_Currency}'
                                                }
                                            },
                                            renderer: 'onRenderer_Currency'
                                        },
                                        {
                                            xtype: 'datecolumn',
                                            dataIndex: 'APPLY_DATE',
                                            text: '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>'
                                                + replaceLocale('적용일'),
                                            cls: 'editColumnCls',
                                            editor: {
                                                xtype: 'datefield',
                                                format: 'Ymd',
                                                selectOnFocus: true,
                                                allowBlank: false
                                            }
                                        },
                                        {
                                            xtype: 'gridcolumn',
                                            align: 'center',
                                            dataIndex: 'BASE_NAME',
                                            text: replaceLocale('처리자')
                                        },
                                        {
                                            xtype: 'datecolumn',
                                            width: 130,
                                            dataIndex: 'OPTIME',
                                            text: replaceLocale('처리일시'),
                                            format: 'Y/m/d H:i',
                                            editor: null
                                        }
                                    ]
                                },
                                {

                                    xtype: 'gridpanel',
                                    title: replaceLocale('납품처설정'),
                                    flex: 1,
                                    itemId: 'grid_DELIVERY_Set',
                                    flex: 1,
                                    bind: {
                                        store: '{store_DELIVERY_Set}'
                                    },
                                    hidden: true,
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
                                            clicksToEdit: 1
                                        },
                                        {
                                            ptype: 'gridexporter'
                                        }
                                    ],
                                    tools: [
                                        {
                                            xtype: 'button',
                                            itemId: 'btn_Reg_Delivery',
                                            text: replaceLocale('저장'),
                                            ui: 'btnCls_other2'
                                        }
                                    ],
                                    tbar: [
                                        {
                                            xtype: 'textfield',
                                            itemId: 'tf_SELECT_ITEM',
                                            width: 450,
                                            fieldLabel: replaceLocale('선택품목')
                                        },
                                        {
                                            xtype: 'textfield',
                                            itemId: 'tf_SELECT_ITEM_CODE',
                                            fieldLabel: replaceLocale('선택품목코드'),
                                            hidden: true
                                        },
                                        {
                                            xtype: 'textfield',
                                            itemId: 'tf_CUSTOMER_CODE',
                                            fieldLabel: replaceLocale('거래처코드'),
                                            hidden: true
                                        },
                                        '->',
                                        {
                                            xtype: 'displayfield',
                                            value: '<font color="red"> * 선택건이 저장 되며, 선택을 해제하여 저장하면 삭제됩니다.</font>'
                                        },
                                    ],
                                    columns: [
                                        {
                                            xtype: 'rownumberer',
                                            text: replaceLocale('No')
                                        },
                                        {
                                            xtype: 'checkcolumn',
                                            dataIndex: 'SELECT_CHECK',
                                            text: replaceLocale('선택')
                                        },
                                        {
                                            xtype: 'gridcolumn',
                                            align: 'center',
                                            dataIndex: 'DELIVERY_CUST_CODE',
                                            text: replaceLocale('납품처코드')
                                        },
                                        {
                                            xtype: 'gridcolumn',
                                            width: 120,
                                            dataIndex: 'CUSTOMER_NAME',
                                            text: replaceLocale('납품처명')
                                        },
                                        {
                                            xtype: 'gridcolumn',
                                            align: 'center',
                                            dataIndex: 'BUSINESS_NO',
                                            text: replaceLocale('사업자번호'),
                                            renderer: 'onBusinessNoRenderer'
                                        },
                                        {
                                            xtype: 'gridcolumn',
                                            width: 350,
                                            dataIndex: 'DELIVERY_MEMO',
                                            text: replaceLocale('납품처주소')
                                        },
                                        {
                                            align: 'center',
                                            width: 70,
                                            dataIndex: 'ORDER_UNIT',
                                            text: replaceLocale('수주단위'),
                                            editor: {
                                                xtype: 'combo',
                                                queryMode: 'local',
                                                displayField: 'CODE_NAME_FULL',
                                                valueField: 'CODE_ID2',
                                                editable: false,
                                                allowBlank: false,
                                                // bind: {
                                                //     store: '{cboStore_SHIP_UNIT}'
                                                // }
                                            },
                                            exportRenderer: true,
                                            renderer: 'onRenderer_cboStore_SHIP_UNIT'
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'MIN_ORDER_QTY',
                                            text: replaceLocale('최소수주량')
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'MAX_ORDER_QTY',
                                            width: 90,
                                            text: replaceLocale('최대수주량')
                                        }
                                    ]
                                }
                            ]
                        },
                        {
                            title: replaceLocale('판매단가 이력'),
                            layout: {
                                type: 'vbox',
                                align: 'stretch'
                            },
                            items: [
                                {
                                    xtype: 'gridpanel',
                                    itemId: 'gridUnitSalesRecords',
                                    flex: 1,
                                    minHeight: 500,
                                    bind: {
                                        store: '{storeUnitSalesRecords}'
                                    },
                                    columns: [
                                        {
                                            xtype: 'rownumberer',
                                            text: replaceLocale('No')
                                        },
                                        {
                                            xtype: 'gridcolumn',
                                            align: 'center',
                                            defaultWidth: 70,
                                            dataIndex: 'MATERIAL_CODE',
                                            text: replaceLocale('품목코드'),
                                            renderer: function (value, meta, record) {
                                                meta.tdCls = 'fontImpotantCls';
                                                return value;
                                            }
                                        },
                                        {
                                            xtype: 'gridcolumn',
                                            align: 'left',
                                            style: 'text-align:center;',
                                            width: 200,
                                            dataIndex: 'MATERIAL_NAME',
                                            text: replaceLocale('품목명')
                                        },
                                        {
                                            xtype: 'gridcolumn',
                                            align: 'left',
                                            style: 'text-align:center;',
                                            width: 150,
                                            dataIndex: 'MATERIAL_SPEC',
                                            text: replaceLocale('규격')
                                        },
                                        {
                                            xtype: 'gridcolumn',
                                            align: 'center',
                                            minwidth: 90,
                                            dataIndex: 'VAT_FLAG_NM',
                                            text: replaceLocale('부가세구분')
                                        },
                                        {
                                            xtype: 'gridcolumn',
                                            align: 'center',
                                            width: 120,
                                            dataIndex: 'VAT_IN_FLAG_NM',
                                            text: replaceLocale('부가세포함여부')
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            align: 'end',
                                            style: 'text-align:center;',
                                            width: 90,
                                            dataIndex: 'INPUT_UPRICE',
                                            text: replaceLocale('원화단가'),
                                            format: '0,000.00',
                                            editor: {
                                                xtype: 'numberfield'
                                            }
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            align: 'end',
                                            style: 'text-align:center;',
                                            width: 90,
                                            dataIndex: 'FOR_UPRICE',
                                            text: replaceLocale('외화단가'),
                                            format: '0,000.00',
                                            editor: {
                                                xtype: 'numberfield'
                                            }
                                        },
                                        {
                                            xtype: 'gridcolumn',
                                            align: 'center',
                                            width: 80,
                                            dataIndex: 'CODE_NAME_FULL',
                                            text: replaceLocale('외화통화')
                                        },
                                        {
                                            xtype: 'gridcolumn',
                                            align: 'center',
                                            format: 'Y-m-d',
                                            width: 90,
                                            align: 'center',
                                            dataIndex: 'APPLY_DATE',
                                            text: replaceLocale('적용일')
                                        },
                                        {
                                            xtype: 'gridcolumn',
                                            align: 'center',
                                            width: 70,
                                            dataIndex: 'BASE_NAME',
                                            text: replaceLocale('처리자')
                                        },
                                        {
                                            xtype: 'datecolumn',
                                            width: 130,
                                            dataIndex: 'OPTIME',
                                            text: replaceLocale('처리일시'),
                                            format: 'Y/m/d H:i',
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