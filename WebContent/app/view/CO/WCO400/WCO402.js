Ext.define('iPlusERP.view.CO.WCO400.WCO402', {
  extend: 'Ext.panel.Panel',
  xtype: 'WCO402',
  title: '시스템 사용실태 현황',

  requires: ['Ext.sparkline.Pie'],

  controller: 'WCO402',

  viewModel: {
    type: 'WCO402',
    data: {
      MODULE_ID: 'A0000',
      FORM_ID: 'WCO402',
    },
  },

  layout: 'fit',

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
      xtype: 'tabpanel',
      deferredRender: false,
      items: [
        {
          xtype: 'grid',
          title: replaceLocale('사용자별 최종접속정보'),
          itemId: 'grid_01',
          bind: {
            store: '{gridStore_01}',
          },
          stateful: true,
          stateId:
            'WCO402_grid_01_' + window.sessionStorage.getItem('loginFlagUser'),
          tbar: [
            {
              xtype: 'fieldset',
              width: '100%',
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
                      fieldLabel: replaceLocale('사용일자'),
                      labelSeparator: '',
                      combineErrors: true,
                      msgTarget: 'side',
                      layout: 'hbox',
                      defaults: {
                        flex: 1,
                        hideLabel: true,
                        margin: '0 5 0 0',
                      },
                      items: [
                        {
                          xtype: 'datefield',
                          itemId: 'df_Start',
                          fieldLabel: 'Start',
                          value: Ext.Date.getFirstDateOfMonth(new Date()),
                          inputType: 'search',
                          allowBlank: false,
                        },
                        {
                          xtype: 'datefield',
                          itemId: 'df_End',
                          fieldLabel: 'End',
                          padding: '0 0 0 10',
                          value: new Date(),
                          inputType: 'search',
                          allowBlank: false,
                        },
                      ],
                    },
                  ],
                },
                {
                  xtype: 'fieldcontainer',
                  items: [
                    {
                      xtype: 'checkboxfield',
                      itemId: 'cbf_viewGbn',
                      boxLabel: replaceLocale('로그기록 전체보기'),
                    },
                  ],
                },
              ],
            },
          ],
          columns: [
            {
              xtype: 'rownumberer',
            },
            {
              text: replaceLocale('사용자'),
              width: 200,
              dataIndex: 'CHARGE_NAME',
              filter: {
                type: 'string',
                itemDefaults: {
                  emptyText: 'Search for...',
                },
              },
            },
            {
              text: replaceLocale('사용자ID'),
              width: 110,
              dataIndex: 'USER_LOGIN_ID',
              filter: {
                type: 'string',
                itemDefaults: {
                  emptyText: 'Search for...',
                },
              },
            },
            {
              text: replaceLocale('사용일시'),
              align: 'center',
              dataIndex: 'REG_DATE',
              width: 125,
              filter: {
                type: 'string',
                itemDefaults: {
                  emptyText: 'Search for...',
                },
              },
              renderer: function (value) {
                var secDate = value; /// 문자열 or  숫자 데이터
                var year = secDate.substr(0, 4);
                var month = secDate.substr(4, 2);
                var day = secDate.substr(6, 2);
                var min = secDate.substr(8, 2);
                var sec = secDate.substr(10, 2);
                var dateDay = new Date(year, month - 1, day); // date로 변경
                var dateTime = new Date(year, month - 1, day, min, sec); // date로 변경

                var nowdate = new Date();
                var nowyear = nowdate.getFullYear();
                var nowmonth =
                  nowdate.getMonth() + 1 < 10
                    ? '0' + (nowdate.getMonth() + 1)
                    : nowdate.getMonth() + 1; // 0부터 시작하므로 1더함 더함
                var nowday =
                  nowdate.getDate() < 10
                    ? '0' + nowdate.getDate()
                    : nowdate.getDate();

                var oldDate = year + month + day;
                var nowDate = nowyear + '' + nowmonth + '' + nowday;
                if (oldDate == nowDate) {
                  var old = dateTime;
                  var now = new Date();
                  var gap = now.getTime() - old.getTime();
                  var sec_gap = gap / 1000;
                  var min_gap = gap / 1000 / 60;
                  var hour_gap = gap / 1000 / 60 / 60;
                  if (parseInt(hour_gap) > 0) {
                    value = parseInt(hour_gap) + replaceLocale('시간전');
                  } else if (parseInt(min_gap) > 0) {
                    value = parseInt(min_gap) + replaceLocale('분전');
                  } else {
                    value = parseInt(sec_gap) + replaceLocale('초전');
                  }
                } else {
                  if (value.replace(/\s/g, '') != '') {
                    value =
                      value.substring(0, 4) +
                      '/' +
                      value.substring(4, 6) +
                      '/' +
                      value.substring(6, 8) +
                      ' ' +
                      value.substring(8, 10) +
                      ':' +
                      value.substring(10, 12);
                  }
                }

                return value;
              },
              exportRenderer: function (value) {
                var secDate = value; /// 문자열 or  숫자 데이터
                if (secDate) {
                  var year = secDate.substr(0, 4);
                  var month = secDate.substr(4, 2);
                  var day = secDate.substr(6, 2);
                  var min = secDate.substr(8, 2);
                  var sec = secDate.substr(10, 2);
                  var dateDay = new Date(year, month - 1, day); // date로 변경
                  var dateTime = new Date(year, month - 1, day, min, sec); // date로 변경

                  var nowdate = new Date();
                  var nowyear = nowdate.getFullYear();
                  var nowmonth =
                    nowdate.getMonth() + 1 < 10
                      ? '0' + (nowdate.getMonth() + 1)
                      : nowdate.getMonth() + 1; // 0부터 시작하므로 1더함 더함
                  var nowday =
                    nowdate.getDate() < 10
                      ? '0' + nowdate.getDate()
                      : nowdate.getDate();

                  var oldDate = year + month + day;
                  var nowDate = nowyear + '' + nowmonth + '' + nowday;
                  if (oldDate == nowDate) {
                    var old = dateTime;
                    var now = new Date();
                    var gap = now.getTime() - old.getTime();
                    var sec_gap = gap / 1000;
                    var min_gap = gap / 1000 / 60;
                    var hour_gap = gap / 1000 / 60 / 60;
                    if (parseInt(hour_gap) > 0) {
                      value = parseInt(hour_gap) + replaceLocale('시간전');
                    } else if (parseInt(min_gap) > 0) {
                      value = parseInt(min_gap) + replaceLocale('분전');
                    } else {
                      value = parseInt(sec_gap) + replaceLocale('초전');
                    }
                  } else {
                    if (value.replace(/\s/g, '') != '') {
                      value =
                        value.substring(0, 4) +
                        '/' +
                        value.substring(4, 6) +
                        '/' +
                        value.substring(6, 8) +
                        ' ' +
                        value.substring(8, 10) +
                        ':' +
                        value.substring(10, 12);
                    }
                  }
                }
                return value;
              },
            },
            {
              text: replaceLocale('사용구분'),
              align: 'center',
              dataIndex: 'OPEN_FLAG_NAME',
              filter: 'list',
            },
            {
              text: replaceLocale('서브메뉴명'),
              width: 200,
              dataIndex: 'MONAME',
            },
            {
              text: replaceLocale('프로그램명'),
              width: 200,
              dataIndex: 'PNAME',
            },
            {
              text: replaceLocale('접속IP'),
              align: 'center',
              width: 120,
              dataIndex: 'USR_IP',
              filter: {
                type: 'string',
                itemDefaults: {
                  emptyText: 'Search for...',
                },
              },
            },
            {
              text: replaceLocale('접속브라우저'),
              align: 'center',
              dataIndex: 'USR_BROWSER',
            },
          ],
        },
        {
          xtype: 'grid',
          title: replaceLocale('발주접수실태현황'),
          itemId: 'grid_02',
          bind: {
            store: '{gridStore_02}',
          },
          features: [
            {
              ftype: 'summary',
              dock: 'bottom',
            },
          ],
          hidden: true,
          tbar: [
            {
              xtype: 'fieldset',
              width: '100%',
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
                      xtype: 'combo',
                      itemId: 'cbo_Org',
                      fieldLabel: replaceLocale('구매조직'),
                      fieldCls: 'fieldLabelCls',
                      labelSeparator: '',
                      queryMode: 'local',
                      displayField: 'CODE_NM',
                      valueField: 'CODE_ID',
                      editable: false,
                      allowBlank: false,
                      bind: {
                        store: '{cboStore_Org}',
                      },
                      listeners: {
                        render: function (cbo) {
                          cbo.setValue(gOrgCd);
                          cbo.originalValue = gOrgCd;
                        },
                        select: 'onView',
                      },
                    },
                    {
                      xtype: 'fieldcontainer',
                      fieldLabel: replaceLocale('발주일자'),
                      labelSeparator: '',
                      combineErrors: true,
                      msgTarget: 'side',
                      layout: 'hbox',
                      defaults: {
                        flex: 1,
                        hideLabel: true,
                        margin: '0 5 0 0',
                      },
                      items: [
                        {
                          xtype: 'datefield',
                          itemId: 'df_Start2',
                          fieldLabel: 'Start',
                          value: Ext.Date.add(new Date(), Ext.Date.MONTH, -3),
                          inputType: 'search',
                          allowBlank: false,
                        },
                        {
                          xtype: 'datefield',
                          itemId: 'df_End2',
                          fieldLabel: 'End',
                          padding: '0 0 0 10',
                          value: new Date(),
                          inputType: 'search',
                          allowBlank: false,
                        },
                      ],
                    },
                  ],
                },
              ],
            },
          ],
          columns: [
            {
              xtype: 'rownumberer',
              summaryRenderer: function (value, summaryData, dataIndex, meta) {
                return '합계';
              },
            },
            {
              text: replaceLocale('SAP업체코드'),
              dataIndex: 'ERP_VD_CD',
              // sortable: false,
              align: 'center',
            },
            {
              text: replaceLocale('공급사명'),
              width: 300,
              dataIndex: 'VD_NM_LOC',
            },
            {
              text: replaceLocale('발주정보'),
              columns: [
                {
                  text: replaceLocale('발주건수'),
                  align: 'end',
                  dataIndex: 'TOTAL_CNT',
                  summaryType: 'sum',
                  width: 90,
                  renderer: function (value, meta) {
                    if (value > 0) {
                      return Ext.util.Format.number(value, '0,000');
                    }
                  },
                },
                {
                  text: replaceLocale('접수건수'),
                  align: 'end',
                  dataIndex: 'A_CNT',
                  summaryType: 'sum',
                  width: 90,
                  renderer: function (value, meta) {
                    if (value > 0) {
                      meta.tdStyle = 'color:blue;';
                      return Ext.util.Format.number(value, '0,000');
                    }
                  },
                  summaryRenderer: function (
                    value,
                    summaryData,
                    dataIndex,
                    meta
                  ) {
                    if (value > 0) {
                      meta.tdStyle = 'color:blue;';
                      return Ext.util.Format.number(value, '0,000');
                    }
                  },
                },
                {
                  text: replaceLocale('미접수건수'),
                  align: 'end',
                  dataIndex: 'T_CNT',
                  summaryType: 'sum',
                  width: 90,
                  renderer: function (value, meta) {
                    if (value > 0) {
                      meta.tdStyle = 'color:red;';
                      return Ext.util.Format.number(value, '0,000');
                    }
                  },
                  summaryRenderer: function (
                    value,
                    summaryData,
                    dataIndex,
                    meta
                  ) {
                    if (value > 0) {
                      meta.tdStyle = 'color:red;';
                      return Ext.util.Format.number(value, '0,000');
                    }
                  },
                },
                {
                  xtype: 'widgetcolumn',
                  text: replaceLocale('대비율(%)'),
                  widget: {
                    xtype: 'progressbarwidget',
                    bind: '{record.TOTAL_PER}',
                    textTpl: ['{percent:number("0")}%'],
                  },
                  summaryRenderer: function (
                    value,
                    summaryData,
                    dataIndex,
                    meta
                  ) {
                    meta.tdStyle = 'padding-top:5px;text-align:right';
                    var per =
                      (this.up('grid').getStore().sum('A_CNT') /
                        this.up('grid').getStore().sum('TOTAL_CNT')) *
                      100;
                    if (per > 0) {
                      return Ext.util.Format.number(per, '0,000%');
                    }
                  },
                },
              ],
            },
            {
              text: replaceLocale('납품정보'),
              columns: [
                {
                  text: replaceLocale('납품서(업체)'),
                  align: 'end',
                  dataIndex: 'S_CNT',
                  summaryType: 'sum',
                  renderer: function (value, meta) {
                    if (value > 0) {
                      return Ext.util.Format.number(value, '0,000');
                    }
                  },
                  summaryRenderer: function (
                    value,
                    summaryData,
                    dataIndex,
                    meta
                  ) {
                    if (value > 0) {
                      return Ext.util.Format.number(value, '0,000');
                    }
                  },
                },
                {
                  text: replaceLocale('납품서(담당)'),
                  align: 'end',
                  dataIndex: 'B_CNT',
                  summaryType: 'sum',
                  renderer: function (value, meta) {
                    if (value > 0) {
                      return Ext.util.Format.number(value, '0,000');
                    }
                  },
                  summaryRenderer: function (
                    value,
                    summaryData,
                    dataIndex,
                    meta
                  ) {
                    if (value > 0) {
                      return Ext.util.Format.number(value, '0,000');
                    }
                  },
                },
                {
                  text: replaceLocale('준수건수'),
                  align: 'end',
                  dataIndex: 'OK_CNT',
                  summaryType: 'sum',
                  width: 90,
                  renderer: function (value, meta) {
                    if (value > 0) {
                      meta.tdStyle = 'color:blue;';
                      return Ext.util.Format.number(value, '0,000');
                    }
                  },
                  summaryRenderer: function (
                    value,
                    summaryData,
                    dataIndex,
                    meta
                  ) {
                    if (value > 0) {
                      meta.tdStyle = 'color:blue;';
                      return Ext.util.Format.number(value, '0,000');
                    }
                  },
                },
                {
                  text: replaceLocale('미준수건수'),
                  align: 'end',
                  dataIndex: 'NOK_CNT',
                  summaryType: 'sum',
                  width: 90,
                  renderer: function (value, meta) {
                    if (value > 0) {
                      meta.tdStyle = 'color:red;';
                      return Ext.util.Format.number(value, '0,000');
                    }
                  },
                  summaryRenderer: function (
                    value,
                    summaryData,
                    dataIndex,
                    meta
                  ) {
                    if (value > 0) {
                      meta.tdStyle = 'color:red;';
                      return Ext.util.Format.number(value, '0,000');
                    }
                  },
                },
                {
                  xtype: 'widgetcolumn',
                  text: replaceLocale('준수율(%)'),
                  widget: {
                    xtype: 'progressbarwidget',
                    bind: '{record.PIE_PER}',
                    textTpl: ['{percent:number("0")}%'],
                  },
                  summaryRenderer: function (
                    value,
                    summaryData,
                    dataIndex,
                    meta
                  ) {
                    meta.tdStyle = 'padding-top:5px;text-align:right';
                    var per =
                      (this.up('grid').getStore().sum('OK_CNT') /
                        (this.up('grid').getStore().sum('S_CNT') +
                          this.up('grid').getStore().sum('B_CNT'))) *
                      100;
                    if (per > 0) {
                      return Ext.util.Format.number(per, '0,000%');
                    }
                  },
                },
                {
                  text: 'Pie',
                  xtype: 'widgetcolumn',
                  width: 40,
                  widget: {
                    xtype: 'sparklinepie',
                    bind: '{record.PIE_VALUES}',
                  },
                  renderer: function (value, meta) {
                    meta.tdStyle = 'margin-left:3px;';
                    return value;
                  },
                },
              ],
            },
          ],
        },
        {
          xtype: 'grid',
          title: replaceLocale('메일발송로그현황'),
          itemId: 'grid_03',
          bind: {
            store: '{gridStore_03}',
          },
          stateId:
            'WCO402_grid_03_V2' +
            window.sessionStorage.getItem('loginFlagUser'),
          stateful: true,
          tbar: [
            {
              xtype: 'fieldset',
              width: '100%',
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
                      fieldLabel: replaceLocale('등록일'),
                      labelSeparator: '',
                      combineErrors: true,
                      msgTarget: 'side',
                      layout: 'hbox',
                      defaults: {
                        flex: 1,
                        hideLabel: true,
                        margin: '0 5 0 0',
                      },
                      items: [
                        {
                          xtype: 'datefield',
                          itemId: 'df_Start3',
                          fieldLabel: 'Start',
                          value: Ext.Date.getFirstDateOfMonth(new Date()),
                          inputType: 'search',
                          allowBlank: false,
                        },
                        {
                          xtype: 'datefield',
                          itemId: 'df_End3',
                          fieldLabel: 'End',
                          padding: '0 0 0 10',
                          value: new Date(),
                          inputType: 'search',
                          allowBlank: false,
                        },
                        {
                          xtype: 'tbspacer',
                          flex: 1,
                        },
                        {
                          xtype: 'button',
                          text: replaceLocale('발송여부 저장'),
                          ui: 'btnCls_other2',
                          hidden: true,
                          listeners: {
                            click: 'onSendFlagChange',
                            render: function (btn) {
                              if (gLevelCode.indexOf('Admin') !== -1) {
                                btn.setHidden(false);
                              }
                            },
                          },
                        },
                      ],
                    },
                  ],
                },
              ],
            },
          ],
          columns: [
            {
              xtype: 'rownumberer',
            },
            {
              text: replaceLocale('메일ID'),
              width: 80,
              align: 'center',
              dataIndex: 'EMAIL_SEQ',
            },
            {
              text: replaceLocale('제목'),
              width: 600,
              dataIndex: 'SND_TITLE',
            },
            {
              xtype: 'actioncolumn',
              text: replaceLocale('보기'),
              width: 48,
              items: [
                {
                  iconCls: 'x-fas fa-search',
                  handler: 'onActionDetailMail',
                },
              ],
            },
            {
              text: replaceLocale('받는사람'),
              width: 200,
              dataIndex: 'TO_NAME',
            },
            {
              text: replaceLocale('참조'),
              width: 200,
              dataIndex: 'REF_NAME',
            },
            {
              xtype: 'datecolumn',
              text: replaceLocale('등록일'),
              dataIndex: 'REG_DT',
            },
            {
              text: replaceLocale('발송일'),
              dataIndex: 'SEND_DT',
              align: 'center',
              width: 125,
              renderer: function (value) {
                var secDate = value; /// 문자열 or  숫자 데이터
                var year = secDate.substr(0, 4);
                var month = secDate.substr(4, 2);
                var day = secDate.substr(6, 2);
                var min = secDate.substr(8, 2);
                var sec = secDate.substr(10, 2);
                var dateDay = new Date(year, month - 1, day); // date로 변경
                var dateTime = new Date(year, month - 1, day, min, sec); // date로 변경

                var nowdate = new Date();
                var nowyear = nowdate.getFullYear();
                var nowmonth =
                  nowdate.getMonth() + 1 < 10
                    ? '0' + (nowdate.getMonth() + 1)
                    : nowdate.getMonth() + 1; // 0부터 시작하므로 1더함 더함
                var nowday =
                  nowdate.getDate() < 10
                    ? '0' + nowdate.getDate()
                    : nowdate.getDate();

                var oldDate = year + month + day;
                var nowDate = nowyear + '' + nowmonth + '' + nowday;
                if (oldDate == nowDate) {
                  var old = dateTime;
                  var now = new Date();
                  var gap = now.getTime() - old.getTime();
                  var sec_gap = gap / 1000;
                  var min_gap = gap / 1000 / 60;
                  var hour_gap = gap / 1000 / 60 / 60;
                  if (parseInt(hour_gap) > 0) {
                    value = parseInt(hour_gap) + replaceLocale('시간전');
                  } else if (parseInt(min_gap) > 0) {
                    value = parseInt(min_gap) + replaceLocale('분전');
                  } else {
                    value = parseInt(sec_gap) + replaceLocale('초전');
                  }
                } else {
                  if (value.replace(/\s/g, '') != '') {
                    value =
                      value.substring(0, 4) +
                      '/' +
                      value.substring(4, 6) +
                      '/' +
                      value.substring(6, 8) +
                      ' ' +
                      value.substring(8, 10) +
                      ':' +
                      value.substring(10, 12);
                  }
                }

                return value;
              },
              exportRenderer: function (value) {
                var secDate = value; /// 문자열 or  숫자 데이터
                if (secDate) {
                  var year = secDate.substr(0, 4);
                  var month = secDate.substr(4, 2);
                  var day = secDate.substr(6, 2);
                  var min = secDate.substr(8, 2);
                  var sec = secDate.substr(10, 2);
                  var dateDay = new Date(year, month - 1, day); // date로 변경
                  var dateTime = new Date(year, month - 1, day, min, sec); // date로 변경

                  var nowdate = new Date();
                  var nowyear = nowdate.getFullYear();
                  var nowmonth =
                    nowdate.getMonth() + 1 < 10
                      ? '0' + (nowdate.getMonth() + 1)
                      : nowdate.getMonth() + 1; // 0부터 시작하므로 1더함 더함
                  var nowday =
                    nowdate.getDate() < 10
                      ? '0' + nowdate.getDate()
                      : nowdate.getDate();

                  var oldDate = year + month + day;
                  var nowDate = nowyear + '' + nowmonth + '' + nowday;
                  if (oldDate == nowDate) {
                    var old = dateTime;
                    var now = new Date();
                    var gap = now.getTime() - old.getTime();
                    var sec_gap = gap / 1000;
                    var min_gap = gap / 1000 / 60;
                    var hour_gap = gap / 1000 / 60 / 60;
                    if (parseInt(hour_gap) > 0) {
                      value = parseInt(hour_gap) + replaceLocale('시간전');
                    } else if (parseInt(min_gap) > 0) {
                      value = parseInt(min_gap) + replaceLocale('분전');
                    } else {
                      value = parseInt(sec_gap) + replaceLocale('초전');
                    }
                  } else {
                    if (value.replace(/\s/g, '') != '') {
                      value =
                        value.substring(0, 4) +
                        '/' +
                        value.substring(4, 6) +
                        '/' +
                        value.substring(6, 8) +
                        ' ' +
                        value.substring(8, 10) +
                        ':' +
                        value.substring(10, 12);
                    }
                  }
                }
                return value;
              },
            },
            {
              xtype: 'checkcolumn',
              text: replaceLocale('발송여부'),
              width: 80,
              align: 'center',
              dataIndex: 'SEND_BOOL',
              // hidden: true,
              // listeners: {
              //   render: function (col) {
              //     if (gLevelCode.indexOf('Admin') !== -1) {
              //       col.setHidden(false);
              //     }
              //   },
              // },
              renderer: function (value, meta, record) {
                if (gLevelCode.indexOf('Admin') === -1) {
                  meta.tdCls = 'x-item-disabled';
                }
                if (record.get('SEND_DT')) {
                  meta.tdCls = 'x-item-disabled';
                }
                return new Ext.grid.column.Check().renderer(value);
              },
            },
            {
              text: replaceLocale('수신확인일'),
              dataIndex: 'RECV_DT',
              align: 'center',
              width: 125,
              renderer: function (value) {
                var secDate = value; /// 문자열 or  숫자 데이터
                var year = secDate.substr(0, 4);
                var month = secDate.substr(4, 2);
                var day = secDate.substr(6, 2);
                var min = secDate.substr(8, 2);
                var sec = secDate.substr(10, 2);
                var dateDay = new Date(year, month - 1, day); // date로 변경
                var dateTime = new Date(year, month - 1, day, min, sec); // date로 변경

                var nowdate = new Date();
                var nowyear = nowdate.getFullYear();
                var nowmonth =
                  nowdate.getMonth() + 1 < 10
                    ? '0' + (nowdate.getMonth() + 1)
                    : nowdate.getMonth() + 1; // 0부터 시작하므로 1더함 더함
                var nowday =
                  nowdate.getDate() < 10
                    ? '0' + nowdate.getDate()
                    : nowdate.getDate();

                var oldDate = year + month + day;
                var nowDate = nowyear + '' + nowmonth + '' + nowday;
                if (oldDate == nowDate) {
                  var old = dateTime;
                  var now = new Date();
                  var gap = now.getTime() - old.getTime();
                  var sec_gap = gap / 1000;
                  var min_gap = gap / 1000 / 60;
                  var hour_gap = gap / 1000 / 60 / 60;
                  if (parseInt(hour_gap) > 0) {
                    value = parseInt(hour_gap) + replaceLocale('시간전');
                  } else if (parseInt(min_gap) > 0) {
                    value = parseInt(min_gap) + replaceLocale('분전');
                  } else {
                    value = parseInt(sec_gap) + replaceLocale('초전');
                  }
                } else {
                  if (value.replace(/\s/g, '') != '') {
                    value =
                      value.substring(0, 4) +
                      '/' +
                      value.substring(4, 6) +
                      '/' +
                      value.substring(6, 8) +
                      ' ' +
                      value.substring(8, 10) +
                      ':' +
                      value.substring(10, 12);
                  }
                }

                return value;
              },
              exportRenderer: function (value) {
                var secDate = value; /// 문자열 or  숫자 데이터
                if (secDate) {
                  var year = secDate.substr(0, 4);
                  var month = secDate.substr(4, 2);
                  var day = secDate.substr(6, 2);
                  var min = secDate.substr(8, 2);
                  var sec = secDate.substr(10, 2);
                  var dateDay = new Date(year, month - 1, day); // date로 변경
                  var dateTime = new Date(year, month - 1, day, min, sec); // date로 변경

                  var nowdate = new Date();
                  var nowyear = nowdate.getFullYear();
                  var nowmonth =
                    nowdate.getMonth() + 1 < 10
                      ? '0' + (nowdate.getMonth() + 1)
                      : nowdate.getMonth() + 1; // 0부터 시작하므로 1더함 더함
                  var nowday =
                    nowdate.getDate() < 10
                      ? '0' + nowdate.getDate()
                      : nowdate.getDate();

                  var oldDate = year + month + day;
                  var nowDate = nowyear + '' + nowmonth + '' + nowday;
                  if (oldDate == nowDate) {
                    var old = dateTime;
                    var now = new Date();
                    var gap = now.getTime() - old.getTime();
                    var sec_gap = gap / 1000;
                    var min_gap = gap / 1000 / 60;
                    var hour_gap = gap / 1000 / 60 / 60;
                    if (parseInt(hour_gap) > 0) {
                      value = parseInt(hour_gap) + replaceLocale('시간전');
                    } else if (parseInt(min_gap) > 0) {
                      value = parseInt(min_gap) + replaceLocale('분전');
                    } else {
                      value = parseInt(sec_gap) + replaceLocale('초전');
                    }
                  } else {
                    if (value.replace(/\s/g, '') != '') {
                      value =
                        value.substring(0, 4) +
                        '/' +
                        value.substring(4, 6) +
                        '/' +
                        value.substring(6, 8) +
                        ' ' +
                        value.substring(8, 10) +
                        ':' +
                        value.substring(10, 12);
                    }
                  }
                }
                return value;
              },
            },
          ],
        },
        {
          xtype: 'grid',
          title: replaceLocale('발주전송로그현황'),
          itemId: 'grid_04',
          bind: {
            store: '{gridStore_04}',
          },
          flex: 1,
          hidden: true,
          tbar: [
            {
              xtype: 'fieldset',
              width: '100%',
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
                      fieldLabel: replaceLocale('발주요청일'),
                      combineErrors: true,
                      msgTarget: 'side',
                      layout: 'hbox',
                      defaults: {
                        flex: 1,
                        hideLabel: true,
                        margin: '0 5 0 0',
                      },
                      items: [
                        {
                          xtype: 'datefield',
                          itemId: 'df_Start4',
                          fieldLabel: 'Start',
                          value: Ext.Date.add(new Date(), Ext.Date.MONTH, -1),
                          inputType: 'search',
                          allowBlank: false,
                        },
                        {
                          xtype: 'datefield',
                          itemId: 'df_End4',
                          fieldLabel: 'End',
                          padding: '0 0 0 10',
                          value: new Date(),
                          inputType: 'search',
                          allowBlank: false,
                        },
                      ],
                    },
                    {
                      xtype: 'textfield',
                      itemId: 'searchField4',
                      fieldLabel: replaceLocale('통합검색'),
                      emptyText: replaceLocale('발주번호, 자재코드 검색'),
                      inputType: 'search',
                      checkChangeBuffer: 300,
                      width: 300,
                      enableKeyEvents: true,
                      listeners: {
                        keyup: 'onKeyUp_Search',
                      },
                    },
                  ],
                },
              ],
            },
          ],
          columns: [
            {
              xtype: 'rownumberer',
            },
            {
              text: replaceLocale('차이여부'),
              dataIndex: 'CHECK_YN',
              align: 'center',
              width: 75,
              renderer: function (value, meta, record) {
                if (value == 'Y') {
                  meta.tdStyle = 'color:red;';
                }
                return value;
              },
            },
            {
              text: replaceLocale('로그-발주번호'),
              width: 120,
              align: 'center',
              dataIndex: 'EBELN',
              renderer: function (value, meta, record) {
                if (record.data.CHECK01 == '1') {
                  meta.tdStyle = 'color:red;';
                }
                return value;
              },
            },
            {
              text: replaceLocale('발주-발주번호'),
              width: 120,
              align: 'center',
              dataIndex: 'SAP_PO_NO',
            },
            {
              text: replaceLocale('로그-지급조건'),
              width: 120,
              align: 'center',
              dataIndex: 'ZTERM',
              renderer: function (value, meta, record) {
                if (record.data.CHECK02 == '1') {
                  meta.tdStyle = 'color:red;';
                }
                return value;
              },
            },
            {
              text: replaceLocale('발주-지급조건'),
              width: 120,
              align: 'center',
              dataIndex: 'PAY_TERMS_CD',
            },
            {
              text: replaceLocale('로그-인도조건'),
              width: 120,
              align: 'center',
              dataIndex: 'INCO1',
              renderer: function (value, meta, record) {
                if (record.data.CHECK03 == '1') {
                  meta.tdStyle = 'color:red;';
                }
                return value;
              },
            },
            {
              text: replaceLocale('발주-인도조건'),
              width: 120,
              align: 'center',
              dataIndex: 'DELY_TERMS_CD',
            },
            // {
            // 	text: replaceLocale('로그-구매그룹'),
            // 	width: 120,
            // 	align: 'center',
            // 	dataIndex: 'EKGRP',
            // 	renderer: function (value, meta, record) {
            // 		if (record.data.CHECK04 == '1') {
            // 			meta.tdStyle = 'color:red;';
            // 		}
            // 		return value;
            // 	}
            // },
            // {
            // 	text: replaceLocale('발주-구매그룹'),
            // 	width: 120,
            // 	align: 'center',
            // 	dataIndex: 'SAP_GRP_CD'
            // },
            {
              text: replaceLocale('로그-발주항번'),
              width: 120,
              align: 'center',
              dataIndex: 'EBELP',
              renderer: function (value, meta, record) {
                if (record.data.CHECK05 == '1') {
                  meta.tdStyle = 'color:red;';
                }
                return value;
              },
            },
            {
              text: replaceLocale('발주-발주항번'),
              width: 120,
              align: 'center',
              dataIndex: 'SAP_PO_LNO',
            },
            {
              text: replaceLocale('로그-자재코드'),
              width: 120,
              align: 'center',
              dataIndex: 'MATNR',
              renderer: function (value, meta, record) {
                if (record.data.CHECK06 == '1') {
                  meta.tdStyle = 'color:red;';
                }
                return value;
              },
            },
            {
              text: replaceLocale('발주-자재코드'),
              width: 120,
              align: 'center',
              dataIndex: 'ITEM_CD',
            },
            {
              xtype: 'numbercolumn',
              text: replaceLocale('로그-수량'),
              width: 120,
              format: '0,000',
              align: 'end',
              dataIndex: 'MENGE',
              renderer: function (value, meta, record) {
                if (record.data.CHECK07 == '1') {
                  meta.tdStyle = 'color:red;';
                }
                return value;
              },
            },
            {
              xtype: 'numbercolumn',
              text: replaceLocale('발주-수량'),
              width: 120,
              format: '0,000',
              align: 'end',
              dataIndex: 'ITEM_QTY',
            },
            {
              xtype: 'numbercolumn',
              text: replaceLocale('로그-단가'),
              width: 120,
              align: 'end',
              dataIndex: 'NETPR',
              renderer: function (value, meta, record) {
                if (record.data.CHECK08 == '1') {
                  meta.tdStyle = 'color:red;';
                }

                if (record.get('IDNLF_VIEW_FLAG') == '1') {
                  return Ext.util.Format.number(value, '0,000');
                }
              },
            },
            {
              xtype: 'numbercolumn',
              text: replaceLocale('발주-단가'),
              width: 120,
              align: 'end',
              dataIndex: 'ITEM_PRICE',
              renderer: function (value, meta, record) {
                if (value < 0) {
                  meta.tdStyle = 'color:red;';
                }

                if (record.get('IDNLF_VIEW_FLAG') == '1') {
                  return Ext.util.Format.number(value, '0,000');
                }
              },
            },
            {
              text: replaceLocale('로그-납품요청일'),
              width: 120,
              align: 'center',
              dataIndex: 'EINDT',
              renderer: function (value, meta, record) {
                if (record.data.CHECK09 == '1') {
                  meta.tdStyle = 'color:red;';
                }
                return value;
              },
            },
            {
              text: replaceLocale('발주-납품요청일'),
              width: 120,
              align: 'center',
              dataIndex: 'PO_CRE_DATE',
            },
            {
              text: replaceLocale('로그-삭제지시자'),
              width: 120,
              align: 'center',
              dataIndex: 'LOEKZ',
              renderer: function (value, meta, record) {
                if (record.data.CHECK10 == '1') {
                  meta.tdStyle = 'color:red;';
                }
                return value;
              },
            },
            {
              text: replaceLocale('발주-삭제지시자'),
              width: 120,
              align: 'center',
              dataIndex: 'GR_FLAG',
            },
            {
              text: replaceLocale('로그-납품완료지시자'),
              width: 120,
              align: 'center',
              dataIndex: 'ELIKZ',
              renderer: function (value, meta, record) {
                if (record.data.CHECK11 == '1') {
                  meta.tdStyle = 'color:red;';
                }
                return value;
              },
            },
            {
              text: replaceLocale('발주-납품완료지시자'),
              width: 120,
              align: 'center',
              dataIndex: 'ELIKZ_YN',
            },
          ],
        },
        {
          xtype: 'grid',
          title: replaceLocale('ERP모니터링현황'),
          itemId: 'grid_05',
          bind: {
            store: '{gridStore_05}',
          },
          flex: 1,
          tbar: [
            {
              xtype: 'fieldset',
              width: '100%',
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
                      fieldLabel: replaceLocale('기준일'),
                      layout: 'hbox',
                      defaults: {
                        flex: 1,
                        hideLabel: true,
                        margin: '0 5 0 0',
                      },
                      items: [
                        {
                          xtype: 'datefield',
                          itemId: 'df_Start5',
                          fieldLabel: 'Start',
                          value: new Date(),
                          minValue: '20220712',
                          maxValue: new Date(),
                          inputType: 'search',
                          allowBlank: false,
                        },
                      ],
                    },
                  ],
                },
              ],
            },
          ],
          columns: [
            {
              xtype: 'rownumberer',
            },
            {
              text: replaceLocale('구분'),
              width: 150,
              align: 'center',
              dataIndex: 'GUBUN_NAME',
            },
            {
              text: replaceLocale('종류'),
              width: 250,
              dataIndex: 'MONITORING_NAME',
            },
            {
              xtype: 'numbercolumn',
              text: replaceLocale('당일건수'),
              format: '0,000',
              dataIndex: 'TODAY_CNT',
            },
            {
              xtype: 'numbercolumn',
              text: replaceLocale('누계'),
              format: '0,000',
              dataIndex: 'ALL_CNT',
            },
            {
              text: replaceLocale('이상데이터, 에러 발생 내역, 비고'),
              flex: 1,
              dataIndex: 'BIGO',
            },
          ],
        },
        {
          xtype: 'tabpanel',
          title: replaceLocale('ERP데이터비교현황'),
          tbar: [
            {
              xtype: 'fieldset',
              width: '100%',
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
                      fieldLabel: replaceLocale('기준일'),
                      layout: 'hbox',
                      defaults: {
                        flex: 1,
                        hideLabel: true,
                        margin: '0 5 0 0',
                      },
                      items: [
                        {
                          xtype: 'datefield',
                          itemId: 'df_Start6',
                          fieldLabel: 'Start',
                          value: new Date(),
                          minValue: '20220712',
                          maxValue: new Date(),
                          inputType: 'search',
                          allowBlank: false,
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
              xtype: 'grid',
              title: replaceLocale('기준정보'),
              itemId: 'grid_06',
              bind: {
                store: '{gridStoreDiff_01}',
              },
              flex: 1,
              columns: [
                {
                  xtype: 'rownumberer',
                },
                {
                  text: replaceLocale('상태'),
                  dataIndex: 'MONITORING_STATUS',
                  align: 'center',
                  renderer: function (value, meta, record) {
                    if (value == 'DIFF_CNT') {
                      meta.tdStyle = 'background-color: #F44336;color:#fff;';
                      value = replaceLocale('건수다름');
                    } else {
                      meta.tdStyle = 'background-color: #009688;color:#fff;';
                      value = replaceLocale('정상');
                    }
                    return value;
                  },
                },
                {
                  text: replaceLocale('종류'),
                  width: 250,
                  dataIndex: 'MONITORING_NAME',
                },
                {
                  text: replaceLocale('당일건수'),
                  columns: [
                    {
                      xtype: 'numbercolumn',
                      text: replaceLocale('구ERP'),
                      format: '0,000',
                      dataIndex: 'TODAY_CNT2',
                    },
                    {
                      xtype: 'numbercolumn',
                      text: replaceLocale('신ERP'),
                      format: '0,000',
                      dataIndex: 'TODAY_CNT1',
                      renderer: function (value, meta, record) {
                        var oldValue = record.get('TODAY_CNT2');
                        var diff = value - oldValue;
                        var symbol = '';
                        var color = '';

                        if (diff > 0) {
                          symbol = '▲';
                          color = '#d32f2f';
                        } else if (diff < 0) {
                          symbol = '▼';
                          color = '#1976d2';
                        } else {
                          symbol = '━';
                          color = '#666';
                        }

                        meta.style = 'color:' + color + '; font-weight:bold;';
                        return (
                          Ext.util.Format.number(value, '0,000') +
                          ' <span style="font-size:14px">' +
                          symbol +
                          '</span>'
                        );
                      },
                    },
                  ],
                },
                {
                  text: replaceLocale('누계'),
                  columns: [
                    {
                      xtype: 'numbercolumn',
                      text: replaceLocale('구ERP'),
                      format: '0,000',
                      dataIndex: 'ALL_CNT2',
                    },
                    {
                      xtype: 'numbercolumn',
                      text: replaceLocale('신ERP'),
                      format: '0,000',
                      dataIndex: 'ALL_CNT1',
                      renderer: function (value, meta, record) {
                        var oldValue = record.get('ALL_CNT2');
                        var diff = value - oldValue;
                        var symbol = '';
                        var color = '';

                        if (diff > 0) {
                          symbol = '▲';
                          color = '#d32f2f';
                        } else if (diff < 0) {
                          symbol = '▼';
                          color = '#1976d2';
                        } else {
                          symbol = '━';
                          color = '#666';
                        }

                        meta.style = 'color:' + color + '; font-weight:bold;';
                        return (
                          Ext.util.Format.number(value, '0,000') +
                          ' <span style="font-size:14px">' +
                          symbol +
                          '</span>'
                        );
                      },
                    },
                  ],
                },
                {
                  text: replaceLocale('비고'),
                  flex: 1,
                  dataIndex: 'BIGO',
                },
              ],
            },
            {
              xtype: 'grid',
              title: replaceLocale('영업관리'),
              itemId: 'grid_07',
              bind: {
                store: '{gridStoreDiff_02}',
              },
              flex: 1,
              columns: [
                {
                  xtype: 'rownumberer',
                },
                {
                  text: replaceLocale('상태'),
                  dataIndex: 'MONITORING_STATUS',
                  align: 'center',
                  renderer: function (value, meta, record) {
                    if (value == 'DIFF_CNT') {
                      meta.tdStyle = 'background-color: #F44336;color:#fff;';
                      value = replaceLocale('건수다름');
                    } else {
                      meta.tdStyle = 'background-color: #009688;color:#fff;';
                      value = replaceLocale('정상');
                    }
                    return value;
                  },
                },
                {
                  text: replaceLocale('종류'),
                  width: 250,
                  dataIndex: 'MONITORING_NAME',
                },
                {
                  text: replaceLocale('당일건수'),
                  columns: [
                    {
                      xtype: 'numbercolumn',
                      text: replaceLocale('구ERP'),
                      format: '0,000',
                      dataIndex: 'TODAY_CNT2',
                    },
                    {
                      xtype: 'numbercolumn',
                      text: replaceLocale('신ERP'),
                      format: '0,000',
                      dataIndex: 'TODAY_CNT1',
                      renderer: function (value, meta, record) {
                        var oldValue = record.get('TODAY_CNT2');
                        var diff = value - oldValue;
                        var symbol = '';
                        var color = '';

                        if (diff > 0) {
                          symbol = '▲';
                          color = '#d32f2f';
                        } else if (diff < 0) {
                          symbol = '▼';
                          color = '#1976d2';
                        } else {
                          symbol = '━';
                          color = '#666';
                        }

                        meta.style = 'color:' + color + '; font-weight:bold;';
                        return (
                          Ext.util.Format.number(value, '0,000') +
                          ' <span style="font-size:14px">' +
                          symbol +
                          '</span>'
                        );
                      },
                    },
                  ],
                },
                {
                  text: replaceLocale('누계'),
                  columns: [
                    {
                      xtype: 'numbercolumn',
                      text: replaceLocale('구ERP'),
                      format: '0,000',
                      dataIndex: 'ALL_CNT2',
                    },
                    {
                      xtype: 'numbercolumn',
                      text: replaceLocale('신ERP'),
                      format: '0,000',
                      dataIndex: 'ALL_CNT1',
                      renderer: function (value, meta, record) {
                        var oldValue = record.get('ALL_CNT2');
                        var diff = value - oldValue;
                        var symbol = '';
                        var color = '';

                        if (diff > 0) {
                          symbol = '▲';
                          color = '#d32f2f';
                        } else if (diff < 0) {
                          symbol = '▼';
                          color = '#1976d2';
                        } else {
                          symbol = '━';
                          color = '#666';
                        }

                        meta.style = 'color:' + color + '; font-weight:bold;';
                        return (
                          Ext.util.Format.number(value, '0,000') +
                          ' <span style="font-size:14px">' +
                          symbol +
                          '</span>'
                        );
                      },
                    },
                  ],
                },
                {
                  text: replaceLocale('비고'),
                  flex: 1,
                  dataIndex: 'BIGO',
                },
              ],
            },
            {
              xtype: 'grid',
              title: replaceLocale('생산관리'),
              itemId: 'grid_08',
              bind: {
                store: '{gridStoreDiff_03}',
              },
              flex: 1,
              columns: [
                {
                  xtype: 'rownumberer',
                },
                {
                  text: replaceLocale('상태'),
                  dataIndex: 'MONITORING_STATUS',
                  align: 'center',
                  renderer: function (value, meta, record) {
                    if (value == 'DIFF_CNT') {
                      meta.tdStyle = 'background-color: #F44336;color:#fff;';
                      value = replaceLocale('건수다름');
                    } else {
                      meta.tdStyle = 'background-color: #009688;color:#fff;';
                      value = replaceLocale('정상');
                    }
                    return value;
                  },
                },
                {
                  text: replaceLocale('종류'),
                  width: 250,
                  dataIndex: 'MONITORING_NAME',
                },
                {
                  text: replaceLocale('당일건수'),
                  columns: [
                    {
                      xtype: 'numbercolumn',
                      text: replaceLocale('구ERP'),
                      format: '0,000',
                      dataIndex: 'TODAY_CNT2',
                    },
                    {
                      xtype: 'numbercolumn',
                      text: replaceLocale('신ERP'),
                      format: '0,000',
                      dataIndex: 'TODAY_CNT1',
                      renderer: function (value, meta, record) {
                        var oldValue = record.get('TODAY_CNT2');
                        var diff = value - oldValue;
                        var symbol = '';
                        var color = '';

                        if (diff > 0) {
                          symbol = '▲';
                          color = '#d32f2f';
                        } else if (diff < 0) {
                          symbol = '▼';
                          color = '#1976d2';
                        } else {
                          symbol = '━';
                          color = '#666';
                        }

                        meta.style = 'color:' + color + '; font-weight:bold;';
                        return (
                          Ext.util.Format.number(value, '0,000') +
                          ' <span style="font-size:14px">' +
                          symbol +
                          '</span>'
                        );
                      },
                    },
                  ],
                },
                {
                  text: replaceLocale('누계'),
                  columns: [
                    {
                      xtype: 'numbercolumn',
                      text: replaceLocale('구ERP'),
                      format: '0,000',
                      dataIndex: 'ALL_CNT2',
                    },
                    {
                      xtype: 'numbercolumn',
                      text: replaceLocale('신ERP'),
                      format: '0,000',
                      dataIndex: 'ALL_CNT1',
                      renderer: function (value, meta, record) {
                        var oldValue = record.get('ALL_CNT2');
                        var diff = value - oldValue;
                        var symbol = '';
                        var color = '';

                        if (diff > 0) {
                          symbol = '▲';
                          color = '#d32f2f';
                        } else if (diff < 0) {
                          symbol = '▼';
                          color = '#1976d2';
                        } else {
                          symbol = '━';
                          color = '#666';
                        }

                        meta.style = 'color:' + color + '; font-weight:bold;';
                        return (
                          Ext.util.Format.number(value, '0,000') +
                          ' <span style="font-size:14px">' +
                          symbol +
                          '</span>'
                        );
                      },
                    },
                  ],
                },
                {
                  text: replaceLocale('비고'),
                  flex: 1,
                  dataIndex: 'BIGO',
                },
              ],
            },
            {
              xtype: 'grid',
              title: replaceLocale('구매관리'),
              itemId: 'grid_09',
              bind: {
                store: '{gridStoreDiff_04}',
              },
              flex: 1,
              columns: [
                {
                  xtype: 'rownumberer',
                },
                {
                  text: replaceLocale('상태'),
                  dataIndex: 'MONITORING_STATUS',
                  align: 'center',
                  renderer: function (value, meta, record) {
                    if (value == 'DIFF_CNT') {
                      meta.tdStyle = 'background-color: #F44336;color:#fff;';
                      value = replaceLocale('건수다름');
                    } else {
                      meta.tdStyle = 'background-color: #009688;color:#fff;';
                      value = replaceLocale('정상');
                    }
                    return value;
                  },
                },
                {
                  text: replaceLocale('종류'),
                  width: 250,
                  dataIndex: 'MONITORING_NAME',
                },
                {
                  text: replaceLocale('당일건수'),
                  columns: [
                    {
                      xtype: 'numbercolumn',
                      text: replaceLocale('구ERP'),
                      format: '0,000',
                      dataIndex: 'TODAY_CNT2',
                    },
                    {
                      xtype: 'numbercolumn',
                      text: replaceLocale('신ERP'),
                      format: '0,000',
                      dataIndex: 'TODAY_CNT1',
                      renderer: function (value, meta, record) {
                        var oldValue = record.get('TODAY_CNT2');
                        var diff = value - oldValue;
                        var symbol = '';
                        var color = '';

                        if (diff > 0) {
                          symbol = '▲';
                          color = '#d32f2f';
                        } else if (diff < 0) {
                          symbol = '▼';
                          color = '#1976d2';
                        } else {
                          symbol = '━';
                          color = '#666';
                        }

                        meta.style = 'color:' + color + '; font-weight:bold;';
                        return (
                          Ext.util.Format.number(value, '0,000') +
                          ' <span style="font-size:14px">' +
                          symbol +
                          '</span>'
                        );
                      },
                    },
                  ],
                },
                {
                  text: replaceLocale('누계'),
                  columns: [
                    {
                      xtype: 'numbercolumn',
                      text: replaceLocale('구ERP'),
                      format: '0,000',
                      dataIndex: 'ALL_CNT2',
                    },
                    {
                      xtype: 'numbercolumn',
                      text: replaceLocale('신ERP'),
                      format: '0,000',
                      dataIndex: 'ALL_CNT1',
                      renderer: function (value, meta, record) {
                        var oldValue = record.get('ALL_CNT2');
                        var diff = value - oldValue;
                        var symbol = '';
                        var color = '';

                        if (diff > 0) {
                          symbol = '▲';
                          color = '#d32f2f';
                        } else if (diff < 0) {
                          symbol = '▼';
                          color = '#1976d2';
                        } else {
                          symbol = '━';
                          color = '#666';
                        }

                        meta.style = 'color:' + color + '; font-weight:bold;';
                        return (
                          Ext.util.Format.number(value, '0,000') +
                          ' <span style="font-size:14px">' +
                          symbol +
                          '</span>'
                        );
                      },
                    },
                  ],
                },
                {
                  text: replaceLocale('비고'),
                  flex: 1,
                  dataIndex: 'BIGO',
                },
              ],
            },
            {
              xtype: 'grid',
              title: replaceLocale('품질관리'),
              itemId: 'grid_10',
              bind: {
                store: '{gridStoreDiff_05}',
              },
              flex: 1,
              columns: [
                {
                  xtype: 'rownumberer',
                },
                {
                  text: replaceLocale('상태'),
                  dataIndex: 'MONITORING_STATUS',
                  align: 'center',
                  renderer: function (value, meta, record) {
                    if (value == 'DIFF_CNT') {
                      meta.tdStyle = 'background-color: #F44336;color:#fff;';
                      value = replaceLocale('건수다름');
                    } else {
                      meta.tdStyle = 'background-color: #009688;color:#fff;';
                      value = replaceLocale('정상');
                    }
                    return value;
                  },
                },
                {
                  text: replaceLocale('종류'),
                  width: 250,
                  dataIndex: 'MONITORING_NAME',
                },
                {
                  text: replaceLocale('당일건수'),
                  columns: [
                    {
                      xtype: 'numbercolumn',
                      text: replaceLocale('구ERP'),
                      format: '0,000',
                      dataIndex: 'TODAY_CNT2',
                    },
                    {
                      xtype: 'numbercolumn',
                      text: replaceLocale('신ERP'),
                      format: '0,000',
                      dataIndex: 'TODAY_CNT1',
                      renderer: function (value, meta, record) {
                        var oldValue = record.get('TODAY_CNT2');
                        var diff = value - oldValue;
                        var symbol = '';
                        var color = '';

                        if (diff > 0) {
                          symbol = '▲';
                          color = '#d32f2f';
                        } else if (diff < 0) {
                          symbol = '▼';
                          color = '#1976d2';
                        } else {
                          symbol = '━';
                          color = '#666';
                        }

                        meta.style = 'color:' + color + '; font-weight:bold;';
                        return (
                          Ext.util.Format.number(value, '0,000') +
                          ' <span style="font-size:14px">' +
                          symbol +
                          '</span>'
                        );
                      },
                    },
                  ],
                },
                {
                  text: replaceLocale('누계'),
                  columns: [
                    {
                      xtype: 'numbercolumn',
                      text: replaceLocale('구ERP'),
                      format: '0,000',
                      dataIndex: 'ALL_CNT2',
                    },
                    {
                      xtype: 'numbercolumn',
                      text: replaceLocale('신ERP'),
                      format: '0,000',
                      dataIndex: 'ALL_CNT1',
                      renderer: function (value, meta, record) {
                        var oldValue = record.get('ALL_CNT2');
                        var diff = value - oldValue;
                        var symbol = '';
                        var color = '';

                        if (diff > 0) {
                          symbol = '▲';
                          color = '#d32f2f';
                        } else if (diff < 0) {
                          symbol = '▼';
                          color = '#1976d2';
                        } else {
                          symbol = '━';
                          color = '#666';
                        }

                        meta.style = 'color:' + color + '; font-weight:bold;';
                        return (
                          Ext.util.Format.number(value, '0,000') +
                          ' <span style="font-size:14px">' +
                          symbol +
                          '</span>'
                        );
                      },
                    },
                  ],
                },
                {
                  text: replaceLocale('비고'),
                  flex: 1,
                  dataIndex: 'BIGO',
                },
              ],
            },
          ],
        },
      ],
    },
  ],
});
