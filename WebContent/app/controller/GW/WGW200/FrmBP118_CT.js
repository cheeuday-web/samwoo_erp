Ext.define('iPlusERP.controller.GW.WGW200.FrmBP118_CT', {
  extend: 'Ext.app.ViewController',

  alias: 'controller.FrmBP118_CT',

  btnFlag: false,
  rClickField: false,

  init: function () {
    this.control({
      FrmBP118: {},
      'FrmBP118 menu': {
        show: this.onMenu_Show,
        click: this.onMenu_Click,
        mouseover: this.onMenu_MouseOver,
      },
      'FrmBP118 button': {
        click: this.onBtn_Click,
      },
      'FrmBP118 textfield': {
        keydown: this.onKeyDown,
      },
    });

    this.onLfn_Get_DocuStdCtrl();
    this.onGvar_isSysSuperUser();
    this.onView();
  },

  onKeyDown: function (textfield, event, options) {
    var me = this;

    if (event.getKey() == event.ENTER) {
      var btn = me.getView().down('#btn_Search');
      this.onView_SearchField(btn);
    }
  },

  onLfn_Get_DocuStdCtrl: function () {
    var me = this;

    var store = Ext.getStore('common.store_Function');
    store.load({
      url:
        Ext.manifest.api_url +
        '/com/GroupWare/W0115/jvFrmST104_GET_SYSTEM_AUTH_FLAG',
      params: {
        CTRL_CODE: 'SY0008',
        EMPLOYEE_NO: gUserId,
      },
      callback: function (records, op, success) {
        if (success) {
          if (records[0].get('CNT') > 0) {
            me.btnFlag = true;
            me.getView().down('#btnNew').setDisabled(false);
            me.getView().down('#btnModify').setDisabled(false);
          }
        }
      },
    });
    //		var storeLfn_Get_DocuStdCtrl = this.getViewModel().getStore('Lfn_Get_DocuStdCtrl');
    //		storeLfn_Get_DocuStdCtrl.load({
    //			params: {
    //				EMPLOYEE_NO: gUserId
    //			},
    //			callback: function(records, operation, success) {
    //				if (success) {
    //					var rec = storeLfn_Get_DocuStdCtrl.getAt(0);
    //					if (Number(rec.get('CNT')) > 0) {
    //						me.btnFlag = true;
    //
    //						me.getView().down('#btnNew').setDisabled(false);
    //						me.getView().down('#btnModify').setDisabled(false);
    //					}
    //				}
    //			}
    //		});
  },

  onGvar_isSysSuperUser: function () {
    var me = this;

    if (gSuperUser) {
      me.getView().down('#btnSet').setDisabled(false);
    }
  },

  onView: function () {
    var me = this;

    var store = this.getViewModel().getStore('store_01');
    store.load({
      params: {
        USER_ID: gUserId,
        COL_SEQ: me.getView().down('#cbo_COL').getValue(),
        DOCU_CODE: me.getView().down('#tf_FILE_NO').getValue(),
        DOCU_NAME: me.getView().down('#tf_FILE_NAME').getValue(),
        REG_MAN_NAME: me.getView().down('#tf_REG_MAN_NAME').getValue(),
        TODATE: Ext.util.Format.date(
          me.getView().down('#df_Search01_ToDate').getValue(),
          'Ymd'
        ),
        FROMDATE: Ext.util.Format.date(
          me.getView().down('#df_Search01_FromDate').getValue(),
          'Ymd'
        ),
        CHK: me.getView().down('#cbo_STATUS_GBN1').getValue(),
      },
      callback: function (records, operation, success) {
        if (success) {
        }
      },
    });
  },

  onitemdblclick: function (dv, record, item, index, e) {
    var me = this;

    if (me.btnFlag) {
      var win;
      if (!win) {
        win = Ext.create('iPlusERP.view.GW.WGW200.FrmBP118_01_Window');
        win.getController().onSet_Docu_Info(me, record.get('DOCU_CODE').trim());
      }
      win.show();
    }
  },

  onBtnNew: function () {
    var me = this;

    var win;
    if (!win) {
      win = Ext.create('iPlusERP.view.GW.WGW200.FrmBP118_01_Window');
      win.getController().onSetView(me);
    }
    win.show();
  },

  onBtnModify: function () {
    var me = this;

    var grid = me.getView().down('grid');
    var sm = grid.getSelectionModel().getSelection()[0];
    if (sm) {
      var win;
      if (!win) {
        win = Ext.create('iPlusERP.view.GW.WGW200.FrmBP118_01_Window');
        win.getController().onSet_Docu_Info(me, sm.get('DOCU_CODE').trim());
      }
      win.show();
    }
  },

  onBtnSet: function () {
    var me = this;

    var win;
    if (!win) {
      win = Ext.create('iPlusERP.view.GW.WGW200.FrmBP118_03_Window');
    }
    win.show();
  },

  onChange: function (field, nValue, oValue) {
    var me = this;

    me.getView().down('#date_01').setDisabled(!nValue);
    me.getView().down('#date_02').setDisabled(!nValue);
  },

  onExcel: function (btn) {
    var me = this;

    var grid = me.getView().down('grid');
    var store = grid.getStore();

    if (store.getCount() > 0) {
      grid.saveDocumentAs({
        type: 'xlsx',
        title: '문서관리 List',
        fileName: '문서관리 List.xlsx',
        includeSummary: true,
      });
    }
  },

  onManual: function () {
    var me = this;

    var url = manualUrl + 'manualFrmBP107.pdf';

    window.open(url, '_blank');
  },

  gridCommon_RMenu: function (dataview, record, item, index, e, eOpts) {
    var me = this;

    e.stopEvent();

    this.menu = '';

    if (!this.menu) {
      this.menu = Ext.create(
        'iPlusERP.view.common.ContextMenu.gridCommon_ContextMenu_09'
      );
      this.menu.fireEvent(
        'onSetView',
        this,
        record.get('FILE_EXT').trim(),
        record.get('BASE_NAME').trim(),
        '04'
      );
    }
    this.menu.showAt(e.getXY());
  },

  onOpenDocu: function (grid, rowIndex, colIndex) {
    var me = this;

    grid.getSelectionModel().select(rowIndex);
    var sm = grid.getSelectionModel().getSelection()[0];

    var win;
    if (!win) {
      win = Ext.create('iPlusERP.view.common.window.FrmSY109_Window');
      win
        .getController()
        .onSetView_05(
          this,
          sm.get('DOCU_CODE').trim(),
          sm.get('VERSION').trim()
        );
    }
    win.show();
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

  onBtn_Menu_Click: function (menu) {
    var me = this;

    var btn = menu.up('button');

    if (btn.itemId == 'btn_SearchDate01') {
      me.onSet_BtnText(btn, '등록일', menu);
    }
  },

  onSet_BtnText: function (btn, defaultText, menu) {
    var me = this;

    var settingDate = getServerDateSync(),
      toDate = getServerDateSync(),
      fromDate = getServerDateSync(),
      gubun = menu.gubun;

    if (gubun == '00') {
      settingText = defaultText;
      toDate.setMonth(toDate.getMonth() - 12);

      if (
        btn.itemId == 'btn_SearchDate02' ||
        btn.itemId == 'btn_SearchDate03'
      ) {
        toDate = null;
        fromDate = null;
      }
      me.getView()
        .down('#' + btn.dfLink + '_ToDate')
        .setValue(toDate);
      me.getView()
        .down('#' + btn.dfLink + '_FromDate')
        .setValue(fromDate);
    } else {
      if (gubun == '01') {
        toDate.setDate(toDate.getDate() - 1);
      } else if (gubun == '02') {
        toDate.setDate(toDate.getDate() - 7);
      } else if (gubun == '03') {
        toDate.setMonth(toDate.getMonth() - 1);
      } else if (gubun == '04') {
        toDate.setFullYear(toDate.getFullYear() - 1);
      } else if (gubun == '05') {
        toDate = me
          .getView()
          .down('#' + btn.dfLink + '_ToDate')
          .getValue();
        fromDate = me
          .getView()
          .down('#' + btn.dfLink + '_FromDate')
          .getValue();
        menu.ownerCt.hide();
      }

      me.getView()
        .down('#' + btn.dfLink + '_ToDate')
        .setValue(toDate);
      me.getView()
        .down('#' + btn.dfLink + '_FromDate')
        .setValue(fromDate);

      toDate = me
        .getView()
        .down('#' + btn.dfLink + '_ToDate')
        .getValue();
      fromDate = me
        .getView()
        .down('#' + btn.dfLink + '_FromDate')
        .getValue();

      settingText =
        defaultText +
        ' ' +
        Ext.util.Format.date(toDate, 'Y/m/d') +
        '~' +
        Ext.util.Format.date(fromDate, 'Y/m/d');
    }

    btn.setText(settingText);

    me.onView();
  },

  onView_SearchField: function (btn) {
    var me = this;

    var search2 = me.getView().down('#tf_FILE_NAME').getValue(),
      search3 = me.getView().down('#tf_FILE_NO').getValue(),
      search4 = me.getView().down('#tf_REG_MAN_NAME').getValue();

    if (search2 || search3 || search4) {
      btn.up('button').setText('검색어 설정됨');
    } else {
      btn.up('button').setText('검색어');
    }

    var menu = btn.up('toolbar').ownerCt;
    menu.hide();

    me.onView();
  },

  onReset_SearchField: function (btn) {
    var me = this;

    btn.up('button').setText('검색어');

    me.getView().down('#tf_FILE_NAME').setValue('');
    me.getView().down('#tf_FILE_NO').setValue('');
    me.getView().down('#tf_REG_MAN_NAME').setValue('');
  },

  onView_OptionField: function (btn) {
    var me = this;

    var opt1 = me.getView().down('#cbo_COL').getValue(),
      opt2 = me.getView().down('#cbo_STATUS_GBN1').getValue();

    if (opt1 || opt2) {
      btn.up('button').setText('선택사항 설정됨');
    } else {
      btn.up('button').setText('선택사항');
    }

    var menu = btn.up('toolbar').ownerCt;
    menu.hide();

    me.onView();
  },

  onReset_OptionField: function (btn) {
    var me = this;

    btn.up('button').setText('선택사항');

    me.getView().down('#cbo_COL').setValue(null);
    me.getView().down('#cbo_STATUS_GBN1').setValue('0');
  },

  onMenu_Show: function (menu, item) {
    var me = this;

    var btn = menu.up('button');
    if (!btn.ytype) {
      return;
    }

    me.rClickField = false;
  },

  onMenu_Click: function (menu, item) {
    var me = this;

    var btn = menu.up('button');
    if (!btn.ytype) {
      return;
    }

    if (item && item.xtype == 'textfield') {
      me.rClickField = item;
    }
  },

  onMenu_MouseOver: function (menu, item) {
    var me = this;

    var btn = menu.up('button');
    if (!btn.ytype) {
      return;
    }

    if (me.rClickField) {
      me.rClickField.focus();
      return;
    }
  },
});
