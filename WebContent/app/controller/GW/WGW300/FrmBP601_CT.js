Ext.define('iPlusERP.controller.GW.WGW300.FrmBP601_CT', {
  extend: 'Ext.app.ViewController',
  alias: 'controller.FrmBP601',

  rRecord: false,

  init: function () {
    this.control({
      FrmBP601: {},
      'FrmBP601 #grid_Issue': {
        cellclick: 'onCellclick_Issue',
      },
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
            me.getView().down('#onNew').setHidden(false);
          }

          // 조회 관련 버튼 권한을 부여
          if (
            records[0].get('DEFAULT_CHECK02_FLAG') == '1' &&
            records[0].get('DEFAULT_CHECK02') == '1'
          ) {
            me.getView().down('#onView').setHidden(false);
            me.onView();
            me.onLoadUser();
            // me.onLoadGroup();
          }

          // 저장 관련 버튼 권한을 부여
          if (
            records[0].get('DEFAULT_CHECK03_FLAG') == '1' &&
            records[0].get('DEFAULT_CHECK03') == '1'
          ) {
            me.getView().down('#onReg').setHidden(false);
          }

          // 삭제 관련 버튼 권한을 부여
          if (
            records[0].get('DEFAULT_CHECK04_FLAG') == '1' &&
            records[0].get('DEFAULT_CHECK04') == '1'
          ) {
            me.getView().down('#onDelete').setHidden(false);
          }
        }
      },
    });
  },

  onKeyUp_Search: function (textfield, event, options) {
    if (event.getKey() == event.ENTER) {
      this.onView();
    }
  },

  onNew: function () {
    var me = this;

    me.rRecord = false;

    me.getView().down('#grid_Issue').setSelection(null);

    const form = me.getView().down('form').getForm();
    form.reset();

    me.onLoadUser();
    // me.onLoadGroup();
    // me.onLoadOrg(); // 구매운영조직
  },

  onView: function () {
    var me = this;

    var grid = me.getView().down('#grid_Issue');
    var store = this.getViewModel().getStore('gridStore_Issue');
    store.load({
      params: {
        STATUS_GBN: me.getView().down('#cbo_Gubun').getValue(),
        SEARCH_NAME: me.getView().down('#searchField').getValue(),
        EMPLOYEE_NO: gUserId,
      },
      callback: function (records, operation, success) {
        if (success) {
          if (records.length == 0) {
            me.onNew();
            return;
          }

          var findRecord = store.findRecord(
            'ISSUE_NO',
            me.rRecord ? me.rRecord.data.ISSUE_NO : '',
          );
          me.rSelect = findRecord ? store.indexOf(findRecord) : -1;
          grid.getView().focusRow(me.rSelect);
          grid.getSelectionModel().select(me.rSelect);
        }
      },
    });
  },

  onLoadUser: function () {
    var me = this;

    const store = me.getViewModel().getStore('gridStore_User');
    store.load({
      params: {
        ISSUE_NO: me.rRecord ? me.rRecord.data.ISSUE_NO : '',
      },
      callback: function (records, op, success) {
        if (success) {
        }
      },
    });
  },

  onLoadGroup: function () {
    var me = this;

    const store = me.getViewModel().getStore('gridStore_Group');
    store.load({
      params: {
        ISSUE_NO: me.rRecord ? me.rRecord.data.ISSUE_NO : '',
      },
      callback: function (records, op, success) {
        if (success) {
        }
      },
    });
  },

  onLoadOrg: function () {
    var me = this;

    const store = me.getViewModel().getStore('gridStore_Org');
    store.load({
      params: {
        SYS_ID: gSysId,
        COMP_CD: gCompCd,
        ISSUE_NO: me.rRecord ? me.rRecord.data.ISSUE_NO : '',
        USR_ID: me.rRecord ? me.rRecord.data.USR_ID : '',
      },
      callback: function (records, op, success) {
        if (success) {
        }
      },
    });
  },

  onReg: function () {
    var me = this;

    const form = me.getView().down('form').getForm();

    if (!form.isValid()) {
      Ext.Msg.alert(
        replaceLocale('알림'),
        replaceLocale('기본정보의 필수값을 입력하세요.'),
      );
      return;
    }

    Ext.MessageBox.show({
      title: replaceLocale(TITLE_INFO),
      msg: replaceLocale(MESSAGE_REG_QUESTION),
      buttons: Ext.Msg.YESNO,
      icon: Ext.MessageBox.INFO,
      fn: function (msg) {
        if (msg == 'yes') {
          me.onTWO401_Insert(form);
        }
      },
    });
  },

  onTWO401_Insert: function (form) {
    var me = this;

    const exeId = form.findField('ISSUE_NO').value;
    if (exeId == '') {
      const store = Ext.create('Ext.data.Store', {
        autoLoad: false,
        proxy: {
          type: 'ajax',
          url: Ext.manifest.api_url + '/com/common/jvStoreMax_09',
          reader: {
            type: 'json',
            rootProperty: 'data',
          },
        },
      });

      store.load({
        url: Ext.manifest.api_url + '/com/common/jvStoreMax_09',
        callback: function (records, operation, success) {
          if (success) {
            if (records.length == 0) {
              return;
            }
            const record = {
              ISSUE_NO: records[0].data.ISSUE_NO,
              GBN_CODE: '1', // 일반
              REG_MAN_CODE: gUserId,
              ISSUE_TITLE: form.findField('ISSUE_TITLE').value,
              STATUS_FLAG: form.findField('STATUS_FLAG').value,
              BIGO: form.findField('BIGO').value,
              MANAGER_CODE1: form.findField('MANAGER_NAME1_CODE').value,
              MANAGER_CODE2: form.findField('MANAGER_NAME2_CODE').value,
              MANAGER_CODE3: form.findField('MANAGER_NAME3_CODE').value,
              OPMAN_CODE: gUserId,
              IUD: 'IU',
            };

            Ext.Ajax.request({
              url:
                Ext.manifest.api_url + '/com/GroupWare/W0045/jvFrmBP601_01_IUD',
              method: 'POST',
              params: {
                data: Ext.util.JSON.encode(record),
              },
              success: function (response) {
                showToast(
                  replaceLocale('알림'),
                  replaceLocale('저장 하였습니다.'),
                );
                me.onNew();
                me.onView();
              },
              failure: function () {
                Ext.Msg.alert(
                  replaceLocale('알림'),
                  replaceLocale(
                    '저장하는중에 문제가 발생하였습니다.<br>계속 문제가 발생할 경우 관리자에게 문의하세요.',
                  ),
                );
                return;
              },
            });
          }
        },
      });
    } else {
      const record = {
        ISSUE_NO: exeId,
        GBN_CODE: '1', // 일반
        REG_MAN_CODE: gUserId,
        ISSUE_TITLE: form.findField('ISSUE_TITLE').value,
        STATUS_FLAG: form.findField('STATUS_FLAG').value,
        BIGO: form.findField('BIGO').value,
        MANAGER_CODE1: form.findField('MANAGER_NAME1_CODE').value,
        MANAGER_CODE2: form.findField('MANAGER_NAME2_CODE').value,
        MANAGER_CODE3: form.findField('MANAGER_NAME3_CODE').value,
        OPMAN_CODE: gUserId,
        IUD: 'IU',
      };

      Ext.Ajax.request({
        url: Ext.manifest.api_url + '/com/GroupWare/W0045/jvFrmBP601_01_IUD',
        method: 'POST',
        params: {
          data: Ext.util.JSON.encode(record),
        },
        success: function (response) {
          showToast(replaceLocale('알림'), replaceLocale('저장 하였습니다.'));
          me.onView();
        },
        failure: function () {
          Ext.Msg.alert(
            replaceLocale('알림'),
            replaceLocale(
              '저장하는중에 문제가 발생하였습니다.<br>계속 문제가 발생할 경우 관리자에게 문의하세요.',
            ),
          );
          return;
        },
      });
    }
  },

  onDelete: function () {
    var me = this;

    if (!me.rRecord) {
      Ext.Msg.alert(
        replaceLocale('알림'),
        replaceLocale('게시판을 선택하세요.'),
      );
      return;
    }

    if (!gSuperUser) {
      if (
        gUserId != me.rRecord.data.USR_ID &&
        gUserId != me.rRecord.data.MANAGER_NAME1_CODE &&
        gUserId != me.rRecord.data.MANAGER_NAME2_CODE &&
        gUserId != me.rRecord.data.MANAGER_NAME3_CODE
      ) {
        Ext.Msg.alert(
          replaceLocale('알림'),
          replaceLocale('해당 게시판에 삭제 권한이 없습니다.'),
        );
        return;
      }
    }

    Ext.MessageBox.show({
      title: replaceLocale('알림'),
      msg: replaceLocale('해당 게시판을 삭제하시겠습니까?'),
      buttons: Ext.Msg.YESNO,
      icon: Ext.MessageBox.INFO,
      fn: function (btn) {
        if (btn == 'yes') {
          const record = {
            ISSUE_NO: me.rRecord.data.ISSUE_NO,
            GBN_CODE: '',
            REG_MAN_CODE: '',
            ISSUE_TITLE: '',
            STATUS_FLAG: '',
            BIGO: '',
            MANAGER_CODE1: '',
            MANAGER_CODE2: '',
            MANAGER_CODE3: '',
            OPMAN_CODE: gUserId,
            IUD: 'D',
          };

          Ext.Ajax.request({
            url:
              Ext.manifest.api_url + '/com/GroupWare/W0045/jvFrmBP601_01_IUD',
            method: 'POST',
            params: {
              data: Ext.util.JSON.encode(record),
            },
            success: function (response) {
              showToast(
                replaceLocale('알림'),
                replaceLocale('삭제 하였습니다.'),
              );
              me.onNew();
              me.onView();
            },
            failure: function () {
              Ext.Msg.alert(
                replaceLocale('알림'),
                replaceLocale(
                  '삭제하는중에 문제가 발생하였습니다.<br>계속 문제가 발생할 경우 관리자에게 문의하세요.',
                ),
              );
              return;
            },
          });
        }
      },
    });
  },

  onCellclick_Issue: function (
    view,
    td,
    cellIndex,
    record,
    tr,
    rowIndex,
    e,
    eOpts,
  ) {
    var me = this;

    const dataIndex = view.getGridColumns()[cellIndex].dataIndex;
    if (dataIndex == 'ISSUE_NO') {
      me.rRecord = record;
      me.onSetForm();
      me.onLoadUser();
      // me.onLoadGroup();
      // me.onLoadOrg(); // 구매운영조직
    }
  },

  onSetForm: function () {
    var me = this;

    const form = me.getView().down('form').getForm();
    form.loadRecord(me.rRecord);
  },

  onBeforeCheckChange_ApplyFlag: function () {
    var me = this;

    if (!me.rRecord) {
      Ext.Msg.alert(
        replaceLocale('알림'),
        replaceLocale('게시판을 선택하세요.'),
      );
      return false;
    }
  },

  onCheckChange_ApplyFlag: function () {
    var me = this;

    var arrayItems = [];
    const store = me.getViewModel().getStore('gridStore_Group');
    store.each(function (record) {
      if (record.dirty) {
        record.set('ISSUE_NO', me.rRecord.data.ISSUE_NO);
        record.set('OPMAN_CODE', gUserId);
        record.set('IUD', record.data.APPLY_FLAG ? 'IU' : 'D');
        arrayItems.push(record.data);
      }
    });

    Ext.Ajax.request({
      url: Ext.manifest.api_url + '/com/GroupWare/W0045/jvFrmBP601_02_IUD',
      method: 'POST',
      params: {
        data: Ext.util.JSON.encode(arrayItems),
      },
      success: function (response) {
        showToast(replaceLocale('알림'), replaceLocale('저장 하였습니다.'));
        me.onView();
        store.reload();
      },
      failure: function () {
        Ext.Msg.alert(
          replaceLocale('알림'),
          replaceLocale(
            '게시판그룹 저장중에 문제가 발생하였습니다.<br>계속 문제가 발생할 경우 관리자에게 문의하세요.',
          ),
        );
        return;
      },
    });
  },

  onKeyUp_User: function (field, event, options) {
    if (event.getKey() == event.ENTER) {
      this.onSearch_User(field);
    }
  },

  onSearch_User: function (field) {
    var me = this;

    const win = Ext.create('iPlusERP.view.common.window.AddUsers');
    win.getController().pCtrl = me;
    win.getController().pLocation = field;
    win.getController().pSingleFlag = true; // 단일여부
    win.getController().pOverapFlag = false; // 중복여부

    win.show();
  },

  onClear_User: function (field) {
    var me = this;

    const form = field.up('form').getForm();

    form.findField(field.name + '_CODE').setValue('');
    form.findField(field.name).setValue('');
  },

  onSetSingleUser: function (cLocation, record, cName) {
    var me = this;

    const form = cLocation.up('form').getForm();

    form
      .findField(cLocation.name + '_CODE')
      .setValue(record.get('EMPLOYEE_NO'));
    form.findField(cLocation.name).setValue(record.get('BASE_NAME'));
  },

  onCheckChange_ApplyFlag2: function () {
    var me = this;

    var arrayItems = [];

    const store = me.getViewModel().getStore('gridStore_Org');
    store.each(function (record) {
      record.set('ISSUE_NO', me.rRecord.data.ISSUE_NO);
      record.set('OPMAN_CODE', gUserId);
      record.set('IUD', record.data.APPLY_FLAG ? 'IU' : 'D');
      arrayItems.push(record.data);
    });

    Ext.Ajax.request({
      url: Ext.manifest.api_url + '/com/GroupWare/W0045/jvFrmBP601_03_IUD',
      method: 'POST',
      params: {
        data: Ext.util.JSON.encode(arrayItems),
      },
      success: function (response) {
        showToast(replaceLocale('알림'), replaceLocale('저장 하였습니다.'));
        store.reload();
      },
      failure: function () {
        Ext.Msg.alert(
          replaceLocale('알림'),
          replaceLocale(
            '구매운영조직 저장중에 문제가 발생하였습니다.<br>계속 문제가 발생할 경우 관리자에게 문의하세요.',
          ),
        );
        return;
      },
    });
  },

  onBtn_AddUser: function (btn) {
    var me = this;

    if (me.rGroupCode == '') {
      return;
    }

    var win = Ext.create('iPlusERP.view.common.window.AddUsers');
    win.show();
    win.getController().pCtrl = me;
    win.getController().pLocation = btn.up('grid');
  },

  onSetMultiUser: function (grid, pStore) {
    var me = this;

    var store = grid.getStore();

    let arraysItems = [];
    pStore.each(function (record, index) {
      const findRecord = store.findRecord(
        'EMPLOYEE_NO',
        record.get('EMPLOYEE_NO'),
      );
      if (!findRecord) {
        record.set('ISSUE_NO', me.rRecord.get('ISSUE_NO'));
        record.set('OPMAN_CODE', gUserId);
        record.set('IUD', 'IU');

        arraysItems.push(record.copy(null));
      }
    });

    store.add(arraysItems);
    store.sync({
      success: function () {
        showToast(
          replaceLocale('알림'),
          replaceLocale('사용자를 추가 하였습니다.'),
        );
        store.reload();
      },
      callback: function () {},
    });
  },

  onUserRemove: function (grid, rowIndex, colIndex) {
    var me = this;

    grid.getSelectionModel().select(rowIndex);

    var sm = grid.getSelectionModel().getSelection()[0];

    var store = grid.getStore();

    if (sm) {
      Ext.MessageBox.show({
        title: replaceLocale(TITLE_INFO),
        msg: replaceLocale('해당 사용자를 삭제하시겠습니까?'),
        buttons: Ext.Msg.YESNO,
        icon: Ext.MessageBox.INFO,
        fn: function (msg) {
          if (msg == 'yes') {
            sm.set('OPMAN_CODE', gUserId);
            sm.set('IUD', 'D');
            store.remove(sm);

            store.sync({
              success: function () {
                showToast(
                  replaceLocale('알림'),
                  replaceLocale('사용자를 삭제 하였습니다.'),
                );
              },
            });
          }
        },
      });
    }
  },
});
