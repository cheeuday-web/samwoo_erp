Ext.define('iPlusERP.view.GW.WGW000.FrmEA104Controller', {
  extend: 'Ext.app.ViewController',
  alias: 'controller.FrmEA104',

  rEaExeId: false,
  tSecurityFlag: false,
  rViewFlag: false,

  rSelectRecord: false, // 선택한 문서 레코드
  rAnswerRecord: false, // 댓글 레토드
  rRecord: false, // 조회된 레코드

  init: function () {
    this.control({
      FrmEA104: {
        boxready: 'onBoxReady',
      },
      'FrmEA104 #gridTAT402': {
        beforeedit: 'onBeforeEdit_TAT402',
        edit: 'onEdit_TAT402',
      },
      'FrmEA104 #ATTACH_GRID': {
        itemcontextmenu: 'onItemContextMenu_AttachGrid',
      },
      'FrmEA104Window #ATTACH_GRID': {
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
    me.getView().down('#btnRegTAT402').setDisabled(false); // 댓글등록
    me.getView().down('#btnDelTAT402').setDisabled(false); // 댓글등록

    me.getViewModel().getStore('gridStoreApp').removeAll();
    me.getViewModel().getStore('gridStoreApp').clearData();
    me.getViewModel().getStore('gridStoreTAT402').removeAll();
    me.getViewModel().getStore('gridStoreTAT402').clearData();
    me.getViewModel().getStore('emptyStore_App').removeAll();
    me.getViewModel().getStore('emptyStore_App').clearData();
    me.getViewModel().getStore('tagStore_Ref').removeAll();
    me.getViewModel().getStore('tagStore_Ref').clearData();
    me.getViewModel().getStore('tagStore_Receiver').removeAll();
    me.getViewModel().getStore('tagStore_Receiver').clearData();
    me.getViewModel().getStore('gridStoreDocu').removeAll();
    me.getViewModel().getStore('gridStoreDocu').clearData();
    me.getViewModel().getStore('gridStoreConnEA').removeAll();
    me.getViewModel().getStore('gridStoreConnEA').clearData();
    me.getViewModel().getStore('gridStoreReply').removeAll();
    me.getViewModel().getStore('gridStoreReply').clearData();

    for (var i = 0; i < 10; i++) {
      let emptyStore = Ext.getStore(
        'gridStore_User2_' + String(i + 1) + '_004',
      );
      if (emptyStore) {
        emptyStore.removeAll();
        Ext.destroy(emptyStore);
      }
    }

    me.onLsb_Get_TEA107_004();
  },

  onLsb_Get_TEA107_004: function () {
    var me = this;

    const emptyStore = me.getViewModel().getStore('emptyStore_User');
    emptyStore.removeAll();

    const store = me.getViewModel().getStore('tagStore_RefInit');
    store.load({
      params: {
        EABUS_NO: '004',
        EMPLOYEE_NO: gUserId,
      },
      callback: function (records, operation, success) {
        if (success) {
          if (records.length == 0) {
            return;
          }

          emptyStore.add(
            // {
            // 	STORE_ID: '1_004',
            // 	APP_NO: 1,
            // 	APP_GBN: '01',
            // 	DEPARTMENT_CODE: gDeptCode,
            // 	EMPLOYEE_NO: gUserId,
            // 	BASE_NAME: gBaseName,
            // 	LEVEL_NAME: gLevelName
            // },
            {
              STORE_ID: '2_004',
              APP_NO: 1,
              APP_GBN: '03',
              DEPARTMENT_CODE: 'DCS',
              EMPLOYEE_NO: 'DCS',
              BASE_NAME: '합의',
              LEVEL_NAME: '',
              FIX_FLAG: '1',
            },
          );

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
          // me.onSetApprove(storeFrmEA101_01, emptyStore);		// 	결재선 세팅
          // me.onSetDiscussion(emptyStore);										//	합의 세팅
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
        EABUS_NO: '004',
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
          me.onViewTAT402(); // 지출결의내역
          me.onViewDocu(); // 첨부파일
          me.onViewConnEA(); // 관련문서

          const isStatusLocked =
            me.rRecord.get('STATUS_GBN') == '2' ||
            me.rRecord.get('STATUS_GBN') == '3';

          if (me.rRecord.get('TWF_DATE')) {
            // form.getForm().findField('CATA_GBN').setReadOnly(true);

            me.getView().down('#btn_CmdWF_FrmEA101').setDisabled(true); // 결재신청
            me.getView().down('#btn_CmdAnswer_FrmEA101').setDisabled(false); // 댓글등록
            me.getView().down('#btnRegTAT402').setDisabled(isStatusLocked); // 지출결의 추가
            me.getView().down('#btnDelTAT402').setDisabled(true); // 댓글등록
          } else {
            // form.getForm().findField('CATA_GBN').setReadOnly(false);

            me.getView().down('#btn_CmdWF_FrmEA101').setDisabled(false); // 결재신청
            me.getView().down('#btn_CmdAnswer_FrmEA101').setDisabled(true); // 댓글등록
            me.getView().down('#btnRegTAT402').setDisabled(isStatusLocked); // 지출결의 추가
            me.getView().down('#btnDelTAT402').setDisabled(false); // 댓글등록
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
    if (!me.onCheckTAT402()) {
      return;
    }

    if (me.rRecord) {
      if (me.rRecord.get('TWF_DATE')) {
        Ext.Msg.alert(
          TITLE_INFO,
          '해당 지출결의 내역이 이미 통보되었습니다.<br>내용수정 저장은 해당 탭에서 [내용수정]버튼으로 처리하세요.',
        );
        return;
      }

      if (me.rRecord.get('EMP_CODE').trim() != gUserId) {
        Ext.Msg.alert(TITLE_INFO, MESSAGE_APPROVE_AUTH);
        return;
      }
    }

    me.onCalTAT402(); // 저장하기전에 지출요구액 재계산;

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
              TAT401VO: Ext.encode(me.onItemsTAT401(form)), // 메인 지출
              TAT402VO: Ext.encode(me.onItemsTAT402()), // 지출결의내역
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

  onCheckTAT402: function () {
    var me = this;

    let isThere = true;

    const grid = me.getView().down('#gridTAT402');
    const store = me.getViewModel().getStore('gridStoreTAT402');

    if (store.getCount() == 0) {
      Ext.Msg.alert(
        replaceLocale(TITLE_INFO),
        replaceLocale('지출결의하단 상세내역을 작성하세요.'),
      );
      return;
    }

    for (var i = 0; i < store.getCount(); i++) {
      const record = store.getAt(i);

      if (!record.get('USEDATE')) {
        onCellEditFocusAlert(i, 'USEDATE', grid);
        return;
      }

      if (!record.get('ACT_NAME')) {
        onCellEditFocusAlert(i, 'ACT_NAME', grid);
        return;
      }

      if (!record.get('AMOUNT')) {
        onCellEditFocusAlert(i, 'AMOUNT', grid);
        return;
      }

      if (!record.get('USE_EMP_NAME')) {
        onCellEditFocusAlert(i, 'USE_EMP_NAME', grid);
        return;
      }

      if (!record.get('USE_DEPT_NAME')) {
        onCellEditFocusAlert(i, 'USE_DEPT_NAME', grid);
        return;
      }

      if (!record.get('PLANT_CODE')) {
        onCellEditFocusAlert(i, 'PLANT_CODE', grid);
        return;
      }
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

    var w = window.open('', 'viewerForm_FrmEA104');

    var form = document.getElementById('viewerForm_FrmEA104');
    form.action = Ext.manifest.reportUrl + 'GW/absenteeism.jsp';
    form.target = 'viewerForm_FrmEA104';
    form.method = 'post';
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

  onDecide: function (btn) {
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
          me.Lfn_TEA132_Update_NO_Decide(btn.text, btn);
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
        me.getView().down('#onDecide').setDisabled(true);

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
        me.getView().getEl().unmask();

        me.getView().down('#onApprove').setDisabled(true);
        me.getView().down('#onReturn').setDisabled(true);
        me.getView().down('#onDecide').setDisabled(true);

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

  Lfn_TEA132_Update_NO_Decide: function (appMsg, btn) {
    var me = this;

    me.getView().getEl().mask(replaceLocale(MESSAGE_DATA_PROCESS_LODING));

    Ext.Ajax.request({
      method: 'POST',
      url:
        Ext.manifest.api_url +
        '/com/GroupWare/Cmn/jvStoreFunction_APP_ANSWER_IUD',
      params: {
        TEA132ANSWERVO_DECIDE: Ext.encode(
          me.onItemsTEA132ANSWER_DECIDE(appMsg, btn),
        ),
        TEA133ANSWERVO: Ext.encode(me.onItemsTEA133ANSWER_DECIDE(appMsg, btn)),
      },
      success: function (response) {
        me.getView().getEl().unmask();

        me.getView().down('#onApprove').setDisabled(true);
        me.getView().down('#onReturn').setDisabled(true);
        me.getView().down('#onDecide').setDisabled(true);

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

  onItemsTEA132ANSWER: function (appMsg) {
    var me = this;

    var item = {
      EA_EXE_ID: me.rSelectRecord.get('EA_EXE_ID'),
      EABUS_NO: '004',
      GBN_CODE: me.rSelectRecord.get('GBN_CODE'),
      EXE_SEQ: me.rSelectRecord.get('EXE_SEQ'),
      MULDEC_FLAG: me.rSelectRecord.get('MULDEC_FLAG'),
      USER_ID: gUserId,
      OPTION_NAME: appMsg,
      APP_FLAG: appMsg == '확인' || appMsg == '협의' ? '2' : '1',
    };

    return item;
  },

  onItemsTEA132ANSWER_DECIDE: function (appMsg, btn) {
    var me = this;

    var item = {
      EA_EXE_ID: me.rSelectRecord.get('EA_EXE_ID'),
      EABUS_NO: '004',
      GBN_CODE: me.rSelectRecord.get('GBN_CODE'),
      EXE_SEQ: me.rSelectRecord.get('EXE_SEQ'),
      MULDEC_FLAG: me.rSelectRecord.get('MULDEC_FLAG'),
      USER_ID: gUserId,
      OPTION_NAME: '전결' + appMsg,
      APP_FLAG: btn.appGbn,
    };

    return item;
  },

  onItemsTEA132ANSWER2: function (appMsg) {
    var me = this;

    var item = {
      EA_EXE_ID: me.rSelectRecord.get('EA_EXE_ID'),
      EABUS_NO: '004',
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
      EABUS_NO: '004',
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

  onItemsTEA133ANSWER_DECIDE: function (appMsg, btn) {
    var me = this;

    var item = {
      EABUS_NO: '004',
      EA_EXE_ID: me.rEaExeId,
      GBN_CODE: 1,
      EXE_SEQ: 0,
      ANSWER_SEQ: 0,
      ANSWER_CNT:
        me.getView().down('#tf_Answer_FrmEA101').getValue() == ''
          ? '[' + appMsg + '] 하였습니다.'
          : me.getView().down('#tf_Answer_FrmEA101').getValue(),
      ANSWER_GBN_NAME: '전결' + appMsg,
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

    if (!me.onCheckTAT402()) {
      return;
    }

    const storeInit = me.getViewModel().getStore('gridStoreAppInit');
    if (!storeInit.getAt(0).get('SIGN2')) {
      Ext.Msg.alert(
        replaceLocale(TITLE_INFO),
        replaceLocale('결재선[지출결의]의 결재자는 최소 1명이상이어야 합니다.'),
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
        TAT401VO: Ext.encode(me.onItemsTAT401(form)), // 메인지출
        TAT402VO: Ext.encode(me.onItemsTAT402('02')), // 지출결의내역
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
        EABUS_NO: '004',
        EMPLOYEE_NO: gUserId,
      },
      callback: function (records, op, success) {
        if (success) {
          if (records.length == 0) {
            me.onViewDiscussion();
            me.onViewRef();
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
                'gridStore_User2_' + String(rec.get('APP_NO')) + '_' + '004',
              );
              if (!storeCreate) {
                storeCreate = Ext.create('Ext.data.Store', {
                  storeId:
                    'gridStore_User2_' +
                    String(rec.get('APP_NO') + '_' + '004'),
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
        EABUS_NO: '004',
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
              'gridStore_User2_' + String(record.get('APP_NO')) + '_' + '004',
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
                  { dirty: false },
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

    const store = me.getViewModel().getStore('tagStore_Ref');
    store.load({
      params: {
        EA_EXE_ID: me.rEaExeId ? me.rEaExeId : '',
        EABUS_NO: '004',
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
        EABUS_NO: '004',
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
              'gridStore_User2_' + String(record.get('APP_NO')) + '_' + '004',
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
        EABUS_NO: '004',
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

  onViewTAT402: function () {
    var me = this;

    const store = me.getViewModel().getStore('gridStoreTAT402');
    store.load({
      params: {
        FACTORY_CODE: gFactoryCode,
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
        EABUS_NO: '004',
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
    record.EABUS_NO = '004';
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

  onItemsTAT401: function (form) {
    var me = this;

    const record = form.getValues();
    record.FACTORY_CODE = gFactoryCode;
    record.EABUS_NO = '004';
    record.GBN_CODE = 1;
    record.STATUS_GBN = '0';
    record.STATUS_GBN_NAME = '신청전';
    record.EMP_CODE = gUserId;
    record.DEPT_CODE = gDeptCode;
    record.LEVEL_NAME = gLevelName;
    record.PLANT_CODE = gPlantCode;

    record.BANK_NAME = form.findField('BANK_CODE').getDisplayValue();

    record.OPMAN_CODE = gUserId;
    record.IUD = 'IU';

    return record;
  },

  onItemsTEA131Update2: function (form) {
    var me = this;

    const record = form.getValues();
    record.EABUS_NO = '004';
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

  onItemsTEA131Update3: function (form) {
    var me = this;

    const record = form.getValues();
    record.EABUS_NO = '004';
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
    record.EABUS_NO = '004';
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
    record.EABUS_NO = '004';
    record.STATUS_GBN = '0';
    record.STATUS_GBN_NAME = '신청전';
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
      EABUS_NO: '004',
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
      STAGE_NAME: '지출결의',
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
        EABUS_NO: '004',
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
        STAGE_NAME: '지출결의',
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
        EABUS_NO: '004',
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
        EABUS_NO: '004',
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
        STAGE_NAME: '지출결의',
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

        DECIDE_FLAG: record.get('DECIDE_FLAG'),
        DECIDE_AMT: record.get('DECIDE_AMT'),

        FIX_FLAG: record.get('FIX_FLAG'),

        OPMAN_CODE: gUserId,
        IUD: 'IU',
      });

      j = j + 1;
    });

    items.push({
      EABUS_NO: '004',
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
      EABUS_NO: '004',
      GBN_CODE: 1,
      EXE_SEQ: 0,
      ANSWER_SEQ: 0,
      ANSWER_GBN_NAME: '수정',
      ANSWER_CNT: '지출결의를 [수정] 하였습니다.',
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
      EABUS_NO: '004',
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
      EABUS_NO: '004',
      GBN_CODE: 1,
      EXE_SEQ: 1,
      ANSWER_SEQ: 0,
      ANSWER_GBN_NAME: '작성',
      ANSWER_CNT: '[지출결의 작성]',
      BASE_NAME: gBaseName,
      LEVEL_NAME: gLevelName,
      OPMAN_CODE: gUserId,
      IUD: 'I',
    };

    return items;
  },

  onItemsTAT402: function (gbnCode) {
    var me = this;

    let items = [];

    const store = me.getViewModel().getStore('gridStoreTAT402');
    store.each(function (record, idx) {
      const cpRecord = record.copy(null);

      cpRecord.data.USEDATE = Ext.util.Format.date(
        cpRecord.get('USEDATE'),
        'Ymd',
      );

      cpRecord.set('FACTORY_CODE', gFactoryCode);
      cpRecord.set(
        'PAYSEQ',
        cpRecord.get('PAYSEQ') ? cpRecord.get('PAYSEQ') : '',
      );
      cpRecord.set('SEQNO', idx + 1);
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

          DECIDE_FLAG: record.get('DECIDE_FLAG'),
          DECIDE_AMT: record.get('DECIDE_AMT'),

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
        EABUS_NO: '004',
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
    win.getController().onSetLayout('004');
    win.show();
  },

  onSearch_EA_EXE_ID: function (field) {
    var me = this;

    const win = Ext.create('Ext.window.Window', {
      title: replaceLocale('지출결의서 조회'),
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
          stateId: 'FrmEA104_gridWindowEaExeId',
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
                '/com/GroupWare/W0004/jvFrmEA104_01_Window_LIST',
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
        EABUS_NO: '004',
        GBN_CODE: me.rSelectRecord.get('GBN_CODE'),
        EXE_SEQ: me.rSelectRecord.get('EXE_SEQ'),
        USER_ID: gUserId,
      },
      callback: function (records, operation, success) {
        if (success) {
          me.getView().down('#labelText').setText('지출결의');

          if (records.length == 0) {
            me.getView().getEl().unmask();
            // me.getView().close();
            // Ext.Msg.alert(
            //   replaceLocale(TITLE_INFO),
            //   replaceLocale('해당 문서에 권한이 없습니다.') +
            //     '<br>' +
            //     replaceLocale('다시 시도해 주세요.')
            // );

            if (me.getView().down('#onApprove')) {
              me.getView().down('#onApprove').setHidden(true);
            }
            if (me.getView().down('#onReturn')) {
              me.getView().down('#onReturn').setHidden(true);
            }
            if (me.getView().down('#onDecide')) {
              me.getView().down('#onDecide').setHidden(true);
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
                if (
                  record.get('DECIDE_FLAG') == '1' &&
                  (Number(record.get('DECIDE_AMT')) == 0 ||
                    Number(record.get('DECIDE_AMT')) >=
                      Number(me.rRecord.get('PAYAMT')))
                ) {
                  me.getView()
                    .down('#onApprove')
                    .setText(
                      Ext.util.Format.trim(record.get('MULDEC_FLAG')) == '3'
                        ? '협의'
                        : '확인',
                    );
                  me.getView().down('#onReturn').setHidden(true);
                  me.getView().down('#onDecide').setHidden(false);
                } else {
                  me.getView()
                    .down('#onApprove')
                    .setText(
                      Ext.util.Format.trim(record.get('MULDEC_FLAG')) == '3'
                        ? '협의'
                        : '확인',
                    );
                  me.getView().down('#onReturn').setHidden(true);
                }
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
        FORM_ID: 'FrmEA104',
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
      items[i].EABUS_NO = '004';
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
      EABUS_NO: '004',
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
      EABUS_NO: '004',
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
              TAT401VO: Ext.encode(me.onItemsTAT401(form)), // 메인 지출
              TAT402VO: Ext.encode(me.onItemsTAT402()), // 지출결의내역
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

    if (!me.onCheckTAT402()) {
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

          me.onCalTAT402(); // 저장하기전에 지출요구액 재계산;

          Ext.Ajax.request({
            method: 'POST',
            url:
              Ext.manifest.api_url +
              '/com/GroupWare/Cmn/jvStoreFunction_TEA131_IUD',
            params: {
              TEA131VO: Ext.encode(me.onItemsTEA131Update4(form)), // 메인기안
              TEA133VO: Ext.encode(me.onItemsTEA133Update()), // 수정댓글
              TAT401VO: Ext.encode(me.onItemsTAT401(form)), // 메인 지출
              TAT402VO: Ext.encode(me.onItemsTAT402()), // 지출결의내역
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
      'FrmEA104',
      replaceLocale('지출결의서 작성'),
      'W0004',
      'W0137',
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

  onKeyUpCustomer: function (field, event) {
    var me = this;

    if (event.getKey() == event.ENTER) {
      me.onSearchCustomer(field);
    }
  },

  onSearchCustomer: function (field) {
    var me = this;

    const win = Ext.create('iPlusERP.view.common.window.AddCustomer');
    win.getController().pCtrl = me;
    win.getController().pLocation = field;
    win.getController().onSetSearchName(field.getValue());
    win.show();
  },

  onSetSingleCustomer: function (field, pRecord) {
    var me = this;

    const form = field.up('form').getForm();

    form.findField('CUSTOMER_CODE').setValue(pRecord.get('CUSTOMER_CODE'));
    form.findField('CUSTOMER_NAME').setValue(pRecord.get('CUSTOMER_NAME'));
    form.findField('CUSTOMER_NAME').setCodeValue(pRecord.get('CUSTOMER_CODE'));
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

  onAddTAT402: function (btn) {
    var me = this;

    me.getViewModel().getStore('emptyStoreTAT402').removeAll();

    const win = Ext.create('Ext.window.Window', {
      title: replaceLocale('세부항목 선택'),
      width: '60%',
      height: '70%',
      layout: {
        type: 'vbox',
        align: 'stretch',
      },
      bodyPadding: 5,
      items: [
        {
          xtype: 'tabpanel',
          flex: 1.5,
          minHeight: 300,
          tbar: [
            {
              xtype: 'fieldset',
              flex: 1,
              title: replaceLocale('상세검색'),
              collapsible: true,
              layout: {
                type: 'hbox',
                align: 'stretch',
              },
              defaults: {
                anchor: '100%',
                flex: 1,
                margin: '0 5 0 0',
                fieldDefaults: {
                  labelSeparator: '',
                },
              },
              items: [
                {
                  xtype: 'fieldcontainer',
                  items: [
                    {
                      xtype: 'fieldcontainer',
                      layout: 'hbox',
                      defaults: {
                        margin: '0 5 0 0',
                      },
                      items: [
                        {
                          xtype: 'textfield',
                          itemId: 'tf_ACDNAME',
                          fieldLabel: replaceLocale('계정과목'),
                          enableKeyEvents: true,
                          listeners: {
                            keyup: function (field, event) {
                              if (event.getKey() == event.ENTER) {
                                me.onViewAct(win);
                              }
                            },
                          },
                        },
                      ],
                    },
                    {
                      xtype: 'fieldcontainer',
                      fieldLabel: replaceLocale('세부항목'),
                      layout: 'hbox',
                      defaults: {
                        margin: '0 5 0 0',
                      },
                      items: [
                        {
                          xtype: 'textfield',
                          itemId: 'tf_NAME',
                          enableKeyEvents: true,
                          listeners: {
                            keyup: function (field, event) {
                              if (event.getKey() == event.ENTER) {
                                me.onViewAct(win);
                              }
                            },
                          },
                        },
                        {
                          xtype: 'checkboxfield',
                          itemId: 'cbFlag',
                          boxLabel: replaceLocale('권한계정만 표시'),
                          checked: false,
                          listeners: {
                            change: function () {
                              me.onViewAct(win);
                            },
                          },
                        },
                      ],
                    },
                  ],
                },
                {
                  xtype: 'fieldcontainer',
                  items: [
                    {
                      xtype: 'fieldcontainer',
                      layout: 'hbox',
                      defaults: {
                        margin: '0 5 0 0',
                      },
                      items: [
                        {
                          xtype: 'textfield',
                          itemId: 'tf_WORDSEARCH',
                          fieldLabel: replaceLocale('단어검색'),
                          enableKeyEvents: true,
                          listeners: {
                            keyup: function (field, event) {
                              if (event.getKey() == event.ENTER) {
                                me.onViewAct(win);
                              }
                            },
                          },
                        },
                      ],
                    },
                  ],
                },
              ],
            },
          ],
          items: [
            {
              xtype: 'grid',
              itemId: 'gridBudget1',
              title: replaceLocale('세부항목'),
              store: Ext.create('Ext.data.Store', {
                autoLoad: true,
                fields: [
                  { name: 'BUDGET_USE_CHECK', type: 'bool' },
                  { name: 'BUDGET_CTRL_CHECK', type: 'bool' },
                  { name: 'BUDGET_TOSS_CHECK', type: 'bool' },
                  { name: 'CUST_MAND_CHECK', type: 'bool' },
                ],
                proxy: {
                  type: 'ajax',
                  url:
                    Ext.manifest.api_url +
                    '/com/GroupWare/W0004/jvFrmEA104_10_Window_LIST',
                  extraParams: {
                    ACDNAME: '',
                    WORDSEARCH: '',
                    NAME: '',
                    CHECK_FLAG: '0',
                    SEARCH_GUBUN: '01',
                    EMPLOYEE_NO: gUserId,
                  },
                  reader: {
                    type: 'json',
                    rootProperty: 'data',
                  },
                },
              }),
              listeners: {
                cellclick: function (
                  view,
                  td,
                  cellIndex,
                  record,
                  tr,
                  rowIndex,
                  e,
                  eOpts,
                ) {
                  const dataIndex = view.getGridColumns()[cellIndex].dataIndex;
                  if (dataIndex == 'ACT_CODE') {
                    me.onSet_ACT_CODE(record);
                  }
                },
              },
              columns: [
                {
                  text: replaceLocale('계정과목명'),
                  align: 'center',
                  width: 130,
                  dataIndex: 'GROUP_ACT_NAME',
                },
                {
                  text: replaceLocale('세부항목코드'),
                  align: 'center',
                  dataIndex: 'ACT_CODE',
                  renderer: function (value, meta, record) {
                    meta.tdCls = 'fontImpotantCls';
                    return value;
                  },
                },
                {
                  text: '세부항목명',
                  width: 300,
                  dataIndex: 'ACT_NAME',
                },
                {
                  xtype: 'checkcolumn',
                  text: '관리<br>여부',
                  width: 50,
                  dataIndex: 'BUDGET_USE_CHECK',
                  disabled: true,
                },
                {
                  xtype: 'checkcolumn',
                  text: '통제<br>여부',
                  width: 50,
                  align: 'center',
                  dataIndex: 'BUDGET_CTRL_CHECK',
                  disabled: true,
                },
                {
                  xtype: 'checkcolumn',
                  text: '이월<br>여부',
                  width: 50,
                  dataIndex: 'BUDGET_TOSS_CHECK',
                  disabled: true,
                },
                {
                  xtype: 'checkcolumn',
                  text: '거래처<br>필수',
                  width: 60,
                  dataIndex: 'CUST_MAND_CHECK',
                  disabled: true,
                },
                {
                  text: '지출결의계정설명',
                  flex: 1,
                  dataIndex: 'ACT_DESC',
                },
              ],
            },
            {
              xtype: 'grid',
              itemId: 'gridBudget2',
              title: replaceLocale('최근 세부항목'),
              store: Ext.create('Ext.data.Store', {
                autoLoad: true,
                fields: [
                  { name: 'BUDGET_USE_CHECK', type: 'bool' },
                  { name: 'BUDGET_CTRL_CHECK', type: 'bool' },
                  { name: 'BUDGET_TOSS_CHECK', type: 'bool' },
                  { name: 'CUST_MAND_CHECK', type: 'bool' },
                ],
                proxy: {
                  type: 'ajax',
                  url:
                    Ext.manifest.api_url +
                    '/com/GroupWare/W0004/jvFrmEA104_10_Window_LIST',
                  extraParams: {
                    ACDNAME: '',
                    WORDSEARCH: '',
                    NAME: '',
                    CHECK_FLAG: '0',
                    SEARCH_GUBUN: '02',
                    EMPLOYEE_NO: gUserId,
                  },
                  reader: {
                    type: 'json',
                    rootProperty: 'data',
                  },
                },
              }),
              listeners: {
                cellclick: function (
                  view,
                  td,
                  cellIndex,
                  record,
                  tr,
                  rowIndex,
                  e,
                  eOpts,
                ) {
                  const dataIndex = view.getGridColumns()[cellIndex].dataIndex;
                  if (dataIndex == 'ACT_CODE') {
                    me.onSet_ACT_CODE(record);
                  }
                },
              },
              columns: [
                {
                  text: replaceLocale('계정과목명'),
                  align: 'center',
                  dataIndex: 'GROUP_ACT_NAME',
                },
                {
                  text: replaceLocale('세부항목코드'),
                  align: 'center',
                  dataIndex: 'ACT_CODE',
                  renderer: function (value, meta, record) {
                    meta.tdCls = 'fontImpotantCls';
                    return value;
                  },
                },
                {
                  text: '세부항목명',
                  width: 300,
                  dataIndex: 'ACT_NAME',
                },
                {
                  xtype: 'checkcolumn',
                  text: '관리<br>여부',
                  width: 50,
                  dataIndex: 'BUDGET_USE_CHECK',
                  disabled: true,
                },
                {
                  xtype: 'checkcolumn',
                  text: '통제<br>여부',
                  width: 50,
                  align: 'center',
                  dataIndex: 'BUDGET_CTRL_CHECK',
                  disabled: true,
                },
                {
                  xtype: 'checkcolumn',
                  text: '이월<br>여부',
                  width: 50,
                  dataIndex: 'BUDGET_TOSS_CHECK',
                  disabled: true,
                },
                {
                  xtype: 'checkcolumn',
                  text: '거래처<br>필수',
                  width: 60,
                  dataIndex: 'CUST_MAND_CHECK',
                  disabled: true,
                },
                {
                  text: '지출결의계정설명',
                  flex: 1,
                  dataIndex: 'ACT_DESC',
                },
              ],
            },
          ],
        },
        {
          layout: { type: 'vbox', align: 'center', pack: 'center' },
          style: 'border-bottom:1px solid #eee;',
          bodyPadding: '5 0',
          items: [
            {
              xtype: 'component',
              html: '<i class="fa fa-angle-double-down fa-2x" aria-hidden="true"></i>',
              cls: 'cpArrowCls',
            },
          ],
        },
        {
          xtype: 'grid',
          title: replaceLocale('선택한 세부항목'),
          flex: 1,
          minHeight: 200,
          store: me.getViewModel().getStore('emptyStoreTAT402'),
          columns: [
            {
              xtype: 'checkcolumn',
              text: '삭제',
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
                  store.remove(record);
                },
              },
            },
            {
              text: '세부항목코드',
              align: 'center',
              dataIndex: 'ACT_CODE',
            },
            {
              text: '세부항목명',
              width: 300,
              dataIndex: 'ACT_NAME',
            },
            {
              xtype: 'checkcolumn',
              text: '관리<br>여부',
              width: 50,
              dataIndex: 'BUDGET_USE_CHECK',
              disabled: true,
            },
            {
              xtype: 'checkcolumn',
              text: '통제<br>여부',
              width: 50,
              align: 'center',
              dataIndex: 'BUDGET_CTRL_CHECK',
              disabled: true,
            },
            {
              xtype: 'checkcolumn',
              text: '이월<br>여부',
              width: 50,
              dataIndex: 'BUDGET_TOSS_CHECK',
              disabled: true,
            },
            {
              xtype: 'checkcolumn',
              text: '거래처<br>필수',
              width: 60,
              dataIndex: 'CUST_MAND_CHECK',
              disabled: true,
            },
            {
              text: '지출결의계정설명',
              flex: 1,
              dataIndex: 'ACT_DESC',
            },
          ],
        },
      ],
      buttons: [
        {
          xtype: 'button',
          text: replaceLocale('적용'),
          ui: 'default-small',
          listeners: {
            click: function (btn) {
              me.onSetTAT402(win);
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
    });
    win.show();
  },

  onSet_ACT_CODE: function (pRecord) {
    var me = this;

    const store = me.getViewModel().getStore('emptyStoreTAT402');

    store.add(pRecord.copy(null));
  },

  onViewAct: function (win) {
    var me = this;

    const tabPanel = win.down('tabpanel');
    var tabIndex = tabPanel.items.indexOf(tabPanel.getActiveTab());

    let store = null;
    let searchGbn = '01';
    if (tabIndex == 0) {
      searchGbn = '01';
      store = win.down('#gridBudget1').getStore();
    } else if (tabIndex == 1) {
      searchGbn = '02';
      store = win.down('#gridBudget2').getStore();
    }

    store.load({
      params: {
        ACDNAME: win.down('#tf_ACDNAME').getValue(),
        WORDSEARCH: win.down('#tf_WORDSEARCH').getValue(),
        NAME: win.down('#tf_NAME').getValue(),
        CHECK_FLAG: win.down('#cbFlag').getValue() ? '1' : '0',
        SEARCH_GUBUN: searchGbn,
        EMPLOYEE_NO: gUserId,
      },
      callback: function (records, op, success) {
        if (success) {
        }
      },
    });
  },

  onSetTAT402: function (win) {
    var me = this;

    const store = me.getViewModel().getStore('emptyStoreTAT402');

    let items = [];
    store.each(function (record, index) {
      let itemRecord = {
        USEDATE: Ext.util.Format.date(getServerDateSync(), 'Ymd'),
        GROUP_ACT_NAME: record.get('GROUP_ACT_NAME'),
        ACT_CODE: record.get('ACT_CODE'),
        ACT_NAME: record.get('ACT_NAME'),
        ACT_DESC: record.get('ACT_DESC'),
        USE_TARGET_FLAG: record.get('USE_TARGET_FLAG'),
        AMOUNT: 0,
        JUKYO: '',
        CURRENCY_CODE: '',
        FOR_AMOUNT: 0,
        CURRENCY_RATE: 0,
        COPORATE_CARD_FLAG: '',
        USE_EMP_CODE: gUserId,
        USE_EMP_NAME: gBaseName,
        USE_DEPT_CODE: gDeptCode,
        USE_DEPT_NAME: gDeptName,
        PLANT_CODE: gPlantCode,
        PLANT_NAME: gPlantName,
        AC_SYSTEM_FLAG: '',
        PJT_NO: '',
        CUSTOMER_CODE: '',
        CUSTOMER_NAME: '',
        USE_TARGET: '',
        BUSINESS_NO: '',
        ATTR_CD: '',
        ATTR_CD_NAME: '',
        EV_CODE: '',
        EV_NAME: '',
        JEONJA_YN: '',
        FR_DT: '',
        CT_AM: '',
        COP_CUSTOMER_CODE: '',
        CUST_MAND_FLAG: record.get('CUST_MAND_FLAG'),
        COL_SEQ: record.get('COL_SEQ'),
      };
      items.push(itemRecord);
    });

    const storeTAT402 = me.getViewModel().getStore('gridStoreTAT402');
    storeTAT402.add(items);

    win.close();
  },

  onRenderer_CURRENCY_CODE: function (value, meta, record) {
    var me = this;

    const store = this.getViewModel().getStore('cboStore_CURRENCY');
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

  onRenderer_PLANT_CODE: function (value, meta, record) {
    var me = this;

    const store = this.getViewModel().getStore('cboStore_PLANT');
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

  onSearch_ACT_NAME: function (field) {
    var me = this;

    const win = Ext.create('Ext.window.Window', {
      title: replaceLocale('세부항목 선택'),
      width: '30%',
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
          store: Ext.create('Ext.data.Store', {
            autoLoad: true,
            proxy: {
              type: 'ajax',
              url:
                Ext.manifest.api_url +
                '/com/GroupWare/W0004/jvFrmEA104_10_Window_LIST',
              extraParams: {
                SEARCH_GUBUN: '03',
                EMPLOYEE_NO: gUserId,
              },
              reader: {
                type: 'json',
                rootProperty: 'data',
              },
            },
          }),
          listeners: {
            cellclick: function (
              view,
              td,
              cellIndex,
              record,
              tr,
              rowIndex,
              e,
              eOpts,
            ) {
              const dataIndex = view.getGridColumns()[cellIndex].dataIndex;
              if (dataIndex == 'ACCT_CD') {
                me.onSetACCT_CD(record);
                win.close();
              }
            },
          },
          tbar: [
            {
              xtype: 'fieldcontainer',
              fieldLabel: replaceLocale('통합검색'),
              flex: 1,
              layout: {
                type: 'hbox',
                align: 'stretch',
              },
              items: [
                {
                  xtype: 'textfield',
                  itemId: 'searchField',
                  emptyText: replaceLocale('코드, 코드명 검색'),
                  inputType: 'search',
                  flex: 1,
                  checkChangeBuffer: 300,
                  margin: '0 5 0 0',
                  enableKeyEvents: true,
                  listeners: {
                    keyup: function (field, event) {
                      if (event.getKey() == event.ENTER) {
                        const grid = field.up('grid');
                        const store = grid.getStore();
                        me.onFilterStore_ACCT(win, store);
                      }
                    },
                  },
                },
                {
                  xtype: 'button',
                  text: replaceLocale('조회'),
                  iconCls: 'x-fas fa-search',
                  ui: 'default-small',
                  margin: '0 5 0 0',
                  listeners: {
                    click: function (btn) {
                      const grid = btn.up('grid');
                      const store = grid.getStore();
                      me.onFilterStore_ACCT(win, store);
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
              text: replaceLocale('계정과목'),
              align: 'center',
              dataIndex: 'GROUP_ACCT_NM',
            },
            {
              text: replaceLocale('세부항목코드'),
              dataIndex: 'ACCT_CD',
              align: 'center',
              renderer: function (value, meta, record) {
                meta.tdCls = 'fontImpotantCls';

                var searchString = win.down('#searchField').getValue();
                if (searchString.length > 0) {
                  return me.strMarkRedPlus(searchString, value);
                }

                return value;
              },
            },
            {
              text: replaceLocale('세부항목명'),
              flex: 1,
              dataIndex: 'ACCT_NM',
              renderer: function (value, meta, record) {
                var searchString = win.down('#searchField').getValue();
                if (searchString.length > 0) {
                  return me.strMarkRedPlus(searchString, value);
                }
                return value;
              },
            },
          ],
        },
      ],
    });
    win.show();
  },

  onSetACCT_CD: function (pRecord) {
    var me = this;

    const grid = me.getView().down('#gridTAT402');
    const record = grid.getSelection()[0];

    record.set('GROUP_ACT_NAME', pRecord.get('GROUP_ACCT_NM'));
    record.set('ACT_CODE', pRecord.get('ACCT_CD'));
    record.set('ACT_NAME', pRecord.get('ACCT_NM'));
    record.set('COL_SEQ', pRecord.get('COL_SEQ'));
    record.set('ACT_DESC', pRecord.get('ACCT_DESC'));
  },

  onFilterStore_ACCT: function (win, store) {
    var me = this;

    store.clearFilter();
    var searchValue = win.down('#searchField').getValue();
    if (!!searchValue) {
      var filters = [
        new Ext.util.Filter({
          filterFn: function (item) {
            return (
              item
                .get('ACCT_CD')
                .toLowerCase()
                .indexOf(searchValue.toLowerCase()) > -1 ||
              item
                .get('ACCT_NM')
                .toLowerCase()
                .indexOf(searchValue.toLowerCase()) > -1
            );
          },
        }),
      ];
      store.filter(filters);
    }
  },

  strMarkRedPlus: function (search, subject) {
    return subject.replace(
      new RegExp('(' + search + ')', 'gi'),
      "<span style='color:red;'><b>$1</b></span>",
    );
  },

  onBeforeEdit_TAT402: function () {
    var me = this;

    if (
      me.rRecord &&
      (me.rRecord.get('STATUS_GBN') == '2' ||
        me.rRecord.get('STATUS_GBN') == '3')
    ) {
      return false;
    }
  },

  onEdit_TAT402: function (editor, context) {
    var me = this;

    if (context.field == 'FOR_AMOUNT' || context.field == 'CURRENCY_RATE') {
      me.onCalForAmt(context);
    }

    if (
      context.field == 'AMOUNT' ||
      context.field == 'CURRENCY_CODE' ||
      context.field == 'CURRENCY_RATE' ||
      context.field == 'FOR_AMOUNT'
    ) {
      me.onCalTAT402();
    }
  },

  onCalTAT402: function () {
    var me = this;

    let calAmt = 0;
    let calAmt2 = 0;
    let calAmtFor = 0;
    const store = me.getViewModel().getStore('gridStoreTAT402');
    store.each(function (record) {
      if (!record.get('DELETE')) {
        calAmt += record.get('AMOUNT');
        calAmtFor += record.get('FOR_AMOUNT');

        if (!record.get('COPORATE_CARD_FLAG')) {
          calAmt2 += record.get('AMOUNT');
        }
      }
    });

    const form = me.getView().down('#formMain').getForm();
    form.findField('PAYAMT').setValue(calAmt);
    form.findField('PAYAMT_COPORATE').setValue(calAmt2);
    form.findField('PAYAMT_FOR').setValue(calAmtFor);
  },

  onCalForAmt: function (context) {
    var me = this;

    const record = context.record;
    // record.set('FOR_AMOUNT', record.get('CURRENCY_RATE') > 0 ? record.get('AMOUNT') / record.get('CURRENCY_RATE') : 0);
    // record.set('AMOUNT', record.get('CURRENCY_RATE') > 0 ? record.get('FOR_AMOUNT') * record.get('CURRENCY_RATE') : 0);
    record.set(
      'AMOUNT',
      record.get('CURRENCY_RATE') > 0
        ? Math.round(record.get('FOR_AMOUNT') * record.get('CURRENCY_RATE'))
        : 0,
    );
  },

  onBeforeCheckChange_COPORATE_CARD_FLAG: function () {
    var me = this;

    if (me.rRecord.get('TWF_DATE')) {
      return false;
    }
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

    var tempWin = window.open('', 'viewerForm_FrmEA104');

    var form = document.getElementById('viewerForm_FrmEA104');
    form.action = Ext.manifest.reportUrl + 'GW/disbursement2.jsp';
    form.target = 'viewerForm_FrmEA104';
    form.method = 'POST';
    form.EA_EXE_ID.value = me.rRecord.get('EA_EXE_ID');
    form.EABUS_NO.value = me.rRecord.get('EABUS_NO');
    form.GBN_CODE.value = me.rRecord.get('GBN_CODE');
    form.EMPLOYEE_NO.value = gUserId;
    form.submit();
  },

  onCopy_Pay: function (view, rowIndex, colIndex, item, e, record, row) {
    var me = this;

    const store = view.getStore();

    const cpRecord = record.copy(null);
    cpRecord.set('PAYSEQ', false);

    store.insert(rowIndex + 1, cpRecord);
  },

  onSearch_USE_EMP_NAME: function (field) {
    var me = this;

    const win = Ext.create('iPlusERP.view.common.window.AddUsers');
    win.getController().pCtrl = me;
    win.getController().pLocation = field.up('grid');
    win.getController().pSingleFlag = true; // 단일여부
    win.getController().pOverapFlag = false; // 중복여부

    win.show();
  },

  onSetSingleUser: function (pGrid, pRecord) {
    var me = this;

    const record = pGrid.getSelection()[0];
    record.set('USE_EMP_CODE', pRecord.get('EMPLOYEE_NO'));
    record.set('USE_EMP_NAME', pRecord.get('BASE_NAME'));
    record.set('USE_DEPT_CODE', pRecord.get('DEPARTMENT_CODE'));
    record.set('USE_DEPT_NAME', pRecord.get('DEPARTMENT_NAME'));
    record.set('PLANT_CODE', pRecord.get('PLANT_CODE'));
    record.set('PLANT_NAME', pRecord.get('PLANT_NAME'));
  },

  onSearch_USE_DEPT_NAME: function (field) {
    var me = this;

    const win = Ext.create('iPlusERP.view.common.window.AddDept');
    win.getController().pCtrl = me;
    win.getController().pLocation = field.up('grid');
    win.getController().pSingleFlag = true; // 단일여부
    win.getController().pOverapFlag = false; // 중복여부

    win.show();
  },

  onSetSingleDept: function (pGrid, pRecord) {
    var me = this;

    const record = pGrid.getSelection()[0];
    record.set('USE_DEPT_CODE', pRecord.get('DEPT_CD'));
    record.set('USE_DEPT_NAME', pRecord.get('DEPT_NM'));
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
            EABUS_NO: '004',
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

  // 참조문서
  onViewConnEA: function (EA_EXE_ID) {
    var me = this;

    const store = me.getViewModel().getStore('gridStoreConnEA');
    store.load({
      params: {
        EA_EXE_ID: me.rEaExeId ? me.rEaExeId : '',
        EABUS_NO: '004',
        EMPLOYEE_NO: gUserId,
      },
      callback: function (records, operation, success) {
        if (success) {
        }
      },
    });
  },

  onConnEaAdd: function () {
    var me = this;

    if (!me.rRecord) {
      Ext.Msg.alert(
        replaceLocale(TITLE_INFO),
        replaceLocale(MESSAGE_CONN_EA_VALIDATION),
      );
      return;
    }

    const win = Ext.create('iPlusERP.view.common.window.AddConnEA');
    win.getController().pCtrl = me;
    win.show();
  },

  onConnEaDelete: function () {
    var me = this;

    var grid = me.getView().down('#gridConnEA');
    var store = grid.getStore();

    let items = [];
    let isThere = false;
    store.each(function (record) {
      if (record.get('DELETE')) {
        isThere = true;
        record.set('EABUS_NO', me.rRecord.get('EABUS_NO'));
        record.set('EA_EXE_ID', me.rRecord.get('EA_EXE_ID'));
        record.set('OPMAN_CODE', gUserId);
        record.set('IUD', 'D');
        items.push(record.data);
      }
    });

    if (!isThere) {
      Ext.Msg.alert(
        replaceLocale('알림'),
        replaceLocale('삭제할 관련문서를 선택하세요.'),
      );
      return;
    }

    Ext.MessageBox.show({
      title: replaceLocale(TITLE_INFO),
      msg: replaceLocale('선택한 관련문서를 삭제하시겠습니까?'),
      buttons: Ext.Msg.YESNO,
      icon: Ext.MessageBox.INFO,
      fn: function (btn) {
        if (btn == 'yes') {
          me.getView().getEl().mask(replaceLocale('데이터 처리중..'));

          Ext.Ajax.request({
            method: 'POST',
            url:
              Ext.manifest.api_url +
              '/com/GroupWare/Cmn/jvStoreFunction_TEA131D_IUD',
            params: {
              data: Ext.encode(items),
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

              Ext.Msg.alert(
                replaceLocale('알림'),
                replaceLocale('관련문서를 삭제했습니다.'),
              );
              me.onViewConnEA(); // 관련문서
            },
            failure: function () {
              me.getView().getEl().unmask();
            },
          });
        }
      },
    });
  },

  onSetSingConnEA: function (pRecord) {
    var me = this;

    var grid = me.getView().down('#gridConnEA');
    var Store = grid.getStore();

    let items = [];

    const findRecord = Store.findRecord(
      'EA_EXE_ID',
      pRecord.get('EA_EXE_ID'),
      0,
      false,
      false,
      true,
    );
    if (findRecord || me.rRecord.get('EA_EXE_ID') == pRecord.get('EA_EXE_ID')) {
      Ext.Msg.alert(
        replaceLocale('알림'),
        replaceLocale('등록할 수 없는 문서입니다.'),
      );
      return;
    }

    const cpRecord = pRecord.copy(null);
    cpRecord.set('CONN_EABUS_NO', pRecord.get('EABUS_NO').trim());
    cpRecord.set('CONN_EA_EXE_ID', pRecord.get('EA_EXE_ID').trim());
    cpRecord.set('EABUS_NO', '004');
    cpRecord.set('EA_EXE_ID', me.rRecord.get('EA_EXE_ID').trim());
    cpRecord.set('VIEW_SEQ', 0);
    cpRecord.set('OPMAN_CODE', gUserId);
    cpRecord.set('IUD', 'IU');

    items.push(cpRecord.data);

    me.getView().getEl().mask(replaceLocale('데이터 처리중..'));

    Ext.Ajax.request({
      method: 'POST',
      url:
        Ext.manifest.api_url + '/com/GroupWare/Cmn/jvStoreFunction_TEA131D_IUD',
      params: {
        data: Ext.encode(items),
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

        Ext.Msg.alert(
          replaceLocale('알림'),
          replaceLocale('관련문서를 등록했습니다.'),
        );
        me.onViewConnEA(); // 관련문서
      },
      failure: function () {
        me.getView().getEl().unmask();
      },
    });
  },

  // 팝업창 조회
  onViewAppOpen: function (view, rowIndex, colIndex, item, e, record, row) {
    var me = this;

    me.rSelectRecord = record;

    view.setSelection(record);

    let win;
    try {
      if (me.rSelectRecord.get('EABUS_NO') == '001') {
        win = Ext.create('iPlusERP.view.GW.WGW000.FrmEA101Window');
      } else if (me.rSelectRecord.get('EABUS_NO') == '008') {
        win = Ext.create('iPlusERP.view.GW.WGW000.FrmEA108Window');
      } else if (me.rSelectRecord.get('EABUS_NO') == '004') {
        win = Ext.create('iPlusERP.view.GW.WGW000.FrmEA104Window');
      } else if (me.rSelectRecord.get('EABUS_NO') == '031') {
        win = Ext.create('iPlusERP.view.GW.WGW000.FrmEA131Window');
      } else if (me.rSelectRecord.get('EABUS_NO') == '005') {
        win = Ext.create('iPlusERP.view.GW.WGW000.FrmEA105Window');
      }

      win.on('close', function () {
        me.onView();
      });

      win.show();

      win.getController().onSet_EA_EXE_ID2(record);
    } catch (e) {
      Ext.Msg.alert(
        replaceLocale(TITLE_INFO),
        replaceLocale('서비스 준비중..'),
      );
    }
  },
});
