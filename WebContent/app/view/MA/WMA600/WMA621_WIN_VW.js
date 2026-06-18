Ext.define('iPlusERP.view.MA.WMA600.WMA621_WIN_VW', {
	extend: 'Ext.window.Window',
    xtype: 'WMA621_WIN_VW',
    width: 300,
	modal: true,
	resizable: false,
	scrollable: true,	
	monitorResize: true,
    controller: 'WMA621_WIN_CT',
    viewModel: {
        type: 'WMA621_ST'
    },
    title: 'Rack 생성',
    
  //이유는 모르겠으나 팝업창이 2번생성되어 싱글톤 패턴을 사용
    statics: {
        instance: null,

        getInstance: function() {
            if (!this.instance) { //null일때만 생성
                this.instance = Ext.create('iPlusERP.view.MA.WMA600.WMA621_WIN_VW');
            }
            return this.instance;
        }
    },
    listeners: {
        close: function() {
            iPlusERP.view.MA.WMA600.WMA621_WIN_VW.instance = null; //팝업 닫으면 인스턴스 null
        }
    },
    bodyPadding: 5,
    
    items: [
    	{
	    	xtype: 'form',
	    	itemId: 'form_Main',
	        flex: 1,
	//        margin: '0 0 1 0',
	//        collapsible: true,
	        layout: {
	            type: 'vbox',
	            align: 'stretch'
	        },
	        items: [
	        	{
	        		xtype: 'fieldcontainer',
	                flex: 1,
	                margin: '0 0 1 0',
	                fieldLabel: 'Label',
	                hideLabel: true,
	                items: [
	                	{
	                        xtype: 'displayfield',
	                        value:  '<h4>Rack 정의</h4>',
	//                        margin: '0 0 5 5'
	                	},
	        			{
	                		  xtype: 'textfield',
	              		  itemId: 'Rect_X',   
	                		  name : 'RACK_X',
	              		  labelWidth: 50,
	              		  labelSeparator: ' ',
	              		  labelAlign: 'right',
	              		  hidden:true
	              	  	},
	                  	{
	              		  xtype: 'textfield',
	              		  itemId: 'Rect_Y',   
	                		  name : 'RACK_Y',
	              		  labelWidth: 50,
	              		  labelSeparator: ' ',
	              		  labelAlign: 'right',
	              		  hidden:true
	              	  },
	                  	{
	                  		xtype: 'textfield',
	                  		fieldLabel: 'Rack ID',   
	                  		name : 'RACK_ID',
	                  		itemId : 'regRackID',
	                  		labelAlign: 'right',
	                  		labelSeparator: ' ',
	                  		labelWidth: 90,
	                  		hidden:true,
	                  		width : 50,
	                  	},
	                  	{
	                  		xtype: 'textfield',
	                  		fieldLabel: 'Rack Number',   
	                  		name : 'RACK_NUMBER',
	                  		itemId : 'regRackNum',
	                  		labelAlign: 'right',
	                		  	width:50,
	                  		labelSeparator: ' ',
	                  		labelWidth: 90,
	                  		width : 150,
	                  	},
	              		{
	                  		xtype: 'textfield',
	                  		fieldLabel: 'Rack 명칭',   
	                  		name : 'RACK_NAME',
	                  		itemId : 'regRackName',
	                  		labelAlign: 'right',
	                  		labelSeparator: ' ',
	                  		labelWidth: 90,
	              		},
              		]
	        	},{
	
	        		xtype: 'fieldcontainer',
	                flex: 1,
	                margin: '0 0 1 0',
	                fieldLabel: 'Label',
	                hideLabel: true,
	      			layout: {
	                    type: 'hbox',
	                    align: 'stretch',
	    			},
	    			items: [
	    				{
	              			xtype: 'textfield',
	              			width: 130,
	                          margin: '0 5 1 0',
	                          fieldLabel: '열개수',
	                          itemId : 'regRowcnt',
	                          labelAlign: 'right',
	                          name : 'LOT_ROW',
	                          labelSeparator: ' ',
	                          format:'0',
	                          labelWidth: 90,
	                          readOnlyCls: 'fieldReadOnlyCls', // 여기1
	              		},
	              		{
	                          xtype: 'textfield',
	                          width: 95,
	                          margin: '0 0 1 0',
	                          itemId : 'regColcnt',
	                          name : 'LOT_COL',
	                          format:'0',
	                          fieldLabel: '층개수',
	                          labelAlign: 'right',
	                          labelSeparator: ' ',
	                          labelWidth: 55,
	                          readOnlyCls: 'fieldReadOnlyCls',
	              		},
	    			]
	        	},{
	
	        		xtype: 'fieldcontainer',
	                flex: 1,
                    fieldLabel: '방향',
                    labelAlign: 'right',
                    labelSeparator: ' ',
              		labelWidth: 90,
	      			layout: {
	                    type: 'hbox',
	                    align: 'stretch',
	    			},
	    			items: [
	    				{
	                  		xtype: 'radiogroup',
	                  		itemId: 'radio_StateGbn',
	                          name: 'GBN',
	                          layout: {
	                          	type: 'hbox',
	                          },
	                  		items: [
	                  			{ boxLabel: '가로', inputValue: '0', width: 60 ,checked:true },
	                  			{ boxLabel: '세로', inputValue: '1', width: 60 , labelWidth: 40},
	                  		],
	                          enableKeyEvents: true
	                  	},
	    			]
	        	},{
	        		
	        		xtype: 'fieldcontainer',
	        		flex: 1,
	        		fieldLabel: '상좌 or 하우',
	        		labelAlign: 'right',
	        		labelSeparator: ' ',
	        		labelWidth: 90,
	        		layout: {
	        			type: 'hbox',
	        			align: 'stretch',
	        		},
	        		items: [
	        			{
	        				xtype: 'radiogroup',
	        				itemId: 'radio_upDownGbn',
	        				name: 'UPDOWN_FLAG',
	        				layout: {
	        					type: 'hbox',
	        				},
	        				simpleValue: true,
	        				items: [
	                  			{ boxLabel: '상,좌', inputValue: '0', width: 60 ,checked:true },
	                  			{ boxLabel: '하,우', inputValue: '1', width: 60 , labelWidth: 40},
	                  		],
	        					enableKeyEvents: true
	        			},
	        			]
	        	},
	        	{
	                xtype: 'displayfield',
	                value:  '<h4>Rack Size</h4>',
	                margin: '0 0 5 5'
	        	},
	        	{
	                layout: {
	                    type: 'hbox',
	                    align: 'stretch',
	                },
	            	items: [
	                    {
	                        xtype: 'textfield',
	                        width: 150,
	                        margin: '0 1 1 0',
	                        fieldLabel: 'Width',
	                        itemId : 'regWidth',
	                        format:'0',
	                        name:'WIDTH',
	                        labelAlign: 'right',
	                        labelSeparator: ' ',
	                        labelWidth: 90,
	                        readOnlyCls: 'fieldReadOnlyCls', // 여기1
	                    },
	                    {
	                        xtype: 'textfield',
	                        width: 100,
	                        margin: '0 1 1 0',
	                        format:'0',
	                        fieldLabel: 'Height',
	                        itemId : 'regHeight',
	                        name:'HEIGHT',
	                        labelAlign: 'right',
	                        labelSeparator: ' ',
	                        labelWidth: 40,
	                        readOnlyCls: 'fieldReadOnlyCls', // 여기1
	                    },
	        		]
	            },{
	                xtype: 'slider',
	                width: 80,
	                name:'SILDER', 
	                fieldLabel: '선 두께',
	                labelAlign: 'right',
	                labelSeparator: ' ',
	                labelWidth: 90,
	                itemId:'RangeSlider',
	                minValue : 1.0,
	                maxValue : 5.0,
	                margin: '0 5 0 0',
	            },
	            {
	                xtype: 'component',
	                margin: '0 5 0 5',
	                itemId: 'Colorpicker',
	                name: 'COLOR',
	                html:   '<div class="colorsample" id="colorsample_01" style="background-color:#FF0000;" > </div> &nbsp;&nbsp;'
	                		+'<div class="colorsample" id="colorsample_02" style="background-color:#0000FF;"> </div> &nbsp;&nbsp;'
	                	    +'<div class="colorsample" id="colorsample_03" style="background-color:#FF8000;"> </div> &nbsp;&nbsp;'
	                 	    + '<div style="float:right;">ColorSelect : <input type="color" id="colorpicker" ></div>' ,
	                   listeners: {
	                	boxready: function (component) {
	                		var me = this;
	                        var colorPicker1 = document.getElementById('colorsample_01');
	                        var colorPicker2 = document.getElementById('colorsample_02');
	                        var colorPicker3 = document.getElementById('colorsample_03');
	                        var colorPicker = document.getElementById('colorpicker');
	                    	const rgba2hex = (rgba) => `#${rgba.match(/^rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*(\d+\.{0,1}\d*))?\)$/).slice(1).map((n, i) => (i === 3 ? Math.round(parseFloat(n) * 255) : parseFloat(n)).toString(16).padStart(2, '0').replace('NaN', '')).join('')}`;
	                        
	                        colorPicker1.addEventListener('click', function () {
	                        	var color = colorPicker1.style.backgroundColor;
	                        	console.log(color)
	                             console.log(rgba2hex(color));
	                             colorpicker.value = rgba2hex(color);
	                       });
	                        colorPicker2.addEventListener('click', function () {
	                        	var color = colorPicker2.style.backgroundColor;
	                        	console.log(rgba2hex(color));
	                            colorpicker.value = rgba2hex(color);
	                        });
	                        colorPicker3.addEventListener('click', function () {
	                        	var color = colorPicker3.style.backgroundColor;
	                        	console.log(rgba2hex(color));
	                            colorpicker.value = rgba2hex(color);
	                        });
	                        
	
	                        	
	                    }
	                }
	            },
	        ],
	    }],
        bbar: [
        	'->',
        	{
            	xtype: 'button',
            	text: '설정',
                ui: 'btnCls_other2',
                itemId : 'regbtn',
            	width: 50
            }
        ]
});