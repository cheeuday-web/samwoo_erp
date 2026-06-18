var pFrmBP118_01_Window;
Ext.define('iPlusERP.controller.GW.WGW200.FrmBP118_01_Window_CT', {
  extend: 'Ext.app.ViewController',

  alias: 'controller.FrmBP118_01_Window_CT',

  NAMES: '',
  SIZES: '',
  TYPES: '',

  init: function () {
    this.control({
      FrmBP118_01_Window: {
        onSetView: this.onSetView,
        onSet_Docu_Info: this.onSet_Docu_Info,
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

  onSetView: function (view) {
    var me = this;

    pFrmBP118_01_Window = view.getView();
  },

  onSet_Docu_Info: function (view, DOCU_CODE) {
    var me = this;

    me.getView().setTitle('업무절차서 수정');

    pFrmBP118_01_Window = view.getView();

    var store = this.getViewModel().getStore('Set_Docu_Info');
    store.load({
      params: {
        DOCU_CODE: DOCU_CODE,
      },
      callback: function (records, operation, success) {
        if (success) {
          var rec = store.getAt(0);

          me.getView().down('#DOCU_CODE').setValue(rec.get('DOCU_CODE'));
          me.getView().down('#VERSION').setValue(rec.get('VERSION'));
          me.getView().down('#VERSION').setReadOnly(true);
          me.getView()
            .down('#VERSION')
            .setFieldStyle('background-color:#F6F6F6;');
          me.getView().down('#BASE_NAME').setValue(rec.get('BASE_NAME'));
          me.getView()
            .down('#DEPARTMENT_NAME')
            .setValue(rec.get('DEPARTMENT_NAME'));
          me.getView().down('#COL_SEQ').setValue(rec.get('COL_SEQ'));
          me.getView().down('#COL_NAME').setValue(rec.get('COL_NAME'));
          me.getView().down('#DOCU_NAME').setValue(rec.get('DOCU_NAME'));
          me.getView().down('#DOCU_DESC').setValue(rec.get('DOCU_DESC'));
          me.getView().down('#FILE_NAME').inputEl.dom.value =
            rec.get('FILE_NAME');

          me.getView().down('#DOCU_NO').setValue(rec.get('DOCU_NO'));
          me.getView().down('#CHARGE_CODE').setValue(rec.get('CHARGE_CODE'));
          me.getView().down('#CHARGE_NAME').setValue(rec.get('CHARGE_NAME'));
          me.getView()
            .down('#CHARGE_DEPT_NAME')
            .setValue(rec.get('CHARGE_DEPT_NAME'));
          me.getView()
            .down('#CREATE_DATE')
            .setValue(
              rec.get('CREATE_DATE').trim() == ''
                ? ''
                : new Date(rec.get('CREATE_DATE'))
            );
          me.getView()
            .down('#RE_CREATE_DATE')
            .setValue(
              rec.get('RE_CREATE_DATE').trim() == ''
                ? ''
                : new Date(rec.get('RE_CREATE_DATE'))
            );
        }
      },
    });
  },

  onReg: function () {
    var me = this;

    var DOCU_CODE = me.getView().down('#DOCU_CODE').getValue().trim();
    if (DOCU_CODE == '') {
      Ext.MessageBox.show({
        title: replaceLocale(TITLE_INFO),
        msg: replaceLocale(MESSAGE_REG_QUESTION),
        buttons: Ext.Msg.YESNO,
        icon: Ext.MessageBox.INFO,
        fn: function (msg) {
          if (msg == 'yes') {
            me.onReg_New();
          }
        },
      });
    } else {
      Ext.MessageBox.show({
        title: replaceLocale(TITLE_INFO),
        msg: replaceLocale(MESSAGE_REG_QUESTION),
        buttons: Ext.Msg.YESNO,
        icon: Ext.MessageBox.INFO,
        fn: function (msg) {
          if (msg == 'yes') {
            me.onReg_Modify(DOCU_CODE);
          }
        },
      });
    }
  },

  onReg_New: function () {
    var me = this;

    var CHARGE_NAME = me.getView().down('#CHARGE_NAME').getValue();
    if (CHARGE_NAME == '') {
      me.getView().down('#CHARGE_NAME').focus();
      return;
    }

    var CHARGE_DEPT_NAME = me.getView().down('#CHARGE_DEPT_NAME').getValue();
    if (CHARGE_DEPT_NAME == '') {
      me.getView().down('#CHARGE_DEPT_NAME').focus();
      return;
    }

    var COMBO = me.getView().down('#COL_SEQ').getValue();
    if (COMBO == '' || COMBO == null) {
      me.getView().down('#COL_SEQ').focus();
      return;
    }

    var DOCU_NO = me.getView().down('#DOCU_NO').getValue();
    if (DOCU_NO == '') {
      me.getView().down('#DOCU_NO').focus();
      return;
    }

    var DOCU_NAME = me.getView().down('#DOCU_NAME').getValue();
    if (DOCU_NAME == '') {
      me.getView().down('#DOCU_NAME').focus();
      return;
    }

    var CREATE_DATE = me.getView().down('#CREATE_DATE').getValue();
    if (!CREATE_DATE) {
      me.getView().down('#CREATE_DATE').focus();
      return;
    }

    var RE_CREATE_DATE = me.getView().down('#RE_CREATE_DATE').getValue();
    if (!RE_CREATE_DATE) {
      me.getView().down('#RE_CREATE_DATE').focus();
      return;
    }

    var FILE = me.getView().down('#FILE_NAME').fileInputEl.dom.value;
    if (FILE == '') {
      var messagebox = Ext.Msg.show({
        title: '알림',
        msg: '첨부파일을 선택하세요.',
        buttons: Ext.Msg.OK,
      });
      Ext.Function.defer(function () {
        messagebox.zIndexManager.bringToFront(messagebox);
      }, 100);
      me.getView().down('#FILE_NAME').fileInputEl.dom.focus();
      return;
    }

    var DOCU_CODE = me.getView().down('#DOCU_CODE').getValue();
    if (DOCU_CODE != '') {
      me.getView().down('#DOCU_CODE').focus();
      Ext.Msg.alert('알림', '이미 저장 되었습니다.');
      return;
    }

    var form = me.getView().down('form').getForm();
    if (form.isValid()) {
      me.ftpSubmit();
    }
  },

  onReg_Modify: function (DOCU_CODE) {
    var me = this;

    var CHARGE_NAME = me.getView().down('#CHARGE_NAME').getValue();
    if (CHARGE_NAME == '') {
      me.getView().down('#CHARGE_NAME').focus();
      return;
    }

    var CHARGE_DEPT_NAME = me.getView().down('#CHARGE_DEPT_NAME').getValue();
    if (CHARGE_DEPT_NAME == '') {
      me.getView().down('#CHARGE_DEPT_NAME').focus();
      return;
    }

    var COMBO = me.getView().down('#COL_SEQ').getValue();
    if (COMBO == '' || COMBO == null) {
      me.getView().down('#COL_SEQ').focus();
      return;
    }

    var DOCU_NO = me.getView().down('#DOCU_NO').getValue();
    if (DOCU_NO == '') {
      me.getView().down('#DOCU_NO').focus();
      return;
    }

    var DOCU_NAME = me.getView().down('#DOCU_NAME').getValue();
    if (DOCU_NAME == '') {
      me.getView().down('#DOCU_NAME').focus();
      return;
    }

    var CREATE_DATE = me.getView().down('#CREATE_DATE').getValue();
    if (!CREATE_DATE) {
      me.getView().down('#CREATE_DATE').focus();
      return;
    }

    var RE_CREATE_DATE = me.getView().down('#RE_CREATE_DATE').getValue();
    if (!RE_CREATE_DATE) {
      me.getView().down('#RE_CREATE_DATE').focus();
      return;
    }

    var FILE = me.getView().down('#FILE_NAME').fileInputEl.dom.value;
    if (FILE == '') {
      Ext.MessageBox.show({
        title: '알림',
        msg:
          replaceLocale('해당 문서를 수정하시겠습니까?') +
          '<br>' +
          replaceLocale('문서파일이 변경되지 않으므로 버전갱신은 없습니다.'),
        buttons: Ext.Msg.YESNO,
        icon: Ext.MessageBox.INFO,
        buttonText: {
          yes: '예(Y)',
          no: '아니요(N)',
        },
        fn: function (btn) {
          if (btn == 'yes') {
            me.onLsb_TDO704T_Update(DOCU_CODE, 'U');
          }
        },
      });
    } else {
      Ext.MessageBox.show({
        title: '알림',
        msg: '해당 문서를 수정하시겠습니까?',
        buttons: Ext.Msg.YESNO,
        icon: Ext.MessageBox.INFO,
        buttonText: {
          yes: '예(Y)',
          no: '아니요(N)',
        },
        fn: function (btn) {
          if (btn == 'yes') {
            var VERSION = me.getView().down('#VERSION').getValue();
            VERSION = Number(VERSION) + 1;

            Ext.MessageBox.show({
              title: '알림',
              msg:
                replaceLocale('문서파일이 변경됨으로 버젼을 [') +
                VERSION +
                replaceLocale(']으로 변경하시겠습니까?') +
                '<br>' +
                replaceLocale(
                  '[예]하면 버젼이 갱신되고, [아니오]하면 해당 버젼으로 업데이트 됩니다.'
                ),
              buttons: Ext.Msg.YESNO,
              icon: Ext.MessageBox.INFO,
              buttonText: {
                yes: '예(Y)',
                no: '아니요(N)',
              },
              fn: function (btn) {
                if (btn == 'yes') {
                  me.getView().down('#VERSION').setValue(VERSION);
                  me.ftpSubmit2(DOCU_CODE);
                } else if (btn == 'no') {
                  me.ftpSubmit2(DOCU_CODE);
                }
              },
            });
          }
        },
      });
    }
  },

  ftpSubmit: function () {
    var me = this;

    var store = Ext.getStore('common.store_Function');
    store.load({
      url: Ext.manifest.api_url + '/com/common/jvStoreMax_19',
      params: {
        DOCU_CODE: '',
      },
      callback: function (records, operation, success) {
        var rec = store.getAt(0);

        var DOCU_CODE = rec.get('DOCU_CODE');

        var form = me.getView().down('form').getForm();
        form.submit({
          url:
            Ext.manifest.api_url +
            '/com/etc/jvFileUpload?DOCU_CODE=' +
            DOCU_CODE +
            '&GUBUN_CODE=04',
          waitMsg: '파일 업로드중..',
          success: function (fp, res) {
            var obj = JSON.parse(res.response.responseText);
            if (obj.success == 'true') {
              me.onLsb_TDO704T_Insert(DOCU_CODE);
            } else {
              Ext.Msg.alert(
                '알림',
                replaceLocale('파일 업로드에 실패하였습니다.') +
                  '<br><br>' +
                  replaceLocale(
                    '계속 문제가 발생할 경우 관리자에게 문의하세요.'
                  )
              );
              //              form.reset();
            }
          },
          failure: function (res, req) {
            Ext.Msg.alert(
              '알림',
              replaceLocale('파일 업로드에 실패하였습니다.') +
                '<br><br>' +
                replaceLocale('계속 문제가 발생할 경우 관리자에게 문의하세요.')
            );
            form.reset();
          },
        });
      },
    });
  },

  ftpSubmit2: function (DOCU_CODE) {
    var me = this;

    var form = me.getView().down('form').getForm();
    form.submit({
      url:
        Ext.manifest.api_url +
        '/com/etc/jvFileUpload?DOCU_CODE=' +
        DOCU_CODE +
        '&GUBUN_CODE=04',
      waitMsg: '파일 업로드중..',
      success: function (fp, res) {
        var obj = JSON.parse(res.response.responseText);
        if (obj.success == 'true') {
          me.onLsb_TDO704T_Update(DOCU_CODE, 'U2');
        } else {
          Ext.Msg.alert(
            '알림',
            replaceLocale('파일 업로드에 실패하였습니다.') +
              '<br><br>' +
              replaceLocale('계속 문제가 발생할 경우 관리자에게 문의하세요.')
          );
          //          form.reset();
        }
      },
      failure: function (res, req) {
        Ext.Msg.alert(
          '알림',
          replaceLocale('파일 업로드에 실패하였습니다.') +
            '<br><br>' +
            replaceLocale('계속 문제가 발생할 경우 관리자에게 문의하세요.')
        );
      },
    });
  },

  onLsb_TDO704T_Insert: function (DOCU_CODE) {
    var me = this;

    var myObj = {
      DOCU_CODE: DOCU_CODE,
      DOCU_NO: me.getView().down('#DOCU_NO').getValue(),
      DOCU_NAME: me.getView().down('#DOCU_NAME').getValue(),
      DOCU_DESC: me.getView().down('#DOCU_DESC').getValue(),
      COL_SEQ: me.getView().down('#COL_SEQ').getValue(),
      REG_DEPT: gDeptCode,
      REG_CODE: gUserId,
      REG_JIKWI: gLevelName,
      CHARGE_CODE: me.getView().down('#CHARGE_CODE').getValue(),
      CHARGE_DEPT_NAME: me.getView().down('#CHARGE_DEPT_NAME').getValue(),
      CREATE_DATE: Ext.util.Format.date(
        me.getView().down('#CREATE_DATE').getValue(),
        'Ymd'
      ),
      RE_CREATE_DATE: Ext.util.Format.date(
        me.getView().down('#RE_CREATE_DATE').getValue(),
        'Ymd'
      ),
      REG_DATE: Ext.util.Format.date(getServerDateSync(), 'YmdHi'),
      FILE_NAME: me.NAMES[0],
      FILE_SIZE: me.SIZES[0],
      FILE_EXT: me.TYPES[0].toLowerCase(),
      AUTHORITY_VIEW: '1',
      AUTHORITY_DOWN: '1',
      DELETE_FLAG: '0',
      VERSION: me.getView().down('#VERSION').getValue(),
      IUD: 'I',
    };

    Ext.Ajax.request({
      url: Ext.manifest.api_url + '/com/common/jvStoreFunction_TDO704T_IUD',
      method: 'POST',
      async: false,
      params: {
        data: Ext.util.JSON.encode(myObj),
      },
      success: function (fp, res) {
        showToast('알림', '파일을 업로드 하였습니다.');
        me.onView();
      },
      failure: function (response, request) {
        Ext.Msg.alert(
          '알림',
          replaceLocale('잠시 네트워크에 장애가 발생하고 있습니다.') +
            '<br><br>' +
            replaceLocale('계속 문제가 발생할 경우 관리자에게 문의하세요.')
        );
      },
    });
  },

  onLsb_TDO704T_Update: function (DOCU_CODE, IUD) {
    var me = this;

    var myObj = {
      DOCU_CODE: DOCU_CODE,
      DOCU_NO: me.getView().down('#DOCU_NO').getValue(),
      DOCU_NAME: me.getView().down('#DOCU_NAME').getValue(),
      DOCU_DESC: me.getView().down('#DOCU_DESC').getValue(),
      COL_SEQ: me.getView().down('#COL_SEQ').getValue(),
      REG_DEPT: gDeptCode,
      REG_CODE: gUserId,
      CHARGE_CODE: me.getView().down('#CHARGE_CODE').getValue(),
      CHARGE_DEPT_NAME: me.getView().down('#CHARGE_DEPT_NAME').getValue(),
      CREATE_DATE: Ext.util.Format.date(
        me.getView().down('#CREATE_DATE').getValue(),
        'Ymd'
      ),
      RE_CREATE_DATE: Ext.util.Format.date(
        me.getView().down('#RE_CREATE_DATE').getValue(),
        'Ymd'
      ),
      REG_DATE: Ext.util.Format.date(getServerDateSync(), 'YmdHi'),
      FILE_NAME: IUD == 'U2' ? me.NAMES[0] : '',
      FILE_SIZE: IUD == 'U2' ? me.SIZES[0] : '0',
      FILE_EXT: IUD == 'U2' ? me.TYPES[0].toLowerCase() : '',
      AUTHORITY_VIEW: '1',
      AUTHORITY_DOWN: '1',
      DELETE_FLAG: '0',
      VERSION: me.getView().down('#VERSION').getValue(),
      IUD: IUD,
    };

    Ext.Ajax.request({
      url: Ext.manifest.api_url + '/com/common/jvStoreFunction_TDO704T_IUD',
      method: 'POST',
      async: false,
      params: {
        data: Ext.util.JSON.encode(myObj),
      },
      success: function (fp, res) {
        showToast('알림', '수정 하였습니다.');
        me.onView();
      },
      failure: function (response, request) {
        Ext.Msg.alert(
          '알림',
          replaceLocale('잠시 네트워크에 장애가 발생하고 있습니다.') +
            '<br><br>' +
            replaceLocale('계속 문제가 발생할 경우 관리자에게 문의하세요.')
        );
      },
    });
  },

  onView: function () {
    var me = this;

    var grid = pFrmBP118_01_Window.down('grid');
    var store = grid.getStore();
    store.reload({
      callback: function () {
        me.uploadAfterrender();
        me.onClose();
      },
    });
  },

  uploadAfterrender: function (field) {
    var me = this;

    me.getView().down('#FILE_NAME').fileInputEl.dom.value = '';
    me.getView().down('#FILE_NAME').inputEl.dom.value = '';
  },

  uploadChange: function (btn, e, value) {
    var me = this;

    this.duringFileSelect = true;

    (upload = me.getView().down('#FILE_NAME').fileInputEl.dom),
      (files = upload.files);

    me.NAMES = [];
    me.SIZES = [];
    me.TYPES = [];
    value = '';

    if (files) {
      for (var i = 0; i < files.length; i++) {
        me.NAMES.push(files[i].name);
        me.SIZES.push(files[i].size);
        me.TYPES.push(getFileType(files[i].name));
        value = me.NAMES.join(',');
      }
    }

    me.getView().down('#FILE_NAME').fileInputEl = me
      .getView()
      .down('#FILE_NAME').button.fileInputEl;
    me.getView().down('#FILE_NAME').inputEl.dom.value = value;

    delete this.duringFileSelect;
  },

  onSetAddrMan: function (cfield, cName, empCode, empName, deptCode, deptName) {
    var me = this;

    me.getView()
      .down('#' + cName + '_CODE')
      .setValue(empCode);
    me.getView()
      .down('#' + cName + '_NAME')
      .setValue(empName);
    me.getView()
      .down('#' + cName + '_DEPT_NAME')
      .setValue(deptName);
  },

  onClose: function () {
    var me = this;

    me.getView().close();
  },

  onOpenWindow: function (field) {
    var me = this;

    switch (field.itemId) {
      case 'COL_NAME': {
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
              field.fieldLabel.replace(
                '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>',
                ''
              ) +
                ' 선택 <span style="font-size:12px;">(공통코드:' +
                field.fieldGubun +
                ')'
            );
        }
        win.show();
        win.getController().onView();
        break;
      }
      case 'CHARGE_NAME': {
        var win;
        if (!win) {
          win = Ext.create('iPlusERP.view.common.window.FrmHR107_Window');
          win.getController().onSetView(me, field, 'CHARGE');
        }
        win.show();
        break;
      }
    }
  },

  onSet_GubunText: function (field, pRecord) {
    var me = this;

    me.getView().down('#COL_SEQ').setValue(pRecord.get('CODE_ID2'));
    me.getView().down('#COL_NAME').setValue(pRecord.get('CODE_NAME'));
  },
});
