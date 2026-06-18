/***************************************************************************
 * 프로그램명 : 기준정보>공통관리>사업장등록
 * 파  일  명 : WCO108_VW.js
 * 작  성  자 : 박선희
 * 작  성  일 : 2019.01.11
 * 수정이력 
 *    1. 2019.01.11
 *       - 수정자   : 박선희
 *       - 수정내역 : 

 * 설      명 : 사업장등록을하는 view
 ***************************************************************************/

Ext.define('iPlusERP.view.CO.WCO100.WCO108_VW', {
    extend: 'Ext.panel.Panel',
    xtype: 'WCO108_VW',

    requires: ['iPlusERP.controller.CO.WCO100.WCO108_CT', 'iPlusERP.store.CO.WCO100.WCO108_ST'],
    controller: 'WCO108_CT',
    viewModel: {
        type: 'WCO108_ST',
    },
    layout: {
        type: 'hbox',
        align: 'stretch',
    },
    dockedItems: [
        {
            xtype: 'commonToolbar2',
        },
    ],
    items: [
        {
            xtype: 'gridpanel',
            itemId: 'grid_01',
            region: 'west',
            width: 360,
            minWidth: 360,
            title: '사업장등록 목록',
            flex: 1,
            padding: '0 10 10 10',
            bind: {
                store: '{gridStore_01}',
            },
            columnLines: true,
            viewConfig: {
                emptyText: '<center>데이터가 없습니다.</center>',
                stripeRows: true,
                enableTextSelection: true,
                getRowClass: function (record) {
                    if (record.get('DELETE_FLAG') == '1') {
                        return 'boldText3';
                    } else {
                        return 'boldText2';
                    }
                },
            },
            plugins: [
                {
                    ptype: 'gridexporter',
                },
            ],
            columns: [
                {
                    xtype: 'rownumberer',
                    text: 'No',
                },
                {
                    xtype: 'gridcolumn',
                    style: 'text-align:center;',
                    flex: 1,
                    dataIndex: 'CUSTOMER_CODE',
                    text: '사업장코드',
                    exportStyle: {
                        width: 400,
                    },
                },
                {
                    xtype: 'gridcolumn',
                    style: 'text-align:center;',
                    flex: 1,
                    dataIndex: 'CUSTOMER_NAME',
                    text: '사업장명',
                    exportStyle: {
                        width: 400,
                    },
                },
            ],
        },
        {
            xtype: 'form',
            itemId: 'form_Detail',
            title: '세부정보',
            flex: 2,
            layout: {
                type: 'vbox',
                align: 'stretch',
            },
            trackResetOnLoad: true, // form loadRecord시 초기값을 변경해줌
            items: [
                {
                    xtype: 'fieldset',
                    title: '기본정보',
                    margin: '0 10 0 10',
                    padding: '0 5 5 5',
                    collapsible: true,
                    layout: {
                        type: 'vbox',
                        align: 'stretch',
                    },
                    items: [
                        {
                            xtype: 'fieldcontainer',
                            flex: 1,
                            margin: 0,
                            fieldLabel: 'Label',
                            hideLabel: true,
                            layout: {
                                type: 'hbox',
                                align: 'stretch',
                                padding: '0 0 1px 0',
                            },
                            items: [
                                {
                                    xtype: 'textfield',
                                    name: 'CUSTOMER_CODE',
                                    margin: '0 25 0 0',
                                    fieldLabel: '사업장코드',
                                    beforeLabelTextTpl: ['<span style="color:red;font-weight:bold" data-qtip="Required">*</span>'],
                                    labelAlign: 'right',
                                    labelSeparator: ' ',
                                    labelWidth: 120,
                                    readOnly: true,
                                },
                            ],
                        },
                        {
                            xtype: 'fieldcontainer',
                            flex: 1,
                            margin: 0,
                            fieldLabel: 'Label',
                            hideLabel: true,
                            layout: {
                                type: 'hbox',
                                align: 'stretch',
                                padding: '0 0 1px 0',
                            },
                            items: [
                                {
                                    xtype: 'textfield',
                                    name: 'CUSTOMER_NAME',
                                    margin: '0 25 0 0',
                                    width: 645,
                                    fieldLabel: '사업장명(한글)',
                                    beforeLabelTextTpl: ['<span style="color:red;font-weight:bold" data-qtip="Required">*</span>'],
                                    labelAlign: 'right',
                                    labelSeparator: ' ',
                                    labelWidth: 120,
                                    allowBlank: false,
                                },
                            ],
                        },
                        {
                            xtype: 'fieldcontainer',
                            flex: 1,
                            margin: 0,
                            fieldLabel: 'Label',
                            hideLabel: true,
                            layout: {
                                type: 'hbox',
                                align: 'stretch',
                                padding: '0 0 1px 0',
                            },
                            items: [
                                {
                                    xtype: 'textfield',
                                    name: 'CUST_NAME_ENG',
                                    margin: '0 25 0 0',
                                    width: 645,
                                    fieldLabel: '사업장명(영문)',
                                    labelAlign: 'right',
                                    labelSeparator: ' ',
                                    labelWidth: 120,
                                },
                            ],
                        },
                        {
                            xtype: 'fieldcontainer',
                            flex: 1,
                            margin: 0,
                            fieldLabel: 'Label',
                            hideLabel: true,
                            layout: {
                                type: 'hbox',
                                align: 'stretch',
                                padding: '0 0 1px 0',
                            },
                            items: [
                                {
                                    xtype: 'combobox',
                                    itemId: 'cboBUSINESS_KIND1',
                                    name: 'BUSINESS_KIND1',
                                    margin: '0 25 0 0',
                                    fieldLabel: '사업장구분1',
                                    beforeLabelTextTpl: ['<span style="color:red;font-weight:bold" data-qtip="Required">*</span>'],
                                    labelAlign: 'right',
                                    labelSeparator: ' ',
                                    labelWidth: 120,
                                    queryMode: 'local',
                                    displayField: 'KIND_NAME1',
                                    valueField: 'KIND_CODE1',
                                    bind: {
                                        store: '{cboStore_BUSINESS_KIND1}',
                                    },
                                    editable: false,
                                    allowBlank: false,
                                },
                                {
                                    xtype: 'combobox',
                                    itemId: 'cboBUSINESS_KIND2',
                                    name: 'BUSINESS_KIND2',
                                    margin: '0 25 0 0',
                                    fieldLabel: '사업장구분2',
                                    beforeLabelTextTpl: ['<span style="color:red;font-weight:bold" data-qtip="Required">*</span>'],
                                    labelAlign: 'right',
                                    labelSeparator: ' ',
                                    labelWidth: 150,
                                    queryMode: 'local',
                                    displayField: 'KIND_NAME2',
                                    valueField: 'KIND_CODE2',
                                    bind: {
                                        store: '{cboStore_BUSINESS_KIND2}',
                                    },
                                    editable: false,
                                    allowBlank: false,
                                },
                            ],
                        },
                        {
                            xtype: 'fieldcontainer',
                            flex: 1,
                            margin: 0,
                            fieldLabel: 'Label',
                            hideLabel: true,
                            layout: {
                                type: 'hbox',
                                align: 'stretch',
                                padding: '0 0 1px 0',
                            },
                            items: [
                                {
                                    xtype: 'textfield',
                                    name: 'BUSINESS_NO',
                                    margin: '0 25 0 0',
                                    fieldLabel: '사업자등록번호',
                                    labelAlign: 'right',
                                    labelSeparator: ' ',
                                    labelWidth: 120,
                                },
                                {
                                    xtype: 'textfield',
                                    name: 'JURID_NO',
                                    margin: '0 25 0 0',
                                    fieldLabel: '법인번호',
                                    labelAlign: 'right',
                                    labelSeparator: ' ',
                                    labelWidth: 150,
                                },
                            ],
                        },
                        {
                            xtype: 'fieldcontainer',
                            flex: 1,
                            margin: 0,
                            fieldLabel: 'Label',
                            hideLabel: true,
                            layout: {
                                type: 'hbox',
                                align: 'stretch',
                                padding: '0 0 1px 0',
                            },
                            items: [
                                {
                                    xtype: 'textfield',
                                    name: 'BUSINESS_STATUS_1',
                                    margin: '0 25 0 0',
                                    fieldLabel: '업태',
                                    labelAlign: 'right',
                                    labelSeparator: ' ',
                                    labelWidth: 120,
                                },
                                {
                                    xtype: 'textfield',
                                    name: 'BUSINESS_ITEM_1',
                                    margin: '0 25 0 0',
                                    fieldLabel: '종목',
                                    labelAlign: 'right',
                                    labelSeparator: ' ',
                                    labelWidth: 150,
                                },
                            ],
                        },
                        {
                            xtype: 'fieldcontainer',
                            flex: 1,
                            margin: 0,
                            fieldLabel: 'Label',
                            hideLabel: true,
                            layout: {
                                type: 'hbox',
                                align: 'stretch',
                                padding: '0 0 1px 0',
                            },
                            items: [
                                {
                                    xtype: 'textfield',
                                    itemId: 'tf_POST_CODE',
                                    name: 'POST_CODE',
                                    margin: '0 20 0 0',
                                    width: 225,
                                    fieldLabel: '주소(한글)',
                                    labelAlign: 'right',
                                    labelSeparator: ' ',
                                    labelWidth: 120,
                                    triggers: {
                                        search: {
                                            cls: 'x-form-search-trigger',
                                            handler: 'onOpenWindow'
                                        }
                                    },
                                    editable: false,
                                },
                                {
                                    xtype: 'textfield',
                                    name: 'ADDRESS',
                                    margin: '',
                                    width: 400,
                                    fieldLabel: '',
                                    labelAlign: 'right',
                                    labelSeparator: ' ',
                                    labelWidth: 90,
                                },
                            ],
                        },
                        {
                            xtype: 'fieldcontainer',
                            flex: 1,
                            margin: 0,
                            fieldLabel: 'Label',
                            hideLabel: true,
                            layout: {
                                type: 'hbox',
                                align: 'stretch',
                                padding: '0 0 1px 0',
                            },
                            items: [
                                {
                                    xtype: 'textfield',
                                    name: 'ADDRESS_ENG',
                                    margin: '0 20 0 0',
                                    width: 645,
                                    fieldLabel: '주소(영문)',
                                    labelAlign: 'right',
                                    labelSeparator: ' ',
                                    labelWidth: 120,
                                },
                            ],
                        },
                        {
                            xtype: 'fieldcontainer',
                            flex: 1,
                            margin: 0,
                            fieldLabel: 'Label',
                            hideLabel: true,
                            layout: {
                                type: 'hbox',
                                align: 'stretch',
                                padding: '0 0 1px 0',
                            },
                            items: [
                                {
                                    xtype: 'textfield',
                                    name: 'TELEPHONE_NO',
                                    margin: '0 25 0 0',
                                    fieldLabel: '전화번호',
                                    labelAlign: 'right',
                                    labelSeparator: ' ',
                                    labelWidth: 120,
                                },
                                {
                                    xtype: 'textfield',
                                    name: 'FACSIMILE_NO',
                                    margin: '0 25 0 0',
                                    fieldLabel: 'FAX번호',
                                    labelAlign: 'right',
                                    labelSeparator: ' ',
                                    labelWidth: 150,
                                },
                            ],
                        },
                        {
                            xtype: 'fieldcontainer',
                            flex: 1,
                            margin: 0,
                            fieldLabel: 'Label',
                            hideLabel: true,
                            layout: {
                                type: 'hbox',
                                align: 'stretch',
                                padding: '0 0 1px 0',
                            },
                            items: [
                                {
                                    xtype: 'textfield',
                                    name: 'TAX_OFFICE_CODE',
                                    margin: '0 25 0 0',
                                    fieldLabel: '신고세무서코드',
                                    labelAlign: 'right',
                                    labelSeparator: ' ',
                                    labelWidth: 120,
                                    hidden: true,
                                },
                                {
                                    xtype: 'textfield',
                                    itemId: 'TAX_OFFICE_NAME',
                                    name: 'TAX_OFFICE_NAME',
                                    margin: '0 25 0 0',
                                    fieldLabel: '신고세무서',
                                    fieldGubun: '641',
                                    labelAlign: 'right',
                                    labelSeparator: ' ',
                                    labelWidth: 120,
                                    editable: false,
                                    triggers: {
                                        search: {
                                            cls: 'x-form-search-trigger',
                                            handler: 'onOpenWindow'
                                        }
                                    }
                                },
                                {
                                    xtype: 'combobox',
                                    itemId: 'REGIST_FACTORY_CODE',
                                    name: 'REGIST_FACTORY_CODE',
                                    margin: '0 25 0 0',
                                    fieldLabel: '신고사업장',
                                    labelAlign: 'right',
                                    labelSeparator: ' ',
                                    labelWidth: 150,
                                    queryMode: 'local',
                                    displayField: 'CUSTOMER_NAME',
                                    valueField: 'CUSTOMER_CODE',
                                    bind: {
                                        store: '{cboStore_CUSTOMER}',
                                    },
                                    editable: false,
                                },
                            ],
                        },
                        {
                            xtype: 'fieldcontainer',
                            flex: 1,
                            margin: 0,
                            fieldLabel: 'Label',
                            hideLabel: true,
                            layout: {
                                type: 'hbox',
                                align: 'stretch',
                                padding: '0 0 1px 0',
                            },
                            items: [
                                {
                                    xtype: 'textfield',
                                    name: 'ELECT_REGIST_ID',
                                    margin: '0 25 0 0',
                                    fieldLabel: '전자신고ID',
                                    labelAlign: 'right',
                                    labelSeparator: ' ',
                                    labelWidth: 120,
                                },
                                {
                                    xtype: 'textfield',
                                    name: 'MAIN_KIND_CODE',
                                    margin: '0 25 0 0',
                                    fieldLabel: '주업종코드',
                                    labelAlign: 'right',
                                    labelSeparator: ' ',
                                    labelWidth: 150,
                                },
                            ],
                        },
                        {
                            xtype: 'fieldcontainer',
                            flex: 1,
                            margin: 0,
                            fieldLabel: 'Label',
                            hideLabel: true,
                            layout: {
                                type: 'hbox',
                                align: 'stretch',
                                padding: '0 0 1px 0',
                            },
                            items: [
                                {
                                    xtype: 'textfield',
                                    name: 'TAX_DEPUTY_NAME',
                                    margin: '0 25 0 0',
                                    fieldLabel: '세무대리인 명',
                                    labelAlign: 'right',
                                    labelSeparator: ' ',
                                    labelWidth: 120,
                                },
                                {
                                    xtype: 'textfield',
                                    name: 'TAX_DEPUTY_BUSINO',
                                    margin: '0 25 0 0',
                                    fieldLabel: '세무대리인 사업자 번호',
                                    labelAlign: 'right',
                                    labelSeparator: ' ',
                                    labelWidth: 150,
                                },
                            ],
                        },
                        {
                            xtype: 'fieldcontainer',
                            flex: 1,
                            margin: 0,
                            fieldLabel: 'Label',
                            hideLabel: true,
                            layout: {
                                type: 'hbox',
                                align: 'stretch',
                                padding: '0 0 1px 0',
                            },
                            items: [
                                {
                                    xtype: 'textfield',
                                    name: 'TAX_DEPUTY_TELNO',
                                    margin: '0 25 0 0',
                                    fieldLabel: '세무대리인 전화번호',
                                    labelAlign: 'right',
                                    labelSeparator: ' ',
                                    labelWidth: 120,
                                },
                                {
                                    xtype: 'textfield',
                                    name: 'TAX_DEPUTY_FAXNO',
                                    margin: '0 25 0 0',
                                    fieldLabel: '세무대리인 FAX번호',
                                    labelAlign: 'right',
                                    labelSeparator: ' ',
                                    labelWidth: 150,
                                },
                            ],
                        },
                        {
                            xtype: 'fieldcontainer',
                            flex: 1,
                            margin: 0,
                            fieldLabel: 'Label',
                            hideLabel: true,
                            layout: {
                                type: 'hbox',
                                align: 'stretch',
                                padding: '0 0 1px 0',
                            },
                            items: [
                                {
                                    xtype: 'textfield',
                                    name: 'TAX_DEPUTY_MOBNO',
                                    margin: '0 25 0 0',
                                    fieldLabel: '세무대리인 이동전화',
                                    labelAlign: 'right',
                                    labelSeparator: ' ',
                                    labelWidth: 120,
                                },
                                {
                                    xtype: 'textfield',
                                    name: 'TAX_DEPUTY_EMAIL',
                                    margin: '0 25 0 0',
                                    fieldLabel: '세무대리인 E-MAIL',
                                    labelAlign: 'right',
                                    labelSeparator: ' ',
                                    labelWidth: 150,
                                },
                            ],
                        },
                        {
                            xtype: 'fieldcontainer',
                            flex: 1,
                            margin: 0,
                            fieldLabel: 'Label',
                            hideLabel: true,
                            layout: {
                                type: 'hbox',
                                align: 'stretch',
                                padding: '0 0 1px 0',
                            },
                            items: [
                                {
                                    xtype: 'checkboxfield',
                                    name: 'HR_FLAG',
                                    itemId: 'HR_FLAG',
                                    margin: '0 170 0 30',
                                    boxLabel: '인사모듈',
                                    labelAlign: 'right',
                                },
                                {
                                    xtype: 'checkboxfield',
                                    name: 'AC_FLAG',
                                    itemId: 'AC_FLAG',
                                    margin: '0 170 0 30',
                                    boxLabel: '회계모듈',
                                    labelAlign: 'right',
                                },
                                {
                                    xtype: 'checkboxfield',
                                    name: 'MT_FLAG',
                                    itemId: 'MT_FLAG',
                                    margin: '0 170 0 30',
                                    boxLabel: '물류모듈',
                                    labelAlign: 'right',
                                },
                            ],
                        },
                    ],
                },
            ],
        },
    ],
});
