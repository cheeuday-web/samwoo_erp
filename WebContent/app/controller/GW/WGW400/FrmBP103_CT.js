Ext.define('iPlusERP.controller.GW.WGW400.FrmBP103_CT', {
  extend: 'Ext.app.ViewController',

  alias: 'controller.FrmBP103_CT',

  rClickField: false,

  init: function () {
    this.control({
      FrmBP103: {
        boxready: this.onBoxReady,
        show: this.onShow,
      },
      'FrmBP103 grid': {
        itemdblclick: 'onItemdblclick',
      },
      'FrmBP103 menu': {
        show: this.onMenu_Show,
        click: this.onMenu_Click,
      },
      'FrmBP103 menu textfield': {
        focusenter: this.onFocusEnter,
      },
      'FrmBP103 button': {
        click: this.onBtn_Click,
      },
      'FrmBP103 textfield': {
        keydown: this.onKeyDown,
      },
    });
  },

  onBoxReady: function () {
    var me = this;

    if (gUsrCls == 'S') {
      me.getView().down('#btn_OptionReset').setHidden(true);
      me.getView().down('#tf_NOTICE_GBN').setReadOnly(true);
      if (gMolCls == 'PU') {
        me.getView().down('#tf_NOTICE_GBN').setValue('1,2,3');
      }
    }
  },

  onShow: function () {
    var me = this;

    this.onView();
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
          }

          // 삭제 관련 버튼 권한을 부여
          if (
            records[0].get('DEFAULT_CHECK04_FLAG') == '1' &&
            records[0].get('DEFAULT_CHECK04') == '1'
          ) {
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

  onView: function () {
    var me = this;

    var storeFrmBP103_01 = this.getViewModel().getStore('store_01');
    storeFrmBP103_01.load({
      params: {
        TODATE1: Ext.util.Format.date(
          me.getView().down('#df_Search01_ToDate').getValue(),
          'Ymd'
        ),
        FROMDATE1: Ext.util.Format.date(
          me.getView().down('#df_Search01_FromDate').getValue(),
          'Ymd'
        ),
        EMPLOYEE_NO: gUserId,
        EMP_NAME: me.getView().down('#tf_REG_MAN_NAME').getValue(),
        TITLE_NAME: me.getView().down('#tf_TITLE_NAME').getValue(),
        STATUS_GBN: me.getView().down('#tf_NOTICE_GBN').getValue().toString(),
        USR_CLS: gUsrCls,
      },
      callback: function (records, operation, success) {
        if (success) {
        }
      },
    });
  },

  onItemdblclick: function (grid, record, item, index, e, eOpts) {
    var me = this;

    var tabPanel = Ext.getCmp('ContentPanel');
    onCreateTap('FrmBP115_Viewer', replaceLocale('공지사항 보기'));
    tabPanel
      .getActiveTab()
      .down('#cp_Depth')
      .setHtml(
        '<ul class="devsite-breadcrumb-item"><i class="fas fa-circle"></i><li>' +
          me.getView().title +
          '</li><li>' +
          replaceLocale('공지사항 보기') +
          '</li></ul>'
      );
    tabPanel
      .getActiveTab()
      .down('#fieldValueFrmBP115_01')
      .setValue(record.data.NUMBER);

    if (gUserId == record.data.EMPLOYEE_NO) {
      tabPanel.getActiveTab().down('#onReg').setHidden(false);
      tabPanel.getActiveTab().down('#onDelete').setHidden(false);
      tabPanel.getActiveTab().down('#onOtherSave').setHidden(false);
      tabPanel.getActiveTab().down('#btn_Mode').setHidden(false);
      tabPanel.getActiveTab().down('#filefieldFrmBP115_01').setHidden(false);
      tabPanel
        .getActiveTab()
        .down('#checkboxfieldFrmBP115_Viewer_02')
        .setReadOnly(false);
      tabPanel
        .getActiveTab()
        .down('#fieldValueFrmBP115_Viewer_04')
        .setReadOnly(false);
      tabPanel
        .getActiveTab()
        .down('#fieldValueFrmBP115_Viewer_05')
        .setReadOnly(false);
      tabPanel
        .getActiveTab()
        .down('#fieldValueFrmBP115_Viewer_08')
        .setReadOnly(false);
    }
    tabPanel.getActiveTab().getController().onView();
  },

  onExcel: function (btn) {
    var me = this;

    var grid = me.getView().down('grid');
    var store = grid.getStore();

    if (store.getCount() > 0) {
      grid.saveDocumentAs({
        type: 'xlsx',
        title: replaceLocale('공지사항'),
        fileName: '공지사항.xlsx',
        includeSummary: true,
      });
    }
  },

  onManual: function () {
    var me = this;

    var url = manualUrl + 'manualFrmBP103.pdf';

    window.open(url, '_blank');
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
      me.onSet_BtnText(btn, replaceLocale('작성일'), menu);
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
      toDate.setFullYear(toDate.getFullYear() - 1);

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

    var search3 = me.getView().down('#tf_REG_MAN_NAME').getValue(),
      search4 = me.getView().down('#tf_TITLE_NAME').getValue();

    if (search3 || search4) {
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

    // me.getView().down('#tf_EA_EXE_ID').setValue('');
    me.getView().down('#tf_REG_MAN_NAME').setValue('');
    me.getView().down('#tf_TITLE_NAME').setValue('');
  },

  onView_OptionField: function (btn) {
    var me = this;

    var opt1 = me.getView().down('#tf_NOTICE_GBN').getValue();

    if (opt1.length > 0) {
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

    me.getView().down('#tf_NOTICE_GBN').setValue(null);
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
});
