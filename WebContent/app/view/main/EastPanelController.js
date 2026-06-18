Ext.define('iPlusERP.view.main.EastPanelController', {
  extend: 'Ext.app.ViewController',
  alias: 'controller.EastPanel',

  init: function () {
    this.control({
      EastPanel: {
        boxready: 'onBoxReady',
        expand: 'onView',
      },
      'EastPanel #grid_Notice': {
        itemdblclick: 'onItemDblClick_Notice',
      },
      'EastPanel #grid_Board': {
        itemdblclick: 'onItemDblClick_Board',
      },
    });
  },

  onBoxReady: function () {
    var me = this;

    me.applyUserOrder();
    me.onView();
  },

  getOrderStorageKey: function () {
    return 'EastPanel_Order_' + gUserId;
  },

  getDefaultOrder: function () {
    return ['panel_Calendar', 'grid_Notice', 'grid_Attendance', 'grid_Board'];
  },

  getSavedOrder: function () {
    var raw = window.localStorage.getItem(this.getOrderStorageKey());

    if (!raw) {
      return this.getDefaultOrder();
    }

    try {
      var order = JSON.parse(raw);
      if (!Ext.isArray(order)) {
        return this.getDefaultOrder();
      }

      var allowed = this.getDefaultOrder();
      var filtered = Ext.Array.filter(order, function (id) {
        return Ext.Array.contains(allowed, id);
      });

      Ext.Array.forEach(allowed, function (id) {
        if (!Ext.Array.contains(filtered, id)) {
          filtered.push(id);
        }
      });

      return filtered;
    } catch (e) {
      return this.getDefaultOrder();
    }
  },

  applyUserOrder: function () {
    var me = this;
    var view = me.getView();

    if (!view || view.destroyed) {
      return;
    }

    var basePanel = view.lookup('panel_01');
    var baseIndex = basePanel ? view.items.indexOf(basePanel) + 1 : 0;
    var order = me.getSavedOrder();

    view.suspendLayouts();

    Ext.Array.forEach(order, function (itemId, idx) {
      var cmp = view.down('#' + itemId);
      if (!cmp) {
        return;
      }
      view.remove(cmp, false);
      view.insert(baseIndex + idx, cmp);
    });

    view.resumeLayouts(true);
  },

  onOpenOrderSetting: function () {
    var me = this;

    var order = me.getSavedOrder();
    var titleMap = {
      panel_Calendar: replaceLocale('일정관리'),
      grid_Notice: replaceLocale('공지사항'),
      grid_Attendance: replaceLocale('근태알림'),
      grid_Board: replaceLocale('게시판'),
    };

    var store = Ext.create('Ext.data.Store', {
      fields: ['id', 'title'],
      data: Ext.Array.map(order, function (id) {
        return {
          id: id,
          title: titleMap[id] || id,
        };
      }),
    });

    var moveRow = function (direction) {
      var grid = Ext.getCmp('eastPanelOrderGrid');
      var selection = grid.getSelectionModel().getSelection()[0];
      if (!selection) {
        return;
      }

      var index = store.indexOf(selection);
      var newIndex = index + direction;
      if (newIndex < 0 || newIndex >= store.getCount()) {
        return;
      }

      store.remove(selection);
      store.insert(newIndex, selection);
      grid.getSelectionModel().select(selection);
    };

    Ext.create('Ext.window.Window', {
      title: replaceLocale('우측패널 순서설정'),
      modal: true,
      width: 320,
      height: 300,
      layout: 'fit',
      items: [
        {
          xtype: 'grid',
          id: 'eastPanelOrderGrid',
          store: store,
          // hideHeaders: true,
          columns: [
            {
              xtype: 'rownumberer',
            },
            {
              text: replaceLocale('항목'),
              dataIndex: 'title',
              flex: 1,
            },
          ],
          tbar: [
            '->',
            {
              text: replaceLocale('위로'),
              iconCls: 'x-fa fa-arrow-up',
              ui: 'btnCls_other2',
              handler: function () {
                moveRow(-1);
              },
            },
            {
              text: replaceLocale('아래로'),
              iconCls: 'x-fa fa-arrow-down',
              ui: 'btnCls_other2',
              handler: function () {
                moveRow(1);
              },
            },
          ],
        },
      ],
      buttons: [
        {
          text: replaceLocale('저장'),
          handler: function (btn) {
            var newOrder = Ext.Array.map(store.getRange(), function (rec) {
              return rec.get('id');
            });
            window.localStorage.setItem(
              me.getOrderStorageKey(),
              JSON.stringify(newOrder),
            );
            me.applyUserOrder();
            btn.up('window').close();
          },
        },
        {
          text: replaceLocale('닫기'),
          ui: 'btnCls_other5',
          handler: function (btn) {
            btn.up('window').close();
          },
        },
      ],
    }).show();
  },

  onView: function () {
    var me = this;

    me.onSetPanel_01(); // 3일치 일정
    me.onView_Cal();
    me.onView_Notice();
    me.onView_Attendance();
    me.onView_Board();
  },

  onSetPanel_01: function () {
    var me = this;

    me.getView().lookup('panel_01').removeAll(); // 전제 삭제

    var items = [];
    var settingDate = new Date();

    var noSchedule = replaceLocale('일정이 없습니다.');

    var store = me.getViewModel().getStore('calStore_02');
    store.load({
      params: {
        EMPLOYEE_NO: gUserId,
        GBN: '0',
      },
      callback: function (records, operation, success) {
        if (success) {
          items.push({
            html:
              replaceLocale('오늘') +
              '<br>' +
              Ext.util.Format.date(settingDate, 'm/d [l]'),
            rowspan: 3,
            width: 100,
            height: 60,
            margin: '0 0 0 5',
            bodyCls: 'eastPanelCal',
            // bodyStyle: 'background-color:#00A0E9;color:#fff;font-weight:bold;padding:10px;'
          });

          if (records.length == 0) {
            for (var i = 0; i < 3; i++) {
              if (i == 0) {
                items.push({
                  html: '<span style="">' + noSchedule + '</span>',
                  margin: '0 0 0 5',
                  bodyStyle: 'text-align:left;',
                });
              } else {
                items.push({
                  html: '&nbsp;',
                  margin: '0 0 0 5',
                  bodyStyle: 'text-align:left;',
                });
              }
            }
          } else {
            for (var i = 0; i < 3; i++) {
              if (records[i]) {
                items.push({
                  html:
                    '<div class="txt_line"><span>' +
                    records[i].get('START_TIME') +
                    '</span>&nbsp;&nbsp;' +
                    records[i].get('TITLE') +
                    '</div>',
                  // margin: '0 0 0 5',
                  bodyStyle: 'text-align:left;',
                });
              } else {
                items.push({
                  html: '&nbsp',
                  // margin: '0 0 0 5',
                  bodyStyle: 'text-align:left;',
                });
              }
            }
          }
          me.onSetPanel_02(items);
        }
      },
    });
  },

  onSetPanel_02: function (items) {
    var me = this;

    var settingDate = new Date();

    var noSchedule = replaceLocale('일정이 없습니다.');

    var store = me.getViewModel().getStore('calStore_02');
    store.load({
      params: {
        EMPLOYEE_NO: gUserId,
        GBN: '1',
      },
      callback: function (records, operation, success) {
        if (success) {
          settingDate.setDate(settingDate.getDate() + 1);

          items.push({
            html: Ext.util.Format.date(settingDate, 'm/d [l]'),
            rowspan: 3,
            width: 100,
            height: 52,
            margin: '0 0 0 5',
            bodyCls: 'eastPanelCal2',
          });

          if (records.length == 0) {
            for (var i = 0; i < 3; i++) {
              if (i == 0) {
                items.push({
                  html: '<span style="">' + noSchedule + '</span>',
                  margin: '0 0 0 5',
                  bodyStyle: 'text-align:left;font-size:11px;',
                });
              } else {
                items.push({
                  html: '&nbsp;',
                  margin: '0 0 0 5',
                  bodyStyle: 'text-align:left;font-size:11px;',
                });
              }
            }
          } else {
            for (var i = 0; i < 3; i++) {
              if (records[i]) {
                items.push({
                  html:
                    '<div class="txt_line"><span style="color:#32404E;">' +
                    records[i].get('START_TIME') +
                    '</span>&nbsp;&nbsp;' +
                    records[i].get('TITLE') +
                    '</div>',
                  // margin: '0 0 0 5',
                  bodyStyle: 'text-align:left;',
                });
              } else {
                items.push({
                  html: '&nbsp',
                  // margin: '0 0 0 5'
                });
              }
            }
          }
          me.onSetPanel_03(items);
        }
      },
    });
  },

  onSetPanel_03: function (items) {
    var me = this;

    var settingDate = new Date();

    var noSchedule = replaceLocale('일정이 없습니다.');

    var store = me.getViewModel().getStore('calStore_02');
    store.load({
      params: {
        EMPLOYEE_NO: gUserId,
        GBN: '2',
      },
      callback: function (records, operation, success) {
        if (success) {
          settingDate.setDate(settingDate.getDate() + 2);

          items.push({
            html: Ext.util.Format.date(settingDate, 'm/d [l]'),
            rowspan: 3,
            width: 100,
            height: 52,
            margin: '0 0 0 5',
            bodyCls: 'eastPanelCal2',
          });

          if (records.length == 0) {
            for (var i = 0; i < 3; i++) {
              if (i == 0) {
                items.push({
                  html: '<span style="">' + noSchedule + '</span>',
                  margin: '0 0 0 5',
                  bodyStyle: 'text-align:left;font-size:11px;',
                });
              } else {
                items.push({
                  html: '&nbsp;',
                  margin: '0 0 0 5',
                  bodyStyle: 'text-align:left;font-size:11px;',
                });
              }
            }
          } else {
            for (var i = 0; i < 3; i++) {
              if (records[i]) {
                items.push({
                  html:
                    '<div class="txt_line"><span style="color:#32404E;">' +
                    records[i].get('START_TIME') +
                    '</span>&nbsp;&nbsp;' +
                    records[i].get('TITLE') +
                    '</div>',
                  // margin: '0 0 0 5',
                  bodyStyle: 'text-align:left;',
                });
              } else {
                items.push({
                  html: '&nbsp',
                  // margin: '0 0 0 5'
                });
              }
            }
          }
          me.getView().lookup('panel_01').add(items);
        }
      },
    });
  },

  onView_Cal: function () {
    var me = this;

    const calStore = this.getViewModel().getStore('calStore');
    calStore.setEventStoreDefaults({
      type: 'calendar-events',
      autoSync: true,
      proxy: {
        type: 'ajax',
        api: {
          create:
            Ext.manifest.api_url +
            '/com/GroupWare/W0012/jvFrmBP109_01_IUD?IUD=IU',
          read:
            Ext.manifest.api_url + '/com/GroupWare/W0012/jvFrmBP109_01_LIST',
          update:
            Ext.manifest.api_url +
            '/com/GroupWare/W0012/jvFrmBP109_01_IUD?IUD=IU',
          destroy:
            Ext.manifest.api_url +
            '/com/GroupWare/W0012/jvFrmBP109_01_IUD?IUD=D',
        },
        extraParams: {
          EMPLOYEE_NO: gUserId,
          DEPT_CODE: gDeptCode,
          VIEW_EMPLOYEE_NO: gUserId,
          VD_CD: gVdCd,
        },
        reader: {
          type: 'json',
          rootProperty: 'data',
        },
        writer: {
          type: 'json',
          writeAllFields: true,
          encode: true,
          rootProperty: 'data',
        },
      },
    });
    calStore.load();
  },

  onView_Notice: function () {
    var me = this;

    const store = me.getViewModel().getStore('noticeStore');
    store.load({
      params: {
        USER_ID: gUserId,
        USR_CLS: gUsrCls,
        MOL_CLS: gMolCls,
      },
    });
  },

  onView_Attendance: function () {
    var me = this;

    const grid = me.getView().down('#grid_Attendance');
    const store = me.getViewModel().getStore('attendanceStore');
    store.load({
      params: {
        USER_ID: gUserId,
      },
      callback: function (records, operation, success) {
        if (success) {
          if (records.length == 0) {
            return;
          }

          try {
            grid.getView().scrollTo(0, true);
            grid.getView().features[0].expand(store.getAt(0), false);
          } catch (e) {}
        }
      },
    });
  },

  onView_Board: function () {
    var me = this;

    const store = me.getViewModel().getStore('boardStore');
    store.load({
      params: {
        USER_ID: gUserId,
        GROUP_CODE: gLevelCode,
      },
    });
  },

  onBeforeEventAdd: function (calendar, context, eOpts) {
    var me = this;

    context.event.set('empNo', gUserId);
    context.event.set('baseName', gBaseName);
    context.event.set('calendarId', '01');
    context.event.set('deptNo', gDeptCode);
    context.event.set('regDate', Ext.util.Format.date(new Date(), 'Ymd'));
    context.event.set('colSeq', 0);
  },

  onItemDblClick_Notice: function (grid, record, item, index, e, eOpts) {
    var me = this;

    var tabPanel = Ext.getCmp('ContentPanel');
    onCreateTap('FrmBP115_Viewer', '공지사항 보기');
    tabPanel
      .getActiveTab()
      .down('#cp_Depth')
      .setHtml(
        '<ul class="devsite-breadcrumb-item"><i class="fas fa-circle"></i><li>종합현황</li><li>공지사항 보기</li></ul>',
      );
    tabPanel
      .getActiveTab()
      .down('#fieldValueFrmBP115_01')
      .setValue(record.data.NUMBER);

    if (gUserId == record.data.EMPLOYEE_NO) {
      tabPanel.getActiveTab().down('#onReg').setHidden(false);
      tabPanel.getActiveTab().down('#onDelete').setHidden(false);
      tabPanel.getActiveTab().down('#onOtherSave').setHidden(false);
      tabPanel.getActiveTab().down('#btn_Mode').setHidden(false);
      tabPanel.getActiveTab().down('#filefieldFrmBP115_01').setHidden(false);
      tabPanel
        .getActiveTab()
        .down('#checkboxfieldFrmBP115_Viewer_02')
        .setReadOnly(false);
      tabPanel
        .getActiveTab()
        .down('#fieldValueFrmBP115_Viewer_04')
        .setReadOnly(false);
      tabPanel
        .getActiveTab()
        .down('#fieldValueFrmBP115_Viewer_05')
        .setReadOnly(false);
      tabPanel
        .getActiveTab()
        .down('#fieldValueFrmBP115_Viewer_08')
        .setReadOnly(false);
    }
    tabPanel.getActiveTab().getController().onView();
  },

  onItemDblClick_Board: function (grid, record, item, index, e, eOpts) {
    var me = this;

    var tabPanel = Ext.getCmp('ContentPanel');
    if (record.data.OPMAN_CODE == gUserId) {
      var tabPanel = Ext.getCmp('ContentPanel');
      onCreateTap('FrmBP602_01', '게시글 보기');
      tabPanel
        .getActiveTab()
        .down('#cp_Depth')
        .setHtml(
          '<ul class="devsite-breadcrumb-item"><i class="fas fa-circle"></i><li>종합현황</li><li>게시글 보기</li></ul>',
        );
      tabPanel.getActiveTab().getController().rRecord = record;
      tabPanel.getActiveTab().getController().onView();
    } else {
      var tabPanel = Ext.getCmp('ContentPanel');
      onCreateTap('FrmBP602_02', '게시글 보기');
      tabPanel
        .getActiveTab()
        .down('#cp_Depth')
        .setHtml(
          '<ul class="devsite-breadcrumb-item"><i class="fas fa-circle"></i><li>종합현황</li><li>게시글 보기</li></ul>',
        );
      tabPanel.getActiveTab().getController().rRecord = record;
      tabPanel.getActiveTab().getController().onView2();
    }
  },
});
