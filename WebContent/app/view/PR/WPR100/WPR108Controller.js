/***************************************************************************
 * 프로그램명 : 생산관리 > 기초정보 > 공정절차등록
 * 파  일  명 : WPR108Controller
 * 작  성  자 : 김유진
 * 작  성  일 : 2023.08.08
 * 테  이  블 :
 * 참조 테이블:
 * 수정 내역  :
 *
 * 설      명 : 공정그룹등록 controller
 ***************************************************************************/
Ext.define('iPlusERP.controller.PR.WPR100.WPR108Controller', {
  extend: 'Ext.app.ViewController',

  alias: 'controller.WPR108',

  rSelect: 0,
  rSelect2: 0,
  rRecord: false,
  rRecord2: false,

  init: function () {
    this.control({
      WPR108_VW: {
        boxready: 'onBoxReady',
      },
      'WPR108_VW button': {
        click: this.onBtnClick,
      },
      'WPR108_VW #grid_02': {
        select: this.onSelect,
      },
      'WPR108_VW #grid_04': {
        select: this.onSelect,
      },
      'WPR108_VW #grid_03': {
        drop: this.onDrop,
      },
      'WPR108_VW #grid_03 checkcolumn': {
        checkchange: this.oncheckchange,
      },
      'WPR108_VW grid': {
        celldblclick: this.oncelldblclick,
      },
      'WPR108_VW filefield': {
        change: this.onImageChange,
      },
      'WPR108_VW #cbo_UseFlag': {
        change: this.onView,
      },
    });
    //onSetCommonCombo(this, 'cboStore_UseFlag', '122'); // 사용구분

    this.onSetCombo_WorkCenter(); // 공정그룹
  },

  onBoxReady: function () {
    var me = this;
  },
  onRenderer_WorkCenter: function (value, meta, record) {
    var me = this;

    var store = this.getViewModel().getStore('cboStore_WorkCenter');
    if (value) {
      var record = store.findRecord('WORKCENTER_CODE', value);
      if (record) {
        return record.get('WORKCENTER_NAME');
      }
    }
  },

  onSetCombo_WorkCenter: function () {
    var me = this;

    var store = this.getViewModel().getStore('cboStore_WorkCenter');
    store.load({
      params: {
        FACTORY_CODE: gFactoryCode,
      },
      callback: function (records, op, success) {
        if (success) {
          me.onViewWPR108_01();
          me.onView_02();
          me.onView_03();
        }
      },
    });
  },

  onBtn_Add01: function (btn) {
    var me = this;

    var grid = btn.up('grid');
    var store = grid.getStore();

    var record = {
      FACTORY_CODE: gFactoryCode,
      WORK_CODE: '',
      WORK_NAME: '',
      WORK_NAME_ABBR: '',
      DELETE_FLAG: false,
    };

    store.add(record);

    onCellEditFocus2(store.getCount() - 1, 'WORK_NAME', grid);
  },

  onBtn_Add02: function (btn) {
    var me = this;

    var grid = btn.up('grid');
    var store = grid.getStore();

    var record = {
      FACTORY_CODE: gFactoryCode,
      WORKORDER_CODE: '',
      WORKORDER_NAME: '',
      IUD: 'IU',
      OPMAN_CODE: gUserId,
    };

    store.add(record);

    onCellEditFocus2(store.getCount() - 1, 1, grid);
  },

  onBtn_Add03: function (btn) {
    var me = this;

    var win;
    if (!win) {
      win = Ext.create('iPlusERP.view.CO.WCO500.WCO501_WIN01');
      win.getController().pCtrl = me;
      win.getController().pLocation = btn.up('grid');
      win.getController().pParam1 = '';
      win.getController().pParam2 = '';
      win.getController().onView();
    }
    win.show();
  },

  onBtn_Add04: function (btn) {
    var me = this;

    var win;
    if (!win) {
      win = Ext.create('iPlusERP.view.common.window.AddMaterial');
      win.getController().pCtrl = me;
      win.getController().pLocation = btn.up('grid');
      win.getController().pOverapFlag = false;
      win.getController().pParam1 = '';
      win.getController().pParam2 = '';
      win.getController().pParam3 = '';
    }
    win.show();
    win.getController().onView();
  },

  onSetMultiMaterial: function (grid, pStore) {
    var me = this;

    var store = grid.getStore();

    var records = [];
    for (var i = 0; i < pStore.getCount(); i++) {
      var record = pStore.getAt(i);

      record.set('FACTORY_CODE', gFactoryCode);
      record.set('WORKORDER_CODE', me.rRecord2.get('WORKORDER_CODE'));
      record.set('OPMAN_CODE', gUserId);
      record.set('IUD', 'IU');

      records.push(record.copy(null));
    }

    store.add(records);
    store.sync({
      success: function () {
        Ext.Msg.alert('알림', '품목이 설정 되었습니다.');
        me.onView_03();
      },
    });
  },

  onSet_WORK: function (grid, pStore) {
    var me = this;

    var store = grid.getStore();

    var records = [];
    pStore.each(function (record, index) {
      record.set('WORKORDER_CODE', me.rRecord.get('WORKORDER_CODE'));
      record.set('WORKORDER_SEQ', 0);
      record.set('WORK_SEQ', 0);
      record.set('LAST_FLAG', false);
      record.set('OUTORDER_FLAG', false);
      record.set('INSPECT_FLAG', false);
      record.set('PROD_RATIO', 0);
      records.push(record);
    });
    store.add(records);
  },

  onSelect: function (rowModel, record, index, eOpts) {
    var me = this;

    var grid = rowModel.view.grid;

    if (grid.itemId == 'grid_02') {
      me.rRecord = record;
      me.rSelect = index;

      if (me.rRecord.get('WORKORDER_CODE').trim() == '') {
        me.getView().down('#btn_Add03').setDisabled(true);
      } else {
        me.getView().down('#btn_Add03').setDisabled(false);
      }
      me.onViewDetail();
    } else if (grid.itemId == 'grid_04') {
      me.rRecord2 = record;
      me.rSelect2 = index;

      if (me.rRecord2.get('WORKORDER_CODE').trim() == '') {
        me.getView().down('#btn_Add04').setDisabled(true);
      } else {
        me.getView().down('#btn_Add04').setDisabled(false);
      }
      me.onViewDetail2();
    }
  },

  onView: function () {
    var me = this;

    var tabpanel = me.getView().down('#tabpanel_Main');

    if (tabpanel.getActiveTab().getItemId() == 'tabpanel_01') {
      me.onViewWPR108_01(); // tab_공정코드 등록 조회
    } else if (tabpanel.getActiveTab().getItemId() == 'tabpanel_02') {
      me.onView_02();
    } else if (tabpanel.getActiveTab().getItemId() == 'tabpanel_03') {
      me.onView_03();
    }
  },

  onViewWPR108_01: function () {
    var me = this;

    var grid = me.getView().down('#gridWPR108_01');
    var store = me.getViewModel().getStore('storeWPR108_01');
    grid.store.sorters.clear();

    store.load({
      params: {
        FACTORY_CODE: gFactoryCode,
        USE_FLAG: me.getView().down('#cbo_UseFlag').getValue()
          ? me.getView().down('#cbo_UseFlag').getValue()
          : '',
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

  onView_02: function () {
    var me = this;

    var grid = this.getView().down('#grid_02');
    var store = me.getViewModel().getStore('gridStore_02');
    store.load({
      params: {
        FACTORY_CODE: gFactoryCode,
      },
      callback: function (records, op, success) {
        if (success) {
          if (records.length == 0) {
            me.getViewModel().getStore('gridStore_03').removeAll();
            return;
          }

          var record = store.findRecord(
            'WORKORDER_CODE',
            me.rRecord ? me.rRecord.get('WORKORDER_CODE') : ''
          );
          if (record) {
            me.rSelect = store.indexOf(record);
          } else {
            me.rSelect = 0;
          }

          grid.getView().refresh();
          //                    grid.view.bufferedRenderer.scrollTo(me.rSelect, false);
          // grid.getView().focusRow(me.rSelect);
          grid.getSelectionModel().select(me.rSelect);
        }
      },
    });
  },

  onView_03: function () {
    var me = this;

    var grid = this.getView().down('#grid_04');
    var store = me.getViewModel().getStore('gridStore_04');
    store.load({
      params: {
        FACTORY_CODE: gFactoryCode,
      },
      callback: function (records, op, success) {
        if (success) {
          if (records.length == 0) {
            me.getViewModel().getStore('gridStore_05').removeAll();
            return;
          }

          var record = store.findRecord(
            'WORKORDER_CODE',
            me.rRecord2 ? me.rRecord2.get('WORKORDER_CODE') : ''
          );
          if (record) {
            me.rSelect2 = store.indexOf(record);
          } else {
            me.rSelect2 = 0;
          }

          grid.getView().refresh();
          //                    grid.view.bufferedRenderer.scrollTo(me.rSelect2, false);
          // grid.getView().focusRow(me.rSelect);
          grid.getSelectionModel().select(me.rSelect2);
        }
      },
    });
  },

  onViewDetail: function () {
    var me = this;

    var grid = this.getView().down('#grid_03');
    var store = this.getViewModel().getStore('gridStore_03');

    store.load({
      params: {
        FACTORY_CODE: gFactoryCode,
        WORKORDER_CODE: me.rRecord.get('WORKORDER_CODE'),
      },
      callback: function (records, operation, success) {
        if (records.length == 0) {
        }
      },
    });
  },

  onViewDetail2: function () {
    var me = this;

    var grid = this.getView().down('#grid_05');
    var store = this.getViewModel().getStore('gridStore_05');

    store.load({
      params: {
        FACTORY_CODE: gFactoryCode,
        WORKORDER_CODE: me.rRecord2.get('WORKORDER_CODE'),
      },
      callback: function (records, operation, success) {
        if (records.length == 0) {
        }
      },
    });
  },

  onReg: function () {
    var me = this;

    var tabpanel = me.getView().down('#tabpanel_Main');

    if (tabpanel.getActiveTab().getItemId() == 'tabpanel_01') {
      me.onReg_01();
    } else if (tabpanel.getActiveTab().getItemId() == 'tabpanel_02') {
      me.onReg_02();
    } else if (tabpanel.getActiveTab().getItemId() == 'tabpanel_03') {
      me.onReg_03();
    }
  },

  onReg_01: function (grid) {
    var me = this;

    var grid = me.getView().down('#gridWPR108_01');
    var store = grid.getStore();

    var modifiedRecords = store.getModifiedRecords(); //수정여부 확인
    var removedRecords = store.getRemovedRecords(); //삭제여부 확인
    if (modifiedRecords.length == 0 && removedRecords.length == 0) {
      Ext.Msg.alert('알림', '변경된 내역이 없습니다.');
      return;
    }

    for (var i = 0; i < store.getCount(); i++) {
      var rec = store.getAt(i);

      if (rec.get('WORK_NAME').trim() == '') {
        onCellEditFocus2(i, 'WORK_NAME', grid);
        return;
      }

      if (rec.dirty) {
        rec.set('EMPLOYEE_NO', gUserId);
        rec.set('IUD', 'IU');
      }
    }

    store.sync({
      success: function () {
        showToast('알림', '저장 하였습니다.');
        me.onViewWPR108_01();
      },
      callback: function () {},
    });
  },

  onReg_02: function () {
    var me = this;

    var grid = me.getView().down('#grid_02');
    var store = grid.getStore();

    var modifiedRecords = store.getModifiedRecords(); //수정여부 확인
    var removedRecords = store.getRemovedRecords(); //삭제여부 확인
    if (modifiedRecords.length == 0 && removedRecords.length == 0) {
      me.onReg_ITEM_KINDE2('1');
      return;
    }

    var checkName = '';
    for (var i = 0; i < store.getCount(); i++) {
      var record = store.getAt(i);

      if (i == 0) {
        checkName = record.get('WORKORDER_NAME').trim();
      } else {
        if (checkName == record.get('WORKORDER_NAME').trim()) {
          Ext.Msg.alert(
            '알림',
            '해당 공정유형명으로 등록된 공정유형이 있습니다.'
          );
          onCellEditFocus2(i, 'WORKORDER_NAME', grid);
          return;
        }
      }

      if (record.get('WORKORDER_NAME').trim() == '') {
        onCellEditFocus2(i, 'WORKORDER_NAME', grid);
        return;
      }

      if (record.dirty) {
        record.set('OPMAN_CODE', gUserId);
        record.set('IUD', 'IU');
      }
    }

    store.sync({
      success: function () {
        me.onReg_ITEM_KINDE2('2');
      },
      callback: function () {},
    });
  },

  onReg_ITEM_KINDE2: function (gubun) {
    var me = this;

    var isThere = false;

    var grid = me.getView().down('#grid_03');
    var store = grid.getStore();

    var modifiedRecords = store.getModifiedRecords(); //수정여부 확인
    var removedRecords = store.getRemovedRecords(); //삭제여부 확인
    if (modifiedRecords.length == 0 && removedRecords.length == 0) {
      if (gubun == '1') {
        Ext.Msg.alert('알림', '변경된 내역이 없습니다.');
      } else {
        showToast('알림', '저장하였습니다.');
        me.onView_02();
      }
      return;
    }

    for (var i = 0; i < store.getCount(); i++) {
      var record = store.getAt(i);

      if (record.get('LAST_FLAG')) {
        isThere = true;
      }

      if (!record.get('WORK_NAME')) {
        onCellEditFocus2(i, 'WORK_NAME', grid);
        return;
      }

      record.set('FACTORY_CODE', gFactoryCode);
      record.set('WORK_SEQ', i);
      record.set('OPMAN_CODE', gUserId);
      record.set('IUD', 'IU');
    }

    if (!isThere) {
      Ext.Msg.alert('알림', '최종공정을 선택하세요.');
      return;
    }

    store.sync({
      success: function () {
        showToast('알림', '저장 하였습니다.');
        me.onView_02();
      },
      callback: function () {},
    });
  },

  onDelete: function (btn) {
    var me = this;

    var tabpanel = me.getView().down('#tabpanel_Main');

    if (tabpanel.getActiveTab().getItemId() == 'tabpanel_01') {
      me.onDelete_01();
    } else if (tabpanel.getActiveTab().getItemId() == 'tabpanel_02') {
    } else if (tabpanel.getActiveTab().getItemId() == 'tabpanel_03') {
    }
  },

  onDelete_01: function (grid) {
    var me = this;

    var isThare = false;

    var grid = me.getView().down('#gridWPR108_01');
    var store = grid.getStore();
    store.each(function (record) {
      if (record.get('DELETE')) {
        isThare = true;
      }
    });

    if (!isThare) {
      Ext.Msg.alert('알림', '삭제할 대상을 선택하세요.');
      return;
    }

    Ext.MessageBox.show({
      title: '알림',
      msg: '선택하신 공정을 삭제하시겠습니까?',
      buttons: Ext.Msg.YESNO,
      icon: Ext.MessageBox.WARNING,
      buttonText: {
        yes: '예(Y)',
        no: '아니요(N)',
      },
      fn: function (btn) {
        if (btn == 'yes') {
          store.each(function (record) {
            if (record.dirty) {
              record.set('EMPLOYEE_NO', gUserId);
              record.set('IUD', record.get('DELETE') ? 'D' : 'IU');
            }
          });

          store.sync({
            success: function () {
              showToast('알림', '미사용으로 변경 하였습니다.');
              me.onView();
            },
            callback: function () {},
          });
        }
      },
    });
  },

  onRenderer_01: function (value, meta, record) {
    var me = this;

    var store = this.getViewModel().getStore('storeCombo_01');
    if (value) {
      var record = store.findRecord('CODE_ID', value);
      if (record) {
        return record.get('CODE_NAME');
      }
    }
  },

  oncheckchange: function (checkcolumn, rowIndex, checked, eOpts) {
    var me = this;

    var grid = checkcolumn.view;
    var store = grid.getStore();

    if (checkcolumn.dataIndex == 'LAST_FLAG') {
      for (var i = 0; i < store.getCount(); i++) {
        var record = store.getAt(i);
        if (i != rowIndex) {
          record.set('LAST_FLAG', false);
        }
      }
    }
  },

  onBtnClick: function (btn) {
    var me = this;

    switch (btn.itemId) {
      case 'btn_Add01': {
        me.onBtn_Add01(btn);
        break;
      }
      case 'btn_Add02': {
        me.onBtn_Add02(btn);
        break;
      }
      case 'btn_Add03': {
        me.onBtn_Add03(btn);
        break;
      }
      case 'btn_Add04': {
        me.onBtn_Add04(btn);
        break;
      }
    }
  },

  onrendererPictuerColumn: function (value, meta, rec) {
    var me = this;

    var date = getServerDateSync();
    var dateMsec = date.getTime();

    var workImage = imageUrl + 'workImage/';
    value =
      '<img src="' +
      workImage +
      value +
      '?' +
      dateMsec +
      '"  width="60" height="60" style="cursor:pointer;" onError=this.src="resources/images/default_workImage.jpg" />';

    return value;
  },

  oncelldblclick: function (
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
    if (dataIndex == 'WORK_CODE') {
      var uploadField = me.getView().down('filefield');
      uploadField.fileInputEl.dom.click();
    }
  },

  onImageChange: function (field) {
    var me = this;

    var grid = field.up('grid');
    var sm = grid.getSelectionModel().getSelection()[0];

    var WORK_CODE = sm.get('WORK_CODE').trim();
    if (WORK_CODE == '') {
      Ext.Msg.alert('알림', '공정을 등록한 후 아이콘을 등록하세요.');
      return;
    }

    (upload = field.fileInputEl.dom), (files = upload.files);

    fileType = getFileType(files[0].name).toLowerCase();

    if (
      fileType == 'jpg' ||
      fileType == 'jpeg' ||
      fileType == 'png' ||
      fileType == 'gif' ||
      fileType == 'bmp'
    ) {
      var valueElement = field.getEl().down('input[type=file]').dom.files[0];
      var reader = new FileReader();
      reader.onload = function (e) {
        var res = e.target.result.split(',');

        me.onUpload_Image(grid, res[1], field);
      };
      reader.onerror = function (e) {
        Ext.Msg.alert('알림', '지원하지 않는 브라우져입니다.');
      };
      reader.readAsDataURL(valueElement);
    } else {
      Ext.Msg.alert('알림', '이미지 파일이 아닙니다.');
    }

    this.duringFileSelect = true;
  },

  onUpload_Image: function (grid, image, field) {
    var me = this;

    var myMask1 = new Ext.LoadMask({
      msg: '아이콘 등록중...',
      target: me.getView(),
    });

    myMask1.show();

    var sm = grid.getSelectionModel().getSelection()[0];
    var myObj = {
      WORK_CODE: sm.get('WORK_CODE').trim(),
      IMAGE: image,
      OPMAN_CODE: gUserId,
      IUD: 'IU',
    };

    Ext.Ajax.request({
      url: Ext.manifest.api_url + '/com/PR/WPR100/jvWPR101_02_IUD',
      method: 'POST',
      params: {
        data: Ext.util.JSON.encode(myObj),
      },
      success: function (response) {
        showToast('알림', '아이콘이 등록되었습니다.');
        myMask1.hide();
        field.fileInputEl.dom.value = '';
        field.inputEl.dom.value = '';
        grid.getView().refresh();
      },
      failure: function () {
        Ext.Msg.alert(
          '알림',
          '아이콘을 등록하는 중에 문제가 발생 하였습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.'
        );
      },
    });
  },

  onDrop: function (node, data, overModel, dropPosition) {
    var me = this;

    var grid = data.view;
    var store = grid.getStore();

    store.each(function (record, index) {
      record.set('WORK_SEQ', index + 1);
      record.set('OPMAN_CODE', gUserId);
      record.set('IUD', 'IU');
    });
  },

  onRemove_Item01: function (grid, rowIndex, colIndex) {
    var me = this;

    grid.getSelectionModel().select(rowIndex);

    var sm = grid.getSelectionModel().getSelection()[0];

    var store = grid.getStore();

    Ext.MessageBox.show({
      title: '알림',
      msg:
        '이 공정을 삭제하시겠습니까? <br><i class="fa fa-hand-o-right" aria-hidden="true" style="padding:10px 0 0 0;"></i>&nbsp;' +
        sm.get('WORK_NAME').trim(),
      buttons: Ext.Msg.YESNO,
      icon: Ext.MessageBox.WARNING,
      buttonText: {
        yes: '예(Y)',
        no: '아니요(N)',
      },
      fn: function (btn) {
        if (btn == 'yes') {
          sm.set('EMPLOYEE_NO', gUserId);
          sm.set('IUD', 'D');

          store.each(function (record, index) {
            if (record.dirty) {
              record.set('EMPLOYEE_NO', gUserId);
              record.set('IUD', index == rowIndex ? 'D' : 'IU');
            }
          });

          store.sync({
            success: function () {
              Ext.Msg.alert('알림', '삭제 하였습니다.');
              me.onViewWPR108_01();
            },
            callback: function () {},
          });
        }
      },
    });
  },

  onRemove_Item02: function (grid, rowIndex, colIndex) {
    var me = this;

    grid.getSelectionModel().select(rowIndex);

    var sm = grid.getSelectionModel().getSelection()[0];

    var store = grid.getStore();

    Ext.MessageBox.show({
      title: '알림',
      msg:
        '이 공정유형을 삭제하시겠습니까? <br><i class="fa fa-hand-o-right" aria-hidden="true" style="padding:10px 0 0 0;"></i>&nbsp;' +
        sm.get('WORKORDER_NAME').trim(),
      buttons: Ext.Msg.YESNO,
      icon: Ext.MessageBox.WARNING,
      buttonText: {
        yes: '예(Y)',
        no: '아니요(N)',
      },
      fn: function (btn) {
        if (btn == 'yes') {
          sm.set('OPMAN_CODE', gUserId);
          sm.set('IUD', 'D');

          store.each(function (record, index) {
            if (record.dirty) {
              record.set('OPMAN_CODE', gUserId);
              record.set('IUD', index == rowIndex ? 'D' : 'IU');
            }
          });

          store.sync({
            success: function () {
              Ext.Msg.alert('알림', '삭제 하였습니다.');
              me.onView_02();
            },
            callback: function () {},
          });
        }
      },
    });
  },

  onRemove_Item03: function (grid, rowIndex, colIndex) {
    var me = this;

    grid.getSelectionModel().select(rowIndex);

    var sm = grid.getSelectionModel().getSelection()[0];

    var store = grid.getStore();

    Ext.MessageBox.show({
      title: '알림',
      msg:
        '이 공정을 삭제하시겠습니까? <br><i class="fa fa-hand-o-right" aria-hidden="true" style="padding:10px 0 0 0;"></i>&nbsp;' +
        sm.get('WORK_NAME').trim(),
      buttons: Ext.Msg.YESNO,
      icon: Ext.MessageBox.WARNING,
      buttonText: {
        yes: '예(Y)',
        no: '아니요(N)',
      },
      fn: function (btn) {
        if (btn == 'yes') {
          sm.set('OPMAN_CODE', gUserId);
          sm.set('IUD', 'D');

          if (sm.get('LAST_FLAG') && rowIndex > 0) {
            store.getAt(rowIndex - 1).set('LAST_FLAG', true);
          }

          store.each(function (record, index) {
            record.set('WORK_SEQ', index);
            record.set('OPMAN_CODE', gUserId);
            record.set('IUD', index == rowIndex ? 'D' : 'IU');
          });

          store.sync({
            success: function () {
              Ext.Msg.alert('알림', '삭제 하였습니다.');
              me.onView_02();
            },
            callback: function () {},
          });
        }
      },
    });
  },

  onRemove_Item04: function (grid, rowIndex, colIndex) {
    var me = this;

    grid.getSelectionModel().select(rowIndex);

    var sm = grid.getSelectionModel().getSelection()[0];

    var store = grid.getStore();

    Ext.MessageBox.show({
      title: '알림',
      msg:
        '이 품목을 삭제하시겠습니까? <br><i class="fa fa-hand-o-right" aria-hidden="true" style="padding:10px 0 0 0;"></i>&nbsp;' +
        sm.get('MATERIAL_NAME').trim(),
      buttons: Ext.Msg.YESNO,
      icon: Ext.MessageBox.WARNING,
      buttonText: {
        yes: '예(Y)',
        no: '아니요(N)',
      },
      fn: function (btn) {
        if (btn == 'yes') {
          sm.set('OPMAN_CODE', gUserId);
          sm.set('IUD', 'D');

          store.each(function (record, index) {
            if (record.dirty) {
              record.set('OPMAN_CODE', gUserId);
              record.set('IUD', index == rowIndex ? 'D' : 'IU');
            }
          });

          store.sync({
            success: function () {
              Ext.Msg.alert('알림', '삭제 하였습니다.');
              me.onView_03();
            },
            callback: function () {},
          });
        }
      },
    });
  },
});
