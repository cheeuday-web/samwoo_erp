Ext.define('iPlusERP.controller.GW.WGW200.FrmBP107_01_Window_CT', {
  extend: 'Ext.app.ViewController',

  alias: 'controller.FrmBP107_01_Window_CT',

  rDocuCode: '',
  rGubun: '02',
  NAMES: '',
  SIZES: '',
  TYPES: '',

  init: function () {
    this.control({
      FrmBP107_01_Window: {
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

    // var DOCU_CODE = Ext.getCmp('fieldValueFrmBP107_01_Window_01').getValue();
    // if (DOCU_CODE != '') {
    // 	me.onSet_Docu_Info(DOCU_CODE);
    // }

    Ext.getCmp('fieldValueFrmBP107_01_Window_08').fieldGubun =
      me.rGubun == '02' ? '118' : '119';

    me.syncOptionalFieldState();

    if (me.rDocuCode != '') {
      me.onSet_Docu_Info(me.rDocuCode);
    }
  },

  syncOptionalFieldState: function () {
    var isRequiredGubun = this.rGubun == '02';
    var authField = Ext.getCmp('fieldValueFrmBP107_01_Window_09');
    var validDateField = Ext.getCmp('fieldValueFrmBP107_01_Window_10');

    authField.setHidden(!isRequiredGubun);
    validDateField.setHidden(!isRequiredGubun);

    authField.allowBlank = !isRequiredGubun;
    validDateField.allowBlank = !isRequiredGubun;

    authField.setDisabled(!isRequiredGubun);
    validDateField.setDisabled(!isRequiredGubun);

    authField.clearInvalid();
    validDateField.clearInvalid();
  },

  onSet_Docu_Info: function (DOCU_CODE) {
    var me = this;

    var store = this.getViewModel().getStore('Set_Docu_Info');
    store.load({
      params: {
        DOCU_CODE: DOCU_CODE,
      },
      callback: function (records, operation, success) {
        var rec = store.getAt(0);

        Ext.getCmp('fieldValueFrmBP107_01_Window_01').setValue(
          rec.get('DOCU_CODE'),
        );
        Ext.getCmp('fieldValueFrmBP107_01_Window_02').setValue(
          rec.get('VERSION'),
        );
        Ext.getCmp('fieldValueFrmBP107_01_Window_03').setValue(
          rec.get('BASE_NAME'),
        );
        Ext.getCmp('fieldValueFrmBP107_01_Window_04').setValue(
          rec.get('DEPARTMENT_NAME'),
        );
        Ext.getCmp('fieldValueFrmBP107_01_Window_05').setValue(
          rec.get('COL_SEQ'),
        );
        Ext.getCmp('fieldValueFrmBP107_01_Window_06').setValue(
          rec.get('DOCU_NAME'),
        );
        Ext.getCmp('fieldValueFrmBP107_01_Window_07').setValue(
          rec.get('DOCU_DESC'),
        );
        Ext.getCmp('fieldValueFrmBP107_01_Window_08').setValue(
          rec.get('COL_NAME'),
        );
        Ext.getCmp('fieldValueFrmBP107_01_Window_09').setValue(
          rec.get('AUTH_VD_NAMES'),
        );
        Ext.getCmp('fieldValueFrmBP107_01_Window_10').setValue(
          rec.get('VALID_DATE'),
        );
      },
    });
  },

  getUploadField: function () {
    return Ext.getCmp('filefieldFrmBP107_01_Window_01');
  },

  getSelectedUploadValue: function () {
    var fileField = this.getUploadField();

    if (!fileField || !fileField.fileInputEl || !fileField.fileInputEl.dom) {
      return '';
    }

    return fileField.fileInputEl.dom.value || '';
  },

  ensureUploadSubmitReady: function () {
    var fileField = this.getUploadField();
    var form = Ext.getCmp('formFrmBP107_01_Window').getForm();
    var selectedFile = this.getSelectedUploadValue();
    var invalidField;

    if (!form.isValid()) {
      invalidField = form.getFields().findBy(function (field) {
        return field && field.isFormField && !field.validate();
      });

      Ext.Msg.alert(
        replaceLocale('알림'),
        invalidField && invalidField.fieldLabel
          ? replaceLocale('필수값 또는 입력값을 확인하세요.') +
              '<br><br>' +
              Ext.String.htmlEncode(invalidField.fieldLabel)
          : replaceLocale('필수값 또는 입력값을 확인하세요.'),
      );

      if (invalidField && invalidField.focus) {
        invalidField.focus();
      }

      return false;
    }

    if (selectedFile == '') {
      Ext.Msg.alert(
        replaceLocale('알림'),
        replaceLocale('첨부파일을 다시 선택하세요.'),
      );

      if (fileField && fileField.fileInputEl && fileField.fileInputEl.dom) {
        fileField.fileInputEl.dom.focus();
      }

      return false;
    }

    if (!this.NAMES.length || !this.SIZES.length || !this.TYPES.length) {
      Ext.Msg.alert(
        replaceLocale('알림'),
        replaceLocale(
          '첨부파일 정보를 다시 읽지 못했습니다. 파일을 다시 선택하세요.',
        ),
      );

      if (fileField && fileField.fileInputEl && fileField.fileInputEl.dom) {
        fileField.fileInputEl.dom.focus();
      }

      return false;
    }

    return true;
  },

  getUploadFailureMessage: function (action) {
    var responseText =
      action && action.response && action.response.responseText
        ? action.response.responseText
        : '';
    var resultMessage = action && action.result ? action.result.message : '';
    var message = resultMessage || responseText;

    if (!message) {
      return (
        replaceLocale('파일 업로드에 실패하였습니다.') +
        '<br><br>' +
        replaceLocale('계속 문제가 발생할 경우 관리자에게 문의하세요.')
      );
    }

    return (
      replaceLocale('파일 업로드에 실패하였습니다.') +
      '<br><br>' +
      Ext.String.htmlEncode(message)
    );
  },

  showRequiredFieldMessage: function (field, message) {
    Ext.Msg.alert(replaceLocale('알림'), replaceLocale(message));

    if (field && field.focus) {
      field.focus();
    }
  },

  validateBeforeSave: function (DOCU_CODE) {
    var me = this;
    var colNameCodeField = Ext.getCmp('fieldValueFrmBP107_01_Window_05');
    var colNameField = Ext.getCmp('fieldValueFrmBP107_01_Window_08');
    var docuNameField = Ext.getCmp('fieldValueFrmBP107_01_Window_06');
    var validDateField = Ext.getCmp('fieldValueFrmBP107_01_Window_10');
    var fileField = me.getUploadField();
    var fileValue = me.getSelectedUploadValue();

    me.syncOptionalFieldState();

    if (
      colNameCodeField.getValue() == '' ||
      colNameCodeField.getValue() == null
    ) {
      me.showRequiredFieldMessage(colNameField, '분류명을 선택하세요.');
      return false;
    }

    if (docuNameField.getValue() == '') {
      me.showRequiredFieldMessage(docuNameField, '파일명을 입력하세요.');
      return false;
    }

    if (me.rGubun == '02') {
      if (!validDateField.validate()) {
        me.showRequiredFieldMessage(validDateField, '유효기간을 확인하세요.');
        return false;
      }
    }

    if (DOCU_CODE == '') {
      if (fileValue == '') {
        me.showRequiredFieldMessage(fileField, '첨부파일을 선택하세요.');
        return false;
      }

      if (!Ext.getCmp('formFrmBP107_01_Window').getForm().isValid()) {
        return me.ensureUploadSubmitReady();
      }
    }

    return true;
  },

  onReg: function () {
    var me = this;

    var DOCU_CODE = Ext.getCmp('fieldValueFrmBP107_01_Window_01').getValue();
    if (!me.validateBeforeSave(DOCU_CODE)) {
      return;
    }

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
      me.onReg_Modify(DOCU_CODE);
    }
  },

  onReg_New: function () {
    var me = this;
    var DOCU_CODE = Ext.getCmp('fieldValueFrmBP107_01_Window_01').getValue();
    if (DOCU_CODE != '') {
      Ext.getCmp('fieldValueFrmBP107_01_Window_01').focus();
      Ext.Msg.alert(
        replaceLocale('알림'),
        replaceLocale('이미 저장되었습니다.'),
      );
      return;
    }

    var form = Ext.getCmp('formFrmBP107_01_Window').getForm();
    if (form.isValid()) {
      me.ftpSubmit();
    }
  },

  onReg_Modify: function (DOCU_CODE) {
    var me = this;
    var FILE = me.getSelectedUploadValue();
    if (FILE == '') {
      Ext.MessageBox.show({
        title: replaceLocale('알림'),
        msg:
          replaceLocale('해당 문서를 수정하시겠습니까?') +
          '<br>' +
          replaceLocale('문서파일이 변경되지 않으므로 버전갱신은 없습니다.'),
        buttons: Ext.Msg.YESNO,
        icon: Ext.MessageBox.INFO,
        fn: function (btn) {
          if (btn == 'yes') {
            me.onLsb_TDO704S_Update(DOCU_CODE, 'U');
          }
        },
      });
    } else {
      Ext.MessageBox.show({
        title: replaceLocale('알림'),
        msg: replaceLocale('해당 문서를 수정하시겠습니까?'),
        buttons: Ext.Msg.YESNO,
        icon: Ext.MessageBox.INFO,
        fn: function (btn) {
          if (btn == 'yes') {
            var VERSION = Ext.getCmp(
              'fieldValueFrmBP107_01_Window_02',
            ).getValue();
            VERSION = Number(VERSION) + 1;

            Ext.MessageBox.show({
              title: replaceLocale('알림'),
              msg:
                replaceLocale('문서파일이 변경됨으로 버젼을 [') +
                VERSION +
                replaceLocale(']으로 변경하시겠습니까?') +
                '<br>' +
                replaceLocale(
                  '[예]하면 버젼이 갱신되고, [아니오]하면 해당 버젼으로 업데이트 됩니다.',
                ),
              buttons: Ext.Msg.YESNO,
              icon: Ext.MessageBox.INFO,
              fn: function (btn) {
                if (btn == 'yes') {
                  Ext.getCmp('fieldValueFrmBP107_01_Window_02').setValue(
                    VERSION,
                  );
                }
                me.ftpSubmit2(DOCU_CODE);
              },
            });
          }
        },
      });
    }
  },

  ftpSubmit: function () {
    var me = this;

    var store = Ext.create('Ext.data.Store', {
      autoLoad: false,
      proxy: {
        type: 'ajax',
        url: Ext.manifest.api_url + '/com/common/jvStoreMax_12',
        reader: {
          type: 'json',
          rootProperty: 'data',
        },
      },
    });
    store.load({
      params: {
        DOCU_CODE: '',
      },
      callback: function (records, operation, success) {
        var rec = store.getAt(0);

        var DOCU_CODE = rec.get('DOCU_CODE');

        var form = Ext.getCmp('formFrmBP107_01_Window').getForm();
        if (!me.ensureUploadSubmitReady()) {
          return;
        }

        form.submit({
          url:
            Ext.manifest.api_url +
            '/com/etc/jvFileUpload?DOCU_CODE=' +
            DOCU_CODE +
            '&GUBUN_CODE=02',
          clientValidation: false,
          waitMsg: replaceLocale('파일 업로드중..'),
          success: function (fp, res) {
            var obj = JSON.parse(res.response.responseText);
            if (obj.success == 'true') {
              me.onLsb_TDO704S_Insert(DOCU_CODE);
            } else {
              Ext.Msg.alert(
                replaceLocale('알림'),
                me.getUploadFailureMessage(res),
              );
              //              form.reset();
            }
          },
          failure: function (form, action) {
            Ext.Msg.alert(
              replaceLocale('알림'),
              me.getUploadFailureMessage(action),
            );
            form.reset();
          },
        });
      },
    });
  },

  ftpSubmit2: function (DOCU_CODE) {
    var me = this;

    var form = Ext.getCmp('formFrmBP107_01_Window').getForm();
    if (!me.ensureUploadSubmitReady()) {
      return;
    }

    form.submit({
      url:
        Ext.manifest.api_url +
        '/com/etc/jvFileUpload?DOCU_CODE=' +
        DOCU_CODE +
        '&GUBUN_CODE=02',
      clientValidation: false,
      waitMsg: replaceLocale('파일 업로드중..'),
      success: function (fp, res) {
        var obj = JSON.parse(res.response.responseText);
        if (obj.success == 'true') {
          me.onLsb_TDO704S_Update(DOCU_CODE, 'U2');
        } else {
          Ext.Msg.alert(replaceLocale('알림'), me.getUploadFailureMessage(res));
          //          form.reset();
        }
      },
      failure: function (form, action) {
        Ext.Msg.alert(
          replaceLocale('알림'),
          me.getUploadFailureMessage(action),
        );
      },
    });
  },

  onLsb_TDO704S_Insert: function (DOCU_CODE) {
    var me = this;

    var myObj = {
      DOCU_CODE: DOCU_CODE,
      DOCU_NAME: Ext.getCmp('fieldValueFrmBP107_01_Window_06').getValue(),
      DOCU_DESC: Ext.getCmp('fieldValueFrmBP107_01_Window_07').getValue(),
      COL_SEQ: Ext.getCmp('fieldValueFrmBP107_01_Window_05').getValue(),
      REG_DEPT: gDeptCode,
      REG_CODE: gUserId,
      REG_JIKWI: gLevelName,
      REG_DATE: Ext.util.Format.date(getServerDateSync(), 'YmdHi'),
      FILE_NAME: me.NAMES[0],
      FILE_SIZE: me.SIZES[0],
      FILE_EXT: me.TYPES[0].toLowerCase(),
      AUTHORITY_VIEW: '1',
      AUTHORITY_DOWN: '1',
      DELETE_FLAG: '0',
      VERSION: 1,
      GUBUN: me.rGubun,
      VALID_DATE: Ext.util.Format.date(
        Ext.getCmp('fieldValueFrmBP107_01_Window_10').getValue(),
        'Ymd',
      ),
      IUD: 'I',
    };

    Ext.Ajax.request({
      url: Ext.manifest.api_url + '/com/common/jvStoreFunction_TDO704S_IUD',
      method: 'POST',
      params: {
        data: Ext.util.JSON.encode(myObj),
      },
      success: function (fp, res) {
        me.onLsb_TDO704S_04_Insert(DOCU_CODE, '1');
      },
      failure: function (response, request) {
        Ext.Msg.alert(
          replaceLocale('알림'),
          replaceLocale('잠시 네트워크에 장애가 발생하고 있습니다.') +
            '<br><br>' +
            replaceLocale('계속 문제가 발생할 경우 관리자에게 문의하세요.'),
        );
      },
    });
  },

  onLsb_TDO704S_Update: function (DOCU_CODE, IUD) {
    var me = this;

    var myObj = {
      DOCU_CODE: DOCU_CODE,
      DOCU_NAME: Ext.getCmp('fieldValueFrmBP107_01_Window_06').getValue(),
      DOCU_DESC: Ext.getCmp('fieldValueFrmBP107_01_Window_07').getValue(),
      COL_SEQ: Ext.getCmp('fieldValueFrmBP107_01_Window_05').getValue(),
      REG_DEPT: gDeptCode,
      REG_CODE: gUserId,
      REG_DATE: Ext.util.Format.date(getServerDateSync(), 'YmdHi'),
      FILE_NAME: IUD == 'U2' ? me.NAMES[0] : '',
      FILE_SIZE: IUD == 'U2' ? me.SIZES[0] : '0',
      FILE_EXT: IUD == 'U2' ? me.TYPES[0].toLowerCase() : '',
      AUTHORITY_VIEW: '1',
      AUTHORITY_DOWN: '1',
      DELETE_FLAG: '0',
      VERSION: Ext.getCmp('fieldValueFrmBP107_01_Window_02').getValue(),
      GUBUN: me.rGubun,
      VALID_DATE: Ext.util.Format.date(
        Ext.getCmp('fieldValueFrmBP107_01_Window_10').getValue(),
        'Ymd',
      ),
      IUD: IUD,
    };

    Ext.Ajax.request({
      url: Ext.manifest.api_url + '/com/common/jvStoreFunction_TDO704S_IUD',
      method: 'POST',
      async: false,
      params: {
        data: Ext.util.JSON.encode(myObj),
      },
      success: function (fp, res) {
        me.onLsb_TDO704S_04_Insert(DOCU_CODE, '2');
      },
      failure: function (response, request) {
        Ext.Msg.alert(
          replaceLocale('알림'),
          replaceLocale('잠시 네트워크에 장애가 발생하고 있습니다.') +
            '<br><br>' +
            replaceLocale('계속 문제가 발생할 경우 관리자에게 문의하세요.'),
        );
      },
    });
  },

  onLsb_TDO704S_04_Insert: function (DOCU_CODE, GUBUN) {
    var me = this;

    const store = me.getViewModel().getStore('gridStore_AuthVd');
    var modifiedRecords = store.getModifiedRecords(); //수정여부 확인
    var removedRecords = store.getRemovedRecords(); //삭제여부 확인
    if (modifiedRecords.length == 0 && removedRecords.length == 0) {
      showToast(
        replaceLocale('알림'),
        GUBUN == '1'
          ? replaceLocale('파일을 업로드 하였습니다.')
          : replaceLocale('수정하였습니다.'),
      );
      me.onView();
      return;
    }

    store.each(function (record) {
      record.set('DOCU_CODE', DOCU_CODE);
      record.set('OPMAN_CODE', gUserId);
      record.set('IUD', 'IU');
    });

    store.sync({
      success: function () {
        showToast(
          replaceLocale('알림'),
          GUBUN == '1'
            ? replaceLocale('파일을 업로드 하였습니다.')
            : replaceLocale('수정하였습니다.'),
        );
        me.onView();
      },
    });
  },

  onView: function () {
    var me = this;

    me.uploadAfterrender();
    me.onClose();
    // var store = Ext.getCmp('gridFrmBP107_01').getStore();
    // store.reload({
    // 	callback: function() {
    // 		me.uploadAfterrender();
    // 		me.onClose();
    // 	}
    // });
  },

  uploadAfterrender: function (field) {
    var me = this;

    me.NAMES = [];
    me.SIZES = [];
    me.TYPES = [];
    Ext.getCmp('filefieldFrmBP107_01_Window_01').fileInputEl.dom.value = '';
    Ext.getCmp('filefieldFrmBP107_01_Window_01').inputEl.dom.value = '';
  },

  uploadChange: function (btn, e, value) {
    var me = this;

    this.duringFileSelect = true;

    ((upload = Ext.getCmp('filefieldFrmBP107_01_Window_01').fileInputEl.dom),
      (files = upload.files));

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

    Ext.getCmp('filefieldFrmBP107_01_Window_01').fileInputEl = Ext.getCmp(
      'filefieldFrmBP107_01_Window_01',
    ).button.fileInputEl;
    Ext.getCmp('filefieldFrmBP107_01_Window_01').inputEl.dom.value = value;

    delete this.duringFileSelect;
  },

  onClose: function () {
    var me = this;

    Ext.getCmp('FrmBP107_01_Window').close();
  },

  onOpenWindow: function (field) {
    var me = this;

    switch (field.id) {
      case 'fieldValueFrmBP107_01_Window_08': {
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
                '',
              ) +
                replaceLocale(' 선택') +
                '<span style="font-size:12px;">(' +
                replaceLocale('공통코드:') +
                field.fieldGubun +
                ')',
            );
        }
        win.show();
        win.getController().onView();
        break;
      }
    }
  },

  onSet_GubunText: function (field, pRecord) {
    var me = this;

    me.getView().down('#COL_NAME_CODE').setValue(pRecord.get('CODE_ID2'));
    me.getView().down('#COL_NAME').setValue(pRecord.get('CODE_NAME'));
  },

  onSearch_Vd: function (field) {
    var me = this;

    const win = Ext.create('Ext.window.Window', {
      title: replaceLocale('공급업체 추가'),
      width: '35%',
      height: '50%',
      layout: 'fit',
      bodyPadding: 5,
      items: [
        {
          xtype: 'grid',
          store: me.getViewModel().getStore('gridStore_AuthVd'),
          viewConfig: {
            deferEmptyText: false,
          },
          hideHeaders: true,
          tbar: [
            {
              iconCls: 'x-fas fa-plus',
              text: replaceLocale('공급업체 추가'),
              ui: 'default-small',
              listeners: {
                click: function () {
                  const winUser = Ext.create('Ext.window.Window', {
                    title: replaceLocale('공급업체 선택'),
                    width: '30%',
                    height: '40%',
                    layout: 'fit',
                    bodyPadding: 5,
                    header: false,
                    items: [
                      {
                        xtype: 'multiselector',
                        title: replaceLocale('공급업체 선택'),
                        iconCls: 'x-fas fa-grip-lines-vertical',
                        ui: 'light',
                        viewConfig: {
                          deferEmptyText: false,
                        },
                        search: {
                          field: 'name',
                          store: me.getViewModel().getStore('gridStore_Vd'),
                          width: 300,
                          height: '35%',
                          search: function (text) {
                            var me = this,
                              filter = me.searchFilter,
                              filters = me.getSearchStore().getFilters();

                            if (text) {
                              filters.beginUpdate();

                              if (filter) {
                                filter.setValue(text);
                              } else {
                                me.searchFilter = filter = new Ext.util.Filter({
                                  id: 'search',
                                  property: me.field,
                                  value: text,
                                  anyMatch: true,
                                });
                              }

                              filters.add(filter);

                              filters.endUpdate();
                            } else if (filter) {
                              filters.remove(filter);
                            }
                          },
                        },
                      },
                    ],
                    buttons: [
                      {
                        text: replaceLocale('추가'),
                        listeners: {
                          click: function (btn) {
                            const multiselector = winUser.down('multiselector');
                            const store = multiselector.getStore();

                            const authStore = me
                              .getViewModel()
                              .getStore('gridStore_AuthVd');

                            let records = [];
                            store.each(function (record) {
                              const findRecord = authStore.findRecord(
                                'VD_SN',
                                record.get('VD_NO'),
                              );
                              if (!findRecord) {
                                record.set('DOCU_CODE', me.rDocuCode);
                                record.set('OPMAN_CODE', gUserId);
                                record.set('IUD', 'IU');
                                records.push(record);
                              }
                            });

                            authStore.add(records);

                            winUser.close();
                          },
                        },
                      },
                      {
                        text: replaceLocale('닫기'),
                        ui: 'btnCls_other5',
                        listeners: {
                          click: function (btn) {
                            winUser.close();
                          },
                        },
                      },
                    ],
                  });

                  winUser.show();
                },
              },
            },
          ],
          listeners: {
            render: function (grid) {
              const store = grid.getStore();

              if (store.getCount() > 0) {
                grid.setStore(store);
                return;
              }

              store.load({
                params: {
                  DOCU_CODE: me.rDocuCode,
                  OPMAN_CODE: gUserId,
                },
                callback: function (records, op, success) {
                  if (success) {
                  }
                },
              });
            },
          },
          columns: [
            {
              xtype: 'rownumberer',
            },
            {
              text: replaceLocale('공급업체명'),
              flex: 1,
              dataIndex: 'name',
            },
            {
              xtype: 'actioncolumn',
              text: replaceLocale('삭제'),
              width: 40,
              items: [
                {
                  iconCls: 'x-fas fa-minus-square',
                  handler: function (grid, rowIndex, colIndex) {
                    const store = grid.getStore();
                    const record = store.getAt(rowIndex);

                    record.set('DOCU_CODE', me.rDocuCode);
                    record.set('OPMAN_CODE', gUserId);
                    record.set('IUD', 'D');
                    store.remove(record);
                  },
                },
              ],
            },
          ],
        },
      ],
      buttons: [
        {
          text: replaceLocale('저장'),
          listeners: {
            click: function (btn) {
              const store = me.getViewModel().getStore('gridStore_AuthVd');

              var modifiedRecords = store.getModifiedRecords(); //수정여부 확인
              var removedRecords = store.getRemovedRecords(); //삭제여부 확인
              if (modifiedRecords.length == 0 && removedRecords.length == 0) {
                Ext.Msg.alert(
                  replaceLocale('알림'),
                  replaceLocale('변경된 내역이 없습니다.'),
                );
                return;
              }

              let textArray = [];
              for (var i = 0; i < store.getCount(); i++) {
                var record = store.getAt(i);

                record.set('DOCU_CODE', me.rDocuCode);
                record.set('OPMAN_CODE', gUserId);
                record.set('IUD', 'IU');

                textArray.push(record.get('VD_NM_LOC'));
              }

              if (textArray.length > 1) {
                Ext.getCmp('fieldValueFrmBP107_01_Window_09').setValue(
                  textArray[0] + ' 외 ' + (textArray.length - 1) + '건',
                );
              } else {
                Ext.getCmp('fieldValueFrmBP107_01_Window_09').setValue(
                  textArray[0],
                );
              }
              win.close();
            },
          },
        },
        {
          text: replaceLocale('닫기'),
          ui: 'btnCls_other5',
          listeners: {
            click: function (btn) {
              win.close();
            },
          },
        },
      ],
    });

    win.show();
  },
});
