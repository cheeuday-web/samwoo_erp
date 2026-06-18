Ext.define('iPlusERP.controller.CO.WCO300.FrmST104_CT', {
  extend: 'Ext.app.ViewController',

  alias: 'controller.FrmST104_CT',

  systemAuthFlag: false, // 프로그램 관리자 권한 SY0000
  initLoad: false, // 최초 화면 접근시 첫번째 메뉴 활성화 여부

  init: function () {
    this.control({
      FrmST104: {
        boxready: 'onBoxReady',
      },
      'FrmST104 treepanel combo': {
        select: 'onSelect',
      },
      '#onNew': {
        render: function (btn) {
          btn.setDisabled(true);
        },
      },
    });

    // this.onInit();
  },

  onBoxReady: function () {
    var me = this;

    me.onGetSY0000(); // 프로그램 관리자 권한
    me.onSetCombo_01(); // 회사코드
  },

  onGetSY0000: function () {
    var me = this;

    var treepanel = me.getView().down('treepanel');

    const store = Ext.create('Ext.data.Store', {
      autoLoad: false,
      proxy: {
        type: 'ajax',
        url:
          Ext.manifest.api_url +
          '/com/GroupWare/W0115/jvFrmST104_GET_SYSTEM_AUTH_FLAG',
        reader: {
          type: 'json',
          rootProperty: 'data',
        },
      },
    });
    store.load({
      url:
        Ext.manifest.api_url +
        '/com/GroupWare/W0115/jvFrmST104_GET_SYSTEM_AUTH_FLAG',
      params: {
        CTRL_CODE: 'SY0000',
        EMPLOYEE_NO: gUserId,
      },
      callback: function (records, op, success) {
        if (success) {
          if (records[0].get('CNT') > 0) {
            me.systemAuthFlag = true;
          }

          if (!me.systemAuthFlag) {
            treepanel.columns[1].setHidden(true);
            treepanel.columns[3].setHidden(true);

            me.getView().down('#onNew').setDisabled(true);
            me.getView().down('#onReg').setDisabled(true);
            me.getView().down('#onDelete').setDisabled(true);
          }
        }
      },
    });
  },

  onSetCombo_01: function () {
    var me = this;

    var store = this.getViewModel().getStore('storeCombo_01');
    store.load({
      params: {
        CODE_ID1: '131',
        GUBUN: '1',
      },
      callback: function (records, operation, success) {
        if (success) {
          me.getView().down('#combo_01').setStore(store);
          me.getView().down('#combo_01').setValue(store.getAt(0));

          me.onSetCombo_02(); // 사업장코드
        }
      },
    });
  },

  onSetCombo_02: function () {
    var me = this;

    var store = this.getViewModel().getStore('storeCombo_02');
    store.load({
      params: {
        CODE_ID1: '132',
        GUBUN: '1',
      },
      callback: function (records, operation, success) {
        if (success) {
          me.getView().down('#combo_02').setStore(store);
          me.getView().down('#combo_02').setValue(store.getAt(0));

          me.onView();
        }
      },
    });
  },

  onNew: function () {
    var me = this;

    me.onAddTree();
  },

  onSelect: function (combo) {
    var me = this;

    me.onView();
  },

  onChange: function (combo, nValue) {
    var me = this;

    var grid = combo.up('grid');
    var store = grid.getStore();
    var sm = grid.getSelectionModel().getSelection()[0];

    sm.set('CTRL_ITEM' + combo.dataIndex.substring(14, 15), nValue);
  },

  onView: function () {
    var me = this;

    me.onTreeView();
  },

  onTreeView: function () {
    var me = this;

    var vFields = [];

    if (me.systemAuthFlag) {
      vFields.push(
        {
          name: 'EXT_FLAG',
          type: 'bool',
        },
        {
          name: 'checked',
          type: 'bool',
        },
      );
    } else {
      vFields.push({
        name: 'EXT_FLAG',
        type: 'bool',
      });
    }

    var store = Ext.create('Ext.data.TreeStore', {
      autoLoad: false,
      autoSync: false,
      fields: vFields,
      root: {
        id: '000',
        NAME: replaceLocale('관리자 환경설정'),
        cls: 'treeicon_cls_00',
        iconCls: 'x-fa fa-cogs',
        expanded: false,
      },
      proxy: {
        type: 'ajax',
        api: {
          create:
            Ext.manifest.api_url + '/com/GroupWare/W0115/jvFrmST104_01_IUD',
          read:
            Ext.manifest.api_url +
            '/com/GroupWare/W0115/jvFrmST104_01_LIST?FACTORY_CODE=' +
            gFactoryCode +
            '&PLANT_CODE=' +
            gPlantCode,
          update:
            Ext.manifest.api_url + '/com/GroupWare/W0115/jvFrmST104_01_IUD',
          destroy:
            Ext.manifest.api_url + '/com/GroupWare/W0115/jvFrmST104_01_IUD',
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

    store.load({
      callback: function (records, operation, success) {
        if (success) {
          var treepanel = me.getView().down('treepanel');

          treepanel.setStore(store);
          treepanel.getRootNode().expand(true);
        }
      },
    });
  },

  onLoad: function () {
    var me = this;

    var treepanel = me.getView().down('treepanel');

    if (!me.initLoad) {
      me.onConfigView(treepanel, 2);
    }
  },

  onReg: function () {
    var me = this;

    me.onRegTree();
  },

  onRegTree: function (btn) {
    var me = this;

    var treepanel = me.getView().down('treepanel');
    var store = treepanel.getStore();
    var modifiedRecords = store.getModifiedRecords(); //수정여부 확인
    if (modifiedRecords.length == 0) {
      Ext.Msg.alert(
        replaceLocale('알림'),
        replaceLocale('변경된 내역이 없습니다.'),
      );
      return;
    }

    for (var i = 0; i < store.getCount(); i++) {
      var rec = store.getAt(i);

      if (rec.get('NAME').trim() == '') {
        onCellEditFocus2(i, 0, treepanel);
        return;
      }

      if (rec.get('depth') == 2) {
        if (rec.get('SYSTEM_CODE').trim() == '') {
          onCellEditFocus2(i, 1, treepanel);
          return;
        }
      }
    }

    store.sync({
      success: function () {
        showToast(replaceLocale('알림'), replaceLocale('저장 하였습니다.'));
      },
      callback: function () {
        //				me.onView();
        store.reload({
          callback: function (records, op, success) {
            if (success) {
              treepanel.getRootNode().collapse(true);
              treepanel.getRootNode().expand(true);
            }
          },
        });
      },
    });
  },

  onAddTree: function (btn) {
    var me = this;

    var treepanel = me.getView().down('treepanel');
    var store = treepanel.getStore();
    var sm = treepanel.getSelectionModel().getSelection()[0];

    if (sm) {
      for (var i = 0; i < store.getCount(); i++) {
        var rec = store.getAt(i);

        if (rec.get('NAME').trim() == '') {
          onCellEditFocus2(i, 0, treepanel);
          return;
        }

        if (rec.get('depth') == 2) {
          if (rec.get('SYSTEM_CODE').trim() == '') {
            onCellEditFocus2(i, 1, treepanel);
            return;
          }
        }
      }

      if (sm.get('depth') == 0) {
        me.onAddGroup(sm, store, treepanel);
        return;
      } else if (sm.get('depth') == 1) {
        me.onAddMenu(sm, store, treepanel);
        return;
      }
    }
  },

  onAddGroup: function (sm, store, treepanel) {
    var me = this;

    var node = sm.appendChild({
      parentId: '000',
      id: '0',
      NAME: '',
      SET_TYPE: '',
      VIEW_SEQ: 0,
      IUD_FLAG: '1',
      IUD: 'IU',
    });

    if (!sm.isExpanded()) {
      sm.expand(false);
    }

    treepanel.getSelectionModel().select(node);
    onCellEditFocus2(store.indexOf(node), 0, treepanel);
  },

  onAddMenu: function (sm, store, treepanel) {
    var me = this;

    var node = sm.appendChild({
      FACTORY_CODE: gFactoryCode,
      PLANT_CODE: gPlantCode,
      parentId: sm.get('id'),
      id: '0',
      NAME: '',
      SYSTEM_CODE: '',
      FORM_ID: '',
      EXT_FLAG: false,
      DELETE_FLAG: '0',
      VIEW_SEQ: 0,
      VIEW_FLAG: 0,
      IUD_FLAG: '2',
      IUD: 'IU',
    });

    if (!sm.isExpanded()) {
      sm.expand(false);
    }

    treepanel.getSelectionModel().select(node);
    onCellEditFocus2(store.indexOf(node), 0, treepanel);
  },

  onDelete: function () {
    var me = this;

    if (!gSuperUser) {
      Ext.Msg.alert(
        replaceLocale('알림'),
        replaceLocale('시스템 관리자만 삭제할 수 있습니다.'),
      );
      return;
    }
    me.onDelTree();
  },

  onDelTree: function () {
    var me = this;

    var treepanel = me.getView().down('treepanel');
    var store = treepanel.getStore();

    var records = treepanel.getView().getChecked();
    if (records.length == 0) {
      Ext.Msg.alert(
        replaceLocale('알림'),
        replaceLocale('설정항목을 선택하세요.'),
      );
      return;
    }

    if (records.length > 0) {
      Ext.MessageBox.show({
        title: replaceLocale('알림'),
        msg: replaceLocale('선택하신 설정항목을 삭제하시겠습니까?'),
        buttons: Ext.Msg.YESNO,
        icon: Ext.MessageBox.WARNING,
        fn: function (btn) {
          if (btn == 'yes') {
            Ext.Array.each(records, function (rec) {
              if (rec.get('depth') == 1) {
                rec.set('IUD_FLAG', '1');
              } else if (rec.get('depth') == 2) {
                rec.set('IUD_FLAG', '2');
              }
              rec.set('EMPLOYEE_NO', gUserId);
              rec.set('IUD', 'D');
              store.remove(rec);
            });

            store.sync({
              success: function () {
                showToast(
                  replaceLocale('알림'),
                  replaceLocale('삭제 하였습니다.'),
                );
              },
              callback: function () {
                me.onView();
              },
            });
          }
        },
      });
    }
  },

  onitemclick: function (grid, record, item, index, e) {
    var me = this;

    var btn = me.getView().down('#onNew');

    if (!me.systemAuthFlag) {
      me.onConfigView(grid, index);
      return;
    }

    if (record.get('depth') == 0) {
      btn.setDisabled(false);
      btn.setText(replaceLocale('그룹 추가'));
    } else if (record.get('depth') == 1) {
      btn.setDisabled(false);
      btn.setText(replaceLocale('메뉴 추가'));
    } else if (record.get('depth') == 2) {
      btn.setDisabled(true);
    }
  },

  onHeaderCheckChange: function (column, checked, e, eOpts) {
    var me = this;

    var grid = column.up('grid');
    var store = grid.getStore();

    store.each(function (record) {
      record.set('CTRL_ITEM' + column.dataIndex.substring(14, 15), checked);
      record.set('EMPLOYEE_NO', gUserId);
      record.set('IUD', 'IU');
    });
  },

  onbeforecheckchange: function (checkcolumn, rowIndex, checked, eOpts) {
    var me = this;

    var treepanel = checkcolumn.view;
    var store = treepanel.getStore();
    var record = store.getAt(rowIndex);

    treepanel.getSelectionModel().select(rowIndex);

    if (!me.systemAuthFlag) {
      return false;
    }

    if (record.get('depth') == 0 || record.get('depth') == 1) {
      return false;
    }
  },

  oncheckchange: function (checkcolumn, rowIndex, checked, record, e, eOpts) {
    var me = this;

    var view = checkcolumn.view;
    var store = view.getStore();

    if (view.xtype == 'treeview') {
      if (record.get('depth') == 1) {
        record.set('IUD_FLAG', '1');
      } else if (record.get('depth') == 2) {
        record.set('IUD_FLAG', '2');
      }
    } else if (view.xtype == 'tableview') {
      record.set(
        'CTRL_ITEM' + checkcolumn.dataIndex.substring(14, 15),
        checked,
      );
    }

    record.set('EMPLOYEE_NO', gUserId);
    record.set('IUD', 'IU');
  },

  onbeforeedit: function (editor, context, eOpts) {
    var me = this;

    if (!me.systemAuthFlag) {
      return false;
    }

    var record = context.record;
    if (context.field == 'SYSTEM_CODE') {
      if (record.get('depth') == 0 || record.get('depth') == 1) {
        return false;
      }
    } else {
      if (record.get('depth') == 0) {
        return false;
      }
    }
  },

  onedit: function (editor, context, eOpts) {
    var me = this;

    var view = editor.view;
    var store = view.getStore();

    if (view.xtype == 'treeview') {
      if (context.record.get('depth') == 1) {
        context.record.set('IUD_FLAG', '1');
      } else if (context.record.get('depth') == 2) {
        context.record.set('IUD_FLAG', '2');
      }
      context.record.set('EMPLOYEE_NO', gUserId);
      context.record.set('IUD', 'IU');
    } else if (view.xtype == 'tableview') {
      if (
        context.record.get('CTRL_TYPE' + context.field.substring(14, 15)) !=
          '02' &&
        context.record.get('CTRL_TYPE' + context.field.substring(14, 15)) !=
          '03'
      ) {
        context.record.set(
          'CTRL_ITEM' + context.field.substring(14, 15),
          context.value,
        );
      }
      context.record.set('EMPLOYEE_NO', gUserId);
      context.record.set('IUD', 'IU');
    }
  },

  onbeforedrop: function (node, data, overModel, dropPosition, dropHandlers) {
    var me = this;

    dropHandlers.wait = true;

    if (data.records[0].get('depth') != overModel.get('depth')) {
      dropHandlers.cancelDrop();
      return;
    }

    if (data.records[0].parentNode != overModel.parentNode) {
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

    var view = data.view;
    var store = view.getStore();

    if (view.xtype == 'treeview') {
      var pNode = overModel.parentNode;

      var cnt = 0;
      pNode.eachChild(function (node) {
        cnt += 1;
        node.set('VIEW_SEQ', cnt);

        if (node.get('depth') == 1) {
          node.set('IUD_FLAG', '1');
        } else if (node.get('depth') == 2) {
          node.set('IUD_FLAG', '2');
        }
        node.set('EMPLOYEE_NO', gUserId);
        node.set('IUD', 'IU');
      });
    } else if (view.xtype == 'tableview') {
      store.each(function (record, index) {
        record.set('VIEW_SEQ', index + 1);
      });
    }
  },

  onSetConfigView: function (treepanel, rowIndex, colIndex) {
    var me = this;

    treepanel.getSelectionModel().select(rowIndex);
    var sm = treepanel.getSelectionModel().getSelection()[0];

    if (sm.get('id').trim() == '0') {
      Ext.Msg.alert(
        replaceLocale('알림'),
        replaceLocale('설정항목을 저장하세요.'),
      );
      return;
    }

    var xView = 'SetConfig' + sm.get('id').trim(),
      xTitle = sm.get('NAME') + replaceLocale('(시스템 관리자용)');

    var tabpanel = me.getView().down('tabpanel');
    var nViewExist = false;
    tabpanel.items.each(function (c) {
      if (c.itemId == xView) {
        tabpanel.setActiveTab(c.itemId);
        nViewExist = true;
      }
    });
    if (nViewExist == true) {
      return;
    }

    var store = Ext.create('Ext.data.Store', {
      autoLoad: false,
      autoSync: false,
      proxy: {
        type: 'ajax',
        api: {
          create:
            Ext.manifest.api_url + '/com/GroupWare/W0115/jvFrmST104_02_IUD',
          read:
            Ext.manifest.api_url + '/com/GroupWare/W0115/jvFrmST104_02_LIST',
          update:
            Ext.manifest.api_url + '/com/GroupWare/W0115/jvFrmST104_02_IUD',
          destroy:
            Ext.manifest.api_url + '/com/GroupWare/W0115/jvFrmST104_02_IUD',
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

    store.load({
      params: {
        FACTORY_CODE: sm.get('FACTORY_CODE'),
        PLANT_CODE: sm.get('PLANT_CODE'),
        CTRL_CODE: sm.get('id'),
      },
      callback: function (records, op, success) {
        if (success) {
          if (records.length == 0) {
            store.add({
              FACTORY_CODE: sm.get('FACTORY_CODE'),
              PLANT_CODE: sm.get('PLANT_CODE'),
              CTRL_CODE: sm.get('id'),
              CTRL_SEQ: 0,
              CTRL_CAPTION1: '',
              CTRL_TYPE1: '',
              CTRL_CAPTION2: '',
              CTRL_TYPE2: '',
              CTRL_CAPTION3: '',
              CTRL_TYPE3: '',
              CTRL_CAPTION4: '',
              CTRL_TYPE4: '',
              CTRL_CAPTION5: '',
              CTRL_TYPE5: '',
              CTRL_CAPTION6: '',
              CTRL_TYPE6: '',
            });
          }

          var tBars = [];
          if (sm.get('EXT_FLAG')) {
            tBars.push(
              {
                xtype: 'button',
                text: replaceLocale('설정 추가'),
                ui: 'default-small',
                handler: 'onAddConfig',
              },
              {
                xtype: 'button',
                text: replaceLocale('저장'),
                ui: 'default-small',
                handler: 'onRegConfig',
              },
            );
          } else {
            tBars.push({
              xtype: 'button',
              text: replaceLocale('저장'),
              ui: 'default-small',
              handler: 'onRegConfig',
            });
          }

          var tab = tabpanel.add({
            title: xTitle,
            itemId: xView,
            layout: 'fit',
            closable: true,
            items: [
              {
                xtype: 'grid',
                flex: 1,
                store: store,
                viewConfig: {
                  emptyText:
                    '<center>' +
                    replaceLocale('데이터가 없습니다.') +
                    '</center>',
                  stripeRows: false,
                  enableTextSelection: false,
                  getRowClass: function (record) {
                    return 'boldText';
                  },
                },
                plugins: [
                  {
                    ptype: 'cellediting',
                    clicksToEdit: 1,
                    listeners: {
                      //											beforeedit: 'onbeforeedit',
                      edit: 'onedit',
                    },
                  },
                ],
                tbar: tBars,
                columns: [
                  {
                    xtype: 'rownumberer',
                    menuDisabled: true,
                    sortable: false,
                  },
                  {
                    text: replaceLocale('항목명'),
                    width: 100,
                    style: 'text-align:center;',
                    align: 'left',
                    menuDisabled: true,
                    dataIndex: 'CTRL_CAPTION1',
                    editor: {
                      xtype: 'textfield',
                      selectOnFocus: true,
                    },
                  },
                  {
                    text: replaceLocale('항목타입'),
                    width: 100,
                    style: 'text-align:center;',
                    align: 'center',
                    menuDisabled: true,
                    dataIndex: 'CTRL_TYPE1',
                    editor: {
                      xtype: 'combo',
                      queryMode: 'local',
                      displayField: 'CODE_NAME',
                      valueField: 'CODE_SEQ',
                      enableKeyEvents: true,
                      forceSelection: true,
                      bind: {
                        store: '{storeCombo_03}',
                      },
                    },
                    renderer: 'onRenderer_storeCombo03',
                  },
                  {
                    text: replaceLocale('추가항목명1'),
                    width: 100,
                    style: 'text-align:center;',
                    align: 'left',
                    menuDisabled: true,
                    dataIndex: 'CTRL_CAPTION2',
                    editor: {
                      xtype: 'textfield',
                      selectOnFocus: true,
                    },
                  },
                  {
                    text: replaceLocale('추가항목타입1'),
                    width: 100,
                    style: 'text-align:center;',
                    align: 'center',
                    menuDisabled: true,
                    dataIndex: 'CTRL_TYPE2',
                    editor: {
                      xtype: 'combo',
                      queryMode: 'local',
                      displayField: 'CODE_NAME',
                      valueField: 'CODE_SEQ',
                      enableKeyEvents: true,
                      forceSelection: true,
                      bind: {
                        store: '{storeCombo_03}',
                      },
                    },
                    renderer: 'onRenderer_storeCombo03',
                  },
                  {
                    text: '추가항목명2',
                    width: 100,
                    style: 'text-align:center;',
                    align: 'left',
                    menuDisabled: true,
                    dataIndex: 'CTRL_CAPTION3',
                    editor: {
                      xtype: 'textfield',
                      selectOnFocus: true,
                    },
                  },
                  {
                    text: replaceLocale('추가항목타입2'),
                    width: 100,
                    style: 'text-align:center;',
                    align: 'center',
                    menuDisabled: true,
                    dataIndex: 'CTRL_TYPE3',
                    editor: {
                      xtype: 'combo',
                      queryMode: 'local',
                      displayField: 'CODE_NAME',
                      valueField: 'CODE_SEQ',
                      enableKeyEvents: true,
                      forceSelection: true,
                      bind: {
                        store: '{storeCombo_03}',
                      },
                    },
                    renderer: 'onRenderer_storeCombo03',
                  },
                  {
                    text: replaceLocale('추가항목명3'),
                    width: 100,
                    style: 'text-align:center;',
                    align: 'left',
                    menuDisabled: true,
                    dataIndex: 'CTRL_CAPTION4',
                    editor: {
                      xtype: 'textfield',
                      selectOnFocus: true,
                    },
                  },
                  {
                    text: replaceLocale('추가항목타입3'),
                    width: 100,
                    style: 'text-align:center;',
                    align: 'center',
                    menuDisabled: true,
                    dataIndex: 'CTRL_TYPE4',
                    editor: {
                      xtype: 'combo',
                      queryMode: 'local',
                      displayField: 'CODE_NAME',
                      valueField: 'CODE_SEQ',
                      enableKeyEvents: true,
                      forceSelection: true,
                      bind: {
                        store: '{storeCombo_03}',
                      },
                    },
                    renderer: 'onRenderer_storeCombo03',
                  },
                  {
                    text: replaceLocale('추가항목명4'),
                    width: 100,
                    style: 'text-align:center;',
                    align: 'left',
                    menuDisabled: true,
                    dataIndex: 'CTRL_CAPTION5',
                    editor: {
                      xtype: 'textfield',
                      selectOnFocus: true,
                    },
                  },
                  {
                    text: replaceLocale('추가항목타입4'),
                    width: 100,
                    style: 'text-align:center;',
                    align: 'center',
                    menuDisabled: true,
                    dataIndex: 'CTRL_TYPE5',
                    editor: {
                      xtype: 'combo',
                      queryMode: 'local',
                      displayField: 'CODE_NAME',
                      valueField: 'CODE_SEQ',
                      enableKeyEvents: true,
                      forceSelection: true,
                      bind: {
                        store: '{storeCombo_03}',
                      },
                    },
                    renderer: 'onRenderer_storeCombo03',
                  },
                  {
                    text: replaceLocale('추가항목명5'),
                    width: 100,
                    style: 'text-align:center;',
                    align: 'left',
                    menuDisabled: true,
                    dataIndex: 'CTRL_CAPTION6',
                    editor: {
                      xtype: 'textfield',
                      selectOnFocus: true,
                    },
                  },
                  {
                    text: replaceLocale('추가항목타입5'),
                    width: 100,
                    style: 'text-align:center;',
                    align: 'center',
                    menuDisabled: true,
                    dataIndex: 'CTRL_TYPE6',
                    editor: {
                      xtype: 'combo',
                      queryMode: 'local',
                      displayField: 'CODE_NAME',
                      valueField: 'CODE_SEQ',
                      enableKeyEvents: true,
                      forceSelection: true,
                      bind: {
                        store: '{storeCombo_03}',
                      },
                    },
                    renderer: 'onRenderer_storeCombo03',
                  },
                ],
              },
            ],
          });
          tabpanel.setActiveTab(tab);
        }
      },
    });
  },

  onConfigView: function (treepanel, rowIndex, colIndex) {
    var me = this;

    treepanel.getSelectionModel().select(rowIndex);

    var sm = treepanel.getSelectionModel().getSelection()[0];

    if (!sm) {
      return;
    }

    if (me.systemAuthFlag) {
      if (sm.get('id').trim() == '0') {
        Ext.Msg.alert(
          replaceLocale('알림'),
          replaceLocale('설정항목을 저장하세요.'),
        );
        return;
      }

      if (Number(sm.get('VIEW_FLAG')) == 0) {
        Ext.Msg.alert(
          replaceLocale('알림'),
          replaceLocale('화면을 설정 해주세요.'),
        );
        me.onSetConfigView(treepanel, rowIndex, colIndex, '1');
        return;
      }
    } else {
      if (sm.get('VIEW_LOCKED_FLAG') == '1') {
        Ext.Msg.alert(
          replaceLocale('알림'),
          replaceLocale('시스템 관리자만 사용할 수 있는 메뉴입니다.'),
        );
        return;
      }

      if (Number(sm.get('VIEW_FLAG')) == 0) {
        Ext.Msg.alert(
          replaceLocale('알림'),
          replaceLocale('해당 화면이 아직 설정되지 않았습니다.') +
            '<br>' +
            replaceLocale('계속 문제가 발생할 경우 관리자에게 문의하세요.'),
        );
        return;
      }
    }

    var xView = 'ViewConfig' + sm.get('id').trim(),
      xTitle = replaceLocale(sm.get('NAME'));

    var tabpanel = me.getView().down('tabpanel');
    var nViewExist = false;
    tabpanel.items.each(function (c) {
      if (c.itemId == xView) {
        tabpanel.setActiveTab(c.itemId);
        nViewExist = true;
      }
    });
    if (nViewExist == true) {
      return;
    }

    const storeFunction = Ext.create('Ext.data.Store', {
      autoLoad: false,
      proxy: {
        type: 'ajax',
        url: Ext.manifest.api_url + '/com/GroupWare/W0115/jvFrmST104_02_LIST',
        reader: {
          type: 'json',
          rootProperty: 'data',
        },
      },
    });
    storeFunction.load({
      url: Ext.manifest.api_url + '/com/GroupWare/W0115/jvFrmST104_02_LIST',
      params: {
        FACTORY_CODE: sm.get('FACTORY_CODE'),
        PLANT_CODE: sm.get('PLANT_CODE'),
        CTRL_CODE: sm.get('id'),
      },
      callback: function (records, op, success) {
        if (success) {
          if (records.length == 0) {
            return;
          }

          me.initLoad = true;

          var vFields = [],
            vColumns = [],
            vPlugins = [];

          vPlugins.push({
            ptype: 'cellediting',
            clicksToEdit: 1,
            listeners: {
              edit: 'onedit',
            },
          });

          vColumns.push({
            xtype: 'rownumberer',
            menuDisabled: true,
            sortable: false,
          });

          for (var i = 1; i < 7; i++) {
            if (records[0].get('CTRL_TYPE' + i) == '01') {
              // 사업장
              vColumns.push({
                text: replaceLocale(records[0].get('CTRL_CAPTION' + i)),
                width: 150,
                style: 'text-align:center;',
                align: 'left',
                menuDisabled: true,
                dataIndex: 'CTRL_ITEM_NAME' + i,
                editor: {
                  xtype: 'combo',
                  queryMode: 'local',
                  displayField: 'CODE_NAME_FULL',
                  valueField: 'CODE_ID2',
                  forceSelection: true,
                  editable: false,
                  bind: {
                    store: '{storeCombo_02}',
                  },
                },
                renderer: 'onRenderer_storeCombo02',
              });
            } else if (records[0].get('CTRL_TYPE' + i) == '02') {
              // 부서
              vColumns.push({
                text: replaceLocale(records[0].get('CTRL_CAPTION' + i)),
                width: 150,
                style: 'text-align:center;',
                align: 'left',
                menuDisabled: true,
                dataIndex: 'CTRL_ITEM_NAME' + i,
                editor: {
                  xtype: 'textfield',
                  itemId: 'CTRL_TYPE' + records[0].get('CTRL_TYPE' + i),
                  selectOnFocus: true,
                  editable: false,
                  triggers: {
                    search: {
                      cls: 'x-form-search-trigger',
                      handler: 'onOpenWindow',
                    },
                  },
                },
              });
            } else if (records[0].get('CTRL_TYPE' + i) == '03') {
              // 사원
              vColumns.push({
                text: replaceLocale(records[0].get('CTRL_CAPTION' + i)),
                width: 150,
                style: 'text-align:center;',
                align: 'left',
                menuDisabled: true,
                dataIndex: 'CTRL_ITEM_NAME' + i,
                editor: {
                  xtype: 'textfield',
                  itemId: 'CTRL_TYPE' + records[0].get('CTRL_TYPE' + i),
                  selectOnFocus: true,
                  editable: false,
                  triggers: {
                    search: {
                      cls: 'x-form-search-trigger',
                      handler: 'onOpenWindow',
                    },
                  },
                },
              });
            } else if (records[0].get('CTRL_TYPE' + i) == '04') {
              // 날짜
              vFields.push({
                name: 'CTRL_ITEM_NAME' + i,
                type: 'date',
                dateReadFormat: 'Y-m-d',
                convert: function (value, records) {
                  if (value) {
                    return new Date(value);
                  }
                },
              });
              vColumns.push({
                xtype: 'datecolumn',
                text: records[0].get('CTRL_CAPTION' + i),
                width: 100,
                align: 'center',
                format: 'Y-m-d',
                menuDisabled: true,
                sortable: false,
                dataIndex: 'CTRL_ITEM_NAME' + i,
                editor: {
                  xtype: 'datefield',
                  format: 'Ymd',
                  selectOnFocus: true,
                  allowBlank: false,
                },
              });
            } else if (records[0].get('CTRL_TYPE' + i) == '05') {
              // TEXT
              vColumns.push({
                text: replaceLocale(records[0].get('CTRL_CAPTION' + i)),
                width: 150,
                style: 'text-align:center;',
                align: 'left',
                menuDisabled: true,
                dataIndex: 'CTRL_ITEM_NAME' + i,
                editor: {
                  xtype: 'textfield',
                  selectOnFocus: true,
                },
              });
            } else if (records[0].get('CTRL_TYPE' + i) == '06') {
              // CHECKBOX
              vFields.push({
                name: 'CTRL_ITEM_NAME' + i,
                type: 'bool',
              });
              vColumns.push({
                xtype: 'checkcolumn',
                text: replaceLocale(records[0].get('CTRL_CAPTION' + i)),
                align: 'center',
                headerCheckbox: true,
                sortable: false,
                menuDisabled: true,
                width: 40,
                dataIndex: 'CTRL_ITEM_NAME' + i,
                listeners: {
                  headercheckchange: 'onHeaderCheckChange',
                  checkchange: 'oncheckchange',
                },
              });
            } else if (records[0].get('CTRL_TYPE' + i) == '07') {
              // Action
              vColumns.push({
                xtype: 'actioncolumn',
                text: replaceLocale(records[0].get('CTRL_CAPTION' + i)),
                align: 'center',
                headerCheckbox: true,
                sortable: false,
                menuDisabled: true,
                width: 60,
                dataIndex: 'CTRL_ITEM_NAME' + i,
                items: [
                  {
                    iconCls: 'x-fas fa-wifi',
                    handler: function (action) {
                      const win = Ext.create('Ext.window.Window', {
                        title: replaceLocale('공휴일 API'),
                        width: '50%',
                        height: '50%',
                        layout: 'fit',
                        bodyPadding: 5,
                        items: [
                          {
                            xtype: 'grid',
                            selModel: 'cellmodel',
                            columnLines: true,
                            viewConfig: {
                              emptyText:
                                '<center>' +
                                replaceLocale('데이터가 없습니다.') +
                                '</center>',
                              enableTextSelection: true,
                              overItemCls: 'row-over-color-none',
                            },
                            plugins: [
                              {
                                ptype: 'cellediting',
                                clicksToEdit: 1,
                                listeners: {
                                  beforeedit: function (
                                    editor,
                                    context,
                                    eOpts,
                                  ) {
                                    if (
                                      context.record.get('SYSTEM_FLAG') == '1'
                                    ) {
                                      return false;
                                    }
                                  },
                                },
                              },
                              {
                                ptype: 'gridexporter',
                              },
                            ],
                            store: Ext.create('Ext.data.Store', {
                              autoLoad: false,
                              fields: [
                                {
                                  name: 'LOC_DATE',
                                  type: 'date',
                                  dateReadFormat: 'Ymd',
                                  dateWriteFormat: 'Ymd',
                                },
                                { name: 'DELETE', type: 'bool' },
                              ],
                              proxy: {
                                type: 'ajax',
                                api: {
                                  create:
                                    Ext.manifest.api_url +
                                    '/com/common/jvStoreFunction_SetHoliDeInfo',
                                  read:
                                    Ext.manifest.api_url +
                                    '/com/common/jvStoreFunction_GetHoliDeInfo',
                                  update:
                                    Ext.manifest.api_url +
                                    '/com/common/jvStoreFunction_SetHoliDeInfo',
                                  destroy:
                                    Ext.manifest.api_url +
                                    '/com/common/jvStoreFunction_SetHoliDeInfo',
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
                            }),
                            listeners: {
                              render: function (grid) {
                                var store = grid.getStore();

                                store.load({
                                  params: {
                                    SYS_ID: gSysId,
                                    YEAR: Ext.util.Format.date(
                                      win.down('#df_year').getValue(),
                                      'Y',
                                    ),
                                  },
                                  callback: function (records, op, success) {
                                    if (success) {
                                    }
                                  },
                                });
                              },
                            },
                            tbar: [
                              {
                                xtype: 'fieldcontainer',
                                layout: 'hbox',
                                labelAlign: 'right',
                                labelSeparator: ' ',
                                items: [
                                  {
                                    xtype: 'button',
                                    itemId: 'btn_ArrowLeft',
                                    iconCls: 'x-fas fa-angle-left',
                                    listeners: {
                                      click: function (btn) {
                                        var nowYear = win
                                          .down('#df_year')
                                          .getValue();
                                        nowYear.setYear(
                                          nowYear.getFullYear() - 1,
                                        );

                                        win.down('#df_year').setValue(nowYear);

                                        var grid = btn.up('grid');
                                        var store = grid.getStore();
                                        store.load({
                                          params: {
                                            SYS_ID: gSysId,
                                            YEAR: Ext.util.Format.date(
                                              win.down('#df_year').getValue(),
                                              'Y',
                                            ),
                                          },
                                          callback: function (
                                            records,
                                            op,
                                            success,
                                          ) {
                                            if (success) {
                                            }
                                          },
                                        });
                                      },
                                    },
                                  },
                                  {
                                    xtype: 'datefield',
                                    itemId: 'df_year',
                                    format: 'Y',
                                    width: 50,
                                    fieldStyle: 'text-align:center;',
                                    value: getServerDateSync(),
                                    readOnly: true,
                                    readOnlyCls: 'fieldReadOnlyCls',
                                  },
                                  {
                                    xtype: 'button',
                                    itemId: 'btn_ArrowRight',
                                    iconCls: 'x-fas fa-angle-right',
                                    listeners: {
                                      click: function (btn) {
                                        var nowYear = win
                                          .down('#df_year')
                                          .getValue();
                                        nowYear.setYear(
                                          nowYear.getFullYear() + 1,
                                        );

                                        win.down('#df_year').setValue(nowYear);

                                        var grid = btn.up('grid');
                                        var store = grid.getStore();
                                        store.load({
                                          params: {
                                            SYS_ID: gSysId,
                                            YEAR: Ext.util.Format.date(
                                              win.down('#df_year').getValue(),
                                              'Y',
                                            ),
                                          },
                                          callback: function (
                                            records,
                                            op,
                                            success,
                                          ) {
                                            if (success) {
                                            }
                                          },
                                        });
                                      },
                                    },
                                  },
                                  {
                                    xtype: 'displayfield',
                                    margin: '0 0 -4 5',
                                    value:
                                      '<span style="color:red;"><i class="fas fa-info-circle"></i> 공공데이터는 년별로 호출해서 저장할 수 있습니다.</span>',
                                  },
                                ],
                              },
                              '->',
                              {
                                xtype: 'button',
                                text: replaceLocale('API호출'),
                                margin: '0 5 0 0',
                                iconCls: 'x-fas fa-wifi',
                                ui: 'btnCls_other2',
                                listeners: {
                                  click: function (btn) {
                                    Ext.Ajax.request({
                                      url:
                                        Ext.manifest.api_url +
                                        '/com/api/jvStoreFunction_ApiHoliDeInfo',
                                      method: 'POST',
                                      params: {
                                        url: 'http://apis.data.go.kr/B090041/openapi/service/SpcdeInfoService/getRestDeInfo',
                                        ServiceKey:
                                          'N%2BryBqdCsTnHbnQoHXhV3PREAEgToUJaUvEPe02pxJw2zhZC2CSm0lcGfgOTnHmG4TuYI2yibo2kGvphKZ0E4g%3D%3D',
                                        solYear: Ext.util.Format.date(
                                          win.down('#df_year').getValue(),
                                          'Y',
                                        ),
                                        solMonth: '',
                                      },
                                      success: function (response) {
                                        var obj = Ext.JSON.decode(
                                          response.responseText,
                                        );

                                        if (obj.data.length == 0) {
                                          Ext.Msg.alert(
                                            '알림',
                                            '데이터가 없습니다.',
                                          );
                                          return;
                                        }

                                        var grid = btn.up('grid');
                                        var store = grid.getStore();
                                        var aRecords = [];
                                        for (
                                          var i = 0;
                                          i < obj.data.length;
                                          i++
                                        ) {
                                          var findRecord = store.findRecord(
                                            'LOC_DATE2',
                                            obj.data[i].LOC_DATE2,
                                          );
                                          if (!findRecord) {
                                            aRecords.push(obj.data[i]);
                                          }
                                        }
                                        store.add(aRecords);
                                      },
                                      failure: function () {
                                        Ext.Msg.alert(
                                          '알림',
                                          '공공데이터 API 호출중에 문제가 발생하였습니다.<br>계속 문제가 발생할 경우 관리자에게 문의하세요.',
                                        );
                                        return;
                                      },
                                    });
                                  },
                                },
                              },
                              {
                                xtype: 'button',
                                text: replaceLocale('신규'),
                                ui: 'default-small',
                                listeners: {
                                  click: function (btn) {
                                    var grid = btn.up('grid');
                                    var store = grid.getStore();

                                    var record = {
                                      REG_FLAG: '0',
                                      LOC_DATE: '',
                                      LOC_DATE2: '',
                                      DATE_NAME: '',
                                      BIGO: '',
                                      SYSTEM_FLAG: '0',
                                    };
                                    store.add(record);
                                  },
                                },
                              },
                            ],
                            columns: [
                              {
                                xtype: 'rownumberer',
                              },
                              {
                                text: replaceLocale('저장여부'),
                                dataIndex: 'REG_FLAG',
                                align: 'center',
                                width: 80,
                                renderer: function (value) {
                                  return value == '0' ? 'N' : 'Y';
                                },
                              },
                              {
                                xtype: 'datecolumn',
                                text:
                                  '<font color="#FF006C">*</font> ' +
                                  replaceLocale('날짜'),
                                cls: 'editColumnCls',
                                dataIndex: 'LOC_DATE',
                              },
                              {
                                text:
                                  '<font color="#FF006C">*</font> ' +
                                  replaceLocale('명칭'),
                                dataIndex: 'DATE_NAME',
                                width: 200,
                                cls: 'editColumnCls',
                                editor: {
                                  xtype: 'textfield',
                                  selectOnFocus: true,
                                },
                              },
                              {
                                text: replaceLocale('비고'),
                                flex: 1,
                                dataIndex: 'BIGO',
                                cls: 'editColumnCls',
                                editor: {
                                  xtype: 'textfield',
                                  selectOnFocus: true,
                                },
                              },
                              {
                                xtype: 'checkcolumn',
                                text: replaceLocale('삭제'),
                                dataIndex: 'DELETE',
                                renderer: function (value, meta, record) {
                                  if (record.get('SYSTEM_FLAG') == '1') {
                                    meta.tdCls = 'x-item-disabled';
                                  }
                                  return new Ext.grid.column.Check().renderer(
                                    value,
                                  );
                                },
                                listeners: {
                                  checkchange: function (
                                    checkcolumn,
                                    rowIndex,
                                    checked,
                                    eOpts,
                                  ) {
                                    var grid = checkcolumn.up('grid');
                                    var store = grid.getStore();
                                    var record = store.getAt(rowIndex);

                                    if (record.crudState == 'C') {
                                      record.set('SYS_ID', gSysId);
                                      record.set('OPMAN_CODE', gUserId);
                                      record.set('IUD', 'D');
                                      store.remove(record);
                                    }
                                  },
                                },
                              },
                            ],
                          },
                        ],
                        buttons: [
                          {
                            xtype: 'button',
                            text: replaceLocale('저장'),
                            margin: '0 5 0 0',
                            ui: 'default-small',
                            listeners: {
                              click: function (btn) {
                                var grid = win.down('grid');
                                var store = grid.getStore();

                                var modifiedRecords =
                                  store.getModifiedRecords(); //수정여부 확인
                                var removedRecords = store.getRemovedRecords(); //삭제여부 확인
                                if (
                                  modifiedRecords.length == 0 &&
                                  removedRecords.length == 0
                                ) {
                                  Ext.Msg.alert(
                                    replaceLocale('알림'),
                                    replaceLocale('변경한 내역이 없습니다.'),
                                  );
                                  return;
                                }

                                for (var i = 0; i < store.getCount(); i++) {
                                  var record = store.getAt(i);

                                  if (!record.get('LOC_DATE')) {
                                    onCellEditFocus2(i, 'LOC_DATE', grid);
                                    return;
                                  }

                                  if (!record.get('DATE_NAME')) {
                                    onCellEditFocus2(i, 'DATE_NAME', grid);
                                    return;
                                  }

                                  record.set('SYS_ID', gSysId);
                                  record.set('OPMAN_CODE', gUserId);
                                  record.set(
                                    'IUD',
                                    record.data.DELETE ? 'D' : 'IU',
                                  );
                                  records.push(record.data);
                                }

                                store.sync({
                                  success: function () {
                                    showToast('알림', '저장 하였습니다.');
                                    store.reload();
                                  },
                                });
                              },
                            },
                          },
                          {
                            xtype: 'button',
                            text: replaceLocale('닫기'),
                            ui: 'btnCls_other5',
                            listeners: {
                              click: function () {
                                win.close();
                              },
                            },
                          },
                        ],
                      });
                      win.show();
                    },
                  },
                ],
              });
            }
          }

          vFields.push({
            name: 'DELETE',
            type: 'bool',
          });

          vColumns.push({
            xtype: 'checkcolumn',
            text: replaceLocale('삭제'),
            align: 'center',
            headerCheckbox: true,
            sortable: false,
            menuDisabled: true,
            width: 40,
            dataIndex: 'DELETE',
          });

          var store = Ext.create('Ext.data.Store', {
            autoLoad: false,
            autoSync: false,
            fields: vFields,
            proxy: {
              type: 'ajax',
              api: {
                create:
                  Ext.manifest.api_url +
                  '/com/GroupWare/W0115/jvFrmST104_03_IUD',
                read:
                  Ext.manifest.api_url +
                  '/com/GroupWare/W0115/jvFrmST104_03_LIST',
                update:
                  Ext.manifest.api_url +
                  '/com/GroupWare/W0115/jvFrmST104_03_IUD',
                destroy:
                  Ext.manifest.api_url +
                  '/com/GroupWare/W0115/jvFrmST104_03_IUD',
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

          store.load({
            params: {
              FACTORY_CODE: sm.get('FACTORY_CODE'),
              PLANT_CODE: sm.get('PLANT_CODE'),
              CTRL_CODE: sm.get('id'),
            },
            callback: function (records, op, success) {
              if (success) {
                tabpanel.items.each(function (c) {
                  if (c.itemId == xView) {
                    tabpanel.setActiveTab(c.itemId);
                    nViewExist = true;
                  }
                });
                if (nViewExist == true) {
                  return;
                }

                if (records.length == 0) {
                  store.add({
                    FACTORY_CODE: sm.get('FACTORY_CODE'),
                    PLANT_CODE: sm.get('PLANT_CODE'),
                    CTRL_CODE: sm.get('id'),
                    CTRL_SEQ: 0,
                    VIEW_SEQ: 0,
                    CTRL_TYPE1: '',
                    CTRL_TYPE2: '',
                    CTRL_TYPE3: '',
                    CTRL_TYPE4: '',
                    CTRL_TYPE5: '',
                    CTRL_TYPE6: '',
                    CTRL_ITEM1: '',
                    CTRL_ITEM2: '',
                    CTRL_ITEM3: '',
                    CTRL_ITEM4: '',
                    CTRL_ITEM5: '',
                    CTRL_ITEM6: '',
                    CTRL_ITEM_NAME1: '',
                    CTRL_ITEM_NAME2: '',
                    CTRL_ITEM_NAME3: '',
                    CTRL_ITEM_NAME4: '',
                    CTRL_ITEM_NAME5: '',
                    CTRL_ITEM_NAME6: '',
                  });
                }

                // 확장일 경우 플러그인 추가
                if (sm.get('EXT_FLAG')) {
                  vPlugins.push({
                    ptype: 'rowwidget',
                    onWidgetAttach: 'onWidgetAttach',
                    widget: {
                      xtype: 'grid',
                      height: 500,
                      viewConfig: {
                        emptyText:
                          '<center>' +
                          replaceLocale('등록내역이 없습니다.') +
                          '</center>',
                        stripeRows: false,
                        enableTextSelection: false,
                      },
                      plugins: [
                        {
                          ptype: 'cellediting',
                          clicksToEdit: 1,
                          listeners: {
                            edit: 'onedit',
                          },
                        },
                      ],
                      tbar: [
                        {
                          xtype: 'button',
                          text: replaceLocale('추가'),
                          ui: 'default-small',
                          handler: 'onAddExtConfigView',
                        },
                        {
                          xtype: 'button',
                          text: replaceLocale('저장'),
                          ui: 'default-small',
                          handler: 'onRegExtConfigView',
                        },
                        {
                          xtype: 'button',
                          text: replaceLocale('삭제'),
                          ui: 'default-small',
                          handler: 'onDelConfigView',
                        },
                        {
                          xtype: 'textfield',
                          itemId: 'CTRL_SEQ',
                          hidden: true,
                        },
                      ],
                    },
                  });
                }

                var tab = tabpanel.add({
                  title: xTitle,
                  itemId: xView,
                  layout: 'fit',
                  closable: true,
                  items: [
                    {
                      xtype: 'grid',
                      flex: 1,
                      store: store,
                      viewConfig: {
                        emptyText:
                          '<center>' +
                          replaceLocale('데이터가 없습니다.') +
                          '</center>',
                        stripeRows: false,
                        enableTextSelection: false,
                        plugins: [
                          {
                            ptype: 'gridviewdragdrop',
                            containerScroll: true,
                          },
                        ],
                      },
                      plugins: vPlugins,
                      listeners: {
                        drop: 'ondrop',
                      },
                      tbar: [
                        {
                          xtype: 'button',
                          text: replaceLocale('추가'),
                          ui: 'default-small',
                          handler: 'onAddConfigView',
                        },
                        {
                          xtype: 'button',
                          text: replaceLocale('저장'),
                          ui: 'default-small',
                          handler: 'onRegConfigView',
                        },
                        {
                          xtype: 'button',
                          text: replaceLocale('삭제'),
                          ui: 'default-small',
                          handler: 'onDelConfigView',
                        },
                        {
                          xtype: 'textfield',
                          itemId: 'SYSTEM_CODE',
                          hidden: true,
                          value: sm.get('SYSTEM_CODE'),
                        },
                      ],
                      columns: vColumns,
                    },
                  ],
                });

                tabpanel.setActiveTab(tab);
              }
            },
          });
        }
      },
    });
  },

  onRegConfig: function (btn) {
    var me = this;

    var grid = btn.up('grid');
    var store = grid.getStore();
    var sm = grid.getSelectionModel().getSelection()[0];

    var modifiedRecords = store.getModifiedRecords(); //수정여부 확인
    if (modifiedRecords.length == 0) {
      Ext.Msg.alert(
        replaceLocale('알림'),
        replaceLocale('변경된 내역이 없습니다.'),
      );
      return;
    }

    for (var i = 0; i < store.getCount(); i++) {
      var rec = store.getAt(i);

      if (rec.get('CTRL_CAPTION1').trim() == '') {
        onCellEditFocus2(i, 1, grid);
        return;
      }

      if (rec.get('CTRL_TYPE1').trim() == '') {
        onCellEditFocus2(i, 2, grid);
        return;
      }
    }

    store.sync({
      success: function () {
        showToast(
          replaceLocale('알림'),
          replaceLocale('설정을 저장 하였습니다.'),
        );
      },
      callback: function () {
        me.onView();
        store.load({
          params: {
            FACTORY_CODE: sm.get('FACTORY_CODE'),
            PLANT_CODE: sm.get('PLANT_CODE'),
            CTRL_CODE: sm.get('CTRL_CODE'),
          },
          callback: function (records, op, success) {
            if (success) {
            }
          },
        });
      },
    });
  },

  onAddConfig: function (btn) {
    var me = this;

    var grid = btn.up('grid');
    var store = grid.getStore();

    if (store.getCount() == 2) {
      Ext.Msg.alert(
        replaceLocale('알림'),
        replaceLocale('더 이상 추가할 수 없습니다.'),
      );
      return;
    }

    grid.getSelectionModel().select(store.getCount() - 1);
    var sm = grid.getSelectionModel().getSelection()[0];

    store.add({
      FACTORY_CODE: sm.get('FACTORY_CODE'),
      PLANT_CODE: sm.get('PLANT_CODE'),
      CTRL_CODE: sm.get('CTRL_CODE'),
      CTRL_SEQ: 0,
      CTRL_CAPTION1: '',
      CTRL_TYPE1: '',
      CTRL_CAPTION2: '',
      CTRL_TYPE2: '',
      CTRL_CAPTION3: '',
      CTRL_TYPE3: '',
      CTRL_CAPTION4: '',
      CTRL_TYPE4: '',
      CTRL_CAPTION5: '',
      CTRL_TYPE5: '',
      CTRL_CAPTION6: '',
      CTRL_TYPE6: '',
    });

    grid.getSelectionModel().select(store.getCount() - 1);
  },

  onAddConfigView: function (btn) {
    var me = this;

    var grid = btn.up('grid');
    var store = grid.getStore();

    var treepanel = me.getView().down('treepanel');
    var treestore = treepanel.getStore();
    var sm = treestore.findRecord(
      'SYSTEM_CODE',
      grid.down('#SYSTEM_CODE').getValue(),
    );

    store.insert(store.getCount(), {
      FACTORY_CODE: sm.get('FACTORY_CODE'),
      PLANT_CODE: sm.get('PLANT_CODE'),
      CTRL_CODE: sm.get('id'),
      CTRL_SEQ: 0,
      VIEW_SEQ: 0,
      CTRL_TYPE1: '',
      CTRL_TYPE2: '',
      CTRL_TYPE3: '',
      CTRL_TYPE4: '',
      CTRL_TYPE5: '',
      CTRL_TYPE6: '',
      CTRL_ITEM1: '',
      CTRL_ITEM2: '',
      CTRL_ITEM3: '',
      CTRL_ITEM4: '',
      CTRL_ITEM5: '',
      CTRL_ITEM6: '',
      CTRL_ITEM_NAME1: '',
      CTRL_ITEM_NAME2: '',
      CTRL_ITEM_NAME3: '',
      CTRL_ITEM_NAME4: '',
      CTRL_ITEM_NAME5: '',
      CTRL_ITEM_NAME6: '',
    });

    grid.getSelectionModel().select(store.getCount() - 1);
  },

  onAddExtConfigView: function (btn) {
    var me = this;

    var grid = btn.up('grid');
    var store = grid.getStore();

    var p_grid = grid.up('grid');
    var p_gridstore = p_grid.getStore();
    var sm = p_gridstore.findRecord(
      'CTRL_SEQ',
      grid.down('#CTRL_SEQ').getValue(),
    );

    store.add({
      FACTORY_CODE: sm.get('FACTORY_CODE'),
      PLANT_CODE: sm.get('PLANT_CODE'),
      CTRL_CODE: sm.get('CTRL_CODE'),
      CTRL_SEQ: sm.get('CTRL_SEQ'),
      ROW_SEQ: 0,
      VIEW_SEQ: 0,
      CTRL_TYPE1: '',
      CTRL_TYPE2: '',
      CTRL_TYPE3: '',
      CTRL_TYPE4: '',
      CTRL_TYPE5: '',
      CTRL_TYPE6: '',
      CTRL_ITEM1: '',
      CTRL_ITEM2: '',
      CTRL_ITEM3: '',
      CTRL_ITEM4: '',
      CTRL_ITEM5: '',
      CTRL_ITEM6: '',
      CTRL_ITEM_NAME1: '',
      CTRL_ITEM_NAME2: '',
      CTRL_ITEM_NAME3: '',
      CTRL_ITEM_NAME4: '',
      CTRL_ITEM_NAME5: '',
      CTRL_ITEM_NAME6: '',
    });

    grid.getSelectionModel().select(store.getCount() - 1);
  },

  onRegConfigView: function (btn) {
    var me = this;

    var grid = btn.up('grid');
    var store = grid.getStore();

    grid.getSelectionModel().select(0);
    var sm = grid.getSelectionModel().getSelection()[0];

    var treepanel = me.getView().down('treepanel');
    var treestore = treepanel.getStore();
    var sm = treestore.findRecord(
      'SYSTEM_CODE',
      grid.down('#SYSTEM_CODE').getValue(),
    );

    //		var cValue1 = ''
    //		,	cValue2 = ''
    //		,	cValue3 = ''
    //		,	cValue4 = ''
    //		,	cValue5 = ''
    //		,	cValue6 = '';

    for (var i = 0; i < store.getCount(); i++) {
      var rec = store.getAt(i);

      if (rec.get('CTRL_TYPE1').trim() != '') {
        if (rec.get('CTRL_TYPE1') == '01' || rec.get('CTRL_TYPE1') == '04') {
          if (!rec.get('CTRL_ITEM_NAME1')) {
            onCellEditFocus2(i, sm.get('EXT_FLAG') ? 2 : 1, grid);
            return;
          }
        } else {
          if (rec.get('CTRL_TYPE1') != '06') {
            if (
              !rec.get('CTRL_ITEM_NAME1') ||
              rec.get('CTRL_ITEM_NAME1').trim() == ''
            ) {
              onCellEditFocus2(i, sm.get('EXT_FLAG') ? 2 : 1, grid);
              return;
            }
          }
        }
      }

      if (rec.get('CTRL_TYPE2').trim() != '') {
        if (rec.get('CTRL_TYPE2') == '01' || rec.get('CTRL_TYPE2') == '04') {
          if (!rec.get('CTRL_ITEM_NAME2')) {
            onCellEditFocus2(i, sm.get('EXT_FLAG') ? 3 : 2, grid);
            return;
          }
        } else {
          if (rec.get('CTRL_TYPE2') != '06') {
            if (
              !rec.get('CTRL_ITEM_NAME2') ||
              rec.get('CTRL_ITEM_NAME2').trim() == ''
            ) {
              onCellEditFocus2(i, sm.get('EXT_FLAG') ? 3 : 2, grid);
              return;
            }
          }
        }
      }

      if (rec.get('CTRL_TYPE3').trim() != '') {
        if (rec.get('CTRL_TYPE3') == '01' || rec.get('CTRL_TYPE3') == '04') {
          if (!rec.get('CTRL_ITEM_NAME3')) {
            onCellEditFocus2(i, sm.get('EXT_FLAG') ? 4 : 3, grid);
            return;
          }
        } else {
          if (rec.get('CTRL_TYPE3') != '06') {
            if (
              !rec.get('CTRL_ITEM_NAME3') ||
              rec.get('CTRL_ITEM_NAME3').trim() == ''
            ) {
              onCellEditFocus2(i, sm.get('EXT_FLAG') ? 4 : 3, grid);
              return;
            }
          }
        }
      }

      if (rec.get('CTRL_TYPE4').trim() != '') {
        if (rec.get('CTRL_TYPE4') == '01' || rec.get('CTRL_TYPE4') == '04') {
          if (!rec.get('CTRL_ITEM_NAME4')) {
            onCellEditFocus2(i, sm.get('EXT_FLAG') ? 5 : 4, grid);
            return;
          }
        } else {
          if (rec.get('CTRL_TYPE4') != '06') {
            if (
              !rec.get('CTRL_ITEM_NAME4') ||
              rec.get('CTRL_ITEM_NAME4').trim() == ''
            ) {
              onCellEditFocus2(i, sm.get('EXT_FLAG') ? 5 : 4, grid);
              return;
            }
          }
        }
      }

      if (rec.get('CTRL_TYPE5').trim() != '') {
        if (rec.get('CTRL_TYPE5') == '01' || rec.get('CTRL_TYPE5') == '04') {
          if (!rec.get('CTRL_ITEM_NAME5')) {
            onCellEditFocus2(i, sm.get('EXT_FLAG') ? 6 : 5, grid);
            return;
          }
        } else {
          if (rec.get('CTRL_TYPE5') != '06') {
            if (
              !rec.get('CTRL_ITEM_NAME5') ||
              rec.get('CTRL_ITEM_NAME5').trim() == ''
            ) {
              onCellEditFocus2(i, sm.get('EXT_FLAG') ? 6 : 5, grid);
              return;
            }
          }
        }
      }

      if (rec.get('CTRL_TYPE6').trim() != '') {
        if (rec.get('CTRL_TYPE6') == '01' || rec.get('CTRL_TYPE6') == '04') {
          if (!rec.get('CTRL_ITEM_NAME6')) {
            onCellEditFocus2(i, sm.get('EXT_FLAG') ? 7 : 6, grid);
            return;
          }
        } else {
          if (rec.get('CTRL_TYPE6') != '06') {
            if (
              !rec.get('CTRL_ITEM_NAME6') ||
              rec.get('CTRL_ITEM_NAME6').trim() == ''
            ) {
              onCellEditFocus2(i, sm.get('EXT_FLAG') ? 7 : 6, grid);
              return;
            }
          }
        }
      }

      // 중복체크
      //			cValue1 = rec.get('CTRL_ITEM_NAME1');
      //			cValue2 = rec.get('CTRL_ITEM_NAME2');
      //			cValue3 = rec.get('CTRL_ITEM_NAME3');
      //			cValue4 = rec.get('CTRL_ITEM_NAME4');
      //			cValue5 = rec.get('CTRL_ITEM_NAME5');
      //			cValue6 = rec.get('CTRL_ITEM_NAME6');
      //
      //			for (var j=0; j<store.getCount(); j++) {
      //				var record = store.getAt(j);
      //
      //				if (i < j) {
      //					if (cValue1 == record.get('CTRL_ITEM_NAME1')) {
      //						Ext.Msg.alert('알림', '중복된 데이터가 있습니다.');
      //						onCellEditFocus2(j, (sm.get('EXT_FLAG')) ? 2 : 1, grid);
      //						return;
      //					}
      //
      //					if (cValue2 == record.get('CTRL_ITEM_NAME2')) {
      //						Ext.Msg.alert('알림', '중복된 데이터가 있습니다.');
      //						onCellEditFocus2(j, (sm.get('EXT_FLAG')) ? 3 : 2, grid);
      //						return;
      //					}
      //				}
      //			}

      if (rec.dirty) {
        rec.set('EMPLOYEE_NO', gUserId);
        rec.set('IUD', 'IU');
      }
    }

    var modifiedRecords = store.getModifiedRecords(); //수정여부 확인
    if (modifiedRecords.length == 0) {
      Ext.Msg.alert(
        replaceLocale('알림'),
        replaceLocale('변경된 내역이 없습니다.'),
      );
      return;
    }

    store.sync({
      success: function () {
        showToast(replaceLocale('알림'), replaceLocale('저장 하였습니다.'));
      },
      callback: function () {
        store.reload();
      },
    });
  },

  onRegExtConfigView: function (btn) {
    var me = this;

    var grid = btn.up('grid');
    var store = grid.getStore();

    grid.getSelectionModel().select(0);
    var sm = grid.getSelectionModel().getSelection()[0];

    for (var i = 0; i < store.getCount(); i++) {
      var rec = store.getAt(i);

      if (rec.get('CTRL_TYPE1').trim() != '') {
        if (rec.get('CTRL_TYPE1') == '01' || rec.get('CTRL_TYPE1') == '04') {
          if (!rec.get('CTRL_ITEM_NAME1')) {
            onCellEditFocus2(i, 1, grid);
            return;
          }
        } else {
          if (rec.get('CTRL_TYPE1') != '06') {
            if (
              !rec.get('CTRL_ITEM_NAME1') ||
              rec.get('CTRL_ITEM_NAME1').trim() == ''
            ) {
              onCellEditFocus2(i, 1, grid);
              return;
            }
          }
        }
      }

      if (rec.get('CTRL_TYPE2').trim() != '') {
        if (rec.get('CTRL_TYPE2') == '01' || rec.get('CTRL_TYPE2') == '04') {
          if (!rec.get('CTRL_ITEM_NAME2')) {
            onCellEditFocus2(i, 2, grid);
            return;
          }
        } else {
          if (rec.get('CTRL_TYPE2') != '06') {
            if (
              !rec.get('CTRL_ITEM_NAME2') ||
              rec.get('CTRL_ITEM_NAME2').trim() == ''
            ) {
              onCellEditFocus2(i, 2, grid);
              return;
            }
          }
        }
      }

      if (rec.get('CTRL_TYPE3').trim() != '') {
        if (rec.get('CTRL_TYPE3') == '01' || rec.get('CTRL_TYPE3') == '04') {
          if (!rec.get('CTRL_ITEM_NAME3')) {
            onCellEditFocus2(i, 3, grid);
            return;
          }
        } else {
          if (rec.get('CTRL_TYPE3') != '06') {
            if (
              !rec.get('CTRL_ITEM_NAME3') ||
              rec.get('CTRL_ITEM_NAME3').trim() == ''
            ) {
              onCellEditFocus2(i, 3, grid);
              return;
            }
          }
        }
      }

      if (rec.get('CTRL_TYPE4').trim() != '') {
        if (rec.get('CTRL_TYPE4') == '01' || rec.get('CTRL_TYPE4') == '04') {
          if (!rec.get('CTRL_ITEM_NAME4')) {
            onCellEditFocus2(i, 4, grid);
            return;
          }
        } else {
          if (rec.get('CTRL_TYPE4') != '06') {
            if (
              !rec.get('CTRL_ITEM_NAME4') ||
              rec.get('CTRL_ITEM_NAME4').trim() == ''
            ) {
              onCellEditFocus2(i, 4, grid);
              return;
            }
          }
        }
      }

      if (rec.get('CTRL_TYPE5').trim() != '') {
        if (rec.get('CTRL_TYPE5') == '01' || rec.get('CTRL_TYPE5') == '04') {
          if (!rec.get('CTRL_ITEM_NAME5')) {
            onCellEditFocus2(i, 5, grid);
            return;
          }
        } else {
          if (rec.get('CTRL_TYPE5') != '06') {
            if (
              !rec.get('CTRL_ITEM_NAME5') ||
              rec.get('CTRL_ITEM_NAME5').trim() == ''
            ) {
              onCellEditFocus2(i, 5, grid);
              return;
            }
          }
        }
      }

      if (rec.get('CTRL_TYPE6').trim() != '') {
        if (rec.get('CTRL_TYPE6') == '01' || rec.get('CTRL_TYPE6') == '04') {
          if (!rec.get('CTRL_ITEM_NAME6')) {
            onCellEditFocus2(i, 6, grid);
            return;
          }
        } else {
          if (rec.get('CTRL_TYPE6') != '06') {
            if (
              !rec.get('CTRL_ITEM_NAME6') ||
              rec.get('CTRL_ITEM_NAME6').trim() == ''
            ) {
              onCellEditFocus2(i, 6, grid);
              return;
            }
          }
        }
      }

      if (rec.dirty) {
        rec.set('EMPLOYEE_NO', gUserId);
        rec.set('IUD', 'IU');
      }
    }

    var modifiedRecords = store.getModifiedRecords(); //수정여부 확인
    if (modifiedRecords.length == 0) {
      Ext.Msg.alert(
        replaceLocale('알림'),
        replaceLocale('변경된 내역이 없습니다.'),
      );
      return;
    }

    store.sync({
      success: function () {
        showToast(replaceLocale('알림'), replaceLocale('저장 하였습니다.'));
      },
      callback: function () {
        store.reload();
      },
    });
  },

  onDelConfigView: function (btn) {
    var me = this;

    var isThare = false;

    var grid = btn.up('grid');
    var store = grid.getStore();
    var sm = grid.getSelectionModel().getSelection()[0];

    store.each(function (record) {
      if (record.get('DELETE')) {
        isThare = true;
      }
    });

    if (!isThare) {
      Ext.Msg.alert(
        replaceLocale('알림'),
        replaceLocale('삭제할 대상을 선택하세요.'),
      );
      return;
    }

    store.each(function (record) {
      if (record.get('DELETE')) {
        record.set('EMPLOYEE_NO', gUserId);
        record.set('IUD', 'D');
        store.remove(record);
      }
    });

    store.sync({
      success: function () {
        showToast(replaceLocale('알림'), replaceLocale('삭제 하였습니다.'));
      },
      callback: function () {
        store.reload();
      },
    });
  },

  onOpenWindow: function (field) {
    var me = this;

    switch (field.itemId) {
      case 'CTRL_TYPE02': {
        var win;
        if (!win) {
          win = Ext.create('iPlusERP.view.common.window.FrmHR108_Window');
          win
            .getController()
            .onSetView(me, field.up('grid'), field.dataIndex.substring(14, 15));
        }
        win.show();
        break;
      }
      case 'CTRL_TYPE03': {
        const win = Ext.create('iPlusERP.view.common.window.AddUsers');
        win.getController().pCtrl = me;
        win.getController().pLocation = field.up('grid');
        win.getController().pLocationSub = field.dataIndex.substring(14, 15);
        win.getController().pSingleFlag = true; // 단일여부
        win.getController().pOverapFlag = false; // 중복여부

        win.show();
        break;
      }
    }
  },

  onSetAddrDept: function (cGrid, cName, deptCode, deptName) {
    var me = this;

    var grid = cGrid;
    var sm = grid.getSelectionModel().getSelection()[0];

    if (sm) {
      sm.set('CTRL_ITEM' + cName, deptCode);
      sm.set('CTRL_ITEM_NAME' + cName, deptName);
    }
  },

  onSetAddrMan: function (cGrid, cName, empCode, empName) {
    var me = this;

    var grid = cGrid;
    var sm = grid.getSelectionModel().getSelection()[0];

    sm.set('CTRL_ITEM' + cName, empCode);
    sm.set('CTRL_ITEM_NAME' + cName, empName);
  },

  onSetSingleUser: function (cGrid, record, cName) {
    var me = this;

    var grid = cGrid;
    var sm = grid.getSelectionModel().getSelection()[0];

    sm.set('CTRL_ITEM' + cName, record.get('EMPLOYEE_NO'));
    sm.set('CTRL_ITEM_NAME' + cName, record.get('BASE_NAME'));
  },

  onWidgetAttach: function (plugin, bodyComponent, record) {
    var me = this;

    var vFields = [],
      vColumns = [];

    if (!bodyComponent.getStore().isEmptyStore) {
      bodyComponent.getStore().reload();
      return;
    }

    const storeFunction = Ext.create('Ext.data.Store', {
      autoLoad: false,
      proxy: {
        type: 'ajax',
        url: Ext.manifest.api_url + '/com/GroupWare/W0115/jvFrmST104_02_LIST',
        reader: {
          type: 'json',
          rootProperty: 'data',
        },
      },
    });
    storeFunction.load({
      url: Ext.manifest.api_url + '/com/GroupWare/W0115/jvFrmST104_02_LIST',
      params: {
        FACTORY_CODE: record.get('FACTORY_CODE'),
        PLANT_CODE: record.get('PLANT_CODE'),
        CTRL_CODE: record.get('CTRL_CODE'),
      },
      callback: function (records, op, success) {
        if (success) {
          vColumns.push({
            xtype: 'rownumberer',
            menuDisabled: true,
            sortable: false,
          });

          for (var i = 1; i < 7; i++) {
            if (records[1].get('CTRL_TYPE' + i) == '01') {
              // 사업장
              vColumns.push({
                text: replaceLocale(records[1].get('CTRL_CAPTION' + i)),
                flex: 1,
                style: 'text-align:center;',
                align: 'left',
                menuDisabled: true,
                dataIndex: 'CTRL_ITEM_NAME' + i,
                editor: {
                  xtype: 'combo',
                  queryMode: 'local',
                  displayField: 'CODE_NAME_FULL',
                  valueField: 'CODE_ID2',
                  forceSelection: true,
                  editable: false,
                  bind: {
                    store: '{storeCombo_02}',
                  },
                },
                renderer: 'onRenderer_storeCombo02',
              });
            } else if (records[1].get('CTRL_TYPE' + i) == '02') {
              // 부서
              vColumns.push({
                text: replaceLocale(records[1].get('CTRL_CAPTION' + i)),
                flex: 1,
                style: 'text-align:center;',
                align: 'left',
                menuDisabled: true,
                dataIndex: 'CTRL_ITEM_NAME' + i,
                editor: {
                  xtype: 'textfield',
                  itemId: 'CTRL_TYPE' + records[1].get('CTRL_TYPE' + i),
                  selectOnFocus: true,
                  editable: false,
                  triggers: {
                    search: {
                      cls: 'x-form-search-trigger',
                      handler: 'onOpenWindow',
                    },
                  },
                },
              });
            } else if (records[1].get('CTRL_TYPE' + i) == '03') {
              // 사원
              vColumns.push({
                text: replaceLocale(records[1].get('CTRL_CAPTION' + i)),
                width: 90,
                style: 'text-align:center;',
                align: 'left',
                menuDisabled: true,
                dataIndex: 'CTRL_ITEM_NAME' + i,
                editor: {
                  xtype: 'textfield',
                  itemId: 'CTRL_TYPE' + records[1].get('CTRL_TYPE' + i),
                  selectOnFocus: true,
                  editable: false,
                  triggers: {
                    search: {
                      cls: 'x-form-search-trigger',
                      handler: 'onOpenWindow',
                    },
                  },
                },
              });
            } else if (records[1].get('CTRL_TYPE' + i) == '04') {
              // 날짜
              vFields.push({
                name: 'CTRL_ITEM_NAME' + i,
                type: 'date',
                dateReadFormat: 'Y-m-d',
                convert: function (value, records) {
                  if (value) {
                    return new Date(value);
                  }
                },
              });
              vColumns.push({
                xtype: 'datecolumn',
                text: replaceLocale(records[1].get('CTRL_CAPTION' + i)),
                width: 100,
                align: 'center',
                format: 'Y-m-d',
                menuDisabled: true,
                sortable: false,
                dataIndex: 'CTRL_ITEM_NAME' + i,
                editor: {
                  xtype: 'datefield',
                  format: 'Ymd',
                  selectOnFocus: true,
                  allowBlank: false,
                },
              });
            } else if (records[1].get('CTRL_TYPE' + i) == '05') {
              // TEXT
              vColumns.push({
                text: replaceLocale(records[1].get('CTRL_CAPTION' + i)),
                flex: 1,
                style: 'text-align:center;',
                align: 'left',
                menuDisabled: true,
                dataIndex: 'CTRL_ITEM_NAME' + i,
                editor: {
                  xtype: 'textfield',
                  selectOnFocus: true,
                },
              });
            } else if (records[1].get('CTRL_TYPE' + i) == '06') {
              // CHECKBOX
              vFields.push({
                name: 'CTRL_ITEM_NAME' + i,
                type: 'bool',
              });
              vColumns.push({
                xtype: 'checkcolumn',
                text: replaceLocale(records[1].get('CTRL_CAPTION' + i)),
                align: 'center',
                headerCheckbox: true,
                sortable: false,
                menuDisabled: true,
                width: 40,
                dataIndex: 'CTRL_ITEM_NAME' + i,
                listeners: {
                  headercheckchange: 'onHeaderCheckChange',
                  checkchange: 'oncheckchange',
                },
              });
            }
          }

          vFields.push({
            name: 'DELETE',
            type: 'bool',
          });

          vColumns.push({
            xtype: 'checkcolumn',
            text: replaceLocale('삭제'),
            align: 'center',
            headerCheckbox: true,
            sortable: false,
            menuDisabled: true,
            width: 40,
            dataIndex: 'DELETE',
          });

          var store = Ext.create('Ext.data.Store', {
            autoLoad: false,
            autoSync: false,
            fields: vFields,
            proxy: {
              type: 'ajax',
              api: {
                create:
                  Ext.manifest.api_url +
                  '/com/GroupWare/W0115/jvFrmST104_04_IUD',
                read:
                  Ext.manifest.api_url +
                  '/com/GroupWare/W0115/jvFrmST104_04_LIST',
                update:
                  Ext.manifest.api_url +
                  '/com/GroupWare/W0115/jvFrmST104_04_IUD',
                destroy:
                  Ext.manifest.api_url +
                  '/com/GroupWare/W0115/jvFrmST104_04_IUD',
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

          store.load({
            params: {
              FACTORY_CODE: record.get('FACTORY_CODE'),
              PLANT_CODE: record.get('PLANT_CODE'),
              CTRL_CODE: record.get('CTRL_CODE'),
              CTRL_SEQ: record.get('CTRL_SEQ'),
            },
            callback: function (records, op, success) {
              if (success) {
                bodyComponent
                  .down('#CTRL_SEQ')
                  .setValue(record.get('CTRL_SEQ'));
                if (bodyComponent.getStore().isEmptyStore) {
                  bodyComponent.reconfigure(store, vColumns);
                  return;
                }
                bodyComponent.setStore(store);
              }
            },
          });
        }
      },
    });
  },

  onRenderer_storeCombo02: function (value, meta, record) {
    var me = this;

    var store = this.getViewModel().getStore('storeCombo_02');

    if (value) {
      var record = store.findRecord('CODE_ID2', value);
      if (record) {
        return record.get('CODE_NAME_FULL');
      }
    }
  },

  onRenderer_storeCombo03: function (value, meta, record) {
    var me = this;

    var store = this.getViewModel().getStore('storeCombo_03');

    if (value) {
      var record = store.findRecord('CODE_SEQ', value);
      if (record) {
        return record.get('CODE_NAME');
      }
    }
  },
});
