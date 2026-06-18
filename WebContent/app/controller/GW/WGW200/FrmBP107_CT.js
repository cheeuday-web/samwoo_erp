Ext.define('iPlusERP.controller.GW.WGW200.FrmBP107_CT', {
  extend: 'Ext.app.ViewController',

  alias: 'controller.FrmBP107_CT',

  btnFlag: false,
  rClickField: false,

  init: function () {
    this.control({
      FrmBP107: {
        boxready: 'onBoxReady',
      },
      'FrmBP107 grid': {
        cellclick: 'onCellClick_File',
      },
      'FrmBP107 menu': {
        show: this.onMenu_Show,
        click: this.onMenu_Click,
      },
      'FrmBP107 menu textfield': {
        focusenter: this.onFocusEnter,
      },
      'FrmBP107 button': {
        click: this.onBtn_Click,
      },
      'FrmBP107 textfield': {
        keydown: this.onKeyDown,
      },
    });

    // this.onLfn_Get_DocuStdCtrl();
    // this.onGvar_isSysSuperUser();
  },

  onBoxReady: function () {
    var me = this;

    me.onView();
  },

  onBoxReady_ToolBar: function (toolbar) {
    var me = this;

    var store = Ext.create('Ext.data.Store', {
      proxy: {
        type: 'ajax',
        url:
          Ext.manifest.api_url +
          '/com/common/jvStoreFunction_Get_CommonToolbar_Auth',
        reader: {
          type: 'json',
          rootProperty: 'data',
        },
      },
    });

    store.load({
      params: {
        USERID: gUserId,
        MODULE_ID: me.getViewModel().get('MODULE_ID')
          ? me.getViewModel().get('MODULE_ID')
          : '',
        FORM_ID: me.getViewModel().get('FORM_ID')
          ? me.getViewModel().get('FORM_ID')
          : '',
      },
      callback: function (records, op, success) {
        if (success) {
          if (records.length == 0) {
            return;
          }

          // 신규 관련 버튼 권한을 부여
          if (
            records[0].get('DEFAULT_CHECK01_FLAG') == '1' &&
            records[0].get('DEFAULT_CHECK01') == '1'
          ) {
            me.getView().down('#onNew').setHidden(false);
          }

          // 조회 관련 버튼 권한을 부여
          if (
            records[0].get('DEFAULT_CHECK02_FLAG') == '1' &&
            records[0].get('DEFAULT_CHECK02') == '1'
          ) {
            me.getView().down('#onView').setHidden(false);
          }

          // 저장 관련 버튼 권한을 부여
          if (
            records[0].get('DEFAULT_CHECK03_FLAG') == '1' &&
            records[0].get('DEFAULT_CHECK03') == '1'
          ) {
            me.getView().down('#onModify').setHidden(false);
          }

          // 삭제 관련 버튼 권한을 부여
          if (
            records[0].get('DEFAULT_CHECK04_FLAG') == '1' &&
            records[0].get('DEFAULT_CHECK04') == '1'
          ) {
            me.getView().down('#onDelete').setHidden(false);
          }

          // 인쇄 관련 버튼 권한을 부여
          if (
            records[0].get('DEFAULT_CHECK05_FLAG') == '1' &&
            records[0].get('DEFAULT_CHECK05') == '1'
          ) {
          }

          // 엑셀 관련 버튼 권한을 부여
          if (
            records[0].get('DEFAULT_CHECK06_FLAG') == '1' &&
            records[0].get('DEFAULT_CHECK06') == '1'
          ) {
          }
        }
      },
    });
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

    var store = Ext.create('Ext.data.Store', {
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
      params: {
        CTRL_CODE: 'SY0007',
        EMPLOYEE_NO: gUserId,
      },
      callback: function (records, op, success) {
        if (success) {
          if (records[0].get('CNT') > 0) {
            me.btnFlag = true;
            Ext.getCmp('btnNew_FrmBP107').setDisabled(false);
            Ext.getCmp('btnModify_FrmBP107').setDisabled(false);
          }
        }
      },
    });
  },

  onGvar_isSysSuperUser: function () {
    var me = this;

    if (gSuperUser) {
      Ext.getCmp('btnOption_FrmBP107').setDisabled(false);
    }
  },

  onView: function () {
    var me = this;

    var storeFrmBP107_01 = this.getViewModel().getStore('storeFrmBP107_01');
    storeFrmBP107_01.load({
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
        GUBUN: '02',
        USR_CLS: gUsrCls,
      },
      callback: function (records, operation, success) {
        if (success) {
        }
      },
    });
  },

  onDelete: function () {
    var me = this;

    let removeRecords = [];
    const store = me.getViewModel().getStore('storeFrmBP107_01');
    store.each(function (record) {
      if (record.data.DELETE) {
        record.set('IUD', 'D');
        record.set('OPMAN_CODE', gUserId);
        removeRecords.push(record);
      }
    });

    if (removeRecords.length == 0) {
      Ext.Msg.alert(
        replaceLocale('알림'),
        replaceLocale('삭제 대상을 선택하세요.')
      );
      return;
    }

    Ext.MessageBox.show({
      title: replaceLocale('알림'),
      msg: replaceLocale('선택한 대상을 삭제하시겠습니까?'),
      buttons: Ext.Msg.YESNO,
      icon: Ext.MessageBox.INFO,
      buttonText: {
        yes: replaceLocale('예'),
        no: replaceLocale('아니요'),
      },
      fn: function (btn) {
        if (btn == 'yes') {
          store.remove(removeRecords);
          store.sync({
            success: function () {
              Ext.Msg.alert(
                replaceLocale('알림'),
                replaceLocale('삭제하였습니다.')
              );
            },
          });
        }
      },
    });
  },

  onitemdblclick: function (dv, record, item, index, e) {
    var me = this;

    if (me.btnFlag) {
      var win;
      if (!win) {
        win = Ext.create('iPlusERP.view.GW.WGW200.FrmBP107_01_Window');
        Ext.getCmp('fieldValueFrmBP107_01_Window_01').setValue(
          record.get('DOCU_CODE')
        );
      }
      win.getController().rDocuCode = record.get('DOCU_CODE');
      win.getController().rGubun = '02';
      win.show();
      win.on('close', function () {
        me.onView();
      });
    }
  },

  onBtnNew: function () {
    var me = this;

    var win;
    if (!win) {
      win = Ext.create('iPlusERP.view.GW.WGW200.FrmBP107_01_Window');
    }
    win.getController().rGubun = '02';
    win.show();
    win.on('close', function () {
      me.onView();
    });
  },

  onBtnModify: function () {
    var me = this;

    var sm = Ext.getCmp('gridFrmBP107_01')
      .getSelectionModel()
      .getSelection()[0];
    if (sm) {
      var win;
      if (!win) {
        win = Ext.create('iPlusERP.view.GW.WGW200.FrmBP107_01_Window');
        Ext.getCmp('fieldValueFrmBP107_01_Window_01').setValue(
          sm.get('DOCU_CODE')
        );
      }
      win.getController().rDocuCode = sm.get('DOCU_CODE');
      win.getController().rGubun = '02';
      win.show();
      win.on('close', function () {
        me.onView();
      });
    }
  },

  onBtnSet: function () {
    var me = this;

    var win;
    if (!win) {
      win = Ext.create('iPlusERP.view.GW.WGW200.FrmBP107_03_Window');
    }
    win.show();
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
        'iPlusERP.view.common.ContextMenu.gridCommon_ContextMenu_01'
      );
      this.menu.fireEvent(
        'onSetView',
        this,
        record.get('FILE_EXT').trim(),
        record.get('BASE_NAME').trim(),
        '02'
      );
    }
    this.menu.showAt(e.getXY());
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
      me.onSet_BtnText(btn, replaceLocale('등록일'), menu);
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
      btn.up('button').setText(replaceLocale('검색어 설정됨'));
    } else {
      btn.up('button').setText(replaceLocale('검색어'));
    }

    var menu = btn.up('toolbar').ownerCt;
    menu.hide();

    me.onView();
  },

  onReset_SearchField: function (btn) {
    var me = this;

    btn.up('button').setText(replaceLocale('검색어'));

    me.getView().down('#tf_FILE_NAME').setValue('');
    me.getView().down('#tf_FILE_NO').setValue('');
    me.getView().down('#tf_REG_MAN_NAME').setValue('');
  },

  onView_OptionField: function (btn) {
    var me = this;

    var opt1 = me.getView().down('#cbo_COL').getValue(),
      opt2 = me.getView().down('#cbo_STATUS_GBN1').getValue();

    if (opt1 || opt2) {
      btn.up('button').setText(replaceLocale('선택사항 설정됨'));
    } else {
      btn.up('button').setText(replaceLocale('선택사항'));
    }

    var menu = btn.up('toolbar').ownerCt;
    menu.hide();

    me.onView();
  },

  onReset_OptionField: function (btn) {
    var me = this;

    btn.up('button').setText(replaceLocale('선택사항'));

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
    if (btn && !btn.ytype) {
      return;
    }

    if (item && item.xtype == 'textfield') {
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

  onCellClick_File: function (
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

    var dataIndex = view.getGridColumns()[cellIndex].dataIndex;
    if (dataIndex == 'DOCU_NAME' && record.get('DOWNLOAD_TERM_FLAG') != '1') {
      var DOCU_CODE = record.get('DOCU_CODE').trim();
      var DOCU_NAME = record.get('DOCU_NAME').trim();
      var FILE_EXT = record.get('FILE_EXT').trim();
      var VERSION = record.get('VERSION').trim();

      var url =
        Ext.manifest.api_url +
        '/com/etc/jvFileDownload2?FileCode=' +
        DOCU_CODE +
        '&FileName=' +
        encodeURIComponent(DOCU_NAME) +
        '&FileExt=' +
        FILE_EXT +
        '&GubunCode=02';

      me.onTDO704S_02_IUD(DOCU_CODE, VERSION, url); // 열람이력
    }
  },

  onTDO704S_02_IUD: function (DOCU_CODE, VERSION, url) {
    var myObj = {
      DOCU_CODE: DOCU_CODE,
      VERSION: VERSION,
      VIEW_SEQ: 0,
      EMPLOYEE_NO: gUserId,
      VIEW_TIME: Ext.util.Format.date(getServerDateSync(), 'YmdHi'),
      JIKWI: gLevelName,
      IUD: 'I',
    };

    Ext.Ajax.request({
      url: Ext.manifest.api_url + '/com/common/jvStoreFunction_TDO704S_02_IUD',
      method: 'POST',
      async: false,
      params: {
        data: Ext.util.JSON.encode(myObj),
      },
      success: function (fp, res) {
        window.open(url, '_self');
      },
      failure: function (response, request) {
        Ext.Msg.alert(
          replaceLocale('알림'),
          replaceLocale('열람이력을 등록하는중에 문제가 발생하였습니다.') +
            '<br>' +
            replaceLocale('계속 문제가 발생할 경우 관리자에게 문의하세요.')
        );
      },
    });
  },
});
