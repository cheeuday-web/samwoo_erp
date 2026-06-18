/***************************************************************************
 * 프로그램명 : 경영자정보>영업팀>매출그룹별 매출내역 
 * 파  일  명 : WEIS619_VW.js
 * 작  성  자 : 유은조
 * 작  성  일 : 2023.02.27
 * 수정이력 
 *    1. 
 *       - 수정자   : 박우재
 *       - 수정내역 : 2023.02.28
 *    2. 
 *       - 수정자   : 
 *       - 수정내역 : 

 * 설      명 : 거래처제품별 단가변동추이 view
 ***************************************************************************/
Ext.define('iPlusERP.view.WEIS610.WEIS619', {
    extend: 'Ext.panel.Panel',
    xtype: 'WEIS619',

    controller: 'WEIS619',
    viewModel: {
        type: 'WEIS619'
    },
    layout: {
        type: 'vbox',
        align: 'stretch'
    },
    dockedItems: [
    	{
			xtype: 'commonToolbar2',
		},
		{
            xtype: 'container',
            flex: 1,
            margin: '0 10 0 10',
            items: [
                {
                    xtype: 'fieldset',
                    flex: 1,
                    title: '조회조건',
                    collapsible: true,
                    layout: {
                        type: 'vbox',
                        align: 'stretch'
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
                                padding: '0 0 5px 0'
                            },
                            items: [
                            	{
                                	xtype: 'combobox',
                                    itemId: 'cbo_FactoryInfo',
                                    name: 'FACTORY_CODE',
		                            fieldLabel: '회사명',
		                            labelAlign: 'right',
		                            labelSeparator: ' ',
                                    labelWidth: 90,
									queryMode: 'local',
                                    margin: '0 25 0 0',
									displayField: 'FACTORY_NAME',
									valueField: 'FACTORY_CODE',
									bind: {
										store: '{cboStore_FactoryInfo}'
									},
									editable: false,
									enableKeyEvents: true,
									hidden: true
                                },
                                {
                                    xtype: 'datefield',
                                    itemId: 'dtFromdate',
                                    margin: 0,
                                    fieldLabel: '출하일',
                                    labelAlign: 'right',
                                    labelSeparator: ' ',
                                    labelWidth: 60,
                                    format: 'Y-m-d',
                                    editable: false,
                                    value: Ext.Date.add(new Date(),Ext.Date.MONTH, -1)
                                },
                                {
                                    xtype: 'label',
                                    padding: '5 7 0 7',
                                    text: '~'
                                },
                                {
                                    xtype: 'datefield',
                                    itemId: 'dtTodate',
                                    labelAlign: 'right',
                                    labelSeparator: ' ',
                                    labelWidth: 70,
                                    format: 'Y-m-d',
                                    editable: false,
                                    value: new Date()
                                },
                                {
                                    xtype: 'combobox',
                                    margin: '0 5 0 0',
                                    name : 'AGG_CUSTOMER',
                                    fieldLabel: '매출처그룹(520)',
                                    itemId	:'cboAGG_CUSTOMER',
                                    labelAlign: 'right',
		                            labelSeparator: ' ',
									queryMode: 'local',
									displayField: 'CODE_NAME_FULL',
									valueField: 'CODE_ID2',
									bind: {
										store: '{cboStore_Agg_Cust}'
									},
									editable: false,
									triggers: {
								        clear: {
			                                cls: 'x-form-clear-trigger',
					                        hideOnReadOnly: false,
			                                handler: 'onClearTriggerClick'
			                            }
			                        }
                                },
//                                {
//                                    xtype: 'textfield',
//                                    itemId: 'SearchOrdCus',
//                                    fieldLabel: '수주처',
//                                    labelAlign: 'right',
//                                    labelSeparator: ' ',
//                                    labelWidth: 90,
//                                    enableKeyEvents: true,
//                                    hidden: true
//                                },
//                                {
//                                    xtype: 'textfield',
//                                    itemId: 'SearchOrd',
//                                    fieldLabel: '영업담당',
//                                    labelAlign: 'right',
//                                    labelSeparator: ' ',
//                                    labelWidth: 90,
//                                    enableKeyEvents: true,
//                                    hidden: true
//                                },
                                {
                                    xtype: 'textfield',
                                    itemId: 'SearchItem',
                                    fieldLabel: '제품명',
                                    labelAlign: 'right',
                                    labelSeparator: ' ',
                                    labelWidth: 90,
                                    enableKeyEvents: true,
                                },
                                {
                                    xtype: 'checkboxfield',
                                    itemId: 'chkExtFlag',
                                    margin: '2 0 0 21px',
                                    labelAlign: 'right',
                                    boxLabel: '소계포함',
                                    value: true
                                },
                            ]
                        }
                    ]
                }
            ]
        }
	],
    items: [
    	{
            xtype: 'gridpanel',
            itemId: 'grid_01',
            flex: 1,
            bind: {
				store: '{store_01}'
			},
			viewConfig: {
				emptyText: '<center>' + '데이터가 없습니다.' + '</center>',
				stripeRows: false,
				enableTextSelection: false,
				getRowClass: function (record) {
					if(record.get('LEVEL') == 2 || record.get('LEVEL') == 3){
						return 'boldText8';
					}
					
				}
			},
			plugins: [
				{
					ptype: 'gridexporter'
				}
			],
			features: [
				{
					ftype: 'summary',
		        	dock: 'bottom'
				},
				{
					id: 'group_01',
					ftype: 'groupingsummary',
					groupHeaderTpl: '{name} {MATERIAL_NAME}',
					hideGroupedHeader: true,
					enableGroupingMenu: false,
					collapsible: false
				},
			],
            columns: [
            	{
                     xtype: 'rownumberer',
                     style: 'text-align:center;',
                     width: 50,
                     align: 'center',
                     dataIndex: '',
                     text: 'No'
                     
                },
                {
                     xtype: 'gridcolumn',
                     dataIndex: 'CUSTOMER_CODE',
                     text: '수주처코드',
                     style: 'text-align:center;',
                     align: 'center',
                     width: 90
                },
                {
                    xtype: 'gridcolumn',
                    dataIndex: 'CUSTOMER_NAME',
                    text: '수주처',
                    style: 'text-align:center;',
                    align: 'left',
                    width: 150

                },
                {

                    xtype: 'gridcolumn',
                    dataIndex: 'BUSINESS_NO',
                    text: '사업자 <br> 등록번호',
                    style: 'text-align:center;',
                    align: 'center',
                    width: 120,
                },
                {

                    xtype: 'gridcolumn',
                    dataIndex: 'SALES_GROUP_NAME',
                    text: '매출처<br>그룹',
                    style: 'text-align:center;',
                    align: 'left',
                    width: 80,
                },
                {

                    xtype: 'gridcolumn',
                    dataIndex: 'ISSUE_DATE',
                    text: '세금계산서<br>발행일',
                    align: 'center',
                    width: 100,
                    renderer: function(value, meta, record) {
						if (value.replace(/\s/g,"") != "") {
							value = value.substring(0,4) + '-' + value.substring(4,6) + '-' + value.substring(6,8);
						}
						return value;
					},
					hidden: true
                },
                
                {

                    xtype: 'gridcolumn',
                    dataIndex: 'DELETE_GBN',
                    text: '품목단종',
                    style: 'text-align:center;',
                    align: 'center',
                    width: 80,
                },
                {

                    xtype: 'gridcolumn',
                    dataIndex: 'MATERIAL_CODE',
                    text: '품목코드',
                    style: 'text-align:center;',
                    align: 'center',
                    width: 80,
                },
                {

                    xtype: 'gridcolumn',
                    dataIndex: 'MATERIAL_NAME',
                    text: '품목명',
                    style: 'text-align:center;',
                    align: 'left',
                    width: 160,
                },
                {

                    xtype: 'gridcolumn',
                    dataIndex: 'ITEM_SPEC',
                    text: '규격',
                    style: 'text-align:center;',
                    align: 'left',
                    width: 130,
                },
                {

                    xtype: 'gridcolumn',
                    dataIndex: 'UNIT_NAME',
                    text: '출하 <br> 단위',
                    style: 'text-align:center;',
                    align: 'center',
                    width: 60,
                },
                {

                    xtype: 'numbercolumn',
                    dataIndex: 'ORDER_UPRICE',
                    text: '단가',
                    style: 'text-align:center;',
                    align: 'end',
                    width: 90,
                    format: '0,000',
                    hidden: true
                },
                {

                    xtype: 'numbercolumn',
                    dataIndex: 'ORDER_QTY',
                    text: '수량',
                    style: 'text-align:center;',
                    align: 'end',
                    width: 80,
                    format: '0,000'
                },
                {

                    xtype: 'numbercolumn',
                    dataIndex: 'ORDER_AMOUNT',
                    text: '공급가액',
                    style: 'text-align:center;',
                    align: 'end',
                    width: 100,
                    format: '0,000'
                },
                {

                    xtype: 'gridcolumn',
                    dataIndex: 'BASE_NAME',
                    text: '영업담당',
                    style: 'text-align:center;',
                    align: 'center',
                    width: 80,
                },
                {

                    xtype: 'gridcolumn',
                    dataIndex: 'CUST_GROUP_OEM_NAME',
                    text: 'OEM',
                    style: 'text-align:center;',
                    align: 'center',
                    width: 80,
                    hidden: true
                },
            ]
        }
    ]
});