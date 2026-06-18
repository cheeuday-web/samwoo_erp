Ext.define('iPlusERP.controller.CO.WCO700.WCO700WindowFileController', {
  extend: 'Ext.app.ViewController',

  alias: 'controller.WCO700WindowFile',

  pRecord: false, //부모레코드
  cRecord: false, //자식레코드
  rDocuRecord: false,
  rGubun: '02',

  rAction: 'I',

  init: function () {
    this.control({
      WCO700WindowFile: {},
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

  onView: function () {
    var me = this;

    const formMain = me.getView().down('#formMain').getForm();
    formMain.loadRecord(me.pRecord);
    formMain.findField('CHILD_CODE').setValue(me.cRecord.data.CHILD_CODE);
    formMain.findField('CHILD_NAME').setValue(me.cRecord.data.CHILD_NAME);
    formMain.findField('CHILD_SPEC').setValue(me.cRecord.data.CHILD_SPEC);
    formMain
      .findField('CHILD_MATERIAL_FLAG_NAME')
      .setValue(me.cRecord.data.CHILD_MATERIAL_FLAG_NAME);

    if (me.rAction === 'U1' || me.rAction === 'U2') {
      formMain.findField('CATA_GBN_CODE').setReadOnly(true);
      formMain.findField('FILE_GBN_CODE').setReadOnly(true);

      if (me.rAction === 'U2') {
        formMain.findField('DOCU_FILE').setAllowBlank(true);
      }

      formMain.loadRecord(me.cRecord);
    } else if (me.rAction == 'I') {
      formMain.findField('DOCU_NAME').setValue(me.cRecord.data.CHILD_NAME);
    }

    formMain.findField('BASE_NAME').setValue(gBaseName);
  },

  onReg: function () {
    var me = this;

    const formMain = me.getView().down('#formMain').getForm();
    if (formMain.isValid()) {
      var myObj = {
        MATERIAL_CODE: formMain.findField('CHILD_CODE').getValue(),
        DOCU_CODE: formMain.findField('DOCU_CODE').getValue(),
        DOCU_NAME: formMain.findField('DOCU_NAME').getValue(),
        FILE_CODE: formMain.findField('FILE_CODE').getValue(),
        FILE_EXT: me.rDocuRecord ? me.rDocuRecord.FILE_EXT : '',
        FILE_SIZE: me.rDocuRecord ? me.rDocuRecord.FILE_SIZE : 0,
        CATA_GBN_CODE: formMain.findField('CATA_GBN_CODE').getValue(),
        BIGO: formMain.findField('BIGO').getValue(),
        FOLDER_CODE: '',
        DELETE_FLAG: '0',
        OPMAN_CODE: gUserId,
        DOCU_GBN: formMain.findField('FILE_GBN_CODE').getValue(),
        IUD: me.rAction,
      };

      Ext.Ajax.request({
        url: Ext.manifest.api_url + '/com/CO/WCO700/jvWCO700_POPUP_IU2',
        method: 'POST',
        params: {
          data: Ext.util.JSON.encode(myObj),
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

          showToast(replaceLocale('알림'), replaceLocale('저장 하였습니다.'));
          me.onClose();
        },
        failure: function (response, request) {
          me.getView().getEl().unmask();
          Ext.Msg.alert(
            replaceLocale('알림'),
            replaceLocale('잠시 네트워크에 장애가 발생하고 있습니다.') +
              '<br><br>' +
              replaceLocale('계속 문제가 발생할 경우 관리자에게 문의하세요.')
          );
        },
      });
    }
  },

  onNoFileFlagChange: function (field, newValue, oldValue, eOpts) {
    var me = this;

    const formMain = me.getView().down('#formMain').getForm();
    formMain.findField('DOCU_NAME').setValue(newValue ? '파일없이 등록' : '');
    formMain.findField('DOCU_NAME').setReadOnly(newValue);
    formMain.findField('DOCU_FILE').setReadOnly(newValue);
    formMain.findField('CATA_GBN_CODE').setAllowBlank(!newValue);
    formMain.findField('BIGO').setAllowBlank(!newValue);
  },

  onUpload_File: function (field) {
    var me = this;

    const filefield = me.getView().down('filefield');
    filefield.el.query('input[type=file]')[0].click();
  },

  uploadChange: function (field, e, value) {
    var me = this;

    const formMain = me.getView().down('#formMain');
    const formFile = me.getView().down('#formFile');

    let params =
      '?SYS_ID=' + gSysId + '&OPMAN_CODE=' + gUserId + '&IUD=IU&GUBUN_CODE=02';
    formFile.submit({
      url: Ext.manifest.api_url + '/com/etc/jvFileUpload5' + params,
      waitMsg: replaceLocale('파일 업로드중..'),
      success: function (fp, response) {
        var obj = response.response.responseText
          ? Ext.JSON.decode(response.response.responseText)
          : response.result;
        if (!obj.success || obj.success == 'false') {
          Ext.MessageBox.show({
            title: replaceLocale('에러'),
            msg: obj.message.replace(/\n/gi, '<br>'),
            icon: Ext.MessageBox.ERROR,
            buttons: Ext.Msg.OK,
          });
          return;
        }

        formMain.getForm().findField('FILE_CODE').setValue(obj.DOCU_CODE);
        if (!formMain.getForm().findField('DOCU_CODE').getValue()) {
          formMain.getForm().findField('DOCU_CODE').setValue(obj.DOCU_CODE);
        }
        // formMain.getForm().findField('DOCU_NAME').setValue(obj.DOCU_NAME);
        formMain.getForm().findField('DOCU_FILE').setValue(obj.DOCU_NAME);

        me.rDocuRecord = obj;
      },
      failure: function (fp, res) {
        Ext.Msg.alert(
          replaceLocale('알림'),
          replaceLocale('파일 업로드중에 문제가 발생했습니다.') +
            '<br>' +
            replaceLocale('계속 문제가 발생할 경우 관리자에게 문의하세요.')
        );
      },
    });
  },

  /*닫기버튼*/
  onClose: function () {
    var me = this;

    me.getView().close();
  },
});
