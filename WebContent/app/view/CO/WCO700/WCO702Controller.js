Ext.define('iPlusERP.view.CO.WCO700.WCO702Controller', {
  extend: 'Ext.app.ViewController',
  alias: 'controller.WCO702',

  rRecord: false,
  rSelect: 0,
  init: function () {
    this.control({
      WCO702: {},
      'WCO702 #grid_01': {
        cellclick: 'onCellClick_File',
      },
      'WCO702 button': {
        click: this.onBtn_Click,
      },
      menu: {
        show: this.onMenu_Show,
        click: this.onMenu_Click,
      },
      'menu datefield': {
        focusenter: this.onFocusEnter,
      },
      'menu textfield': {
        focusenter: this.onFocusEnter,
      },
    });
  },

  onView: function () {
    var me = this;
    var grid = me.getView().down('#grid_01');
    var store = grid.getStore();

    store.load({
      params: {
        ITEM_CODE: me.getView().down('#searchMaterialCode').getValue(),
        MATERIAL_NAME: me.getView().down('#searchMaterialName').getValue(),
        MATERIAL_SPEC: me.getView().down('#searchMaterialSpec').getValue(),
        CHILD_CODE: me.getView().down('#searchChildCode').getValue(),
        CHILD_NAME: me.getView().down('#searchChildName').getValue(),
        CHILD_SPEC: me.getView().down('#searchChildSpec').getValue(),
        MNG_FOLDER_NAME: me.getView().down('#searchMngFolderName').getValue(),
        DOCU_NAME: me.getView().down('#searchDocuName').getValue(),
        PLANT_CODE: me.getView().down('#cboPlant').getValue()
          ? me.getView().down('#cboPlant').getValue().toString()
          : '',

        USE_TYPE: me.getView().down('#cboUseType').getValue()
          ? me.getView().down('#cboUseType').getValue().toString()
          : '',
        BOM_FLAG: me.getView().down('#cboBomFlag').getValue(),
      },
      callback: function (records, op, success) {
        if (success) {
        }
      },
    });
  },
  onNew: function (btn) {
    var me = this;
  },

  onReg: function () {
    var me = this;
  },

  onSetHeader: function () {
    var me = this;
    var store = me.getViewModel().getStore('store_02');

    store.load({
      params: {},
      callback: function (records, op, success) {
        if (success) {
          if (records.length == 0) {
            return;
          }

          var vColumns = [];
          vColumns.push({
            xtype: 'gridcolumn',
            dataIndex: 'MATERIAL_NAME',
            text: replaceLocale('품목명'),
          });

          for (var i = 1; i < records.length + 1; i++) {
            vColumns.push({
              xtype: 'gridcolumn',
              dataIndex: 'FOLDER_CODE_' + records[i - 1].get('FOLDER_CODE'),
              text: records[i - 1].get('FOLDER_NAME'),
            });
          }

          var grid = me.getView().down('#grid_01');

          grid.reconfigure(null, vColumns);
          grid.getView().refresh(true);
          grid.updateLayout();
        }
      },
    });
  },

  onClearTriggerClick: function (field) {
    var me = this;

    var grid = field.up('grid');
    var store = grid.getStore();

    field.setValue();
    store.clearFilter();
    field.getTrigger('clear').hide();
  },

  onCellClick_File: function (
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
    if (dataIndex == 'DOCU_NAME') {
      var MATERIAL_CODE = record.get('MAT_CD').trim();
      var DOCU_CODE = record.get('FILE_CODE').trim();
      var DOCU_NAME = record.get('DOCU_NAME').trim();
      var FILE_EXT = record.get('FILE_EXT').trim();
      var VERSION = '0';

      if (DOCU_NAME == '파일없이 등록') {
        return;
      }

      //		var url = Ext.manifest.api_url + '/com/etc/jvFileDownload2?FileCode=' + DOCU_CODE + '&FileName=' + encodeURIComponent(DOCU_NAME) + '&FileExt=' + FILE_EXT + '&GubunCode=02';
      var url =
        Ext.manifest.api_url +
        '/com/etc/jvFileDownload5?FileCode=' +
        DOCU_CODE +
        '&FileName=' +
        encodeURIComponent(DOCU_NAME) +
        '&FileExt=' +
        FILE_EXT +
        '&GubunCode=02';

      me.onTCO403H_02_IUD(MATERIAL_CODE, DOCU_CODE, url); // 열람이력
    }
  },

  onTCO403H_02_IUD: function (MATERIAL_CODE, DOCU_CODE, url) {
    var me = this;

    var myObj = {
      MATERIAL_CODE: MATERIAL_CODE,
      DOCU_CODE: DOCU_CODE,
      EMPLOYEE_NO: gUserId,
      VIEW_TIME: '',
      VIEW_FLAG: '',
      JIKWI: gLevelName,
    };
    Ext.Ajax.request({
      url: Ext.manifest.api_url + '/com/common/jvStoreFunction_TCO403H_02_IUD',
      method: 'POST',
      params: {
        data: Ext.util.JSON.encode(myObj),
      },
      success: function (response) {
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

        window.open(url, '_self');
      },
      failure: function (response, request) {
        Ext.Msg.alert(
          replaceLocale('알림'),
          replaceLocale('열람이력을 등록하는중에 문제가 발생하였습니다.') +
            '<br>' +
            replaceLocale('계속 문제가 발생할 경우 관리자에게 문의하세요.')
        );
      },
    });
  },

  onBtn_Click: function (btn) {
    var me = this;

    switch (btn.itemId) {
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
    }
  },

  onView_SearchField: function (btn) {
    var me = this;

    const menu = btn.up('toolbar').ownerCt;
    let isThere = false;
    Ext.each(menu.items.items, function (field) {
      if (
        field.xtype == 'textfield' ||
        field.xtype == 'combo' ||
        field.xtype == 'combobox' ||
        field.xtype == 'tagfield'
      ) {
        if (field.getValue()) {
          isThere = true;
        }
      }
    });

    btn
      .up('button')
      .setText(
        isThere ? replaceLocale('검색어 설정됨') : replaceLocale('검색어')
      );

    menu.hide();
    me.onView();
  },

  onReset_SearchField: function (btn) {
    var me = this;

    const menu = btn.up('toolbar').ownerCt;
    Ext.each(menu.items.items, function (field) {
      if (
        field.xtype == 'textfield' ||
        field.xtype == 'combo' ||
        field.xtype == 'combobox' ||
        field.xtype == 'tagfield'
      ) {
        field.setValue(field.originalValue);
      }
    });

    btn.up('button').setText(replaceLocale('검색어'));
  },

  onView_OptionField: function (btn) {
    var me = this;

    const menu = btn.up('toolbar').ownerCt;
    let isThere = false;
    Ext.each(menu.items.items, function (field) {
      if (
        field.xtype == 'textfield' ||
        field.xtype == 'combo' ||
        field.xtype == 'combobox' ||
        field.xtype == 'tagfield'
      ) {
        if (field.getValue()) {
          isThere = true;
        }
      }
    });

    btn
      .up('button')
      .setText(
        isThere ? replaceLocale('선택사항 설정됨') : replaceLocale('선택사항')
      );

    menu.hide();
    me.onView();
  },

  onReset_OptionField: function (btn) {
    var me = this;

    const menu = btn.up('toolbar').ownerCt;
    Ext.each(menu.items.items, function (field) {
      if (
        field.xtype == 'textfield' ||
        field.xtype == 'combo' ||
        field.xtype == 'combobox' ||
        field.xtype == 'tagfield'
      ) {
        field.setValue(field.originalValue);
      }
    });

    btn.up('button').setText(replaceLocale('선택사항'));
  },

  onMenu_Show: function (menu, item) {
    var me = this;

    var btn = menu.up('button');
    if (btn && !btn.ytype) {
      return;
    }

    me.rClickField = false;
  },

  onMenu_Click: function (menu, item) {
    var me = this;

    var btn = menu.up('button');
    if (btn && !btn.ytype) {
      return;
    }

    if (item && (item.xtype == 'textfield' || item.xtype == 'datefield')) {
      me.rClickField = item;
      me.rClickField.focus(true);
    }
  },

  onFocusEnter: function (field) {
    var me = this;

    var btn = field.up('button');
    if (btn && !btn.ytype) {
      return;
    }

    if (me.rClickField) {
      me.rClickField.focus();
      return;
    }
  },
});
