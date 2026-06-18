/***************************************************************************
 * 프로그램명 : 생산관리 > 외주관리 > 사급자재등록
 * 파  일  명 : WPR202Controller
 * 작  성  자 : 박우재
 * 작  성  일 : 2023.09.14
 * 테  이  블 :
 * 참조 테이블:
 *
 * 설      명 : 사급자재등록 controller
 ***************************************************************************/
Ext.define('iPlusERP.view.PR.WPR200.WPR202Controller', {
  extend: 'Ext.app.ViewController',

  alias: 'controller.WPR202',

  rRecord: false,
  rRowKey: false,

  init: function () {
    this.control({
      WPR202: {},
      'WPR202 #gridOutSourcing': {
        cellclick: 'onCellClick_MATERIAL',
      },
      'WPR202 button': {
        click: this.onBtn_Click,
      },
      'WPR202 textfield': {
        keyup: this.onKeyUp,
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

  onView: function () {
    var me = this;

    const grid = me.getView().down('#gridOutSourcing');
    const store = me.getViewModel().getStore('gridStoreOutSourcing');
    store.load({
      params: {
        FACTORY_CODE: gFactoryCode,
        PLANT_CODE: me.getView().down('#cboPlant').getValue()
          ? me.getView().down('#cboPlant').getValue()
          : '',
        MAT_FLAG: me.getView().down('#cbo_MaterialFlag').getValue()
          ? me.getView().down('#cbo_MaterialFlag').getValue().toString()
          : '',
        SEARCH_NAME: me.getView().down('#txtSearch1').getValue(),
        CUSTOMER_NAME: me.getView().down('#txtSearch2').getValue(),
        CREATE_FLAG: me.getView().down('#ckCreateFlag').getValue() ? '1' : '0',
      },
      callback: function (records, op, success) {
        if (success) {
          if (records.length == 0) {
            me.rRecord = false;
            me.onViewList();
            me.getView().getEl().unmask();
            return;
          }

          let findRecord = store.findRecord(
            'ROW_KEY',
            me.rRowKey ? me.rRowKey : '',
            0,
            false,
            false,
            true
          );
          if (!findRecord) {
            findRecord = store.getAt(0);
          }

          grid.setSelection(findRecord);
          grid.getView().focusRow(findRecord, true);

          me.rRecord = findRecord;

          me.onViewList();

          me.getView().getEl().unmask();
        }
      },
    });
  },

  onReg: function () {
    var me = this;

    if (!me.rRecord) {
      return;
    }

    // 그리드 유효성 체크!
    if (!me.onCheckTPR801D()) {
      return;
    }

    Ext.MessageBox.show({
      title: replaceLocale(TITLE_INFO),
      msg: replaceLocale(MESSAGE_REG_QUESTION),
      buttons: Ext.Msg.YESNO,
      icon: Ext.MessageBox.INFO,
      fn: function (msg) {
        if (msg == 'yes') {
          me.getView().getEl().mask(replaceLocale('데이터 처리중..'));

          Ext.Ajax.request({
            method: 'POST',
            url: Ext.manifest.api_url + '/com/PR/WPR200/jvWPR202_02_IUD',
            params: {
              TPR801DVO: Ext.encode(me.onItemsTPR801D()),
            },
            success: function (response) {
              var obj = response.responseText
                ? Ext.JSON.decode(response.responseText)
                : response.responseJson;
              if (obj && obj.success == 'false') {
                me.getView().getEl().unmask();
                Ext.MessageBox.show({
                  title: TITLE_ERROR,
                  msg: obj.message,
                  icon: Ext.MessageBox.ERROR,
                  buttons: Ext.Msg.OK,
                });
                return;
              }

              showToast(TITLE_INFO, MESSAGE_REG);
              me.onView();
            },
            failure: function () {
              me.getView().getEl().unmask();
            },
          });
        }
      },
    });
  },

  onCheckTPR801D: function () {
    var me = this;

    let isThere = true;

    const grid = me.getView().down('#gridOutSourcingList');
    const store = me.getViewModel().getStore('gridStoreOutSourcingList');

    var modifiedRecords = store.getModifiedRecords(); //수정여부 확인
    var removedRecords = store.getRemovedRecords(); //삭제여부 확인
    if (modifiedRecords.length == 0 && removedRecords.length == 0) {
      Ext.Msg.alert(
        replaceLocale(TITLE_INFO),
        replaceLocale(MESSAGE_CHECK_STORE)
      );
      return;
    }

    for (var i = 0; i < store.getCount(); i++) {
      const record = store.getAt(i);

      if (!record.get('QTYPERUNIT')) {
        onCellEditFocusAlert(i, 'QTYPERUNIT', grid);
        return;
      }
    }

    return isThere;
  },

  onItemsTPR801D: function () {
    var me = this;

    let items = [];

    const store = me.getViewModel().getStore('gridStoreOutSourcingList');
    for (var i = 0; i < store.getCount(); i++) {
      const record = store.getAt(i);

      if (record.dirty) {
        record.set('SELECT_MATERIAL_CODE', me.rRecord.get('MATERIAL_CODE'));
        record.set('SELECT_PLANT_CODE', me.rRecord.get('PLANT_CODE'));

        record.set('FACTORY_CODE', gFactoryCode);
        record.set('OPMAN_CODE', gUserId);
        record.set('IUD', record.get('DELETE') ? 'D' : 'IU');
        items.push(record.data);
      }
    }

    return items;
  },

  onAddMaterial: function (btn) {
    var me = this;

    if (!me.rRecord) {
      Ext.Msg.alert(TITLE_INFO, MESSAGE_SELECT_COUNT_GRID);
      return;
    }

    const win = Ext.create('iPlusERP.view.common.window.AddMaterial');
    win.getController().pCtrl = me;
    win.getController().pLocation = btn.up('grid');
    win.getController().pParam2 = '1120802,1120902,1121004';
    win.getController().pOverapFlag = false;
    win.show();
  },

  onSetMultiMaterial: function (grid, pStore) {
    var me = this;

    const store = grid.getStore();

    let items = [];
    pStore.each(function (record) {
      const findRecord = store.findRecord(
        'MATERIAL_CODE',
        record.get('MATERIAL_CODE'),
        0,
        false,
        false,
        true
      );

      if (!findRecord) {
        const cpRecord = record.copy(null);
        cpRecord.set('UNIT_WEIGHT', 0, { dirty: false });
        cpRecord.set('QTYPERUNIT', 0, { dirty: false });
        items.push(cpRecord);
      }
    });

    store.add(items);
  },

  onCellClick_MATERIAL: function (
    view,
    td,
    cellIndex,
    record,
    tr,
    rowIndex,
    e,
    eOpts
  ) {
    var me = this;

    const dataIndex = view.headerCt.getGridColumns()[cellIndex].dataIndex;
    if (dataIndex == 'MATERIAL_CODE') {
      me.rRecord = record;
      me.rRowKey = record.get('ROW_KEY');

      me.onViewList();
      return;
    }
  },

  onViewList: function () {
    var me = this;

    const store = me.getViewModel().getStore('gridStoreOutSourcingList');
    store.load({
      params: {
        FACTORY_CODE: gFactoryCode,
        PLANT_CODE: me.rRecord ? me.rRecord.get('PLANT_CODE') : '',
        MATERIAL_CODE: me.rRecord ? me.rRecord.get('MATERIAL_CODE') : '',
      },
      callback: function (records, op, success) {
        if (success) {
          if (records.length == 0) {
            return;
          }

          me.getView()
            .down('#cboFactory')
            .setValue(store.getAt(0).get('SELECT_PLANT_CODE'));
        }
      },
    });
  },

  onSelect_cboFactory: function (cbo) {
    var me = this;

    const store = me.getViewModel().getStore('gridStoreOutSourcingList');

    if (store.getCount() == 0) {
      Ext.Msg.alert(TITLE_INFO, MESSAGE_NO_COUNT_GRID);
      return;
    }

    store.each(function (record) {
      record.set('PLANT_CODE', cbo.getValue());
    });
  },

  onRenderer_PLANT_CODE: function (value, meta, record) {
    var me = this;

    const store = this.getViewModel().getStore('storeCombo_Plant');
    if (value) {
      var findRecord = store.findRecord('CODE_ID', value);
      if (findRecord) {
        return findRecord.get('CODE_NAME');
      }
    }
  },

  onBtn_Click: function (btn) {
    var me = this;

    switch (btn.itemId) {
      case 'btn_Apply': {
        me.onBtn_Menu_Click(btn); // 도착일 적용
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

  onKeyUp: function (field, event, options) {
    var me = this;

    switch (field.itemId) {
      case 'txtSearch1':
      case 'txtSearch2':
      case 'txtSearch3':
      case 'txtSearch4': {
        if (event.getKey() == event.ENTER) {
          var btn = me.getView().down('#btn_Search');
          this.onView_SearchField(btn);
        }
      }
    }
  },

  onBtn_Menu_Click: function (menu) {
    var me = this;

    var btn = menu.up('button');

    if (btn.itemId == 'btn_SearchDate01') {
      me.onSet_BtnText(btn, '도착일', menu);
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
        isThere ? replaceLocale('검색어 설정됨') : replaceLocale('검색어')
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
        isThere ? replaceLocale('선택사항 설정됨') : replaceLocale('선택사항')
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
