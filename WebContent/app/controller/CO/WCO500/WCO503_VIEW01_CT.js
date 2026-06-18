Ext.define('iPlusERP.controller.CO.WCO500.WCO503_VIEW01_CT', {
  extend: 'Ext.app.ViewController',

  alias: 'controller.WCO503_VIEW01_CT',

  rSelect: 0,
  rTopRecord: false,
  rRecord: false,

  init: function () {
    this.control({
      WCO503_VIEW01: {},
      'WCO503_VIEW01 grid': {
        select: this.onSelect,
        itemdblclick: this.onItemDblClick,
      },
      'WCO503_VIEW01 treepanel': {
        itemdblclick: this.onItemDblClick,
      },
      'WCO503_VIEW01 #tf_Search2': {
        change: this.onChange,
      },
      'WCO503_VIEW01 #tf_Search3': {
        change: this.onChange,
      },
      'WCO503_VIEW01 button': {
        click: this.onBtn_Click,
      },
    });
  },

  onItemContextMenu: function (view, record, item, i, e) {
    var me = this;

    e.preventDefault();

    var menu = view.myMenu,
      store = view.getStore(),
      menuItems = [];

    menu = false;

    if (!menu) {
      menu = view.myMenu = Ext.widget('menu', {
        //                plain: true,
        items: [
          {
            text: '하위구성품 추가',
            glyph: 'f067@FontAwesome',
            handler: function () {
              me.onMenu_AddItem(view);
            },
          },
          {
            text: '하위구성품 삭제',
            glyph: 'f068@FontAwesome',
            disabled: false,
            handler: function () {
              me.onMenu_RemoveItem(view);
            },
          },
        ],
      });
    }

    menu.showAt(e.getXY());
  },

  onMenu_AddItem: function (view) {
    var me = this;

    var win;
    if (!win) {
      win = Ext.create('iPlusERP.view.common.window.FrmCO304_Window');
      win.getController().pCtrl = me;
      win.getController().pLocation = view.ownerGrid;
      win.getController().pOverapFlag = false;
      win.getController().pParam1 = '';
      win.getController().pParam2 = '';
      win.getController().onView();
    }
    win.show();
    // win.getController().onView_StoreMaterial();
  },

  onMenu_RemoveItem: function (view) {
    var me = this;

    var grid = view.ownerGrid;
    var store = grid.getStore();

    Ext.MessageBox.show({
      title: '알림',
      msg: '선택행 포함 하위구성품을 모두 삭제하시겠습니까?',
      buttons: Ext.Msg.YESNO,
      icon: Ext.MessageBox.INFO,
      buttonText: {
        yes: '예(Y)',
        no: '아니요(N)',
      },
      fn: function (btn) {
        if (btn == 'yes') {
          var records = [];
          for (var i = 0; i < store.getCount(); i++) {
            var record = store.getAt(i);

            if (me.rSelect == i) {
              record.set('OPMAN_CODE', gUserId);
              record.set('IUD', 'D');
              records.push(record);
            }

            if (me.rSelect < i) {
              if (me.rRecord.get('BOM_LEVEL') >= record.get('BOM_LEVEL')) {
                break;
              }
              record.set('OPMAN_CODE', gUserId);
              record.set('IUD', 'D');
              records.push(record);
            }
          }
          store.remove(records);

          //					me.onReg();
          //					store.sync({
          //						success: function() {
          //							Ext.Msg.alert('알림', '삭제 하였습니다.');
          //						}
          //					});
        }
      },
    });
  },

  onBtn_Click: function (btn) {
    var me = this;

    switch (btn.itemId) {
      case 'btn_Move_WCO505_VW': {
        // 역전개로 이동
        me.onBtn_Move_WCO505_VW(btn);
        break;
      }
      case 'btn_ViewGrid': {
        // 표준BOM 그리드보기
        me.onBtn_ViewGrid(btn);
        break;
      }
      case 'btn_ViewTree': {
        // 표준BOM 트리보기
        me.onBtn_ViewTree(btn);
        break;
      }
    }
  },

  onBtn_Move_WCO505_VW: function (btn) {
    var me = this;

    if (!me.rRecord) {
      Ext.Msg.alert('알림', 'BOM구성품을 선택하세요.');
      return;
    }

    me.onSetMove_WCO505(me.rRecord); // 표준BOM등록으로 이동
  },

  onSetMove_WCO505: function (record) {
    var me = this;

    var tabPanel = Ext.getCmp('GroupWare');

    onCreateTap('WCO505_VW', ' 표준BOM 역전개', '');

    tabPanel.getActiveTab().getController().onSet_Material_View(record);
  },

  onBtn_ViewGrid: function (btn) {
    var me = this;

    if (btn.pressed) {
      me.getView().down('#tf_Search2').setHidden(false);
      me.getView().down('#tf_Search3').setHidden(true);
      me.getView().down('#grid_BOM').setHidden(false);
      me.getView().down('#tree_BOM').setHidden(true);
    }
  },

  onBtn_ViewTree: function (btn) {
    var me = this;

    if (btn.pressed) {
      me.getView().down('#tf_Search2').setHidden(true);
      me.getView().down('#tf_Search3').setHidden(false);
      me.getView().down('#grid_BOM').setHidden(true);
      me.getView().down('#tree_BOM').setHidden(false);
    }
  },

  onOpenWindow: function (field) {
    var me = this;

    switch (field.name) {
      case 'MATERIAL_CODE': {
        var win;
        if (!win) {
          win = Ext.create('iPlusERP.view.common.window.FrmCO304_Window');
          win.getController().pCtrl = me;
          win.getController().pLocation = field.up('form');
          win.getController().pSingleFlag = '1';
          win.getController().pParam1 = '';
          win.getController().pParam2 = '';
          win
            .down('#grid_Material')
            .columnManager.getHeaderByDataIndex('SELECT')
            .setHidden(true);
          win.down('#panel_BtnAll').setHidden(true);
          win.down('#grid_SelectMaterial').setHidden(true);
          win.getController().onView();
        }
        win.show();
        // win.getController().onView_StoreMaterial();
        break;
      }
    }
  },

  onSet_Material_Single: function (location, record) {
    var me = this;

    me.onSet_Material_View(record);
  },

  onSet_Material_View: function (record) {
    var me = this;

    me.rTopRecord = record;
    console.log(record);
    var form = me.getView().down('#form_BOM').getForm();
    form.loadRecord(record);

    me.onView();
  },

  onSet_Material: function (location, cStore) {
    var me = this;

    var grid = location;
    var store = grid.getStore();

    var arrays = [],
      cnt = cStore.getCount(),
      searchRecord = false,
      searchIndex = 0,
      overapCheck = false,
      overapMaterial = [];
    cStore.each(function (record, index) {
      var isThare = false;

      searchIndex = store.indexOf(me.rRecord);
      for (searchIndex; searchIndex >= 0; searchIndex--) {
        searchRecord = store.getAt(searchIndex);

        if (record.get('MATERIAL_CODE') == me.rRecord.get('CHILD_CODE')) {
          isThare = true;
          overapCheck = true;
          overapMaterial.push(record.get('MATERIAL_NAME'));
          break;
        } else {
          if (
            Number(searchRecord.get('BOM_LEVEL')) <
            Number(me.rRecord.get('BOM_LEVEL'))
          ) {
            if (searchRecord.get('CHILD_CODE') == record.get('MATERIAL_CODE')) {
              isThare = true;
              overapCheck = true;
              overapMaterial.push(record.get('MATERIAL_NAME'));
              break;
            }
          }
        }
      }

      if (isThare) {
        overapCheck = true;
      } else {
        searchRecord = false;
        searchRecord = store.findRecord(
          'KEY_CODE',
          me.rRecord.get('CHILD_CODE') + '/' + record.get('MATERIAL_CODE'),
        );

        if (searchRecord) {
          overapCheck = true;
          overapMaterial.push(record.get('MATERIAL_NAME'));
        } else {
          Ext.Ajax.request({
            url: Ext.manifest.api_url + '/com/CO/WCO500/jvWCO503_01_LIST',
            params: {
              MATERIAL_CODE: record.get('MATERIAL_CODE'),
            },
            async: false,
            success: function (response) {
              var obj = JSON.parse(response.responseText);

              isThare = false;
              if (obj.length > 0) {
                for (var i = 0; i < obj.length; i++) {
                  var record2 = obj[i];

                  if (me.rRecord.get('CHILD_CODE') == record2.CHILD_CODE) {
                    isThare = true;
                    overapCheck = true;
                  }
                }
              }

              if (!isThare) {
                record.set('ITEM_CODE', me.rTopRecord.get('MATERIAL_CODE'));
                record.set('PARENT_CODE', me.rRecord.get('CHILD_CODE'));
                record.set('CHILD_CODE', record.get('MATERIAL_CODE'));
                record.set(
                  'KEY_CODE',
                  me.rRecord.get('CHILD_CODE') +
                    '/' +
                    record.get('MATERIAL_CODE'),
                );
                record.set('COL_SEQ', 0);
                record.set('CHILD_CNT', obj.length);
                record.set(
                  'BOM_LEVEL',
                  Number(me.rRecord.get('BOM_LEVEL')) + 1,
                );
                record.set('NEED_QUNTINITY', 1);
                arrays.push(record.copy(null));

                for (var i = 0; i < obj.length; i++) {
                  var record2 = obj[i];

                  record2.ITEM_CODE = me.rTopRecord.get('MATERIAL_CODE');
                  record2.KEY_CODE =
                    me.rRecord.get('CHILD_CODE') +
                    '/' +
                    record.get('MATERIAL_CODE');
                  //									record2.PARENT_CODE = record.get('MATERIAL_CODE');
                  record2.COL_SEQ = 0;
                  record2.VIEW_SEQ = 0;
                  record2.BOM_LEVEL =
                    Number(record.get('BOM_LEVEL')) + Number(record2.BOM_LEVEL);
                  record2.NEED_QUNTINITY = 1;
                  arrays.push(record2);
                }

                // if (index + 1 == cnt) {
                // 	console.log(index);
                // 	if (me.rRecord.get('OWNER_ITEM_FLAG') == '1') {
                // 		store.add(arrays);
                // 	} else {
                // 		store.insert(me.rSelect+1, arrays);
                // 	}
                // }
              }
            },
            failure: function () {
              Ext.Msg.alert(
                '알림',
                '구성품 정보를 가져오는중에 문제가 발생하였습니다. <br>계속 문제가 발생할 경우 관리자에게 문의하세요.',
              );
              return;
            },
          });
        }
      }
    });

    if (me.rRecord.get('OWNER_ITEM_FLAG') == '1') {
      store.add(arrays);
    } else {
      store.insert(me.rSelect + 1, arrays);
    }

    grid.getView().refresh();

    if (overapCheck) {
      Ext.Msg.alert(
        '알림',
        '중복된 품목<span style="font-weight:bold;">[' +
          overapMaterial +
          ']</span>이 있어서 자동으로 제외되었습니다.',
      );
      return;
    }
  },

  onSelect: function (grid, record, index, eOpts) {
    var me = this;

    me.rSelect = index;
    me.rRecord = record;
  },

  onItemDblClick: function (dv, record, item, index, e) {
    var me = this;

    if (record.get('CHILD_CNT') > 0) {
      me.onSetMove_WCO503(record.copy(null)); // 표준BOM등록으로 이동
    }
  },

  onSetMove_WCO503: function (record) {
    var me = this;

    var tabPanel = Ext.getCmp('ContentPanel');

    onCreateTap('WCO503_VW', ' 표준BOM 등록', '');

    tabPanel.getActiveTab().getController().onSet_Material_View(record);
  },

  onView: function () {
    var me = this;

    if (!me.rTopRecord) {
      Ext.Msg.alert('알림', '제품을 선택하세요.');
      return;
    }

    me.onView_Tree();
    me.onView_Grid();
  },

  onView_Tree: function () {
    var me = this;

    var grid = me.getView().down('#tree_BOM');

    var store = Ext.create('Ext.data.TreeStore', {
      fields: [
        { name: 'INSPECTFLAG', type: 'bool' },
        { name: 'LOT_FLAG', type: 'bool' },
        { name: 'SAFE_INVOICE_CALL_FLAG', type: 'bool' },
        { name: 'NOT_PUR_FLAG', type: 'bool' },
        {
          name: 'NOT_PUR_PLAN_DATE',
          type: 'date',
          dateReadFormat: 'Ymd',
          dateWriteFormat: 'Ymd',
        },
        {
          name: 'NOT_PUR_DATE',
          type: 'date',
          dateReadFormat: 'Ymd',
          dateWriteFormat: 'Ymd',
        },
        {
          name: 'REG_TIME',
          type: 'date',
          dateReadFormat: 'YmdHi',
          dateWriteFormat: 'Ymd',
        },
        { name: 'DELETE_FLAG', type: 'bool' },
        { name: 'VIEW_SEQ', type: 'int' },
        { name: 'BOM_LEVEL', type: 'int' },
        { name: 'NEED_QUNTINITY', type: 'float' },
      ],
      root: {
        MATERIAL_NAME: me.rTopRecord.get('MATERIAL_NAME'),
        MATERIAL_FLAG_NAME: me.rTopRecord.get('MATERIAL_FLAG_NAME'),
        MATERIAL_SPEC: me.rTopRecord.get('MATERIAL_SPEC'),
        MANUFACTORY: me.rTopRecord.get('MANUFACTORY'),
        PART_NO: me.rTopRecord.get('PART_NO'),
        NEED_QUNTINITY: me.rTopRecord.get('NEED_QUANTINITY')
          ? me.rTopRecord.get('NEED_QUANTINITY')
          : 1,
        BIGO: me.rTopRecord.get('BIGO'),
        LEAD_TIME: me.rTopRecord.get('LEAD_TIME'),
        SAFE_INVOICE: me.rTopRecord.get('SAFE_INVOICE'),
        INSPECTFLAG: me.rTopRecord.get('INSPECTFLAG'),
        NOT_PUR_PLAN_DATE: me.rTopRecord.get('NOT_PUR_PLAN_DATE'),
        REG_MAN_NAME: me.rTopRecord.get('REG_MAN_NAME'),
        REG_TIME: me.rTopRecord.get('REG_TIME'),
        DELETE_FLAG: me.rTopRecord.get('DELETE_FLAG'),
        OWNER_ITEM_FLAG: '1',
        expanded: false,
      },
      proxy: {
        type: 'ajax',
        api: {
          create: Ext.manifest.api_url + '/com/CO/WCO500/jvWCO503_01_IUD',
          read: Ext.manifest.api_url + '/com/CO/WCO500/jvWCO503_02_LIST',
          update: Ext.manifest.api_url + '/com/CO/WCO500/jvWCO503_01_IUD',
          destroy: Ext.manifest.api_url + '/com/CO/WCO500/jvWCO503_01_IUD',
        },
        reader: {
          type: 'json',
          rootProperty: 'children',
        },
        writer: {
          type: 'json',
          writeAllFields: true,
          encode: true,
          rootProperty: 'data',
        },
        listeners: {
          exception: function (proxy, response, operation) {
            var obj = Ext.JSON.decode(response.responseText);
            Ext.MessageBox.show({
              title: '에러',
              msg: obj.message,
              icon: Ext.MessageBox.ERROR,
              buttons: Ext.Msg.OK,
            });
          },
        },
      },
    });

    grid.setStore(store);

    store.load({
      params: {
        MATERIAL_CODE: me.rTopRecord.get('MATERIAL_CODE'),
      },
      callback: function (records, op, success) {
        if (success) {
          grid.getRootNode().expand(true);
        }
      },
    });
  },

  onView_Grid: function () {
    var me = this;

    var grid = me.getView().down('#grid_BOM');
    var store = me.getViewModel().getStore('gridStore_BOM');

    store.load({
      params: {
        MATERIAL_CODE: me.rTopRecord.get('MATERIAL_CODE'),
      },
      callback: function (records, op, success) {
        if (success) {
          me.rTopRecord.set(
            'KEY_CODE',
            me.rTopRecord.get('MATERIAL_CODE') +
              '/' +
              me.rTopRecord.get('MATERIAL_CODE'),
          );
          me.rTopRecord.set('ITEM_CODE', me.rTopRecord.get('MATERIAL_CODE'));
          me.rTopRecord.set('COL_SEQ', 0);
          me.rTopRecord.set('PARENT_CODE', me.rTopRecord.get('MATERIAL_CODE'));
          me.rTopRecord.set('CHILD_CODE', me.rTopRecord.get('MATERIAL_CODE'));
          me.rTopRecord.set('OWNER_ITEM_FLAG', '1');
          me.rTopRecord.set('BOM_LEVEL', 0);
          me.rTopRecord.set('CHILD_CNT', 0);
          me.rTopRecord.set('DELETE_FLAG', false);
          me.rTopRecord.set('NEED_QUNTINITY', 1);

          store.insert(0, me.rTopRecord);

          store.commitChanges();

          // grid.getView().refresh();
        }
      },
    });
  },

  onReg: function () {
    var me = this;

    var grid = me.getView().down('#grid_BOM');
    var store = grid.getStore();

    var modifiedRecords = store.getModifiedRecords(); //수정여부 확인
    var removedRecords = store.getRemovedRecords(); //삭제여부 확인
    if (modifiedRecords.length == 0 && removedRecords.length == 0) {
      Ext.Msg.alert('알림', '변경된 내역이 없습니다.');
      return;
    }

    for (var i = 0; i < store.getCount(); i++) {
      var record = store.getAt(i);

      if (i > 0) {
        record.set('VIEW_SEQ', i);
      }
      //			record.set('VIEW_SEQ', i+1);

      if (record.dirty) {
        record.set('OPMAN_CODE', gUserId);
        record.set('IUD', 'IU');
      }
    }

    store.sync({
      success: function () {
        Ext.Msg.alert('알림', '저장 하였습니다.');
        store.reload();
      },
      callback: function () {},
    });
  },

  onChange: function (field) {
    var me = this;

    var fValue = field.getValue();

    switch (field.itemId) {
      case 'tf_Search2': {
        // 통합검색2
        if (fValue == '') {
          field.getTrigger('clear').hide();
        } else if (fValue && fValue !== lastFilterValue) {
          field.getTrigger('clear')[fValue.length > 0 ? 'show' : 'hide']();
        }

        var grid = me.getView().down('#grid_BOM');
        grid.getView().refresh();
        break;
      }
      case 'tf_Search3': {
        // 통합검색2
        if (fValue == '') {
          field.getTrigger('clear').hide();
        } else if (fValue && fValue !== lastFilterValue) {
          field.getTrigger('clear')[fValue.length > 0 ? 'show' : 'hide']();
        }

        var grid = me.getView().down('#tree_BOM');
        grid.getView().refresh();
        break;
      }
    }
  },

  onRenderer_Search: function (value, meta, record) {
    var me = this;

    var searchString = me.getView().down('#tf_Search2').getValue();

    if (searchString.length > 0) {
      if (record.get('CHILD_CNT') > 0) {
        meta.tdStyle = 'font-weight:bold;';
      }
      return me.strMarkRedPlus(searchString, value);
    }

    if (record.get('CHILD_CNT') > 0) {
      meta.tdStyle = 'font-weight:bold;';
    }
    return value;
  },

  onRenderer_Search2: function (value, meta, record) {
    var me = this;

    var searchString = me.getView().down('#tf_Search3').getValue();

    if (searchString.length > 0) {
      if (record.get('CHILD_CNT') > 0) {
        meta.tdStyle = 'font-weight:bold;';
      }
      return me.strMarkRedPlus(searchString, value);
    }

    if (record.get('CHILD_CNT') > 0) {
      meta.tdStyle = 'font-weight:bold;';
    }
    return value;
  },

  strMarkRedPlus: function (search, subject) {
    if (!search) {
      return subject;
    }
    // 정규표현식 특수문자 이스케이프
    var escapedSearch = search.replace(/[-\/\\^$*+?()|[\]{}]/g, '\\$&');
    return subject.replace(
      new RegExp('(' + escapedSearch + ')', 'gi'),
      "<span style='color:red;'><b>$1</b></span>",
    );
  },

  onClearTriggerClick: function (field) {
    var me = this;

    field.setValue('');
  },
});
