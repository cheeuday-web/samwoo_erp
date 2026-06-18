Ext.define('iPlusERP.view.WEIS310.WEIS316_VW', {
    extend: 'Ext.panel.Panel',
    xtype: 'WEIS316',

    controller: 'WEIS316',
    viewModel: {
        type: 'WEIS316'
    },
    
    layout: 'fit',
   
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
									displayField: 'CODE_NAME_FULL',
									valueField: 'CODE_ID2',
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
                                    xtype: 'button',
                                    itemId: 'btn_WorkTime',
                                    margin: '0 25 0 60',
                                    text: '투입등록시간'
                                }    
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
                                    fieldLabel: '년월',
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
                                            format: 'Y-m',
                                            width: 105,
                                            value: new Date(),
                                            editable: false,
                                            readOnly: true,
                                            listeners: {
                                                afterrender: function(dateField) {
                                                    // change 이벤트 핸들러 함수
                                                    var handleChange = function(dateField, newValue, oldValue, eOpts) {
                                                        var selectedDate = newValue;
                                                        var year = selectedDate.getFullYear();
                                                        var month = selectedDate.getMonth() + 1;

                                                        // 해당 월의 시작 날짜 계산
                                                        var startDate = new Date(year, month - 1, 1);

                                                        // 시작 날짜의 요일 구하기 (0: 일요일, 1: 월요일, ..., 6: 토요일)
                                                        var startDayOfWeek = startDate.getDay();

                                                        // grid_Day라는 itemId를 가진 그리드 컴포넌트 찾기
                                                        var grid = Ext.ComponentQuery.query('#grid_Day')[0];

                                                        // 그리드 컴포넌트가 찾아졌는지 확인
                                                        if (grid) {
                                                            // PROD_DATE01부터 PROD_DATE31까지의 컬럼을 반복하여 처리
                                                            for (var i = 1; i <= 31; i++) {
                                                                var dataIndex = 'PROD_DATE' + (i < 10 ? '0' + i : i);
                                                                var column = grid.columns.find(function(item) {
                                                                    return item.dataIndex === dataIndex;
                                                                });

                                                                if (column) {
                                                                    // 컬럼 인덱스를 기반으로 날짜 계산
                                                                    var date = new Date(year, month - 1, i);

                                                                    // 일요일인 경우 스타일과 값 설정
                                                                    if (date.getDay() === 0) {
                                                                        column.renderer = function(value, meta, record) {
                                                                            if (value === 0) {
                                                                                return '';
                                                                            } else {
                                                                                var formattedValue = Ext.util.Format.number(value, '0,000.00');
                                                                                meta.tdStyle = 'color: red;';
                                                                                return formattedValue;
                                                                            }
                                                                        };
                                                                    } else {
                                                                        column.renderer = function(value, meta, record) {
                                                                            if (value === 0) {
                                                                                return '';
                                                                            } else {
                                                                                var formattedValue = Ext.util.Format.number(value, '0,000.00');
                                                                                return formattedValue;
                                                                            }
                                                                        };
                                                                    }
                                                                }
                                                            }
                                                        }
                                                    };

                                                    // change 이벤트에 핸들러 함수 할당
                                                    dateField.on('change', handleChange);

                                                    // 초기 값에 대한 change 이벤트 핸들러 실행
                                                    handleChange(dateField, dateField.getValue(), null, null);
                                                }
                                            }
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
                        				store: '{cboStore_Session}'
                        			},
                        			editable: false,
                        			enableKeyEvents: true,
                        			value: 'M1',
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
                                		store: '{cboStore_Session}'
                                	},
                                	editable: false,
                                	enableKeyEvents: true,
                                	disabled: true,
                                	listeners: {
                                	  beforeRender: function(component) {
                                	    var dateField = Ext.ComponentQuery.query('#df_G_YEAR')[0];
                                	    var selectedDate = dateField.getValue();
                                	    var year = selectedDate.getFullYear();
                                	    var month = selectedDate.getMonth() + 1;
                                	     
                                	    // 'm' 값을 가져와서 value에 적용
                                	    var value = 'M' + (month < 10 ? + month : month);
                                	    component.setValue(value);
                                	    }
                                	}
                                }                    
                    		]
                        },
                    ]
                }
            ]
        },
    ],
    items: [
        {
            xtype: 'tabpanel',
            flex: 1,
            activeTab: 0,
            items: [
                {
                    xtype: 'panel',
                    title: '월별',
                    layout: {
                        type: 'vbox',
                        align: 'stretch'
                    },
                    items: [
                        {
                        	xtype: 'gridpanel',
                        	flex: 1,
                            itemId: 'grid_Month',
                            bind: {
                				store: '{gridStore_Month}'
                			},
                			viewConfig: {
                                emptyText: '<center>데이터가 없습니다.</center>',
                                stripeRows: false,
                				getRowClass: function(record) {
                					var style = document.createElement('style');
                					style.innerHTML = '.stronger-color { background-color: yellow; color: black; font-weight: bold;}'; 
                					document.head.appendChild(style);
                					if (parseInt(record.get('CSS_FLAG')) == 0) {
                						return 'stronger-color';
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
                                    text: '부서',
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
                					dataIndex: 'INPUT_QTY',
                                    text: '합계',
                                    sortable : false,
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
                                    sortable : false,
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
                                    sortable : false,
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
                                    sortable : false,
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
                                    sortable : false,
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
                                    sortable : false,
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
                                    sortable : false,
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
                                    sortable : false,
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
                                    sortable : false,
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
                                    sortable : false,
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
                                    sortable : false,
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
                                    sortable : false,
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
                                    sortable : false,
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
                            ]
                        }
                    ]
                },
                {
                    xtype: 'panel',
                    title: '일별',
                    layout: {
                        type: 'vbox',
                        align: 'stretch'
                    },
                    items: [
                        {
                        	xtype: 'gridpanel',
                        	flex: 1,
                            itemId: 'grid_Day',
                            bind: {
                				store: '{gridStore_Day}'
                			},
                			viewConfig: {
                                emptyText: '<center>데이터가 없습니다.</center>',
                                stripeRows: false,
                                getRowClass: function(record) {
                					var style = document.createElement('style');
                					style.innerHTML = '.stronger-color { background-color: yellow; color: black; font-weight: bold;}'; 
                					document.head.appendChild(style);
                					if (parseInt(record.get('CSS_FLAG')) == 0) {
                						return 'stronger-color';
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
                                    text: '부서',
                                    width: 100,
                                    locked: true,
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
                                    dataIndex: 'TITLE_PROD',
                                    text: '항목',
                                    locked: true,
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
                					dataIndex: 'INPUT_QTY',
                                    text: '합계',
                                    locked: true,
                                    sortable : false,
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
                                    width: 120,
                                    align: 'end',
                                    dataIndex: 'PROD_WEEK01',
                                    text: '1주차',
                                    locked: true,
                                    sortable : false,
                                    renderer: function (value, meta, record, rowIndex, colIndex, store, view) {
										
										meta.column.setText(record.get('PROD_WEEK01_TEXT'));
										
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
                                    width: 120,
                                    align: 'end',
                                    dataIndex: 'PROD_WEEK02',
                                    text: '2주차',
                                    locked: true,
                                    sortable : false,
                                    renderer: function (value, meta, record, rowIndex, colIndex, store, view) {
										
										meta.column.setText(record.get('PROD_WEEK02_TEXT'));
										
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
                                    width: 120,
                                    align: 'end',
                                    dataIndex: 'PROD_WEEK03',
                                    text: '3주차',
                                    locked: true,
                                    sortable : false,
                                    renderer: function (value, meta, record, rowIndex, colIndex, store, view) {
										
										meta.column.setText(record.get('PROD_WEEK03_TEXT'));
										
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
                                    width: 120,
                                    align: 'end',
                                    dataIndex: 'PROD_WEEK04',
                                    text: '4주차',
                                    locked: true,
                                    sortable : false,
                                    renderer: function (value, meta, record, rowIndex, colIndex, store, view) {
										
										meta.column.setText(record.get('PROD_WEEK04_TEXT'));
										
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
                                    width: 120,
                                    align: 'end',
                                    dataIndex: 'PROD_WEEK05',
                                    text: '5주차',
                                    locked: true,
                                    sortable : false,
                                    renderer: function (value, meta, record, rowIndex, colIndex, store, view) {
										
										meta.column.setText(record.get('PROD_WEEK05_TEXT'));
										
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
                                    dataIndex: 'PROD_DATE01',
                                    text: '1일',
                                    sortable : false,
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
                                    dataIndex: 'PROD_DATE02',
                                    text: '2일',
                                    sortable : false,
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
                                    dataIndex: 'PROD_DATE03',
                                    text: '3일',
                                    sortable : false,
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
                                    dataIndex: 'PROD_DATE04',
                                    text: '4일',
                                    sortable : false,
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
                                    dataIndex: 'PROD_DATE05',
                                    text: '5일',
                                    sortable : false,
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
                                    dataIndex: 'PROD_DATE06',
                                    text: '6일',
                                    sortable : false,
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
                                    dataIndex: 'PROD_DATE07',
                                    text: '7일',
                                    sortable : false,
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
                                    dataIndex: 'PROD_DATE08',
                                    text: '8일',
                                    sortable : false,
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
                                    dataIndex: 'PROD_DATE09',
                                    text: '9일',
                                    sortable : false,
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
                                    dataIndex: 'PROD_DATE10',
                                    text: '10일',
                                    sortable : false,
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
                                    dataIndex: 'PROD_DATE11',
                                    text: '11일',
                                    sortable : false,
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
                                    dataIndex: 'PROD_DATE12',
                                    text: '12일',
                                    sortable : false,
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
                                    dataIndex: 'PROD_DATE13',
                                    text: '13일',
                                    sortable : false,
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
                                    dataIndex: 'PROD_DATE14',
                                    text: '14일',
                                    sortable : false,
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
                                    dataIndex: 'PROD_DATE15',
                                    text: '15일',
                                    sortable : false,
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
                                    dataIndex: 'PROD_DATE16',
                                    text: '16일',
                                    sortable : false,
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
                                    dataIndex: 'PROD_DATE17',
                                    text: '17일',
                                    sortable : false,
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
                                    dataIndex: 'PROD_DATE18',
                                    text: '18일',
                                    sortable : false,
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
                                    dataIndex: 'PROD_DATE19',
                                    text: '19일',
                                    sortable : false,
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
                                    dataIndex: 'PROD_DATE20',
                                    text: '20일',
                                    sortable : false,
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
                                    dataIndex: 'PROD_DATE21',
                                    text: '21일',
                                    sortable : false,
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
                                    dataIndex: 'PROD_DATE22',
                                    text: '22일',
                                    sortable : false,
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
                                    dataIndex: 'PROD_DATE23',
                                    text: '23일',
                                    sortable : false,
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
                                    dataIndex: 'PROD_DATE24',
                                    text: '24일',
                                    sortable : false,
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
                                    dataIndex: 'PROD_DATE25',
                                    text: '25일',
                                    sortable : false,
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
                                    dataIndex: 'PROD_DATE26',
                                    text: '26일',
                                    sortable : false,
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
                                    dataIndex: 'PROD_DATE27',
                                    text: '27일',
                                    sortable : false,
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
                                    dataIndex: 'PROD_DATE28',
                                    text: '28일',
                                    sortable : false,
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
                                    dataIndex: 'PROD_DATE29',
                                    text: '29일',
                                    sortable : false,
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
                                    dataIndex: 'PROD_DATE30',
                                    text: '30일',
                                    sortable : false,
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
                                    dataIndex: 'PROD_DATE31',
                                    text: '31일',
                                    sortable : false,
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
                            ]
                        }
                    ]
                }
            ]
        }
    ]
});