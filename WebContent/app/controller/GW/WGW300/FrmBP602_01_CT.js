Ext.define('iPlusERP.controller.GW.WGW300.FrmBP602_01_CT', {
  extend: 'Ext.app.ViewController',

  alias: 'controller.FrmBP602_01',

  rRecord: false,
  rRecordFile: false,

  init: function () {
    this.control({
      FrmBP602_01: {},
      'FrmBP602_01 #ATTACH_GRID': {
        cellclick: 'onCellClick_File',
      },
      'FrmBP602_02 #ATTACH_GRID': {
        cellclick: 'onCellClick_File',
      },
    });
  },

  onView: function () {
    var me = this;

    var store = this.getViewModel().getStore('formStore_Comment');
    store.load({
      params: {
        ISSUE_NO: me.rRecord.data.ISSUE_NO,
        COMMENT_NO: me.rRecord.data.COMMENT_NO,
        OPMAN_CODE: gUserId,
      },
      callback: function (records, operation, success) {
        if (success) {
          if (records.length == 0) {
            return;
          }

          const form = me.getView().down('form').getForm();
          form.loadRecord(records[0]);

          editorFrmBP602_01.html.set(records[0].data.COMMENT);
        }
      },
    });

    me.onView_Board();
    me.onLoad_File();
  },

  onView2: function () {
    var me = this;

    var store = this.getViewModel().getStore('formStore_Comment');
    store.load({
      params: {
        ISSUE_NO: me.rRecord.data.ISSUE_NO,
        COMMENT_NO: me.rRecord.data.COMMENT_NO,
        OPMAN_CODE: gUserId,
      },
      callback: function (records, operation, success) {
        if (success) {
          if (records.length == 0) {
            return;
          }

          const form = me.getView().down('form').getForm();
          form.loadRecord(records[0]);

          me.getView().down('#cp_Editor').setHtml(records[0].data.COMMENT);
        }
      },
    });

    me.onView_Board();
    me.onLoad_File();
  },

  onView_Board: function () {
    var me = this;

    var myObj = {
      ISSUE_NO: me.rRecord.data.ISSUE_NO,
      COMMENT_NO: me.rRecord.data.COMMENT_NO,
      OPMAN_CODE: gUserId,
    };

    Ext.Ajax.request({
      url: Ext.manifest.api_url + '/com/GroupWare/W0045/jvFrmBP602_01_03_IUD',
      method: 'POST',
      params: {
        data: Ext.util.JSON.encode(myObj),
      },
      success: function (response) {},
      failure: function () {
        Ext.Msg.alert(
          replaceLocale('알림'),
          replaceLocale('서비스에 연결하는중에 문제가 발생하였습니다.') +
            '<br>' +
            replaceLocale('계속 문제가 발생할 경우 관리자에게 문의하세요.')
        );
      },
    });
  },

  onLoad_File: function (form) {
    var me = this;

    const store = me.getViewModel().getStore('gridStore_File');

    store.load({
      params: {
        ISSUE_NO: me.rRecord.data.ISSUE_NO,
        COMMENT_NO: me.rRecord.data.COMMENT_NO,
        OPMAN_CODE: gUserId,
      },
      callback: function (records, operation, success) {
        if (success) {
          if (records.length == 0) {
            return;
          }
        }
      },
    });
  },

  onReg: function () {
    var me = this;

    const form = me.getView().down('form').getForm();

    const record = {
      ISSUE_NO: me.rRecord.data.ISSUE_NO,
      COMMENT_NO: form.findField('COMMENT_NO').value,
      COMMENT_TITLE: form.findField('COMMENT_TITLE').value,
      COMMENT: editorFrmBP602_01.html.get(true),
      OPMAN_CODE: gUserId,
      IUD: 'IU',
    };

    Ext.MessageBox.show({
      title: replaceLocale(TITLE_INFO),
      msg: replaceLocale(MESSAGE_REG_QUESTION),
      buttons: Ext.Msg.YESNO,
      icon: Ext.MessageBox.INFO,
      fn: function (msg) {
        if (msg == 'yes') {
          Ext.Ajax.request({
            url:
              Ext.manifest.api_url +
              '/com/GroupWare/W0045/jvFrmBP602_01_04_IUD',
            method: 'POST',
            params: {
              data: Ext.util.JSON.encode(record),
            },
            success: function (response) {
              me.onReg_File(form, form.findField('COMMENT_NO').value);
            },
            failure: function () {
              Ext.Msg.alert(
                replaceLocale('알림'),
                replaceLocale(
                  '저장하는중에 문제가 발생하였습니다.<br>계속 문제가 발생할 경우 관리자에게 문의하세요.'
                )
              );
              return;
            },
          });
        }
      },
    });
  },

  onReg_File: function (form, COMMENT_NO) {
    var me = this;

    const store = me.getViewModel().getStore('gridStore_File');

    var modifiedRecords = store.getModifiedRecords(); //수정여부 확인
    var removedRecords = store.getRemovedRecords(); //삭제여부 확인
    if (modifiedRecords.length == 0 && removedRecords.length == 0) {
      showToast(replaceLocale('알림'), replaceLocale('저장 하였습니다.'));
      me.onView();
      return;
    }

    for (var i = 0; i < store.getCount(); i++) {
      var record = store.getAt(i);

      record.set('ISSUE_NO', me.rRecord.data.ISSUE_NO);
      record.set('COMMENT_NO', COMMENT_NO);
      record.set('OPMAN_CODE', gUserId);
      record.set('IUD', 'IU');
    }

    store.sync({
      success: function () {
        showToast(replaceLocale('알림'), replaceLocale('저장 하였습니다.'));
        me.onView();
      },
    });
  },

  onDelete: function () {
    var me = this;

    Ext.MessageBox.show({
      title: '알림',
      msg: '해당 게시글을 삭제하시겠습니까?',
      buttons: Ext.Msg.YESNO,
      icon: Ext.MessageBox.INFO,
      fn: function (btn) {
        if (btn == 'yes') {
          const form = me.getView().down('form').getForm();

          const record = {
            ISSUE_NO: me.rRecord.data.ISSUE_NO,
            COMMENT_NO: form.findField('COMMENT_NO').value,
            COMMENT_TITLE: form.findField('COMMENT_TITLE').value,
            COMMENT: editorFrmBP602_01.html.get(true),
            OPMAN_CODE: gUserId,
            IUD: 'D',
          };

          Ext.Ajax.request({
            url:
              Ext.manifest.api_url +
              '/com/GroupWare/W0045/jvFrmBP602_01_04_IUD',
            method: 'POST',
            params: {
              data: Ext.util.JSON.encode(record),
            },
            success: function (response) {
              showToast(
                replaceLocale('알림'),
                replaceLocale('삭제 하였습니다.')
              );
              me.getView()
                .up('tabpanel')
                .getTabBar()
                .closeTab(me.getView().tab);
            },
            failure: function () {
              Ext.Msg.alert(
                replaceLocale('알림'),
                replaceLocale(
                  '삭제하는중에 문제가 발생하였습니다.<br>계속 문제가 발생할 경우 관리자에게 문의하세요.'
                )
              );
              return;
            },
          });
        }
      },
    });
  },

  uploadAfterrender: function (fileObj) {
    fileObj.fileInputEl.set({ multiple: 'multiple' });
  },

  uploadChange: function (field, e, value) {
    var me = this;

    const form = me.getView().down('#formDocu').getForm();
    let params = '?SYS_ID=' + gSysId + '&OPMAN_CODE=' + gUserId + '&IUD=IU';
    form.submit({
      url: Ext.manifest.api_url + '/com/etc/jvFileUpload3' + params,
      waitMsg: replaceLocale('파일 업로드중..'),
      success: function (action, response) {
        var response = response.response;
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

        const storeFile = me.getViewModel().getStore('gridStore_File');
        storeFile.add(obj.data);
        field.fileInputEl.set({ multiple: 'multiple' });
      },
      failure: function (fp, res) {
        Ext.Msg.alert(
          replaceLocale('알림'),
          replaceLocale('파일 업로드중에 문제가 발생했습니다.') +
            '<br>' +
            replaceLocale('계속 문제가 발생할 경우 관리자에게 문의하세요.')
        );
        field.fileInputEl.set({ multiple: 'multiple' });
      },
    });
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
    if (dataIndex == 'DOCU_NAME') {
      if (record.data.DOCU_CODE == '' || record.data.DOCU_NAME == '파일없음') {
        return;
      }

      var url =
        Ext.manifest.api_url +
        '/com/etc/jvFileDownload2?FileCode=' +
        record.data.DOCU_CODE +
        '&FileName=' +
        encodeURIComponent(record.data.DOCU_NAME);

      window.open(url, '_self');
    }
  },

  onRemoveItem: function (grid, rowIndex, colIndex) {
    var me = this;

    grid.getSelectionModel().select(rowIndex);

    const store = grid.getStore();
    const record = store.getAt(rowIndex);

    if (!record.get('ISSUE_NO')) {
      store.remove(record);
      return;
    }

    Ext.MessageBox.show({
      title: replaceLocale('알림'),
      msg: replaceLocale('선택한 파일을 삭제하시겠습니까?'),
      buttons: Ext.Msg.YESNO,
      icon: Ext.MessageBox.INFO,
      fn: function (btn) {
        if (btn == 'yes') {
          if (record) {
            record.set('OPMAN_CODE', gUserId);
            record.set('IUD', 'D');
            store.remove(record);
            store.sync({
              success: function () {
                Ext.Msg.alert(
                  replaceLocale('알림'),
                  replaceLocale('삭제 하였습니다.')
                );
              },
            });
          }
        }
      },
    });
  },
});
