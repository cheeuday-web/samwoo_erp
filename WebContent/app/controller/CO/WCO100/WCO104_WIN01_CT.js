Ext.define('iPlusERP.controller.CO.WCO100.WCO104_WIN01_CT', {
  extend: 'Ext.app.ViewController',

  alias: 'controller.WCO104_WIN01_CT',

  pCtrl: false, // 호출한 부모 컨트롤
  pLocation: false, // 호출한 부모에서 뿌려줄 곳
  pSingleFlag: false, // 싱글선택유무
  pParam1: false, // 파라미터1
  pParam2: false, // 파라미터2
  pParam3: '', // 유은조 추가
  pParam4: '',
  init: function () {
    this.control({
      WCO104_WIN01: {
        show: this.onShow,
      },
      'WCO104_WIN01 grid checkcolumn': {
        beforecheckchange: 'onbeforecheckchange',
      },
      'WCO104_WIN01 button': {
        click: 'onBtnClick',
      },
      'WCO104_WIN01 #grid_01': {
        cellclick: 'onCellClickWarehouseCode',
      },
    });
  },

  onShow: function () {
    var me = this;

    this.getView().down('#tf_Search').focus();
  },

  onCellClickWarehouseCode: function (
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

    if (record.get('depth') == 0) {
      return;
    }

    const dataIndex = view.headerCt.getGridColumns()[cellIndex].dataIndex;
    if (dataIndex == 'WAREHOUSE_CODE') {
      me.pCtrl.onSet_WORK_Single(me.pLocation, record, me.pParam2);
      me.getView().close();
    }
  },

  onStoreCombo_02: function () {
    var me = this;

    var store = this.getViewModel().getStore('storeCombo_02');
    store.load({
      params: {
        CODE_ID1: '132',
      },
      callback: function (records, operation, success) {
        if (success) {
          me.onView();
        }
      },
    });
  },

  onView: function () {
    var me = this;

    var store = me.getViewModel().getStore('store_01');
    store.load({
      params: {
        FACTORY_CODE: gFactoryCode,
        PLANT_CODE: me.pParam3 == 'ALL' ? '' : gPlantCode,
        TYPE_FLAG: me.pParam4,
      },
      callback: function (records, op, success) {
        if (success) {
          me.getView()
            .down('#tf_Search')
            .setValue(!me.pParam1 ? '' : me.pParam1);

          if (records.length == 0) {
            return;
          }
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

    if (me.pSingleFlag == '1') {
      me.pCtrl.onSet_WORK_Single(me.pLocation, record, me.pParam2);
      me.getView().close();
      return;
    }

    if (view.grid.itemId == 'grid_01') {
      var store = this.getViewModel().getStore('store_02');
      store.add(record.copy(null));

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

    var grid = btn.up('grid');
    var store = grid.getStore();

    me.pCtrl.onSet_Warehouse(me.pLocation, store);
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

    store.each(function (record) {
      me.onitemdblclick(grid.getView(), record);
    });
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

    store.each(function (record) {
      if (record.get('DELETE')) {
        record.set('DELETE', false);
        store.remove(record);
      }
    });
  },

  onBtn_DoubleLeft: function (btn) {
    var me = this;

    var grid = me.getView().down('#grid_02');
    var store = grid.getStore();

    if (store.getCount() == 0) {
      return;
    }

    store.each(function (record) {
      record.set('DELETE', false);
      store.remove(record);
    });
  },

  onChange: function (field, value) {
    var me = this;

    var grid = field.up('grid');
    var store = grid.getStore();

    if (value == '') {
      field.getTrigger('clear').hide();
      me.filterStore(field, value, store);
      lastFilterValue = value;
    } else if (value && value !== lastFilterValue) {
      field.getTrigger('clear')[value.length > 0 ? 'show' : 'hide']();
      me.filterStore(field, value, store);
      lastFilterValue = value;
    }
  },

  filterStore: function (field, value, store) {
    var me = this;

    store.clearFilter();
    if (!!value) {
      var filters = [
        new Ext.util.Filter({
          filterFn: function (item) {
            return (
              item
                .get('WAREHOUSE_NAME')
                .toLowerCase()
                .indexOf(value.toLowerCase()) > -1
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
    return subject.replace(
      new RegExp('(' + search + ')', 'gi'),
      "<span style='color:red;'><b>$1</b></span>"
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

  onRenderer_02: function (value, meta, record) {
    var me = this;

    var store = this.getViewModel().getStore('storeCombo_02');
    if (value) {
      var record = store.findRecord('CODE_ID2', value);
      if (record) {
        return record.get('CODE_NAME_FULL');
      }
    }
  },
});
