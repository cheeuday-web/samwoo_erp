Ext.define('iPlusERP.view.CO.WCO400.WCO402Controller', {
  extend: 'Ext.app.ViewController',
  alias: 'controller.WCO402',

  init: function () {
    this.control({
      WCO402: {},
    });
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
            me.onViewGrid_01(); // 업체별 최종접속정보
            // me.onViewGrid_02(); // 발주접수실태현황
            me.onViewGrid_03(); // 메일발송로그현황
            // me.onViewGrid_04(); // 발주전송로그현황
            me.onViewGrid_05(); // SRM모니터링현황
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

  onView: function () {
    var me = this;

    var tabpanel = me.getView().down('tabpanel');
    var tabIndex = tabpanel.items.indexOf(tabpanel.getActiveTab());

    if (tabIndex == 0) {
      me.onViewGrid_01(); // 업체별 최종접속정보
    } else if (tabIndex == 1) {
      me.onViewGrid_02(); // 발주접수실태현황
    } else if (tabIndex == 2) {
      me.onViewGrid_03(); // 메일발송로그
    } else if (tabIndex == 3) {
      me.onViewGrid_04(); // 발주전송로그현황
    } else if (tabIndex == 4) {
      me.onViewGrid_05(); // SRM모니터링현황
    } else if (tabIndex == 5) {
      me.onViewGrid_06(); // ERP데이터점검현황
    }
  },

  onViewGrid_01: function () {
    var me = this;

    var grid = this.getView().lookup('grid_01');
    var store = this.getViewModel().getStore('gridStore_01');
    store.load({
      params: {
        TO_DATE: Ext.util.Format.date(
          me.getView().down('#df_Start').value,
          'Ymd'
        ),
        FROM_DATE: Ext.util.Format.date(
          me.getView().down('#df_End').value,
          'Ymd'
        ),
        VD_NM: '',
        VIEW_GBN: me.getView().down('#cbf_viewGbn').getValue() ? '1' : '0',
      },
      callback: function (records, operation, success) {
        if (success) {
        }
      },
    });
  },

  onViewGrid_02: function () {
    var me = this;

    var grid = this.getView().lookup('grid_02');
    var store = this.getViewModel().getStore('gridStore_02');
    store.load({
      params: {
        ORG_CD: me.getView().down('#cbo_Org').getValue(),
        TO_DATE: Ext.util.Format.date(
          me.getView().down('#df_Start2').value,
          'Ymd'
        ),
        FROM_DATE: Ext.util.Format.date(
          me.getView().down('#df_End2').value,
          'Ymd'
        ),
        VD_NM: '',
      },
      callback: function (records, operation, success) {
        if (success) {
        }
      },
    });
  },

  onViewGrid_03: function () {
    var me = this;

    var grid = this.getView().lookup('grid_03');
    var store = this.getViewModel().getStore('gridStore_03');
    store.load({
      params: {
        TO_DATE: Ext.util.Format.date(
          me.getView().down('#df_Start3').value,
          'Ymd'
        ),
        FROM_DATE: Ext.util.Format.date(
          me.getView().down('#df_End3').value,
          'Ymd'
        ),
      },
      callback: function (records, operation, success) {
        if (success) {
        }
      },
    });
  },

  onViewGrid_04: function () {
    var me = this;

    var grid = this.getView().lookup('grid_04');
    var store = this.getViewModel().getStore('gridStore_04');
    store.load({
      params: {
        FROM_DATE: Ext.util.Format.date(
          me.getView().down('#df_Start4').getValue(),
          'Ymd'
        ),
        TO_DATE: Ext.util.Format.date(
          me.getView().down('#df_End4').getValue(),
          'Ymd'
        ),
        SEARCH_NAME: me.getView().down('#searchField4').getValue(),
      },
      callback: function (records, operation, success) {
        if (success) {
        }
      },
    });
  },

  onViewGrid_05: function () {
    var me = this;

    var grid = this.getView().lookup('grid_05');
    var store = this.getViewModel().getStore('gridStore_05');
    store.load({
      params: {
        FROM_DATE: Ext.util.Format.date(
          me.getView().down('#df_Start5').getValue(),
          'Ymd'
        ),
        TO_DATE: '',
        SEARCH_NAME: '',
      },
      callback: function (records, operation, success) {
        if (success) {
        }
      },
    });
  },

  onViewGrid_06: function () {
    var me = this;

    for (var i = 1; i < 6; i++) {
      var store = this.getViewModel().getStore(`gridStoreDiff_0${i}`);

      store.load({
        params: {
          FROM_DATE: Ext.util.Format.date(
            me.getView().down('#df_Start6').getValue(),
            'Ymd'
          ),
          TO_DATE: '',
          SEARCH_NAME: '',
        },
        callback: function (records, operation, success) {
          if (success) {
          }
        },
      });
    }
  },

  onActionDetailMail: function (
    view,
    rowIndex,
    colIndex,
    item,
    e,
    record,
    row
  ) {
    var me = this;

    const win = Ext.create('Ext.window.Window', {
      title: replaceLocale('내용'),
      bodyPadding: 10,
      layout: 'center',
      items: [
        {
          xtype: 'box',
          html: record.get('SND_SUBJECT'),
        },
      ],
    });
    win.show();
  },

  onSendFlagChange: function (btn) {
    var me = this;

    const grid = btn.up('grid');
    const store = grid.getStore();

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

      if (record.dirty) {
        record.set('OPMAN_CODE', gUserId);
        record.set('IUD', 'IU');
      }
    }

    Ext.MessageBox.show({
      title: replaceLocale('알림'),
      msg: replaceLocale(
        '변경 사항을 저장할까요?<br>강제로 발송여부를 체크할 경우 메일이 발송되지 않습니다.'
      ),
      buttons: Ext.Msg.YESNO,
      icon: Ext.MessageBox.INFO,
      fn: function (msg) {
        if (msg == 'yes') {
          store.sync({
            success: function () {
              showToast(replaceLocale(TITLE_INFO), replaceLocale(MESSAGE_REG));
              me.onView();
            },
            callback: function () {},
          });
        }
      },
    });
  },
});
