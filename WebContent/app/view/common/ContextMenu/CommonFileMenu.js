Ext.define('iPlusERP.view.common.ContextMenu.CommonFileMenu', {
  extend: 'Ext.menu.Menu',

  rView: false,
  rMainRecord: false,
  rRecord: false,
  rStore: false,

  onSetMenu: function () {
    var me = this;

    me.add(
      {
        text: replaceLocale('미리보기'),
        iconCls: 'far fa-eye',
        disabled: me.onGetAuthMenu('02', me.rRecord),
        handler: function (menu) {
          me.onInsertTEA141_03(); // 열람이력
        },
      },
      {
        text: replaceLocale('기간연장'),
        iconCls: 'far fa-clock',
        disabled: me.onGetAuthMenu('01', me.rRecord),
        handler: function (menu) {
          me.onTermUpdate();
        },
      },
      {
        text: replaceLocale('다운로드'),
        iconCls: 'far fa-arrow-alt-circle-down',
        disabled: me.onGetAuthMenu('02', me.rRecord),
        handler: function (menu) {
          me.onInsertTEA141_02(); // 열람이력
        },
      },
      {
        xtype: 'menuseparator',
      },
      {
        text: replaceLocale('삭제'),
        iconCls: 'far fa-trash-alt',
        disabled: me.onGetAuthMenu('03', me.rRecord),
        handler: function (menu) {
          me.onDeleteFile();
        },
      },
    );
  },

  onTermUpdate: function () {
    var me = this;

    if (!me.rRecord) {
      return;
    }

    Ext.MessageBox.show({
      title: replaceLocale(TITLE_INFO),
      msg: replaceLocale('선택한 파일 기간을 연장할까요?'),
      buttons: Ext.Msg.YESNO,
      icon: Ext.MessageBox.INFO,
      fn: function (msg) {
        if (msg == 'yes') {
          // me.rView.getEl().mask(replaceLocale('데이터 처리중..'));

          me.rRecord.set('IUD', 'U2', { dirty: false });

          Ext.Ajax.request({
            method: 'POST',
            url:
              Ext.manifest.api_url +
              '/com/GroupWare/Cmn/jvStoreFunction_TEA141_IUD',
            params: {
              TEA141VO: Ext.encode(me.rRecord.data),
              TEA133VO: Ext.encode(me.onItemsTEA133Term(me.rRecord)),
            },
            success: function (response) {
              me.rView.getEl().unmask();

              var obj = response.responseText
                ? Ext.JSON.decode(response.responseText)
                : response.responseJson;
              if (obj && obj.success == 'false') {
                me.rView.getEl().unmask();
                Ext.MessageBox.show({
                  title: TITLE_ERROR,
                  msg: obj.message,
                  icon: Ext.MessageBox.ERROR,
                  buttons: Ext.Msg.OK,
                });
                return;
              }

              showToast(TITLE_INFO, MESSAGE_MODIFY);
              me.onViewDocu();
              me.onViewReply();
            },
            failure: function () {
              me.rView.getEl().unmask();
            },
          });
        }
      },
    });
  },

  onInsertTEA141_02: function () {
    var me = this;

    if (!me.rRecord) {
      return;
    }

    // me.rView.getEl().mask(replaceLocale('데이터 처리중..'));

    var item = {
      EABUS_NO: me.rMainRecord.get('EABUS_NO'),
      EA_EXE_ID: me.rMainRecord.get('EA_EXE_ID'),
      DOCU_CODE: me.rRecord.get('DOCU_CODE'),
      VIEW_SEQ: 0,
      OPMAN_CODE: gUserId,
      VIEW_FLAG: '2',
      IUD: 'I',
    };

    Ext.Ajax.request({
      method: 'POST',
      url:
        Ext.manifest.api_url +
        '/com/GroupWare/Cmn/jvStoreFunction_TEA141_02_IUD',
      params: {
        TEA141_02VO: Ext.encode(item),
      },
      success: function (response) {
        me.rView.getEl().unmask();

        var obj = response.responseText
          ? Ext.JSON.decode(response.responseText)
          : response.responseJson;
        if (obj && obj.success == 'false') {
          me.rView.getEl().unmask();
          Ext.MessageBox.show({
            title: TITLE_ERROR,
            msg: obj.message,
            icon: Ext.MessageBox.ERROR,
            buttons: Ext.Msg.OK,
          });
          return;
        }

        const downUrl =
          Ext.manifest.api_url +
          '/com/etc/jvFileDownload2?FileCode=' +
          me.rRecord.get('DOCU_CODE') +
          '&FileName=' +
          encodeURIComponent(me.rRecord.get('DOCU_NAME'));
        window.open(downUrl, '_self');

        me.onViewDocu();
      },
      failure: function () {
        me.rView.getEl().unmask();
      },
    });
  },

  onInsertTEA141_03: function () {
    var me = this;

    if (!me.rRecord) {
      return;
    }

    me.rView.getEl().mask(replaceLocale('미리보기 준비중..'));

    var item = {
      EABUS_NO: me.rMainRecord.get('EABUS_NO'),
      EA_EXE_ID: me.rMainRecord.get('EA_EXE_ID'),
      DOCU_CODE: me.rRecord.get('DOCU_CODE'),
      VIEW_SEQ: 0,
      OPMAN_CODE: gUserId,
      VIEW_FLAG: '2',
      IUD: 'I',
    };

    var viewItem = {
      FileCode: me.rRecord.get('DOCU_CODE'),
      FileName: me.rRecord.get('DOCU_NAME'),
    };

    Ext.Ajax.request({
      method: 'POST',
      url:
        Ext.manifest.api_url +
        '/com/GroupWare/Cmn/jvStoreFunction_TEA141_02_IUD',
      params: {
        TEA141_02VO: Ext.encode(item),
        TEA141_02VO_VIEWER: Ext.encode(viewItem),
      },
      success: function (response) {
        me.rView.getEl().unmask();

        var obj = response.responseText
          ? Ext.JSON.decode(response.responseText)
          : response.responseJson;
        if (obj && obj.success == 'false') {
          me.rView.getEl().unmask();
          Ext.MessageBox.show({
            title: TITLE_ERROR,
            msg: obj.message,
            icon: Ext.MessageBox.ERROR,
            buttons: Ext.Msg.OK,
          });
          return;
        }

        window.open(obj.viewerUrl, obj.openGbn);

        me.onViewDocu();
      },
      failure: function () {
        me.rView.getEl().unmask();
      },
    });
  },

  onDeleteFile: function () {
    var me = this;

    if (!me.rRecord) {
      return;
    }

    Ext.MessageBox.show({
      title: replaceLocale(TITLE_INFO),
      msg: replaceLocale('선택한 파일을 삭제할까요?'),
      buttons: Ext.Msg.YESNO,
      icon: Ext.MessageBox.INFO,
      fn: function (msg) {
        if (msg == 'yes') {
          // me.rView.getEl().mask(replaceLocale('데이터 처리중..'));

          me.rRecord.set('IUD', 'D', { dirty: false });

          Ext.Ajax.request({
            method: 'POST',
            url:
              Ext.manifest.api_url +
              '/com/GroupWare/Cmn/jvStoreFunction_TEA141_IUD',
            params: {
              TEA141VO: Ext.encode(me.rRecord.data),
              TEA133VO: Ext.encode(me.onItemsTEA133Delete(me.rRecord)),
            },
            success: function (response) {
              me.rView.getEl().unmask();

              var obj = response.responseText
                ? Ext.JSON.decode(response.responseText)
                : response.responseJson;
              if (obj && obj.success == 'false') {
                me.rView.getEl().unmask();
                Ext.MessageBox.show({
                  title: TITLE_ERROR,
                  msg: obj.message,
                  icon: Ext.MessageBox.ERROR,
                  buttons: Ext.Msg.OK,
                });
                return;
              }

              showToast(TITLE_INFO, MESSAGE_DELETE);
              me.onViewDocu();
              me.onViewReply();
            },
            failure: function () {
              me.rView.getEl().unmask();
            },
          });
        }
      },
    });
  },

  onGetAuthMenu: function (gbnCode, record) {
    var me = this;

    let isThere = false;

    if (gbnCode == '01') {
      if (!gSuperUser) {
        if (
          record.get('VIEW_CAN_FLAG') == '1' ||
          record.get('VIEW_CAN_FLAG') == '0'
        ) {
          if (!record.get('SECURITY_FLAG')) {
            if (record.get('OPMAN_CODE').trim() != gUserId) {
              isThere = true;
            }
          }
        } else if (record.get('VIEW_CAN_FLAG') == '2') {
          if (record.get('OPMAN_CODE').trim() != gUserId) {
            isThere = true;
          }
        } else {
          if (record.get('OPMAN_CODE').trim() != gUserId) {
            isThere = true;
          }
        }
      }
    } else if (gbnCode == '02') {
      if (
        record.get('VIEW_CAN_FLAG') == '1' ||
        record.get('VIEW_CAN_FLAG') == '2' ||
        record.get('VIEW_CAN_FLAG') == '0'
      ) {
        if (record.get('DOWNLOAD_TERM_FLAG') == '1') {
          isThere = true;
        }
      } else {
        if (record.get('SECURITY_ALL_OPEN_FLAG') == '0') {
          if (record.get('OPMAN_CODE').trim() != gUserId) {
            isThere = true;
          }
        }
      }
    } else if (gbnCode == '03') {
      if (!gSuperUser) {
        if (
          record.get('VIEW_CAN_FLAG') == '1' ||
          record.get('VIEW_CAN_FLAG') == '0'
        ) {
          if (!record.get('SECURITY_FLAG')) {
            if (record.get('OPMAN_CODE').trim() != gUserId) {
              isThere = true;
            }
          }
        } else if (record.get('VIEW_CAN_FLAG') == '2') {
          if (record.get('OPMAN_CODE').trim() != gUserId) {
            isThere = true;
          }
        } else {
          if (record.get('OPMAN_CODE').trim() != gUserId) {
            isThere = true;
          }
        }
      }
    } else if (gbnCode == '04') {
      if (!gSuperUser) {
        isThere = true;
      } else {
        const fileExt = record.get('FILE_EXT').toLowerCase();
        if (
          fileExt != 'pptx' &&
          fileExt != 'ppt' &&
          fileExt != 'xlsx' &&
          fileExt != 'xls' &&
          fileExt != 'pdf'
        ) {
          isThere = true;
        }
      }
    }

    return isThere;
  },

  onViewDocu: function () {
    var me = this;

    if (!me.rStore) {
      return;
    }

    me.rStore.reload();
  },

  onViewReply: function () {
    var me = this;

    if (!me.rView.down('#grid_Comment01')) {
      return;
    }

    me.rView.down('#grid_Comment01').getStore().reload();
  },

  onItemsTEA133Term: function (record) {
    var me = this;

    let items = {
      EA_EXE_ID: record.get('EA_EXE_ID'),
      EABUS_NO: record.get('EABUS_NO'),
      GBN_CODE: 1,
      EXE_SEQ: 0,
      ANSWER_SEQ: 0,
      ANSWER_GBN_NAME: '기간연장',
      ANSWER_CNT:
        '첨부파일(' + record.get('DOCU_NAME') + ') 을 [기간연장] 하였습니다.',
      BASE_NAME: gBaseName,
      LEVEL_NAME: gLevelName,
      MAIN_VIEW_FLAG: '1',
      OPMAN_CODE: gUserId,
      IUD: 'I',
    };

    return items;
  },

  onItemsTEA133Delete: function (record) {
    var me = this;

    let items = {
      EA_EXE_ID: record.get('EA_EXE_ID'),
      EABUS_NO: record.get('EABUS_NO'),
      GBN_CODE: 1,
      EXE_SEQ: 0,
      ANSWER_SEQ: 0,
      ANSWER_GBN_NAME: '파일삭제',
      ANSWER_CNT:
        '첨부파일(' + record.get('DOCU_NAME') + ') 을 [삭제] 하였습니다.',
      BASE_NAME: gBaseName,
      LEVEL_NAME: gLevelName,
      MAIN_VIEW_FLAG: '0',
      OPMAN_CODE: gUserId,
      IUD: 'I',
    };

    return items;
  },
});
