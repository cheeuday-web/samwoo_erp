/***************************************************************************
 * 프로그램명 : 생산 CPAA현황 WIN
 * 파  일  명 : WSA321_WIN01_VW
 * 작  성  자 : 김유진
 * 작  성  일 : 2023.09.14
 * 수정이력 
 *    1. 
 *       - 수정자   : 
 *       - 수정내역 : 

 * 설      명 : 생산 CPAA현황 WIN view
 ***************************************************************************/
Ext.define('iPlusERP.view.SA.WSA320.WSA321_WIN01_VW', {
    extend: 'Ext.window.Window',
    xtype: 'WSA321_WIN01_VW',
    title: replaceLocale('생산 CAPA 현황'),

    controller: 'WSA321_WIN01',
    viewModel: 'WSA321_WIN01',

    width: 1400,
    height: '70%',
    minHeight: 600,

    layout: {
        type: 'vbox',
        align: 'stretch',
    },

    tbar: [
        {
            xtype: 'fieldset',
            flex: 1,
            title: replaceLocale('상세검색'),
            collapsible: true,
            layout: {
                type: 'hbox',
                align: 'stretch',
            },
            defaults: {
                anchor: '100%',
                flex: 1,
                fieldDefaults: {
                    labelSeparator: '',
                },
            },
            items: [
                {
                    xtype: 'fieldcontainer',
                    layout: {
                        type: 'hbox',
                        align: 'stretch',
                    },
                    items: [
						{
                            xtype: 'fieldcontainer',
                            layout: 'hbox',
                            defaults: {
                                margin: '0 5 5 0',
                            },
                            fieldLabel: replaceLocale('사업부'),
                            items: [
                                {
									xtype: 'tagfield',
			                        itemId: 'cboPlant',
			                        emptyText: replaceLocale('사업장'),									
			                        inputAttrTpl: '사업장',
			                        queryMode: 'local',
			                        displayField: 'CODE_NAME',
			                        valueField: 'CODE_ID',
			                        bind: {
			                          store: '{storeCombo_Plant}',
			                        },
			                        publishes: 'value',
			                        editable: true,
			                        value: ['001', '002', '003'],
			                        forceSelection: true,
			                        filterPickList: true,
                                },
                            ],
                        },
                        {
                            xtype: 'fieldcontainer',
                            layout: 'hbox',
                            defaults: {
                                margin: '0 5 5 0',
                            },
                            fieldLabel: replaceLocale('기준일'),
                            items: [
                                {
                                    xtype: 'datefield',
                                    itemId: 'df_Search01_ToDate',
                                    emptyText: 'From',
                                    width: 130,
                                    value: new Date(),
                                    padding: '5 0',
                                },
                                {
                                    xtype: 'datefield',
                                    itemId: 'df_Search01_FromDate',
                                    emptyText: 'To',
                                    width: 130,
                                    value: Ext.Date.add(new Date(), Ext.Date.MONTH, 1),
                                },
                            ],
                        }						
                    ],
                },
            ],
        },
    ],

    items: [
        {
            xtype: 'gridpanel',
            title: replaceLocale('생산 CAPA 현황'),
            itemId: 'gridCapaList',
            //stateId: 'WSA327_grid_01',
            flex: 1,
            margin: '5 0 0 0',
            bind: {
                store: '{storeCapaList}',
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
                    clicksToEdit: 1,
                },
                {
                    ptype: 'gridexporter',
                },
            ],
            features: [
                {
                    ftype: 'summary',
                    dock: 'bottom',
                },
            ],
            tools: [
                {
                    xtype: 'button',
                    text: replaceLocale('조회'),
                    itemId: 'btn_Move_WSA312',
                    margin: '0 5 0 0',
                    ui: 'btnCls_other2',
                    handler: 'onView',
                },
				{
	                xtype: 'button',
	                text: replaceLocale('닫기'),
	                ui: 'btnCls_other2',
	                listeners: {
	                    click: function (btn) {
	                        btn.up('window').close();
	                    },
	                },
	            },
            ],
            columns: [
                {
                    xtype: 'rownumberer'
                },
                {
                    xtype: 'datecolumn',
                    text: replaceLocale('일자'),
					align: 'center',
                    dataIndex: 'PROD_DATE',
                    editor: null,
                    summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        return '합계';
                    },
                },
				{
                    text: replaceLocale('사업장'),
                    dataIndex: 'PLANT_NAME',
					align: 'center',
					width : 70,
                    editor: null,
                },				
                {
                    text: replaceLocale('사내CAPA'),
                    columns: [
						{
							xtype: 'numbercolumn',
		                    text: replaceLocale('보유<br>인원'),
		                    dataIndex: 'WORKER_CNT1',
							width : 60,
							editor: null,
		                    summaryType: 'sum',
		                    format: '0,000',
		                    summaryRenderer: function (value, summaryData, dataIndex) {
		                        return Ext.util.Format.number(value, '0,000');
		                    },
		                },
                        {
                            xtype: 'numbercolumn',
                            text: replaceLocale('보유(H)'),
                            dataIndex: 'STD_CAPA1',
							width : 80,
                            editor: null,
                            summaryType: 'sum',
                            format: '0,000',
                            summaryRenderer: function (value, summaryData, dataIndex) {
                                return Ext.util.Format.number(value, '0,000');
                            },
                        },
                        {
                            xtype: 'numbercolumn',
                            text: replaceLocale('계획(H)'),
                            dataIndex: 'PLAN_CAPA1',
							width : 80,
                            editor: null,
                            summaryType: 'sum',
                            format: '0,000',
                            summaryRenderer: function (value, summaryData, dataIndex) {
                                return Ext.util.Format.number(value, '0,000');
                            },
                        },
                        {
                            xtype: 'numbercolumn',
                            text: replaceLocale('잔여(H)'),
                            dataIndex: 'REST_CAPA1',
							width : 80,
                            editor: null,
                            summaryType: 'sum',
                            format: '0,000',
                            summaryRenderer: function (value, summaryData, dataIndex) {
                                return Ext.util.Format.number(value, '0,000');
                            },
                        },
                        {
                            xtype: 'widgetcolumn',
                            text: replaceLocale('계획률(%)'),
							width : 100,
							align: 'center',
                            widget: {
                                xtype: 'progressbarwidget',
                                bind: '{record.CAPA_RATIO1}',
                                textTpl: ['{percent:number("0")}%'],
                            },
                            summaryRenderer: function (value, summaryData, dataIndex, meta) {
                                meta.tdStyle = 'padding-top:5px;text-align:right';
                                var per = (this.up('grid').getStore().sum('PLAN_CAPA1') / this.up('grid').getStore().sum('STD_CAPA1')) * 100;

                                if (this.up('grid').getStore().sum('STD_CAPA1') == '0') {
                                    return '0%';
                                } else {
                                    if (per > 0) {
                                        return Ext.util.Format.number(per, '0,000%');
                                    }
                                }
                            },
                        },
                    ],
                },

                {
                    text: replaceLocale('외주CAPA'),
                    columns: [
						{
							xtype: 'numbercolumn',
		                    text: replaceLocale('보유<br>인원'),
		                    dataIndex: 'WORKER_CNT2',
							width : 60,
							editor: null,
		                    summaryType: 'sum',
		                    format: '0,000',
		                    summaryRenderer: function (value, summaryData, dataIndex) {
		                        return Ext.util.Format.number(value, '0,000');
		                    },
		                },
                        {
                            xtype: 'numbercolumn',
                            text: replaceLocale('보유(H)'),
                            dataIndex: 'STD_CAPA2',
							width : 80,
                            editor: null,
                            summaryType: 'sum',
                            format: '0,000',
                            summaryRenderer: function (value, summaryData, dataIndex) {
                                return Ext.util.Format.number(value, '0,000');
                            },
                        },
                        {
                            xtype: 'numbercolumn',
                            text: replaceLocale('계획(H)'),
                            dataIndex: 'PLAN_CAPA2',
							width : 80,
                            editor: null,
                            summaryType: 'sum',
                            format: '0,000',
                            summaryRenderer: function (value, summaryData, dataIndex) {
                                return Ext.util.Format.number(value, '0,000');
                            },
                        },
                        {
                            xtype: 'numbercolumn',
                            text: replaceLocale('잔여(H)'),
                            dataIndex: 'REST_CAPA2',
							width : 80,
                            editor: null,
                            summaryType: 'sum',
                            format: '0,000',
                            summaryRenderer: function (value, summaryData, dataIndex) {
                                return Ext.util.Format.number(value, '0,000');
                            },
                        },
                        {
                            xtype: 'widgetcolumn',
                            text: replaceLocale('계획률(%)'),
							width : 100,
							align: 'center',
                            widget: {
                                xtype: 'progressbarwidget',
                                bind: '{record.CAPA_RATIO2}',
                                textTpl: ['{percent:number("0")}%'],
                            },
                            summaryRenderer: function (value, summaryData, dataIndex, meta) {
                                meta.tdStyle = 'padding-top:5px;text-align:right';
                                var per = (this.up('grid').getStore().sum('PLAN_CAPA2') / this.up('grid').getStore().sum('STD_CAPA2')) * 100;

                                if (this.up('grid').getStore().sum('STD_CAPA2') == '0') {
                                    return '0%';
                                } else {
                                    if (per > 0) {
                                        return Ext.util.Format.number(per, '0,000%');
                                    }
                                }
                            },
                        },
                    ],
                },
				{
                    text: replaceLocale('합계CAPA'),
                    columns: [
						{
							xtype: 'numbercolumn',
		                    text: replaceLocale('보유<br>인원'),
		                    dataIndex: 'WORKER_CNT0',
							width : 60,
							editor: null,
		                    summaryType: 'sum',
		                    format: '0,000',
		                    summaryRenderer: function (value, summaryData, dataIndex) {
		                        return Ext.util.Format.number(value, '0,000');
		                    },
		                },
                        {
                            xtype: 'numbercolumn',
                            text: replaceLocale('보유(H)'),
                            dataIndex: 'STD_CAPA0',
							width : 80,
                            editor: null,
                            summaryType: 'sum',
                            format: '0,000',
                            summaryRenderer: function (value, summaryData, dataIndex) {
                                return Ext.util.Format.number(value, '0,000');
                            },
                        },
                        {
                            xtype: 'numbercolumn',
                            text: replaceLocale('계획(H)'),
                            dataIndex: 'PLAN_CAPA0',
							width : 80,
                            editor: null,
                            summaryType: 'sum',
                            format: '0,000',
                            summaryRenderer: function (value, summaryData, dataIndex) {
                                return Ext.util.Format.number(value, '0,000');
                            },
                        },
                        {
                            xtype: 'numbercolumn',
                            text: replaceLocale('잔여(H)'),
                            dataIndex: 'REST_CAPA0',
							width : 80,
							align: 'center',
                            editor: null,
                            summaryType: 'sum',
                            format: '0,000',
                            summaryRenderer: function (value, summaryData, dataIndex) {
                                return Ext.util.Format.number(value, '0,000');
                            },
                        },
                        {
                            xtype: 'widgetcolumn',
                            text: replaceLocale('계획률(%)'),
							width : 100,
                            widget: {
                                xtype: 'progressbarwidget',
                                bind: '{record.CAPA_RATIO0}',
                                textTpl: ['{percent:number("0")}%'],
                            },
                            summaryRenderer: function (value, summaryData, dataIndex, meta) {
                                meta.tdStyle = 'padding-top:5px;text-align:right';
                                var per = (this.up('grid').getStore().sum('PLAN_CAPA0') / this.up('grid').getStore().sum('STD_CAPA0')) * 100;

                                if (this.up('grid').getStore().sum('STD_CAPA0') == '0') {
                                    return '0%';
                                } else {
                                    if (per > 0) {
                                        return Ext.util.Format.number(per, '0,000%');
                                    }
                                }
                            },
                        },
                    ],
                },
            ],
        },
    ]

});
