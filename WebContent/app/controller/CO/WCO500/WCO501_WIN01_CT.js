Ext.define('iPlusERP.controller.CO.WCO500.WCO501_WIN01_CT', {
  extend: 'Ext.app.ViewController',

  alias: 'controller.WCO501_WIN01_CT',

  rSelect: 0,
  rCloseFlag: '0',

  pCtrl: false, // 호출한 부모 컨트롤
  pLocation: false, // 호출한 부모에서 뿌려줄 곳
  pSingleFlag: false, // 싱글선택유무
  pOverapFlag: true, // 중복가능 true
  pParam1: false, // 파라미터1
  pParam2: false, // 파라미터2
  pParam3: false, // 파라미터3

  init: function () {
    this.control({
      WCO501_WIN01: {
        show: this.onShow,
      },
      'WCO501_WIN01 #tf_Search': {
        focus: this.onChange,
        change: this.onChange,
        keydown: this.onKeyDown,
      },
      'WCO501_WIN01 #grid_01': {
        cellkeydown: this.onCellKeyDown,
      },
      'WCO501_WIN01 grid checkcolumn': {
        beforecheckchange: 'onbeforecheckchange',
      },
      'WCO501_WIN01 button': {
        click: 'onBtnClick',
      },
    });
  },

  onShow: function () {
    var me = this;

    this.getView().down('#tf_Search').focus();
  },

  onView: function () {
    var me = this;

    var grid = me.getView().down('#grid_01');
    var store = me.getViewModel().getStore('store_01');
    store.load({
      params: {
        FACTORY_CODE: gFactoryCode,
        USE_FLAG: '0',
        GUBUN_CODE: '02', // 구분코드
        MATERIAL_CODE: me.pParam1, // 품목코드
      },
      callback: function (records, op, success) {
        if (success) {
          if (records.length == 0) {
            return;
          }

          me.getView()
            .down('#tf_Search')
            .setValue(!me.pParam3 ? '' : me.pParam3);
          grid.getSelectionModel().select(0);
        }
      },
    });
  },

  onbeforecheckchange: function (checkcolumn, rowIndex, checked, eOpts) {
    var me = this;

    var grid = checkcolumn.view;

    grid.getSelectionModel().select(rowIndex);

    if (checkcolumn.dataIndex != 'DELETE') {
      return false;
    }
  },

  onitemdblclick: function (view, record, item, index, e, eOpts) {
    var me = this;

    me.rSelect = index;

    if (me.pSingleFlag == '1') {
      me.rCloseFlag = '1';
      me.pCtrl.onSet_WORK_Single(me.pLocation, record);
      me.getView().close();
      return;
    }

    if (view.grid.itemId == 'grid_01') {
      var store = this.getViewModel().getStore('store_02');

      if (me.pOverapFlag) {
        store.add(record.copy(null));
      } else {
        if (!store.findRecord('WORK_CODE', record.get('WORK_CODE'))) {
          store.add(record);
        }
      }

      this.getView().down('#tf_Search').focus();
    } else if (view.grid.itemId == 'grid_02') {
      var store = this.getViewModel().getStore('store_02');
      store.remove(record);
    }
  },

  onBtnClick: function (btn) {
    var me = this;

    switch (btn.itemId) {
      case 'btn_Right': {
        me.onBtn_Right(btn);
        break;
      }
      case 'btn_DoubleRight': {
        me.onBtn_DoubleRight(btn);
        break;
      }
      case 'btn_Left': {
        me.onBtn_Left(btn);
        break;
      }
      case 'btn_DoubleLeft': {
        me.onBtn_DoubleLeft(btn);
        break;
      }
      case 'btn_Apply': {
        me.onBtn_Apply(btn);
        break;
      }
    }
  },

  onBtn_Apply: function (btn) {
    var me = this;

    me.rCloseFlag = '1';

    var grid = btn.up('grid');
    var store = grid.getStore();

    me.pCtrl.onSet_WORK(me.pLocation, store);
    me.getView().close();
  },

  onBtn_Right: function (btn) {
    var me = this;

    var grid = me.getView().down('#grid_01');
    var sm = grid.getSelectionModel().getSelection()[0];

    if (!sm) {
      Ext.Msg.alert('알림', '공정을 선택하세요.');
      return;
    }

    me.onitemdblclick(grid.getView(), sm);
  },

  onBtn_DoubleRight: function (btn) {
    var me = this;

    var grid = me.getView().down('#grid_01');
    var store = grid.getStore();

    var grid_02 = me.getView().down('#grid_02');
    var store_02 = grid_02.getStore();

    var records = [];
    store.each(function (record) {
      if (me.pOverapFlag) {
        records.push(record.copy(null));
      } else {
        if (!store_02.findRecord('WORK_CODE', record.get('WORK_CODE'))) {
          records.push(record);
        }
      }
    });
    store_02.add(records);
  },

  onBtn_Left: function (btn) {
    var me = this;

    var isThare = false;

    var grid = me.getView().down('#grid_02');
    var store = grid.getStore();
    var sm = grid.getSelectionModel().getSelection()[0];

    store.each(function (record) {
      if (record.get('DELETE')) {
        isThare = true;
      }
    });

    if (!isThare) {
      Ext.Msg.alert('알림', '삭제할 대상을 선택하세요.');
      return;
    }

    var records = [];
    store.each(function (record) {
      if (record.get('DELETE')) {
        record.set('DELETE', false);
        records.push(record);
      }
    });
    store.remove(records);
  },

  onBtn_DoubleLeft: function (btn) {
    var me = this;

    var grid = me.getView().down('#grid_02');
    var store = grid.getStore();

    if (store.getCount() == 0) {
      return;
    }

    var records = [];
    store.each(function (record) {
      record.set('DELETE', false);
      records.push(record);
    });
    store.remove(records);
  },

  onKeyDown: function (field, event, options) {
    var me = this;

    var grid = field.up('grid');
    var sm = grid.getSelectionModel().getSelection()[0];
    var store = grid.getStore();

    if (event.getKey() == 38 || event.getKey() == 40) {
      grid.getView().focusRow(me.rSelect);
      grid.getSelectionModel().select(me.rSelect);
    }
  },

  onChange: function (field, value) {
    var me = this;

    var grid = field.up('grid');
    var store = grid.getStore();

    grid.getSelectionModel().deselect(me.rSelect);
    me.rSelect = 0;

    field
      .getTrigger('clear')
      [field.getValue() && field.getValue().length > 0 ? 'show' : 'hide']();
    me.filterStore(field, field.getValue(), store);
  },

  filterStore: function (field, value, store) {
    var me = this;

    store.clearFilter();
    if (!!value) {
      var filters = [
        new Ext.util.Filter({
          filterFn: function (item) {
            return (
              item.get('WORK_NAME').toLowerCase().indexOf(value.toLowerCase()) >
              -1
            );
          },
        }),
      ];
      store.filter(filters);
    }
  },

  onRenderer: function (value, meta, record) {
    var me = this;

    var searchString = me.getView().down('#tf_Search').getValue();

    if (searchString.length > 0) {
      return me.strMarkRedPlus(searchString, value);
    }
    return value;
  },

  strMarkRedPlus: function (search, subject) {
    if (!search) {
      return subject;
    }
    // 정규표현식 특수문자 이스케이프
    var escapedSearch = search.replace(/[-\/\\^$*+?()|[\]{}]/g, '\\$&');
    return subject.replace(
      new RegExp('(' + escapedSearch + ')', 'gi'),
      "<span style='color:red;'><b>$1</b></span>",
    );
  },

  onClearTriggerClick: function (field) {
    var me = this;

    var store = field.up('grid').getStore();
    field.setValue();
    store.clearFilter();
    field.getTrigger('clear').hide();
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
      '"  width="60" height="60" onError=this.src="resources/images/default_workImage.jpg" />';

    return value;
  },

  onCellKeyDown: function (
    grid,
    td,
    cellIndex,
    record,
    tr,
    rowIndex,
    e,
    eOpts,
  ) {
    var me = this;

    if (e.getKey() == e.ENTER || e.getKey() == 32) {
      me.onitemdblclick(grid, record, td, rowIndex);
    }
  },
});
