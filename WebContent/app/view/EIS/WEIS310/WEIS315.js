Ext.define('iPlusERP.view.WEIS310.WEIS315', {
    extend: 'Ext.panel.Panel',
    xtype: 'WEIS315',
    controller: 'WEIS315',
    viewModel: {
        type: 'WEIS315'
    },
    
    layout: 'fit',
	dockedItems: [
		{
			xtype: 'commonToolbar2',
		} 
	],
    tbar: [
    	{
            xtype: 'fieldset',
            flex: 1,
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
            items:[
            	{
                    xtype: 'fieldcontainer',
                    layout: {
                        type: 'vbox',
                        align: 'stretch'
                    },
                    items:[
                    	{
                            xtype: 'fieldcontainer',
                            layout: 'hbox',
                            defaults: {
                                margin: '0 5 0 0'
                            },
                            items:[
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
									enableKeyEvents: true
                                },
                                {
                                    xtype: 'combobox',
                                    itemId: 'cbo_ProdDept',
                                    name: 'PROD_DEPT',
                                    fieldLabel: '사업부',
		                            labelAlign: 'right',
		                            labelSeparator: ' ',
                                    labelWidth: 90,
                                    margin: '0 25 0 0',
									queryMode: 'local',
									displayField: 'CODE_NAME',
									valueField: 'CODE_ID',
									bind: {
										store: '{cboStore_ProdDept}'
									},
									editable: false,
									enableKeyEvents: true,
                                    triggers: {
                                    	clear: {
                                    		cls: 'x-form-clear-trigger',
                                    		hidden: true,
                                    		hideOnReadOnly: false,
                                    		handler: 'onClearTrigger'
                                    	}
                                    }
                                },
                                {
                                    xtype: 'displayfield',
                                    itemId: 'df_infoMsg',
                                    margin: '0 25 0 60',
                                    value: '<span style="color:red;">* 단위: 톤(t)</span>',
                                    hidden: true
                                },
                                {

                                	xtype: 'fieldcontainer',
//                                    flex: 1,
                                	margin: '0 0 1 0',
                                	padding: '0 0 1 0',
                                	fieldLabel: 'Label',
                                	hideLabel: true,
                                	layout: {
                                		type: 'hbox',
//                                        align: 'stretch'
                                	},
                                	items: [
                                		{
                                            xtype: 'fieldcontainer',
                                            layout: 'hbox',
                                            fieldLabel: '년도',
                                            labelAlign: 'right',
                                            labelSeparator: ' ',
                                            labelWidth: 90,
                                            width: 265,
                                            margin: '0 25 0 0',
                                            items: [
                                                {
                                                    xtype: 'button',
                                                    itemId: 'btn_ArrowLeft',
                                                    iconCls: 'x-fa fa-angle-left'
                                                },
                                                {
                                                    xtype: 'datefield',
                                                    itemId: 'df_G_YEAR',
                                                    name: 'PLAN_YM',
                                                    fieldStyle: 'text-align:center;',
                                                    format: 'Y',
                                                    width: 105,
                                                    value: new Date(),
                                                    editable: false,
                                                    readOnly: true
                                                },
                                                {
                                                    xtype: 'button',
                                                    itemId: 'btn_ArrowRight',
                                                    iconCls: 'x-fa fa-angle-right'
                                                }
                                            ]
                                        },
                                		{
                                			xtype: 'combobox',
                                			itemId: 'cbo_SessionGbn',
                                			name: 'SESSION_GBN',
                                			fieldLabel: '기간구분',
                                			labelAlign: 'right',
                                			labelSeparator: ' ',
                                			labelWidth: 90,
                                			queryMode: 'local',
                                			margin: '0 0 0 0',
                                			displayField: 'GBN_NAME',
                                			valueField: 'SESS_GBN',
                                			bind: {
                                				store: '{cboStore_SessionGbn}'
                                			},
                                			editable: false,
                                			enableKeyEvents: true,
                                			value: 'GBN_Y'
                                		},                                
                                		{
                                			xtype: 'combobox',
                                			itemId: 'cbo_Session1',
                                			name: 'SESSION1',
                                			fieldLabel: '기간',
                                			labelAlign: 'right',
                                			labelSeparator: ' ',
                                			labelWidth: 90,
                                			queryMode: 'local',
                                			margin: '0 0 0 0',
                                			displayField: 'SESS_NAME',
                                			valueField: 'SESS',
                                			bind: {
                                				store: '{cboStore_Session_Temp}'
                                			},
                                			editable: false,
                                			enableKeyEvents: true,
                                			value: 'H1',
                                			disabled: true
                                		},     
                                		{
                                            xtype: 'label',
                                            padding: '6 7 0 7',
                                            text: '~'
                                        },
                                		{
                                			xtype: 'combobox',
                                			itemId: 'cbo_Session2',
                                			name: 'SESSION2',
                                			labelAlign: 'right',
                                			labelSeparator: ' ',
                                			labelWidth: 90,
                                			queryMode: 'local',
                                			margin: '0 25 0 0',
                                			displayField: 'SESS_NAME',
                                			valueField: 'SESS',
                                			bind: {
                                				store: '{cboStore_Session_Temp}'
                                			},
                                			editable: false,
                                			enableKeyEvents: true,
                                			value: 'H1',
                                			disabled: true
                                		},                                
                            		]	
                                }
                            ]
                    	}
                    ]
            	}
            ]
    	}
    ],	
/*	
    dockedItems: [
    	{
			xtype: 'commonToolbar2',
			
		},
    	{
            xtype: 'form',
            flex: 1,
            padding: '0 10 0 10',
            items: [
                {
                    xtype: 'fieldset',
                    flex: 1,
					padding: '0 0 5 5',
                    layout: {
                        type: 'vbox',
                        align: 'stretch'
                    },
                    collapsible: true,
                    items: [
                        {
                            xtype: 'fieldcontainer',
//                            flex: 1,
                            margin: '0 0 1 0',
                            padding: '0 0 1 0',
                            fieldLabel: 'Label',
                            hideLabel: true,
                            layout: {
                                type: 'hbox',
//                                align: 'stretch'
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
									displayField: 'CODE_NAME',
									valueField: 'CODE_ID',
									bind: {
										store: '{cboStore_FactoryInfo}'
									},
									editable: false,
									enableKeyEvents: true
                                },
                                {
                                    xtype: 'combobox',
                                    itemId: 'cbo_ProdDept',
                                    name: 'PROD_DEPT',
                                    fieldLabel: '사업부',
		                            labelAlign: 'right',
		                            labelSeparator: ' ',
                                    labelWidth: 90,
                                    margin: '0 25 0 0',
									queryMode: 'local',
									displayField: 'CODE_NAME',
									valueField: 'CODE_ID',
									bind: {
										store: '{cboStore_ProdDept}'
									},
									editable: false,
									enableKeyEvents: true,
                                    triggers: {
                                    	clear: {
                                    		cls: 'x-form-clear-trigger',
                                    		hidden: true,
                                    		hideOnReadOnly: false,
                                    		handler: 'onClearTrigger'
                                    	}
                                    }
                                },
                                {
                                    xtype: 'displayfield',
                                    itemId: 'df_infoMsg',
                                    margin: '0 25 0 60',
                                    value: '<span style="color:red;">* 단위: 톤(t)</span>',
                                    hidden: true
                                },                                
                            ]
                        },
                        {
                        	xtype: 'fieldcontainer',
//                            flex: 1,
                        	margin: '0 0 1 0',
                        	padding: '0 0 1 0',
                        	fieldLabel: 'Label',
                        	hideLabel: true,
                        	layout: {
                        		type: 'hbox',
//                                align: 'stretch'
                        	},
                        	items: [
                        		{
                                    xtype: 'fieldcontainer',
                                    layout: 'hbox',
                                    fieldLabel: '년도',
                                    labelAlign: 'right',
                                    labelSeparator: ' ',
                                    labelWidth: 90,
                                    width: 265,
                                    margin: '0 25 0 0',
                                    items: [
                                        {
                                            xtype: 'button',
                                            itemId: 'btn_ArrowLeft',
                                            iconCls: 'x-fa fa-angle-left'
                                        },
                                        {
                                            xtype: 'datefield',
                                            itemId: 'df_G_YEAR',
                                            name: 'PLAN_YM',
                                            fieldStyle: 'text-align:center;',
                                            format: 'Y',
                                            width: 105,
                                            value: new Date(),
                                            editable: false,
                                            readOnly: true
                                        },
                                        {
                                            xtype: 'button',
                                            itemId: 'btn_ArrowRight',
                                            iconCls: 'x-fa fa-angle-right'
                                        }
                                    ]
                                },
                        		{
                        			xtype: 'combobox',
                        			itemId: 'cbo_SessionGbn',
                        			name: 'SESSION_GBN',
                        			fieldLabel: '기간구분',
                        			labelAlign: 'right',
                        			labelSeparator: ' ',
                        			labelWidth: 90,
                        			queryMode: 'local',
                        			margin: '0 0 0 0',
                        			displayField: 'GBN_NAME',
                        			valueField: 'SESS_GBN',
                        			bind: {
                        				store: '{cboStore_SessionGbn}'
                        			},
                        			editable: false,
                        			enableKeyEvents: true,
                        			value: 'GBN_Y'
                        		},                                
                        		{
                        			xtype: 'combobox',
                        			itemId: 'cbo_Session1',
                        			name: 'SESSION1',
                        			fieldLabel: '기간',
                        			labelAlign: 'right',
                        			labelSeparator: ' ',
                        			labelWidth: 90,
                        			queryMode: 'local',
                        			margin: '0 0 0 0',
                        			displayField: 'SESS_NAME',
                        			valueField: 'SESS',
                        			bind: {
                        				store: '{cboStore_Session_Temp}'
                        			},
                        			editable: false,
                        			enableKeyEvents: true,
                        			value: 'H1',
                        			disabled: true
                        		},     
                        		{
                                    xtype: 'label',
                                    padding: '6 7 0 7',
                                    text: '~'
                                },
                        		{
                        			xtype: 'combobox',
                        			itemId: 'cbo_Session2',
                        			name: 'SESSION2',
                        			labelAlign: 'right',
                        			labelSeparator: ' ',
                        			labelWidth: 90,
                        			queryMode: 'local',
                        			margin: '0 25 0 0',
                        			displayField: 'SESS_NAME',
                        			valueField: 'SESS',
                        			bind: {
                        				store: '{cboStore_Session_Temp}'
                        			},
                        			editable: false,
                        			enableKeyEvents: true,
                        			value: 'H1',
                        			disabled: true
                        		},                                
                    		]
                        },
                    ]
                }
            ]
        },
    ],
*/
    items: [
    	{
            xtype: 'gridpanel',
            itemId: 'grid_Month',
            margin :'10 0 0 0',
            bind: {
				store: '{gridStore_Month}'
			},
			viewConfig: {
                emptyText: '<center>데이터가 없습니다.</center>',
                stripeRows: false,
				getRowClass: function(record) {
					if (parseInt(record.get('CSS_FLAG')) == 0) {
						return ' stripeRows-flag1';
					}
					
					return '';
				},
                enableTextSelection: false
            },
            columns: [
				{
                    xtype: 'gridcolumn',
                    align: 'center',
                    dataIndex: 'TITLE',
                    text: '사업부',
                    width: 100,
					sortable : false,
		            menuDisabled: true,
					renderer: function (value, meta, record, rowIndex, colIndex, store,view) {

	                    var first = !rowIndex || store.getAt(rowIndex).get('TITLE') !== store.getAt(rowIndex - 1).get('TITLE'),
	                        last = rowIndex >= store.getCount() - 1 || store.getAt(rowIndex).get('TITLE') !== store.getAt(rowIndex + 1).get('TITLE');
	                    meta.css += 'row-span' + (first ? ' row-span-first' : '') +  (last ? ' row-span-last' : '');
	                    if (first) {
	                        var i = rowIndex + 1;
	                        while (i < store.getCount() && store.getAt(rowIndex) === store.getAt(i).get('TITLE')) {
	                            i++;
	                        }
	                        var rowHeight = 20, padding = 6,
	                            height = (rowHeight * (i - rowIndex) - padding) + 'px';
	                        meta.attr = 'style="height:' + height + ';line-height:' + height + ';"';
	                    }
	                    return first ? value : '';
                	}
                },
                {
                    xtype: 'gridcolumn',
                    align: 'center',
                    dataIndex: 'PROD_YEAR',
                    text: '년도',
                    width: 100,
					sortable : false,
		            menuDisabled: true,
					renderer: function (value, meta, record, rowIndex, colIndex, store,view) {

	                    var first = !rowIndex || store.getAt(rowIndex).get('PROD_YEAR') !== store.getAt(rowIndex - 1).get('PROD_YEAR'),
	                        last = rowIndex >= store.getCount() - 1 || store.getAt(rowIndex).get('PROD_YEAR') !== store.getAt(rowIndex + 1).get('PROD_YEAR');
	                    meta.css += 'row-span' + (first ? ' row-span-first' : '') +  (last ? ' row-span-last' : '');
	                    if (first) {
	                        var i = rowIndex + 1;
	                        while (i < store.getCount() && store.getAt(rowIndex) === store.getAt(i).get('PROD_YEAR')) {
	                            i++;
	                        }
	                        var rowHeight = 20, padding = 6,
	                            height = (rowHeight * (i - rowIndex) - padding) + 'px';
	                        meta.attr = 'style="height:' + height + ';line-height:' + height + ';"';
	                    }
	                    return first ? value : '';
                	}
//                	}
                },
                {
                    xtype: 'gridcolumn',
                    align: 'center',
                    dataIndex: 'TITLE_PROD',
                    text: '항목',
                    width: 100,
					sortable : false,
		            menuDisabled: true,
                },
                {
                    xtype: 'numbercolumn',
                    style: 'text-align:center;',
                    align: 'end',
                    dataIndex: 'GOAL_PROD_RATIO',
                    text: '목표수율',
                    format: '0,000',
		            hidden: true
                },
				{
                    xtype: 'gridcolumn',
                    align: 'center',
                    dataIndex: 'PROD_DEPT_NAME',
                    width: 100,
					sortable : false,
		            menuDisabled: true,
		            hidden: true
                },
                {
                    xtype: 'numbercolumn',
                    style: 'text-align:center;',
                    align: 'end',
                    dataIndex: 'PROD_MONTH01',
                    text: '1월',
                    renderer: function (value, meta, record, rowIndex, colIndex, store, view) {

                    	if(record.get('TITLE_PROD_GBN') == '1' ) {
							
                            newvalue = Ext.util.Format.number(value, '0,000');
                        }
                        else{
                            newvalue = Ext.util.Format.number(value, '0,000.00');
                        }
                        
                        if(value == 0){
							return '';
						} 
						else {                       
                     		return newvalue;
                     	}
                    }
                },
                {
                    xtype: 'numbercolumn',
                    style: 'text-align:center;',
                    align: 'end',
                    dataIndex: 'PROD_MONTH02',
                    text: '2월',
                    renderer: function (value, meta, record, rowIndex, colIndex, store, view) {

                    	if(record.get('TITLE_PROD_GBN') == '1' ) {
							
                            newvalue = Ext.util.Format.number(value, '0,000');
                        }
                        else{
                            newvalue = Ext.util.Format.number(value, '0,000.00');
                        }
                        
                        if(value == 0){
							return '';
						} 
						else {                       
                     		return newvalue;
                     	}
                    }
                },
                {
                    xtype: 'numbercolumn',
                    style: 'text-align:center;',
                    align: 'end',
                    dataIndex: 'PROD_MONTH03',
                    text: '3월',
                    renderer: function (value, meta, record, rowIndex, colIndex, store, view) {

                    	if(record.get('TITLE_PROD_GBN') == '1' ) {
							
                            newvalue = Ext.util.Format.number(value, '0,000');
                        }
                        else{
                            newvalue = Ext.util.Format.number(value, '0,000.00');
                        }
                        
                        if(value == 0){
							return '';
						} 
						else {                       
                     		return newvalue;
                     	}
                    }
                },
                {
                    xtype: 'numbercolumn',
                    style: 'text-align:center;',
                    align: 'end',
                    dataIndex: 'PROD_MONTH04',
                    text: '4월',
                    renderer: function (value, meta, record, rowIndex, colIndex, store, view) {

                    	if(record.get('TITLE_PROD_GBN') == '1' ) {
							
                            newvalue = Ext.util.Format.number(value, '0,000');
                        }
                        else{
                            newvalue = Ext.util.Format.number(value, '0,000.00');
                        }
                        
                        if(value == 0){
							return '';
						} 
						else {                       
                     		return newvalue;
                     	}
                    }
                },
                {
                    xtype: 'numbercolumn',
                    style: 'text-align:center;',
                    align: 'end',
                    dataIndex: 'PROD_MONTH05',
                    text: '5월',
                    renderer: function (value, meta, record, rowIndex, colIndex, store, view) {

                    	if(record.get('TITLE_PROD_GBN') == '1' ) {
							
                            newvalue = Ext.util.Format.number(value, '0,000');
                        }
                        else{
                            newvalue = Ext.util.Format.number(value, '0,000.00');
                        }
                        
                        if(value == 0){
							return '';
						} 
						else {                       
                     		return newvalue;
                     	}
                    }
                },
                {
                    xtype: 'numbercolumn',
                    style: 'text-align:center;',
                    align: 'end',
                    dataIndex: 'PROD_MONTH06',
                    text: '6월',
                    renderer: function (value, meta, record, rowIndex, colIndex, store, view) {

                    	if(record.get('TITLE_PROD_GBN') == '1' ) {
							
                            newvalue = Ext.util.Format.number(value, '0,000');
                        }
                        else{
                            newvalue = Ext.util.Format.number(value, '0,000.00');
                        }
                        
                        if(value == 0){
							return '';
						} 
						else {                       
                     		return newvalue;
                     	}
                    }
                },
                {
                    xtype: 'numbercolumn',
                    style: 'text-align:center;',
                    align: 'end',
                    dataIndex: 'PROD_MONTH07',
                    text: '7월',
                    renderer: function (value, meta, record, rowIndex, colIndex, store, view) {

                    	if(record.get('TITLE_PROD_GBN') == '1' ) {
							
                            newvalue = Ext.util.Format.number(value, '0,000');
                        }
                        else{
                            newvalue = Ext.util.Format.number(value, '0,000.00');
                        }
                        
                        if(value == 0){
							return '';
						} 
						else {                       
                     		return newvalue;
                     	}
                    }
                },
                {
                    xtype: 'numbercolumn',
                    style: 'text-align:center;',
                    align: 'end',
                    dataIndex: 'PROD_MONTH08',
                    text: '8월',
                    renderer: function (value, meta, record, rowIndex, colIndex, store, view) {

                    	if(record.get('TITLE_PROD_GBN') == '1' ) {
							
                            newvalue = Ext.util.Format.number(value, '0,000');
                        }
                        else{
                            newvalue = Ext.util.Format.number(value, '0,000.00');
                        }
                        
                        if(value == 0){
							return '';
						} 
						else {                       
                     		return newvalue;
                     	}
                    }
                },
                {
                    xtype: 'numbercolumn',
                    style: 'text-align:center;',
                    align: 'end',
                    dataIndex: 'PROD_MONTH09',
                    text: '9월',
                    renderer: function (value, meta, record, rowIndex, colIndex, store, view) {

                    	if(record.get('TITLE_PROD_GBN') == '1' ) {
							
                            newvalue = Ext.util.Format.number(value, '0,000');
                        }
                        else{
                            newvalue = Ext.util.Format.number(value, '0,000.00');
                        }
                        
                        if(value == 0){
							return '';
						} 
						else {                       
                     		return newvalue;
                     	}
                    }
                },
				{
                    xtype: 'numbercolumn',
                    style: 'text-align:center;',
                    align: 'end',
                    dataIndex: 'PROD_MONTH10',
                    text: '10월',
                    renderer: function (value, meta, record, rowIndex, colIndex, store, view) {

                    	if(record.get('TITLE_PROD_GBN') == '1' ) {
							
                            newvalue = Ext.util.Format.number(value, '0,000');
                        }
                        else{
                            newvalue = Ext.util.Format.number(value, '0,000.00');
                        }
                        
                        if(value == 0){
							return '';
						} 
						else {                       
                     		return newvalue;
                     	}
                    }
                },
				{
                    xtype: 'numbercolumn',
                    style: 'text-align:center;',
                    align: 'end',
                    dataIndex: 'PROD_MONTH11',
                    text: '11월',
                    renderer: function (value, meta, record, rowIndex, colIndex, store, view) {

                    	if(record.get('TITLE_PROD_GBN') == '1' ) {
							
                            newvalue = Ext.util.Format.number(value, '0,000');
                        }
                        else{
                            newvalue = Ext.util.Format.number(value, '0,000.00');
                        }
                        
                        if(value == 0){
							return '';
						} 
						else {                       
                     		return newvalue;
                     	}
                    }
                },
				{
                    xtype: 'numbercolumn',
                    style: 'text-align:center;',
                    align: 'end',
                    dataIndex: 'PROD_MONTH12',
                    text: '12월',
                    renderer: function (value, meta, record, rowIndex, colIndex, store, view) {

                    	if(record.get('TITLE_PROD_GBN') == '1' ) {
							
                            newvalue = Ext.util.Format.number(value, '0,000');
                        }
                        else{
                            newvalue = Ext.util.Format.number(value, '0,000.00');
                        }
                        
                        if(value == 0){
							return '';
						} 
						else {                       
                     		return newvalue;
                     	}
                    }
                },
                {
                    xtype: 'numbercolumn',
                    style: 'text-align:center;',
                    align: 'end',
					dataIndex: 'PROD_MONTTOT',
                    text: '합계',
                    renderer: function (value, meta, record, rowIndex, colIndex, store, view) {

                    	if(record.get('TITLE_PROD_GBN') == '1' ) {
                            newvalue = Ext.util.Format.number(value, '0,000');
                        }
                        else{
                            newvalue = Ext.util.Format.number(value, '0,000.00');
                        }
                        if(value == 0){
							return '';
						} 
						else {                       
                     		return newvalue;
                     	}
                    }
                }
            ]
        }
    ]

});