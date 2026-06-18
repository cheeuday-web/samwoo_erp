Ext.define('iPlusERP.view.GW.WGW000.FrmEA105Controller', {
  extend: 'Ext.app.ViewController',
  alias: 'controller.FrmEA105',

  rEaExeId: false,
  tSecurityFlag: false,
  rAuthFlag: true,
  rViewFlag: false,

  rSelectRecord: false, // 선택한 문서 레코드
  rAnswerRecord: false, // 댓글 레토드
  rRecord: false, // 조회된 레코드

  init: function () {
    this.control({
      FrmEA105: {
        boxready: 'onBoxReady',
      },
      'FrmEA105 #ATTACH_GRID': {
        itemcontextmenu: 'onItemContextMenu_AttachGrid',
      },
      'FrmEA105Window #ATTACH_GRID': {
        itemcontextmenu: 'onItemContextMenu_AttachGrid',
      },
    });
  },

  onBoxReady: function () {
    var me = this;

    // const store = me.getViewModel().getStore('gridStoreAppInit');
    // store.getAt(0).set('SIGN1', gDeptCode + '/' + gLevelName, { dirty: false });
    // store.getAt(2).set('SIGN1', gUserId + '/(1)/' + gBaseName, { dirty: false });

    me.onNew();
  },

  onNew: function () {
    var me = this;

    me.rRecord = false;
    me.rAnswerRecord = false;
    me.rAnswerRecord2 = false;

    const store = me.getViewModel().getStore('gridStoreAppInit');
    for (var i = 1; i < 10; i++) {
      var SIGN = 'SIGN' + i;
      store.getAt(0).set(SIGN, '', { dirty: false });
      store.getAt(1).set(SIGN, '', { dirty: false });
      store.getAt(2).set(SIGN, '', { dirty: false });
      store.getAt(3).set(SIGN, '', { dirty: false });
    }

    store.getAt(0).set('SIGN1', gDeptCode + '/' + gLevelName, { dirty: false });
    store
      .getAt(2)
      .set('SIGN1', gUserId + '/(1)/' + gBaseName, { dirty: false });

    const form = me.getView().down('#formMain').getForm();
    me.getView().down('#imageFrmEA101_01').setSrc('');
    form.reset();

    if (editorFrmEA105.html) {
      editorFrmEA105.html.set('');
    }

    me.getView().down('#tf_DiscussionUser').setValue(null);
    me.getView().down('#tf_RefUser').setValue(null);

    me.getView().down('tabpanel').setActiveTab(0);
    me.getView().down('#tpAfter').setDisabled(true);

    me.getView().down('#btn_CmdWF_FrmEA101').setDisabled(true); // 결재신청
    me.getView().down('#btn_CmdAnswer_FrmEA101').setDisabled(true); // 댓글등록
    me.getView().down('#btn_CmdReSave_FrmEA101').setDisabled(true); // 다른이름으로 저장
    me.getView().down('#btn_CmdUpdate_FrmEA101').setDisabled(true); // 내용수정 저장
    me.getView().down('#btn_CmdEmpAdd_FrmEA101').setDisabled(true);

    me.getViewModel().getStore('gridStoreApp').removeAll();
    me.getViewModel().getStore('gridStoreApp').clearData();
    me.getViewModel().getStore('emptyStore_App').removeAll();
    me.getViewModel().getStore('emptyStore_App').clearData();
    me.getViewModel().getStore('tagStore_Discussion').removeAll();
    me.getViewModel().getStore('tagStore_Discussion').clearData();
    me.getViewModel().getStore('tagStore_Ref').removeAll();
    me.getViewModel().getStore('tagStore_Ref').clearData();
    me.getViewModel().getStore('gridStoreDocu').removeAll();
    me.getViewModel().getStore('gridStoreDocu').clearData();
    me.getViewModel().getStore('gridStoreReply').removeAll();
    me.getViewModel().getStore('gridStoreReply').clearData();

    for (var i = 0; i < 10; i++) {
      let emptyStore = Ext.getStore(
        'gridStore_User2_' + String(i + 1) + '_005',
      );
      if (emptyStore) {
        emptyStore.removeAll();
      }
    }
  },

  onView: function () {
    var me = this;

    const store = me.getViewModel().getStore('formStoreMain');
    store.load({
      params: {
        EA_EXE_ID: me.rEaExeId,
        EABUS_NO: '005',
        EMPLOYEE_NO: gUserId,
      },
      callback: function (records, op, success) {
        if (success) {
          if (records.length == 0) {
            return;
          }

          me.rRecord = store.getAt(0);

          const form = me.getView().down('#formMain');
          const formSub = me.getView().down('#formSub');
          form.getForm().loadRecord(me.rRecord);
          formSub.getForm().loadRecord(me.rRecord);

          form
            .getForm()
            .findField('GBN_NAME')
            .setCodeValue(me.rRecord.get('GBN_CODE'));

          me.getView().down('#tpAfter').setDisabled(false);

          me.getView()
            .down('#imageFrmEA101_01')
            .setSrc(
              'resources/images/gbn' + me.rRecord.get('STATUS_GBN') + '.png',
            );

          if (me.getView().xtype == 'FrmEA105') {
            editorFrmEA105.html.set(me.rRecord.get('TXT_CNT'));
            editorFrmEA105After.html.set(me.rRecord.get('AFTER_CNT'));
          }

          if (me.getView().down('#editorFrmEA105')) {
            me.getView()
              .down('#editorFrmEA105')
              .setHtml(
                '<div class="fr-view">' + me.rRecord.get('TXT_CNT') + '</div>',
              );
            me.getView()
              .down('#editorFrmEA105After')
              .setHtml(
                '<div class="fr-view">' +
                  me.rRecord.get('AFTER_CNT') +
                  '</div>',
              );
          }

          me.onViewApp();
          me.onViewReply(); // 결재의견
          me.onViewDocu(); // 첨부파일

          me.onViewRefAfter();
          me.onViewReplyAfter(); // 결재의견

          if (me.rRecord.get('TWF_DATE')) {
            me.getView().down('#btn_CmdWF_FrmEA101').setDisabled(true); // 결재신청
            me.getView().down('#btn_CmdAnswer_FrmEA101').setDisabled(false); // 댓글등록
            me.getView().down('#btn_CmdEmpAdd_FrmEA101').setDisabled(false);
          } else {
            me.getView().down('#btn_CmdWF_FrmEA101').setDisabled(false); // 결재신청
            me.getView().down('#btn_CmdAnswer_FrmEA101').setDisabled(true); // 댓글등록
            me.getView().down('#btn_CmdEmpAdd_FrmEA101').setDisabled(true);
          }

          if (me.rRecord.get('AFTER_TWF_DATE')) {
            me.getView().down('#btn_CmdEmpCopy_FrmEA101').setDisabled(true); // 결재신청
            me.getView().down('#btn_CmdAfterWF_FrmEA101').setDisabled(true); // 결재신청
            me.getView()
              .down('#btn_CmdAnswer_FrmEA101After')
              .setDisabled(false); // 댓글등록
          } else {
            if (me.getView().xtype == 'FrmEA105') {
              me.getView()
                .down('#btn_CmdEmpCopy_FrmEA101')
                .setDisabled(
                  Ext.util.Format.trim(me.rRecord.get('EMP_CODE')) == gUserId
                    ? false
                    : true,
                ); // 결재신청
              me.getView()
                .down('#btn_CmdAfterWF_FrmEA101')
                .setDisabled(
                  Ext.util.Format.trim(me.rRecord.get('EMP_CODE')) == gUserId
                    ? false
                    : true,
                ); // 결재신청
            } else {
              me.getView().down('#btn_CmdAfterEmpAdd_FrmEA101').setHidden(true);
              me.getView().down('#btn_CmdEmpCopy_FrmEA101').setHidden(true); // 결재신청
              me.getView().down('#btn_CmdAfterWF_FrmEA101').setHidden(true); // 결재신청
            }
            me.getView().down('#btn_CmdAnswer_FrmEA101After').setDisabled(true); // 댓글등록
          }

          if (Ext.util.Format.trim(me.rRecord.get('EMP_CODE')) == gUserId) {
            me.getView().down('#btnDecSetFrmEA101').setDisabled(false); // 결재선 설정
            me.getView().down('#btn_CmdReSave_FrmEA101').setDisabled(false); // 다른이름으로 저장
            me.getView().down('#btn_CmdUpdate_FrmEA101').setDisabled(false); // 내용수정 저장
          } else {
            me.getView().down('#btnDecSetFrmEA101').setDisabled(true); // 결재선 설정
            me.getView().down('#btn_CmdReSave_FrmEA101').setDisabled(true); // 다른이름으로 저장
            me.getView().down('#btn_CmdUpdate_FrmEA101').setDisabled(true); // 내용수정 저장
          }

          me.getView().getEl().unmask();
        }
      },
    });
  },

  onReg: function () {
    var me = this;

    const form = me.getView().down('#formMain').getForm();
    if (!form.isValid()) {
      Ext.Msg.alert(TITLE_INFO, MESSAGE_FIELD_VALIDATION);
      return;
    }

    if (me.rRecord) {
      if (me.rRecord.get('TWF_DATE')) {
        Ext.Msg.alert(
          TITLE_INFO,
          '해당 기안/검토서는 기안내역이 이미 통보되었습니다.<br>내용수정 저장은 해당 탭에서 [내용수정]버튼으로 처리하세요.',
        );
        return;
      }

      if (me.rRecord.get('EMP_CODE').trim() != gUserId) {
        Ext.Msg.alert(TITLE_INFO, MESSAGE_APPROVE_AUTH);
        return;
      }
    }

    Ext.MessageBox.show({
      title: replaceLocale(TITLE_INFO),
      msg: replaceLocale(MESSAGE_REG_QUESTION),
      buttons: Ext.Msg.YESNO,
      icon: Ext.MessageBox.INFO,
      fn: function (msg) {
        if (msg == 'yes') {
          me.getView().getEl().mask(replaceLocale('데이터 처리중..'));

          Ext.Ajax.request({
            method: 'POST',
            url:
              Ext.manifest.api_url +
              '/com/GroupWare/Cmn/jvStoreFunction_TEA131_IUD',
            params: {
              TEA131VO: Ext.encode(me.onItemsTEA131(form)), // 메인기안
              TEA132VO: Ext.encode(me.onItemsTEA132('01')), // 결재선
            },
            success: function (response) {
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

              me.rEaExeId = obj.EA_EXE_ID;

              showToast(TITLE_INFO, MESSAGE_REG);
              me.onNew();
              me.onView();
            },
            failure: function () {
              me.getView().getEl().unmask();
            },
          });
        }
      },
    });
  },

  onDelete: function () {
    var me = this;

    const form = me.getView().down('#formMain').getForm();

    if (me.rRecord) {
      if (me.rRecord.get('EMP_CODE').trim() != gUserId) {
        Ext.Msg.alert(TITLE_INFO, MESSAGE_APPROVE_AUTH);
        return;
      }
    } else {
      Ext.Msg.alert(
        replaceLocale(TITLE_INFO),
        replaceLocale('해당 문서는 저장되지 않은 상태입니다.'),
      );
      return;
    }

    Ext.MessageBox.show({
      title: replaceLocale(TITLE_INFO),
      msg: replaceLocale('해당 문서를 삭제할까요?'),
      buttons: Ext.Msg.YESNO,
      icon: Ext.MessageBox.INFO,
      fn: function (btn) {
        if (btn == 'yes') {
          me.onTEA131_DELETE(form);
        }
      },
    });
  },

  onTEA131_DELETE: function (form) {
    var me = this;

    me.getView().getEl().mask(replaceLocale('데이터 처리중..'));

    Ext.Ajax.request({
      method: 'POST',
      url:
        Ext.manifest.api_url +
        '/com/GroupWare/Cmn/jvStoreFunction_TEA131_DELETE',
      params: {
        TEA131VO: Ext.encode(me.onItemsTEA131(form)), // 메인기안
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

        showToast(TITLE_INFO, MESSAGE_DELETE);
        me.onNew();
      },
      failure: function () {
        me.getView().getEl().unmask();
      },
    });
  },

  onApprove: function (btn) {
    var me = this;

    if (!me.rRecord) {
      return;
    }

    Ext.MessageBox.show({
      title: replaceLocale(TITLE_INFO),
      msg: btn.text + ' ' + replaceLocale('하시겠습니까?'),
      buttons: Ext.Msg.YESNO,
      icon: Ext.MessageBox.INFO,
      fn: function (msg) {
        if (msg == 'yes') {
          me.Lfn_TEA132_Update_YES(btn.text);
        }
      },
    });
  },

  onReturn: function (btn) {
    var me = this;

    if (!me.rRecord) {
      return;
    }

    Ext.MessageBox.show({
      title: replaceLocale(TITLE_INFO),
      msg: btn.text + ' ' + replaceLocale('하시겠습니까?'),
      buttons: Ext.Msg.YESNO,
      icon: Ext.MessageBox.INFO,
      fn: function (msg) {
        if (msg == 'yes') {
          me.Lfn_TEA132_Update_NO(btn.text);
        }
      },
    });
  },

  Lfn_TEA132_Update_YES: function (appMsg) {
    var me = this;

    me.getView().getEl().mask(replaceLocale('데이터 처리중..'));

    Ext.Ajax.request({
      method: 'POST',
      url:
        Ext.manifest.api_url +
        '/com/GroupWare/Cmn/jvStoreFunction_APP_ANSWER_IUD',
      params: {
        TEA132ANSWERVO: Ext.encode(me.onItemsTEA132ANSWER(appMsg)),
        TEA133ANSWERVO: Ext.encode(me.onItemsTEA133ANSWER(appMsg)),
      },
      success: function (response) {
        me.getView().down('#onApprove').setDisabled(true);
        me.getView().down('#onReturn').setDisabled(true);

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

        showToast(TITLE_INFO, MESSAGE_REG);
        me.onView();
      },
      failure: function () {
        me.getView().getEl().unmask();
      },
    });
  },

  Lfn_TEA132_Update_NO: function (appMsg) {
    var me = this;

    me.getView().getEl().mask(replaceLocale('데이터 처리중..'));

    Ext.Ajax.request({
      method: 'POST',
      url:
        Ext.manifest.api_url +
        '/com/GroupWare/Cmn/jvStoreFunction_APP_ANSWER_IUD',
      params: {
        TEA132ANSWERVO: Ext.encode(me.onItemsTEA132ANSWER2(appMsg)),
        TEA133ANSWERVO: Ext.encode(me.onItemsTEA133ANSWER(appMsg)),
      },
      success: function (response) {
        me.getView().down('#onApprove').setDisabled(true);
        me.getView().down('#onReturn').setDisabled(true);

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

        showToast(TITLE_INFO, MESSAGE_REG);
        me.onView();
      },
      failure: function () {
        me.getView().getEl().unmask();
      },
    });
  },

  onItemsTEA132ANSWER: function (appMsg) {
    var me = this;

    var item = {
      EA_EXE_ID: me.rSelectRecord.get('EA_EXE_ID'),
      EABUS_NO: '005',
      GBN_CODE: me.rSelectRecord.get('GBN_CODE'),
      EXE_SEQ: me.rSelectRecord.get('EXE_SEQ'),
      MULDEC_FLAG: me.rSelectRecord.get('MULDEC_FLAG'),
      USER_ID: gUserId,
      OPTION_NAME: appMsg,
      APP_FLAG: appMsg == '확인' || appMsg == '협의' ? '2' : '1',
    };

    return item;
  },

  onItemsTEA132ANSWER2: function (appMsg) {
    var me = this;

    var item = {
      EA_EXE_ID: me.rSelectRecord.get('EA_EXE_ID'),
      EABUS_NO: '005',
      GBN_CODE: me.rSelectRecord.get('GBN_CODE'),
      EXE_SEQ: me.rSelectRecord.get('EXE_SEQ'),
      MULDEC_FLAG: me.rSelectRecord.get('MULDEC_FLAG'),
      USER_ID: gUserId,
      OPTION_NAME: appMsg,
      APP_FLAG: '3',
    };

    return item;
  },

  onItemsTEA133ANSWER: function (appMsg) {
    var me = this;

    var item = {
      EABUS_NO: '005',
      EA_EXE_ID: me.rEaExeId,
      GBN_CODE: me.rSelectRecord.get('GBN_CODE'),
      EXE_SEQ: 0,
      ANSWER_SEQ: 0,
      ANSWER_CNT: me.getAnswerCnt(appMsg, me.rSelectRecord.get('GBN_CODE')),
      ANSWER_GBN_NAME: appMsg,
      BASE_NAME: gBaseName,
      LEVEL_NAME: gLevelName,
      EMPLOYEE_NO: gUserId,
      OPMAN_CODE: gUserId,
      MAIN_VIEW_FLAG: me.getMainViewFlag2(me.rSelectRecord.get('GBN_CODE')),
      OK_REVIEW_FLAG: '1',
      IUD: 'I',
    };

    return item;
  },

  getAnswerCnt: function (appMsg, gbnCode) {
    var me = this;

    let answerCnt = '';
    if (gbnCode == '1') {
      if (appMsg != '') {
        answerCnt =
          me.getView().down('#tf_Answer_FrmEA101').getValue() == ''
            ? '[' + appMsg + '] 하였습니다.'
            : me.getView().down('#tf_Answer_FrmEA101').getValue();
      } else {
        answerCnt = me.getView().down('#tf_Answer_FrmEA101').getValue();
      }
    } else {
      if (appMsg != '') {
        answerCnt =
          me.getView().down('#tf_Answer_FrmEA101After').getValue() == ''
            ? '[' + appMsg + '] 하였습니다.'
            : me.getView().down('#tf_Answer_FrmEA101After').getValue();
      } else {
        answerCnt = me.getView().down('#tf_Answer_FrmEA101After').getValue();
      }
    }

    return answerCnt;
  },

  getMainViewFlag: function (gbnCode) {
    var me = this;

    let mainViewFlag = '0';
    if (gbnCode == '1') {
      mainViewFlag = me.getView().down('#cbf_mainViewFlag').getValue()
        ? '1'
        : '0';
    } else {
      mainViewFlag = me.getView().down('#cbf_mainViewFlagAfter').getValue()
        ? '1'
        : '0';
    }

    return mainViewFlag;
  },

  getMainViewFlag2: function (gbnCode) {
    var me = this;

    let mainViewFlag = '0';
    if (gbnCode == '1') {
      mainViewFlag =
        me.getView().down('#tf_Answer_FrmEA101').getValue().length > 0
          ? '1'
          : '0';
    } else {
      mainViewFlag =
        me.getView().down('#tf_Answer_FrmEA101After').getValue().length > 0
          ? '1'
          : '0';
    }

    return mainViewFlag;
  },

  onApprovalApp: function () {
    var me = this;

    if (!me.rRecord) {
      return;
    }

    if (Ext.util.Format.trim(me.rRecord.get('EMP_CODE')) != gUserId) {
      Ext.Msg.alert(
        replaceLocale(TITLE_INFO),
        replaceLocale(MESSAGE_APPROVE_AUTH),
      );
      return;
    }

    const form = me.getView().down('#formMain').getForm();
    if (!form.isValid()) {
      Ext.Msg.alert(
        replaceLocale(TITLE_INFO),
        replaceLocale(MESSAGE_FIELD_VALIDATION),
      );
      return;
    }

    const storeInit = me.getViewModel().getStore('gridStoreAppInit');
    if (!storeInit.getAt(0).get('SIGN2')) {
      Ext.MessageBox.show({
        title: replaceLocale(TITLE_INFO),
        msg:
          replaceLocale('결재자가 없을 경우 신청과 동시에 승인 처리됩니다.') +
          '<br>' +
          replaceLocale('그래도 진행할까요?'),
        buttons: Ext.Msg.YESNO,
        icon: Ext.MessageBox.INFO,
        fn: function (btn) {
          if (btn == 'yes') {
            me.Lfn_TEA131_Update_3(form);
          }
        },
      });
      return;
    }

    Ext.MessageBox.show({
      title: replaceLocale(TITLE_INFO),
      msg:
        replaceLocale('저장과 동시에 결재자에게 실시간 통보됩니다.') +
        '<br>' +
        replaceLocale('통보후에는 일부 내용 변경이 불가합니다.') +
        '<br>' +
        replaceLocale('내용 저장과 결재신청을 진행하시겠습니까?'),
      buttons: Ext.Msg.YESNO,
      icon: Ext.MessageBox.INFO,
      fn: function (btn) {
        if (btn == 'yes') {
          me.Lfn_TEA131_Update_2(form);
        }
      },
    });
  },

  onAfterWF: function (btn) {
    var me = this;

    if (!me.rRecord) {
      Ext.Msg.alert(
        replaceLocale(TITLE_INFO),
        replaceLocale('해당 문서는 저장되지 않은 상태입니다.'),
      );
      return;
    }

    if (me.rRecord.get('AFTER_TWF_DATE')) {
      Ext.Msg.alert(
        TITLE_INFO,
        replaceLocale('이미 조치내역이 통보되었습니다.'),
      );
      return;
    }

    if (me.rRecord.get('EMP_CODE').trim() != gUserId) {
      Ext.Msg.alert(TITLE_INFO, MESSAGE_APPROVE_AUTH);
      return;
    }

    var store = me.getViewModel().getStore('gridStore_Ref');
    if (store.getCount() == 0) {
      Ext.Msg.alert(
        TITLE_INFO,
        replaceLocale('조치내역 통보 수신자를 선택하세요.'),
      );
      return;
    }

    const form = me.getView().down('#formMain').getForm();
    if (!form.isValid()) {
      Ext.Msg.alert(
        replaceLocale(TITLE_INFO),
        replaceLocale(MESSAGE_FIELD_VALIDATION),
      );
      return;
    }

    Ext.MessageBox.show({
      title: replaceLocale(TITLE_INFO),
      msg: replaceLocale('수신자에게 조치내역을 통보할까요?'),
      buttons: Ext.Msg.YESNO,
      icon: Ext.MessageBox.INFO,
      fn: function (msg) {
        if (msg == 'yes') {
          me.Lfn_TEA131_Update_4(form);
        }
      },
    });
  },

  Lfn_TEA131_Update_2: function (form) {
    var me = this;

    me.getView().getEl().mask(replaceLocale('데이터 처리중..'));

    Ext.Ajax.request({
      method: 'POST',
      url:
        Ext.manifest.api_url + '/com/GroupWare/Cmn/jvStoreFunction_TEA131_IUD',
      params: {
        TEA131VO: Ext.encode(me.onItemsTEA131Update2(form)), // 메인기안
        TEA132VO: Ext.encode(me.onItemsTEA132('02')), // 결재선
        TEA133VO: Ext.encode(me.onItemsTEA133()), // 결재댓글
      },
      success: function (response) {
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

        me.rEaExeId = obj.EA_EXE_ID;

        showToast(TITLE_INFO, MESSAGE_REG);
        me.onNew();
        me.onView();
      },
      failure: function () {
        me.getView().getEl().unmask();
      },
    });
  },

  Lfn_TEA131_Update_3: function (form) {
    var me = this;

    me.getView().getEl().mask(replaceLocale('데이터 처리중..'));

    Ext.Ajax.request({
      method: 'POST',
      url:
        Ext.manifest.api_url + '/com/GroupWare/Cmn/jvStoreFunction_TEA131_IUD',
      params: {
        TEA131VO: Ext.encode(me.onItemsTEA131Update3(form)), // 메인기안
        TEA132VO: Ext.encode(me.onItemsTEA132('02')), // 결재선
        TEA133VO: Ext.encode(me.onItemsTEA133()), // 결재댓글
      },
      success: function (response) {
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

        me.rEaExeId = obj.EA_EXE_ID;

        showToast(TITLE_INFO, MESSAGE_REG);
        me.onNew();
        me.onView();
      },
      failure: function () {
        me.getView().getEl().unmask();
      },
    });
  },

  Lfn_TEA131_Update_4: function (form) {
    var me = this;

    me.getView().getEl().mask(replaceLocale('데이터 처리중..'));

    Ext.Ajax.request({
      method: 'POST',
      url:
        Ext.manifest.api_url + '/com/GroupWare/Cmn/jvStoreFunction_TEA131_IUD',
      params: {
        TEA131VO: Ext.encode(me.onItemsTEA131Update5(form)), // 메인기안
        TEA132VO: Ext.encode(me.onItemsTEA132After('02')), // 결재선
        TEA133VO: Ext.encode(me.onItemsTEA133After()), // 결재댓글
      },
      success: function (response) {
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

        me.rEaExeId = obj.EA_EXE_ID;

        showToast(TITLE_INFO, MESSAGE_REG);
        me.onNew();
        me.onView();
      },
      failure: function () {
        me.getView().getEl().unmask();
      },
    });
  },

  onViewApp: function () {
    var me = this;

    const store = me.getViewModel().getStore('gridStoreApp');
    store.load({
      params: {
        EA_EXE_ID: me.rEaExeId ? me.rEaExeId : '',
        EABUS_NO: '005',
        EMPLOYEE_NO: gUserId,
      },
      callback: function (records, op, success) {
        if (success) {
          if (records.length == 0) {
            me.onViewDiscussion();
            me.onViewRef();
            return;
          } else {
            if (me.getView().down('#fcEA101_01')) {
              me.getView().down('#fcEA101_01').setHidden(false);
            }

            if (records.length > 5) {
              if (me.getView().down('#fcEA101_02')) {
                me.getView().down('#fcEA101_02').setHidden(false);
              }
            }
          }

          let items = [];
          const storeFrmEA101_01_INIT = me
            .getViewModel()
            .getStore('gridStoreAppInit');
          for (var i = 0; i < store.getCount(); i++) {
            var rec = store.getAt(i);

            if (Number(rec.get('APP_NO')) > 1) {
              let copyRecord = rec.copy(null);
              copyRecord.set('APP_NO', Number(copyRecord.get('APP_NO') - 1), {
                dirty: false,
              });
              copyRecord.set(
                'BASE_NAME',
                copyRecord.get('APP_GBN') == '01'
                  ? copyRecord.get('BASE_NAME')
                  : '',
                { dirty: false },
              );
              items.push(copyRecord);

              let storeCreate = Ext.getStore(
                'gridStore_User2_' + String(rec.get('APP_NO')) + '_' + '005',
              );
              if (!storeCreate) {
                storeCreate = Ext.create('Ext.data.Store', {
                  storeId:
                    'gridStore_User2_' +
                    String(rec.get('APP_NO') + '_' + '005'),
                });
              } else {
                storeCreate.removeAll();
              }
            }

            if (gUserId == rec.get('EMPLOYEE_NO').trim()) {
              tMeinCnfrmList = true;
            }

            var SIGN = 'SIGN' + (i + 1);

            storeFrmEA101_01_INIT
              .getAt(0)
              .set(
                SIGN,
                rec.get('DEPARTMENT_CODE') + '/' + rec.get('LEVEL_NAME'),
                { dirty: false },
              );

            if (rec.get('EXE_SEQ') == 1) {
              if (rec.get('EXE_TIME') != '') {
                if (me.rRecord.get('TWF_DATE')) {
                  if (rec.get('DEFAULT_SIGN_FLAG') == '1') {
                    storeFrmEA101_01_INIT
                      .getAt(1)
                      .set(SIGN, '999@@' + rec.get('SIGN_IMAGE'), {
                        dirty: false,
                      });
                  } else {
                    storeFrmEA101_01_INIT
                      .getAt(1)
                      .set(SIGN, '001@@', { dirty: false });
                  }
                }
              }
            } else {
              if (rec.get('EXE_TIME') != '') {
                if (rec.get('APP_FLAG') == '1') {
                  if (rec.get('DEFAULT_SIGN_FLAG') == '1') {
                    // 승인
                    storeFrmEA101_01_INIT
                      .getAt(1)
                      .set(SIGN, '999@@' + rec.get('SIGN_IMAGE'), {
                        dirty: false,
                      });
                  } else {
                    storeFrmEA101_01_INIT
                      .getAt(1)
                      .set(SIGN, '002@@', { dirty: false });
                  }
                } else if (rec.get('APP_FLAG') == '3') {
                  // 반송
                  storeFrmEA101_01_INIT
                    .getAt(1)
                    .set(SIGN, '003@@', { dirty: false });
                } else if (rec.get('APP_FLAG') == '4') {
                  // 자동결재
                  storeFrmEA101_01_INIT
                    .getAt(1)
                    .set(SIGN, '005@@', { dirty: false });
                }
              }
            }

            storeFrmEA101_01_INIT
              .getAt(2)
              .set(
                SIGN,
                rec.get('EMPLOYEE_NO') +
                  '/(' +
                  rec.get('EXE_SEQ') +
                  ')/' +
                  rec.get('BASE_NAME').trim(),
                { dirty: false },
              );
            if (me.rRecord.get('TWF_DATE')) {
              storeFrmEA101_01_INIT
                .getAt(3)
                .set(SIGN, rec.get('EXE_TIME'), { dirty: false });
            }
          }

          const emptyStore = me.getViewModel().getStore('emptyStore_App');
          emptyStore.removeAll();
          emptyStore.add(items);

          me.onViewDiscussion();
          me.onViewRef();
        }
      },
    });
  },

  onViewDiscussion: function () {
    var me = this;

    const store = me.getViewModel().getStore('tagStore_Discussion');
    store.load({
      params: {
        EA_EXE_ID: me.rEaExeId ? me.rEaExeId : '',
        EABUS_NO: '005',
        EMPLOYEE_NO: gUserId,
      },
      callback: function (records, op, success) {
        if (success) {
          if (records.length == 0) {
            return;
          }

          let userItems = [];
          store.each(function (record, idx) {
            let storeCreate = Ext.getStore(
              'gridStore_User2_' + String(record.get('APP_NO')) + '_' + '005',
            );

            if (storeCreate) {
              let appRecord = {
                APP_NO: record.get('APP_NO'),
                APP_GBN: record.get('APP_GBN'),
                DEPARTMENT_CODE: record.get('DEPARTMENT_CODE'),
                EMPLOYEE_NO: record.get('EMPLOYEE_NO'),
                BASE_NAME: record.get('BASE_NAME'),
                LEVEL_NAME: record.get('LEVEL_NAME'),
              };

              storeCreate.add(appRecord);
              userItems.push(record.get('EMPLOYEE_NO'));

              const findRecord = me
                .getViewModel()
                .getStore('emptyStore_App')
                .findRecord('APP_NO', Number(record.get('APP_NO')) - 1);
              if (findRecord) {
                findRecord.set(
                  'BASE_NAME',
                  findRecord.get('BASE_NAME') == ''
                    ? record.get('BASE_NAME')
                    : findRecord.get('BASE_NAME') +
                        ',' +
                        record.get('BASE_NAME'),
                  { dirty: false },
                );
              }
            }
          });

          me.getView()
            .down('#tf_DiscussionUser')
            .setValue(userItems.toString());
        }
      },
    });
  },

  onViewRef: function () {
    var me = this;

    const store = me.getViewModel().getStore('tagStore_Ref');
    store.load({
      params: {
        EA_EXE_ID: me.rEaExeId ? me.rEaExeId : '',
        EABUS_NO: '005',
        GBN_CODE: 1,
        EMPLOYEE_NO: gUserId,
      },
      callback: function (records, op, success) {
        if (success) {
          if (records.length == 0) {
            return;
          }

          let userItems = [];
          store.each(function (record) {
            if (gUserId == record.get('EMPLOYEE_NO').trim()) {
              tMeinCnfrmList = true;
            }

            userItems.push(record.get('EMPLOYEE_NO'));
          });

          me.getView().down('#tf_RefUser').setValue(userItems.toString());
        }
      },
    });
  },

  onViewRefAfter: function () {
    var me = this;

    const store = me.getViewModel().getStore('gridStore_Ref');
    store.load({
      params: {
        EA_EXE_ID: me.rEaExeId ? me.rEaExeId : '',
        EABUS_NO: '005',
        GBN_CODE: 2,
        EMPLOYEE_NO: gUserId,
      },
      callback: function (records, op, success) {
        if (success) {
          if (records.length == 0) {
            return;
          }
        }
      },
    });
  },

  onViewReply: function () {
    var me = this;

    const store = me.getViewModel().getStore('gridStoreReply');
    store.load({
      params: {
        EA_EXE_ID: me.rEaExeId ? me.rEaExeId : '',
        EABUS_NO: '005',
        GBN_CODE: 1,
        USER_ID: gUserId,
      },
      callback: function (records, op, success) {
        if (success) {
          if (records.length == 0) {
            return;
          }

          me.getView().down('#tf_Answer_FrmEA101').setValue('');
          me.getView().down('#btn_CmdAnswer_FrmEA101_2').setHidden(true);
          // me.getView().down('#cbf_mainViewFlag').setValue(false);
        }
      },
    });
  },

  onViewReplyAfter: function () {
    var me = this;

    const store = me.getViewModel().getStore('gridStoreReplyAfter');
    store.load({
      params: {
        EA_EXE_ID: me.rEaExeId ? me.rEaExeId : '',
        EABUS_NO: '005',
        GBN_CODE: 2,
        USER_ID: gUserId,
      },
      callback: function (records, op, success) {
        if (success) {
          if (records.length == 0) {
            return;
          }

          me.getView().down('#tf_Answer_FrmEA101After').setValue('');
          me.getView().down('#btn_CmdAnswer_FrmEA101_2After').setHidden(true);
          // me.getView().down('#cbf_mainViewFlagAfter').setValue(false);
        }
      },
    });
  },

  onViewDocu: function () {
    var me = this;

    const store = me.getViewModel().getStore('gridStoreDocu');
    store.load({
      params: {
        EA_EXE_ID: me.rEaExeId ? me.rEaExeId : '',
        EABUS_NO: '005',
        GBN_CODE: 1,
        USER_ID: gUserId,
      },
      callback: function (records, op, success) {
        if (success) {
          if (records.length == 0) {
            return;
          }
        }
      },
    });
  },

  onItemsTEA131: function (form) {
    var me = this;

    const record = form.getValues();
    record.EABUS_NO = '005';
    record.GBN_CODE = 1;
    record.TXT_CNT = editorFrmEA105.html.get(true);
    record.STATUS_GBN = '0';
    record.STATUS_GBN_NAME = '신청전';
    record.EMP_CODE = gUserId;
    record.DEPT_CODE = gDeptCode;
    record.LEVEL_NAME = gLevelName;
    record.PLANT_CODE = gPlantCode;
    record.GBN_CODE = form.findField('GBN_NAME').getCodeValue();
    record.OPMAN_CODE = gUserId;

    return record;
  },

  onItemsTEA131Update2: function (form) {
    var me = this;

    const record = form.getValues();
    record.EABUS_NO = '005';
    record.TXT_CNT = editorFrmEA105.html.get(true);
    record.STATUS_GBN = '1';
    record.STATUS_GBN_NAME = '결재중';
    record.EMP_CODE = gUserId;
    record.DEPT_CODE = gDeptCode;
    record.LEVEL_NAME = gLevelName;
    record.PLANT_CODE = gPlantCode;
    record.GBN_CODE = form.findField('GBN_NAME').getCodeValue();
    record.OPMAN_CODE = gUserId;
    record.IUD = 'U2';

    return record;
  },

  onItemsTEA131Update3: function (form) {
    var me = this;

    const record = form.getValues();
    record.EABUS_NO = '005';
    record.TXT_CNT = editorFrmEA105.html.get(true);
    record.STATUS_GBN = '2';
    record.STATUS_GBN_NAME = '승인';
    record.EMP_CODE = gUserId;
    record.DEPT_CODE = gDeptCode;
    record.LEVEL_NAME = gLevelName;
    record.PLANT_CODE = gPlantCode;
    record.GBN_CODE = form.findField('GBN_NAME').getCodeValue();
    record.OPMAN_CODE = gUserId;
    record.IUD = 'U2';

    return record;
  },

  onItemsTEA131Update4: function (form) {
    var me = this;

    const record = form.getValues();
    record.EABUS_NO = '005';
    record.TXT_CNT = editorFrmEA105.html.get(true);
    record.STATUS_GBN = '0';
    record.STATUS_GBN_NAME = '신청전';
    record.EMP_CODE = gUserId;
    record.DEPT_CODE = gDeptCode;
    record.LEVEL_NAME = gLevelName;
    record.PLANT_CODE = gPlantCode;
    record.GBN_CODE = form.findField('GBN_NAME').getCodeValue();
    record.OPMAN_CODE = gUserId;
    record.IUD = 'U3';

    return record;
  },

  onItemsTEA131Update5: function (form) {
    var me = this;

    const record = form.getValues();
    record.EABUS_NO = '005';
    record.TXT_CNT = editorFrmEA105.html.get(true);
    record.AFTER_CNT = editorFrmEA105After.html.get(true);
    record.END_FLAG = me.getView().down('#fieldValueFrmEA101_09').getValue();
    record.STATUS_GBN = '2';
    record.STATUS_GBN_NAME = '승인';
    record.EMP_CODE = gUserId;
    record.DEPT_CODE = gDeptCode;
    record.LEVEL_NAME = gLevelName;
    record.PLANT_CODE = gPlantCode;
    record.GBN_CODE = form.findField('GBN_NAME').getCodeValue();
    record.OPMAN_CODE = gUserId;
    record.IUD = 'U4';

    return record;
  },

  onItemsTEA131Update6: function (form) {
    var me = this;

    const record = form.getValues();
    record.EABUS_NO = '005';
    record.TXT_CNT = '';
    record.AFTER_CNT = '';
    record.END_FLAG = me.getView().down('#fieldValueFrmEA101_09').getValue();
    record.STATUS_GBN = '2';
    record.STATUS_GBN_NAME = '승인';
    record.EMP_CODE = gUserId;
    record.DEPT_CODE = gDeptCode;
    record.LEVEL_NAME = gLevelName;
    record.PLANT_CODE = gPlantCode;
    record.GBN_CODE = form.findField('GBN_NAME').getCodeValue();
    record.OPMAN_CODE = gUserId;
    record.IUD = 'U5';

    return record;
  },

  onItemsTEA132: function (gbnCode) {
    var me = this;

    let items = [];

    let j, k;
    let tLastCnfrmSeq;

    const storeFrmEA101_01_INIT = me
      .getViewModel()
      .getStore('gridStoreAppInit');
    for (var i = 2; i < 10; i++) {
      var SIGN = 'SIGN' + i;
      if (storeFrmEA101_01_INIT.getAt(0).get(SIGN) != '') {
        tLastCnfrmSeq = i;
      }
    }

    j = 1;
    k = 1;

    items.push({
      EABUS_NO: '005',
      GBN_CODE: 1,
      EXE_SEQ: j,
      ORDER_SEQ: k,
      EMPLOYEE_NO: gUserId,
      DEPT_CODE: gDeptCode,
      LEVEL_NAME: gLevelName,
      APP_FLAG: '',
      ARBDEC_FLAG: '',
      REPDEC_FLAG: '',
      MULDEC_FLAG: '1',
      LAST_OWNER_FLAG: '0',
      LAST_CNFRMER_FLAG: '0',
      STAGE_NAME: '기안신청',
      ROLE_NAME: '기안자',
      OPTION_NAME: '작성',
      ARRIVAL_TIME: me.onGetArrivalTime(gbnCode),
      EXE_TIME: me.onGetArrivalTime(gbnCode),
      OPEN_TIME: me.onGetArrivalTime(gbnCode),
      REFERENCER_VIEW_FLAG: '0',
      CONN_OFFICIAL_FLAG: '0',
      OPMAN_CODE: gUserId,
      IUD: 'IU',
    });

    // 결재방;
    j = j + 1;
    k = k + 1;
    for (var i = 2; i < 10; i++) {
      var SIGN = 'SIGN' + i;

      if (storeFrmEA101_01_INIT.getAt(0).get(SIGN) == '') {
        break;
      }

      items.push({
        EABUS_NO: '005',
        GBN_CODE: 1,
        EXE_SEQ: j,
        ORDER_SEQ: k,
        EMPLOYEE_NO: storeFrmEA101_01_INIT
          .getAt(2)
          .get(SIGN)
          .trim()
          .split('/')[0],
        DEPT_CODE: storeFrmEA101_01_INIT.getAt(0).get(SIGN).split('/')[0],
        LEVEL_NAME: storeFrmEA101_01_INIT
          .getAt(0)
          .get(SIGN)
          .split('/')[1]
          .trim(),
        APP_FLAG: '',
        ARBDEC_FLAG: '',
        REPDEC_FLAG: '',
        MULDEC_FLAG: '1',
        LAST_OWNER_FLAG: '0',
        LAST_CNFRMER_FLAG: i == tLastCnfrmSeq ? '1' : '0',
        STAGE_NAME: '기안결재',
        ROLE_NAME: '결재자',
        OPTION_NAME: '',
        ARRIVAL_TIME: i == 2 ? me.onGetArrivalTime(gbnCode) : '',
        EXE_TIME: '',
        OPEN_TIME: '',
        REFERENCER_VIEW_FLAG: '0',
        CONN_OFFICIAL_FLAG: '0',
        OPMAN_CODE: gUserId,
        IUD: 'IU',
      });

      j = j + 1;
      k = k + 1;
    }

    // 합의방;
    const storeAgreeUser = me.getViewModel().getStore('tagStore_Discussion');
    storeAgreeUser.each(function (record) {
      items.push({
        EABUS_NO: '005',
        GBN_CODE: 1,
        EXE_SEQ: j,
        ORDER_SEQ: record.get('APP_NO'),
        EMPLOYEE_NO: record.get('EMPLOYEE_NO'),
        DEPT_CODE: record.get('DEPARTMENT_CODE'),
        LEVEL_NAME: record.get('LEVEL_NAME').trim(),
        APP_FLAG: '',
        ARBDEC_FLAG: '',
        REPDEC_FLAG: '',
        MULDEC_FLAG: '4',
        LAST_OWNER_FLAG: '0',
        LAST_CNFRMER_FLAG: '0',
        STAGE_NAME: '기안합의',
        ROLE_NAME: '합의자',
        OPTION_NAME: '',
        ARRIVAL_TIME:
          Number(record.get('APP_NO')) == 2 ? me.onGetArrivalTime(gbnCode) : '',
        EXE_TIME: '',
        OPEN_TIME: '',
        REFERENCER_VIEW_FLAG: '0',
        CONN_OFFICIAL_FLAG: '0',
        OPMAN_CODE: gUserId,
        IUD: 'IU',
      });

      j = j + 1;
    });

    const storeRegUser = me.getViewModel().getStore('tagStore_Ref');
    storeRegUser.each(function (record) {
      items.push({
        EABUS_NO: '005',
        GBN_CODE: 1,
        EXE_SEQ: j,
        ORDER_SEQ: 0,
        EMPLOYEE_NO: record.get('EMPLOYEE_NO'),
        DEPT_CODE: record.get('DEPARTMENT_CODE'),
        LEVEL_NAME: record.get('LEVEL_NAME').trim(),
        APP_FLAG: '',
        ARBDEC_FLAG: '',
        REPDEC_FLAG: '',
        MULDEC_FLAG: '2',
        LAST_OWNER_FLAG: '0',
        LAST_CNFRMER_FLAG: '0',
        STAGE_NAME: '기안참조',
        ROLE_NAME: '참조자',
        OPTION_NAME: '',
        ARRIVAL_TIME:
          record.get('REFERENCER_VIEW_FLAG') == '1'
            ? ''
            : me.onGetArrivalTime(gbnCode),
        EXE_TIME: '',
        OPEN_TIME: '',
        REFERENCER_VIEW_FLAG:
          record.get('REFERENCER_VIEW_FLAG') == '1' ? '1' : '0',
        CONN_OFFICIAL_FLAG: record.get('CONN_OFFICIAL_FLAG') == '1' ? '1' : '0',
        OPMAN_CODE: gUserId,
        IUD: 'IU',
      });

      j = j + 1;
    });

    items.push({
      EABUS_NO: '005',
      GBN_CODE: 1,
      EXE_SEQ: j,
      ORDER_SEQ: k,
      EMPLOYEE_NO: gUserId,
      DEPT_CODE: gDeptCode,
      LEVEL_NAME: gLevelName,
      APP_FLAG: '',
      ARBDEC_FLAG: '',
      REPDEC_FLAG: '',
      MULDEC_FLAG: '1',
      LAST_OWNER_FLAG: '1',
      LAST_CNFRMER_FLAG: '0',
      STAGE_NAME: '최종확인',
      ROLE_NAME: '기안자',
      OPTION_NAME: '',
      ARRIVAL_TIME: '',
      EXE_TIME: '',
      OPEN_TIME: '',
      REFERENCER_VIEW_FLAG: '0',
      CONN_OFFICIAL_FLAG: '0',
      OPMAN_CODE: gUserId,
      IUD: 'IU',
    });

    return items;
  },

  onItemsTEA132After: function (gbnCode) {
    var me = this;

    let items = [];

    let j, k;

    j = 1;

    items.push({
      EABUS_NO: '005',
      GBN_CODE: 2,
      EXE_SEQ: j,
      ORDER_SEQ: 0,
      EMPLOYEE_NO: gUserId,
      DEPT_CODE: gDeptCode,
      LEVEL_NAME: gLevelName,
      APP_FLAG: '',
      ARBDEC_FLAG: '',
      REPDEC_FLAG: '',
      MULDEC_FLAG: '2',
      LAST_OWNER_FLAG: '0',
      LAST_CNFRMER_FLAG: '0',
      STAGE_NAME: '조치확인',
      ROLE_NAME: '기안자',
      OPTION_NAME: '작성',
      ARRIVAL_TIME: me.onGetArrivalTime(gbnCode),
      EXE_TIME: me.onGetArrivalTime(gbnCode),
      OPEN_TIME: me.onGetArrivalTime(gbnCode),
      REFERENCER_VIEW_FLAG: '0',
      CONN_OFFICIAL_FLAG: '0',
      OPMAN_CODE: gUserId,
      IUD: 'IU',
    });

    const storeRegUser = me.getViewModel().getStore('gridStore_Ref');
    storeRegUser.each(function (record) {
      items.push({
        EABUS_NO: '005',
        GBN_CODE: 2,
        EXE_SEQ: j,
        ORDER_SEQ: 0,
        EMPLOYEE_NO: record.get('EMPLOYEE_NO'),
        DEPT_CODE: record.get('DEPARTMENT_CODE'),
        LEVEL_NAME: record.get('LEVEL_NAME').trim(),
        APP_FLAG: '',
        ARBDEC_FLAG: '',
        REPDEC_FLAG: '',
        MULDEC_FLAG: '2',
        LAST_OWNER_FLAG: '0',
        LAST_CNFRMER_FLAG: '0',
        STAGE_NAME: '조치확인',
        ROLE_NAME: '확인자',
        OPTION_NAME: '',
        ARRIVAL_TIME: me.onGetArrivalTime(gbnCode),
        EXE_TIME: '',
        OPEN_TIME: '',
        REFERENCER_VIEW_FLAG: '0',
        CONN_OFFICIAL_FLAG: '0',
        OPMAN_CODE: gUserId,
        IUD: 'IU',
      });

      j = j + 1;
    });

    return items;
  },

  onItemsTEA132AfterSingle: function (pRecord) {
    var me = this;

    let items = [];

    items.push({
      EA_EXE_ID: me.rRecord.get('EA_EXE_ID'),
      EABUS_NO: '005',
      GBN_CODE: 2,
      EXE_SEQ: 0,
      ORDER_SEQ: 0,
      EMPLOYEE_NO: pRecord.get('EMPLOYEE_NO'),
      DEPT_CODE: pRecord.get('DEPARTMENT_CODE'),
      LEVEL_NAME: pRecord.get('LEVEL_NAME').trim(),
      APP_FLAG: '',
      ARBDEC_FLAG: '',
      REPDEC_FLAG: '',
      MULDEC_FLAG: '2',
      LAST_OWNER_FLAG: '0',
      LAST_CNFRMER_FLAG: '0',
      STAGE_NAME: '조치확인',
      ROLE_NAME: '확인자',
      OPTION_NAME: '',
      ARRIVAL_TIME: Ext.util.Format.date(getServerDateSync(), 'YmdHi'),
      EXE_TIME: '',
      OPEN_TIME: '',
      REFERENCER_VIEW_FLAG: '0',
      CONN_OFFICIAL_FLAG: '0',
      OPMAN_CODE: gUserId,
      IUD: 'I',
    });

    return items;
  },

  onGetArrivalTime: function (gbnCode) {
    return gbnCode == '01'
      ? ''
      : Ext.util.Format.date(getServerDateSync(), 'YmdHi');
  },

  onItemsTEA133Update: function () {
    var me = this;

    let items = {
      EABUS_NO: '005',
      GBN_CODE: 1,
      EXE_SEQ: 0,
      ANSWER_SEQ: 0,
      ANSWER_GBN_NAME: '수정',
      ANSWER_CNT: '기안서를 [수정] 하였습니다.',
      BASE_NAME: gBaseName,
      LEVEL_NAME: gLevelName,
      MAIN_VIEW_FLAG: '1',
      OPMAN_CODE: gUserId,
      IUD: 'I',
    };

    return items;
  },

  onItemsTEA133Update2: function (eaExeId) {
    var me = this;

    let items = {
      EA_EXE_ID: eaExeId,
      EABUS_NO: '005',
      GBN_CODE: 1,
      EXE_SEQ: 0,
      ANSWER_SEQ: 0,
      ANSWER_GBN_NAME: '추가',
      ANSWER_CNT: '첨부파일을 [추가] 하였습니다.',
      BASE_NAME: gBaseName,
      LEVEL_NAME: gLevelName,
      MAIN_VIEW_FLAG: '1',
      OPMAN_CODE: gUserId,
      IUD: 'I',
    };

    return items;
  },

  onItemsTEA133AfterUpdate: function () {
    var me = this;

    let items = {
      EABUS_NO: '005',
      GBN_CODE: 2,
      EXE_SEQ: 0,
      ANSWER_SEQ: 0,
      ANSWER_GBN_NAME: '수정',
      ANSWER_CNT: '조치통보를 [수정] 하였습니다.',
      BASE_NAME: gBaseName,
      LEVEL_NAME: gLevelName,
      MAIN_VIEW_FLAG: '1',
      OPMAN_CODE: gUserId,
      IUD: 'I',
    };

    return items;
  },

  onItemsTEA133: function () {
    var me = this;

    let items = {
      EABUS_NO: '005',
      GBN_CODE: 1,
      EXE_SEQ: 1,
      ANSWER_SEQ: 0,
      ANSWER_GBN_NAME: '작성',
      ANSWER_CNT: '[기안 작성]',
      BASE_NAME: gBaseName,
      LEVEL_NAME: gLevelName,
      OPMAN_CODE: gUserId,
      IUD: 'I',
    };

    return items;
  },

  onItemsTEA133After: function () {
    var me = this;

    let items = {
      EABUS_NO: '005',
      GBN_CODE: 2,
      EXE_SEQ: 1,
      ANSWER_SEQ: 0,
      ANSWER_GBN_NAME: '조치통보',
      ANSWER_CNT: '[조치통보 작성]',
      BASE_NAME: gBaseName,
      LEVEL_NAME: gLevelName,
      OPMAN_CODE: gUserId,
      IUD: 'I',
    };

    return items;
  },

  onItemsTEA133AfterSingle: function (pRecord) {
    var me = this;

    let items = {
      EA_EXE_ID: me.rRecord.get('EA_EXE_ID'),
      EABUS_NO: '005',
      GBN_CODE: 2,
      EXE_SEQ: 0,
      ANSWER_SEQ: 0,
      ANSWER_GBN_NAME: '추가',
      ANSWER_CNT: pRecord.get('BASE_NAME').trim() + '님을 [추가] 하였습니다.',
      BASE_NAME: gBaseName,
      LEVEL_NAME: gLevelName,
      OPMAN_CODE: gUserId,
      IUD: 'I',
    };

    return items;
  },

  onSetApp: function (emptyStore, emptyStoreRef) {
    var me = this;

    var store = me.getView().down('#gridFrmEA101_01').getStore();

    // 결재, 협조방 초기화
    for (var i = 1; i < 10; i++) {
      var SIGN = 'SIGN' + i;
      store.getAt(0).set(SIGN, '', { dirty: false });
      store.getAt(1).set(SIGN, '', { dirty: false });
      store.getAt(2).set(SIGN, '', { dirty: false });
      store.getAt(3).set(SIGN, '', { dirty: false });
    }

    // 결재자 설정
    store.getAt(0).set('SIGN1', gDeptCode + '/' + gLevelName, { dirty: false });
    store
      .getAt(2)
      .set('SIGN1', gUserId + '/(1)/' + gBaseName, { dirty: false });

    me.onSetApprove(store, emptyStore); // 	결재선 세팅
    me.onSetDiscussion(emptyStore); //	합의 세팅
    me.onSetRef(emptyStoreRef); //	참조 세팅
  },

  onSetApprove: function (store, emptyStore) {
    var me = this;

    let records = [];
    for (var i = 0; i < emptyStore.getCount(); i++) {
      var rec = emptyStore.getAt(i);

      var SIGN = 'SIGN' + (i + 2);
      store
        .getAt(0)
        .set(SIGN, rec.get('DEPARTMENT_CODE') + '/' + rec.get('LEVEL_NAME'), {
          dirty: false,
        });

      if (rec.get('APP_GBN') == '01') {
        store
          .getAt(2)
          .set(
            SIGN,
            rec.get('EMPLOYEE_NO').trim() +
              '/(' +
              (Number(rec.get('APP_NO')) + 1) +
              ')/' +
              rec.get('BASE_NAME'),
            { dirty: false },
          );
      } else if (rec.get('APP_GBN') == '02') {
        store
          .getAt(2)
          .set(
            SIGN,
            rec.get('EMPLOYEE_NO').trim() +
              '/(' +
              (Number(rec.get('APP_NO')) + 1) +
              ')/협의',
            { dirty: false },
          );
      } else if (rec.get('APP_GBN') == '03') {
        store
          .getAt(2)
          .set(
            SIGN,
            rec.get('EMPLOYEE_NO').trim() +
              '/(' +
              (Number(rec.get('APP_NO')) + 1) +
              ')/합의',
            { dirty: false },
          );
      }

      records.push(rec);
    }

    const emptyStoreApp = me.getViewModel().getStore('emptyStore_App');
    emptyStoreApp.removeAll();
    emptyStoreApp.add(records);
  },

  onSetDiscussion: function (emptyStore) {
    var me = this;

    let records = [];
    let users = [];
    for (var i = 0; i < emptyStore.getCount(); i++) {
      var rec = emptyStore.getAt(i);

      if (rec.get('APP_GBN') == '03') {
        let emptyStore2 = Ext.getStore(
          'gridStore_User2_' + rec.get('STORE_ID'),
        );

        if (emptyStore2) {
          emptyStore2.each(function (cRecord) {
            var item = {
              APP_NO: Number(cRecord.get('APP_NO')) + 1,
              DEPARTMENT_CODE: cRecord.get('DEPARTMENT_CODE'),
              LEVEL_NAME: cRecord.get('LEVEL_NAME'),
              EMPLOYEE_NO: cRecord.get('EMPLOYEE_NO'),
              EMPLOYEE_NM:
                '(' +
                (Number(cRecord.get('APP_NO')) + 1) +
                ')' +
                cRecord.get('BASE_NAME'),
            };
            records.push(item);
            users.push(cRecord.get('EMPLOYEE_NO'));
          });
        }
      }
    }

    const store = me.getViewModel().getStore('tagStore_Discussion');
    store.removeAll();
    store.clearData();
    store.add(records);

    me.getView().down('#tf_DiscussionUser').setValue(users.toString());
  },

  onSetRef: function (emptyStoreRef) {
    var me = this;

    let records = [];
    let users = [];
    for (var i = 0; i < emptyStoreRef.getCount(); i++) {
      var record = emptyStoreRef.getAt(i);

      var item = {
        DEPARTMENT_CODE: record.get('DEPARTMENT_CODE'),
        LEVEL_NAME: record.get('LEVEL_NAME'),
        EMPLOYEE_NO: record.get('EMPLOYEE_NO'),
        EMPLOYEE_NM:
          record.get('REFERENCER_VIEW_FLAG') == '1'
            ? record.get('BASE_NAME') + '(후)'
            : record.get('BASE_NAME') + '(전)',
        BASE_NAME: record.get('BASE_NAME'),
        REFERENCER_VIEW_FLAG: record.get('REFERENCER_VIEW_FLAG'),
        CONN_OFFICIAL_FLAG: record.get('CONN_OFFICIAL_FLAG'),
      };
      records.push(item);
      users.push(record.get('EMPLOYEE_NO'));
    }

    const store = me.getViewModel().getStore('tagStore_Ref');
    store.removeAll();
    store.clearData();
    store.add(records);

    me.getView().down('#tf_RefUser').setValue(users.toString());
  },

  onGetGbn_TSA317: function (cbo) {
    var me = this;

    var store = this.getViewModel().getStore('cboStore_CATA_GBN_CODE');
    store.load({
      params: {
        GBN: cbo.getValue(),
        EABUS_NO: '005',
      },
      callback: function (records, op, success) {
        if (success) {
        }
      },
    });
  },

  gridFrmEA101_01_Renderer: function (value, rowIndex) {
    var me = this;

    if (rowIndex.recordIndex == 0) {
      if (value == '' || value == undefined) {
        value = '&nbsp';
      } else {
        var sValue = value.split('/');
        value = sValue[1];
      }
      value = '<font style="">' + value + '</font>';
    } else if (rowIndex.recordIndex == 1) {
      var sValue = value.split('@@');
      value = sValue[0];

      if (value == '001') {
        value =
          '<img width="50" height="50" src="resources/images/project.png">';
      } else if (value == '002') {
        value =
          '<img width="50" height="50" src="resources/images/approve.png">';
      } else if (value == '003') {
        value =
          '<img width="50" height="50" src="resources/images/return.png">';
      } else if (value == '004') {
        value =
          '<img width="50" height="50" src="resources/images/confirm.png">';
      } else if (value == '005') {
        value = '<img width="50" height="50" src="resources/images/auto.png">';
      } else if (value == '007') {
        value =
          '<img width="50" height="50" src="resources/images/all_approve.png">';
      } else if (value == '999') {
        value =
          '<img width="50" height="50" src="data:image/png;base64,' +
          sValue[1] +
          '"/>';
      } else {
        value = '<div style="width:50px;height:55px;border:none;" />';
      }
    } else if (rowIndex.recordIndex == 2) {
      if (value == '' || value == undefined) {
        value = '&nbsp';
      } else {
        var sValue = value.split('/');
        value = sValue[1] + sValue[2];
      }
      value = '<font style="">' + value + '</font>';
    } else if (rowIndex.recordIndex == 3) {
      if (value.replace(/\s/g, '') != '') {
        value = value.substring(4, 6) + '/' + value.substring(6, 8);
      } else {
        value = '&nbsp';
      }
      value = value;
    }
    return value;
  },

  onApprovalConfig: function () {
    var me = this;

    if (me.rRecord && me.rRecord.get('TWF_DATE')) {
      Ext.Msg.alert(TITLE_INFO, MESSAGE_APPROVE_FINISH);
      return;
    }

    const emptyStoreApp = me.getViewModel().getStore('emptyStore_App');
    const tagStore_Ref = me.getViewModel().getStore('tagStore_Ref');

    const win = Ext.create('iPlusERP.view.common.window.ApproveSettingWindow');
    win.getController().pCtrl = me;
    win.getController().pStore = emptyStoreApp;
    win.getController().pStoreRef = tagStore_Ref;
    win.getController().onSetLayout('008');
    win.show();
  },

  onSearch_EA_EXE_ID: function (field) {
    var me = this;

    // const wintest = Ext.create('iPlusERP.view.common.window.AddMaterial');
    // wintest.getController().pCtrl = me;
    // wintest.getController().pLocation = field;
    // wintest.getController().pParam2 = '1120202,1120802,1120808,1120902,1121802,1120404';
    // wintest.show();

    // return;

    const win = Ext.create('Ext.window.Window', {
      title: replaceLocale('시정조치요구/결과 조회'),
      width: '60%',
      height: '50%',
      layout: {
        type: 'vbox',
        align: 'stretch',
      },
      bodyPadding: 5,
      items: [
        {
          xtype: 'grid',
          flex: 1,
          stateId: 'FrmEA101_gridWindowEaExeId',
          store: Ext.create('Ext.data.Store', {
            autoLoad: true,
            fields: [
              {
                name: 'REG_DATE',
                type: 'date',
                dateReadFormat: 'Ymd',
                dateWriteFormat: 'Ymd',
              },
              {
                name: 'TWF_DATE',
                type: 'date',
                dateReadFormat: 'Ymd',
                dateWriteFormat: 'Ymd',
              },
            ],
            proxy: {
              type: 'ajax',
              url:
                Ext.manifest.api_url +
                '/com/GroupWare/W0004/jvFrmEA105_01_Window_LIST',
              extraParams: {
                SEARCH_NAME: '',
                FROM_DATE: Ext.util.Format.date(
                  Ext.Date.add(getServerDateSync(), Ext.Date.MONTH, -1),
                  'Ymd',
                ),
                TO_DATE: Ext.util.Format.date(getServerDateSync(), 'Ymd'),
                EMPLOYEE_NO: gUserId,
              },
              reader: {
                type: 'json',
                rootProperty: 'data',
              },
            },
          }),
          tbar: [
            {
              xtype: 'fieldcontainer',
              fieldLabel: replaceLocale('작성일'),
              flex: 1,
              layout: {
                type: 'hbox',
                align: 'stretch',
              },
              defaults: {
                margin: '0 5 0 0',
              },
              items: [
                {
                  xtype: 'datefield',
                  value: Ext.Date.add(getServerDateSync(), Ext.Date.MONTH, -1),
                  itemId: 'FROM_DATE',
                },
                {
                  xtype: 'datefield',
                  itemId: 'TO_DATE',
                  value: getServerDateSync(),
                },
                {
                  xtype: 'textfield',
                  itemId: 'searchField',
                  emptyText: replaceLocale('관리번호, 제목 검색'),
                  inputType: 'search',
                  flex: 1,
                  checkChangeBuffer: 300,
                  enableKeyEvents: true,
                  listeners: {
                    keyup: function (field, event) {
                      if (event.getKey() == event.ENTER) {
                        const grid = field.up('grid');
                        const store = grid.getStore();
                        me.onLoadStore_EA_EXE_ID(win, store);
                      }
                    },
                  },
                },
                {
                  xtype: 'tbspacer',
                  flex: 1,
                },
                {
                  xtype: 'button',
                  text: replaceLocale('조회'),
                  margin: '0 5 0 0',
                  iconCls: 'x-fas fa-search',
                  ui: 'default-small',
                  listeners: {
                    click: function (btn) {
                      const grid = btn.up('grid');
                      const store = grid.getStore();
                      me.onLoadStore_EA_EXE_ID(win, store);
                    },
                  },
                },
                {
                  xtype: 'button',
                  text: replaceLocale('닫기'),
                  iconCls: 'x-fas fa-times',
                  ui: 'default-small',
                  listeners: {
                    click: function () {
                      win.close();
                    },
                  },
                },
              ],
            },
          ],
          columns: [
            {
              xtype: 'rownumberer',
            },
            {
              text: replaceLocale('관리번호'),
              width: 120,
              align: 'center',
              dataIndex: 'EA_EXE_ID',
              renderer: function (value, meta, record) {
                meta.tdCls = 'fontImpotantCls';
                return value;
              },
            },
            {
              text: replaceLocale('결재상태'),
              align: 'center',
              dataIndex: 'STATUS_GBN_NAME',
              renderer: function (value, meta, rec) {
                if (rec.get('STATUS_GBN') == '0') {
                  meta.tdStyle = 'background-color:#C0C0C0;color:#fff;';
                } else if (rec.get('STATUS_GBN') == '1') {
                  meta.tdStyle = 'background-color:#196EDF;color:#fff;';
                } else if (rec.get('STATUS_GBN') == '2') {
                  meta.tdStyle = 'background-color:blue;color:#fff;';
                } else if (rec.get('STATUS_GBN') == '3') {
                  meta.tdStyle = 'background-color:red;color:#fff;';
                }
                return value;
              },
            },
            {
              text: replaceLocale('공정구분'),
              width: 200,
              dataIndex: 'GBN_NAME',
            },
            {
              xtype: 'datecolumn',
              text: replaceLocale('작성일'),
              menuDisabled: true,
              dataIndex: 'REG_DATE',
            },
            {
              xtype: 'datecolumn',
              text: replaceLocale('기안일'),
              dataIndex: 'TWF_DATE',
            },
            {
              text: replaceLocale('작성자'),
              align: 'center',
              dataIndex: 'REG_MAN_NAME',
            },
            {
              width: 35,
              align: 'center',
              dataIndex: 'DOCU_CNT',
              renderer: function (value) {
                if (value > 0) {
                  value =
                    '<i class="fa fa-paperclip" aria-hidden="true" style="font-size:13px;"></i>';
                  return value;
                }
              },
            },
            {
              text: replaceLocale('제목'),
              flex: 1,
              dataIndex: 'EA_TITLE',
              renderer: function (value, meta, record, rowIndex) {
                return me.onRenderer_EA_TITLE(value, meta, record, rowIndex);
              },
            },
          ],
        },
      ],
    });
    win
      .down('grid')
      .on(
        'cellclick',
        function (view, td, cellIndex, record, tr, rowIndex, e, eOpts) {
          const dataIndex = view.getGridColumns()[cellIndex].dataIndex;
          if (dataIndex == 'EA_EXE_ID') {
            me.onSet_EA_EXE_ID(record);
            win.close();
          }
        },
      );
    win.show();
  },

  onLoadStore_EA_EXE_ID: function (win, store) {
    var me = this;

    store.reload({
      params: {
        SEARCH_NAME: win.down('#searchField').getValue(),
        FROM_DATE: Ext.util.Format.date(
          win.down('#FROM_DATE').getValue(),
          'Ymd',
        ),
        TO_DATE: Ext.util.Format.date(win.down('#TO_DATE').getValue(), 'Ymd'),
        EMPLOYEE_NO: gUserId,
      },
      callback: function (records, op, success) {
        if (success) {
        }
      },
    });
  },

  onSet_EA_EXE_ID: function (record) {
    var me = this;

    me.getView().getEl().mask(replaceLocale('데이터 로딩중..'));

    me.onNew();

    me.rEaExeId = record.get('EA_EXE_ID');

    me.getView().down('#tf_EA_EXE_ID').setValue(me.rEaExeId);

    me.onView();
  },

  onSet_EA_EXE_ID2: function (record) {
    var me = this;

    me.rSelectRecord = record;
    me.rEaExeId = record.get('EA_EXE_ID');

    me.getView().getEl().mask(replaceLocale('데이터 로딩중..'));

    me.onSetForm();

    me.getView().down('#tf_EA_EXE_ID').setValue(me.rEaExeId);

    me.onChkiNitOpenTime(1);
    me.onChkiNitOpenTime(2);
    me.onGetSecurityFlag();
    me.onView();
  },

  onSetForm: function () {
    var me = this;

    const store = me.getViewModel().getStore('gridStoreAppInit');
    for (var i = 1; i < 10; i++) {
      var SIGN = 'SIGN' + i;
      store.getAt(0).set(SIGN, '', { dirty: false });
      store.getAt(1).set(SIGN, '', { dirty: false });
      store.getAt(2).set(SIGN, '', { dirty: false });
      store.getAt(3).set(SIGN, '', { dirty: false });
    }

    store.getAt(0).set('SIGN1', gDeptCode + '/' + gLevelName, { dirty: false });
    store
      .getAt(2)
      .set('SIGN1', gUserId + '/(1)/' + gBaseName, { dirty: false });

    var fields = me.getView().down('#formMain').getForm().getFields().items;
    Ext.each(fields, function (field) {
      if (field.itemId != 'tf_DiscussionUser' && field.itemId != 'tf_RefUser') {
        field.readOnlyCls = 'fieldReadOnlyCls';
      }

      if (field.itemId != 'cbo_KEEP') {
        field.setReadOnly(true);
      }
    });

    if (me.rSelectRecord.get('GBN_CODE') == '2') {
      me.getView().down('tabpanel').setActiveTab(1);
    }
  },

  onChkiNitOpenTime: function (gbnCode) {
    var me = this;

    const store = Ext.create('Ext.data.Store', {
      autoLoad: false,
      proxy: {
        type: 'ajax',
        url:
          Ext.manifest.api_url +
          '/com/GroupWare/Cmn/jvStoreFunction_chkAppInit',
        reader: {
          type: 'json',
          rootProperty: 'data',
        },
      },
    });

    store.load({
      params: {
        EA_EXE_ID: me.rSelectRecord.get('EA_EXE_ID'),
        EABUS_NO: '005',
        GBN_CODE: gbnCode,
        EXE_SEQ: me.rSelectRecord.get('EXE_SEQ'),
        USER_ID: gUserId,
      },
      callback: function (records, operation, success) {
        if (success) {
          me.getView()
            .down('#labelText')
            .setText(
              Ext.util.Format.trim(me.rSelectRecord.get('GBN_CODE')) == '2'
                ? '조치통보'
                : '시정조치',
            );

          if (records.length == 0) {
            me.rAuthFlag = false;

            if (me.getView().down('#onApprove')) {
              me.getView().down('#onApprove').setHidden(true);
            }
            if (me.getView().down('#onReturn')) {
              me.getView().down('#onReturn').setHidden(true);
            }

            // if (me.getView().down('#btn_CmdEmpAdd_FrmEA101')) {
            //   me.getView().down('#btn_CmdEmpAdd_FrmEA101').setHidden(true);
            // }

            // if (me.getView().down('#btn_CmdAfterEmpAdd_FrmEA101')) {
            //   me.getView().down('#btn_CmdAfterEmpAdd_FrmEA101').setHidden(true);
            // }

            if (gbnCode == 1) {
              me.getView().down('#btnMoveKeep').setDisabled(true);
              me.getView().down('#btnKeep').setDisabled(true);
              me.getView().down('#btnUpload').setDisabled(true);
              me.getView()
                .down('#btn_CmdEmpAdd_FrmEA101')
                .setDisabled(
                  Ext.util.Format.trim(me.rSelectRecord.get('EMP_CODE')) ==
                    gUserId
                    ? false
                    : true,
                );
            } else {
              me.getView()
                .down('#btn_CmdAfterEmpAdd_FrmEA101')
                .setDisabled(
                  Ext.util.Format.trim(me.rSelectRecord.get('EMP_CODE')) ==
                    gUserId
                    ? false
                    : true,
                );
            }

            // me.getView().getEl().unmask();
            // me.getView().close();
            // Ext.Msg.alert(replaceLocale(TITLE_INFO), replaceLocale('해당 문서에 권한이 없습니다.') + '<br>' + replaceLocale('다시 시도해 주세요.'));
            return;
          }

          const record = store.getAt(0);

          me.rSelectRecord.set(
            'MULDEC_FLAG',
            Ext.util.Format.trim(record.get('MULDEC_FLAG')),
            { dirty: false },
          );

          if (Ext.util.Format.trim(record.get('GBN_CODE')) == '1') {
            me.getView().down('#btn_CmdEmpAdd_FrmEA101').setDisabled(false);
            if (Ext.util.Format.trim(record.get('EXE_TIME')) == '') {
              me.getView().down('#btn_CmdAnswer_FrmEA101').setHidden(false);
            }
          } else {
            me.getView()
              .down('#btn_CmdAfterEmpAdd_FrmEA101')
              .setDisabled(false);
          }

          if (Ext.util.Format.trim(me.rSelectRecord.get('GBN_CODE')) == '1') {
            if (Ext.util.Format.trim(record.get('ARRIVAL_TIME')) != '') {
              me.getView().down('#onApprove').setHidden(false);
              me.getView().down('#onReturn').setHidden(false);
            }

            if (
              Ext.util.Format.trim(record.get('MULDEC_FLAG')) == '2' ||
              Ext.util.Format.trim(record.get('MULDEC_FLAG')) == '3' ||
              Ext.util.Format.trim(record.get('LAST_OWNER_FLAG')) == '1'
            ) {
              me.getView()
                .down('#onApprove')
                .setText(
                  Ext.util.Format.trim(record.get('MULDEC_FLAG')) == '3'
                    ? '협의'
                    : '확인',
                );
              me.getView().down('#onReturn').setHidden(true);
            } else {
              me.getView()
                .down('#onApprove')
                .setText(
                  Ext.util.Format.trim(record.get('MULDEC_FLAG')) == '4'
                    ? '합의'
                    : '승인',
                );
            }
          } else {
            if (Ext.util.Format.trim(record.get('EXE_TIME')) == '') {
              me.getView()
                .down('#btn_CmdAnswer_FrmEA101After')
                .setHidden(false);
              me.getView().down('#onApprove').setText('확인');
              me.getView().down('#onApprove').setHidden(false);
            }
          }
        }
      },
    });
  },

  onGetSecurityFlag: function () {
    var me = this;

    const store = Ext.create('Ext.data.Store', {
      autoLoad: false,
      proxy: {
        type: 'ajax',
        url:
          Ext.manifest.api_url +
          '/com/GroupWare/Cmn/jvStoreFunction_getSecurityFlag',
        reader: {
          type: 'json',
          rootProperty: 'data',
        },
      },
    });

    store.load({
      params: {
        FORM_ID: 'FrmEA105',
        USER_ID: gUserId,
      },
      callback: function (records, operation, success) {
        if (success) {
          if (records.length == 0) {
            return;
          }

          if (Number(records[0].CNT) > 0) {
            me.tSecurityFlag = true;
          }
        }
      },
    });
  },

  uploadFile: function (field) {
    var me = this;

    if (!me.rRecord) {
      Ext.Msg.alert(
        replaceLocale(TITLE_INFO),
        replaceLocale(MESSAGE_FILE_VALIDATION),
      );
      return;
    }

    me.getView().getEl().mask(replaceLocale('데이터 처리중..'));

    const formFile = field.up('form');
    let params = '?SYS_ID=' + gSysId + '&OPMAN_CODE=' + gUserId + '&IUD=IU';
    formFile.submit({
      url: Ext.manifest.api_url + '/com/etc/jvFileUpload3' + params,
      waitMsg: replaceLocale('파일 업로드중..'),
      success: function (fp, response) {
        var obj = response.response.responseText
          ? Ext.JSON.decode(response.response.responseText)
          : response.result;
        if (!obj.success || obj.success == 'false') {
          me.getView().getEl().unmask();
          Ext.MessageBox.show({
            title: replaceLocale('에러'),
            msg: obj.message,
            icon: Ext.MessageBox.ERROR,
            buttons: Ext.Msg.OK,
          });
          return;
        }

        field.fileInputEl.set({ multiple: 'multiple' });
        me.onSaveDocu(obj.data);
      },
      failure: function (fp, res) {
        me.getView().getEl().unmask();
        // Ext.Msg.alert(replaceLocale('알림'), replaceLocale('파일 업로드중에 문제가 발생했습니다.') + '<br>' + replaceLocale('계속 문제가 발생할 경우 관리자에게 문의하세요.'));
      },
    });
  },

  onSaveDocu: function (items) {
    var me = this;

    for (var i = 0; i < items.length; i++) {
      items[i].EA_EXE_ID = me.rEaExeId;
      items[i].EABUS_NO = '005';
    }

    Ext.Ajax.request({
      method: 'POST',
      url:
        Ext.manifest.api_url + '/com/GroupWare/Cmn/jvStoreFunction_TEA141_IUD',
      params: {
        TEA141VO: Ext.encode(items),
        TEA133VO: Ext.encode(me.onItemsTEA133Update2(me.rEaExeId)), // 수정댓글
      },
      success: function (response) {
        me.getView().getEl().unmask();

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

        showToast(TITLE_INFO, MESSAGE_REG);
        me.onViewReply(); // 결재의견
        me.onViewDocu();
      },
      failure: function () {
        me.getView().getEl().unmask();
      },
    });
  },

  onCmdAnswerSave: function (btn) {
    var me = this;

    if (!me.rRecord) {
      return;
    }

    if (btn.gbnCode == '1') {
      if (me.getView().down('#tf_Answer_FrmEA101').getValue() == '') {
        Ext.Msg.alert(
          replaceLocale(TITLE_INFO),
          replaceLocale('댓글을 입력해주세요.'),
        );
        return;
      }
    } else {
      if (me.getView().down('#tf_Answer_FrmEA101After').getValue() == '') {
        Ext.Msg.alert(
          replaceLocale(TITLE_INFO),
          replaceLocale('댓글을 입력해주세요.'),
        );
        return;
      }
    }

    var item = {
      EABUS_NO: '005',
      EA_EXE_ID: me.rEaExeId,
      GBN_CODE: btn.gbnCode,
      EXE_SEQ: 0,
      ANSWER_SEQ: 0,
      ANSWER_CNT: me.getAnswerCnt('', btn.gbnCode),
      ANSWER_GBN_NAME: '',
      BASE_NAME: gBaseName,
      LEVEL_NAME: gLevelName,
      EMPLOYEE_NO: gUserId,
      OPMAN_CODE: gUserId,
      MAIN_VIEW_FLAG: me.getMainViewFlag(btn.gbnCode),
      OK_REVIEW_FLAG: '1',
      IUD: 'I',
    };

    Ext.Ajax.request({
      method: 'POST',
      url:
        Ext.manifest.api_url +
        '/com/GroupWare/Cmn/jvStoreFunction_TEA133_REPLY_IUD',
      params: {
        TEA133VO: Ext.encode(item),
      },
      success: function (response) {
        me.getView().getEl().unmask();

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

        showToast(TITLE_INFO, MESSAGE_REG);
        me.onViewReply();
        me.onViewReplyAfter();
      },
      failure: function () {
        me.getView().getEl().unmask();
      },
    });
  },

  onCmdAnswerUpdate: function (btn) {
    var me = this;

    if (!me.rRecord) {
      return;
    }

    if (!me.rAnswerRecord) {
      Ext.Msg.alert(
        replaceLocale(TITLE_INFO),
        replaceLocale('수정할 댓글을 선택하세요.'),
      );
      return;
    }

    var item = {
      EABUS_NO: '005',
      EA_EXE_ID: me.rAnswerRecord.get('EA_EXE_ID'),
      GBN_CODE: me.rAnswerRecord.get('GBN_CODE'),
      EXE_SEQ: me.rAnswerRecord.get('EXE_SEQ'),
      ANSWER_SEQ: me.rAnswerRecord.get('ANSWER_SEQ'),
      ANSWER_CNT: me.getAnswerCnt('', btn.gbnCode),
      ANSWER_GBN_NAME: '',
      BASE_NAME: gBaseName,
      LEVEL_NAME: gLevelName,
      EMPLOYEE_NO: gUserId,
      OPMAN_CODE: gUserId,
      MAIN_VIEW_FLAG: me.getMainViewFlag(btn.gbnCode),
      OK_REVIEW_FLAG: '1',
      IUD: 'U',
    };

    Ext.Ajax.request({
      method: 'POST',
      url:
        Ext.manifest.api_url +
        '/com/GroupWare/Cmn/jvStoreFunction_TEA133_REPLY_IUD',
      params: {
        TEA133VO: Ext.encode(item),
      },
      success: function (response) {
        me.getView().getEl().unmask();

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

        showToast(TITLE_INFO, MESSAGE_REG);
        me.onViewReply();
        me.onViewReplyAfter();
      },
      failure: function () {
        me.getView().getEl().unmask();
      },
    });
  },

  onComment_Update: function (view, rowIndex, colIndex, item, e, record, row) {
    var me = this;

    view.setSelection(record);

    switch (view.ownerGrid.itemId) {
      case 'grid_Comment01': {
        me.rAnswerRecord = record;
        me.onSetReply(record);
        break;
      }
      case 'grid_Comment02': {
        me.rAnswerRecord = record;
        me.onSetReply2(record);
        break;
      }
    }
  },

  onSetReply: function (record) {
    var me = this;

    me.getView().down('#tf_Answer_FrmEA101').setValue(record.get('ANSWER_CNT'));
    me.getView().down('#btn_CmdAnswer_FrmEA101_2').setHidden(false);
  },

  onSetReply2: function (record) {
    var me = this;

    me.getView()
      .down('#tf_Answer_FrmEA101After')
      .setValue(record.get('ANSWER_CNT'));
    me.getView().down('#btn_CmdAnswer_FrmEA101_2After').setHidden(false);
  },

  onCmdAnswerRefresh: function (btn) {
    var me = this;

    if (!me.rRecord) {
      return;
    }

    var grid = btn.up('grid');
    var store = grid.getStore();

    store.reload();
  },

  onCmdReSave: function () {
    var me = this;

    if (!me.rRecord) {
      Ext.Msg.alert(
        replaceLocale(TITLE_INFO),
        replaceLocale('해당 문서는 저장되지 않은 상태입니다.'),
      );
      return;
    }

    const form = me.getView().down('#formMain').getForm();
    if (!form.isValid()) {
      Ext.Msg.alert(TITLE_INFO, MESSAGE_FIELD_VALIDATION);
      return;
    }

    Ext.MessageBox.show({
      title: replaceLocale(TITLE_INFO),
      msg:
        replaceLocale('해당 문서') +
        ' [' +
        me.rEaExeId +
        ']' +
        replaceLocale('를 다른 문서로 저장할까요?'),
      buttons: Ext.Msg.YESNO,
      icon: Ext.MessageBox.INFO,
      fn: function (btn) {
        if (btn == 'yes') {
          me.getView().getEl().mask(replaceLocale('데이터 처리중..'));

          form.findField('EA_EXE_ID').setValue('');

          Ext.Ajax.request({
            method: 'POST',
            url:
              Ext.manifest.api_url +
              '/com/GroupWare/Cmn/jvStoreFunction_TEA131_IUD',
            params: {
              TEA131VO: Ext.encode(me.onItemsTEA131(form)), // 메인기안
              TEA132VO: Ext.encode(me.onItemsTEA132('01')), // 결재선
            },
            success: function (response) {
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

              me.rEaExeId = obj.EA_EXE_ID;

              showToast(TITLE_INFO, MESSAGE_REG);
              me.onNew();
              me.onView();
            },
            failure: function () {
              me.getView().getEl().unmask();
            },
          });
        }
      },
    });
  },

  onComment_TopFixed: function (
    view,
    rowIndex,
    colIndex,
    item,
    e,
    record,
    row,
  ) {
    var me = this;

    Ext.MessageBox.show({
      title: replaceLocale(TITLE_INFO),
      msg: record.get('TOP_VIEW_FLAG')
        ? replaceLocale('선택한 댓글을 상단고정 해제 할까요?')
        : replaceLocale('선택한 댓글을 상단고정 할까요?'),
      buttons: Ext.Msg.YESNO,
      icon: Ext.MessageBox.INFO,
      fn: function (btn) {
        if (btn == 'yes') {
          const cpRecord = record.copy(null);
          cpRecord.data.TOP_VIEW_FLAG = !record.get('TOP_VIEW_FLAG');
          cpRecord.data.TOP_VIEW_REGMAN_NAME = record.get('TOP_VIEW_FLAG')
            ? gLevelName + ' ' + gBaseName
            : '';
          cpRecord.data.OPMAN_CODE = gUserId;
          cpRecord.data.IUD = 'U2';

          Ext.Ajax.request({
            method: 'POST',
            url:
              Ext.manifest.api_url +
              '/com/GroupWare/Cmn/jvStoreFunction_TEA133_REPLY_IUD',
            params: {
              TEA133VO: Ext.encode(cpRecord.data),
            },
            success: function (response) {
              me.getView().getEl().unmask();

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

              me.onViewReply();
              me.onViewReplyAfter();
            },
            failure: function () {
              me.getView().getEl().unmask();
            },
          });
        }
      },
    });
  },

  onCmdUpdate: function () {
    var me = this;

    // window.open('https://f1lab.co.kr:444/wf_ftp/image/123.pptx', '_blank');

    // return;

    if (!me.rRecord) {
      Ext.Msg.alert(
        replaceLocale(TITLE_INFO),
        replaceLocale('해당 문서는 저장되지 않은 상태입니다.'),
      );
      return;
    }

    if (me.rRecord.get('EMP_CODE').trim() != gUserId) {
      Ext.Msg.alert(TITLE_INFO, MESSAGE_APPROVE_AUTH);
      return;
    }

    const form = me.getView().down('#formMain').getForm();
    if (!form.isValid()) {
      Ext.Msg.alert(TITLE_INFO, MESSAGE_FIELD_VALIDATION);
      return;
    }

    Ext.MessageBox.show({
      title: replaceLocale(TITLE_INFO),
      msg:
        replaceLocale('해당 문서') +
        ' [' +
        me.rEaExeId +
        ']' +
        replaceLocale('를 수정할까요?'),
      buttons: Ext.Msg.YESNO,
      icon: Ext.MessageBox.INFO,
      fn: function (btn) {
        if (btn == 'yes') {
          me.getView().getEl().mask(replaceLocale('데이터 처리중..'));

          Ext.Ajax.request({
            method: 'POST',
            url:
              Ext.manifest.api_url +
              '/com/GroupWare/Cmn/jvStoreFunction_TEA131_IUD',
            params: {
              TEA131VO: Ext.encode(me.onItemsTEA131Update4(form)), // 메인기안
              TEA133VO: Ext.encode(me.onItemsTEA133Update()), // 수정댓글
            },
            success: function (response) {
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

              me.rEaExeId = obj.EA_EXE_ID;

              showToast(TITLE_INFO, MESSAGE_REG);
              me.onView();
            },
            failure: function () {
              me.getView().getEl().unmask();
            },
          });
        }
      },
    });
  },

  onCmdAfterUpdate: function () {
    var me = this;

    if (!me.rRecord) {
      Ext.Msg.alert(
        replaceLocale(TITLE_INFO),
        replaceLocale('해당 문서는 저장되지 않은 상태입니다.'),
      );
      return;
    }

    if (me.rRecord.get('EMP_CODE').trim() != gUserId) {
      Ext.Msg.alert(TITLE_INFO, MESSAGE_APPROVE_AUTH);
      return;
    }

    const form = me.getView().down('#formMain').getForm();
    if (!form.isValid()) {
      Ext.Msg.alert(TITLE_INFO, MESSAGE_FIELD_VALIDATION);
      return;
    }

    Ext.MessageBox.show({
      title: replaceLocale(TITLE_INFO),
      msg:
        replaceLocale('해당 문서') +
        ' [' +
        me.rEaExeId +
        ']' +
        replaceLocale('를 수정할까요?'),
      buttons: Ext.Msg.YESNO,
      icon: Ext.MessageBox.INFO,
      fn: function (btn) {
        if (btn == 'yes') {
          me.getView().getEl().mask(replaceLocale('데이터 처리중..'));

          Ext.Ajax.request({
            method: 'POST',
            url:
              Ext.manifest.api_url +
              '/com/GroupWare/Cmn/jvStoreFunction_TEA131_IUD',
            params: {
              TEA131VO: Ext.encode(me.onItemsTEA131Update5(form)), // 메인기안
              TEA133VO: Ext.encode(me.onItemsTEA133AfterUpdate()), // 수정댓글
            },
            success: function (response) {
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

              me.rEaExeId = obj.EA_EXE_ID;

              showToast(TITLE_INFO, MESSAGE_REG);
              me.onView();
            },
            failure: function () {
              me.getView().getEl().unmask();
            },
          });
        }
      },
    });
  },

  onCmdUpdateMove: function () {
    var me = this;

    var tabPanel = Ext.getCmp('ContentPanel');
    onCreateTapMove(
      'FrmEA105',
      replaceLocale('시정조치요구/결과 등록'),
      'W0004',
      'W0143',
    );
    tabPanel.getActiveTab().getController().onSet_EA_EXE_ID(me.rRecord);

    me.getView().close();
  },

  onItemContextMenu_AttachGrid: function (view, record, item, index, e, eOpts) {
    var me = this;

    e.stopEvent();

    const menu = Ext.create('iPlusERP.view.common.ContextMenu.CommonFileMenu');
    menu.rView = me.getView();
    menu.rMainRecord = me.rRecord;
    menu.rRecord = record;
    menu.rStore = view.getStore();
    menu.onSetMenu();
    menu.showAt(e.getXY());
  },

  onOpenDocuUserList: function (
    view,
    rowIndex,
    colIndex,
    item,
    e,
    record,
    row,
  ) {
    var me = this;

    view.setSelection(record);

    const win = Ext.create('iPlusERP.view.common.window.FrmSY109_Window');
    win.show();

    let params = {
      EABUS_NO: record.get('EABUS_NO'),
      EA_EXE_ID: record.get('EA_EXE_ID'),
      DOCU_CODE: record.get('DOCU_CODE'),
    };

    win.onView('/com/common/window/jvFrmSY109_Window_LIST', params);
  },

  onRenderer_EA_TITLE: function (value, meta, record, rowIndex) {
    var me = this;

    if (record.get('NOT_VIEW_ANSWER_CNT') > 0) {
      value =
        value +
        ' <i class="far fa-comment-dots fa-flip-horizontal"></i> (' +
        record.get('NOT_VIEW_ANSWER_CNT') +
        ')';
    }

    if (record.get('APP_FLAG') == '9') {
      value =
        '<i class="far fa-file-alt fa-lg" style="color: #0e97cd;"></i> ' +
        value;
    } else {
      value = '<i class="far fa-file-alt fa-lg"></i> ' + value;
    }

    return value;
  },

  rendererAnswerTime: function (value, meta, rec) {
    var BASE_NAME = rec.get('BASE_NAME').trim();
    var ANSWER_TIME = rec.get('ANSWER_TIME');
    var OPEN_TIME = rec.get('OPEN_TIME');
    var EMPLOYEE_NO = rec.get('EMPLOYEE_NO');
    var ME_VIEW_FLAG = rec.get('ME_VIEW_FLAG');
    var NAME_LABEL = '';
    var TOP_VIEW_REGMAN = '';

    if (rec.get('TOP_VIEW_FLAG')) {
      TOP_VIEW_REGMAN =
        '&nbsp;<i class="fas fa-thumbtack" style="color: #0e4e9c;"></i><span style="font-size:11px;color:#999;"> ' +
        rec.get('TOP_VIEW_REGMAN_NAME').trim() +
        '님이 고정함</span>';
    }

    if (
      rec.get('LEVEL_NAME').trim() == '회장' ||
      rec.get('LEVEL_NAME').trim() == '대표이사' ||
      rec.get('LEVEL_NAME').trim() == 'CEO'
    ) {
      NAME_LABEL =
        ' <div style="padding:0 8px;border:1px solid #FF006C;border-radius:17px;text-align:center;display:inline-block;color:#FF006C;font-weight:700;font-size:11px;">' +
        rec.get('LEVEL_NAME').trim() +
        '</div>';
    } else {
      if (rec.get('OWNER_FLAG') && rec.get('OWNER_FLAG') == '1') {
        NAME_LABEL =
          ' <div style="padding:0 8px;border:1px solid red;border-radius:17px;text-align:center;display:inline-block;color:red;font-weight:700;font-size:11px;">기안자</div>';
      }
    }

    if (rec.get('MAIN_VIEW_FLAG') == '1') {
      BASE_NAME =
        '<i class="far fa-check-square fa-lg"></i> <span style="font-weight:700;font-size:12px;">' +
        BASE_NAME +
        '</span>';
    } else {
      BASE_NAME =
        '<span style="font-weight:700;font-size:12px;">' +
        BASE_NAME +
        '</span>';
    }
    BASE_NAME = BASE_NAME + NAME_LABEL + TOP_VIEW_REGMAN;

    if (
      rec.get('ANSWER_GBN_NAME').trim() == '삭제' ||
      rec.get('ANSWER_GBN_NAME').trim() == '자동결재'
    ) {
      value =
        '<i class="fas fa-info-circle fa-lg" style="color:#C0C0C0;"></i> <span style="color:#C0C0C0;">' +
        value +
        '</span>';
    }

    if (ANSWER_TIME.trim() != '' && EMPLOYEE_NO.trim() != gUserId) {
      // 개선된 시간 포맷팅 함수 사용
      var formattedTime = formatRelativeTime(ANSWER_TIME);

      if (ME_VIEW_FLAG == 0) {
        value =
          BASE_NAME +
          '<div style="margin-top:3px;">' +
          value +
          ' <img src=resources/images/new2.png></div><div style="margin-top:3px;color:#999;font-size:12px;">' +
          formattedTime +
          '</div>';
      } else {
        value =
          BASE_NAME +
          '<div style="margin-top:3px;">' +
          value +
          '</div><div style="margin-top:3px;color:#999;font-size:12px;">' +
          formattedTime +
          '</div>';
      }
    } else {
      if (ANSWER_TIME != '') {
        var formattedTime = formatRelativeTime(ANSWER_TIME);
        value =
          BASE_NAME +
          '<div style="margin-top:3px;">' +
          value +
          '</div><div style="margin-top:3px;color:#999;font-size:12px;">' +
          formattedTime +
          '</div>';
      } else {
        var formattedTime = formatRelativeTime(OPEN_TIME);
        value =
          BASE_NAME +
          '<div style="margin-top:3px;">' +
          value +
          '</div><div style="margin-top:3px;color:#999;font-size:12px;">' +
          formattedTime +
          '</div>';
      }
    }
    return value;
  },

  onRendererAnswerGbn: function (value, meta, rec) {
    meta.tdStyle = 'font-weight:bold;';
    if (
      value == '작성' ||
      value == '수정' ||
      value == '추가' ||
      value == '조치통보' ||
      value == '파일삭제' ||
      value == '기간연장'
    ) {
      value =
        '<div style="padding:2px;border:1px solid #000;text-align:center;display:inline-block;color:#000;">' +
        value +
        '</div>';
    } else if (value == '삭제') {
      value =
        '<div style="padding:2px;border:1px solid #C0C0C0;text-align:center;display:inline-block;color:#C0C0C0;">' +
        value +
        '</div>';
    } else if (value == '') {
      if (rec.get('ANSWER_TIME').trim() == '') {
        value =
          '<div style="padding:2px;border:1px solid #C0C0C0;text-align:center;display:inline-block;color:#C0C0C0;">읽음</div>';
      }
    } else {
      if (rec.get('APP_FLAG') == '1' || value == '승인') {
        value =
          '<div style="padding:2px;border:1px solid blue;text-align:center;display:inline-block;color:blue;">' +
          value +
          '</div>';
      } else if (rec.get('APP_FLAG') == '2' || value == '확인') {
        value =
          '<div style="padding:2px;border:1px solid green;text-align:center;display:inline-block;color:green;">' +
          value +
          '</div>';
      } else if (rec.get('APP_FLAG') == '3' || value == '반송') {
        value =
          '<div style="padding:2px;border:1px solid red;text-align:center;display:inline-block;color:red;">' +
          value +
          '</div>';
      } else if (rec.get('APP_FLAG') == '4') {
        value =
          '<div style="padding:2px;border:1px solid deepskyblue;text-align:center;display:inline-block;color:deepskyblue;">' +
          value +
          '</div>';
      }
    }
    return value;
  },

  onPrint: function () {
    var me = this;

    if (!me.rRecord) {
      Ext.Msg.alert(
        replaceLocale(TITLE_INFO),
        replaceLocale('해당 문서는 저장되지 않은 상태입니다.'),
      );
      return;
    }

    var tempWin = window.open('', 'viewerForm_FrmEA101');

    var form = document.getElementById('viewerForm_FrmEA101');
    form.action = Ext.manifest.reportUrl + 'GW/gian.jsp';
    form.target = 'viewerForm_FrmEA101';
    form.method = 'POST';
    form.EA_EXE_ID.value = me.rRecord.get('EA_EXE_ID');
    form.EABUS_NO.value = me.rRecord.get('EABUS_NO');
    form.GBN_CODE.value = me.rRecord.get('GBN_CODE');
    form.EMPLOYEE_NO.value = gUserId;
    form.submit();
  },

  onEmpCopy: function () {
    var me = this;

    if (me.rRecord) {
      if (me.rRecord.get('AFTER_TWF_DATE')) {
        Ext.Msg.alert(
          TITLE_INFO,
          '해당 기안/검토서는 조치내역이 이미 통보되었습니다.',
        );
        return;
      }

      if (me.rRecord.get('EMP_CODE').trim() != gUserId) {
        Ext.Msg.alert(TITLE_INFO, MESSAGE_APPROVE_AUTH);
        return;
      }
    }

    let items = [];
    const store = me.getViewModel().getStore('gridStore_Ref');
    const gridStoreApp = me.getViewModel().getStore('gridStoreApp');
    gridStoreApp.each(function (record) {
      if (record.get('APP_GBN') == '01') {
        let findRecord = store.findRecord(
          'EMPLOYEE_NO',
          record.get('EMPLOYEE_NO'),
          0,
          false,
          false,
          true,
        );
        if (!findRecord) {
          let cpRecord = record.copy(null);
          cpRecord.set('EXE_TIME', '', { dirty: false });
          cpRecord.set('OPEN_TIME', '', { dirty: false });

          items.push(cpRecord);
        }
      }
    });

    const tagStore_Discussion = me
      .getViewModel()
      .getStore('tagStore_Discussion');
    tagStore_Discussion.each(function (record) {
      let findRecord = store.findRecord(
        'EMPLOYEE_NO',
        record.get('EMPLOYEE_NO'),
      );
      if (!findRecord) {
        let cpRecord = record.copy(null);
        cpRecord.set('EXE_TIME', '', { dirty: false });
        cpRecord.set('OPEN_TIME', '', { dirty: false });

        items.push(cpRecord);
      }
    });

    const tagStore_Ref = me.getViewModel().getStore('tagStore_Ref');
    tagStore_Ref.each(function (record) {
      let findRecord = store.findRecord(
        'EMPLOYEE_NO',
        record.get('EMPLOYEE_NO'),
      );
      if (!findRecord) {
        let cpRecord = record.copy(null);
        cpRecord.set('EXE_TIME', '', { dirty: false });
        cpRecord.set('OPEN_TIME', '', { dirty: false });

        items.push(cpRecord);
      }
    });

    store.add(items);
  },

  onAfterEmpAdd: function (btn) {
    var me = this;

    if (me.rRecord) {
      if (me.rRecord.get('AFTER_TWF_DATE')) {
        Ext.MessageBox.show({
          title: replaceLocale(TITLE_INFO),
          msg:
            replaceLocale(
              '수신자를 추가하면 별도의 결재신청없이 추가된 수신자에게 바로 결재신청됩니다.',
            ) +
            '<br>' +
            replaceLocale('계속해서 진행하시겠습니까?'),
          buttons: Ext.Msg.YESNO,
          icon: Ext.MessageBox.INFO,
          fn: function (msg) {
            if (msg == 'yes') {
              const win = Ext.create('iPlusERP.view.common.window.AddUsers');
              win.getController().pCtrl = me;
              win.getController().pLocation = btn.up('grid');
              win.getController().pSingleFlag = true; // 단일여부
              win.getController().pOverapFlag = false; // 중복여부

              win.show();
              win.setTitle(btn.text);
            }
          },
        });
        return;
      } else {
        const win = Ext.create('iPlusERP.view.common.window.AddUsers');
        win.getController().pCtrl = me;
        win.getController().pLocation = btn.up('grid');
        win.getController().pSingleFlag = true;
        win.getController().pOverapFlag = false; // 중복여부

        win.show();
        win.setTitle(btn.text);
      }
    }
  },

  onSetSingleUser: function (grid, pRecord) {
    var me = this;

    if (me.rRecord.get('AFTER_TWF_DATE')) {
      me.onSetSingleUser1(grid, pRecord);
    } else {
      me.onSetSingleUser2(grid, pRecord);
    }
  },

  onSetSingleUser1: function (grid, pRecord) {
    var me = this;

    const store = grid.getStore();
    const findRecord = store.findRecord(
      'EMPLOYEE_NO',
      pRecord.get('EMPLOYEE_NO'),
      0,
      false,
      false,
      true,
    );
    if (findRecord) {
      Ext.Msg.alert(
        TITLE_INFO,
        replaceLocale('이미 조치내역 수신자로 등록되어 있습니다.'),
      );
      return;
    }

    me.getView().getEl().mask(replaceLocale('데이터 처리중..'));

    const form = me.getView().down('#formMain').getForm();

    Ext.Ajax.request({
      method: 'POST',
      url:
        Ext.manifest.api_url + '/com/GroupWare/Cmn/jvStoreFunction_TEA131_IUD',
      params: {
        TEA131VO: Ext.encode(me.onItemsTEA131Update6(form)), // 메인기안
        TEA132VO: Ext.encode(me.onItemsTEA132AfterSingle(pRecord)), // 결재선
        TEA133VO: Ext.encode(me.onItemsTEA133AfterSingle(pRecord)), // 결재댓글
      },
      success: function (response) {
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

        showToast(TITLE_INFO, MESSAGE_REG);
        me.onView();
      },
      failure: function () {
        me.getView().getEl().unmask();
      },
    });
  },

  onSetSingleUser2: function (grid, pRecord) {
    var me = this;

    const store = grid.getStore();

    const gridStoreApp = me.getViewModel().getStore('gridStoreApp');
    gridStoreApp.each(function (record) {
      if (record.get('APP_GBN') == '01') {
        if (gUserId == record.get('EMPLOYEE_NO').trim()) {
          let findRecord = store.findRecord(
            'EMPLOYEE_NO',
            record.get('EMPLOYEE_NO'),
            0,
            false,
            false,
            true,
          );
          if (!findRecord) {
            let cpRecord = record.copy(null);
            cpRecord.set('EXE_TIME', '', { dirty: false });
            cpRecord.set('OPEN_TIME', '', { dirty: false });

            store.add(cpRecord);
          }
        }
      }
    });

    const findRecord = store.findRecord(
      'EMPLOYEE_NO',
      pRecord.get('EMPLOYEE_NO'),
      0,
      false,
      false,
      true,
    );
    if (!findRecord) {
      store.add(pRecord.copy(null));
    }
  },

  onMoveKeep: function () {
    var me = this;

    if (!me.rEaExeId) {
      return;
    }

    Ext.MessageBox.show({
      title: replaceLocale(TITLE_INFO),
      msg: replaceLocale('해당 보관함으로 이동할까요?'),
      buttons: Ext.Msg.YESNO,
      icon: Ext.MessageBox.INFO,
      fn: function (btn) {
        if (btn == 'yes') {
          var record = {
            EA_EXE_ID: me.rEaExeId,
            EABUS_NO: '005',
            USERID: gUserId,
            KEEP_CODE: me.getView().down('#cbo_KEEP').getValue(),
            IRU: 'I',
          };

          me.getView().getEl().mask(replaceLocale('데이터 처리중..'));

          Ext.Ajax.request({
            method: 'POST',
            url:
              Ext.manifest.api_url + '/com/common/jvStoreFunction_SET_KEEP_IUD',
            params: {
              itemsMove: Ext.encode(record), // 메인기안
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

              showToast(replaceLocale(TITLE_INFO), replaceLocale(MESSAGE_REG));
            },
          });
        }
      },
    });
  },

  onKeep: function () {
    var me = this;

    const win = Ext.create('iPlusERP.view.common.window.AddKeep');
    win.on('close', function () {
      me.onComboLoadKeep();
    });
    win.show();
  },

  onComboLoadKeep: function () {
    var me = this;

    var store = this.getViewModel().getStore('cboStore_KEEP');
    if (store) {
      store.reload();
    }
  },

  onSearch_GBN_NAME: function (field) {
    var me = this;

    const win = Ext.create('iPlusERP.view.common.window.AddWorkGbn');
    win.getController().pCtrl = me;
    win.getController().pLocation = field;
    win.show();
  },

  onSetSingleWorkGbn: function (location, record) {
    var me = this;

    location.setValue(record.get('COL_NAME'));
    location.setCodeValue(record.get('COL_SEQ'));
  },

  onSearch_CUSTOMER_CODE: function (field) {
    var me = this;

    const win = Ext.create('iPlusERP.view.common.window.AddCustomer');
    win.getController().pCtrl = me;
    win.getController().pLocation = field;
    win.show();
  },

  onSetSingleCustomer: function (location, record) {
    var me = this;

    const form = location.up('form').getForm();

    form.findField('CUSTOMER_CODE').setValue(record.get('CUSTOMER_CODE'));
    form.findField('CUSTOMER_NAME').setValue(record.get('CUSTOMER_NAME'));
  },

  onSearch_ITEM_CODE: function (field) {
    var me = this;

    const win = Ext.create('iPlusERP.view.common.window.AddMaterial');
    win.getController().pCtrl = me;
    win.getController().pLocation = field;
    win.getController().pSingleFlag = true;
    win.show();
  },

  onSetSingleMaterial: function (location, record) {
    var me = this;

    const form = location.up('form').getForm();

    form.findField('ITEM_CODE').setValue(record.get('MATERIAL_CODE'));
    form.findField('MATERIAL_NAME').setValue(record.get('MATERIAL_NAME'));
    form.findField('MATERIAL_SPEC').setValue(record.get('MATERIAL_SPEC'));
  },

  onEmpAdd: function (btn) {
    var me = this;

    // if (!me.rAuthFlag) {
    // 	Ext.Msg.alert(replaceLocale(TITLE_INFO), replaceLocale(MESSAGE_APPROVE_AUTH));
    // 	return;
    // }

    if (me.rRecord) {
      if (me.rRecord.get('TWF_DATE')) {
        Ext.MessageBox.show({
          title: replaceLocale(TITLE_INFO),
          msg:
            replaceLocale(
              '수신자를 추가하면 별도의 결재신청없이 추가된 수신자에게 바로 결재신청됩니다.',
            ) +
            '<br>' +
            replaceLocale('계속해서 진행하시겠습니까?'),
          buttons: Ext.Msg.YESNO,
          icon: Ext.MessageBox.INFO,
          fn: function (msg) {
            if (msg == 'yes') {
              const win = Ext.create('iPlusERP.view.common.window.AddUsers');
              win.getController().pCtrl = me;
              win.getController().pLocation = btn.up('grid');
              win.getController().pSingleFlag = false;
              win.getController().pOverapFlag = false; // 중복여부

              win.show();
              win.setTitle(btn.text);
            }
          },
        });
        return;
      } else {
        const win = Ext.create('iPlusERP.view.common.window.AddUsers');
        win.getController().pCtrl = me;
        win.getController().pLocation = btn.up('grid');
        win.getController().pSingleFlag = false;
        win.getController().pOverapFlag = false; // 중복여부

        win.show();
        win.setTitle(btn.text);
      }
    }
  },

  onSetMultiUser: function (grid, pStore) {
    var me = this;

    let isThere = false;
    let items = [];
    const store = me.getViewModel().getStore('tagStore_Ref');
    pStore.each(function (record) {
      const findRecord = store.findRecord(
        'EMPLOYEE_NO',
        record.get('EMPLOYEE_NO'),
        0,
        false,
        false,
        true,
      );
      if (findRecord) {
        isThere = true;
      } else {
        items.push(record.data);
      }
    });

    if (isThere) {
      showToast(
        TITLE_INFO,
        replaceLocale('이미 수신자로 등록되어 있는 경우 자동으로 제외됩니다.'),
      );
    }

    if (items.length == 0) {
      return;
    }

    me.getView().getEl().mask(replaceLocale('데이터 처리중..'));

    const form = me.getView().down('#formMain').getForm();

    Ext.Ajax.request({
      method: 'POST',
      url:
        Ext.manifest.api_url + '/com/GroupWare/Cmn/jvStoreFunction_TEA131_IUD',
      params: {
        TEA131VO: Ext.encode(me.onItemsTEA131Update6(form)), // 메인기안
        TEA132VO: Ext.encode(me.onItemsTEA132Single(pStore)), // 결재선
        TEA133VO: Ext.encode(me.onItemsTEA133Single(pStore)), // 결재댓글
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

        showToast(TITLE_INFO, MESSAGE_REG);
        me.onView();
      },
      failure: function () {
        me.getView().getEl().unmask();
      },
    });
  },

  onItemsTEA132Single: function (pStore) {
    var me = this;

    let items = [];

    const store = me.getViewModel().getStore('tagStore_Ref');
    pStore.each(function (pRecord) {
      const findRecord = store.findRecord(
        'EMPLOYEE_NO',
        pRecord.get('EMPLOYEE_NO'),
        0,
        false,
        false,
        true,
      );
      if (!findRecord) {
        items.push({
          EA_EXE_ID: me.rRecord.get('EA_EXE_ID'),
          EABUS_NO: '005',
          GBN_CODE: 1,
          EXE_SEQ: 0,
          ORDER_SEQ: 0,
          EMPLOYEE_NO: pRecord.get('EMPLOYEE_NO'),
          DEPT_CODE: pRecord.get('DEPARTMENT_CODE'),
          LEVEL_NAME: pRecord.get('LEVEL_NAME').trim(),
          APP_FLAG: '',
          ARBDEC_FLAG: '',
          REPDEC_FLAG: '',
          MULDEC_FLAG: '2',
          LAST_OWNER_FLAG: '0',
          LAST_CNFRMER_FLAG: '0',
          STAGE_NAME: '업무연락',
          ROLE_NAME: '수신자',
          OPTION_NAME: '',
          ARRIVAL_TIME: Ext.util.Format.date(getServerDateSync(), 'YmdHi'),
          EXE_TIME: '',
          OPEN_TIME: '',
          REFERENCER_VIEW_FLAG: '0',
          CONN_OFFICIAL_FLAG: '0',
          OPMAN_CODE: gUserId,
          IUD: 'I',
        });
      }
    });

    return items;
  },

  onItemsTEA133Single: function (pStore) {
    var me = this;

    let itemEmps = [];

    const store = me.getViewModel().getStore('tagStore_Ref');
    pStore.each(function (pRecord) {
      const findRecord = store.findRecord(
        'EMPLOYEE_NO',
        pRecord.get('EMPLOYEE_NO'),
        0,
        false,
        false,
        true,
      );
      if (!findRecord) {
        itemEmps.push(pRecord.get('BASE_NAME').trim());
      }
    });

    let items = {
      EA_EXE_ID: me.rRecord.get('EA_EXE_ID'),
      EABUS_NO: '005',
      GBN_CODE: 1,
      EXE_SEQ: 0,
      ANSWER_SEQ: 0,
      ANSWER_GBN_NAME: '추가',
      ANSWER_CNT: itemEmps.toString() + '님을 [추가] 하였습니다.',
      BASE_NAME: gBaseName,
      LEVEL_NAME: gLevelName,
      OPMAN_CODE: gUserId,
      IUD: 'I',
    };

    return items;
  },

  onViewFull: function () {
    var me = this;

    // 전체보기 윈도우 생성
    var win = Ext.create('Ext.window.Window', {
      title: replaceLocale('내용 전체보기'),
      width: '75%',
      height: '90%',
      modal: true,
      maximizable: true,
      layout: 'fit',
      items: [
        {
          xtype: 'panel',
          scrollable: true,
          bodyPadding: 20,
          bodyCls: 'editorCls',
          html: '<div class="fr-view">' + me.rRecord.get('TXT_CNT') + '</div>',
        },
      ],
      buttons: [
        {
          text: replaceLocale('닫기'),
          ui: 'btnCls_other5',
          handler: function () {
            win.close();
          },
        },
      ],
    });

    win.show();
  },
});
