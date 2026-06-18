Ext.define('iPlusERP.controller.CO.WCO320.WCO323_CT', {
  extend: 'Ext.app.ViewController',

  alias: 'controller.WCO323_CT',

  rSelect: 0,
  rSelectMaterial: '',
  rRecord: false,

  init: function () {
    this.control({
      WCO323_VW: {},
      'WCO323_VW grid': {
        itemdblclick: this.onItemdblClick,
        select: this.onSelect,
      },
      'WCO323_VW fieldset textfield': {
        keypress: this.onKeyPress,
        change: this.onChange,
      },
      'WCO323_VW combo': {
        change: this.onChange,
      },
      'WCO323_VW button': {
        click: this.onBtnClick,
      },
    });

    this.onSetCombo01(); // 품목계정
    this.onSetCombo02(); // 대분류

    //		onSetCommonCombo(this, 'storeCombo_05', '122'); // 사용구분
    //		onSetCommonCombo(this, 'cboStore_Plant', '132'); // 사업장

    this.onSet_FieldValue();
  },

  onSet_FieldValue: function () {
    var me = this;

    me.getView().down('#combo_05').setValue('0');
    me.getView().down('#cbf_PLANT').setValue(gPlantCode);
  },

  onKeyPress: function (field, event, options) {
    var me = this;

    if (event.getKey() == event.ENTER) {
      this.onView();
    }
  },

  onChange: function (field, record) {
    var me = this;

    var fValue = field.getValue();

    switch (field.itemId) {
      case 'combo_02': {
        // 대분류
        me.getView().down('#combo_03').setValue(null);
        me.getView().down('#combo_04').setValue(null);
        me.onSetCombo03(field.getValue());
        break;
      }
      case 'combo_03': {
        // 중분류
        me.getView().down('#combo_04').setValue(null);
        me.onSetCombo04(
          me.getView().down('#combo_02').getValue(),
          field.getValue()
        );
        break;
      }
      //			case 'tf_Search': { // 통합검색
      //				field.getTrigger('clear')[(fValue && fValue.length > 0) ? 'show' : 'hide']();
      //				break;
      //			}
      case 'tf_Search':
      case 'combo_01': // 품목계정
      case 'combo_04': // 소분류
      case 'combo_05': {
        // 사용구분
        break;
      }
    }
  },

  onSetCombo01: function () {
    var me = this;

    var store = this.getViewModel().getStore('storeCombo_01');
    store.load({
      params: {
        TAC_CODE: 'A0404',
        DR_CR_FLAG: '0',
      },
      callback: function (records, op, success) {
        if (success) {
        }
      },
    });
  },

  onSetCombo02: function () {
    var me = this;

    var store = this.getViewModel().getStore('storeCombo_02');
    store.load({
      callback: function (records, op, success) {
        if (success) {
        }
      },
    });
  },

  onSetCombo03: function (ITEM_KIND1) {
    var me = this;

    var store = this.getViewModel().getStore('storeCombo_03');
    store.load({
      params: {
        ITEM_KIND1: ITEM_KIND1,
      },
      callback: function (records, op, success) {
        if (success) {
        }
      },
    });
  },

  onSetCombo04: function (ITEM_KIND1, ITEM_KIND2) {
    var me = this;

    var store = this.getViewModel().getStore('storeCombo_04');
    store.load({
      params: {
        ITEM_KIND1: ITEM_KIND1,
        ITEM_KIND2: ITEM_KIND2,
      },
      callback: function (records, op, success) {
        if (success) {
        }
      },
    });
  },

  onClearTriggerClick: function (field) {
    var me = this;

    field.setValue('');
  },

  onSelect: function (grid, record, index, eOpts) {
    var me = this;

    me.rSelect = index;
    me.rSelectMaterial = record.get('MATERIAL_CODE');
    me.rRecord = record;
  },

  onView: function () {
    var me = this;

    var grid = me.getView().down('#grid_01');
    var store = this.getViewModel().getStore('store_01');
    store.load({
      params: {
        MATERIAL_FLAG: me.getView().down('#combo_01').getValue(),
        MATERIAL_CODE: '',
        MATERIAL_NAME: me.getView().down('#tf_Search').getValue(),
        MATERIAL_SPEC: '',
        ITEM_KIND1: me.getView().down('#combo_02').getValue()
          ? me.getView().down('#combo_02').getValue()
          : '',
        ITEM_KIND2: me.getView().down('#combo_03').getValue()
          ? me.getView().down('#combo_03').getValue()
          : '',
        ITEM_KIND3: me.getView().down('#combo_04').getValue()
          ? me.getView().down('#combo_04').getValue()
          : '',
        USE_FLAG: me.getView().down('#combo_05').getValue()
          ? me.getView().down('#combo_05').getValue()
          : '',
        PLANT_CODE: me.getView().down('#cbf_PLANT').getValue()
          ? me.getView().down('#cbf_PLANT').getValue()
          : '',
      },
      callback: function (records, op, success) {
        if (success) {
          if (records.length == 0) {
            return;
          }
          store.sorters.clear();

          var record = store.findRecord('MATERIAL_CODE', me.rSelectMaterial);
          if (record) {
            me.rSelect = store.indexOf(record);
          } else {
            me.rSelect = 0;
          }

          grid.getView().refresh();
          grid.lockedGrid.bufferedRenderer.scrollTo(me.rSelect, false);
          // grid.getView().focusRow(me.rSelect);
          grid.getSelectionModel().select(me.rSelect);
        }
      },
    });
  },

  onBtnClick: function (btn) {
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
      case 'btn_Move_WCO312_VW': {
        // 자재마스터 바로가기
        me.onBtn_Move_WCO312_VW(btn);
        break;
      }
      case 'btn_Move_WCO505_VW': {
        // 역전개로 이동
        me.onBtn_Move_WCO505_VW(btn);
        break;
      }
    }
  },

  onBtn_Move_WCO505_VW: function (btn) {
    var me = this;

    if (!me.rRecord) {
      Ext.Msg.alert(
        replaceLocale(TITLE_INFO),
        replaceLocale('대상을 선택하세요.')
      );
      return;
    }

    me.onSetMove_WCO505(me.rRecord); // 표준BOM등록으로 이동
  },

  onSetMove_WCO505: function (record) {
    var me = this;

    var tabPanel = Ext.getCmp('ContentPanel');
    onCreateTap('WCO505_VW', replaceLocale('표준BOM 역전개'));
    tabPanel.getActiveTab().getController().onSet_Material_View(record);
  },

  onBtn_Move_WCO312_VW: function (btn) {
    var me = this;

    var grid = me.getView().down('#grid_01');
    var sm = grid.getSelectionModel().getSelection()[0];

    if (!sm) {
      Ext.Msg.alert('알림', '자재를 선택하세요.');
      return;
    }

    me.onSetMove_WCO312(sm); // 자재마스터 이동
  },

  onSetMove_WCO312: function (record) {
    var me = this;

    const xtype = onCreateTapMove(
      'WCO322_VW',
      '조립품마스터 등록',
      'A0326',
      'A0354'
    );
    xtype.getController().onView2(record.get('MATERIAL_CODE'));
  },

  onItemdblClick: function (dv, record, item, index, e) {
    var me = this;

    me.onSetMove_WCO312(record);
  },

  onExcel: function () {
    var me = this;

    var grid = me.getView().down('grid');
    var store = grid.getStore();

    if (store.getCount() > 0) {
      grid.saveDocumentAs({
        type: 'xlsx',
        title: '자재현황',
        fileName: '자재현황.xlsx',
        includeSummary: true,
      });
    }
  },

  onRenderer_FLOWINOUT: function (value, meta, record) {
    var me = this;

    var store = this.getViewModel().getStore('storeCombo_17');
    if (value) {
      var record = store.findRecord('CODE_ID', value);
      if (record) {
        return record.get('CODE_NAME');
      }
    }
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

    var opt1 = me.getView().down('#combo_01').getValue(),
      opt2 = me.getView().down('#combo_02').getValue(),
      opt3 = me.getView().down('#combo_03').getValue(),
      opt4 = me.getView().down('#combo_04').getValue(),
      opt5 = me.getView().down('#combo_05').getValue(),
      opt6 = me.getView().down('#cbf_PLANT').getValue();

    if (opt1 || opt2 || opt3 || opt4 || opt5 || opt6) {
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

    me.getView().down('#combo_01').setValue('1120802');
    me.getView().down('#combo_02').setValue(null);
    me.getView().down('#combo_03').setValue(null);
    me.getView().down('#combo_04').setValue(null);
    me.getView().down('#combo_05').setValue('0');
    me.getView().down('#cbf_PLANT').setValue(gPlantCode);
  },
});
