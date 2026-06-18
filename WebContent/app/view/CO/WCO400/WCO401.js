Ext.define('iPlusERP.view.CO.WCO400.WCO401', {
  extend: 'Ext.panel.Panel',
  xtype: 'WCO401',
  title: '스케줄러 관리',

  controller: 'WCO401',

  viewModel: {
    type: 'WCO401',
    data: {
      MODULE_ID: 'A0000',
      FORM_ID: 'WCO401',
    },
  },

  layout: {
    type: 'hbox',
    align: 'stretch',
  },

  dockedItems: [
    {
      xtype: 'toolbar',
      docked: 'top',
      listeners: {
        boxready: 'onBoxReady_ToolBar',
      },
      items: [
        {
          xtype: 'depthComponent',
        },
        '->',
        {
          xtype: 'button',
          itemId: 'onView',
          text: replaceLocale('조회'),
          iconCls: 'x-fas fa-search',
          ui: 'default-small',
          margin: '0 5 0 0',
          hidden: true,
          listeners: {
            click: 'onView',
          },
        },
        {
          xtype: 'closeButton',
        },
      ],
    },
  ],

  items: [
    {
      flex: 1,
      layout: {
        type: 'vbox',
        align: 'stretch',
      },
      items: [
        {
          xtype: 'grid',
          itemId: 'grid_Schedule',
          title: replaceLocale('스케줄러 목록'),
          // iconCls: 'x-fas fa-grip-lines-vertical',
          // ui: 'light',
          flex: 1.5,
          bind: {
            store: '{gridStore_Schedule}',
          },
          columns: [
            {
              xtype: 'rownumberer',
            },
            {
              text: replaceLocale('스케줄명'),
              dataIndex: 'SCHE_NM',
              flex: 1,
            },
            {
              xtype: 'datecolumn',
              text: replaceLocale('시작일시'),
              align: 'center',
              format: 'Y/m/d H:i',
              width: 125,
              dataIndex: 'START_CRON',
            },
            {
              text: replaceLocale('되풀이수행'),
              align: 'center',
              dataIndex: 'CRON_GUBUN_NAME',
              renderer: function (value, meta, record) {
                meta.tdStyle = 'background-color:#32404E;color:#fff';
                return value;
              },
            },
            {
              text: replaceLocale('사용여부'),
              width: 75,
              align: 'center',
              dataIndex: 'USE_FLAG',
            },
            // {
            //     xtype: 'checkcolumn',
            //     text: replaceLocale('사용여부'),
            //     width: 75,
            //     disabled: true,
            //     dataIndex: 'USE_YN'
            // }
          ],
        },
        {
          layout: { type: 'vbox', align: 'center', pack: 'center' },
          style: 'border-bottom:1px solid #eee;',
          bodyPadding: '10 0',
          items: [
            {
              xtype: 'component',
              html: '<i class="fa fa-angle-double-down fa-4x" aria-hidden="true"></i>',
              cls: 'cpArrowCls',
            },
          ],
        },
        {
          xtype: 'form',
          title: replaceLocale('스케줄러 정보'),
          bodyPadding: 5,
          tools: [
            {
              xtype: 'button',
              itemId: 'onExe',
              text: replaceLocale('실행'),
              margin: '0 5',
              listeners: {
                click: 'onExe',
              },
            },
            {
              xtype: 'button',
              itemId: 'onReg',
              text: replaceLocale('저장'),
              listeners: {
                click: 'onReg',
              },
            },
          ],
          items: [
            {
              xtype: 'fieldcontainer',
              fieldLabel: replaceLocale('실행기간'),
              afterLabelTextTpl: [
                '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>',
              ],
              labelSeparator: '',
              layout: 'hbox',
              defaults: {
                flex: 1,
                hideLabel: true,
                labelSeparator: '',
                margin: '0 5 0 0',
              },
              items: [
                {
                  xtype: 'datefield',
                  itemId: 'df_Start',
                  name: 'START',
                  fieldLabel: 'Start',
                  value: new Date(),
                  allowBlank: false,
                },
                {
                  xtype: 'datefield',
                  itemId: 'df_End',
                  name: 'END',
                  fieldLabel: 'End',
                  value: new Date(),
                  allowBlank: false,
                },
              ],
            },
            {
              xtype: 'fieldcontainer',
              fieldLabel: replaceLocale('스케줄러명'),
              afterLabelTextTpl: [
                '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>',
              ],
              labelSeparator: '',
              layout: 'hbox',
              defaults: {
                flex: 1,
                hideLabel: true,
                margin: '0 5 0 0',
              },
              items: [
                {
                  xtype: 'textfield',
                  name: 'SCHE_NM',
                  allowBlank: false,
                },
                {
                  xtype: 'textfield',
                  name: 'SCHE_NO',
                  hidden: true,
                },
              ],
            },
            {
              xtype: 'fieldcontainer',
              fieldLabel: replaceLocale('설명'),
              labelSeparator: '',
              layout: 'hbox',
              defaults: {
                flex: 1,
                hideLabel: true,
                margin: '0 5 0 0',
              },
              items: [
                {
                  xtype: 'textareafield',
                  name: 'SCHE_DESC',
                },
              ],
            },
            {
              xtype: 'fieldcontainer',
              fieldLabel: replaceLocale('ERP IF ID'),
              afterLabelTextTpl: [
                '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>',
              ],
              labelSeparator: '',
              layout: 'hbox',
              defaults: {
                flex: 1,
                hideLabel: true,
                margin: '0 5 0 0',
              },
              items: [
                {
                  xtype: 'textfield',
                  name: 'SAP_IF_NAME',
                  allowBlank: false,
                },
              ],
            },
            {
              xtype: 'fieldcontainer',
              fieldLabel: replaceLocale('시작일시'),
              afterLabelTextTpl: [
                '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>',
              ],
              labelSeparator: '',
              layout: 'hbox',
              defaults: {
                // flex: 1,
                hideLabel: true,
                margin: '0 5 0 0',
              },
              items: [
                {
                  xtype: 'datefield',
                  name: 'START_CRON_DATE',
                  value: new Date(),
                  submitFormat: 'Ymd',
                  allowBlank: false,
                },
                {
                  xtype: 'textfield',
                  name: 'START_CRON_TIME',
                  minLength: 4,
                  maxLength: 4,
                  maskRe: /[0-9.]/,
                  inputType: 'search',
                  allowBlank: false,
                },
              ],
            },
            {
              xtype: 'fieldcontainer',
              fieldLabel: replaceLocale('되풀이수행'),
              afterLabelTextTpl: [
                '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>',
              ],
              labelSeparator: '',
              layout: 'hbox',
              defaults: {
                // flex: 1,
                hideLabel: true,
                margin: '0 5 0 0',
              },
              items: [
                {
                  xtype: 'numberfield',
                  name: 'CRON_NUMBER',
                  value: 1,
                  minValue: 1,
                  maxValue: 100,
                  format: 0,
                  decimalPrecision: 0,
                  allowBlank: false,
                },
                {
                  xtype: 'combo',
                  name: 'CRON_GUBUN',
                  queryMode: 'local',
                  displayField: 'CODE_NAME',
                  valueField: 'CODE_ID',
                  value: '01',
                  store: Ext.create('Ext.data.Store', {
                    data: [
                      { CODE_ID: '00', CODE_NAME: replaceLocale('월') },
                      { CODE_ID: '01', CODE_NAME: replaceLocale('시간') },
                      { CODE_ID: '02', CODE_NAME: replaceLocale('분') },
                      { CODE_ID: '03', CODE_NAME: replaceLocale('초') },
                    ],
                  }),
                  inputType: 'search',
                  allowBlank: false,
                },
              ],
            },
            {
              xtype: 'fieldcontainer',
              fieldLabel: replaceLocale('사용여부'),
              labelSeparator: '',
              layout: 'hbox',
              defaults: {
                flex: 1,
                hideLabel: true,
                margin: '0 5 0 0',
              },
              items: [
                {
                  xtype: 'checkboxfield',
                  name: 'USE_YN',
                },
              ],
            },
          ],
        },
      ],
    },
    {
      layout: { type: 'vbox', align: 'center', pack: 'top' },
      style: 'border-right:1px solid #eee;',
      bodyPadding: '200 10',
      items: [
        {
          xtype: 'component',
          html: '<i class="fa fa-angle-double-right fa-4x" aria-hidden="true"></i>',
          cls: 'cpArrowCls',
        },
      ],
    },
    {
      flex: 1,
      layout: {
        type: 'vbox',
        align: 'stretch',
      },
      items: [
        {
          xtype: 'grid',
          itemId: 'grid_ScheduleExe',
          title: replaceLocale('스케줄러 실행 이력'),
          // iconCls: 'x-fas fa-grip-lines-vertical',
          // ui: 'light',
          flex: 1.5,
          //                    style: 'border-left:1px solid #eee;',
          bind: {
            store: '{gridStore_ScheduleExe}',
          },
          columns: [
            {
              xtype: 'rownumberer',
            },
            {
              xtype: 'datecolumn',
              text: replaceLocale('시작시간'),
              format: 'Y/m/d H:i:s',
              dataIndex: 'SCHE_BGN',
              width: 140,
            },
            {
              xtype: 'datecolumn',
              text: replaceLocale('종료시간'),
              format: 'Y/m/d H:i:s',
              dataIndex: 'SCHE_END',
              width: 140,
            },
            {
              text: replaceLocale('수행시간(초)'),
              dataIndex: 'RES_TIME',
              align: 'center',
            },
            {
              text: replaceLocale('상태'),
              dataIndex: 'STATUS',
              align: 'center',
              width: 75,
              renderer: function (value, meta, record) {
                if (value == 'true') {
                  meta.tdStyle = 'background-color:green;color:#fff';
                  return replaceLocale('성공');
                } else if (value == 'false') {
                  meta.tdStyle = 'background-color:red;color:#fff';
                  return replaceLocale('실패');
                } else {
                  return value;
                }
              },
            },
            {
              text: replaceLocale('에러내용'),
              dataIndex: 'RESULT_MSG',
              flex: 1,
              renderer: function (value, meta, record) {
                if (record.data.STATUS != 'true') {
                  return value;
                }
              },
            },
          ],
        },
        {
          xtype: 'grid',
          itemId: 'grid_ErrorLog',
          title: replaceLocale('스케줄러 에러 로그'),
          // iconCls: 'x-fas fa-grip-lines-vertical',
          // ui: 'light',
          flex: 0.9,
          //                    style: 'border-left:1px solid #eee;',
          // margin: '30 0 0 0',
          bind: {
            store: '{gridStore_ErrorLog}',
          },
          columns: [
            {
              xtype: 'rownumberer',
            },
            {
              text: replaceLocale('데이터구분'),
              dataIndex: 'DATA_GBN',
              align: 'center',
              width: 90,
            },
            {
              text: replaceLocale('주요코드'),
              dataIndex: 'KEY_CODE',
              align: 'LEFT',
              width: 150,
            },
            {
              text: replaceLocale('메시지'),
              dataIndex: 'MESSAGE',
              align: 'LEFT',
              flex: 1,
              renderer: function (value, meta, record) {
                meta.tdCls = 'fontImpotantCls';
                return value;
              },
            },
            {
              xtype: 'datecolumn',
              text: replaceLocale('등록일시'),
              format: 'Y/m/d H:i:s',
              dataIndex: 'REG_DT',
              width: 140,
              exportRenderer: Ext.util.Format.dateRenderer('Y/m/d H:i:s'),
            },
          ],
        },
      ],
    },
  ],
});
