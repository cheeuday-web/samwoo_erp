Ext.define('iPlusERP.controller.CO.WCO500.WCO504_CT', {
  extend: 'Ext.app.ViewController',

  alias: 'controller.WCO504_CT',

  rSelect: 0,
  rSelectMaterial: '',
  rTopRecord: false,
  rRecord: false,
  rBomRecord: false,

  init: function () {
    this.control({
      WCO504_VW: {},
      'WCO504_VW grid': {
        select: this.onSelect,
        itemdblclick: this.onItemDblClick,
      },
      'WCO504_VW treepanel': {
        select: this.onSelect,
        itemdblclick: this.onItemDblClick,
      },
      'WCO504_VW #tf_Search': {
        change: this.onChange,
      },
      'WCO504_VW #tf_Search2': {
        change: this.onChange,
      },
      'WCO504_VW #tf_Search3': {
        change: this.onChange,
      },
      'WCO504_VW fieldset textfield': {
        keydown: this.onKeyDown,
      },
      'WCO504_VW fieldset combo': {
        change: this.onChange,
      },
      'WCO504_VW button': {
        click: this.onBtn_Click,
      },
    });

    this.onSetCombo01(); // 계정
    this.onSetCombo02(); // 대분류

    //		onSetCommonCombo(this, 'storeCombo_05', '125'); // 사용구분
    //		onSetCommonCombo(this, 'cboStore_SearchGubun', '128'); // 조회구분
  },

  onSetCombo01: function () {
    var me = this;

    var store = this.getViewModel().getStore('storeCombo_01');
    store.load({
      params: {
        TAC_CODE: 'A0403',
        DR_CR_FLAG: '0',
      },
      callback: function (records, op, success) {
        if (success) {
        }
      },
    });
  },

  onSetCombo02: function () {
    var me = this;

    var store = this.getViewModel().getStore('storeCombo_02');
    store.load({
      callback: function (records, op, success) {
        if (success) {
        }
      },
    });
  },

  onSetCombo03: function (ITEM_KIND1) {
    var me = this;

    var store = this.getViewModel().getStore('storeCombo_03');
    store.load({
      params: {
        ITEM_KIND1: ITEM_KIND1,
      },
      callback: function (records, op, success) {
        if (success) {
        }
      },
    });
  },

  onSetCombo04: function (ITEM_KIND1, ITEM_KIND2) {
    var me = this;

    var store = this.getViewModel().getStore('storeCombo_04');
    store.load({
      params: {
        ITEM_KIND1: ITEM_KIND1,
        ITEM_KIND2: ITEM_KIND2,
      },
      callback: function (records, op, success) {
        if (success) {
        }
      },
    });
  },

  onBtn_Click: function (btn) {
    var me = this;

    switch (btn.itemId) {
      case 'btn_Apply':
      case 'btn_Apply2':
      case 'btn_Apply3':
      case 'btn_Apply4': {
        me.onBtn_Menu_Click(btn); // 날짜 적용
        break;
      }
      case 'btn_Search': {
        me.onView_SearchField(btn); // 검색어로 조회
        break;
      }
      case 'btn_SearchReset': {
        me.onReset_SearchField(btn); // 검색어 초기화
        break;
      }
      case 'btn_OptionApply': {
        me.onView_OptionField(btn); // 선택사항 적용
        break;
      }
      case 'btn_OptionReset': {
        me.onReset_OptionField(btn); // 선택사항 초기화
        break;
      }
      case 'btn_OptionApply2': {
        me.onView_OptionField2(btn); // 선택사항 적용
        break;
      }
      case 'btn_OptionReset2': {
        me.onReset_OptionField2(btn); // 선택사항 초기화
        break;
      }
      case 'btn_Move_WCO503_VW': {
        // 제품마스터 바로가기
        me.onBtn_Move_WCO503_VW(btn);
        break;
      }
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

  onBtn_Move_WCO503_VW: function (btn) {
    var me = this;

    var dataview = me.getView().down('#grid_Material');
    var sm = dataview.getSelectionModel().getSelection()[0];

    if (!sm) {
      Ext.Msg.alert('알림', '품목을 선택하세요.');
      return;
    }

    me.onSetMove_WCO503(sm, '1'); // 표준BOM등록으로 이동
  },

  onBtn_Move_WCO505_VW: function (btn) {
    var me = this;

    if (!me.rBomRecord) {
      Ext.Msg.alert('알림', 'BOM구성품을 선택하세요.');
      return;
    }

    me.onSetMove_WCO505(me.rBomRecord); // 표준BOM등록으로 이동
  },

  onKeyDown: function (textfield, event, options) {
    var me = this;

    if (event.getKey() == event.ENTER) {
      this.onView();
    }
  },

  onView: function () {
    var me = this;

    var grid = this.getView().down('#grid_Material');
    var store = this.getViewModel().getStore('gridStore_Material');
    store.load({
      params: {
        MATERIAL_FLAG: me.getView().down('#combo_01').getValue(),
        MATERIAL_CODE: '',
        MATERIAL_NAME: me.getView().down('#tf_Search').getValue(),
        MATERIAL_SPEC: '',
        ITEM_KIND1: me.getView().down('#combo_02').getValue()
          ? me.getView().down('#combo_02').getValue()
          : '',
        ITEM_KIND2: me.getView().down('#combo_03').getValue()
          ? me.getView().down('#combo_03').getValue()
          : '',
        ITEM_KIND3: me.getView().down('#combo_04').getValue()
          ? me.getView().down('#combo_04').getValue()
          : '',
        USE_FLAG: me.getView().down('#combo_05').getValue()
          ? me.getView().down('#combo_05').getValue()
          : '',
        SEARCH_GUBUN: me.getView().down('#cbo_SearchGubun').getValue()
          ? me.getView().down('#cbo_SearchGubun').getValue()
          : '0',
      },
      callback: function (records, op, success) {
        if (success) {
          if (records.length == 0) {
            me.rRecord = false;
            me.rBomRecord = false;
            me.getView().down('#tree_BOM').getStore().removeAll();
            me.getView().down('#grid_BOM').getStore().removeAll();
            return;
          }
          store.sorters.clear();

          var record = store.findRecord(
            'MATERIAL_CODE',
            me.rRecord ? me.rRecord.get('MATERIAL_CODE') : '',
          );
          if (record) {
            me.rSelect = store.indexOf(record);
          } else {
            me.rSelect = 0;
          }

          grid.getView().refresh();
          grid.view.bufferedRenderer.scrollTo(me.rSelect, false);
          grid.getView().focusRow(me.rSelect);
          grid.getSelectionModel().select(me.rSelect);
        }
      },
    });
  },
  onView_Grid2: function () {
    var me = this;

    var grid = me.getView().down('#grid_BOM2');
    var store = me.getViewModel().getStore('gridStore_BOM_Tap2');
    store.load({
      params: {
        MATERIAL_CODE: me.rTopRecord.get('MATERIAL_CODE'),
        DATE: '',
      },
      callback: function (records, op, success) {
        if (success) {
          console.log('success');
        }
      },
    });
  },

  onExcel: function () {
    var me = this;

    var gridBOM = me.getView().down('#grid_BOM');
    var storeBOM = gridBOM.getStore();

    var gridMaterial = me.getView().down('#grid_Material');
    var sm = gridMaterial.getSelectionModel().getSelection()[0];
    var materialCode = sm.get('MATERIAL_CODE');
    var materialName = sm.get('MATERIAL_NAME');

    if (storeBOM.getCount() > 0) {
      gridBOM.saveDocumentAs({
        type: 'xlsx',
        title: '[' + materialCode + ']' + ' ' + materialName,
        fileName: '[' + materialCode + ']' + ' ' + materialName + '.xlsx',
        includeSummary: true,
      });
    }
  },
  onbeforedocumentsave: function (grid, params, eOpts) {
    var me = this;

    var column = grid.columnManager.getHeaderByDataIndex('ITEM_GROUP_FLAG2');
    column.setHidden(false);
  },
  ondocumentsave: function (grid, params, eOpts) {
    var me = this;

    var column = grid.columnManager.getHeaderByDataIndex('ITEM_GROUP_FLAG2');
    column.setHidden(true);
  },
  onChange: function (field) {
    var me = this;

    var fValue = field.getValue();

    switch (field.itemId) {
      case 'combo_02': {
        // 대분류
        me.getView().down('#combo_03').setValue(null);
        me.getView().down('#combo_04').setValue(null);
        me.onSetCombo03(field.getValue());
        break;
      }
      case 'combo_03': {
        // 중분류
        me.getView().down('#combo_04').setValue(null);
        me.onSetCombo04(
          me.getView().down('#combo_02').getValue(),
          field.getValue(),
        );
        break;
      }
      case 'tf_Search': {
        // 통합검색1
        break;
      }
      case 'tf_Search2': {
        // 통합검색2
        var grid = me.getView().down('#grid_BOM');
        grid.getView().refresh();
        break;
      }
      case 'tf_Search3': {
        // 통합검색2
        var grid = me.getView().down('#tree_BOM');
        grid.getView().refresh();
        break;
      }
      case 'combo_01': // 품목계정
      case 'combo_04': // 소분류
      case 'combo_05': {
        // 사용구분
        // field.getTrigger('clear')[(field.getValue()) ? 'show' : 'hide']();
        break;
      }
    }
  },

  onSetMove_WCO503: function (record, gubun) {
    var me = this;

    var tabPanel = Ext.getCmp('ContentPanel');
    onCreateTap(
      gubun == '1' ? 'WCO503_VW' : 'WCO503_VIEW01',
      gubun == '1' ? '표준BOM 등록' : '표준BOM 보기',
    );
    tabPanel.getActiveTab().getController().onSet_Material_View(record);
  },

  onSetMove_WCO505: function (record) {
    var me = this;

    var tabPanel = Ext.getCmp('ContentPanel');
    onCreateTapMove('WCO505_VW', ' 표준BOM 역전개', 'A0330', 'A0333');
    tabPanel.getActiveTab().getController().onSet_Material_View(record);
  },

  onClearTriggerClick: function (field) {
    var me = this;

    field.setValue('');
  },

  onRenderer_FLOWINOUT: function (value, meta, record) {
    var me = this;

    var store = this.getViewModel().getStore('storeCombo_17');
    if (value) {
      var record = store.findRecord('CODE_ID', value);
      if (record) {
        return record.get('CODE_NAME');
      }
    }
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
            disabled: record.get('OWNER_ITEM_FLAG') == '1' ? true : false,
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
          win.getController().pParam1 = 'A';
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
        break;
      }
    }
  },

  onSet_Material_Single: function (location, record) {
    var me = this;

    me.rTopRecord = record;

    var form = location.getForm();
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
      overapCheck = false;
    cStore.each(function (record, index) {
      var isThare = false;

      searchIndex = store.indexOf(me.rRecord);
      for (searchIndex; searchIndex >= 0; searchIndex--) {
        searchRecord = store.getAt(searchIndex);

        if (record.get('MATERIAL_CODE') == me.rRecord.get('CHILD_CODE')) {
          isThare = true;
          overapCheck = true;
          break;
        } else {
          if (
            Number(searchRecord.get('BOM_LEVEL')) <
            Number(me.rRecord.get('BOM_LEVEL'))
          ) {
            if (searchRecord.get('CHILD_CODE') == record.get('MATERIAL_CODE')) {
              isThare = true;
              overapCheck = true;
              break;
            }
          }
        }
      }

      if (isThare) {
        overapCheck = true;
      }

      if (!isThare) {
        searchRecord = false;
        searchRecord = store.findRecord(
          'KEY_CODE',
          me.rRecord.get('CHILD_CODE') + '/' + record.get('MATERIAL_CODE'),
        );

        if (searchRecord) {
          overapCheck = true;
        }

        if (!searchRecord) {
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
                record.set('COL_SEQ', 0);
                record.set(
                  'BOM_LEVEL',
                  Number(me.rRecord.get('BOM_LEVEL')) + 1,
                );
                record.set('NEED_QUNTINITY', 1);
                arrays.push(record);

                for (var i = 0; i < obj.length; i++) {
                  var record2 = obj[i];

                  record2.ITEM_CODE = me.rTopRecord.get('MATERIAL_CODE');
                  //									record2.PARENT_CODE = record.get('MATERIAL_CODE');
                  record2.COL_SEQ = 0;
                  record2.VIEW_SEQ = 0;
                  record2.BOM_LEVEL =
                    Number(record.get('BOM_LEVEL')) + Number(record2.BOM_LEVEL);
                  record2.NEED_QUNTINITY = 1;
                  arrays.push(record2);
                }

                if (index + 1 == cnt) {
                  if (me.rRecord.get('OWNER_ITEM_FLAG') == '1') {
                    store.add(arrays);
                  } else {
                    store.insert(me.rSelect + 1, arrays);
                  }
                }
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

    if (overapCheck) {
      Ext.Msg.alert('알림', '중복된 품목이 있어서 자동으로 제외되었습니다.');
      return;
    }
  },

  onSelect: function (view, record, index, eOpts) {
    var me = this;

    if (view.view.ownerGrid.itemId == 'grid_Material') {
      me.rSelect = index;
      me.rTopRecord = record.copy(null);
      me.rRecord = record;

      me.onView_Tree();
      me.onView_Grid();
      me.onView_Grid2();
    } else {
      me.rBomRecord = record;
    }
  },

  onItemDblClick: function (dv, record, item, index, e) {
    var me = this;

    if (dv.ownerGrid.itemId != 'grid_Material') {
      if (record.get('CHILD_CNT') > 0) {
        me.onSetMove_WCO503(record.copy(null)); // 표준BOM등록으로 이동
      }
    }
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
        CHILD_CODE: me.rTopRecord.get('MATERIAL_CODE'),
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
          me.rTopRecord.set('DELETE_FLAG', false);
          me.rTopRecord.set('NEED_QUNTINITY', 1);

          store.insert(0, me.rTopRecord);

          store.commitChanges();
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

  onBtn_Menu_Click: function (menu) {
    var me = this;

    var btn = menu.up('button');

    if (btn.itemId == 'btn_SearchDate01') {
      me.onSet_BtnText(btn, '발주일', menu);
    }
  },

  onSet_BtnText: function (btn, defaultText, menu) {
    var me = this;

    var settingDate = getServerDateSync(),
      fromDate = getServerDateSync(),
      toDate = getServerDateSync(),
      gubun = menu.gubun;

    if (gubun == '00') {
      settingText = defaultText;
      fromDate.setMonth(fromDate.getMonth() - 1);

      me.getView()
        .down('#' + btn.dfLink + '_FromDate')
        .setValue(fromDate);
      me.getView()
        .down('#' + btn.dfLink + '_ToDate')
        .setValue(toDate);
    } else {
      if (gubun == '01') {
        fromDate.setDate(fromDate.getDate() - 1);
      } else if (gubun == '02') {
        fromDate.setDate(fromDate.getDate() - 7);
      } else if (gubun == '03') {
        fromDate.setMonth(fromDate.getMonth() - 1);
      } else if (gubun == '04') {
        fromDate.setFullYear(fromDate.getFullYear() - 1);
      } else if (gubun == '05') {
        fromDate = me
          .getView()
          .down('#' + btn.dfLink + '_FromDate')
          .getValue();
        toDate = me
          .getView()
          .down('#' + btn.dfLink + '_ToDate')
          .getValue();
        menu.ownerCt.hide();
      }

      me.getView()
        .down('#' + btn.dfLink + '_FromDate')
        .setValue(fromDate);
      me.getView()
        .down('#' + btn.dfLink + '_ToDate')
        .setValue(toDate);

      fromDate = me
        .getView()
        .down('#' + btn.dfLink + '_FromDate')
        .getValue();
      toDate = me
        .getView()
        .down('#' + btn.dfLink + '_ToDate')
        .getValue();

      settingText =
        defaultText +
        ' ' +
        Ext.util.Format.date(fromDate, 'Y/m/d') +
        '~' +
        Ext.util.Format.date(toDate, 'Y/m/d');
    }

    btn.setText(settingText);

    me.onView();
  },

  onView_SearchField: function (btn) {
    var me = this;

    const menu = btn.up('toolbar').ownerCt;
    let isThere = false;
    Ext.each(menu.items.items, function (field) {
      if (
        field.xtype == 'textfield' ||
        field.xtype == 'combo' ||
        field.xtype == 'combobox' ||
        field.xtype == 'tagfield'
      ) {
        if (field.getValue()) {
          isThere = true;
        }
      }
    });

    btn
      .up('button')
      .setText(
        isThere ? replaceLocale('검색어 설정됨') : replaceLocale('검색어'),
      );

    menu.hide();
    me.onView();
  },

  onReset_SearchField: function (btn) {
    var me = this;

    const menu = btn.up('toolbar').ownerCt;
    Ext.each(menu.items.items, function (field) {
      if (
        field.xtype == 'textfield' ||
        field.xtype == 'combo' ||
        field.xtype == 'combobox' ||
        field.xtype == 'tagfield'
      ) {
        field.setValue(field.originalValue);
      }
    });

    btn.up('button').setText(replaceLocale('검색어'));
  },

  onView_OptionField: function (btn) {
    var me = this;

    const menu = btn.up('toolbar').ownerCt;
    let isThere = false;
    Ext.each(menu.items.items, function (field) {
      if (
        field.xtype == 'textfield' ||
        field.xtype == 'combo' ||
        field.xtype == 'combobox' ||
        field.xtype == 'tagfield'
      ) {
        if (field.getValue()) {
          isThere = true;
        }
      }
    });

    btn
      .up('button')
      .setText(
        isThere ? replaceLocale('선택사항 설정됨') : replaceLocale('선택사항'),
      );

    menu.hide();
    me.onView();
  },

  onReset_OptionField: function (btn) {
    var me = this;

    const menu = btn.up('toolbar').ownerCt;
    Ext.each(menu.items.items, function (field) {
      if (
        field.xtype == 'textfield' ||
        field.xtype == 'combo' ||
        field.xtype == 'combobox' ||
        field.xtype == 'tagfield'
      ) {
        field.setValue(field.originalValue);
      }
    });

    btn.up('button').setText(replaceLocale('선택사항'));
  },

  onMenu_Show: function (menu, item) {
    var me = this;

    var btn = menu.up('button');
    if (btn && !btn.ytype) {
      return;
    }

    me.rClickField = false;
  },

  onMenu_Click: function (menu, item) {
    var me = this;

    var btn = menu.up('button');
    if (btn && !btn.ytype) {
      return;
    }

    if (item && (item.xtype == 'textfield' || item.xtype == 'datefield')) {
      me.rClickField = item;
      me.rClickField.focus(true);
    }
  },

  onFocusEnter: function (field) {
    var me = this;

    var btn = field.up('button');
    if (btn && !btn.ytype) {
      return;
    }

    if (me.rClickField) {
      me.rClickField.focus();
      return;
    }
  },
});
