Ext.define('iPlusERP.view.common.window.CalendarCustomFormController', {
  extend: 'Ext.app.ViewController',
  alias: 'controller.CalendarCustomForm',

  defaultStartTime: [9, 0],
  defaultEndTime: [10, 0],

  init: function () {
    this.control({
      CalendarCustomForm: {
        boxready: 'onBoxReady',
      },
      'CalendarCustomForm #gridFrmBP109_01': {
        beforeedit: 'onBeforeEdit_gridFrmBP109_01',
      },
    });
  },

  onBoxReady: function () {
    var me = this;

    this.onApplyValues();
    this.checkFields();
  },

  onApplyValues: function () {
    var me = this;

    const form = me.getView().down('form').getForm();
    form.setValues(me.consumeEventData());

    me.onViewShare();
  },

  // 공유 일정 > 공유자 조회
  onViewShare: function () {
    var me = this;

    var data = me.consumeEventData();
    var empNo = data.empNo;
    var colSql = data.colSeq;
    var regDate = data.regDate;

    var store = this.getViewModel().getStore('storeCalenderShare');
    store.load({
      params: {
        EMPLOYEE_NO: empNo,
        REG_DATE: regDate,
        COL_SEQ: colSql,
      },
      callback: function (records, operation, success) {
        if (success) {
        }
      },
    });
  },

  consumeEventData: function () {
    var me = this,
      D = Ext.Date,
      view = me.getView().view,
      event = me.getView().getEvent(),
      start = event.getStartDate(),
      end = event.getEndDate(),
      allDay = event.getAllDay(),
      // Don't take into account the view TZ for allday events
      startDate = allDay ? D.utcToLocal(start) : view.utcToLocal(start),
      endDate = allDay ? D.utcToLocal(end) : view.utcToLocal(end),
      ignoreTimes = allDay || startDate.getTime() === endDate.getTime(),
      data = {
        calendarId: event.getCalendarId(),
        title: event.getTitle(),
        description: event.getDescription(),
        allDay: allDay,
        startDate: startDate,
        endDate: endDate,
        baseName: event.getBaseName(),
        regDate: event.data.regDate,
        colSeq: event.data.colSeq,
        empNo: event.data.empNo,
        deptNo: event.data.deptNo,
      },
      editable;

    if (!ignoreTimes) {
      data.startTime = startDate;
      data.endTime = endDate;
    }

    if (allDay) {
      data.endDate = D.subtract(endDate, D.DAY, 1);
    }

    var vDate = getServerDateSync();
    vDate.setHours(vDate.getHours() + 1);

    if (
      Ext.Date.format(getServerDateSync(), 'Ymd') ==
      Ext.Date.format(start, 'Ymd')
    ) {
      me.setDefaultTime(data, 'startTime', [
        Ext.Date.format(getServerDateSync(), 'G'),
        0,
      ]);
      me.setDefaultTime(data, 'endTime', [vDate.getHours(), 0]);
    } else {
      me.setDefaultTime(data, 'startTime', me.defaultStartTime);
      me.setDefaultTime(data, 'endTime', me.defaultEndTime);
    }

    // me.setDefaultTime(data, 'startTime', me.defaultStartTime);
    // me.setDefaultTime(data, 'endTime', me.defaultEndTime);

    me.onSetButton(data);

    if (!data.calendarId) {
      editable = view.getEditableCalendars();

      if (editable.length) {
        data.calendarId = editable[0].id;
      }
    }

    return data;
  },

  // 작성자가 아닐 경우 => 저장, 삭제 버튼 숨김, 변경불가
  onSetButton: function (data) {
    var me = this;

    if (data.empNo.trim() != gUserId) {
      me.getView().down('#delBtn').setHidden(true);
      me.getView().down('#applyBtn').setHidden(true);

      me.getView().down('#businessContact').setHidden(true);
      me.getView().down('#reapplySharing').setHidden(true);
      me.getView().down('#addEmployees').setHidden(true);
      me.getView().down('#btnDelete').setHidden(true);

      var fields = me.getView().down('form').getForm().getFields().items;
      Ext.each(fields, function (field) {
        // field.readOnlyCls = 'fieldReadOnlyCls';
        field.setReadOnly(true);
      });

      me.getView()
        .down('#gridFrmBP109_01')
        .down('[dataIndex=DELETE]')
        .setVisible(false);
    }

    if (data.calendarId == '03') {
      me.getView().setWidth('65%');
      me.getView().down('#gridFrmBP109_01').setHidden(false);
    }

    me.getView().center();
  },

  produceEventData: function (values) {
    var me = this;

    var D = Ext.Date,
      startTime = values.startTime,
      endTime = values.endTime,
      startDate = values.startDate,
      endDate = values.endDate,
      sYear = startDate.getFullYear(),
      sMonth = startDate.getMonth(),
      sDate = startDate.getDate(),
      eYear = endDate.getFullYear(),
      eMonth = endDate.getMonth(),
      eDate = endDate.getDate();

    if (values.allDay) {
      startDate = new Date(sYear, sMonth, sDate);
      // 종료일은 익일 00:00으로 저장한다.
      endDate = D.add(new Date(eYear, eMonth, eDate), D.DAY, 1);
      delete values.startTime;
      delete values.endTime;
    } else {
      startDate = new Date(
        sYear,
        sMonth,
        sDate,
        startTime.getHours(),
        startTime.getMinutes(),
      );
      endDate = new Date(
        eYear,
        eMonth,
        eDate,
        endTime.getHours(),
        endTime.getMinutes(),
      );

      values.startTime = Ext.util.Format.date(startTime, 'Hi');
      values.endTime = Ext.util.Format.date(endTime, 'Hi');
    }

    values.startDate = startDate;
    values.endDate = endDate;

    return values;
  },

  checkFields: function () {
    var me = this;

    var checked = me.getView().down('#allDay').checked;
    me.getView().down('#startTime').setDisabled(checked);
    me.getView().down('#endTime').setDisabled(checked);
  },

  onAllDayChange: function () {
    var me = this;

    me.checkFields();
  },

  setDefaultTime: function (data, key, time) {
    if (!data[key]) {
      data[key] = new Date(2010, 0, 1, time[0], time[1]);
    }
  },

  // 일정관리 저장 기능
  onApply: function () {
    var me = this;

    const form = me.getView().down('#formMain').getForm();

    if (!form.isValid()) {
      Ext.Msg.alert(TITLE_INFO, MESSAGE_FIELD_VALIDATION);
      return;
    }

    me.getView().getEl().mask(replaceLocale('데이터 처리중..'));

    Ext.Ajax.request({
      method: 'POST',
      url:
        Ext.manifest.api_url +
        '/com/GroupWare/Cmn/jvStoreFunction_Calendar_IUD',
      params: {
        TCO741VO: Ext.encode(me.onItemsTCO741(form)),
        TCO741_03VO: Ext.encode(me.onItemsTCO741_03()),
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
        me.getView().view.getStore().reload();
        me.getView().close();
      },
      failure: function () {
        me.getView().getEl().unmask();
      },
    });
  },

  // 일정관리 저장_(1)
  onItemsTCO741: function (form) {
    var me = this;

    var values = form.getFieldValues();
    values.allDay = form.findField('allDay').checked;
    values.OPMAN_CODE = gUserId;
    values.IUD = 'IU';

    values = this.produceEventData(values);

    return values;
  },
  // 일정관리 저장_(2)
  onItemsTCO741_03: function () {
    var me = this;

    let items = [];

    const store = me.getViewModel().getStore('storeCalenderShare');

    for (var i = 0; i < store.getCount(); i++) {
      var record = store.getAt(i);

      if (record.dirty) {
        record.set('OPMAN_CODE', gUserId);
        record.set('IUD', 'IU');
        items.push(record.data);
      }
    }

    return items;
  },

  onConfirmSCh: function (grid, rowIndex, colIndex) {
    var me = this;

    Ext.MessageBox.show({
      title: replaceLocale(TITLE_INFO),
      msg: replaceLocale('공유일정 체크 확인 할까요?'),
      buttons: Ext.Msg.YESNO,
      icon: Ext.MessageBox.INFO,
      fn: function (btn) {
        if (btn == 'yes') {
          const store = grid.getStore();
          const record = store.getAt(rowIndex);

          record.set('SHARE_VIEW_GUBUN_CODE', '1', { dirty: false });
          record.set('SHARE_VIEW_GUBUN', '확인', { dirty: false });
          record.set('OPMAN_CODE', gUserId);
          record.set('IUD', 'IU');

          store.sync({
            success: function (response, response2) {
              showToast(TITLE_INFO, MESSAGE_REG);
            },
          });
        }
      },
    });
  },

  onRejectSCh: function (grid, rowIndex, colIndex) {
    var me = this;

    Ext.MessageBox.show({
      title: replaceLocale(TITLE_INFO),
      msg: replaceLocale(
        '해당 공유일정을 보류할까요?<br>공유일정을 보류할 경우 일정에 표시 되지 않습니다.',
      ),
      buttons: Ext.Msg.YESNO,
      icon: Ext.MessageBox.INFO,
      fn: function (btn) {
        if (btn == 'yes') {
          Ext.MessageBox.prompt(
            replaceLocale('알림'),
            replaceLocale('보류 사유를 입력하세요.'),
            function (btn, text) {
              if (btn == 'ok') {
                if (text == '') {
                  Ext.Msg.alert(
                    replaceLocale('알림'),
                    replaceLocale('보류 사유를 입력하세요.'),
                  );
                  return;
                }

                const store = grid.getStore();
                const record = store.getAt(rowIndex);

                record.set('SHARE_VIEW_GUBUN_CODE', '3', { dirty: false });
                record.set('SHARE_VIEW_GUBUN', '보류', { dirty: false });
                record.set('BIGO', text, { dirty: false });
                record.set('OPMAN_CODE', gUserId);
                record.set('IUD', 'IU');

                store.sync({
                  success: function (response, response2) {
                    showToast(TITLE_INFO, MESSAGE_REG);
                  },
                });
              }
            },
            this,
          );
        }
      },
    });
  },

  // 일정관리 삭제 메세지 박스
  onDelete: function () {
    var me = this;

    const form = me.getView().down('#formMain').getForm();

    Ext.MessageBox.show({
      title: replaceLocale(TITLE_INFO),
      msg: replaceLocale('해당 일정을 삭제할까요?'),
      buttons: Ext.Msg.YESNO,
      icon: Ext.MessageBox.INFO,
      fn: function (btn) {
        if (btn == 'yes') {
          me.onTCO741_DELETE(form);
        }
      },
    });
  },

  // 일정관리 삭제 기능
  onTCO741_DELETE: function (form) {
    var me = this;

    me.getView().getEl().mask(replaceLocale('데이터 처리중..'));

    Ext.Ajax.request({
      method: 'POST',
      url:
        Ext.manifest.api_url +
        '/com/GroupWare/Cmn/jvStoreFunction_Calendar_IUD',
      params: {
        TCO741VO: Ext.encode(me.onItemsTCO741Del(form)),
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
        me.getView().view.getStore().reload();
        me.getView().close();
      },
      failure: function () {
        me.getView().getEl().unmask();
      },
    });
  },

  // 일정관리 삭제_(1)
  onItemsTCO741Del: function (form) {
    var me = this;

    var values = form.getFieldValues();
    values.IUD = 'D';

    return values;
  },

  // 삭제버튼 => 수정시에만 나타나도록 함
  onRenderDelButton: function (btn) {
    var me = this;

    if (me.getView().dropButtonFlag) {
      btn.setHidden(false);
    }
  },

  // 일정구분 > 공유 일정일 경우만 그리드(gridFrmBP109_01)를 보여줌
  onSelect_calendarId: function (combo, newValue) {
    var me = this;

    var data = me.consumeEventData();
    var empNo = data.empNo;

    var grid = me.getView().down('#gridFrmBP109_01');
    const win = me.getView();

    if (combo.getValue() == '03') {
      if (empNo.trim() != gUserId) {
        if (data.shareViewFlag == '0') {
          //shareViewFlag??
          win.setWidth('30%');
          grid.setHidden(true);
        } else {
          win.setWidth('65%');
          grid.setHidden(false);
        }
      } else {
        win.setWidth('65%');
        grid.setHidden(false);
      }
    } else {
      win.setWidth('30%');
      grid.setHidden(true);
    }

    win.center();
  },

  // 공유일정 > 공유자 그리드 > 업무 연락 버튼
  onMoveFrmEA108: function (btn) {
    var me = this;
    var grid = me.getView().down('#gridFrmBP109_01');
    var store = grid.getStore();

    var sm = grid.getSelectionModel().getSelection()[0];

    if (store.getCount() == 0) {
      showToast('알림', '공유자 내역이 없습니다.');
      return;
    }

    // if (!sm) {
    // 	Ext.Msg.alert('알림', '임직원을 선택하세요.');
    // 	return
    // }
    me.onMoveView(sm, 'FrmEA108', '업무연락 작성');
  },

  // 공유일정 > 공유자 그리드 > 업무 연락 버튼(1)
  onMoveView: function (record, tId, tTitle) {
    var me = this;
    var win = me.getView();

    var tree = Ext.ComponentQuery.query('Tree')[0];
    var store = tree.getStore();

    var node = store.findRecord('id', 'W0004'); // 업무연락 작성으로
    if (node) {
      node.expand(false, function (aoChildren) {
        win.close();
        tree
          .getSelectionModel()
          .select(store.findRecord('viewType', 'FrmEA108'));

        iPlusERP
          .getApplication()
          .getController('Root')
          .onCallTreeDoublClick(store.findRecord('viewType', 'FrmEA104'));

        //me.getView('FrmEA108').down('#tf_EA_EXE_ID').setValue(record.get('PAYNO').trim());
        //Ext.getCmp('FrmEA108').fireEvent('onFlyView', record.get('REGEMP').trim());
      });
    }
  },

  // 공유일정 > 공유자 그리드 > 임직원 추가 버튼 클릭시
  onAddEmployees: function (btn) {
    var me = this;

    var form = me.getView().down('#formMain').getForm();
    values = form.getFieldValues();

    if (values.empNo.trim() != gUserId) {
      showToast(
        replaceLocale('알림'),
        replaceLocale('작성자만이 공유자를 추가할 수 있습니다.'),
      );
      return;
    }

    const win = Ext.create('iPlusERP.view.common.window.AddUsers');
    win.getController().pCtrl = me;
    win.getController().pLocation = btn.up('grid');
    win.getController().pSingleFlag = false; // 단일여부
    win.getController().pOverapFlag = false; // 중복여부

    win.show();
  },
  // 공유일정 > 공유자 그리드 > 임직원 추가 버튼(1)
  onSetSingleUser: function (grid, pRecord) {
    var me = this;

    var values = me.consumeEventData();
    if (values.empNo.trim() == pRecord.get('EMPLOYEE_NO')) {
      Ext.Msg.alert(
        replaceLocale('알림'),
        replaceLocale('자신은 공유자로 추가할 수 없습니다.'),
      );
      return;
    }

    const store = grid.getStore();

    const findRecord = store.findRecord(
      'EMPLOYEE_NO',
      pRecord.get('EMPLOYEE_NO'),
      0,
      false,
      false,
      true,
    );
    if (!findRecord) {
      const cpRecord = pRecord.copy(null);
      cpRecord.set('SHARE_VIEW_GUBUN', '대기중', { dirty: false });
      cpRecord.set('BIGO', '', { dirty: false });
      cpRecord.set('OPMAN_CODE', gUserId);
      cpRecord.set('IUD', 'IU');

      store.add(cpRecord);
    }
  },

  onSetMultiUser: function (grid, pStore) {
    var me = this;

    const store = grid.getStore();

    let items = [];
    let isThere = false;
    pStore.each(function (record) {
      const findRecord = store.findRecord(
        'EMPLOYEE_NO',
        record.get('EMPLOYEE_NO').trim(),
        0,
        false,
        false,
        true,
      );

      if (!findRecord) {
        const cpRecord = record.copy(null);
        if (gUserId != cpRecord.get('EMPLOYEE_NO')) {
          cpRecord.set('SHARE_VIEW_GUBUN', '대기중', { dirty: false });
          cpRecord.set('BIGO', '', { dirty: false });
          cpRecord.set('OPMAN_CODE', gUserId);
          cpRecord.set('IUD', 'IU');

          items.push(cpRecord);
        } else {
          isThere = true;
        }
      }
    });

    store.add(items);

    if (isThere) {
      showToast(
        replaceLocale(TITLE_INFO),
        replaceLocale('자신 또는 중복인 경우 자동으로 제외됩니다.'),
      );
    }
  },

  onBeforeEdit_gridFrmBP109_01: function (editor, context, eOpts) {
    var me = this;

    if (context.record.get('REGMAN_CODE') != gUserId) {
      return false;
    }
  },

  onClose: function (win) {
    var me = this;

    if (me.getView().closeEventFlag) {
      var eastPanel = Ext.ComponentQuery.query('EastPanel')[0];
      eastPanel.getController().onView();
    }
  },
});
