Ext.define('iPlusERP.view.common.window.AddMaterialController', {
  extend: 'Ext.app.ViewController',
  alias: 'controller.AddMaterial',

  rGridRecord: false,

  pCtrl: false, // 호출한 부모 컨트롤
  pLocation: false, // 호출한 부모에서 세틸할곳 메인
  pLocationSub: false, // 호출한 부모에서 세팅할곳 서브
  pSingleFlag: false, // 싱글선택유무
  pOverapFlag: true, // 중복가능 true
  pBomFlag: false, // BOM변경
  pMaterialMst: false, //자재 마스터로 필요한 경우

  pParam1: '', // 파라미터1 제품인지 자재인지(ex) A, B)
  pParam2: '', // 파라미터2 품목계정(ex) '1120202,1120802,1120808,1120902,1121802,1120404')
  pParam3: '', // 파라미터3 통합검색 텍스트
  pParam4: '', // 파라미터4 품군여부
  pParam5: '', // 파라미터5 BOM등록여부(ex) 1, 0)
  pParam6: '', // 파라미터6 사업장
  pItemKind1: '', // 파라미터5 BOM등록여부(ex) 1, 0)
  pItemKind2: '', // 파라미터6 사업장
  pParentCode: '', // 제품코드

  init: function () {
    this.control({
      AddMaterial: {
        boxready: 'onBoxReady',
      },
      'AddMaterial button': {
        click: 'onBtnClick',
      },
      'AddMaterial #gridMain': {
        itemclick: 'onItemClickMaterial',
        cellclick: 'onCellClickMaterial',
      },
      menu: {
        show: this.onMenu_Show,
        click: this.onMenu_Click,
      },
      'menu datefield': {
        focusenter: this.onFocusEnter,
      },
      'menu textfield': {
        focusenter: this.onFocusEnter,
      },
    });
  },

  onBoxReady: function () {
    var me = this;

    if (me.pSingleFlag == '1' || me.pSingleFlag) {
      me.getView().down('#gridMain').down('[dataIndex=SELECT]').setHidden(true);
      me.getView().down('#multiBtn').setHidden(true);
      me.getView().down('#gridSelect').setHidden(true);
      me.getView().down('#btn_Apply').setHidden(true);
    }

    me.getView().down('#cboPlant').setValue(me.pParam6);
    me.getView().down('#cbo_MaterialFlag').setValue(me.pParam2);
    me.getView().down('#tf_Search').setValue(me.pParam3);

    if (!me.pMaterialMst) {
      me.getView().down('#cbo_itemKind1').setHidden(true);
      me.getView().down('#cbo_itemKind2').setHidden(true);
    } else {
      //대분류, 중분류 세팅
      me.getView().down('#cbo_itemKind1').setValue(me.pItemKind1);
      me.onsetItemKind(); // Packing등록에서 사용중 (품목계정:원재료 / 대분류:기타 / 중분류:BOX)
    }
  },

  onsetItemKind: function () {
    var me = this;

    var store = this.getViewModel().getStore('storeCboItemKind2');
    store.load({
      params: {
        ITEM_KIND1: me.pItemKind1,
      },
      callback: function (records, op, success) {
        if (success) {
        }
      },
    });

    // 중분류 관련 내용 load 되고 세팅
    me.getView().down('#cbo_itemKind2').setValue(me.pItemKind2);
  },
  onBtnClick: function (btn) {
    var me = this;

    switch (btn.itemId) {
      case 'btn_Right': {
        me.onBtn_Right(btn);
        break;
      }
      case 'btn_DoubleRight': {
        me.onBtn_DoubleRight(btn);
        break;
      }
      case 'btn_Left': {
        me.onBtn_Left(btn);
        break;
      }
      case 'btn_DoubleLeft': {
        me.onBtn_DoubleLeft(btn);
        break;
      }
      case 'btn_Apply': {
        me.onBtn_Apply(btn);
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
    }
  },

  onKeyUp_Search: function (field, event) {
    if (event.getKey() == event.ENTER) {
      this.onView();
    }
  },

  onSetLayout: function () {
    var me = this;
  },

  onView: function () {
    var me = this;

    const store = me.getViewModel().getStore('gridStoreMain');
    store.load({
      params: {
        ITEM_GBN: me.pParam1,
        MAT_FLAG: me.getView().down('#cbo_MaterialFlag').getValue()
          ? me.getView().down('#cbo_MaterialFlag').getValue().toString()
          : '',
        PLANT_CODE: me.getView().down('#cboPlant').getValue()
          ? me.getView().down('#cboPlant').getValue()
          : '',
        ITEM_KIND1: me.getView().down('#cbo_itemKind1').getValue()
          ? me.getView().down('#cbo_itemKind1').getValue()
          : '',
        ITEM_KIND2: me.getView().down('#cbo_itemKind2').getValue()
          ? me.getView().down('#cbo_itemKind2').getValue()
          : '',
        TYPE_FLAG: '3',
        SEARCH_NAME: me.getView().down('#tf_Search').getValue(),
        BOM_FLAG: me.pParam5,
        OPMAN_CODE: gUserId,
        PARENT_CODE: me.pParentCode,
        SEARCH_ITEM_CODE: me.getView().down('#SearchItem').getValue(),
        SEARCH_ITEM_NAME: me.getView().down('#SearchItemName').getValue(),
        SEARCH_ITEM_SPEC: me.getView().down('#SearchItemSpec').getValue(),
      },
      callback: function (records, op, success) {
        if (success) {
        }
      },
    });
  },

  onItemClickMaterial: function (view, record, item, index, e, eOpts) {
    var me = this;

    me.rGridRecord = record;

    me.onViewMaterialStock();
  },

  onCellClickMaterial: function (
    view,
    td,
    cellIndex,
    record,
    tr,
    rowIndex,
    e,
    eOpts,
  ) {
    var me = this;

    const dataIndex = view.headerCt.getGridColumns()[cellIndex].dataIndex;
    if (dataIndex == 'MATERIAL_CODE') {
      if (me.pSingleFlag == '1' || me.pSingleFlag) {
        if (me.pBomFlag) {
          me.pCtrl.onChangeMaterial(me.pLocation, record);
        } else {
          me.pCtrl.onSetSingleMaterial(me.pLocation, record);
        }
        me.getView().close();
        return;
      }

      const selectStore = this.getViewModel().getStore('gridStoreSelect');
      if (me.pOverapFlag) {
        selectStore.add(record.copy(null));
      } else {
        if (
          !selectStore.findRecord(
            'MATERIAL_CODE',
            record.get('MATERIAL_CODE'),
            0,
            false,
            false,
            true,
          )
        ) {
          selectStore.add(record);
        }
      }
    }
  },

  onViewMaterialStock: function () {
    var me = this;

    const store = me.getViewModel().getStore('gridStoreSub');
    store.load({
      params: {
        FACTORY_CODE: gFactoryCode,
        MATERIAL_CODE: me.rGridRecord.get('MATERIAL_CODE'),
        OPMAN_CODE: gUserId,
      },
      callback: function (records, op, success) {
        if (success) {
        }
      },
    });
  },

  onView_SearchField: function (btn) {
    var me = this;

    const menu = btn.up('toolbar').ownerCt;
    let isThere = false;
    Ext.each(menu.items.items, function (field) {
      if (
        field.xtype == 'textfield' ||
        field.xtype == 'combo' ||
        field.xtype == 'tagfield'
      ) {
        if (field.getValue().length > 0) {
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
        field.xtype == 'tagfield'
      ) {
        if (field.getValue() && field.getValue().length > 0) {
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
        field.xtype == 'tagfield'
      ) {
        field.setValue(field.originalValue);
      }
    });

    btn.up('button').setText(replaceLocale('선택사항'));
    me.getView().down('#cboPlant').setValue(gPlantCode);
    me.getView().down('#cbo_MaterialFlag').setValue(me.pParam2);
    me.getView().down('#cbo_itemKind1').setValue(null);
    me.getView().down('#cbo_itemKind2').setValue(null);
  },

  onBtn_Right: function (btn) {
    var me = this;

    let isThare = false;

    const mainStore = me.getViewModel().getStore('gridStoreMain');
    const selectStore = me.getViewModel().getStore('gridStoreSelect');

    mainStore.each(function (record) {
      if (record.get('SELECT')) {
        isThare = true;
      }
    });

    if (!isThare) {
      Ext.Msg.alert(
        replaceLocale(TITLE_INFO),
        replaceLocale('대상을 선택하세요.'),
      );
      return;
    }

    var records = [];
    mainStore.each(function (record) {
      if (record.get('SELECT')) {
        record.set('SELECT', false);
        if (me.pOverapFlag || me.pOverapFlag == '1') {
          records.push(record.copy(null));
        } else {
          if (
            !selectStore.findRecord(
              'MATERIAL_CODE',
              record.get('MATERIAL_CODE'),
              0,
              false,
              false,
              true,
            )
          ) {
            records.push(record.copy(null));
          }
        }
      }
    });

    selectStore.add(records);
  },

  onBtn_DoubleRight: function (btn) {
    var me = this;

    const mainStore = me.getViewModel().getStore('gridStoreMain');
    const selectStore = me.getViewModel().getStore('gridStoreSelect');

    if (mainStore.getCount() == 0) {
      Ext.Msg.alert(
        replaceLocale(TITLE_INFO),
        replaceLocale('대상이 없습니다.'),
      );
      return;
    }

    var records = [];
    mainStore.each(function (record) {
      if (me.pOverapFlag || me.pOverapFlag == '1') {
        records.push(record.copy(null));
      } else {
        if (
          !selectStore.findRecord(
            'MATERIAL_CODE',
            record.get('MATERIAL_CODE'),
            0,
            false,
            false,
            true,
          )
        ) {
          records.push(record.copy(null));
        }
      }
    });

    selectStore.add(records);
  },

  onBtn_Left: function (btn) {
    var me = this;

    var isThare = false;

    const selectStore = me.getViewModel().getStore('gridStoreSelect');

    selectStore.each(function (record) {
      if (record.get('DELETE')) {
        isThare = true;
      }
    });

    if (!isThare) {
      Ext.Msg.alert(
        replaceLocale(TITLE_INFO),
        replaceLocale('대상을 선택하세요.'),
      );
      return;
    }

    var records = [];
    selectStore.each(function (record) {
      if (record.get('DELETE')) {
        records.push(record);
      }
    });

    selectStore.remove(records);
  },

  onBtn_DoubleLeft: function (btn) {
    var me = this;

    const selectStore = me.getViewModel().getStore('gridStoreSelect');

    if (selectStore.getCount() == 0) {
      Ext.Msg.alert(
        replaceLocale(TITLE_INFO),
        replaceLocale('대상이 없습니다.'),
      );
      return;
    }

    var records = [];
    selectStore.each(function (record) {
      records.push(record);
    });

    selectStore.remove(records);
  },

  onBtn_Apply: function (btn) {
    var me = this;

    const store = me.getViewModel().getStore('gridStoreSelect');
    if (me.pBomFlag) {
      if (store.getCount() > 1) {
        Ext.Msg.alert('알림', '변경품목은 하나만 선택 가능합니다.');
        return;
      } else if (store.getCount() < 1) {
        Ext.Msg.alert('알림', '변경할 품목을 선택하세요');
        return;
      } else {
        me.pCtrl.onChangeMaterial(me.pLocation, store);
      }
    } else if (me.pBomFlag) {
      if (store.getCount() > 1) {
        Ext.Msg.alert('알림', '변경품목은 하나만 선택 가능합니다.');
        return;
      } else if (store.getCount() < 1) {
        Ext.Msg.alert('알림', '변경할 품목을 선택하세요');
        return;
      } else {
        me.pCtrl.onChangeMaterial(me.pLocation, store);
      }
    } else {
      me.pCtrl.onSetMultiMaterial(me.pLocation, store);
    }
    me.getView().close();
  },

  onRendererSearch: function (value, meta, record) {
    var me = this;

    var searchString = me.getView().down('#tf_Search').getValue();

    if (searchString.length > 0) {
      return me.strMarkRedPlus(searchString, value);
    }
    return value;
  },

  strMarkRedPlus: function (search, subject) {
    if (regExp_escape(search)) {
      return subject;
    }

    return subject.replace(
      new RegExp('(' + search + ')', 'gi'),
      "<span style='color:red;'><b>$1</b></span>",
    );
  },

  onMenu_Show: function (menu, item) {
    var me = this;
    var btn = menu.up('button');
    if (btn && !btn.ytype) return;
    me.rClickField = false;
  },

  onMenu_Click: function (menu, item) {
    var me = this;
    var btn = menu.up('button');
    if (btn && !btn.ytype) return;

    if (
      item &&
      item.isXType &&
      (item.isXType('textfield') || item.isXType('datefield'))
    ) {
      me.rClickField = item;
      me.rClickField.focus(true);
    }
  },

  onMenu_Hide: function (menu) {
    var me = this;
    me.rClickField = null;
  },

  onFocusEnter: function (field) {
    var me = this;
    var btn = field.up('button');
    if (btn && !btn.ytype) return;

    // 이미 포커스된 경우 중복 호출 방지
    if (me.rClickField && me.rClickField !== field) {
      me.rClickField.focus();
      return;
    }
  },

  onClose: function () {
    var me = this;

    me.getView().close();
  },
});
