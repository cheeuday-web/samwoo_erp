Ext.define('iPlusERP.view.QC.WQC400.WQC401Controller', {
  extend: 'Ext.app.ViewController',

  alias: 'controller.WQC401',

  rRecord: false,

  init: function () {
    this.control({
      WQC401: {},
      'WQC401 grid': {
        select: this.onSelect,
      },
      'WQC401 button': {
        click: this.onBtn_Click,
      },
      'WQC401 textfield': {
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

  onSelect: function (rowModel, record, index, eOpts) {
    var me = this;

    me.rRecord = record;
  },

  onView: function () {
    var me = this;

    const grid = me.getView().down('#gridCorrective');
    const store = me.getViewModel().getStore('gridStoreCorrective');

    store.removeAll();

    store.load({
      params: {
        FACTORY_CODE: gFactoryCode,
        FROM_DATE1: Ext.util.Format.date(
          me.getView().down('#df_Search01_FromDate').getValue(),
          'Ymd',
        ),
        TO_DATE1: Ext.util.Format.date(
          me.getView().down('#df_Search01_ToDate').getValue(),
          'Ymd',
        ),
        FROM_DATE2: me.getView().down('#df_Search02_FromDate').getValue()
          ? Ext.util.Format.date(
              me.getView().down('#df_Search02_FromDate').getValue(),
              'Ymd',
            )
          : '',
        TO_DATE2: me.getView().down('#df_Search02_ToDate').getValue()
          ? Ext.util.Format.date(
              me.getView().down('#df_Search02_ToDate').getValue(),
              'Ymd',
            )
          : '',
        EA_EXE_ID: me.getView().down('#tf_EA_EXE_ID').getValue(),
        CUSTOMER_NAME: me.getView().down('#tf_CUSTOMER_NAME').getValue(),
        MATERIAL_CODE: me.getView().down('#tf_MATERIAL_CODE').getValue(),
        MATERIAL_NAME: me.getView().down('#tf_MATERIAL_NAME').getValue(),
        REG_MAN_NAME: me.getView().down('#tf_REG_MAN_NAME').getValue(),
        PLANT_CODE: me.getView().down('#cboPlant').getValue()
          ? me.getView().down('#cboPlant').getValue().toString()
          : '',
        WORK_GBN: me.getView().down('#cboWorkGbn').getValue()
          ? me.getView().down('#cboWorkGbn').getValue().toString()
          : '',
        NGGbn: me.getView().down('#cboNGGbn').getValue(),
        USR_ID: gUserId,
      },
      callback: function (records, op, success) {
        if (success) {
          if (records.length == 0) {
            return;
          }

          // 이전 선택 레코드 찾기
          // const findRecord = store.findRecord(
          //   'EA_EXE_ID',
          //   me.rSelectRecord ? me.rSelectRecord.get('EA_EXE_ID') : '',
          //   0,
          //   false,
          //   false,
          //   true,
          // );

          // // 선택할 레코드 결정
          // const selectRecord = findRecord ? findRecord : store.getAt(0);

          // me.rSelectRecord = selectRecord;
          // me.rSelect = store.indexOf(selectRecord);

          // // 선택 처리
          // grid.getSelectionModel().select(selectRecord);

          // // lockable grid ensureVisible 사용
          // Ext.defer(function () {
          //   grid.ensureVisible(selectRecord, {
          //     animate: false,
          //     focus: false,
          //     select: false,
          //   });
          // }, 150);
        }
      },
    });
  },

  onReg: function () {
    var me = this;

    // 그리드 유효성 체크!
    if (!me.onCheckGrid()) {
      return;
    }

    Ext.MessageBox.show({
      title: replaceLocale('알림'),
      msg: replaceLocale('저장 할까요?'),
      buttons: Ext.Msg.YESNO,
      icon: Ext.MessageBox.INFO,
      fn: function (msg) {
        if (msg == 'yes') {
          me.getView().getEl().mask(replaceLocale('데이터 처리중..'));

          Ext.Ajax.request({
            method: 'POST',
            url: Ext.manifest.api_url + '/com/QC/WQC400/jvWQC401_01_IUD',
            params: {
              data: Ext.encode(me.onItemsGrid()),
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

  onCheckGrid: function () {
    var me = this;

    let isThere = false;

    const grid = me.getView().down('#gridCorrective');
    const store = me.getViewModel().getStore('gridStoreCorrective');

    var modifiedRecords = store.getModifiedRecords(); //수정여부 확인
    var removedRecords = store.getRemovedRecords(); //삭제여부 확인
    if (modifiedRecords.length == 0 && removedRecords.length == 0) {
      Ext.Msg.alert(
        replaceLocale(TITLE_INFO),
        replaceLocale(MESSAGE_CHECK_STORE),
      );
      return;
    }

    for (var i = 0; i < store.getCount(); i++) {
      const record = store.getAt(i);

      if (record.get('SELECT')) {
        isThere = true;
      }
    }

    if (!isThere) {
      Ext.Msg.alert(TITLE_INFO, MESSAGE_NO_COUNT_GRID);
      return;
    }

    return isThere;
  },

  onItemsGrid: function () {
    var me = this;

    let items = [];

    const store = me.getViewModel().getStore('gridStoreCorrective');
    for (var i = 0; i < store.getCount(); i++) {
      const record = store.getAt(i);

      if (record.get('SELECT')) {
        record.set('FACTORY_CODE', gFactoryCode);
        record.set('EABUS_NO', '005');
        record.set('OPMAN_CODE', gUserId);
        record.set('IUD', record.get('DELETE') ? 'D' : 'U');

        items.push(record.data);
      }
    }

    return items;
  },

  onSearch_Common: function (field) {
    var me = this;

    var win;
    if (!win) {
      win = Ext.create('iPlusERP.view.common.window.FrmSY113_Window');
      win.getController().pCtrl = me;
      win.getController().pLocation = field;
      win.getController().pSingleFlag = '1';
      win.getController().pParam1 = field.fieldGubun;
      win.getController().pParam2 = '';
      win
        .down('grid')
        .setTitle(
          field.fieldText + ' 선택 (공통코드:' + field.fieldGubun + ')',
        );
    }
    win.show();
    win.getController().onView();
  },

  onSet_GubunText: function (field, pRecord) {
    var me = this;

    me.rRecord.set(
      field.dataIndex.replace('_NAME', ''),
      pRecord.get('CODE_ID2').trim(),
    );
    me.rRecord.set(field.dataIndex, pRecord.get('CODE_NAME').trim());

    me.rRecord.set('SELECT', me.rRecord.dirty);
  },

  onSearch_SETTLE_MAN_NAME: function (field) {
    var me = this;

    const win = Ext.create('iPlusERP.view.common.window.AddUsers');
    win.getController().pCtrl = me;
    win.getController().pLocation = field;
    win.getController().pSingleFlag = true;
    win.show();
  },

  onSetSingleUser: function (location, record) {
    var me = this;

    me.rRecord.set(location.dataIndex, record.get('BASE_NAME'));
    me.rRecord.set('SETTLE_MAN_CODE', record.get('EMPLOYEE_NO'));

    me.rRecord.set('SELECT', me.rRecord.dirty);
  },

  onSearch_GBN_NAME: function (field) {
    var me = this;

    const win = Ext.create('iPlusERP.view.common.window.AddWorkGbn');
    win.getController().pCtrl = me;
    win.getController().pLocation = field;
    win.getController().pSingleFlag = true;
    win.show();
  },

  onSetSingleWorkGbn: function (location, record) {
    var me = this;

    me.rRecord.set(location.dataIndex, record.get('COL_NAME'));
    me.rRecord.set('GBN_CODE', record.get('COL_SEQ'));

    me.rRecord.set('SELECT', me.rRecord.dirty);
  },

  onOpen_EA_EXE_ID: function (view, rowIndex, colIndex, item, e, record) {
    var me = this;

    view.setSelection(record);

    let win;
    try {
      win = Ext.create('iPlusERP.view.GW.WGW000.FrmEA105Window');
      win.show();

      win.getController().onSet_EA_EXE_ID2(record);
    } catch (e) {
      Ext.Msg.alert(
        replaceLocale(TITLE_INFO),
        replaceLocale('서비스 준비중..'),
      );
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
      case 'btn_ArrowLeft': {
        me.onArrowLeft(btn);
        break;
      }
      case 'btn_ArrowRight': {
        me.onArrowRight(btn);
        break;
      }
    }
  },

  onArrowLeft: function (btn) {
    var me = this;

    me.onSet_FinishDT_DATE('l');
  },

  onArrowRight: function (btn) {
    var me = this;

    me.onSet_FinishDT_DATE('r');
  },

  onSet_FinishDT_DATE: function (inr) {
    var me = this;

    var YEAR = me.getView().down('#df_year').getValue();
    if (inr == 'l') {
      YEAR.setFullYear(YEAR.getFullYear() - 1);
    } else if (inr == 'r') {
      YEAR.setFullYear(YEAR.getFullYear() + 1);
    }
    me.getView().down('#df_year').setValue(YEAR);
    me.onView();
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
      me.onSet_BtnText(btn, '작성일', menu);
    } else if (btn.itemId == 'btn_SearchDate02') {
      me.onSet_BtnText(btn, '발생일', menu);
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
