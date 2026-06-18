/***************************************************************************
 * 프로그램명 : 기준정보 > 전자결재관리 > 결재업무 설정
 * 파  일  명 : FrmST103Controller
 * 작  성  자 : 김유진
 * 작  성  일 : 2023.08.09
 ** 테  이  블 : TEA107,TEA107D,TIN114,TIN122
 * 참조 테이블: TCO101
 *
 * 설      명 : 결재업무 설정 Controller
 ***************************************************************************/
Ext.define('iPlusERP.view.CO.WCO300.FrmST103Controller', {
  extend: 'Ext.app.ViewController',
  alias: 'controller.FrmST103',

  rSelectRecord: false, // 선택된 레코드

  init: function () {
    this.control({
      FrmST103: {
        boxready: 'onBoxReady',
      },
      'FrmST103 #gridFrmST103_01': {
        select: 'onSelect',
      },
      'FrmST103 #gridFrmST103_02': {
        beforeedit: 'onBeforeEdit',
      },
    });
  },

  onBoxReady: function () {
    var me = this;

    // 결재업무 grid 조회
    me.onView();
  },

  onSelect: function (grid, record, index, eOpts) {
    var me = this;

    me.rSelectRecord = record;

    if (me.rSelectRecord.get('EABUS_NO')) {
      // 담당자 설정 grid 조회
      me.onViewST103_02();
    }
  },

  // 결재업무 grid 조회
  onView: function () {
    var me = this;

    var grid = me.getView().down('#gridFrmST103_01');
    var store = me.getViewModel().getStore('storeFrmST103_01');

    store.load({
      params: {
        EMPLOYEE_NO: gUserId,
      },
      callback: function (records, op, success) {
        if (success) {
          if (records.length == 0) {
            me.rSelectRecord = false;
            // 담당자 설정 grid 조회
            me.onViewST103_02();
            return;
          }

          const findRecord = store.findRecord(
            'EABUS_NO',
            me.rSelectRecord ? me.rSelectRecord.get('EABUS_NO') : '',
            0,
            false,
            false,
            true
          );
          me.rSelectRecord = findRecord ? findRecord : store.getAt(0);

          grid.setSelection(me.rSelectRecord);
          grid.getView().focusRow(me.rSelectRecord, true);
        }
      },
    });
  },

  // 담당자 설정 grid 조회
  onViewST103_02: function () {
    var me = this;

    var grid = me.getView().down('#gridFrmST103_02');
    const store = me.getViewModel().getStore('storeFrmST103_02');

    store.load({
      params: {
        EABUS_NO: me.rSelectRecord ? me.rSelectRecord.get('EABUS_NO') : '',
        LINE_SEQ: me.rSelectRecord ? me.rSelectRecord.get('LINE_SEQ') : 0,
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

  // 담당자 추가(1)
  onAddManager: function (btn) {
    var me = this;

    const win = Ext.create('iPlusERP.view.common.window.AddUsers');

    win.getController().pCtrl = me;
    win.getController().pLocation = btn.up('grid');
    win.getController().pSingleFlag = false; // 단일여부
    win.getController().pOverapFlag = false; // 중복여부

    win.show();
    win.setTitle(btn.text);
  },
  // 담당자 추가(2)
  onSetMultiUser: function (grid, pStore) {
    var me = this;

    const store = grid.getStore();

    let items = [];
    pStore.each(function (record) {
      const findRecord = store.findRecord(
        'EMPLOYEE_NO',
        record.get('EMPLOYEE_NO').trim(),
        0,
        false,
        false,
        true
      );

      if (!findRecord) {
        const cpRecord = record.copy(null);
        cpRecord.set('EXE_SEQ', 0);
        cpRecord.set('MULDEC_FLAG', '2');
        cpRecord.set('DECIDE_FLAG', '0');
        cpRecord.set('DECIDE_AMT', 0);

        items.push(cpRecord);
      }
    });

    store.add(items);
  },

  // 담당자 설정 grid 저장
  onReg: function () {
    var me = this;

    // 담당자 설정 grid 유효성 검사
    if (!me.onCheckST103_02()) {
      return;
    }

    // 담당자 설정 grid 저장 기능
    me.onSyncFrmST103_02();
  },

  // 담당자 설정 grid 유효성 검사
  onCheckST103_02: function () {
    var me = this;

    let isThere = true;

    const grid = me.getView().down('#gridFrmST103_02');
    const store = me.getViewModel().getStore('storeFrmST103_02');
    var modifiedRecords = store.getModifiedRecords(); //수정여부 확인
    var removedRecords = store.getRemovedRecords(); //삭제여부 확인

    if (modifiedRecords.length == 0 && removedRecords.length == 0) {
      Ext.Msg.alert(
        replaceLocale(TITLE_INFO),
        replaceLocale(MESSAGE_CHECK_STORE)
      );
      return;
    }

    var j = 0;
    for (var i = 0; i < store.getCount(); i++) {
      var record = store.getAt(i);

      if (!record.get('MULDEC_FLAG')) {
        // 구분이 빈 값일 경우
        onCellEditFocusAlert(i, 'CODE_NAME', grid); // 공통(JS) =>  그리드 값 유효성 체크 알림
        return;
      }

      if (store.getCount() == 1 && !isThere) {
        Ext.Msg.alert('알림', '담당자는 최소 1명이상이어야 합니다.');
        return;
      }

      if (record.get('DELETE')) {
        j = j + 1;
        if (store.getCount() == j) {
          Ext.Msg.alert('알림', '담당자는 최소 1명이상이어야 합니다.');
          return;
        }
      }
    }

    return isThere;
  },

  // 담당자 설정 grid 저장 기능
  onSyncFrmST103_02: function () {
    var me = this;

    var grid = me.getView().down('#gridFrmST103_02');
    var store = me.getViewModel().getStore('storeFrmST103_02');

    for (var i = 0; i < store.getCount(); i++) {
      const record = store.getAt(i);

      if (record.dirty) {
        record.set('EABUS_NO', me.rSelectRecord.get('EABUS_NO'));
        record.set('LINE_SEQ', me.rSelectRecord.get('LINE_SEQ'));
        record.set('GBN_CODE', me.rSelectRecord.get('GBN_CODE'));

        record.set('OPMAN_CODE', gUserId);
        record.set('IUD', record.get('DELETE') ? 'D' : 'IU');
      }
    }

    store.sync({
      success: function () {},
      callback: function () {
        me.onView();
      },
    });
  },

  // 담당자 삭제
  onDeleteManager: function (btn) {
    var me = this;

    let isThere = false;
    let delItems = [];
    let items = [];
    var j = 0;

    const store = me.getViewModel().getStore('storeFrmST103_02');

    if (store.getCount() == 1 && isThere) {
      Ext.Msg.alert('알림', '담당자는 최소 1명이상이어야 합니다.');
      return;
    }

    for (var i = 0; i < store.getCount(); i++) {
      var rec = store.getAt(i);

      if (rec.get('DELETE')) {
        j = j + 1;

        if (store.getCount() == j) {
          Ext.Msg.alert('알림', '담당자는 최소 1명이상이어야 합니다.');
          return;
        }
      }
    }

    store.each(function (record) {
      if (record.get('DELETE')) {
        isThere = true;
        record.set('EABUS_NO', me.rSelectRecord.get('EABUS_NO'));
        record.set('LINE_SEQ', me.rSelectRecord.get('LINE_SEQ'));
        record.set('GBN_CODE', me.rSelectRecord.get('GBN_CODE'));

        record.set('OPMAN_CODE', gUserId);
        record.set('IUD', 'D');

        delItems.push(record);
        items.push(record.data);
      }
    });

    if (!isThere) {
      Ext.Msg.alert(TITLE_INFO, MESSAGE_SELECT_COUNT_GRID); // 공통JS => 대상 선택 알림
      return;
    }

    Ext.MessageBox.show({
      title: replaceLocale(TITLE_INFO),
      msg: replaceLocale(MESSAGE_DELETE_GRID),
      buttons: Ext.Msg.YESNO,
      icon: Ext.MessageBox.INFO,
      fn: function (mag) {
        if (mag == 'yes') {
          store.remove(delItems);

          store.sync({
            success: function (response, response2) {
              me.getView().getEl().unmask();
              showToast(TITLE_INFO, MESSAGE_DELETE);
            },
            failure: function () {
              me.getView().getEl().unmask();
            },
          });
        }
      },
    });
  },

  // 구분 (code_name으로 출력)
  onRenderer_MULDEC_FLAG: function (value, meta, record) {
    var me = this;

    if (value == '4') {
      return '합의';
    } else if (value == '2') {
      return '참조';
    }
  },

  onBeforeEdit: function (editor, context) {
    var me = this;

    if (me.rSelectRecord.get('EABUS_NO') == '031') {
      return false;
    }

    return true;
  },
});
