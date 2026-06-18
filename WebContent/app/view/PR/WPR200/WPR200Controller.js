/***************************************************************************
 * 프로그램명 : 생산관리 > 외주관리 > 외주단가 등록
 * 파  일  명 : WPR200Controller
 * 작  성  자 : 박우재
 * 작  성  일 : 2023.09.14
 * 테  이  블 :
 * 참조 테이블:
 *
 * 설      명 : 외주단가 등록 controller
 ***************************************************************************/
Ext.define('iPlusERP.view.PR.WPR200.WPR200Controller', {
  extend: 'Ext.app.ViewController',

  alias: 'controller.WPR200',

  rRecord: false,
  rRowKey: false,

  init: function () {
    this.control({
      WPR200: {},
      'WPR200 #gridOutSourcing': {
        cellclick: 'onCellClick_MATERIAL',
      },
      'WPR200 button': {
        click: this.onBtn_Click,
      },
      'WPR200 textfield': {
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

  onNew: function () {
    var me = this;

    me.rRecord = false;

    const form = me.getView().down('form').getForm();
    form.reset();

    me.onViewList();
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

          me.onSetForm();
          me.onViewList();
        }
      },
    });
  },

  onReg: function () {
    var me = this;

    if (!me.rRecord) {
      return;
    }

    const form = me.getView().down('form').getForm();

    if (!form.isValid()) {
      Ext.Msg.alert(TITLE_INFO, MESSAGE_FIELD_VALIDATION);
      return;
    }

    Ext.MessageBox.show({
      title: replaceLocale('알림'),
      msg: replaceLocale('외주단가 이력을 생성할까요?'),
      buttons: Ext.Msg.YESNO,
      icon: Ext.MessageBox.INFO,
      fn: function (msg) {
        if (msg == 'yes') {
          Ext.MessageBox.prompt(
            replaceLocale('알림'),
            replaceLocale('사유를 입력해주세요.'),
            function (msg, text) {
              if (msg == 'ok') {
                if (text == '') {
                  Ext.Msg.alert(
                    replaceLocale('알림'),
                    replaceLocale('사유를 입력해주세요.')
                  );
                  return;
                }

                me.getView().getEl().mask(replaceLocale('데이터 처리중..'));

                Ext.Ajax.request({
                  method: 'POST',
                  url: Ext.manifest.api_url + '/com/PR/WPR200/jvWPR200_01_IUD',
                  params: {
                    TPR801VO: Ext.encode(me.onItemsTPR801(form, text, 'IU')),
                  },
                  success: function (response) {
                    me.getView().getEl().unmask();

                    var obj = response.responseText
                      ? Ext.JSON.decode(response.responseText)
                      : response.responseJson;
                    if (obj && obj.success == 'false') {
                      Ext.MessageBox.show({
                        title: TITLE_ERROR,
                        msg: obj.message,
                        icon: Ext.MessageBox.ERROR,
                        buttons: Ext.Msg.OK,
                      });
                      return;
                    }

                    me.rRowKey = obj.ROW_KEY;

                    showToast(TITLE_INFO, MESSAGE_REG);
                    me.onView();
                  },
                  failure: function () {
                    me.getView().getEl().unmask();
                  },
                });
              }
            },
            this
          );
        }
      },
    });
  },

  onDelete: function () {
    var me = this;

    if (!me.rRecord) {
      return;
    }

    const form = me.getView().down('form').getForm();

    if (!form.isValid()) {
      Ext.Msg.alert(TITLE_INFO, MESSAGE_FIELD_VALIDATION);
      return;
    }

    Ext.MessageBox.show({
      title: replaceLocale('알림'),
      msg: replaceLocale('외주단가를 삭제할까요?'),
      buttons: Ext.Msg.YESNO,
      icon: Ext.MessageBox.INFO,
      fn: function (msg) {
        if (msg == 'yes') {
          Ext.MessageBox.prompt(
            replaceLocale('알림'),
            replaceLocale('사유를 입력해주세요.'),
            function (msg, text) {
              if (msg == 'ok') {
                if (text == '') {
                  Ext.Msg.alert(
                    replaceLocale('알림'),
                    replaceLocale('사유를 입력해주세요.')
                  );
                  return;
                }

                me.getView().getEl().mask(replaceLocale('데이터 처리중..'));

                Ext.Ajax.request({
                  method: 'POST',
                  url: Ext.manifest.api_url + '/com/PR/WPR200/jvWPR200_01_IUD',
                  params: {
                    TPR801VO: Ext.encode(me.onItemsTPR801(form, text, 'D')),
                  },
                  success: function (response) {
                    me.getView().getEl().unmask();

                    var obj = response.responseText
                      ? Ext.JSON.decode(response.responseText)
                      : response.responseJson;
                    if (obj && obj.success == 'false') {
                      Ext.MessageBox.show({
                        title: TITLE_ERROR,
                        msg: obj.message,
                        icon: Ext.MessageBox.ERROR,
                        buttons: Ext.Msg.OK,
                      });
                      return;
                    }

                    me.rRowKey = obj.ROW_KEY;

                    showToast(TITLE_INFO, MESSAGE_DELETE);
                    me.onView();
                  },
                  failure: function () {
                    me.getView().getEl().unmask();
                  },
                });
              }
            },
            this
          );
        }
      },
    });
  },

  onItemsTPR801: function (form, text, iud) {
    var me = this;

    const record = form.getValues();

    record.BIGO = text;

    record.FACTORY_CODE = gFactoryCode;
    record.OPMAN_CODE = gUserId;
    record.IUD = iud;

    return record;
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

      me.onSetForm();
      me.onViewList();
      return;
    }
  },

  onSetForm: function () {
    var me = this;

    const form = me.getView().down('form').getForm();
    form.reset();

    if (me.rRecord) {
      form.loadRecord(me.rRecord);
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
        CUSTOMER_CODE: me.rRecord ? me.rRecord.get('CUSTOMER_CODE') : '',
      },
      callback: function (records, op, success) {
        if (success) {
          if (records.length == 0) {
            return;
          }
        }
      },
    });
  },

  onSearch_CUSTOMER_CODE: function (field) {
    var me = this;

    const win = Ext.create('iPlusERP.view.common.window.AddCustomer');
    win.getController().pCtrl = me;
    win.getController().pLocation = field;
    win.show();
  },

  onSetSingleCustomer: function (field, pRecord) {
    var me = this;

    const form = field.up('form').getForm();
    form.findField('CUSTOMER_CODE').setValue(pRecord.get('CUSTOMER_CODE'));
    form.findField('CUSTOMER_NAME').setValue(pRecord.get('CUSTOMER_NAME'));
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
