Ext.define('iPlusERP.controller.GW.WGW100.FrmBP111Controller', {
  extend: 'Ext.app.ViewController',

  alias: 'controller.FrmBP111',

  rRecord: false,

  init: function () {
    this.control({
      FrmBP111: {},
      'FrmBP111 treepanel': {
        itemclick: 'onitemclick',
        select: 'onitemclick',
      },
    });
  },

  onView: function () {
    var me = this;

    me.onViewTree();
    // me.onViewGrid();
  },

  onViewTree: function () {
    var me = this;

    var store = Ext.create('Ext.data.TreeStore', {
      autoLoad: true,
      autoSync: false,
      fields: [
        { name: 'TITLE_VIEW_AUTHORITY_FLAG', type: 'bool' },
        { name: 'CNT_VIEW_AUTHORITY_FLAG', type: 'bool' },
        { name: 'TIME_VIEW_AUTHORITY_FLAG', type: 'bool' },
        { name: 'RELATION_VIEW_AUTHORITY_FLAG1', type: 'bool' },
        { name: 'RELATION_VIEW_AUTHORITY_FLAG2', type: 'bool' },
        { name: 'RELATION_VIEW_AUTHORITY_FLAG3', type: 'bool' },
        { name: 'expanded', type: 'bool' },
        { name: 'checked', type: 'bool' },
      ],
      root: {
        id: '000',
        RELATION_NAME: '본인 ' + gBaseName,
        checked: false,
        expanded: true,
      },
      proxy: {
        type: 'ajax',
        api: {
          create:
            Ext.manifest.api_url + '/com/GroupWare/W0012/jvFrmBP111_01_IUD',
          read:
            Ext.manifest.api_url +
            '/com/GroupWare/W0012/jvFrmBP111_01_LIST?EMLOYEE_NO=' +
            gUserId,
          update:
            Ext.manifest.api_url + '/com/GroupWare/W0012/jvFrmBP111_01_IUD',
          destroy:
            Ext.manifest.api_url + '/com/GroupWare/W0012/jvFrmBP111_01_IUD',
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
      listeners: {
        load: function (dataStore, rows, bool) {
          me.getView().down('treepanel').setStore(store);
          me.getView().down('treepanel').getRootNode().expand(true);
          me.getView().down('treepanel').getSelectionModel().select(0);
        },
        scope: this,
      },
    });
  },

  onViewGrid: function () {
    var me = this;

    var grid = me.getView().down('grid');
    var groupingFeature = grid.getView().features[0];

    var store = Ext.getStore('common.FrmHR109_Window_01_ST');
    store.load({
      params: {
        BASE_NAME: '',
        EMPLOYEE_NO: '',
        DEPT_NAME: '',
      },
      callback: function (records, operation, success) {
        if (success) {
          if (records.length > 0) {
            //						grid.setStore(store);
          }
        }
      },
    });
  },

  onCal: function (employeeNo, deptCode) {
    var me = this;

    var calStore = this.getViewModel().getStore('calStore');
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
          EMPLOYEE_NO: employeeNo,
          DEPT_CODE: deptCode,
          VIEW_EMPLOYEE_NO: gUserId,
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

  onbeforeedit: function (editor, context, eOpts) {
    var me = this;

    var record = context.record;

    if (context.field == 'BIGO') {
      if (record.get('depth') == 0 || record.get('depth') == 1) {
        return false;
      }
    } else {
      if (record.get('depth') == 0 || record.get('depth') == 2) {
        return false;
      }
    }
  },

  onedit: function (editor, context, eOpts) {
    var me = this;

    var treepanel = me.getView().down('treepanel');
    var store = treepanel.getStore();

    for (var i = 0; i < store.getCount(); i++) {
      var rec = store.getAt(i);

      if (!rec.dirty) {
        if (rec.get('depth') == 1) {
          rec.set('IUD_FLAG', '1');
        } else if (rec.get('depth') == 2) {
          rec.set('IUD_FLAG', '2');
        }

        rec.set('OWNER_CODE', gUserId);
        rec.set('IUD', 'IU');
      }
    }

    store.sync();
  },

  onReg: function () {
    var me = this;

    var treepanel = me.getView().down('treepanel');
    var store = treepanel.getStore();

    for (var i = 0; i < store.getCount(); i++) {
      var rec = store.getAt(i);

      if (rec.dirty) {
        if (rec.get('depth') == 1) {
          rec.set('IUD_FLAG', '1');
        } else if (rec.get('depth') == 2) {
          rec.set('IUD_FLAG', '2');
        }

        rec.set('OWNER_CODE', gUserId);
        rec.set('IUD', 'IU');
      }
    }

    store.sync({
      success: function () {
        Ext.Msg.alert('알림', '저장 하였습니다.');
      },
    });
  },

  onAdd: function (btn) {
    var me = this;

    var treepanel = btn.up('treepanel');
    var store = treepanel.getStore();
    var sm = treepanel.getSelectionModel().getSelection()[0];

    if (sm) {
      if (sm.get('depth') == 0) {
        for (var i = 0; i < store.getCount(); i++) {
          var rec = store.getAt(i);

          if (rec.get('RELATION_NAME').trim() == '관계명을 입력하세요.') {
            onCellEditFocusAlert(i, 'RELATION_NAME', treepanel);
            return;
          }
        }

        me.onAddRelationShip(sm, store, treepanel);
        return;
      } else {
        if (sm.get('RELATION_NAME').trim() == '관계명을 입력하세요.') {
          onCellEditFocusAlert(store.indexOf(sm), 'RELATION_NAME', treepanel);
          return;
        }

        me.onAddUsers(btn);
        return;
      }
    }
  },

  onAddRelationShip: function (sm, store, treepanel) {
    var me = this;

    var storeMax = Ext.create('Ext.data.Store', {
      autoLoad: false,
      proxy: {
        type: 'ajax',
        url: Ext.manifest.api_url + '/com/common/jvStoreMax_18',
        reader: {
          type: 'json',
          rootProperty: 'data',
        },
      },
    });

    storeMax.load({
      params: {
        EMPLOYEE_NO: gUserId,
      },
      callback: function (records, operation, success) {
        if (success) {
          if (records.length > 0) {
            var node = sm.appendChild({
              OWNER_CODE: gUserId,
              parentId: '000',
              id: records[0].get('RELATION_CODE').trim(),
              RELATION_NAME: '관계명을 입력하세요.',
              DAPARTMENT_NAME: '',
              HP: '',
              EMAIL: '',
              TITLE_VIEW_AUTHORITY_FLAG: '0',
              CNT_VIEW_AUTHORITY_FLAG: '0',
              TIME_VIEW_AUTHORITY_FLAG: '0',
              RELATION_VIEW_AUTHORITY_FLAG1: '0',
              RELATION_VIEW_AUTHORITY_FLAG2: '0',
              RELATION_VIEW_AUTHORITY_FLAG3: '0',
              BIGO: '',
              VIEW_SEQ: 0,
              IUD_FLAG: '1',
              // cls: 'relationCls_02',
              // iconCls: 'x-fa fa-address-book',
              IUD: 'IU',
            });

            if (!sm.isExpanded()) {
              sm.expand(false);
            }

            treepanel.getSelectionModel().select(node);
            onCellEditFocusAlert(
              store.indexOf(node),
              'RELATION_NAME',
              treepanel
            );

            for (var i = 0; i < store.getCount(); i++) {
              var rec = store.getAt(i);

              if (rec.dirty) {
                if (rec.get('depth') == 1) {
                  rec.set('IUD_FLAG', '1');
                } else if (rec.get('depth') == 2) {
                  rec.set('IUD_FLAG', '2');
                }

                rec.set('OWNER_CODE', gUserId);
                rec.set('IUD', 'IU');
              }
            }

            store.sync({
              callback: function (records, operation, success) {},
            });
          }
        }
      },
    });
  },

  onAddUsers: function (btn) {
    var me = this;

    const win = Ext.create('iPlusERP.view.common.window.AddUsers');

    win.getController().pCtrl = me;
    win.getController().pLocation = btn.up('treepanel');
    win.getController().pSingleFlag = false; // 단일여부
    win.getController().pOverapFlag = false; // 중복여부

    win.show();
    win.setTitle(btn.text);
  },

  onSetMultiUser: function (grid, pStore) {
    var me = this;

    const node = grid.getSelection()[0];
    const store = grid.getStore();

    let items = [];
    pStore.each(function (record) {
      const findRecord = store.findRecord(
        'EMPLOYEE_NO',
        record.get('EMPLOYEE_NO').trim(),
        0,
        false,
        false,
        true
      );

      if (!findRecord) {
        const cpRecrod = {
          OWNER_CODE: gUserId,
          //					parentId: sm.get('id'),
          id: node.get('id') + '/' + record.get('EMPLOYEE_NO').trim(),
          RELATION_NAME: record.get('BASE_NAME').trim(),
          DEPARTMENT_CODE: record.get('DEPARTMENT_CODE').trim(),
          DEPARTMENT_NAME: record.get('DEPARTMENT_NAME').trim(),
          HP: '',
          EMAIL: '',
          TITLE_VIEW_AUTHORITY_FLAG: '1',
          CNT_VIEW_AUTHORITY_FLAG: '1',
          TIME_VIEW_AUTHORITY_FLAG: '1',
          RELATION_VIEW_AUTHORITY_FLAG1: '0',
          RELATION_VIEW_AUTHORITY_FLAG2: '0',
          RELATION_VIEW_AUTHORITY_FLAG3: '0',
          BIGO: '',
          VIEW_SEQ: 0,
          IUD_FLAG: '2',
          leaf: true,
          iconCls: 'fas fa-user',
          IUD: 'IU',
        };

        items.push(cpRecrod);
      }
    });

    node.expand();
    node.appendChild(items);

    for (var i = 0; i < store.getCount(); i++) {
      var rec = store.getAt(i);

      if (rec.get('depth') == 1) {
        rec.set('IUD_FLAG', '1');
      } else if (rec.get('depth') == 2) {
        rec.set('IUD_FLAG', '2');
      }

      rec.set('OWNER_CODE', gUserId);
      rec.set('IUD', 'IU');
    }

    store.sync({
      success: function () {
        Ext.Msg.alert(
          '알림',
          node.get('RELATION_NAME').trim() + '에 임직원을 추가 하였습니다.'
        );
      },
      callback: function () {
        //				store_02.reload();
      },
    });
  },

  onSetAddUser: function (view) {
    var me = this;

    var isThare = false;

    var grid = view.getView().lookup('grid_02');
    var store = grid.getStore();

    var treepanel = me.getView().down('treepanel');
    var sm = treepanel.getSelectionModel().getSelection()[0];
    var store_02 = treepanel.getStore();

    for (var i = 0; i < store.getCount(); i++) {
      var record = store.getAt(i);

      isThare = false;

      if (record.get('EMPLOYEE_NO').trim() == gUserId) {
        isThare = true;
      }

      if (!isThare) {
        sm.expand();
        sm.appendChild({
          OWNER_CODE: gUserId,
          //					parentId: sm.get('id'),
          id: sm.get('id') + '/' + record.get('EMPLOYEE_NO').trim(),
          RELATION_NAME: record.get('BASE_NAME').trim(),
          DEPARTMENT_CODE: record.get('DEPARTMENT_CODE').trim(),
          DEPARTMENT_NAME: record.get('DEPARTMENT_NAME').trim(),
          HP: '',
          EMAIL: '',
          TITLE_VIEW_AUTHORITY_FLAG: '1',
          CNT_VIEW_AUTHORITY_FLAG: '1',
          TIME_VIEW_AUTHORITY_FLAG: '1',
          RELATION_VIEW_AUTHORITY_FLAG1: '0',
          RELATION_VIEW_AUTHORITY_FLAG2: '0',
          RELATION_VIEW_AUTHORITY_FLAG3: '0',
          BIGO: '',
          VIEW_SEQ: 0,
          IUD_FLAG: '2',
          leaf: true,
          iconCls: 'x-fa fa-user',
          IUD: 'IU',
        });
      }
    }

    for (var i = 0; i < store_02.getCount(); i++) {
      var rec = store_02.getAt(i);

      if (rec.get('depth') == 1) {
        rec.set('IUD_FLAG', '1');
      } else if (rec.get('depth') == 2) {
        rec.set('IUD_FLAG', '2');
      }

      rec.set('OWNER_CODE', gUserId);
      rec.set('IUD', 'IU');
    }

    store_02.sync({
      success: function () {
        Ext.Msg.alert(
          '알림',
          sm.get('RELATION_NAME').trim() + '에 임직원을 추가 하였습니다.'
        );
      },
      callback: function () {
        //				store_02.reload();
      },
    });

    view.getView().close();
  },

  onitemclick: function (grid, record, item, index, e) {
    var me = this;

    me.rRecord = record;

    var btn = me.getView().lookup('btn_01');

    if (grid.xtype == 'tableview' || grid.xtype == 'grid') {
      me.onCal(
        record.get('EMPLOYEE_NO').trim(),
        record.get('DEPARTMENT_CODE').trim()
      );
    } else {
      if (record.get('depth') == 0) {
        btn.setDisabled(false);
        btn.setText('즐겨찾기 추가');
        me.onCal(gUserId, gDeptCode);
        //				me.onCalShare();
      } else if (record.get('depth') == 1) {
        btn.setDisabled(false);
        btn.setText('임직원 추가');
      } else if (record.get('depth') == 2) {
        btn.setDisabled(true);
        me.onCal(
          record.get('id').trim().split('/')[1],
          record.get('DEPARTMENT_CODE').trim()
        );
      }
    }
  },

  onitemclick2: function (grid, record, item, index, e) {
    var me = this;

    var date = getServerDateSync();
    var dateMsec = date.getTime();

    var btn = me.getView().lookup('btn_01');
    var dfield = me.getView().down('displayfield');

    if (grid.xtype == 'tableview' || grid.xtype == 'grid') {
      dfield.setHidden(true);
    } else {
      if (record.get('depth') == 0) {
        btn.setDisabled(false);
        btn.setText('즐겨찾기 추가');
        dfield.setHidden(false);
      } else if (record.get('depth') == 1) {
        btn.setDisabled(false);
        btn.setText('임직원 추가');
        dfield.setHidden(true);
      } else if (record.get('depth') == 2) {
        btn.setDisabled(true);
        dfield.setHidden(true);
      }
    }
  },

  onBeforeCheckChangeTree: function (record, checkedState, e) {
    var me = this;

    record.expand();
  },

  onbeforecheckchange: function (checkcolumn, rowIndex, checked, eOpts) {
    var me = this;

    var treepanel = checkcolumn.view;
    var store = treepanel.getStore();
    var record = store.getAt(rowIndex);

    treepanel.getSelectionModel().select(rowIndex);

    if (record.get('depth') == 0 || record.get('depth') == 1) {
      return false;
    }
  },

  onDelete: function (btn) {
    var me = this;

    var treepanel = btn.up('treepanel');
    var store = treepanel.getStore();

    var records = treepanel.getView().getChecked();

    if (records.length > 0) {
      Ext.MessageBox.show({
        title: '알림',
        msg: '선택하신 즐겨찾기를 삭제하시겠습니까?',
        buttons: Ext.Msg.YESNO,
        icon: Ext.MessageBox.WARNING,
        buttonText: {
          yes: '예(Y)',
          no: '아니요(N)',
        },
        fn: function (btn) {
          if (btn == 'yes') {
            Ext.Array.each(records, function (rec) {
              if (rec.get('depth') == 1) {
                rec.set('IUD_FLAG', '1');
              } else if (rec.get('depth') == 2) {
                rec.set('IUD_FLAG', '2');
              }

              rec.set('OWNER_CODE', gUserId);
              rec.set('IUD', 'D');
              store.remove(rec);
            });

            store.sync({
              success: function () {},
              callback: function () {
                me.onView();
              },
            });
          }
        },
      });
    }
  },

  onbeforedrop: function (node, data, overModel, dropPosition, dropHandlers) {
    var me = this;

    dropHandlers.wait = true;

    if (
      data.records[0].get('depth') == 0 ||
      data.records[0].get('depth') == 2
    ) {
      dropHandlers.cancelDrop();
      return;
    }

    if (overModel.get('depth') == 2) {
      dropHandlers.cancelDrop();
      return;
    }

    if (dropPosition == 'append') {
      dropHandlers.cancelDrop();
      return;
    }

    dropHandlers.processDrop();
  },

  ondrop: function (node, data, overModel, dropPosition) {
    var me = this;

    var treepanel = this.getView().down('treepanel');
    var store = treepanel.getStore();

    for (var i = 0; i < store.getCount(); i++) {
      var rec = store.getAt(i);

      if (rec.get('depth') == 1) {
        rec.set('VIEW_SEQ', i + 1);
        rec.set('IUD_FLAG', '1');
        rec.set('OWNER_CODE', gUserId);
        rec.set('IUD', 'IU');
      }
    }
    store.sync({
      callback: function () {
        treepanel.getView().refresh();
        //				store.reload();
      },
    });
  },

  onApply: function (btn) {
    var me = this;

    var treepanel = btn.up('treepanel');
    var records = treepanel.getView().getChecked();

    if (records.length == 0) {
      Ext.Msg.alert('알림', '선택된 임직원이 없습니다.');
      return;
    }

    if (
      calView.xtype == 'calendar-form-add' ||
      calView.xtype == 'calendar-form-edit'
    ) {
      calView.onRelationApply(treepanel, this);
      return;
    }

    calView.onRelationApply(treepanel, this);
  },

  onMessage: function () {
    var me = this;

    var win;
    if (!win) {
      win = Ext.create('iPlusERP.view.common.window.FrmMS201_Window');
      win.fireEvent('onSetView', this);
    }
    win.show();
  },

  onMail: function () {
    var me = this;

    window.open(gMail, '_blank');
  },

  onbeforeeventadd: function (calendar, context, eOpts) {
    var me = this;

    if (!me.rRecord) {
      return false;
    } else {
      if (me.rRecord.get('depth') == 1) {
        return false;
      }
    }

    context.event.set('empNo', gUserId);
    context.event.set('baseName', gBaseName);
    context.event.set('calendarId', '01');
    context.event.set('deptNo', gDeptCode);
    context.event.set(
      'regDate',
      Ext.util.Format.date(getServerDateSync(), 'Ymd')
    );
    context.event.set('colSeq', 0);
  },

  onbeforeeventedit: function (calendar, context, eOpts) {
    var me = this;

    var REG_DATE = context.event.data.regDate,
      REGMAN_CODE = context.event.data.empNo,
      COL_SEQ = context.event.data.colSeq,
      calendarId = context.event.data.calendarId,
      CNT_VIEW_FLAG = context.event.data.cntViewFlag;

    if (REGMAN_CODE.trim() != gUserId) {
      if (calendarId != '02' && CNT_VIEW_FLAG == '0') {
        showToast(
          replaceLocale('알림'),
          replaceLocale('내용을 볼 수 있는 권한이 없습니다.')
        );
        return false;
      }
    }

    //		me.onSetRelationView(REG_DATE, REGMAN_CODE, COL_SEQ);

    //		return false;
  },

  onSetRelationView: function (REG_DATE, REGMAN_CODE, COL_SEQ) {
    var me = this;

    me.getView().lookup('panel').removeAll();

    var store = Ext.create('Ext.data.TreeStore', {
      autoLoad: false,
      autoSync: false,
      fields: [
        { name: 'expanded', type: 'bool' },
        { name: 'leaf', type: 'bool' },
      ],
      root: {
        id: '0',
        url: REGMAN_CODE,
        expanded: true,
      },
      proxy: {
        type: 'ajax',
        url: Ext.manifest.api_url + '/com/GroupWare/W0012/jvFrmBP111_03_LIST',
        extraParams: {
          REG_DATE: REG_DATE,
          REGMAN_CODE: REGMAN_CODE,
          COL_SEQ: COL_SEQ,
        },
        reader: {
          type: 'json',
          rootProperty: 'data',
        },
        writer: {
          type: 'json',
          //그리드 row의 모든값 전송
          writeAllFields: true,
          //필수속성값
          encode: true,
          //server (request param id)
          rootProperty: 'data',
        },
      },
    });

    me.getView()
      .lookup('panel')
      .add({
        xtype: 'd3-org-chart',
        reference: 'chart',
        interactions: {
          type: 'panzoom',
          zoom: {
            extent: [0.5, 2],
            doubleTap: false,
          },
        },
        //            tooltip: {
        //                renderer: 'onTooltip'
        //            },
        nodeSize: [100, 60],
        imagePath: ftpUrl,
        store: store,
      });

    store.load({
      callback: function (records, operation, success) {
        if (success) {
          me.getView().lookup('chart').setStore(store);
        }
      },
    });
  },

  onbeforeeventdragstart: function (calendar, context, eOpts) {
    var me = this;

    var EMP_NO = context.event.data.empNo;
    if (EMP_NO != gUserId) {
      return false;
    }
  },

  onCalReload: function (calendar, context, eOpts) {
    var me = this;

    me.onCal(gUserId, gDeptCode);
  },

  onSetYearView: function () {
    var me = this;

    var tabpanel = me.getView().down('tabpanel');
    var index = tabpanel.items.indexOf(tabpanel.getActiveTab());

    if (index == 0) {
      var treepanel = me.getView().down('treepanel');
      var sm = treepanel.getSelectionModel().getSelection()[0];

      if (sm.get('depth') == 1) {
        Ext.Msg.alert('알림', '임직원을 선택하세요.');
        return;
      }

      var win;
      if (!win) {
        win = Ext.create('iPlusERP.view.W0012.FrmBP111_01_Window');
        win.fireEvent('onSetView', this);
      }
      win.show();
    } else if (index == 1) {
      var grid = me.getView().down('grid');
      var sm = grid.getSelectionModel().getSelection()[0];

      if (!sm) {
        Ext.Msg.alert('알림', '임직원을 선택하세요.');
        return;
      }

      var win;
      if (!win) {
        win = Ext.create('iPlusERP.view.W0012.FrmBP111_01_Window');
        win.fireEvent('onSetView', this);
      }
      win.show();
    }
  },

  onKeyup: function (field, event, eOpts) {
    var me = this;

    var value = field.getValue();

    if (value == '') {
      field.getTrigger('clear').hide();
      me.filterStore(value);
      lastFilterValue = value;

      me.getView().down('grid').setStore(null);
    } else if (value && value !== lastFilterValue) {
      field.getTrigger('clear')[value.length > 0 ? 'show' : 'hide']();
      me.filterStore(value);
      lastFilterValue = value;
    }
  },

  filterStore: function (value) {
    var me = this;

    var store = Ext.getStore('common.FrmHR109_Window_01_ST');
    store.clearFilter();
    if (!!value) {
      var filters = [
        new Ext.util.Filter({
          filterFn: function (item) {
            return (
              item.get('FULL_NAME').toLowerCase().indexOf(value.toLowerCase()) >
              -1
            );
          },
        }),
      ];
      store.filter(filters);

      if (value.length > 0) {
        me.getView().down('grid').setStore(store);
      }
    }
  },

  onRenderer: function (value) {
    var me = this;

    var searchString = me.getView().lookup('field_01').getValue();

    if (searchString.length > 0) {
      return me.strMarkRedPlus(searchString, value);
    }
    return value;
  },

  strMarkRedPlus: function (search, subject) {
    return subject.replace(
      new RegExp('(' + search + ')', 'gi'),
      "<span style='color:red;'><b>$1</b></span>"
    );
  },

  onClearTriggerClick: function (field) {
    var me = this;

    var grid = field.up('grid');

    var store = this.getView().down('grid').getStore();
    field.setValue();
    store.clearFilter();
    field.getTrigger('clear').hide();

    grid.setStore(null);
  },

  onTabChange: function (tabs, newTab) {
    var me = this;

    if (newTab.itemId == 'tabpanel_01') {
      var treepanel = me.getView().down('treepanel');
      var record = treepanel.getSelectionModel().getSelection()[0];

      if (record.get('depth') == 0 || record.get('depth') == 2) {
        me.onitemclick(treepanel, record);
      }
    } else if (newTab.itemId == 'tabpanel_02') {
      var grid = me.getView().down('grid');
      var record = grid.getSelectionModel().getSelection()[0];

      if (record) {
        me.onitemclick(grid, record);
      }
    }
  },

  onAllCalReg: function () {
    var me = this;

    const win = Ext.create('iPlusERP.view.GW.WGW100.FrmBP111_02_Window');
    win.show();

    win.on('close', function () {
      me.onCal(gUserId, gDeptCode);
    });
  },
});
