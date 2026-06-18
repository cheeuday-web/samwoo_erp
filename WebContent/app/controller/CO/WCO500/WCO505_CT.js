Ext.define('iPlusERP.controller.CO.WCO500.WCO505_CT', {
  extend: 'Ext.app.ViewController',

  alias: 'controller.WCO505_CT',

  rSelect: 0,
  rTopRecord: false,
  rRecord: false,
  rTargetRecord: false,
  rBomRecord: false,
  rSourceBomItems: null,

  init: function () {
    this.control({
      WCO505_VW: {},
      'WCO505_VW grid': {
        select: this.onSelect,
        itemdblclick: this.onItemDblClick,
      },
      'WCO505_VW treepanel': {
        select: this.onSelect,
        itemdblclick: this.onItemDblClick,
      },
      'WCO505_VW #tf_Search1': {
        change: this.onChange,
      },
      'WCO505_VW #tf_Search2': {
        change: this.onChange,
      },
      'WCO505_VW #tf_Search3': {
        change: this.onChange,
      },
      'WCO505_VW fieldset textfield': {
        keydown: this.onKeyDown,
      },
      'WCO505_VW fieldset combo': {
        change: this.onChange,
      },
      'WCO505_VW button': {
        click: this.onBtn_Click,
      },
    });
  },

  // 역전개 편집 가능 여부를 판단하는 renderer
  onRenderer_EditableCell: function (value, meta, record) {
    var me = this;

    // 역전개 품목코드 가져오기
    var selectedCode = me.getView().down('#tf_Material_code').getValue();

    if (!selectedCode) {
      // 선택된 품목이 없으면 기본 렌더링
      return value;
    }

    var currentParentCode = record.get('PARENT_CODE');
    var currentChildCode = record.get('CHILD_CODE');

    // 역전개 품목 자체는 편집 가능 (회색 표시 안 함)
    if (currentChildCode === selectedCode) {
      return value;
    }

    // 직접 하위 구성품인지 확인
    if (currentParentCode === selectedCode) {
      // 편집 가능 - 기본 배경색
      return value;
    }

    // 더 깊은 하위 구성품인지 확인 (상위로 추적)
    var grid = me.getView().down('#grid_BOM');
    if (!grid) {
      meta.tdStyle = 'background-color:#eee;';
      return value;
    }

    var store = grid.getStore();
    if (!store) {
      meta.tdStyle = 'background-color:#eee;';
      return value;
    }

    var allRecords = store.getData().items;
    var traceParent = currentParentCode;
    var depth = 0;

    // 최대 20단계까지 상위로 추적
    while (traceParent && depth < 20) {
      if (traceParent === selectedCode) {
        // 하위 구성품 - 편집 가능
        return value;
      }

      var foundParent = null;
      for (var i = 0; i < allRecords.length; i++) {
        if (allRecords[i].get('CHILD_CODE') === traceParent) {
          foundParent = allRecords[i].get('PARENT_CODE');
          break;
        }
      }

      traceParent = foundParent;
      depth++;
    }

    // 하위 구성품이 아님 - 편집 불가 (회색 배경)
    meta.tdStyle = 'background-color:#eee;';
    return value;
  },

  // 편집 가능 여부를 판단하는 beforeedit 핸들러
  onBeforeEdit_Grid: function (editor, context) {
    return false;
  },

  onBtn_Click: function (btn) {
    var me = this;

    switch (btn.itemId) {
      case 'btn_Move_WCO503_VW': {
        me.onBtn_Move_WCO503_VW(btn);
        break;
      }
      case 'btn_AllSave': {
        me.onBtn_AllSave(btn);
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
        me.onBtn_ViewTree(btn);
        break;
      }
    }
  },

  onBtn_AllSave: function (btn) {
    var me = this;

    var sourceRecord = me.rTopRecord;
    if (!sourceRecord) {
      Ext.Msg.alert('알림', '기준 구성품을 지정하세요.');
      return;
    }

    var sourceMaterialCode = sourceRecord.get('MATERIAL_CODE');
    if (!sourceMaterialCode) {
      Ext.Msg.alert('알림', '기준 구성품 코드가 없습니다.');
      return;
    }

    var targetCodes = [];
    me.getViewModel()
      .getStore('gridStore_Material')
      .each(function (record) {
        if (record.get('CHECK_FLAG') === true) {
          targetCodes.push(record.get('MATERIAL_CODE'));
        }
      });

    targetCodes = Ext.Array.unique(targetCodes);
    targetCodes = Ext.Array.filter(targetCodes, function (code) {
      return code && code !== sourceMaterialCode;
    });

    if (targetCodes.length === 0) {
      Ext.Msg.alert('알림', '반영할 BOM을 선택하세요.');
      return;
    }

    Ext.MessageBox.show({
      title: '알림',
      msg: '선택한 BOM에 기준 구성품의 최신 하위구성을 일괄 반영하시겠습니까?<br>기존 하위구성은 최신 기준으로 교체됩니다.',
      buttons: Ext.Msg.YESNO,
      icon: Ext.MessageBox.INFO,
      fn: function (btn) {
        if (btn == 'yes') {
          me.getView().getEl().mask(replaceLocale('데이터 저장중..'));

          Ext.Ajax.setTimeout(1200000);

          Ext.Ajax.request({
            url: Ext.manifest.api_url + '/com/CO/WCO500/jvWCO505_AllSave',
            method: 'POST',
            timeout: 1200000, // 20분
            params: {
              SOURCE_MATERIAL_CODE: sourceMaterialCode,
              OPMAN_CODE: gUserId,
              TARGET_DATA: Ext.encode(targetCodes),
            },
            success: function (response) {
              var obj = JSON.parse(response.responseText);
              if (obj.success === 'true' || obj.success === true) {
                Ext.Msg.alert(
                  '알림',
                  obj.message || '최신 BOM구성 반영이 완료되었습니다.',
                  function () {
                    me.onView();
                  },
                );
              } else {
                Ext.Msg.alert(
                  '알림',
                  obj.message || '일괄 반영 중 문제가 발생하였습니다.',
                );
              }
            },
            failure: function (response) {
              Ext.Msg.alert(
                '알림',
                '서버와의 통신 중 문제가 발생하였습니다. <br>계속 문제가 발생할 경우 관리자에게 문의하세요.',
              );
            },
            callback: function () {
              me.getView().getEl().unmask();

              Ext.Ajax.setTimeout(60000);
            },
          });
        }
      },
    });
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

    if (!me.rTargetRecord) {
      Ext.Msg.alert('알림', '품목을 선택하세요.');
      return;
    }

    me.onSetMove_WCO503(me.rTargetRecord, '1'); // 표준BOM등록으로 이동
  },

  onBtn_Move_WCO505_VW: function (btn) {
    var me = this;

    if (!me.rBomRecord) {
      Ext.Msg.alert('알림', 'BOM구성품을 선택하세요.');
      return;
    }

    me.onSetMove_WCO505(me.rBomRecord); // 역전개로 이동
  },

  onKeyDown: function (textfield, event, options) {
    var me = this;

    if (event.getKey() == event.ENTER) {
      this.onView();
    }
  },

  onView: function () {
    var me = this;

    if (!me.rTopRecord) {
      Ext.Msg.alert('알림', '품목을 선택하세요.');
      return;
    }

    var grid = this.getView().down('#grid_Material');
    var store = this.getViewModel().getStore('gridStore_Material');
    store.load({
      params: {
        MATERIAL_CODE: me.rTopRecord.get('MATERIAL_CODE'),
      },
      callback: function (records, op, success) {
        if (success) {
          if (records.length == 0) {
            me.rTargetRecord = false;
            me.rBomRecord = false;
            me.onClearBomPreview();
            return;
          }

          Ext.Array.each(records, function (record) {
            record.set('CHECK_FLAG', false);
          });

          store.sorters.clear();

          var record = store.findRecord(
            'MATERIAL_CODE',
            me.rTargetRecord ? me.rTargetRecord.get('MATERIAL_CODE') : '',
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
          me.onRefreshBomPreview();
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
        MATERIAL_CODE: me.rRecord.get('MATERIAL_CODE'),
        DATE: '',
      },
      callback: function (records, op, success) {
        if (success) {
        }
      },
    });
  },

  onExcel: function () {
    var me = this;

    var grid = me.getView().down('grid');
    var store = grid.getStore();

    if (store.getCount() > 0) {
      grid.saveDocumentAs({
        type: 'xlsx',
        title: '제품현황',
        fileName: '제품현황.xlsx',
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
      case 'tf_Search1': {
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
    onCreateTap('WCO505_VW', ' 표준BOM 역전개');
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
        }
      },
    });
  },

  onSearchMaterial: function (field) {
    var me = this;

    const win = Ext.create('iPlusERP.view.common.window.AddMaterial');
    win.getController().pCtrl = me;
    win.getController().pLocation = field;
    win.getController().pSingleFlag = true;
    win.getController().pParam1 = '';
    win.show();
  },

  onSetSingleMaterial: function (location, record) {
    var me = this;

    me.onSet_Material_View(record);
  },

  onSet_Material_View: function (record) {
    var me = this;

    me.rTopRecord = record;
    me.rTargetRecord = false;
    me.rBomRecord = false;
    me.rSourceBomItems = null;

    var form = me.getView().down('#form_BOM').getForm();
    form.loadRecord(record);

    me.onView();

    me.getView().down('#tf_Search2').setValue(record.get('MATERIAL_CODE'));
    me.getView().down('#tf_Search3').setValue(record.get('MATERIAL_CODE'));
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
      me.rTargetRecord = record.copy(null);
      me.rBomRecord = false;
      me.onRefreshBomPreview();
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
    var tree = this.getView().down('#tree_BOM');
    if (tree.getRootNode()) {
      tree.getRootNode().expand(true);
    }
    tree.getView().refresh();
  },

  onView_Grid: function () {
    this.getView().down('#grid_BOM').getView().refresh();
  },

  onClearBomPreview: function () {
    var me = this;

    me.getViewModel().getStore('gridStore_BOM').removeAll();
    me.getViewModel().getStore('treeStore_BOM').setRoot({
      expanded: false,
      children: [],
    });

    if (me.getView().down('#grid_BOM').getView()) {
      me.getView().down('#grid_BOM').getView().refresh();
    }
    if (me.getView().down('#tree_BOM').getView()) {
      me.getView().down('#tree_BOM').getView().refresh();
    }
  },

  onRefreshBomPreview: function () {
    var me = this;
    var sourceRecord = me.rTopRecord;
    var targetRecord = me.rTargetRecord;

    if (!sourceRecord || !targetRecord) {
      me.onClearBomPreview();
      return;
    }

    me.getView().getEl().mask(replaceLocale('비교 미리보기 생성중..'));

    me.onLoadSourceBomItems(function (sourceBomItems, success) {
      if (!success) {
        me.getView().getEl().unmask();
        return;
      }

      me.onLoadBomItems(
        targetRecord.get('MATERIAL_CODE'),
        function (targetBomItems, targetSuccess) {
          if (!targetSuccess) {
            me.getView().getEl().unmask();
            return;
          }

          var previewRoot = me.onBuildBomPreviewRoot(
            targetRecord,
            targetBomItems,
            sourceBomItems,
            sourceRecord.get('MATERIAL_CODE'),
          );

          me.onApplyBomPreview(previewRoot, targetRecord.get('MATERIAL_CODE'));
          me.getView().getEl().unmask();
        },
      );
    });
  },

  onLoadSourceBomItems: function (callback) {
    var me = this;

    if (me.rSourceBomItems) {
      callback(me.rSourceBomItems, true);
      return;
    }

    me.onLoadBomItems(
      me.rTopRecord.get('MATERIAL_CODE'),
      function (records, success) {
        if (success) {
          me.rSourceBomItems = records;
        }
        callback(records, success);
      },
    );
  },

  onLoadBomItems: function (materialCode, callback) {
    Ext.Ajax.request({
      url: Ext.manifest.api_url + '/com/CO/WCO500/jvWCO503_01_LIST',
      method: 'GET',
      params: {
        MATERIAL_CODE: materialCode,
      },
      success: function (response) {
        var obj = JSON.parse(response.responseText);
        callback(obj.data ? obj.data : obj, true);
      },
      failure: function () {
        Ext.Msg.alert(
          '알림',
          'BOM 비교 데이터를 가져오는 중 문제가 발생하였습니다. <br>계속 문제가 발생할 경우 관리자에게 문의하세요.',
        );
        callback([], false);
      },
    });
  },

  onBuildBomPreviewRoot: function (
    targetRecord,
    targetBomItems,
    sourceBomItems,
    sourceMaterialCode,
  ) {
    var me = this;
    var targetRoot = me.onCreateBomTree(
      me.onCreateRootBomData(targetRecord),
      targetBomItems,
    );
    var sourceRoot = me.onCreateBomTree(
      {
        CHILD_CODE: sourceMaterialCode,
        MATERIAL_NAME: me.rTopRecord.get('MATERIAL_NAME'),
      },
      sourceBomItems,
    );

    me.onMergeSourceChildren(targetRoot, sourceRoot, sourceMaterialCode);

    return targetRoot;
  },

  onCreateRootBomData: function (record) {
    var bomData = this.onCopyBomData(record);

    bomData.KEY_CODE =
      record.get('MATERIAL_CODE') + '/' + record.get('MATERIAL_CODE');
    bomData.ITEM_CODE = record.get('MATERIAL_CODE');
    bomData.COL_SEQ = 0;
    bomData.PARENT_CODE = record.get('MATERIAL_CODE');
    bomData.CHILD_CODE = record.get('MATERIAL_CODE');
    bomData.OWNER_ITEM_FLAG = '1';
    bomData.BOM_LEVEL = 0;
    bomData.DELETE_FLAG = false;
    bomData.NEED_QUNTINITY = 1;
    bomData.CHANGE_TYPE = '';
    bomData.CHANGE_SUMMARY = '';

    return bomData;
  },

  onCreateBomTree: function (rootData, bomItems) {
    var me = this;
    var rootNode = {
      data: me.onCopyBomData(rootData),
      pathKey: rootData.CHILD_CODE || rootData.MATERIAL_CODE || 'ROOT',
      matchKey: rootData.CHILD_CODE || rootData.MATERIAL_CODE || 'ROOT',
      children: [],
    };
    var stack = [rootNode];
    var siblingCounter = {};

    Ext.Array.each(bomItems, function (item) {
      var rowData = me.onCopyBomData(item);
      var bomLevel = me.onToInt(rowData.BOM_LEVEL);

      while (stack.length > bomLevel) {
        stack.pop();
      }

      var parentNode = stack[stack.length - 1] || rootNode;
      var counterKey = parentNode.pathKey + '|' + rowData.CHILD_CODE;
      siblingCounter[counterKey] = (siblingCounter[counterKey] || 0) + 1;

      var matchKey =
        rowData.CHILD_CODE + '[' + siblingCounter[counterKey] + ']';
      var node = {
        data: rowData,
        pathKey: parentNode.pathKey + '/' + matchKey,
        matchKey: matchKey,
        children: [],
      };

      parentNode.children.push(node);
      stack.push(node);
    });

    return rootNode;
  },

  onMergeSourceChildren: function (targetNode, sourceRoot, sourceMaterialCode) {
    var me = this;

    Ext.Array.each(targetNode.children, function (childNode) {
      if (childNode.data.CHILD_CODE == sourceMaterialCode) {
        childNode.children = me.onMergeBomChildren(
          childNode.children,
          sourceRoot.children,
        );
        return;
      }

      me.onMergeSourceChildren(childNode, sourceRoot, sourceMaterialCode);
    });
  },

  onMergeBomChildren: function (targetChildren, sourceChildren) {
    var me = this;
    var targetMap = {};
    var usedMap = {};
    var mergedChildren = [];
    var unmatchedSourceNodes = [];
    var unmatchedTargetNodes = [];

    Ext.Array.each(targetChildren, function (targetNode) {
      targetMap[targetNode.matchKey] = targetNode;
    });

    Ext.Array.each(sourceChildren, function (sourceNode) {
      var targetNode = targetMap[sourceNode.matchKey];
      if (targetNode) {
        usedMap[sourceNode.matchKey] = true;
        mergedChildren.push(me.onMergeBomNode(targetNode, sourceNode));
      } else {
        unmatchedSourceNodes.push(sourceNode);
      }
    });

    Ext.Array.each(targetChildren, function (targetNode) {
      if (!usedMap[targetNode.matchKey]) {
        unmatchedTargetNodes.push(targetNode);
      }
    });

    Ext.Array.each(unmatchedSourceNodes, function (sourceNode, index) {
      var targetNode = unmatchedTargetNodes[index];

      if (targetNode) {
        mergedChildren.push(me.onMergeBomNode(targetNode, sourceNode, true));
        unmatchedTargetNodes[index] = null;
      } else {
        mergedChildren.push(me.onMarkBomNode(sourceNode, '추가'));
      }
    });

    Ext.Array.each(unmatchedTargetNodes, function (targetNode) {
      if (targetNode) {
        mergedChildren.push(me.onMarkBomNode(targetNode, '삭제'));
      }
    });

    return mergedChildren;
  },

  onMergeBomNode: function (targetNode, sourceNode, forceReplace) {
    var me = this;
    var targetData = me.onCopyBomData(targetNode.data);
    var sourceData = me.onCopyBomData(sourceNode.data);
    var compareResult = me.onCompareBomNode(
      targetData,
      sourceData,
      forceReplace === true,
    );
    var mergedData = compareResult.changed ? sourceData : targetData;

    mergedData.CHANGE_TYPE = compareResult.changed ? '변경' : '';
    mergedData.CHANGE_SUMMARY = compareResult.summary;
    mergedData.CHANGE_MATCH_KEY = targetNode.matchKey;

    return {
      data: mergedData,
      pathKey: targetNode.pathKey,
      matchKey: targetNode.matchKey,
      children: me.onMergeBomChildren(targetNode.children, sourceNode.children),
    };
  },

  onMarkBomNode: function (node, changeType) {
    var me = this;
    var rowData = me.onCopyBomData(node.data);

    rowData.CHANGE_TYPE = changeType;
    rowData.CHANGE_SUMMARY =
      changeType == '추가' ? '최신 BOM에서 추가' : '현재 BOM에서 제거 예정';
    rowData.CHANGE_MATCH_KEY = node.matchKey;

    return {
      data: rowData,
      pathKey: node.pathKey,
      matchKey: node.matchKey,
      children: Ext.Array.map(node.children, function (childNode) {
        return me.onMarkBomNode(childNode, changeType);
      }),
    };
  },

  onCompareBomNode: function (targetData, sourceData, forceReplace) {
    var me = this;
    var summaries = [];
    var targetQty = me.onToNumber(targetData.NEED_QUNTINITY);
    var sourceQty = me.onToNumber(sourceData.NEED_QUNTINITY);
    var targetBigo = targetData.BIGO || targetData.ETC || '';
    var sourceBigo = sourceData.BIGO || sourceData.ETC || '';
    var targetBomFlag = targetData.BOM_FLAG || '';
    var sourceBomFlag = sourceData.BOM_FLAG || '';
    var targetChildCode = targetData.CHILD_CODE || '';
    var sourceChildCode = sourceData.CHILD_CODE || '';

    if (forceReplace === true || targetChildCode != sourceChildCode) {
      summaries.push('품목코드 ' + targetChildCode + ' → ' + sourceChildCode);
    }

    if (Math.abs(targetQty - sourceQty) > 0.0001) {
      summaries.push(
        '소요량 ' +
          me.onFormatNumber(targetQty) +
          ' → ' +
          me.onFormatNumber(sourceQty),
      );
    }

    if (targetBigo != sourceBigo) {
      summaries.push('비고 변경');
    }

    if (targetBomFlag != sourceBomFlag) {
      summaries.push('BOM구분 변경');
    }

    return {
      changed: summaries.length > 0,
      summary: summaries.join(', '),
    };
  },

  onApplyBomPreview: function (previewRoot, targetMaterialCode) {
    var me = this;
    var gridStore = me.getViewModel().getStore('gridStore_BOM');
    var treeStore = me.getViewModel().getStore('treeStore_BOM');
    var flatRows = me.onFlattenBomTree(previewRoot, targetMaterialCode);
    var treeRoot = me.onBuildTreeRootData(
      previewRoot,
      targetMaterialCode,
      0,
      '',
    );

    gridStore.loadData(flatRows, false);
    treeStore.setRoot(treeRoot);
    treeStore.getRoot().expand(true);

    me.getView().down('#grid_BOM').getView().refresh();
    me.getView().down('#tree_BOM').getView().refresh();
  },

  onFlattenBomTree: function (rootNode, targetMaterialCode) {
    var me = this;
    var rows = [];

    var walk = function (node, depth, parentCode) {
      var rowData = me.onCopyBomData(node.data);

      rowData.ITEM_CODE = targetMaterialCode;
      rowData.PARENT_CODE = depth === 0 ? targetMaterialCode : parentCode;
      rowData.CHILD_CODE =
        depth === 0 ? targetMaterialCode : rowData.CHILD_CODE;
      rowData.BOM_LEVEL = depth;
      rowData.VIEW_SEQ = rows.length + 1;
      rowData.OWNER_ITEM_FLAG = depth === 0 ? '1' : rowData.OWNER_ITEM_FLAG;
      rowData.NEED_QUNTINITY =
        depth === 0 ? 1 : me.onToNumber(rowData.NEED_QUNTINITY);

      rows.push(rowData);

      Ext.Array.each(node.children, function (childNode) {
        walk(childNode, depth + 1, rowData.CHILD_CODE);
      });
    };

    walk(rootNode, 0, targetMaterialCode);

    return rows;
  },

  onBuildTreeRootData: function (node, targetMaterialCode, depth, parentCode) {
    var me = this;
    var rowData = me.onCopyBomData(node.data);

    rowData.ITEM_CODE = targetMaterialCode;
    rowData.PARENT_CODE = depth === 0 ? targetMaterialCode : parentCode;
    rowData.CHILD_CODE = depth === 0 ? targetMaterialCode : rowData.CHILD_CODE;
    rowData.BOM_LEVEL = depth;
    rowData.OWNER_ITEM_FLAG = depth === 0 ? '1' : rowData.OWNER_ITEM_FLAG;
    rowData.NEED_QUNTINITY =
      depth === 0 ? 1 : me.onToNumber(rowData.NEED_QUNTINITY);
    rowData.expanded = true;
    rowData.children = Ext.Array.map(node.children, function (childNode) {
      return me.onBuildTreeRootData(
        childNode,
        targetMaterialCode,
        depth + 1,
        rowData.CHILD_CODE,
      );
    });
    rowData.leaf = rowData.children.length === 0;

    return rowData;
  },

  onCopyBomData: function (source) {
    var rowData =
      source && source.isModel
        ? Ext.apply({}, source.getData())
        : Ext.apply({}, source && source.data ? source.data : source);

    rowData = rowData || {};
    rowData.CHANGE_TYPE = rowData.CHANGE_TYPE || '';
    rowData.CHANGE_SUMMARY = rowData.CHANGE_SUMMARY || '';

    return rowData;
  },

  onToInt: function (value) {
    var parsedValue = parseInt(value, 10);
    return isNaN(parsedValue) ? 0 : parsedValue;
  },

  onToNumber: function (value) {
    var parsedValue = parseFloat(value);
    return isNaN(parsedValue) ? 0 : parsedValue;
  },

  onFormatNumber: function (value) {
    var numericValue = this.onToNumber(value);
    if (numericValue == parseInt(numericValue, 10)) {
      return '' + parseInt(numericValue, 10);
    }

    return Ext.util.Format.number(numericValue, '0,000.###');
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

    var searchField = me.getView().down('#tf_Search2');
    var searchString = searchField ? searchField.getValue() : '';
    value = Ext.isEmpty(value) ? '' : '' + value;

    if (searchString.length > 0) {
      return me.strMarkRedPlus(searchString, value);
    }

    return value;
  },

  onRenderer_Search2: function (value, meta, record) {
    var me = this;

    var searchField = me.getView().down('#tf_Search3');
    var searchString = searchField ? searchField.getValue() : '';
    value = Ext.isEmpty(value) ? '' : '' + value;

    if (searchString.length > 0) {
      return me.strMarkRedPlus(searchString, value);
    }

    return value;
  },

  onRenderer_ChangeType: function (value, meta, record) {
    var me = this;

    if (record.get('CHANGE_TYPE') == '추가') {
      meta.tdStyle = 'background-color:#e8f5e9;color:#1b5e20;font-weight:bold;';
    } else if (record.get('CHANGE_TYPE') == '변경') {
      meta.tdStyle = 'background-color:#fff8e1;color:#ef6c00;font-weight:bold;';
    } else if (record.get('CHANGE_TYPE') == '삭제') {
      meta.tdStyle = 'background-color:#ffebee;color:#c62828;font-weight:bold;';
    } else {
      // 역전개 품목코드 가져오기
      var selectedCode = me.getView().down('#tf_Material_code').getValue();

      if (!selectedCode) {
        // 선택된 품목이 없으면 기본 렌더링
        return value;
      }

      var currentParentCode = record.get('PARENT_CODE');
      var currentChildCode = record.get('CHILD_CODE');

      // 역전개 품목 자체는 편집 가능 (회색 표시 안 함)
      if (currentChildCode === selectedCode) {
        meta.tdStyle = 'background-color:#eee;font-weight:bold;';
        return '변경대상';
      }

      // 직접 하위 구성품인지 확인
      if (currentParentCode === selectedCode) {
        // 편집 가능 - 기본 배경색
        meta.tdStyle = 'background-color:#eee;';
        return value;
      }

      // 더 깊은 하위 구성품인지 확인 (상위로 추적)
      var grid = me.getView().down('#grid_BOM');
      if (!grid) {
        meta.tdStyle = 'background-color:#eee;';
        return value;
      }

      var store = grid.getStore();
      if (!store) {
        meta.tdStyle = 'background-color:#eee;';
        return value;
      }

      var allRecords = store.getData().items;
      var traceParent = currentParentCode;
      var depth = 0;

      // 최대 20단계까지 상위로 추적
      while (traceParent && depth < 20) {
        if (traceParent === selectedCode) {
          // 하위 구성품 - 편집 가능
          meta.tdStyle = 'background-color:#eee;';
          return value;
        }

        var foundParent = null;
        for (var i = 0; i < allRecords.length; i++) {
          if (allRecords[i].get('CHILD_CODE') === traceParent) {
            foundParent = allRecords[i].get('PARENT_CODE');
            break;
          }
        }

        traceParent = foundParent;
        depth++;
      }

      return '';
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
});
