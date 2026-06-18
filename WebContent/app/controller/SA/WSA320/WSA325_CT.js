Ext.define('iPlusERP.controller.SA.WCSA320.WSA325_CT', {
  extend: 'Ext.app.ViewController',

  alias: 'controller.WSA325_CT',

  rSelect: 0,
  rRecord: false,
  rSelectKey: false,
  rSelectSerialNo: '',
  rClickField: false,

  init: function () {
    this.control({
      WSA325_VW: {
        show: this.onShow,
      },
      'WSA325_VW menu': {
        show: this.onMenu_Show,
        click: this.onMenu_Click,
        mouseover: this.onMenu_MouseOver,
      },
      'WSA325_VW #grid_SalesMan': {
        select: this.onSelect,
      },
      'WSA325_VW #grid_Order': {
        select: this.onSelect,
      },
      'WSA325_VW #tf_Search': {
        change: this.onChange,
      },
      'WSA325_VW button': {
        click: this.onBtn_Click,
      },
      'WSA325_VW textfield': {
        keydown: this.onKeyDown,
      },
    });
  },

  onShow: function () {
    var me = this;

    me.onView();
  },

  onKeyDown: function (field, event, options) {
    var me = this;

    if (event.getKey() == event.ENTER) {
      if (field.itemId == 'tf_Search') {
        me.onView();
        return;
      }

      var btn = me.getView().down('#btn_Search');
      this.onView_SearchField(btn);
    }
  },

  onBtn_Click: function (btn) {
    var me = this;

    switch (btn.itemId) {
      case 'btn_Apply':
      case 'btn_Apply2':
      case 'btn_Apply3':
      case 'btn_Apply4': {
        me.onBtn_Menu_Click(btn); // 날짜 적용
        break;
      }
      case 'btn_Search': {
        me.onView_SearchField(btn); // 검색어로 조회
        break;
      }
      case 'btn_SearchReset': {
        me.onReset_SearchField(btn); // 검색어 초기화
        break;
      }
      case 'btn_OptionApply': {
        me.onView_OptionField(btn); // 선택사항 적용
        break;
      }
      case 'btn_OptionReset': {
        me.onReset_OptionField(btn); // 선택사항 초기화
        break;
      }
      case 'btn_OptionApply2': {
        me.onView_OptionField2(btn); // 선택사항 적용
        break;
      }
      case 'btn_OptionReset2': {
        me.onReset_OptionField2(btn); // 선택사항 초기화
        break;
      }
      case 'btn_Move_WCS441': {
        me.onBtn_Move_WCS441(btn); // C/S 접수로 이동
        break;
      }
      case 'btn_Move_WCS442': {
        me.onBtn_Move_WCS442(btn); // C/S 현장조치로 이동
        break;
      }
      case 'btn_Move_WCS502': {
        me.onBtn_Move_WCS502(btn); // Repair 접수로 이동
        break;
      }
      case 'btn_Move_WCS503': {
        me.onBtn_Move_WCS503(btn); // Repair 조치로 이동
        break;
      }
    }
  },

  onBtn_Move_WCS502: function (btn) {
    var me = this;

    if (!me.rRecord) {
      Ext.Msg.alert('알림', 'C/S이력을 선택하세요.');
      return;
    }

    if (me.rRecord.get('END_FLAG') == '2') {
      if (me.rRecord.get('REPAIR_NO') == '') {
        Ext.Msg.alert('알림', 'C/S에서 이력이 종결된 상태입니다.');
        return;
      }
    } else {
      if (me.rRecord.get('CS_STATUS') != '14') {
        Ext.Msg.alert('알림', 'C/S 접수상태이거나 현장조치중입니다.');
        return;
      }
    }

    var tabPanel = Ext.getCmp('GroupWare');

    var tree = Ext.ComponentQuery.query('Tree')[0];
    var store = tree.getStore();

    var childNode = store.findRecord('viewType', 'WCS502_VW');
    if (!childNode) {
      var xtype = onCreateTap('WCS502_VW', 'Repair 접수 등록');
      tabPanel.getActiveTab().getController().rSelectKey =
        me.rRecord.get('SERIAL_KEY');
      tabPanel.getActiveTab().getController().rSelectSerialNo =
        me.rRecord.get('SERIAL_NO');
      tabPanel.getActiveTab().getController().onView();
      return;
    }

    var parentNode = store.findRecord('id', childNode.get('MOCODE'));
    parentNode.expand(false, function (aoChildren) {
      tree.getSelectionModel().select(childNode);
      iPlusERP
        .getApplication()
        .getController('Root')
        .onCallTreeDoublClick(childNode);
      tabPanel.getActiveTab().getController().rSelectKey =
        me.rRecord.get('SERIAL_KEY');
      tabPanel.getActiveTab().getController().rSelectSerialNo =
        me.rRecord.get('SERIAL_NO');
      tabPanel.getActiveTab().getController().onView();
    });
  },

  onBtn_Move_WCS503: function (btn) {
    var me = this;

    if (!me.rRecord) {
      Ext.Msg.alert('알림', 'C/S이력을 선택하세요.');
      return;
    }

    if (me.rRecord.get('END_FLAG') == '2') {
      if (me.rRecord.get('REPAIR_NO') == '') {
        Ext.Msg.alert('알림', 'C/S에서 이력이 종결된 상태입니다.');
        return;
      }
    } else {
      if (me.rRecord.get('TOTAL_STATUS') == '14') {
        Ext.Msg.alert('알림', 'Repair 접수대기상태입니다.');
        return;
      } else {
        if (me.rRecord.get('CS_STATUS') != '14') {
          Ext.Msg.alert('알림', 'C/S 접수상태이거나 현장조치중입니다.');
          return;
        }
      }
    }

    var tabPanel = Ext.getCmp('GroupWare');

    var tree = Ext.ComponentQuery.query('Tree')[0];
    var store = tree.getStore();

    var childNode = store.findRecord('viewType', 'WCS503_VW');
    if (!childNode) {
      var xtype = onCreateTap('WCS503_VW', 'Repair 조치등록');
      tabPanel.getActiveTab().getController().rSelectKey =
        me.rRecord.get('SERIAL_KEY');
      tabPanel.getActiveTab().getController().rSelectSerialNo =
        me.rRecord.get('SERIAL_NO');
      tabPanel.getActiveTab().getController().onView();
      return;
    }

    var parentNode = store.findRecord('id', childNode.get('MOCODE'));
    parentNode.expand(false, function (aoChildren) {
      tree.getSelectionModel().select(childNode);
      iPlusERP
        .getApplication()
        .getController('Root')
        .onCallTreeDoublClick(childNode);
      tabPanel.getActiveTab().getController().rSelectKey =
        me.rRecord.get('SERIAL_KEY');
      tabPanel.getActiveTab().getController().rSelectSerialNo =
        me.rRecord.get('SERIAL_NO');
      tabPanel.getActiveTab().getController().onView();
    });
  },

  onBtn_Move_WCS441: function (btn) {
    var me = this;

    if (!me.rRecord) {
      Ext.Msg.alert('알림', 'C/S이력을 선택하세요.');
      return;
    }

    if (gPlantCode != me.rRecord.get('PLANT_CODE')) {
      Ext.Msg.alert('알림', '본인의 사업장이 아니므로 권한이 없습니다.');
      return;
    }

    var tabPanel = Ext.getCmp('GroupWare');

    var tree = Ext.ComponentQuery.query('Tree')[0];
    var store = tree.getStore();

    var childNode = store.findRecord('viewType', 'WCS441_VW');
    if (!childNode) {
      var xtype = onCreateTap('WCS441_VW', 'C/S 접수등록');
      tabPanel.getActiveTab().getController().rSelectKey =
        me.rRecord.get('SERIAL_KEY');
      tabPanel.getActiveTab().getController().rSelectSerialNo =
        me.rRecord.get('SERIAL_NO');
      tabPanel.getActiveTab().getController().onView();
      return;
    }

    var parentNode = store.findRecord('id', childNode.get('MOCODE'));
    parentNode.expand(false, function (aoChildren) {
      tree.getSelectionModel().select(childNode);
      iPlusERP
        .getApplication()
        .getController('Root')
        .onCallTreeDoublClick(childNode);
      tabPanel.getActiveTab().getController().rSelectKey =
        me.rRecord.get('SERIAL_KEY');
      tabPanel.getActiveTab().getController().rSelectSerialNo =
        me.rRecord.get('SERIAL_NO');
      tabPanel.getActiveTab().getController().onView();
    });
  },

  onBtn_Move_WCS442: function (btn) {
    var me = this;

    if (!me.rRecord) {
      Ext.Msg.alert('알림', 'C/S이력을 선택하세요.');
      return;
    }

    if (gPlantCode != me.rRecord.get('PLANT_CODE')) {
      Ext.Msg.alert('알림', '본인의 사업장이 아니므로 권한이 없습니다.');
      return;
    }

    var tabPanel = Ext.getCmp('GroupWare');

    var tree = Ext.ComponentQuery.query('Tree')[0];
    var store = tree.getStore();

    var childNode = store.findRecord('viewType', 'WCS442_VW');
    if (!childNode) {
      var xtype = onCreateTap('WCS442_VW', 'C/S 현장조치');
      tabPanel.getActiveTab().getController().rSelectKey =
        me.rRecord.get('SERIAL_KEY');
      tabPanel.getActiveTab().getController().rSelectSerialNo =
        me.rRecord.get('SERIAL_NO');
      tabPanel.getActiveTab().getController().onView();
      return;
    }

    var parentNode = store.findRecord('id', childNode.get('MOCODE'));
    parentNode.expand(false, function (aoChildren) {
      tree.getSelectionModel().select(childNode);
      iPlusERP
        .getApplication()
        .getController('Root')
        .onCallTreeDoublClick(childNode);
      tabPanel.getActiveTab().getController().rSelectKey =
        me.rRecord.get('SERIAL_KEY');
      tabPanel.getActiveTab().getController().rSelectSerialNo =
        me.rRecord.get('SERIAL_NO');
      tabPanel.getActiveTab().getController().onView();
    });
  },

  onBtn_Menu_Click: function (menu) {
    var me = this;

    var btn = menu.up('button');

    if (btn.itemId == 'btn_SearchDate01' || btn.itemId == 'btn_SearchDate04') {
      // 접수일 검색
      me.onSet_BtnText(btn, '접수일', menu);
    } else if (btn.itemId == 'btn_SearchDate02') {
      // 반출일 검색
      me.onSet_BtnText(btn, '반출일', menu);
    } else if (btn.itemId == 'btn_SearchDate03') {
      // 반입일 검색
      me.onSet_BtnText(btn, '반입일', menu);
    }
  },

  onSet_BtnText: function (btn, defaultText, menu) {
    var me = this;

    var settingDate = getServerDateSync(),
      fromDate = getServerDateSync(),
      toDate = getServerDateSync(),
      gubun = menu.gubun;

    if (gubun == '00') {
      settingText = defaultText;
      fromDate.setMonth(fromDate.getMonth() - 1);

      if (
        btn.itemId == 'btn_SearchDate02' ||
        btn.itemId == 'btn_SearchDate03'
      ) {
        fromDate = null;
        toDate = null;
      }
      me.getView()
        .down('#' + btn.dfLink + '_FromDate')
        .setValue(fromDate);
      me.getView()
        .down('#' + btn.dfLink + '_ToDate')
        .setValue(toDate);
    } else {
      if (gubun == '01') {
        fromDate.setDate(fromDate.getDate() - 1);
      } else if (gubun == '02') {
        fromDate.setDate(fromDate.getDate() - 7);
      } else if (gubun == '03') {
        fromDate.setMonth(fromDate.getMonth() - 1);
      } else if (gubun == '04') {
        fromDate.setFullYear(fromDate.getFullYear() - 1);
      } else if (gubun == '05') {
        fromDate = me
          .getView()
          .down('#' + btn.dfLink + '_FromDate')
          .getValue();
        toDate = me
          .getView()
          .down('#' + btn.dfLink + '_ToDate')
          .getValue();
        menu.ownerCt.hide();
      }

      me.getView()
        .down('#' + btn.dfLink + '_FromDate')
        .setValue(fromDate);
      me.getView()
        .down('#' + btn.dfLink + '_ToDate')
        .setValue(toDate);

      fromDate = me
        .getView()
        .down('#' + btn.dfLink + '_FromDate')
        .getValue();
      toDate = me
        .getView()
        .down('#' + btn.dfLink + '_ToDate')
        .getValue();

      settingText =
        defaultText +
        ' ' +
        Ext.util.Format.date(fromDate, 'Y/m/d') +
        '~' +
        Ext.util.Format.date(toDate, 'Y/m/d');
    }

    btn.setText(settingText);

    if (btn.itemId == 'btn_SearchDate04') {
      if (me.rRecord) {
        me.onView_TCS2();
      }
      return;
    }

    me.onView();
  },

  onView_SearchField: function (btn) {
    var me = this;

    var search1 = me.getView().down('#tf_Search2').getValue(),
      search2 = me.getView().down('#tf_SERIAL_NO').getValue(),
      search3 = me.getView().down('#tf_PRODUCT_SERIAL_NO').getValue(),
      search4 = me.getView().down('#tf_CUSTOMER_NAME').getValue(),
      search6 = me.getView().down('#tf_MATERIAL_CODE').getValue(),
      search7 = me.getView().down('#tf_MATERIAL_NAME').getValue(),
      search8 = me.getView().down('#tf_MATERIAL_SPEC').getValue();

    if (search2 || search3 || search4 || search6 || search7 || search8) {
      btn.up('button').setText('검색어 설정됨');
    } else {
      btn.up('button').setText('검색어');
    }

    var menu = btn.up('toolbar').ownerCt;
    menu.hide();

    me.getView()
      .down('#tf_Search')
      .setValue(me.getView().down('#tf_Search2').getValue());
    me.onView();
  },

  onReset_SearchField: function (btn) {
    var me = this;

    btn.up('button').setText('검색어');

    me.getView().down('#tf_Search2').setValue('');
    me.getView().down('#tf_SERIAL_NO').setValue('');
    me.getView().down('#tf_PRODUCT_SERIAL_NO').setValue('');
    me.getView().down('#tf_CUSTOMER_NAME').setValue('');
    //		me.getView().down('#tf_ORDER_NO').setValue('');
    me.getView().down('#tf_MATERIAL_CODE').setValue('');
    me.getView().down('#tf_MATERIAL_NAME').setValue('');
    me.getView().down('#tf_MATERIAL_SPEC').setValue('');
  },

  onView_OptionField: function (btn) {
    var me = this;

    var opt1 = me.getView().down('#cbf_PLANT2').getValue();

    if (opt1) {
      btn.up('button').setText('선택사항 설정됨');
    } else {
      btn.up('button').setText('선택사항');
    }

    var menu = btn.up('toolbar').ownerCt;
    menu.hide();

    me.onView();
  },

  onReset_OptionField: function (btn) {
    var me = this;

    btn.up('button').setText('선택사항');

    me.getView().down('#cbf_PLANT2').setValue(null);
  },

  onSelect: function (rowmodel, record, index, eOpts) {
    var me = this;

    if (rowmodel.view.grid.ownerGrid.itemId == 'grid_SalesMan') {
      me.rSelect = index;
      me.rRecord = record;

      me.onView_Order();
    }
  },

  onView: function () {
    var me = this;

    var grid = me.getView().down('#grid_SalesMan');
    var store = me.getViewModel().getStore('gridStore_SalesMan');

    store.load({
      params: {
        FACTORY_CODE: gFactoryCode,
        SEARCH_ITEM_NAME: me.getView().down('#tf_Search').getValue(),
        REV_DATE_TO: Ext.util.Format.date(
          me.getView().down('#df_Search01_FromDate').getValue(),
          'Ymd'
        ),
        REV_DATE_FROM: Ext.util.Format.date(
          me.getView().down('#df_Search01_ToDate').getValue(),
          'Ymd'
        ),
      },
      callback: function (records, op, success) {
        if (success) {
          if (records.length == 0) {
            return;
          }

          var record = store.findRecord(
            'EMPLOYEE_NO',
            me.rRecord ? me.rRecord.get('EMPLOYEE_NO') : false
          );
          if (record) {
            me.rSelect = store.indexOf(record);
          } else {
            me.rSelect = 0;
          }

          grid.getView().refresh();
          grid.view.bufferedRenderer.scrollTo(me.rSelect, false);
          // grid.getView().focusRow(me.rSelect);
          grid.getSelectionModel().select(me.rSelect);
        }
      },
    });
  },

  onView_Order: function () {
    var me = this;

    var grid = me.getView().down('#grid_Order');
    var store = me.getViewModel().getStore('gridStore_Order');

    store.load({
      params: {
        REV_DATE_TO: Ext.util.Format.date(
          me.getView().down('#df_Search01_FromDate').getValue(),
          'Ymd'
        ),
        REV_DATE_FROM: Ext.util.Format.date(
          me.getView().down('#df_Search01_ToDate').getValue(),
          'Ymd'
        ),
        SALES_MAN_CODE: me.rRecord.get('EMPLOYEE_NO'),
      },
      callback: function (records, op, success) {
        if (success) {
          if (records.length == 0) {
            return;
          }

          grid.getView().refresh();

          grid.getSelectionModel().select(0);
        }
      },
    });
  },

  onChange: function (field, value) {
    var me = this;

    field.getTrigger('clear')[value && value.length > 0 ? 'show' : 'hide']();
  },

  filterStore: function (field, value, store) {
    var me = this;

    store.clearFilter();
    if (!!value) {
      var filters = [
        new Ext.util.Filter({
          filterFn: function (item) {
            return (
              item.get('CS_NO').toLowerCase().indexOf(value.toLowerCase()) >
                -1 ||
              item.get('REPAIR_NO').toLowerCase().indexOf(value.toLowerCase()) >
                -1 ||
              item.get('SERIAL_NO').toLowerCase().indexOf(value.toLowerCase()) >
                -1 ||
              item
                .get('CUSTOMER_NAME')
                .toLowerCase()
                .indexOf(value.toLowerCase()) > -1 ||
              item
                .get('PRODUCT_SERIAL_NO')
                .toLowerCase()
                .indexOf(value.toLowerCase()) > -1
            );
          },
        }),
      ];
      store.filter(filters);
    }
  },

  onRenderer_SearchText: function (value, meta, record, rowIdx, colIdx) {
    var me = this;

    if (colIdx == 6) {
      meta.tdStyle = 'font-weight:bold;';
    }

    var searchString = me.getView().down('#tf_Search').getValue();

    if (searchString.length > 0) {
      return me.strMarkRedPlus(searchString, value);
    }
    return value;
  },

  strMarkRedPlus: function (search, subject) {
    return subject.replace(
      new RegExp('(' + search + ')', 'gi'),
      "<span style='color:red;'><b>$1</b></span>"
    );
  },

  onClearTriggerClick: function (field) {
    var me = this;

    field.setValue();

    me.onView();
  },

  onRenderer_Warrenty: function (value, meta, record) {
    var me = this;

    var store = this.getViewModel().getStore('cboStore_WARRENTY');
    if (value) {
      var record = store.findRecord('CODE_ID', value);
      if (record) {
        return record.get('CODE_NAME');
      }
    }
  },

  onRenderer_COST_FLAG: function (value, meta, record) {
    var me = this;

    var store = this.getViewModel().getStore('cboStore_COST');
    if (value) {
      var record = store.findRecord('CODE_ID', value);
      if (record) {
        return record.get('CODE_NAME');
      }
    }
  },

  onRenderer_SETTLE_OUT_TIME: function (value, meta, record) {
    var me = this;

    var store = this.getViewModel().getStore('cboStore_SettleTime');
    if (value) {
      var record = store.findRecord('CODE_SEQ', value);
      if (record) {
        return record.get('CODE_NAME');
      }
    }
  },

  onMenu_Show: function (menu, item) {
    var me = this;

    var btn = menu.up('button');
    if (!btn.ytype) {
      return;
    }

    me.rClickField = false;
  },

  onMenu_Click: function (menu, item) {
    var me = this;

    var btn = menu.up('button');
    if (!btn.ytype) {
      return;
    }

    if (item && item.xtype == 'textfield') {
      me.rClickField = item;
    }
  },

  onMenu_MouseOver: function (menu, item) {
    var me = this;

    var btn = menu.up('button');
    if (!btn.ytype) {
      return;
    }

    if (me.rClickField) {
      me.rClickField.focus();
      return;
    }
  },

  onView_OptionField2: function (btn) {
    var me = this;

    var opt1 = me.getView().down('#cbf_PLANT').getValue();

    if (opt1) {
      btn.up('button').setText('선택사항 설정됨');
    } else {
      btn.up('button').setText('선택사항');
    }

    var menu = btn.up('toolbar').ownerCt;
    menu.hide();

    me.onView_TCS2();
  },

  onReset_OptionField2: function (btn) {
    var me = this;

    btn.up('button').setText('선택사항');

    me.getView().down('#cbf_PLANT').setValue(null);
  },

  onOpenWindow_Grid: function (field) {
    var me = this;

    var record = field.ownerCt.context.record;

    if (field.dataIndex == 'REPAIR_END_PLAN_CHARGE_NAME') {
      var win;
      if (!win) {
        win = Ext.create('iPlusERP.view.common.window.FrmHR107_Window');
        win.getController().onSetView(me, record, '');
      }
      win.show();
    }
  },

  onSetAddrMan: function (record, cName, empCode, empName, deptCode, deptName) {
    var me = this;

    record.set('SELECT', true);

    record.set('REPAIR_END_PLAN_CHARGE_CODE', empCode);
    record.set('REPAIR_END_PLAN_CHARGE_NAME', empName);
  },

  onReg: function () {
    var me = this;

    var grid = me.getView().down('#grid_Order');
    var store = grid.getStore();

    var modifiedRecords = store.getModifiedRecords(); //수정여부 확인
    var removedRecords = store.getRemovedRecords(); //삭제여부 확인
    if (modifiedRecords.length == 0 && removedRecords.length == 0) {
      Ext.Msg.alert('알림', '변경된 내역이 없습니다.');
      return;
    }

    var isThere = false;
    for (var i = 0; i < store.getCount(); i++) {
      var rec = store.getAt(i);

      if (rec.get('SELECT')) {
        isThere = true;

        if (!rec.get('REPAIR_END_PLAN_CHARGE_NAME')) {
          onCellEditFocus2(i, 'REPAIR_END_PLAN_CHARGE_NAME', grid);
          return;
        }

        if (!rec.get('REPAIR_END_PLAN_DATE')) {
          onCellEditFocus2(i, 'REPAIR_END_PLAN_DATE', grid);
          return;
        }
      }

      if (rec.dirty) {
        rec.set('EMPLOYEE_NO', gUserId);
        rec.set('IUD', 'IU');
      }
    }

    if (!isThere) {
      Ext.Msg.alert('알림', 'Repair No를 선택하고 저장하세요.');
      return;
    }

    store.sync({
      success: function () {
        showToast('알림', '저장 하였습니다.');
        // store.reload();
      },
      callback: function () {},
    });
  },

  onEdit: function (editor, context, eOpts) {
    var me = this;

    if (context.record.dirty) {
      context.record.set('SELECT', true);
    }
  },

  onRenderer_OrderGbn: function (value) {
    var me = this;

    var store = this.getViewModel().getStore('cboStoreOrderGbn');
    if (value) {
      var record = store.findRecord('CODE_ID', value);
      if (record) {
        return record.get('CODE_NAME');
      }
    }
  },
});
