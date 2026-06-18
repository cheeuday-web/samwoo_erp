Ext.define('iPlusERP.view.main.EastPanel', {
  extend: 'Ext.panel.Panel',
  xtype: 'EastPanel',
  ui: 'panelCls_08',
  bodyStyle: 'background-color:#F5F5F5;',
  bodyPadding: 5,
  controller: 'EastPanel',
  collapsible: true,
  viewModel: {
    type: 'FrmBP201_VM',
  },
  layout: {
    type: 'vbox',
    align: 'stretch',
  },
  tools: [
    {
      xtype: 'button',
      iconCls: 'x-fa fa-sort',
      tooltip: replaceLocale('우측패널 순서설정'),
      margin: '0 0 0 5',
      ui: 'btnCls_other2',
      handler: 'onOpenOrderSetting',
    },
    {
      xtype: 'combo',
      queryMode: 'local',
      displayField: 'CODE_NAME',
      valueField: 'CODE_ID',
      bind: {
        store: '{cboStore_Lang}',
      },
      width: 85,
      margin: '0 0 0 5',
      value: window.localStorage.getItem('lang'),
      listeners: {
        select: function (field) {
          window.localStorage.setItem('lang', field.value);
          window.location.replace('');
        },
      },
    },
  ],
  items: [
    {
      reference: 'panel_01',
      flex: 1,
      minHeight: 247,
      maxHeight: 247,
      header: false,
      layout: {
        type: 'table',
        columns: 2,
        tableAttrs: {
          style: {
            height: '100%',
            textAlign: 'center',
          },
        },
      },
      tbar: [
        {
          xtype: 'container',
          width: '100%',
          cls: 'eastPanelUser',
          // style: 'padding:0 0 0 10px;border-bottom: 2px solid #00A0E9;background-color:#fff;',
          layout: {
            type: 'hbox',
            align: 'stretch',
          },
          items: [
            {
              xtype: 'displayfield',
              id: 'imageHeadPanel01',
              margin: '0 0 5 0',
              listeners: {
                render: function (me) {
                  me.setValue(
                    '<img class="setUserImage" style="cursor:pointer;" src="' +
                      Ext.manifest.imageUrl +
                      'userImage/' +
                      gUserId +
                      '.jpg" width="54" height="54" onerror="this.src=\'resources/images/user.png\'"/>',
                  );

                  me.el.on({
                    click: function (evt, ele, opts) {
                      var win = Ext.create(
                        'iPlusERP.view.common.window.InfoUser',
                      );
                      win.show();
                    },
                  });
                },
                afterrender: function (c) {
                  if (gUserPwChangeFlag == '1') {
                    Ext.create('Ext.tip.ToolTip', {
                      id: 'imageTip',
                      target: c.getEl(),
                      html:
                        replaceLocale(
                          '비밀번호 변경 후 3개월이 경과 하였습니다.',
                        ) +
                        '<br>' +
                        replaceLocale(
                          '개인정보를 위해 비밀번호를 변경하는것이 좋습니다.',
                        ),
                    });
                  } else {
                    Ext.create('Ext.tip.ToolTip', {
                      id: 'imageTip',
                      target: c.getEl(),
                      html: replaceLocale('개인정보'),
                    });
                  }
                },
              },
            },
            {
              xtype: 'fieldcontainer',
              flex: 1,
              layout: {
                type: 'vbox',
                pack: 'center',
                align: 'left',
              },
              items: [
                {
                  xtype: 'displayfield',
                  id: 'treeLabel_01',
                  reference: 'label_01',
                  margin: '0 0 10 10',
                  width: 340,
                  listeners: {
                    render: function (field) {
                      if (gUserPwChangeFlag == '1') {
                        field.setValue(
                          '<i class="fas fa-exclamation-circle" aria-hidden="true" style="color:red;font-size:13px;"></i> <span style="font-size:14px;">' +
                            gBaseName +
                            '</span>' +
                            ' <span style="font-size:12px;">' +
                            gLevelName +
                            '</span>' +
                            '<br>' +
                            '<span style="font-size:12px;">' +
                            gPlantName +
                            ' / ' +
                            gDeptName +
                            '</span>' +
                            '<br>' +
                            '<span style="font-size:11px;">' +
                            gAnnualInfo +
                            '</span>',
                        );
                      } else {
                        field.setValue(
                          '<span style="font-size:14px;">' +
                            gBaseName +
                            '</span>' +
                            ' <span style="font-size:12px;">' +
                            gLevelName +
                            '</span>' +
                            '<br>' +
                            '<span style="font-size:12px;">' +
                            gPlantName +
                            ' / ' +
                            gDeptName +
                            '</span>' +
                            '<br>' +
                            '<span style="font-size:11px;">' +
                            gAnnualInfo +
                            '</span>',
                        );
                      }
                    },
                    afterrender: function (c) {
                      if (gUserPwChangeFlag == '1') {
                        Ext.create('Ext.tip.ToolTip', {
                          target: c.getEl(),
                          html:
                            replaceLocale(
                              '비밀번호 변경 후 3개월이 경과 하였습니다.',
                            ) +
                            '<br>' +
                            replaceLocale(
                              '개인정보를 위해 비밀번호를 변경하는것이 좋습니다.',
                            ),
                        });
                      }
                    },
                  },
                },
              ],
            },
            {
              xtype: 'button',
              width: 70,
              tooltip: replaceLocale('로그아웃'),
              ui: 'btnCls_other14',
              iconCls: 'x-fa fa-power-off',
              handler: function () {
                //						window.open('iPlusERPNPP://' + gUserId + '/Y0001', '_self'); // 메신저 끔
                Ext.MessageBox.show({
                  title: replaceLocale('알림'),
                  msg: replaceLocale('로그아웃 하시겠습니까?'),
                  buttons: Ext.Msg.YESNO,
                  icon: Ext.MessageBox.INFO,
                  fn: function (btn) {
                    if (btn == 'yes') {
                      window.localStorage.removeItem(gUserId + 'localTabsV1');
                      window.sessionStorage.removeItem('loginFlagUser');

                      if (gMolCls == 'AS') {
                        window.location.replace('aslogin');
                      } else {
                        window.location.replace('login');
                      }
                    }
                  },
                });
              },
            },
          ],
        },
      ],
    },
    {
      xtype: 'calendar',
      itemId: 'panel_Calendar',
      title: replaceLocale('일정관리'),
      ui: 'light',
      flex: 1,
      minHeight: 430,
      maxHeight: 430,
      timezoneOffset: -540,
      margin: '5 0 0 0',
      bind: {
        value: '{value}',
        store: '{calStore}',
      },
      compact: true,
      sideBar: {
        hidden: true,
      },
      defaultView: 'month',
      todayButton: {
        text: replaceLocale('오늘'),
      },
      tools: [
        {
          xtype: 'button',
          iconCls: 'fas fa-search',
          tooltip: '상세보기',
          ui: 'btnCls_other2',
          listeners: {
            click: function () {
              var tabPanel = Ext.getCmp('ContentPanel');
              onCreateTap('FrmBP111', replaceLocale('일정관리'));
              tabPanel
                .getActiveTab()
                .down('#cp_Depth')
                .setHtml(
                  '<ul class="devsite-breadcrumb-item"><i class="fas fa-circle"></i><li>종합현황</li><li>일정관리</li></ul>',
                );
              tabPanel.getActiveTab().getController().onView();
            },
          },
        },
      ],
      views: {
        month: {
          label: replaceLocale('월간'),
          firstDayOfWeek: 1,
          visibleDays: 6,
          addForm: { xtype: 'CalendarCustomForm', closeEventFlag: true },
          editForm: {
            xtype: 'CalendarCustomForm',
            dropButtonFlag: true,
            closeEventFlag: true,
          },
          listeners: {
            beforeeventadd: 'onBeforeEventAdd',
            eventadd: 'onView_Cal',
          },
        },
        week: {
          label: replaceLocale('주간'),
          firstDayOfWeek: 1,
          visibleDays: 5,
          addForm: { xtype: 'CalendarCustomForm', closeEventFlag: true },
          editForm: {
            xtype: 'CalendarCustomForm',
            dropButtonFlag: true,
            closeEventFlag: true,
          },
          listeners: {
            beforeeventadd: 'onBeforeEventAdd',
            eventadd: 'onView_Cal',
          },
        },
        day: {
          label: replaceLocale('일간'),
          addForm: { xtype: 'CalendarCustomForm', closeEventFlag: true },
          editForm: {
            xtype: 'CalendarCustomForm',
            dropButtonFlag: true,
            closeEventFlag: true,
          },
          listeners: {
            beforeeventadd: 'onBeforeEventAdd',
            eventadd: 'onView_Cal',
          },
        },
      },
    },
    {
      xtype: 'grid',
      itemId: 'grid_Notice',
      title: replaceLocale('공지사항'),
      ui: 'light',
      maxHeight: 200,
      collapsible: true,
      collapsed: false,
      hideHeaders: true,
      bodyBorder: true,
      rowLines: false,
      margin: '5 0 0 0',
      bind: {
        store: '{noticeStore}',
      },
      columns: [
        {
          dataIndex: 'DOCU_CNT',
          width: 35,
          align: 'center',
          menuDisabled: true,
          renderer: function (value) {
            if (value > 0) {
              value = '<i class="fas fa-paperclip"></i>';
              return value;
            }
          },
        },
        {
          text: replaceLocale('제목'),
          dataIndex: 'TITLE',
          flex: 1,
          align: 'left',
          style: 'text-align:center;',
          menuDisabled: true,
          renderer: function (value, meta, record, rowIndex) {
            if (record.get('EMPLOYEE_NO').trim() != gUserId) {
              if (record.get('ME_VIEW_FLAG') == 0) {
                value = value + ' <img src=resources/images/new2.png>';
              }
            }

            var comment = record.get('COMMENT');
            if (checkingExists(comment)) {
              value =
                '<i class="fa fa-file-image-o" aria-hidden="true" style="font-size:14px;"></i> ' +
                value;
            } else {
              value =
                '<i class="fa fa-file-text-o" aria-hidden="true" style="font-size:14px;"></i> ' +
                value;
            }
            return value;
          },
        },
      ],
    },
    {
      xtype: 'grid',
      itemId: 'grid_Attendance',
      title: replaceLocale('근태알림'),
      ui: 'light',
      maxHeight: 200,
      collapsible: true,
      collapsed: false,
      hideHeaders: true,
      bodyBorder: true,
      rowLines: false,
      margin: '5 0 0 0',
      bind: {
        store: '{attendanceStore}',
      },
      features: [
        {
          ftype: 'grouping',
          startCollapsed: true,
          groupHeaderTpl: [
            '<span style="font-weight:bold;color:#000;">날짜 : {[this.formatDate(values)]}</span> ({children.length})',
            {
              formatDate: function (values) {
                var date = values.children[0].data['KT_YMD'];
                return (
                  date.substring(0, 4) +
                  '/' +
                  date.substring(4, 6) +
                  '/' +
                  date.substring(6, 8)
                );
              },
            },
          ],
          expandTip: replaceLocale('열기. CTRL + 클릭시 다른 모든 항목 닫힘'),
          collapseTip: replaceLocale('닫기. CTRL + 클릭시 다른 모든 항목 닫힘'),
        },
      ],
      // listeners: {
      // 	itemdblclick: 'onItemdblclick_05'
      // },
      columns: [
        {
          text: replaceLocale('부서'),
          align: 'center',
          dataIndex: 'DEPARTMENT_NAME',
        },
        {
          text: replaceLocale('이름'),
          align: 'center',
          dataIndex: 'BASE_NAME',
        },
        {
          text: replaceLocale('근태'),
          flex: 2,
          dataIndex: 'KT_CASE_NAME',
        },
      ],
    },
    {
      xtype: 'grid',
      itemId: 'grid_Board',
      title: replaceLocale('게시판'),
      ui: 'light',
      maxHeight: 200,
      collapsible: true,
      collapsed: false,
      hideHeaders: true,
      bodyBorder: true,
      rowLines: false,
      margin: '5 0 0 0',
      bind: {
        store: '{boardStore}',
      },
      columns: [
        {
          text: replaceLocale('구분'),
          align: 'center',
          dataIndex: 'ISSUE_TITLE',
        },
        {
          text: replaceLocale('제목'),
          flex: 1,
          dataIndex: 'COMMENT_TITLE',
          renderer: function (value, meta, record) {
            if (record.get('OPMAN_CODE').trim() != gUserId) {
              if (record.get('ME_VIEW_FLAG') == 0) {
                value = value + ' <img src=resources/images/new2.png>';
              }
            }

            var COMMENT = record.get('COMMENT');
            if (checkingExists(COMMENT)) {
              value =
                '<i class="fas fa-file-image" aria-hidden="true" style="font-size:14px;"></i> ' +
                value;
            } else {
              value =
                '<i class="fas fa-file-text" aria-hidden="true" style="font-size:14px;"></i> ' +
                value;
            }

            return value;
          },
        },
      ],
    },
    {
      xtype: 'grid',
      itemId: 'grid_Contact',
      title: 'Contact Us',
      ui: 'light',
      // iconCls: 'x-fas fa-grip-lines-vertical',
      height: 200,
      hideHeaders: true,
      bodyBorder: true,
      collapsible: true,
      collapsed: true,
      rowLines: false,
      margin: '5 0 0 0',
      // bind: {
      // 	store: '{dash_02}'
      // },
      columns: [
        {
          text: '담당자',
          align: 'center',
          flex: 1,
        },
        {
          text: '전화번호',
          align: 'center',
          flex: 1,
        },
        {
          text: '상담시간',
          align: 'center',
          flex: 1,
        },
      ],
    },
  ],
});
