Ext.define('iPlusERP.view.CO.WCO400.WCO401Controller', {
  extend: 'Ext.app.ViewController',
  alias: 'controller.WCO401',

  rRecord: false,

  init: function () {
    this.control({
      WCO401: {
        boxready: 'onBoxReady',
      },
      'WCO401 #grid_Schedule': {
        select: 'onSelect',
      },
      'WCO401 #grid_ErrorLog': {
        cellclick: 'onCellClick_ErrorLog',
      },
    });
  },

  onBoxReady: function () {
    var me = this;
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
            me.onView();
          }

          // 저장 관련 버튼 권한을 부여
          if (
            records[0].get('DEFAULT_CHECK03_FLAG') == '1' &&
            records[0].get('DEFAULT_CHECK03') == '1'
          ) {
            me.getView().down('#onExe').setHidden(false);
            me.getView().down('#onReg').setHidden(false);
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

  onReg: function (btn) {
    var me = this;

    const form = btn.up('form').getForm();

    if (!form.isValid()) {
      Ext.Msg.alert(
        replaceLocale('알림'),
        replaceLocale('스케줄러 정보의 필수값을 입력하세요.')
      );
      return;
    }

    form.submit({
      url: Ext.manifest.api_url + '/com/CO/WCO400/jvWCO401_01_IUD',
      params: {
        SYS_ID: gSysId,
        OPMAN_CODE: gUserId,
        IUD: 'IU',
      },
      waitMsg: btn.text + '중...',
      success: function (fp, res) {
        showToast(
          replaceLocale('알림'),
          btn.text + replaceLocale(' 하였습니다.')
        );
        me.onView();
      },
      failure: function (response, request) {
        Ext.Msg.alert(
          replaceLocale('알림'),
          btn.text +
            replaceLocale('하는 중에 문제가 발생했습니다.') +
            '<br>' +
            replaceLocale('계속 문제가 발생할 경우 관리자에게 문의하세요.')
        );
        return;
      },
    });
  },

  onReset: function () {
    var me = this;

    me.rRecord = false;

    const form = me.getView().down('form').getForm();
    form.reset();

    me.onView_ScheduleExe();
  },

  onView: function () {
    var me = this;

    const grid = me.getView().down('#grid_Schedule');
    const store = me.getViewModel().getStore('gridStore_Schedule');

    store.load({
      params: {
        SYS_ID: gSysId,
      },
      callback: function (records, op, success) {
        if (success) {
          if (records.length == 0) {
            me.onReset();
            return;
          }
          var findRecord = store.findRecord(
            'SCHE_NO',
            me.rRecord ? me.rRecord.data.SCHE_NO : ''
          );
          me.rSelect = findRecord ? store.indexOf(findRecord) : 0;
          grid.getView().focusRow(me.rSelect);
          grid.getSelectionModel().select(me.rSelect);
        }
      },
    });
  },

  onExe: function (btn) {
    var me = this;

    if (!me.rRecord) {
      Ext.Msg.alert(
        replaceLocale('알림'),
        replaceLocale('스케줄을 선택하세요.')
      );
      return;
    }

    const form = me.getView().down('form').getForm();
    if (!form.isValid()) {
      Ext.Msg.alert(
        replaceLocale('알림'),
        replaceLocale('스케줄러 정보 필수값을 입력하세요.')
      );
      return;
    }

    let sapUrl = '';
    let sapParams;
    let sapIfNm = me.rRecord.data.SAP_IF_NAME;

    sapUrl = Ext.manifest.api_url + '/com/Scheduler/' + sapIfNm;
    sapParams = {
      SYS_ID: gSysId,
      COMP_CD: gCompCd,
      LANG_CD: window.localStorage.getItem('lang'),
      SAPUSERID: 'bbdev01',
      SAPUSERPWD: 'blueblue',
      CODE_KEY: '',
      I_KURST: 'M',
      I_FDATE: Ext.util.Format.date(
        me.getView().down('#df_Start').value,
        'Ymd'
      ),
      I_TDATE: Ext.util.Format.date(me.getView().down('#df_End').value, 'Ymd'),
    };

    me.getView().getEl().mask(replaceLocale('스케줄러 실행중..'));

    Ext.Ajax.setTimeout(1200000);

    Ext.Ajax.request({
      url: sapUrl,
      params: sapParams,
      timeout: 1200000, // 20분
      success: function (response) {
        me.getView().getEl().unmask();

        Ext.Ajax.setTimeout(60000);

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

        showToast(
          replaceLocale('알림'),
          replaceLocale('스케줄러를 실행 하였습니다.')
        );
        me.onView_ScheduleExe();
        me.onView_ErrorLog();
      },
      failure: function (fp, res) {
        me.getView().getEl().unmask();
        Ext.Msg.alert(
          replaceLocale('알림'),
          replaceLocale('스케줄러 실행중에 문제가 발생했습니다.') +
            '<br>' +
            replaceLocale('계속 문제가 발생할 경우 관리자에게 문의하세요.')
        );
      },
    });
  },

  onSelect: function (rowModel, record) {
    var me = this;

    me.rRecord = record;

    // me.getView().down('#onExe').setDisabled(!me.rRecord.data.USE_YN);

    me.onSetFormSchedule();
    me.onView_ScheduleExe();
    me.onView_ErrorLog();
  },

  onSetFormSchedule: function () {
    var me = this;

    const form = me.getView().down('form').getForm();
    form.loadRecord(me.rRecord);
  },

  onView_ScheduleExe: function () {
    var me = this;

    const grid = me.getView().down('#grid_ScheduleExe');
    const store = me.getViewModel().getStore('gridStore_ScheduleExe');

    store.load({
      params: {
        SYS_ID: gSysId,
        SAP_IF_NAME: me.rRecord ? me.rRecord.data.SAP_IF_NAME : '',
      },
      callback: function (records, op, success) {
        if (success) {
        }
      },
    });
  },

  onView_ErrorLog: function () {
    var me = this;

    const grid = me.getView().down('#grid_ErrorLog');
    const store = me.getViewModel().getStore('gridStore_ErrorLog');

    store.load({
      params: {
        SYS_ID: gSysId,
        SAP_IF_NAME: me.rRecord ? me.rRecord.data.SAP_IF_NAME : '',
      },
      callback: function (records, op, success) {
        if (success) {
        }
      },
    });
  },

  onCellClick_ErrorLog: function (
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
    if (dataIndex == 'MESSAGE') {
      var win = Ext.create('Ext.window.Window', {
        title: replaceLocale('메시지'),
        width: '20%',
        height: '30%',
        layout: 'fit',
        bodyPadding: 5,
        items: [
          {
            xtype: 'form',
            flex: 1,
            layout: {
              type: 'vbox',
              align: 'stretch',
            },
            items: [
              {
                xtype: 'textareafield',
                //								fieldLabel: replaceLocale('메시지'),
                name: 'MESSAGE',
                editable: false,
                labelSeparator: '',
                labelStyle: 'margin-top: 10px;',
                flex: 1,
                width: '100%',
              },
            ],
          },
        ],
      });
      win.down('form').on('boxready', function (form) {
        form.getForm().loadRecord(record);
      });
      win.show();
    }
  },
});
