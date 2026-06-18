Ext.define('iPlusERP.controller.GW.WGW200.FrmBP107_03_Window_CT', {
  extend: 'Ext.app.ViewController',

  alias: 'controller.FrmBP107_03_Window_CT',

  init: function () {
    this.control({
      FrmBP107_03_Window: {
        show: this.onShow,
      },
      '#onReg': {
        click: this.onReg,
        render: function (btn) {
          btn.setDisabled(false);
        },
      },
      '#onClose': {
        click: this.onClose,
        render: function (btn) {
          btn.setDisabled(false);
        },
      },
    });
  },

  onShow: function () {
    var me = this;

    var i = 1;

    var store = this.getViewModel().getStore('GetTDO704S_03');
    store.load({
      callback: function (records, operation, success) {
        if (success) {
          store.each(function (rec) {
            me.getView()
              .down('#BASE_NAME' + i)
              .setValue(rec.get('BASE_NAME'));
            me.getView()
              .down('#EMPLOYEE_NO' + i)
              .setValue(rec.get('EMPLOYEE_NO'));

            i++;
          });
        }
      },
    });
  },

  onReg: function () {
    var me = this;

    var tCode = '';

    var form = me.getView().down('form').getForm();

    var BASE_NAME1 = me.getView().down('#BASE_NAME1').getValue();
    var BASE_NAME2 = me.getView().down('#EMPLOYEE_NO2').getValue();

    if (BASE_NAME1 == '' && BASE_NAME2 == '') {
      Ext.Msg.alert(
        '알림',
        '통제자를 선택하십시요. <br>4명의 통제자까지 설정할 수 있습니다.'
      );
      return;
    }

    for (var i = 1; i < 5; i++) {
      tCode = me
        .getView()
        .down('#EMPLOYEE_NO' + i)
        .getValue();
      for (var j = 1; j < 5; j++) {
        if (i != j) {
          var EMPLOYEE_NO = me
            .getView()
            .down('#EMPLOYEE_NO' + j)
            .getValue();
          if (EMPLOYEE_NO != '') {
            if (tCode == EMPLOYEE_NO) {
              me.getView()
                .down('#EMPLOYEE_NO' + j)
                .focus();
              Ext.Msg.alert('알림', '통제자가 중복되었습니다.');
              return;
            }
          }
        }
      }
    }

    if (form.isValid()) {
      me.onLfn_TDO704S_03_IUD();
    }
  },

  onLfn_TDO704S_03_IUD: function () {
    var me = this;

    for (var i = 1; i < 5; i++) {
      var EMPLOYEE_NO = me
        .getView()
        .down('#EMPLOYEE_NO' + i)
        .getValue()
        .trim();

      if (EMPLOYEE_NO != '') {
        var myObj = {
          SEQ: i,
          EMPLOYEE_NO: EMPLOYEE_NO,
          OPMAN_CODE: gUserId,
          OPTIME: Ext.util.Format.date(getServerDateSync(), 'YmdHi'),
          IUD: 'I',
        };

        Ext.Ajax.request({
          url:
            Ext.manifest.api_url + '/com/common/jvStoreFunction_TDO704S_03_IUD',
          method: 'POST',
          async: false,
          params: {
            data: Ext.util.JSON.encode(myObj),
          },
          success: function (response) {},
          failure: function () {
            Ext.Msg.alert(
              '알림',
              replaceLocale('잠시 네트워크에 장애가 발생하고 있습니다.') +
                '<br><br>' +
                replaceLocale('계속 문제가 발생할 경우 관리자에게 문의하세요.')
            );
          },
        });
      }
    }
    Ext.Msg.alert('알림', '저장되었습니다.');
  },

  onClose: function () {
    var me = this;

    Ext.getCmp('FrmBP107_03_Window').close();
  },

  onAddrMan1: function () {
    var me = this;

    var win;

    if (!win) {
      win = Ext.create('iPlusERP.view.common.window.FrmHR107_Window');
      win.getController().onSetView(me, '', '1');
    }
    win.show();
  },

  onAddrMan2: function () {
    var me = this;

    var win;

    if (!win) {
      win = Ext.create('iPlusERP.view.common.window.FrmHR107_Window');
      win.getController().onSetView(me, '', '2');
    }
    win.show();
  },

  onAddrMan3: function () {
    var me = this;

    var win;

    if (!win) {
      win = Ext.create('iPlusERP.view.common.window.FrmHR107_Window');
      win.getController().onSetView(me, '', '3');
    }
    win.show();
  },

  onAddrMan4: function () {
    var me = this;

    var win;

    if (!win) {
      win = Ext.create('iPlusERP.view.common.window.FrmHR107_Window');
      win.getController().onSetView(me, '', '4');
    }
    win.show();
  },

  onSetAddrMan: function (cSetName, cName, empNo, empName) {
    var me = this;

    me.getView()
      .down('#EMPLOYEE_NO' + cName)
      .setValue(empNo);
    me.getView()
      .down('#BASE_NAME' + cName)
      .setValue(empName);
  },

  onClearTriggerClick: function (field, ele, opts) {
    var me = this;

    if (field.itemId == 'BASE_NAME1') {
      me.getView().down('#EMPLOYEE_NO1').setValue('');
      me.getView().down('#BASE_NAME1').setValue('');
    } else if (field.itemId == 'BASE_NAME2') {
      me.getView().down('#EMPLOYEE_NO2').setValue('');
      me.getView().down('#BASE_NAME2').setValue('');
    } else if (field.itemId == 'BASE_NAME3') {
      me.getView().down('#EMPLOYEE_NO3').setValue('');
      me.getView().down('#BASE_NAME3').setValue('');
    } else if (field.itemId == 'BASE_NAME4') {
      me.getView().down('#EMPLOYEE_NO4').setValue('');
      me.getView().down('#BASE_NAME4').setValue('');
    }
  },
});
