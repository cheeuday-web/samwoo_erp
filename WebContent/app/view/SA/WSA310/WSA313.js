Ext.define('iPlusERP.view.SA.WSA310.WSA313', {
  extend: 'Ext.panel.Panel',
  xtype: 'WSA313',

  controller: 'WSA313',
  viewModel: 'WSA313',

  layout: {
    type: 'vbox',
    align: 'stretch',
  },

  dockedItems: [
    {
      xtype: 'commonToolbar2',
    },
  ],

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
          items: [
            {
              xtype: 'fieldcontainer',
              layout: 'hbox',
              defaults: {
                flex: 1,
                margin: '0 5 0 0',
              },
              items: [
                {
                  xtype: 'button',
                  text: '선택사항',
                  iconAlign: 'right',
                  // iconCls: 'x-fa fa-caret-down',
                  ui: 'btnCls_other3',
                  ytype: true,
                  menu: {
                    plain: true,
                    defaults: {
                      padding: '5 0 0 0',
                    },
                    items: [
                      {
                        xtype: 'tagfield',
                        itemId: 'cboPlant',
                        emptyText: replaceLocale('사업장'),
                        autoEl: {
                          'data-qtip': '사업장',
                        },
                        queryMode: 'local',
                        displayField: 'CODE_NAME',
                        valueField: 'CODE_ID',
                        bind: {
                          store: '{storeCombo_Plant}',
                        },
                        publishes: 'value',
                        forceSelection: true,
                        editable: true,
                      },
                      {
                        xtype: 'tagfield',
                        itemId: 'cboOrderGbn2',
                        emptyText: '수주구분',
                        autoEl: {
                          'data-qtip': replaceLocale('수주구분'),
                        },
                        queryMode: 'local',
                        displayField: 'CODE_NAME',
                        valueField: 'CODE_ID',
                        bind: {
                          store: '{cboStoreOrderGbn}',
                        },
                        // value: '3',
                        publishes: 'value',
                        forceSelection: true,
                        editable: true,
                      },
                      {
                        xtype: 'toolbar',
                        padding: '5 0',
                        items: [
                          {
                            xtype: 'button',
                            itemId: 'btn_OptionApply',
                            ui: 'btnCls_other2',
                            text: '적용하기',
                          },
                          '->',
                          {
                            xtype: 'button',
                            itemId: 'btn_OptionReset',
                            ui: 'btnCls_other3',
                            text: '초기화',
                          },
                        ],
                      },
                    ],
                  },
                },
              ],
            },
          ],
        },
      ],
    },
  ],

  items: [
    {
      xtype: 'tabpanel',
      flex: 1,
      tbar: [
        {
          xtype: 'datefield',
          itemId: 'df_fieldDate',
          width: 75,
          format: 'Y.m',
          fieldStyle: 'font-weight:bold;text-align:center;',
          margin: '0 1 0 0',
          readOnly: true,
          readOnlyCls: 'fieldReadOnlyCls',
          value: new Date(),
        },
        {
          xtype: 'textfield',
          itemId: 'df_FromTo',
          width: 110,
          fieldStyle: 'font-weight:bold;text-align:center;',
          readOnly: true,
          readOnlyCls: 'fieldReadOnlyCls',
        },
        {
          xtype: 'segmentedbutton',
          itemId: 'segBtn_01',
          allowToggle: false,
          items: [
            {
              text: replaceLocale('<'),
              handler: 'onPreMonth',
            },
            {
              text: replaceLocale('>'),
              handler: 'onNextMonth',
            },
            {
              text: replaceLocale('오늘'),
              handler: 'onToday',
            },
          ],
        },
        {
          xtype: 'segmentedbutton',
          itemId: 'segBtn_02',
          allowToggle: true,
          items: [
            {
              text: replaceLocale('주간'),
              pressed: true,
              handler: 'onToday',
            },
            {
              text: replaceLocale('월간'),
              hidden: true,
              handler: 'onToday',
            },
          ],
        },
        {
          xtype: 'component',
          margin: '0 5 0 10',
          html: '<span style="display:inline-block; width:15px; height:15px; background:#ccc; border-radius:50%; margin-right:5px; vertical-align:top;"></span>대기중',
        },
        {
          xtype: 'component',
          margin: '0 5 0 10',
          html: '<span style="display:inline-block; width:15px; height:15px; background:#FF8A80; border-radius:50%; margin-right:5px; vertical-align:top;"></span>지연',
        },
        {
          xtype: 'component',
          margin: '0 5 0 10',
          html: '<span style="display:inline-block; width:15px; height:15px; background:#3f51b5; border-radius:50%; margin-right:5px; vertical-align:top;"></span>완료',
        },
      ],
      items: [
        {
          xtype: 'calendar-week',
          itemId: 'cal_01',
          title: replaceLocale('수주/출고 캘린더'),
          bind: {
            value: '{value}',
            store: '{calStore}',
          },
          flex: 1,
          scrollable: {
            y: true,
            x: false,
          },
          timezoneOffset: -540,
          firstDayOfWeek: 1,
          visibleDays: 5,
          addForm: null,
          editForm: null,
          draggable: false,
          bodyCls: 'hide-timezone', // CSS 클래스 추가
        },
        {
          xtype: 'calendar-week',
          itemId: 'cal_02',
          title: replaceLocale('자재 입고/출고 캘린더'),
          bind: {
            value: '{value}',
            store: '{calStore2}',
          },
          flex: 1,
          scrollable: {
            y: true,
            x: false,
          },
          timezoneOffset: -540,
          firstDayOfWeek: 1,
          visibleDays: 5,
          addForm: null,
          editForm: null,
          draggable: false,
          bodyCls: 'hide-timezone', // CSS 클래스 추가
        },
        {
          xtype: 'calendar-week',
          itemId: 'cal_03',
          title: replaceLocale('생산계획 캘린더'),
          bind: {
            value: '{value}',
            store: '{calStore3}',
          },
          flex: 1,
          scrollable: {
            y: true,
            x: false,
          },
          timezoneOffset: -540,
          firstDayOfWeek: 1,
          visibleDays: 5,
          addForm: null,
          editForm: null,
          draggable: false,
          bodyCls: 'hide-timezone', // CSS 클래스 추가
        },
      ],
    },
  ],
});
