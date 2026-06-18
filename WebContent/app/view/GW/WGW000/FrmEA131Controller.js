Ext.define('iPlusERP.view.GW.WGW000.FrmEA131Controller', {
  extend: 'Ext.app.ViewController',
  alias: 'controller.FrmEA131',

  rEaExeId: false,
  tSecurityFlag: false,
  rViewFlag: false,

  rSelectRecord: false, // 선택한 문서 레코드
  rAnswerRecord: false, // 댓글 레토드
  rRecord: false, // 조회된 레코드

  init: function () {
    this.control({
      FrmEA131: {
        boxready: 'onBoxReady',
      },
      'FrmEA131 #gridTEA201': {
        // beforeedit: 'onBeforeEdit_TEA201',
        edit: 'onEdit_TEA201',
      },
      'FrmEA131 #ATTACH_GRID': {
        itemcontextmenu: 'onItemContextMenu_AttachGrid',
      },
      'FrmEA131Window #ATTACH_GRID': {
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
    form.clearCodeValue();

    me.getView().down('#tf_DiscussionUser').setValue(null);
    me.getView().down('#tf_RefUser').setValue(null);

    me.getView().down('#btn_CmdWF_FrmEA101').setDisabled(true); // 결재신청
    me.getView().down('#btn_CmdAnswer_FrmEA101').setDisabled(true); // 댓글등록
    me.getView().down('#btn_CmdReSave_FrmEA101').setDisabled(true); // 다른이름으로 저장
    me.getView().down('#btn_CmdUpdate_FrmEA101').setDisabled(true); // 내용수정 저장
    me.getView().down('#btnRegTEA201_01').setDisabled(false); // 댓글등록
    me.getView().down('#btnDelTEA201_01').setDisabled(false); // 댓글등록

    me.getViewModel().getStore('gridStoreApp').removeAll();
    me.getViewModel().getStore('gridStoreApp').clearData();
    me.getViewModel().getStore('gridStoreTEA201').removeAll();
    me.getViewModel().getStore('gridStoreTEA201').clearData();
    me.getViewModel().getStore('emptyStore_App').removeAll();
    me.getViewModel().getStore('emptyStore_App').clearData();
    me.getViewModel().getStore('tagStore_Ref').removeAll();
    me.getViewModel().getStore('tagStore_Ref').clearData();
    me.getViewModel().getStore('tagStore_Receiver').removeAll();
    me.getViewModel().getStore('tagStore_Receiver').clearData();
    me.getViewModel().getStore('gridStoreDocu').removeAll();
    me.getViewModel().getStore('gridStoreDocu').clearData();
    me.getViewModel().getStore('gridStoreReply').removeAll();
    me.getViewModel().getStore('gridStoreReply').clearData();

    for (var i = 0; i < 10; i++) {
      let emptyStore = Ext.getStore(
        'gridStore_User2_' + String(i + 1) + '_031',
      );
      if (emptyStore) {
        emptyStore.removeAll();
      }
    }

    me.onLsb_Get_TEA107_031();
  },

  onLsb_Get_TEA107_031: function () {
    var me = this;

    const emptyStore = me.getViewModel().getStore('emptyStore_User');
    emptyStore.removeAll();

    me.onSetRef(emptyStore); //	참조 세팅

    const store = me.getViewModel().getStore('tagStore_RefInit');
    store.load({
      params: {
        EABUS_NO: '031',
        EMPLOYEE_NO: gUserId,
        EA_EXE_ID: me.rEaExeId,
      },
      callback: function (records, operation, success) {
        if (success) {
          if (records.length == 0) {
            return;
          }

          emptyStore.add({
            STORE_ID: '2_031',
            APP_NO: 1,
            APP_GBN: '03',
            DEPARTMENT_CODE: 'DCS',
            EMPLOYEE_NO: 'DCS',
            BASE_NAME: '합의',
            LEVEL_NAME: '',
            FIX_FLAG: '1',
          });

          emptyStore.each(function (record) {
            let emptyStore2 = Ext.getStore(
              'gridStore_User2_' + record.get('STORE_ID'),
            );
            if (!emptyStore2) {
              emptyStore2 = Ext.create('Ext.data.Store', {
                storeId: 'gridStore_User2_' + record.get('STORE_ID'),
              });
            } else {
              emptyStore2.removeAll();
            }

            let itemRecords = [];
            let userNames = [];
            store.each(function (record) {
              if (record.get('EMPLOYEE_NO').trim() != gUserId) {
                let cRecord = {
                  APP_NO: 1,
                  APP_GBN: '03',
                  DEPARTMENT_CODE: record.get('DEPARTMENT_CODE'),
                  EMPLOYEE_NO: record.get('EMPLOYEE_NO'),
                  BASE_NAME: record.get('BASE_NAME'),
                  LEVEL_NAME: record.get('LEVEL_NAME'),
                  FIX_FLAG: '1',
                };
                itemRecords.push(cRecord);
                userNames.push(record.get('BASE_NAME'));
              }
            });

            emptyStore.getAt(0).set('BASE_NAME', userNames.toString());
            emptyStore2.add(itemRecords);
          });

          // var storeFrmEA101_01 = me.getView().down('#gridFrmEA101_01').getStore();
          // me.onSetApprove(storeFrmEA101_01, emptyStore); // 	결재선 세팅
          // me.onSetDiscussion(emptyStore); //	합의 세팅
          me.onSetRef(store); //	참조 세팅
        }
      },
    });
  },

  onView: function () {
    var me = this;

    const store = me.getViewModel().getStore('formStoreMain');
    store.load({
      params: {
        EA_EXE_ID: me.rEaExeId,
        EABUS_NO: '031',
        EMPLOYEE_NO: gUserId,
      },
      callback: function (records, op, success) {
        if (success) {
          if (records.length == 0) {
            return;
          }

          me.rRecord = store.getAt(0);

          const form = me.getView().down('#formMain');
          form.getForm().loadRecord(me.rRecord);

          me.getView()
            .down('#imageFrmEA101_01')
            .setSrc(
              'resources/images/gbn' + me.rRecord.get('STATUS_GBN') + '.png',
            );

          if (me.getView().down('#editorFrmEA101')) {
            me.getView()
              .down('#editorFrmEA101')
              .setHtml(
                '<div class="fr-view">' + me.rRecord.get('TXT_CNT') + '</div>',
              );
          }

          me.onViewApp();
          me.onViewReply(); // 결재의견
          me.onViewTEA201_01(); // 근태신청내역
          me.onViewDocu(); // 첨부파일

          if (me.rRecord.get('INSA_CNFRM_TIME')) {
            me.getView().down('#fieldValueFrmEA131_16').setReadOnly(true); // 인사비고
          } else {
            me.getView().down('#fieldValueFrmEA131_16').setReadOnly(false); // 인사비고
          }

          if (me.rRecord.get('TWF_DATE')) {
            // form.getForm().findField('CATA_GBN').setReadOnly(true);

            me.getView().down('#btn_CmdWF_FrmEA101').setDisabled(true); // 결재신청
            me.getView().down('#btn_CmdAnswer_FrmEA101').setDisabled(false); // 댓글등록
            // me.getView().down('#btnRegTEA201_01').setDisabled(true); // 댓글등록
            // me.getView().down('#btnDelTEA201_01').setDisabled(true); // 댓글등록
          } else {
            // form.getForm().findField('CATA_GBN').setReadOnly(false);

            me.getView().down('#btn_CmdWF_FrmEA101').setDisabled(false); // 결재신청
            me.getView().down('#btn_CmdAnswer_FrmEA101').setDisabled(true); // 댓글등록
            me.getView().down('#btnRegTEA201_01').setDisabled(false); // 댓글등록
            me.getView().down('#btnDelTEA201_01').setDisabled(false); // 댓글등록
          }

          me.getView()
            .down('segmentedbutton')
            .setValue(Number(me.rRecord.get('EA_LOCKED_FLAG')) == 0 ? 1 : 0);
          if (Ext.util.Format.trim(me.rRecord.get('EMP_CODE')) == gUserId) {
            me.getView().down('#segBtn_01').setDisabled(false);
            me.getView().down('#segBtn_02').setDisabled(false);

            me.getView().down('#btnDecSetFrmEA101').setDisabled(false); // 결재선 설정
            me.getView().down('#btn_CmdReSave_FrmEA101').setDisabled(false); // 다른이름으로 저장
            me.getView().down('#btn_CmdUpdate_FrmEA101').setDisabled(false); // 내용수정 저장
          } else {
            if (Number(me.rRecord.get('EA_LOCKED_FLAG')) == 0) {
              me.getView().down('#segBtn_01').setDisabled(true);
            } else if (Number(me.rRecord.get('EA_LOCKED_FLAG')) == 1) {
              me.getView().down('#segBtn_02').setDisabled(true);
            }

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

    // 그리드 유효성 체크!
    if (!me.onCheckTEA201()) {
      return;
    }

    if (me.rRecord) {
      if (me.rRecord.get('TWF_DATE')) {
        Ext.Msg.alert(
          TITLE_INFO,
          '해당 근태신청 내역이 이미 통보되었습니다.<br>내용수정 저장은 해당 탭에서 [내용수정]버튼으로 처리하세요.',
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
              TEA201VO: Ext.encode(me.onItemsTEA201(form)), // 메인근태
              TEA201_01VO: Ext.encode(me.onItemsTEA201_01()), // 근태신청내역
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

  onCheckTEA201: function () {
    var me = this;

    let isThere = true;

    const grid = me.getView().down('#gridTEA201');
    const store = me.getViewModel().getStore('gridStoreTEA201');

    if (store.getCount() == 0) {
      Ext.Msg.alert(
        replaceLocale(TITLE_INFO),
        replaceLocale('근태신청내역을 작성하세요.'),
      );
      return;
    }

    return isThere;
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

  onPrint: function () {
    var me = this;

    if (!me.rRecord) {
      Ext.Msg.alert(
        replaceLocale(TITLE_INFO),
        replaceLocale('해당 문서는 저장되지 않은 상태입니다.'),
      );
      return;
    }

    var w = window.open('', 'viewerForm_FrmEA131');

    var form = document.getElementById('viewerForm_FrmEA131');
    form.action = Ext.manifest.reportUrl + 'GW/absenteeism.jsp';
    form.target = 'viewerForm_FrmEA131';
    form.method = 'POST';
    form.EA_EXE_ID.value = me.rRecord.get('EA_EXE_ID');
    form.EABUS_NO.value = me.rRecord.get('EABUS_NO');
    form.GBN_CODE.value = me.rRecord.get('GBN_CODE');
    form.EMPLOYEE_NO.value = gUserId;
    form.submit();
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
      EABUS_NO: '031',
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
      EABUS_NO: '031',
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
      EABUS_NO: '031',
      EA_EXE_ID: me.rEaExeId,
      GBN_CODE: 1,
      EXE_SEQ: 0,
      ANSWER_SEQ: 0,
      ANSWER_CNT:
        me.getView().down('#tf_Answer_FrmEA101').getValue() == ''
          ? '[' + appMsg + '] 하였습니다.'
          : me.getView().down('#tf_Answer_FrmEA101').getValue(),
      ANSWER_GBN_NAME: appMsg,
      BASE_NAME: gBaseName,
      LEVEL_NAME: gLevelName,
      EMPLOYEE_NO: gUserId,
      OPMAN_CODE: gUserId,
      MAIN_VIEW_FLAG:
        me.getView().down('#tf_Answer_FrmEA101').getValue().length > 0
          ? '1'
          : '0',
      OK_REVIEW_FLAG: '1',
      IUD: 'I',
    };

    return item;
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

    // 그리드 유효성 체크!
    if (!me.onCheckTEA201()) {
      return;
    }

    const storeInit = me.getViewModel().getStore('gridStoreAppInit');
    if (!storeInit.getAt(0).get('SIGN2')) {
      Ext.Msg.alert(
        replaceLocale(TITLE_INFO),
        replaceLocale('결재선[근태신청]의 결재자는 최소 1명이상이어야 합니다.'),
      );
      return;
    }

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

    const lastRecord = storeFrmEA101_01_INIT
      .getAt(2)
      .get('SIGN' + tLastCnfrmSeq);
    if (lastRecord.split('/')[2] == '합의') {
      showToast(
        TITLE_INFO,
        replaceLocale('최종 결재라인이 설정되지 않았습니다.') +
          '<br>' +
          replaceLocale('합의 또는 협의는 최종 결재자로 설정할 수 없습니다.'),
      );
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
        TEA201VO: Ext.encode(me.onItemsTEA201(form)), // 메인근태
        TEA201_01VO: Ext.encode(me.onItemsTEA201_01('02')), // 근태신청내역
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
        TEA132VO: Ext.encode(me.onItemsTEA132('03')), // 결재선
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

  onViewApp: function () {
    var me = this;

    const store = me.getViewModel().getStore('gridStoreApp');
    store.load({
      params: {
        EA_EXE_ID: me.rEaExeId ? me.rEaExeId : '',
        EABUS_NO: '031',
        EMPLOYEE_NO: gUserId,
      },
      callback: function (records, op, success) {
        if (success) {
          if (records.length == 0) {
            me.onViewRef();
            me.onViewDiscussion();
            return;
          } else {
            Ext.suspendLayouts(false);

            if (me.getView().down('#fcEA101_01')) {
              me.getView().down('#fcEA101_01').setHidden(false);
            }

            if (records.length > 5) {
              if (me.getView().down('#fcEA101_02')) {
                me.getView().down('#fcEA101_02').setHidden(false);
              }
            }

            Ext.resumeLayouts(true);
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
                'gridStore_User2_' + String(rec.get('APP_NO')) + '_' + '031',
              );
              if (!storeCreate) {
                storeCreate = Ext.create('Ext.data.Store', {
                  storeId:
                    'gridStore_User2_' +
                    String(rec.get('APP_NO') + '_' + '031'),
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
                me.getView().down('#btn_CmdUpdate_FrmEA101').setDisabled(true); // 댓글등록
                me.getView().down('#btnRegTEA201_01').setDisabled(true); // 댓글등록
                me.getView().down('#btnDelTEA201_01').setDisabled(true); // 댓글등록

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

          me.onViewRef();
          me.onViewDiscussion();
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
        EABUS_NO: '031',
        EMPLOYEE_NO: gUserId,
      },
      callback: function (records, op, success) {
        if (success) {
          if (records.length == 0) {
            store.removeAll();
            me.getView().down('#tf_DiscussionUser').setValue(null);
            return;
          }

          let userItems = [];
          store.each(function (record, idx) {
            let storeCreate = Ext.getStore(
              'gridStore_User2_' + String(record.get('APP_NO')) + '_' + '031',
            );

            let fixFlag = '0';
            if (storeCreate) {
              fixFlag = me.onFixFlagUser(record.get('EMPLOYEE_NO'));

              let appRecord = {
                APP_NO: record.get('APP_NO'),
                APP_GBN: record.get('APP_GBN'),
                DEPARTMENT_CODE: record.get('DEPARTMENT_CODE'),
                EMPLOYEE_NO: record.get('EMPLOYEE_NO'),
                BASE_NAME: record.get('BASE_NAME'),
                LEVEL_NAME: record.get('LEVEL_NAME'),
                FIX_FLAG: fixFlag,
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
                  {
                    dirty: false,
                  },
                );
                findRecord.set('FIX_FLAG', fixFlag, { dirty: false });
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

  onFixFlagUser: function (employeeNo) {
    var me = this;

    const store = me.getViewModel().getStore('tagStore_DiscussionInit');
    const findRecord = store.findRecord(
      'EMPLOYEE_NO',
      employeeNo,
      0,
      false,
      false,
      true,
    );

    return findRecord ? '1' : '0';
  },

  onViewRef: function () {
    var me = this;

    // console.log('1111');
    // console.log('tagStore_Ref');

    const store = me.getViewModel().getStore('tagStore_Ref');
    store.load({
      params: {
        EA_EXE_ID: me.rEaExeId ? me.rEaExeId : '',
        EABUS_NO: '031',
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

  onViewReceiver: function () {
    var me = this;

    const store = me.getViewModel().getStore('tagStore_Receiver');
    store.load({
      params: {
        EA_EXE_ID: me.rEaExeId ? me.rEaExeId : '',
        EABUS_NO: '031',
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
              'gridStore_User2_' + String(record.get('APP_NO')) + '_' + '031',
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

  onViewReply: function () {
    var me = this;

    const store = me.getViewModel().getStore('gridStoreReply');
    store.load({
      params: {
        EA_EXE_ID: me.rEaExeId ? me.rEaExeId : '',
        EABUS_NO: '031',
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

  onViewTEA201_01: function () {
    var me = this;

    const store = me.getViewModel().getStore('gridStoreTEA201');
    store.load({
      params: {
        EA_EXE_ID: me.rEaExeId ? me.rEaExeId : '',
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

  onViewDocu: function () {
    var me = this;

    const store = me.getViewModel().getStore('gridStoreDocu');
    store.load({
      params: {
        EA_EXE_ID: me.rEaExeId ? me.rEaExeId : '',
        EABUS_NO: '031',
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
    record.EABUS_NO = '031';
    record.GBN_CODE = 1;
    record.STATUS_GBN = '0';
    record.STATUS_GBN_NAME = '신청전';
    record.FIRST_PARENT_EABUS_NO = '';
    record.FIRST_PARENT_EA_EXE_ID = '';
    record.PARENT_EABUS_NO = '';
    record.PARENT_EA_EXE_ID = '';
    record.PARENT_SEQNO = 0;
    record.EMP_CODE = gUserId;
    record.DEPT_CODE = gDeptCode;
    record.LEVEL_NAME = gLevelName;
    record.PLANT_CODE = gPlantCode;
    record.OPMAN_CODE = gUserId;

    return record;
  },

  onItemsTEA201: function (form) {
    var me = this;

    const record = form.getValues();
    record.EABUS_NO = '031';
    record.GBN_CODE = 1;
    record.STATUS_GBN = '0';
    record.STATUS_GBN_NAME = '신청전';
    record.EMP_CODE = gUserId;
    record.DEPT_CODE = gDeptCode;
    record.LEVEL_NAME = gLevelName;
    record.PLANT_CODE = gPlantCode;
    record.OPMAN_CODE = gUserId;
    record.IUD = 'IU';

    return record;
  },

  onItemsTEA131Update2: function (form) {
    var me = this;

    const record = form.getValues();
    record.EABUS_NO = '031';
    record.STATUS_GBN = '1';
    record.STATUS_GBN_NAME = '결재중';
    record.EMP_CODE = gUserId;
    record.DEPT_CODE = gDeptCode;
    record.LEVEL_NAME = gLevelName;
    record.PLANT_CODE = gPlantCode;
    record.OPMAN_CODE = gUserId;
    record.IUD = 'U2';

    return record;
  },

  onItemsTEA201Update2: function (form) {
    var me = this;

    const record = form.getValues();
    record.EABUS_NO = '031';
    record.STATUS_GBN = '1';
    record.STATUS_GBN_NAME = '결재중';
    record.EMP_CODE = gUserId;
    record.DEPT_CODE = gDeptCode;
    record.LEVEL_NAME = gLevelName;
    record.PLANT_CODE = gPlantCode;
    record.OPMAN_CODE = gUserId;
    record.IUD = 'U1';

    return record;
  },

  onItemsTEA131Update3: function (form) {
    var me = this;

    const record = form.getValues();
    record.EABUS_NO = '031';
    record.STATUS_GBN = '2';
    record.STATUS_GBN_NAME = '승인';
    record.EMP_CODE = gUserId;
    record.DEPT_CODE = gDeptCode;
    record.LEVEL_NAME = gLevelName;
    record.PLANT_CODE = gPlantCode;
    record.OPMAN_CODE = gUserId;
    record.IUD = 'U2';

    return record;
  },

  onItemsTEA131Update4: function (form) {
    var me = this;

    const record = form.getValues();
    record.EABUS_NO = '031';
    record.STATUS_GBN = '0';
    record.STATUS_GBN_NAME = '신청전';
    record.EA_LOCKED_FLAG =
      me.getView().down('segmentedbutton').getValue() == 0 ? '1' : '0';
    record.EMP_CODE = gUserId;
    record.DEPT_CODE = gDeptCode;
    record.LEVEL_NAME = gLevelName;
    record.PLANT_CODE = gPlantCode;
    record.OPMAN_CODE = gUserId;
    record.IUD = 'U3';

    return record;
  },

  onItemsTEA131Insert2: function (form) {
    var me = this;

    const record = form.getValues();
    record.EABUS_NO = '031';
    record.STATUS_GBN = '0';
    record.STATUS_GBN_NAME = '신청전';
    record.FIRST_PARENT_EABUS_NO = '031';
    record.FIRST_PARENT_EA_EXE_ID = me.rRecord.get('FIRST_PARENT_EA_EXE_ID');
    record.PARENT_EABUS_NO = '031';
    record.PARENT_EA_EXE_ID = me.rRecord.get('EA_EXE_ID');
    record.PARENT_SEQNO = 0;
    record.EA_LOCKED_FLAG =
      me.getView().down('segmentedbutton').getValue() == 0 ? '1' : '0';
    record.EMP_CODE = gUserId;
    record.DEPT_CODE = gDeptCode;
    record.LEVEL_NAME = gLevelName;
    record.PLANT_CODE = gPlantCode;
    record.OPMAN_CODE = gUserId;
    record.IUD = 'I2';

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
      EABUS_NO: '031',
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
      STAGE_NAME: '근태신청',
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
        EABUS_NO: '031',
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
        STAGE_NAME: '근태신청',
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
        EABUS_NO: '031',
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
        STAGE_NAME: '근태신청',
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
        EABUS_NO: '031',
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
        STAGE_NAME: '근태신청',
        ROLE_NAME: '참조자',
        OPTION_NAME: '',
        ARRIVAL_TIME:
          record.get('REFERENCER_VIEW_FLAG') == '1' && gbnCode != '03'
            ? ''
            : me.onGetArrivalTime(gbnCode),
        EXE_TIME: '',
        OPEN_TIME: '',
        REFERENCER_VIEW_FLAG:
          record.get('REFERENCER_VIEW_FLAG') == '1' ? '1' : '0',
        CONN_OFFICIAL_FLAG: record.get('CONN_OFFICIAL_FLAG') == '1' ? '1' : '0',

        FIX_FLAG: record.get('FIX_FLAG'),

        OPMAN_CODE: gUserId,
        IUD: 'IU',
      });

      j = j + 1;
    });

    items.push({
      EABUS_NO: '031',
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

  onGetArrivalTime: function (gbnCode) {
    return gbnCode == '01'
      ? ''
      : Ext.util.Format.date(getServerDateSync(), 'YmdHi');
  },

  onItemsTEA133Update: function () {
    var me = this;

    let items = {
      EABUS_NO: '031',
      GBN_CODE: 1,
      EXE_SEQ: 0,
      ANSWER_SEQ: 0,
      ANSWER_GBN_NAME: '수정',
      ANSWER_CNT: '근태신청을 [수정] 하였습니다.',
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
      EABUS_NO: '031',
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

  onItemsTEA133: function () {
    var me = this;

    let items = {
      EABUS_NO: '031',
      GBN_CODE: 1,
      EXE_SEQ: 1,
      ANSWER_SEQ: 0,
      ANSWER_GBN_NAME: '작성',
      ANSWER_CNT: '[근태신청 작성]',
      BASE_NAME: gBaseName,
      LEVEL_NAME: gLevelName,
      OPMAN_CODE: gUserId,
      IUD: 'I',
    };

    return items;
  },

  onItemsTEA201_01: function (gbnCode) {
    var me = this;

    let items = [];

    const store = me.getViewModel().getStore('gridStoreTEA201');
    store.each(function (record) {
      const cpRecord = record.copy(null);

      cpRecord.data.ISSUE_DATE = Ext.util.Format.date(
        cpRecord.get('ISSUE_DATE'),
        'Ymd',
      );

      cpRecord.set('ISEQ', cpRecord.get('ISEQ') ? cpRecord.get('ISEQ') : 0);
      cpRecord.set(
        'REQ_FLAG',
        gbnCode == '02' ? true : cpRecord.get('REQ_FLAG'),
      );
      cpRecord.set('OPMAN_CODE', gUserId);
      cpRecord.set('IUD', cpRecord.get('DELETE') ? 'D' : 'IU');

      items.push(cpRecord.data);
    });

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

      if (gUserId != record.get('EMPLOYEE_NO')) {
        var item = {
          DEPARTMENT_CODE: record.get('DEPARTMENT_CODE'),
          LEVEL_NAME: record.get('LEVEL_NAME'),
          EMPLOYEE_NO: record.get('EMPLOYEE_NO'),
          EMPLOYEE_NM:
            record.get('REFERENCER_VIEW_FLAG') == '1'
              ? '(후)' + record.get('BASE_NAME')
              : '(전)' + record.get('BASE_NAME'),
          BASE_NAME: record.get('BASE_NAME'),
          REFERENCER_VIEW_FLAG: record.get('REFERENCER_VIEW_FLAG'),
          CONN_OFFICIAL_FLAG: record.get('CONN_OFFICIAL_FLAG'),
          FIX_FLAG: record.get('FIX_FLAG'),
        };
        records.push(item);
        users.push(record.get('EMPLOYEE_NO'));
      }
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
        EABUS_NO: '031',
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
    win.getController().onSetLayout('031');
    win.show();
  },

  onSearch_EA_EXE_ID: function (field) {
    var me = this;

    const win = Ext.create('Ext.window.Window', {
      title: replaceLocale('근태신청 조회'),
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
          stateId: 'FrmEA131_gridWindowEaExeId',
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
                '/com/GroupWare/W0004/jvFrmEA131_01_Window_LIST',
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
              text: replaceLocale('구분'),
              width: 200,
              dataIndex: 'GBN_NAME',
            },
            {
              xtype: 'datecolumn',
              text: replaceLocale('작성일'),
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

    me.onChkiNitOpenTime();
    me.onGetSecurityFlag();
    me.onView();
  },

  // 근태신청 담당자용 조회
  onSet_EA_EXE_ID3: function (record) {
    var me = this;

    me.rSelectRecord = record;
    me.rEaExeId = record.get('EA_EXE_ID');

    me.getView().getEl().mask(replaceLocale('데이터 로딩중..'));

    me.onSetForm();

    me.getView().down('#tf_EA_EXE_ID').setValue(me.rEaExeId);
    me.getView().down('#labelText').setText('근태신청');

    me.getView().down('#fieldValueFrmEA131_14').setValue(gBaseName);
    me.getView().down('#fieldValueFrmEA131_16').setReadOnly(false);
    me.getView().down('#btnEA131_01').setHidden(false);
    me.getView().down('#btnEA131_02').setHidden(false);

    me.getView().down('#btnFrmEA131_05_Update').setHidden(false);

    // Enable APP_FLAG column
    const grid = me.getView().down('#gridTEA201');
    if (grid) {
      const column = grid.down('[dataIndex=APP_FLAG]');
      if (column) {
        column.setDisabled(false);
      }
    }

    // me.onChkiNitOpenTime();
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

    // store.getAt(0).set('SIGN1', gDeptCode + '/' + gLevelName, { dirty: false });
    // store.getAt(2).set('SIGN1', gUserId + '/(1)/' + gBaseName, { dirty: false });

    var fields = me.getView().down('#formMain').getForm().getFields().items;
    Ext.each(fields, function (field) {
      if (field.itemId != 'tf_DiscussionUser' && field.itemId != 'tf_RefUser') {
        field.readOnlyCls = 'fieldReadOnlyCls';
      }

      if (field.itemId != 'cbo_KEEP') {
        field.setReadOnly(true);
      }
    });
  },

  onChkiNitOpenTime: function (pRecord) {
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
        EABUS_NO: '031',
        GBN_CODE: me.rSelectRecord.get('GBN_CODE'),
        EXE_SEQ: me.rSelectRecord.get('EXE_SEQ'),
        USER_ID: gUserId,
      },
      callback: function (records, operation, success) {
        if (success) {
          if (records.length == 0) {
            me.getView().getEl().unmask();
            // me.getView().close();
            // Ext.Msg.alert(
            //   replaceLocale(TITLE_INFO),
            //   replaceLocale('해당 문서에 권한이 없습니다.') +
            //     '<br>' +
            //     replaceLocale('다시 시도해 주세요.'),
            // );
            if (me.getView().down('#onApprove')) {
              me.getView().down('#onApprove').setHidden(true);
            }
            if (me.getView().down('#onReturn')) {
              me.getView().down('#onReturn').setHidden(true);
            }

            me.getView().down('#cbo_KEEP').setReadOnly(true);
            me.getView().down('#btnMoveKeep').setHidden(true);
            me.getView().down('#btnKeep').setHidden(true);

            if (me.getView().down('#btn_CmdEmpAdd_FrmEA101')) {
              me.getView().down('#btn_CmdEmpAdd_FrmEA101').setHidden(true);
            }

            if (me.getView().down('#btn_CmdAfterEmpAdd_FrmEA101')) {
              me.getView().down('#btn_CmdAfterEmpAdd_FrmEA101').setHidden(true);
            }
            return;
          }

          me.getView().down('#labelText').setText('근태신청');

          const record = store.getAt(0);

          me.rSelectRecord.set(
            'MULDEC_FLAG',
            Ext.util.Format.trim(record.get('MULDEC_FLAG')),
            { dirty: false },
          );

          if (Ext.util.Format.trim(me.rSelectRecord.get('GBN_CODE')) == '1') {
            if (Ext.util.Format.trim(record.get('EXE_TIME')) == '') {
              me.getView().down('#btn_CmdAnswer_FrmEA101').setHidden(false);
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
        FORM_ID: 'FrmEA131',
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
        Ext.Msg.alert(
          replaceLocale('알림'),
          replaceLocale('파일 업로드중에 문제가 발생했습니다.') +
            '<br>' +
            replaceLocale('계속 문제가 발생할 경우 관리자에게 문의하세요.'),
        );
      },
    });
  },

  onSaveDocu: function (items) {
    var me = this;

    for (var i = 0; i < items.length; i++) {
      items[i].EA_EXE_ID = me.rEaExeId;
      items[i].EABUS_NO = '031';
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

  onCmdAnswerSave: function (obj, selObj) {
    var me = this;

    if (!me.rRecord) {
      return;
    }

    if (me.getView().down('#tf_Answer_FrmEA101').getValue() == '') {
      Ext.Msg.alert(
        replaceLocale(TITLE_INFO),
        replaceLocale('댓글을 입력해주세요.'),
      );
      return;
    }

    var item = {
      EABUS_NO: '031',
      EA_EXE_ID: me.rEaExeId,
      GBN_CODE: 1,
      EXE_SEQ: 0,
      ANSWER_SEQ: 0,
      ANSWER_CNT: me.getView().down('#tf_Answer_FrmEA101').getValue(),
      ANSWER_GBN_NAME: '',
      BASE_NAME: gBaseName,
      LEVEL_NAME: gLevelName,
      EMPLOYEE_NO: gUserId,
      OPMAN_CODE: gUserId,
      MAIN_VIEW_FLAG: me.getView().down('#cbf_mainViewFlag').getValue()
        ? '1'
        : '0',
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
      },
      failure: function () {
        me.getView().getEl().unmask();
      },
    });
  },

  onCmdAnswerUpdate: function () {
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
      EABUS_NO: '031',
      EA_EXE_ID: me.rAnswerRecord.get('EA_EXE_ID'),
      GBN_CODE: me.rAnswerRecord.get('GBN_CODE'),
      EXE_SEQ: me.rAnswerRecord.get('EXE_SEQ'),
      ANSWER_SEQ: me.rAnswerRecord.get('ANSWER_SEQ'),
      ANSWER_CNT: me.getView().down('#tf_Answer_FrmEA101').getValue(),
      ANSWER_GBN_NAME: '',
      BASE_NAME: gBaseName,
      LEVEL_NAME: gLevelName,
      EMPLOYEE_NO: gUserId,
      OPMAN_CODE: gUserId,
      MAIN_VIEW_FLAG: me.getView().down('#cbf_mainViewFlag').getValue()
        ? '1'
        : '0',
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
        me.rAnswerRecord2 = record;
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

    me.onCmdReSaveDocu(form);
  },

  onCmdReSaveDocu: function (form) {
    var me = this;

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
              // TEA201VO: Ext.encode(me.onItemsTEA201(form)),			// 메인근태
              // TEA201_01VO: Ext.encode(me.onItemsTEA201_01()),		// 근태신청내역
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

  onCmdReSaveDocuRef: function (form) {
    var me = this;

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
              TEA131VO: Ext.encode(me.onItemsTEA131Insert2(form)), // 메인기안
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
              TEA201VO: Ext.encode(me.onItemsTEA201(form)), // 메인근태
              TEA201_01VO: Ext.encode(me.onItemsTEA201_01('02')), // 근태신청내역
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
      'FrmEA131',
      replaceLocale('근태신청서 작성'),
      'W0004',
      'W0068',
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

  onAddTEA201: function (btn) {
    var me = this;

    const win = Ext.create('Ext.window.Window', {
      title: replaceLocale('근태신청'),
      width: '55%',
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
          selModel: 'cellmodel',
          columnLines: true,
          viewConfig: {
            enableTextSelection: true,
            emptyText:
              '<center>' + replaceLocale('데이터가 없습니다.') + '</center>',
            overItemCls: 'row-over-color-none',
          },
          plugins: [
            {
              ptype: 'cellediting',
              clicksToEdit: 1,

              listeners: {
                beforeedit: function (editor, context) {
                  // context: {grid, record, field, value, row, column, ...}
                  var record = context.record;
                  var field = context.field;
                  var gbnCode = record.get('GBN_CODE');

                  // 예시: GBN_CODE가 '01'이면 토,일 비활성화, 아니면 활성화
                  if (field === 'FROM_DATE' || field === 'TO_DATE') {
                    var editorField = context.column.getEditor();

                    if (
                      gbnCode == '7' ||
                      gbnCode == '20' ||
                      gbnCode == '21' ||
                      gbnCode == '10' ||
                      gbnCode == '17'
                    ) {
                      // 전부 활성화
                      editorField.setDisabledDays([]);
                    } else {
                      // 토,일 비활성화
                      editorField.setDisabledDays([0, 6]);
                    }
                  }
                },
                edit: function (editor, context) {
                  var record = context.record;
                  var field = context.field;

                  // 시작일이 종료일보다 크면 종료일을 시작일로 설정
                  if (field === 'FROM_DATE') {
                    var fromDate = record.get('FROM_DATE');
                    var toDate = record.get('TO_DATE');
                    if (fromDate && toDate && fromDate > toDate) {
                      record.set('TO_DATE', fromDate);
                    }
                  }

                  // 시작 시간이 종료 시간보다 크면 종료 시간을 시작 시간으로 설정
                  if (field === 'FROM_TIME') {
                    var fromTime = record.get('FROM_TIME');
                    var toTime = record.get('TO_TIME');
                    if (fromTime && toTime && fromTime > toTime) {
                      record.set('TO_TIME', fromTime);
                    }
                  }
                },
              },
            },
            {
              ptype: 'gridexporter',
            },
          ],
          listeners: {
            headerclick: function (ct, column, e, t) {
              // allowBulkInput이 true인 컬럼만 처리
              if (column.allowBulkInput) {
                me.showBulkInputPopup(column, e.getXY());
              }
            },
          },
          store: Ext.create('Ext.data.Store', {
            fields: [
              { name: 'SELECT', type: 'bool' },
              { name: 'DELETE', type: 'bool' },
              { name: 'APP_FLAG', type: 'bool' },
              { name: 'BASE_NAME', type: 'string' },
              { name: 'GBN_CODE', type: 'string' },
              { name: 'FROM_DATE', type: 'date', dateReadFormat: 'Ymd' },
              { name: 'TO_DATE', type: 'date', dateReadFormat: 'Ymd' },
              { name: 'HOUR_CNT', type: 'number' },
              { name: 'BIGO', type: 'string' },
            ],
          }),
          tbar: [
            {
              xtype: 'displayfield',
              value:
                '<i class="fas fa-info-circle"></i> ' +
                replaceLocale(
                  '연차, 반차의 경우 현재 조회된 잔여연차 기준으로 계산됩니다.',
                ),
              fieldStyle: 'color:red',
              margin: '0 0 -4 0',
            },
            '->',
            {
              xtype: 'button',
              text: replaceLocale('근태정책 안내'),
              margin: '0 5 0 0',
              iconCls: 'x-fas fa-info-circle',
              ui: 'default-small',
              listeners: {
                click: function (btn) {
                  me.onShowAttendancePolicyGuide(btn.up('grid').getStore());
                },
              },
            },
            {
              xtype: 'button',
              text: replaceLocale('신청자 추가'),
              margin: '0 5 0 0',
              ui: 'default-small',
              listeners: {
                click: function (btn) {
                  const win = Ext.create(
                    'iPlusERP.view.common.window.AddUsers',
                  );

                  win.getController().pCtrl = me;
                  win.getController().pLocation = btn.up('grid');
                  win.getController().pSingleFlag = false; // 단일여부
                  win.getController().pOverapFlag = false; // 중복여부

                  win.show();
                  win.setTitle(btn.text);
                },
              },
            },
            {
              xtype: 'deleteButton',
              text: replaceLocale('삭제'),
              ui: 'btnCls_other2',
            },
          ],
          columns: [
            {
              xtype: 'rownumberer',
            },
            {
              xtype: 'checkcolumn',
              text: replaceLocale('선택'),
              dataIndex: 'SELECT',
              headerCheckbox: true,
            },
            {
              xtype: 'checkcolumn',
              text: replaceLocale('삭제'),
              dataIndex: 'DELETE',
              listeners: {
                beforecheckchange: function (
                  column,
                  rowIndex,
                  checked,
                  record,
                ) {
                  var grid = column.up('grid');
                  var store = grid.getStore();

                  if (record.crudState == 'C') {
                    store.remove(record);
                  }
                },
              },
            },
            {
              text: replaceLocale('잔여연차'),
              width: 80,
              align: 'center',
              dataIndex: 'REMAIN_ANNUAL_CNT',
              editor: null,
              renderer: function (value, meta, record) {
                if (value > 0) {
                  meta.tdStyle = 'color:blue;font-weight:bold;';
                } else {
                  meta.tdStyle = 'color:red;font-weight:bold;';
                }
                return value;
              },
            },
            {
              text: '<font color="#FF006C">*</font>' + replaceLocale('신청자'),
              cls: 'editColumnCls',
              align: 'center',
              dataIndex: 'BASE_NAME',
            },
            {
              text:
                '<font color="#FF006C">*</font>' + replaceLocale('근태구분'),
              align: 'center',
              cls: 'editColumnCls',
              dataIndex: 'GBN_CODE',

              allowBulkInput: true,
              allowBulkInputStore: 'cboStore_GBN_CODE',

              editor: {
                xtype: 'combo',
                queryMode: 'local',
                displayField: 'CODE_NAME',
                valueField: 'CODE_ID',
                editable: false,
                allowBlank: false,
                store: me.getViewModel().getStore('cboStore_GBN_CODE'),
              },
              renderer: function (value, meta, record) {
                return me.onRenderer_GBN_CODE(value, meta, record);
              },
            },
            {
              text: '<font color="#FF006C">*</font>' + replaceLocale('시작일'),
              columns: [
                {
                  xtype: 'datecolumn',
                  text: replaceLocale('일자'),
                  cls: 'editColumnCls',
                  dataIndex: 'FROM_DATE',
                  allowBulkInput: true,
                  editor: {
                    xtype: 'datefield',
                    // disabledDays: [0, 6],
                    selectOnFocus: true,
                  },
                },
                {
                  text: replaceLocale('시간'),
                  cls: 'editColumnCls',
                  dataIndex: 'FROM_TIME',
                  align: 'center',

                  allowBulkInput: true,
                  allowBulkInputStore: 'cboStore_Time',

                  editor: {
                    xtype: 'combo',
                    queryMode: 'local',
                    displayField: 'CODE_NAME',
                    valueField: 'CODE_ID',
                    allowBlank: false,
                    store: me.getViewModel().getStore('cboStore_Time'),
                  },
                  renderer: function (value, meta, record) {
                    return me.onRenderer_Time(value, meta, record);
                  },
                },
              ],
            },
            {
              text: '<font color="#FF006C">*</font>' + replaceLocale('종료일'),
              columns: [
                {
                  xtype: 'datecolumn',
                  text: replaceLocale('일자'),
                  cls: 'editColumnCls',
                  dataIndex: 'TO_DATE',
                  allowBulkInput: true,
                  editor: {
                    xtype: 'datefield',
                    // disabledDays: [0, 6],
                    selectOnFocus: true,
                  },
                },
                {
                  text: replaceLocale('시간'),
                  cls: 'editColumnCls',
                  dataIndex: 'TO_TIME',
                  align: 'center',
                  allowBulkInput: true,
                  allowBulkInputStore: 'cboStore_Time',
                  editor: {
                    xtype: 'combo',
                    queryMode: 'local',
                    displayField: 'CODE_NAME',
                    valueField: 'CODE_ID',
                    allowBlank: false,
                    store: me.getViewModel().getStore('cboStore_Time'),
                  },
                  renderer: function (value, meta, record) {
                    return me.onRenderer_Time(value, meta, record);
                  },
                },
              ],
            },
            {
              text: replaceLocale('내용'),
              flex: 1,
              dataIndex: 'BIGO',
              cls: 'editColumnCls',

              allowBulkInput: true,
              editor: {
                xtype: 'textfield',
                selectOnFocus: true,
              },
            },
          ],
        },
      ],
      bbar: {
        ui: 'footer',
        items: [
          '->',
          {
            xtype: 'button',
            text: replaceLocale('적용'),
            ui: 'default-small',
            listeners: {
              click: function (btn) {
                // 근태신청 전 주의사항 팝업
                Ext.MessageBox.show({
                  title: replaceLocale(TITLE_INFO),
                  msg:
                    replaceLocale(
                      '적용 후에 반드시 근태신청내역의 기간을 확인하고 결재 신청하시기 바랍니다.',
                    ) +
                    '<br>' +
                    replaceLocale(
                      '기간 확인 없이 발생하는 불이익에 대해서는 시스템에서는 책임지지 않습니다.',
                    ) +
                    '<br><br>' +
                    replaceLocale('신청하시겠습니까?'),
                  buttons: Ext.Msg.YESNO,
                  icon: Ext.MessageBox.WARNING,
                  fn: function (msg) {
                    if (msg !== 'yes') {
                      return;
                    }

                    // 확인 후 기존 로직 실행
                    const grid = win.down('grid');
                    const store = grid.getStore();

                    let isThere = false;
                    let isCheck = false;
                    for (var i = 0; i < store.getCount(); i++) {
                      const record = store.getAt(i);

                      if (!record.get('GBN_CODE')) {
                        onCellEditFocusAlert(i, 'GBN_CODE', grid);
                        return;
                      }

                      if (!record.get('FROM_DATE')) {
                        onCellEditFocusAlert(i, 'FROM_DATE', grid);
                        return;
                      }

                      if (!record.get('TO_DATE')) {
                        onCellEditFocusAlert(i, 'TO_DATE', grid);
                        return;
                      }

                      if (!record.get('FROM_TIME')) {
                        onCellEditFocusAlert(i, 'FROM_TIME', grid);
                        return;
                      }

                      if (!record.get('TO_TIME')) {
                        onCellEditFocusAlert(i, 'TO_TIME', grid);
                        return;
                      }

                      if (record.get('FROM_DATE') > record.get('TO_DATE')) {
                        Ext.Msg.alert(
                          replaceLocale(TITLE_INFO),
                          replaceLocale('시작일은 종료일보다 클 수 없습니다.'),
                        );
                        return;
                      }

                      if (gUserId != record.get('EMP_CODE').trim()) {
                        isThere = true;
                      }

                      let remainCnt = record.get('REMAIN_ANNUAL_CNT');
                      let remainEmp = record.get('EMP_CODE').trim();
                      if (
                        record.get('GBN_CODE') == '2' ||
                        record.get('GBN_CODE') == '0'
                      ) {
                        if (record.get('REMAIN_ANNUAL_CNT') == 0) {
                          isCheck = true;
                          break;
                        }

                        let reminCntSum = 0.0;
                        for (var j = 0; j < store.getCount(); j++) {
                          const recordSub = store.getAt(j);

                          if (remainEmp == recordSub.get('EMP_CODE').trim()) {
                            if (recordSub.get('GBN_CODE') == '2') {
                              reminCntSum +=
                                1 *
                                me.dateDiffNoHoliday(
                                  recordSub.get('FROM_DATE'),
                                  recordSub.get('TO_DATE'),
                                );
                            } else if (recordSub.get('GBN_CODE') == '0') {
                              reminCntSum +=
                                0.5 *
                                me.dateDiffNoHoliday(
                                  recordSub.get('FROM_DATE'),
                                  recordSub.get('TO_DATE'),
                                );
                            }
                          }
                        }

                        if (remainCnt < reminCntSum) {
                          isCheck = true;
                          break;
                        }
                      }
                    }

                    if (isCheck) {
                      Ext.Msg.alert(
                        replaceLocale(TITLE_INFO),
                        replaceLocale(
                          '잔여 연차를 초과하거나 없는 신청자가 있습니다.',
                        ),
                      );
                      return;
                    }

                    if (isThere) {
                      Ext.MessageBox.show({
                        title: replaceLocale(TITLE_INFO),
                        msg:
                          replaceLocale(
                            '기안자와 신청자가 일치하지 않는 신청내역이 있습니다.',
                          ) +
                          '<br>' +
                          replaceLocale('그래도 신청할까요?'),
                        buttons: Ext.Msg.YESNO,
                        icon: Ext.MessageBox.INFO,
                        fn: function (msg) {
                          if (msg == 'yes') {
                            // me.onSetRef(store);
                            me.onSetTEA201_01(win, store);
                          }
                        },
                      });
                    } else {
                      me.onSetTEA201_01(win, store);
                    }
                  },
                });
              },
            },
          },
          {
            xtype: 'button',
            text: replaceLocale('취소'),
            ui: 'btnCls_other5',
            listeners: {
              click: function (btn) {
                btn.up('window').close();
              },
            },
          },
        ],
      },
    });
    win.show();
  },

  onShowAttendancePolicyGuide: function (store) {
    var me = this;

    let rowCount = store ? store.getCount() : 0;
    let mismatchCount = 0;
    let missingTimeCount = 0;
    let annualTargetCount = 0;

    const gbnStore = me.getViewModel().getStore('cboStore_GBN_CODE');

    const getGbnName = function (code) {
      if (code === undefined || code === null || code === '') {
        return '-';
      }

      if (gbnStore) {
        const rec = gbnStore.findRecord(
          'CODE_ID',
          String(code),
          0,
          false,
          false,
          true,
        );
        if (rec) {
          return rec.get('CODE_NAME');
        }
      }

      return String(code);
    };

    const weekendIncludeCodes = ['7', '20', '21', '10', '17'];
    const weekendIncludeNames = weekendIncludeCodes.map(function (code) {
      return getGbnName(code);
    });
    const annualCodes = ['2', '0'];
    const annualNames = annualCodes.map(function (code) {
      return getGbnName(code);
    });

    if (store) {
      store.each(function (record) {
        if (
          record.get('EMP_CODE') &&
          record.get('EMP_CODE').trim() != gUserId
        ) {
          mismatchCount++;
        }

        if (!record.get('FROM_TIME') || !record.get('TO_TIME')) {
          missingTimeCount++;
        }

        if (record.get('GBN_CODE') == '2' || record.get('GBN_CODE') == '0') {
          annualTargetCount++;
        }
      });
    }

    let html =
      '<div style="background:#f4f7fb;padding:14px;height:100%;box-sizing:border-box;line-height:1.65;">' +
      '<div style="background:#1f4e79;color:#fff;border-radius:8px;padding:12px 14px;font-weight:700;font-size:14px;">' +
      '<span style="font-size:16px;margin-right:6px;">i</span>' +
      replaceLocale('근태정책 안내') +
      '</div>' +
      '<div style="display:flex;gap:10px;margin-top:10px;">' +
      '<div style="flex:1;background:#fff;border:1px solid #d7e2ee;border-radius:8px;padding:10px 12px;">' +
      '<div style="color:#1f4e79;font-weight:700;margin-bottom:4px;">' +
      replaceLocale('주말 포함 코드명') +
      '</div>' +
      '<div style="font-size:12px;color:#2b2b2b;">' +
      weekendIncludeNames.join(', ') +
      '</div>' +
      '</div>' +
      '<div style="flex:1;background:#fff;border:1px solid #d7e2ee;border-radius:8px;padding:10px 12px;">' +
      '<div style="color:#1f4e79;font-weight:700;margin-bottom:4px;">' +
      replaceLocale('연차 검증 코드명') +
      '</div>' +
      '<div style="font-size:12px;color:#2b2b2b;">' +
      annualNames.join(', ') +
      '</div>' +
      '</div>' +
      '</div>' +
      '<div style="margin-top:10px;background:#fff;border:1px solid #d7e2ee;border-radius:8px;padding:10px 12px;">' +
      '<div style="font-weight:700;color:#1f4e79;margin-bottom:6px;">' +
      replaceLocale('처리 기준') +
      '</div>' +
      '<div>1) ' +
      replaceLocale('필수 입력: 근태구분, 시작일, 종료일, 시작시간, 종료시간') +
      '</div>' +
      '<div>2) ' +
      replaceLocale(
        '연차/반차는 잔여연차를 체크하며 부족 시 적용이 차단됩니다.',
      ) +
      '</div>' +
      '<div>3) ' +
      replaceLocale(
        '연차 차감은 평일 기준이며(토/일 제외), 연차 1일, 반차 0.5일입니다.',
      ) +
      '</div>' +
      '<div>4) ' +
      replaceLocale(
        '주말 포함 코드명은 주말 포함 계산, 그 외는 주말 제외 계산입니다.',
      ) +
      '</div>' +
      '<div>5) ' +
      replaceLocale('시간 계산 시 점심시간(12:00~13:00)은 제외됩니다.') +
      '</div>' +
      '<div>6) ' +
      replaceLocale('종료시간이 시작시간보다 이르면 익일 건으로 분리됩니다.') +
      '</div>' +
      '<div>7) ' +
      replaceLocale(
        '기안자와 신청자가 다르면 경고 후 계속 진행 여부를 확인합니다.',
      ) +
      '</div>' +
      '</div>' +
      '<div style="margin-top:10px;background:#fff;border:1px solid #d7e2ee;border-radius:8px;padding:10px 12px;">' +
      '<div style="font-weight:700;color:#1f4e79;margin-bottom:6px;">' +
      replaceLocale('현재 입력 요약') +
      '</div>' +
      '<div style="display:flex;gap:8px;flex-wrap:wrap;">' +
      '<div style="background:#eef4fb;border-radius:6px;padding:6px 10px;">' +
      replaceLocale('입력 건수') +
      ' <b>' +
      rowCount +
      '</b></div>' +
      '<div style="background:#fff7ea;border-radius:6px;padding:6px 10px;">' +
      replaceLocale('기안자 불일치') +
      ' <b>' +
      mismatchCount +
      '</b></div>' +
      '<div style="background:#ffeef0;border-radius:6px;padding:6px 10px;">' +
      replaceLocale('시간 누락') +
      ' <b>' +
      missingTimeCount +
      '</b></div>' +
      '<div style="background:#eef9f2;border-radius:6px;padding:6px 10px;">' +
      replaceLocale('연차 검증 대상') +
      ' <b>' +
      annualTargetCount +
      '</b></div>' +
      '</div>' +
      '</div>' +
      '</div>';

    Ext.create('Ext.window.Window', {
      title: replaceLocale('근태정책 안내'),
      width: 700,
      height: 540,
      modal: true,
      layout: 'fit',
      items: [
        {
          xtype: 'component',
          scrollable: true,
          html: html,
        },
      ],
      bbar: {
        ui: 'footer',
        items: [
          '->',
          {
            xtype: 'button',
            text: replaceLocale('닫기'),
            ui: 'btnCls_other5',
            listeners: {
              click: function (btn) {
                btn.up('window').close();
              },
            },
          },
        ],
      },
    }).show();
  },

  onRenderer_Time: function (value, meta, record) {
    var me = this;

    const store = this.getViewModel().getStore('cboStore_Time_2');
    if (value) {
      var findRecord = store.findRecord(
        'CODE_ID',
        value,
        0,
        false,
        false,
        true,
      );
      if (findRecord) {
        return findRecord.get('CODE_NAME');
      }
    }
  },

  onSetTEA201_01: function (win, pStore) {
    var me = this;

    let items = [];
    pStore.each(function (record, index) {
      const cpRecord = record.copy(null);

      let issueDate = cpRecord.get('FROM_DATE');
      let gbnCode = cpRecord.get('GBN_CODE');
      let skipNextDay = false; // 날짜를 넘어가는 경우 다음 날짜 건너뛰기

      for (
        var i = 0;
        i < me.dateDiff(cpRecord.get('FROM_DATE'), cpRecord.get('TO_DATE'));
        i++
      ) {
        // 이전 반복에서 날짜를 넘어갔으면 이번 반복 건너뛰기
        if (skipNextDay) {
          skipNextDay = false;
          issueDate = Ext.Date.add(issueDate, Ext.Date.DAY, 1);
          continue;
        }
        let addRecord = false;

        // gbnCode가 7, 20, 21, 10, 17인 경우: 휴일 상관없이 무조건 추가
        if (
          gbnCode == '7' ||
          gbnCode == '20' ||
          gbnCode == '21' ||
          gbnCode == '10' ||
          gbnCode == '17'
        ) {
          addRecord = true;
        } else {
          // 그 외: 휴일 제외 (토,일 제외)
          if (!me.calDateWeekCheck(issueDate)) {
            addRecord = true;
          }
        }

        if (addRecord) {
          // 군사 시간 형식에서 시간을 적절히 계산
          let fromTime = cpRecord.get('FROM_TIME');
          let toTime = cpRecord.get('TO_TIME');
          let fromHour = parseInt(fromTime.substring(0, 2));
          let fromMin = parseInt(fromTime.substring(2, 4));
          let toHour = parseInt(toTime.substring(0, 2));
          let toMin = parseInt(toTime.substring(2, 4));

          // 총 분 계산
          let totalMinutes = toHour * 60 + toMin - (fromHour * 60 + fromMin);

          // 날짜를 넘어가는 경우 (종료 시간이 시작 시간보다 이른 경우)
          // 두 개의 레코드로 분리
          if (totalMinutes < 0) {
            // 첫 번째 레코드: 시작일 FROM_TIME ~ 24:00
            let firstDayMinutes = 24 * 60 - (fromHour * 60 + fromMin);

            // 점심 시간(12:00-13:00)이 첫 번째 레코드와 겹치는 경우 빼기
            if (fromTime <= '1200') {
              firstDayMinutes -= 60;
            } else if (fromTime < '1300') {
              let lunchStart = Math.max(fromHour * 60 + fromMin, 12 * 60);
              let lunchEnd = 13 * 60;
              firstDayMinutes -= lunchEnd - lunchStart;
            }

            let firstHourCnt = Math.round((firstDayMinutes / 60) * 10) / 10;

            let firstRecord = {
              EMP_CODE: cpRecord.get('EMP_CODE'),
              BASE_NAME: cpRecord.get('BASE_NAME'),
              APP_FLAG: false,
              REQ_FLAG: '1',
              GBN_CODE: gbnCode,
              ISSUE_DATE: issueDate,
              FROM_TIME: fromTime,
              TO_TIME: '2400',
              HOUR_CNT: firstHourCnt,
              CONTRACT_FLAG: cpRecord.get('CONTRACT_FLAG'),
              BIGO: cpRecord.get('BIGO'),
            };
            items.push(firstRecord);

            // 두 번째 레코드: 종료일 00:00 ~ TO_TIME
            let nextDate = Ext.Date.add(issueDate, Ext.Date.DAY, 1);
            let secondDayMinutes = toHour * 60 + toMin;

            // 점심 시간(12:00-13:00)이 두 번째 레코드와 겹치는 경우 빼기
            if (toTime >= '1300') {
              secondDayMinutes -= 60;
            } else if (toTime > '1200') {
              let lunchStart = 12 * 60;
              let lunchEnd = Math.min(toHour * 60 + toMin, 13 * 60);
              secondDayMinutes -= lunchEnd - lunchStart;
            }

            let secondHourCnt = Math.round((secondDayMinutes / 60) * 10) / 10;

            let secondRecord = {
              EMP_CODE: cpRecord.get('EMP_CODE'),
              BASE_NAME: cpRecord.get('BASE_NAME'),
              APP_FLAG: false,
              REQ_FLAG: '1',
              GBN_CODE: gbnCode,
              ISSUE_DATE: nextDate,
              FROM_TIME: '0000',
              TO_TIME: toTime,
              HOUR_CNT: secondHourCnt,
              CONTRACT_FLAG: cpRecord.get('CONTRACT_FLAG'),
              BIGO: cpRecord.get('BIGO'),
            };
            items.push(secondRecord);

            // 다음 날짜는 이미 처리했으므로 건너뛰기
            skipNextDay = true;
          } else {
            // 같은 날짜 내의 시간인 경우
            // 점심 시간(12:00-13:00)이 근무 시간과 겹치는 경우 빼기
            if (fromTime <= '1200' && toTime >= '1300') {
              totalMinutes -= 60;
            } else if (fromTime < '1300' && toTime > '1200') {
              let lunchStart = Math.max(fromHour * 60 + fromMin, 12 * 60);
              let lunchEnd = Math.min(toHour * 60 + toMin, 13 * 60);
              totalMinutes -= lunchEnd - lunchStart;
            }

            let hourCnt = Math.round((totalMinutes / 60) * 10) / 10;

            let itemRecord = {
              EMP_CODE: cpRecord.get('EMP_CODE'),
              BASE_NAME: cpRecord.get('BASE_NAME'),
              APP_FLAG: false,
              REQ_FLAG: '1',
              GBN_CODE: gbnCode,
              ISSUE_DATE: issueDate,
              FROM_TIME: fromTime,
              TO_TIME: toTime,
              HOUR_CNT: hourCnt,
              CONTRACT_FLAG: cpRecord.get('CONTRACT_FLAG'),
              BIGO: cpRecord.get('BIGO'),
            };
            items.push(itemRecord);
          }
        }

        issueDate = Ext.Date.add(issueDate, Ext.Date.DAY, 1);
      }
    });

    const storeTEA201 = me.getViewModel().getStore('gridStoreTEA201');
    storeTEA201.add(items);

    win.close();
  },

  dateDiff: function (_date1, _date2) {
    var diffDate_1 = _date1 instanceof Date ? _date1 : new Date(_date1);
    var diffDate_2 = _date2 instanceof Date ? _date2 : new Date(_date2);

    diffDate_1 = new Date(
      diffDate_1.getFullYear(),
      diffDate_1.getMonth(),
      diffDate_1.getDate(),
    );
    diffDate_2 = new Date(
      diffDate_2.getFullYear(),
      diffDate_2.getMonth(),
      diffDate_2.getDate(),
    );

    var diff = Math.abs(diffDate_2.getTime() - diffDate_1.getTime());
    diff = Math.ceil(diff / (1000 * 3600 * 24));

    return diff + 1;
  },

  dateDiffNoHoliday: function (_date1, _date2) {
    var diffDate_1 = _date1 instanceof Date ? _date1 : new Date(_date1);
    var diffDate_2 = _date2 instanceof Date ? _date2 : new Date(_date2);

    // Ensure dates are in the correct order (start date should be before end date)
    if (diffDate_1 > diffDate_2) {
      var temp = diffDate_1;
      diffDate_1 = diffDate_2;
      diffDate_2 = temp;
    }

    var currentDate = new Date(diffDate_1);
    var endDate = new Date(diffDate_2);
    var totalDays = 0;

    // Iterate through each day between the two dates
    while (currentDate <= endDate) {
      var dayOfWeek = currentDate.getDay();
      // Exclude Saturdays (6) and Sundays (0)
      if (dayOfWeek !== 0 && dayOfWeek !== 6) {
        totalDays++;
      }
      // Move to the next day
      currentDate.setDate(currentDate.getDate() + 1);
    }

    return totalDays;
  },

  calDateWeekCheck: function (date) {
    var me = this;

    let isThere = false;

    var day = date.getDay();
    if (day == 0 || day == 6) {
      isThere = true;
    }

    return isThere;
  },

  calDateWeek: function (date) {
    var me = this;

    var dayOfWeek = date;
    dayOfWeek.setDate(dayOfWeek.getDate() + 1);

    var day = dayOfWeek.getDay();
    if (day == 0 || day == 6) {
      return me.calDateWeek(dayOfWeek);
    }

    return date;
  },

  onSetSingleUser: function (grid, pRecord) {
    var me = this;

    const store = grid.getStore();
    store.add({
      APP_FLAG: false,
      REQ_FLAG: true,
      EMP_CODE: pRecord.get('EMPLOYEE_NO'),
      BASE_NAME: pRecord.get('BASE_NAME'),
      GBN_CODE: '2',
      FROM_DATE: Ext.util.Format.date(getServerDateSync(), 'Ymd'),
      TO_DATE: Ext.util.Format.date(getServerDateSync(), 'Ymd'),
      FROM_TIME: Ext.util.Format.date(getServerDateSync(), '0900'),
      TO_TIME: Ext.util.Format.date(getServerDateSync(), '1800'),
      HOUR_CNT: 8,
      CONTRACT_FLAG: '0',
      BIGO: '',

      // 참조용
      DEPARTMENT_CODE: pRecord.get('DEPARTMENT_CODE'),
      LEVEL_NAME: pRecord.get('LEVEL_NAME'),
      EMPLOYEE_NO: pRecord.get('EMPLOYEE_NO'),
      BASE_NAME: pRecord.get('BASE_NAME'),
      REFERENCER_VIEW_FLAG: '0',
      CONN_OFFICIAL_FLAG: '0',
      REMAIN_ANNUAL_CNT: pRecord.get('REMAIN_ANNUAL_CNT'),
    });
  },

  onSetMultiUser: function (grid, pStore) {
    var me = this;

    var store = grid.getStore();

    let arraysItems = [];
    pStore.each(function (record, index) {
      arraysItems.push({
        APP_FLAG: false,
        REQ_FLAG: true,
        EMP_CODE: record.get('EMPLOYEE_NO'),
        BASE_NAME: record.get('BASE_NAME'),
        GBN_CODE: '2',
        FROM_DATE: Ext.util.Format.date(getServerDateSync(), 'Ymd'),
        TO_DATE: Ext.util.Format.date(getServerDateSync(), 'Ymd'),
        FROM_TIME: Ext.util.Format.date(getServerDateSync(), '0900'),
        TO_TIME: Ext.util.Format.date(getServerDateSync(), '1800'),
        HOUR_CNT: 8,
        CONTRACT_FLAG: '0',
        BIGO: '',

        // 참조용
        DEPARTMENT_CODE: record.get('DEPARTMENT_CODE'),
        LEVEL_NAME: record.get('LEVEL_NAME'),
        EMPLOYEE_NO: record.get('EMPLOYEE_NO'),
        BASE_NAME: record.get('BASE_NAME'),
        REFERENCER_VIEW_FLAG: '0',
        CONN_OFFICIAL_FLAG: '0',
        REMAIN_ANNUAL_CNT: record.get('REMAIN_ANNUAL_CNT'),
      });
    });

    store.add(arraysItems);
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

  onRendererTime: function (value, meta, record) {
    var me = this;

    const store = this.getViewModel().getStore('cboStore_Time_2');
    if (value) {
      var findRecord = store.findRecord(
        'CODE_ID',
        value,
        0,
        false,
        false,
        true,
      );
      if (findRecord) {
        return findRecord.get('CODE_NAME');
      }
    }
  },

  onRenderer_GBN_CODE: function (value, meta, record) {
    var me = this;

    const store = this.getViewModel().getStore('cboStore_GBN_CODE');
    if (value) {
      var findRecord = store.findRecord(
        'CODE_ID',
        value,
        0,
        false,
        false,
        true,
      );
      if (findRecord) {
        return findRecord.get('CODE_NAME');
      }
    }
  },

  onBeforeEdit_TEA201: function (editor, context) {
    var me = this;

    const record = context.record;

    if (context.field == 'FROM_TIME') {
      if (record.get('TO_TIME') && context.value) {
        if (Number(record.get('FROM_TIME')) > Number(record.get('TO_TIME'))) {
          Ext.Msg.alert(
            replaceLocale('알림'),
            replaceLocale('종료시간이 시작시간보다 이전입니다.'),
          );
          return false;
        }
      }
    } else if (context.field == 'TO_TIME') {
      if (record.get('FROM_TIME') && context.value) {
        if (Number(record.get('FROM_TIME')) > Number(record.get('TO_TIME'))) {
          Ext.Msg.alert(
            replaceLocale('알림'),
            replaceLocale('종료시간이 시작시간보다 이전입니다.'),
          );
          return false;
        }
      }
    }
  },

  onEdit_TEA201: function (editor, context) {
    var me = this;

    if (context.field == 'FROM_TIME' || context.field == 'TO_TIME') {
      const record = context.record;

      if (record.get('FROM_TIME') && record.get('TO_TIME')) {
        if (Number(record.get('FROM_TIME')) > Number(record.get('TO_TIME'))) {
          Ext.Msg.alert(
            replaceLocale('알림'),
            replaceLocale('종료시간이 시작시간보다 이전입니다.'),
          );
          record.set(
            context.field,
            context.field == 'FROM_TIME'
              ? record.previousValues.FROM_TIME
              : record.previousValues.TO_TIME,
          );
          return;
        }

        me.onSetHourCnt(record);
      }
    }
  },

  onSetHourCnt: function (record) {
    var me = this;

    var CalRestHr = 0;
    var WgHFromTime = '1200';
    var WgHToTime = '1300';

    if (WgHFromTime <= '0900') {
      WgHFromTime = parseFloat(WgHFromTime) + 2400;
      WgHFromTime = String(WgHFromTime);
    }
    if (WgHToTime <= '0900') {
      WgHToTime = parseFloat(WgHToTime) + 2400;
      WgHToTime = String(WgHToTime);
    }

    if (
      record.get('FROM_TIME') <= WgHFromTime &&
      record.get('TO_TIME') >= WgHToTime
    ) {
      CalRestHr =
        parseFloat(CalRestHr) +
        parseFloat(me.Lfn_Set_KtTime(WgHFromTime, WgHToTime, '1'));
    }

    // record.set('HOUR_CNT', 4);

    if (record.get('GBN_CODE') == '3' || record.get('GBN_CODE') == '4') {
      record.set('HOUR_CNT', 4);
    } else {
      record.set(
        'HOUR_CNT',
        parseFloat(
          me.Lfn_Set_KtTime(
            record.get('FROM_TIME'),
            record.get('TO_TIME'),
            '1',
          ),
        ) - parseFloat(CalRestHr),
      );
    }
  },

  Lfn_Set_KtTime: function (fTime, tTime, rtnFlag) {
    var me = this;

    var ReturnTime;

    var STimeHH;
    var ETimeHH;
    var STimeMM;
    var ETimeMM;

    var RtnHour;
    var RtnMin;

    STimeHH = fTime.substr(0, 2);
    ETimeHH = tTime.substr(0, 2);
    STimeMM = fTime.substr(2, 2);
    ETimeMM = tTime.substr(2, 2);

    if (parseFloat(ETimeMM) >= parseFloat(STimeMM)) {
      RtnMin = parseFloat(ETimeMM) - parseFloat(STimeMM);
      RtnHour = parseFloat(ETimeHH) - parseFloat(STimeHH);
    } else {
      RtnMin = parseFloat(ETimeMM) + 60 - parseFloat(STimeMM);
      RtnHour = parseFloat(ETimeHH) - parseFloat(STimeHH) - 1;
    }

    if (RtnMin < 0) {
      RtnMin = 0;
    }

    if (RtnHour < 0) {
      RtnHour = 0;
      RtnMin = 0;
    }

    if (rtnFlag == '0') {
      ReturnTime =
        me.uLZerofill(String(RtnHour), 2, '0') +
        me.uLZerofill(String(RtnMin), 2, '0');

      return ReturnTime;
    } else if (rtnFlag == '1') {
      if (RtnMin >= 0 && RtnMin <= 29) {
        RtnMin = 0;
      } else if (RtnMin >= 30 && RtnMin <= 59) {
        RtnMin = 5;
      }
      if (RtnMin == 1) {
        RtnHour = RtnHour + 1;
        RtnMin = 0;
      }

      ReturnTime = String(RtnHour) + '.' + String(RtnMin);

      return ReturnTime;
    } else if (rtnFlag == '2') {
      if (RtnMin == 0) {
        RtnMin = 0;
      } else if (RtnMin > 0 && RtnMin <= 30) {
        RtnMin = 5;
      } else if (RtnMin >= 31 && RtnMin <= 59) {
        RtnMin = 1;
      }
      if (RtnMin == 1) {
        RtnHour = RtnHour + 1;
        RtnMin = 0;
      }

      ReturnTime = String(RtnHour) + '.' + String(RtnMin);

      return ReturnTime;
    }
  },

  uLZerofill: function (str, n, chr) {
    var i;
    str += ''; // 오류 방지를 위해 문자열로 변환
    if (chr == undefined) chr = ' ';
    c = '';
    if (n < 0) {
      for (i = str.length; i < -n; i++) c += chr;
      return str + c;
    } else {
      for (i = str.length; i < n; i++) c += chr;
      return c + str;
    }
  },

  uLisNumber: function (s) {
    s += ''; // 문자열로 변환
    s = s.replace(/^\s*|\s*$/g, ''); // 좌우 공백 제거
    if (s == '' || isNaN(s)) return false;
    return true;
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
            EABUS_NO: '031',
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

  onInsaSave: function () {
    var me = this;

    if (!me.rSelectRecord) {
      return;
    }

    Ext.MessageBox.show({
      title: replaceLocale(TITLE_INFO),
      msg: replaceLocale(MESSAGE_REG_QUESTION),
      buttons: Ext.Msg.YESNO,
      icon: Ext.MessageBox.INFO,
      fn: function (msg) {
        if (msg == 'yes') {
          me.onLfn_TEA201_IUD('U2');
        }
      },
    });
  },

  onInsaDelete: function () {
    var me = this;

    if (!me.rSelectRecord) {
      return;
    }

    var INSA_CNFRM_TIME = me
      .getView()
      .down('#fieldValueFrmEA131_15')
      .getValue();

    if (!INSA_CNFRM_TIME) {
      return;
    }

    if (dateDiff(INSA_CNFRM_TIME, getServerDateSync()) > 30) {
      Ext.Msg.alert(
        replaceLocale('알림'),
        replaceLocale(
          '인사담당 확인일로부터 한달 이상이 경과하여 삭제 할 수 없습니다.',
        ),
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
          me.onLfn_TEA201_IUD('U3');
        }
      },
    });
  },

  onLfn_TEA201_IUD: function (IUD) {
    var me = this;

    var myObj = {
      EA_EXE_ID: me.rSelectRecord.get('EA_EXE_ID'),
      EMP_CODE: gUserId,
      DEPT_CODE: gDeptCode,
      STATUS_GBN: '0', // 기안동일 체크
      STATUS_GBN_NAME: '',
      EA_TITLE: '',
      TXT_CNT: me.getView().down('#fieldValueFrmEA131_16').getValue(),
      OPMAN_CODE: gUserId,
      IUD: IUD,
    };

    me.getView().getEl().mask(replaceLocale('데이터 처리중..'));

    Ext.Ajax.request({
      url:
        Ext.manifest.api_url + '/com/GroupWare/Cmn/jvStoreFunction_TEA131_IUD',
      method: 'POST',
      params: {
        TEA201VO: Ext.util.JSON.encode(myObj),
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

  onFrmEA131_05_Update: function (btn) {
    var me = this;

    if (!me.rSelectRecord) {
      return;
    }

    if (!me.onCheckTEA201_APP()) {
      Ext.Msg.alert(
        replaceLocale(TITLE_INFO),
        replaceLocale('변경된 내역이 없습니다.'),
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
          me.getView().getEl().mask(replaceLocale('데이터 처리중..'));

          Ext.Ajax.request({
            url:
              Ext.manifest.api_url +
              '/com/GroupWare/Cmn/jvStoreFunction_TEA131_IUD',
            method: 'POST',
            params: {
              TEA201_01APPVO: Ext.encode(me.onItemsTEA201_01()), // 근태신청내역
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
        }
      },
    });
  },

  onCheckTEA201_APP: function () {
    var me = this;

    let isThere = true;

    const grid = me.getView().down('#gridTEA201');
    const store = me.getViewModel().getStore('gridStoreTEA201');

    var modifiedRecords = store.getModifiedRecords(); //수정여부 확인
    var removedRecords = store.getRemovedRecords(); //삭제여부 확인
    if (modifiedRecords.length == 0 && removedRecords.length == 0) {
      isThere = false;
    }

    return isThere;
  },

  showBulkInputPopup: function (column, position) {
    var me = this;

    // 기존 팝업이 있으면 닫기
    if (this.bulkInputPopup && !this.bulkInputPopup.destroyed) {
      this.bulkInputPopup.close();
    }

    // 공통 팝업 생성
    this.bulkInputPopup = Ext.create(
      'iPlusERP.view.common.window.BulkInputPopup',
      {
        targetView: me.getView(),
        targetGrid: column.up('grid'),
        targetColumn: column,
      },
    );

    this.bulkInputPopup.show();
  },
});
