/***************************************************************************
 * 프로그램명 : 인사급여>급여통제>인사급여 마감등록
 * 파  일  명 : WHR441_VW.js
 * 작  성  자 : 안재홍
 * 작  성  일 : 2020.01.06
 * 수정이력 
 *    1. 2020.01.06
 *       - 수정자   : 안재홍
 *       - 수정내역 : 

 * 설      명 : 인사급여 마감등록 view
 ***************************************************************************/
Ext.define('iPlusERP.view.HR.WHR400.WHR441_VW', {
	extend: 'Ext.panel.Panel',
	xtype: 'WHR441_VW',
	requires: [
		'iPlusERP.controller.HR.WHR400.WHR441_CT',
		'iPlusERP.store.HR.WHR400.WHR441_ST'
	],
	controller: 'WHR441_CT',
	
	viewModel: {
		type: 'WHR441_ST'
    },
    layout: 'fit',

    dockedItems: [
        {
           xtype: 'commonToolbar4',
           baseParams: {
			   MODULE_ID: 'E0000',
			   FORM_ID: 'WHR441_VW'
           }
        } 
	],
    items: [
    	{
            xtype: 'form',
            itemId: 'form_Main',
            padding: '0 0 10px 0',
            layout: 'center',
            items: [
                {
                    xtype: 'fieldset',
                    flex: 1,
                    margin: '0 5 0 0 ',
                    align: 'center',
                    collapsible: false,
                    title: '<font color="#C04000"><font size="3px"><b>인사급여 마감일</b></font></font>',
                    style: 'border: solid #FFC080 1px;',
                    width: 440,
                    layout: {
                        type: 'vbox',
                        align: 'stretch'
                    },
                    items: [
                        {
                            xtype: 'fieldcontainer',
                            flex: 1,
                            margin: 10,
                            align: 'center',
                            fieldLabel: 'Label',
                            hideLabel: true,
                            layout: {
                                type: 'hbox',
                                align: 'stretch',
                                padding: '0 0 1px 0'
                            },
                            items: [
                            	{
									xtype: 'displayfield',
									margin: '0 5px 0 0',
									value: '현재',
									fieldStyle: 'font-weight:bold;font-size:14px;padding-top:2.5px;'
								},
                                {
                                    xtype: 'textfield',
                                    itemId : 'getFINISH_DAY',
                                    name: 'FINISH_DAY',
                                    margin: '0 5px 0 0',
                                    width: 120,
                                    inputWrapCls: '',
                                    triggerWrapCls: '',
                                    style: 'border: solid #646464 1px;',
                                    fieldStyle: 'text-align:center;color:red;font-weight:bold;font-size:14px;',
                                    editable: false,
                                    readOnly: true
                                },
                                {
									xtype: 'displayfield',
									value: '일이 마감일로 설정되어 있습니다.',
									fieldStyle: 'font-weight:bold;font-size:14px;padding-top:2.5px;'
								}
                            ]
                        },
                        {
                        	xtype: 'fieldcontainer',
                            flex: 1,
                            margin: '0 10',
                            fieldLabel: 'Label',
                            hideLabel: true,
                            layout: {
                                type: 'hbox',
                                align: 'stretch',
                                padding: '0 0 1px 0'
                            },
                            items: [
                            	{
                            		xtype: 'displayfield',
									margin: '0 5px 0 0',
									width: 75,
									value: '등 록 자',
									fieldStyle: 'background-color:#ECEFFF;text-align:center;padding-top:2.5px;font-size:13px;'
                            	},
                                {
                                     xtype: 'textfield',
                                     itemId : 'getOPMAN_NAME',
                                     name: 'OPMAN_NAME',
                                     margin: '0 5px 0 0',
                                     width: 300,
                                     inputWrapCls: '',
                                     triggerWrapCls: '',
                                     editable: false,
                                     readOnly: true,
                                     fieldStyle: 'font-size:13px;'
                                }
                            ]
                        },
                        {
                        	xtype: 'fieldcontainer',
                            flex: 1,
                            margin: '0 10',
                            fieldLabel: 'Label',
                            hideLabel: true,
                            layout: {
                                type: 'hbox',
                                align: 'stretch',
                                padding: '0 0 1px 0'
                            },
                            items: [
                            	{
                            		xtype: 'displayfield',
									margin: '0 5px 0 0',
									width: 75,
									value: '등록일시',
									fieldStyle: 'background-color:#ECEFFF;text-align:center;padding-top:2.5px;font-size:13px;'
                            	},
                                {
                                     xtype: 'textfield',
                                     itemId : 'getOPTIME',
                                     name: 'OPTIME',
                                     margin: '0 5px 0 0',
                                     width: 300,
                                     inputWrapCls: '',
                                     triggerWrapCls: '',
                                     editable: false,
                                     readOnly: true,
                                     fieldStyle: 'font-size:13px;'
                                }
                            ]
                        },
                        {
                        	xtype: 'fieldcontainer',
                            flex: 1,
                            margin: '60px 0 10px 0',
                            layout: {
                                type: 'hbox',
                                align: 'stretch',
                                pack: 'center',
                                padding: '0 0 1px 0'
                            },
                            items: [
                            	{
									xtype: 'displayfield',
									margin: '0 5px 0 0',
									padding: '3 0 0 0',
									value: '<font-size="8px"><b>마감년월</b></font>',
									fieldStyle: 'font-weight:bold;font-size:14px;background-color:#ECEFFF;padding-top:2.5px;'
								},
								{
									xtype: 'button',
                            		itemId: 'btn_ArrowLeft',
                            		iconCls: 'x-fa fa-caret-left fa-2x'
                                },
								{		
                                	xtype: 'datefield',
                            		itemId: 'getFINISH_YEARMONTH',
                            		name: 'FINISH_YEARMONTH',
                            		margin: '0 5',
									format: 'Y-m',
									width: 90,
									inputWrapCls: '',
                                    triggerWrapCls: '',
                                    style: 'border: solid #646464 1px;',
                                    fieldStyle: 'text-align:center;color:#808080;font-weight:bold;font-size:14px;',
									value: new Date(),
									editable: false,
									readOnly: true
								},
								{
									xtype: 'button',
                            		itemId: 'btn_ArrowRight',
                            		iconCls: 'x-fa fa-caret-right fa-2x'
								},
								{
									xtype: 'button',
									text: '설정',
									itemId: 'FINISH_REG',
				                    margin: '0 0 0 15',
				                    ui: 'default-small',
				                    handler: 'onReg'
								}
                            ]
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
                                padding: '0 0 1px 0'
                            },
                            items: [
                                {
									xtype: 'displayfield',
									width: 380,
									fieldStyle: 'text-align:center;color:#800080;',
									value: '▦  근태, 급여는 해당마감년월 이후 건만 등록, 수정이 가능해집니다.'
								}
                            ]
                        },
                    ]
                }
            ]
    	}
    ]  
});