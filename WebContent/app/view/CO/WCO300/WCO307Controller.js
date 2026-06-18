Ext.define('iPlusERP.view.CO.WCO300.WCO307Controller', {
  extend: 'Ext.app.ViewController',

  alias: 'controller.WCO307_CT',

  rSelect: 0,
  rSelectMaterial: '',

  init: function () {
    this.control({
      'WCO307_VW grid': {
        itemdblclick: this.onItemdblClick,
        select: this.onSelect,
      },
      'WCO307_VW menu': {
        show: this.onMenu_Show,
        click: this.onMenu_Click,
        mouseover: this.onMenu_MouseOver,
      },
      'WCO307_VW menu textfield': {
        focusenter: this.onFocusEnter,
      },
      'WCO307_VW fieldset textfield': {
        keypress: this.onKeyPress,
        change: this.onChange,
      },
      'WCO307_VW combo': {
        change: this.onChange,
      },
      'WCO307_VW button': {
        click: this.onBtnClick,
      },
    });

    this.onSetCombo01(); // 품목계정
    this.onSetCombo02(); // 대분류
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
          field.getValue(),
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
        TAC_CODE: 'A0402',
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
  },

  onView: function () {
    var me = this;

    var grid = me.getView().down('#grid_01');
    var store = this.getViewModel().getStore('store_01');
    store.load({
      params: {
        MATERIAL_FLAG: me.getView().down('#combo_01').getValue(),
        MATERIAL_CODE: me.getView().down('#SearchMaterialCode').getValue(),
        MATERIAL_NAME: me.getView().down('#serchMaterialName').getValue(),
        MATERIAL_SPEC: me.getView().down('#serchMaterialSpec').getValue(),
        SEARCH_ITEM_NAME: me.getView().down('#tf_Search').getValue(),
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
            ? me.getView().down('#cbf_PLANT').getValue().toString()
            : '',
      },
      callback: function (records, op, success) {
        if (success) {
          var view = me.getView();
          view.down('#cboUnit').reset();
          view.down('#cboPlantCode').reset();
          view.down('#cboTypeSeq').reset();
          view.down('#cboLotFlag').reset();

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

          // grid.getView().refresh();
          // grid.lockedGrid.bufferedRenderer.scrollTo(me.rSelect, false);
          // grid.getView().focusRow(me.rSelect);
          // grid.getSelectionModel().select(me.rSelect);
        }
      },
    });
  },

  onReg: function () {
    var me = this;

    var grid = me.getView().down('#grid_01');
    var store = me.getViewModel().getStore('store_01');

    var modifiedRecords = store.getModifiedRecords(); //수정여부 확인
    if (modifiedRecords.length == 0) {
      Ext.Msg.alert('알림', '변경된 내역이 없습니다.');
      return;
    }

    Ext.MessageBox.show({
      title: replaceLocale(TITLE_INFO),
      msg: replaceLocale('저장할까요?'),
      buttons: Ext.Msg.YESNO,
      icon: Ext.MessageBox.INFO,
      fn: function (btn) {
        if (btn == 'yes') {
          me.getView().getEl().mask(replaceLocale('데이터 처리중..'));

          for (var i = 0; i < store.getCount(); i++) {
            var record = store.getAt(i);

            if (record.dirty) {
              record.set('OPMAN_CODE', gUserId);
            }
          }
          store.sync({
            success: function () {
              showToast('알림', '저장하였습니다.');
              me.onView();
            },
            failure: function (response, request) {
              Ext.Msg.alert(
                '시스템',
                '자재를 수정하는 중에 문제가 발생했습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.',
              );
            },
            callback: function () {
              me.getView().getEl().unmask();
            },
          });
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
      case 'btnApplyUnit': {
        me.onApplyAll('Unit');
        break;
      }
      case 'btnApplyPlantCode': {
        me.onApplyAll('PlantCode');
        break;
      }
      case 'btnApplyTypeSeq': {
        me.onApplyAll('TypeSeq');
        break;
      }
      case 'btnApplyLotFlag': {
        me.onApplyAll('LotFlag');
        break;
      }
    }
  },

  onApplyAll: function (gubun) {
    var me = this;

    var grid = me.getView().down('#grid_01');
    var store = grid.getStore();
    var isChecked = false;

    for (var i = 0; i < store.getCount(); i++) {
      var record = store.getAt(i);

      if (!record.get('SELECT_FLAG')) continue;

      isChecked = true;

      if (gubun == 'Unit') {
        record.set('UNIT', me.getView().down('#cboUnit').getValue());
      }
      if (gubun == 'PlantCode') {
        record.set('PLANT_CODE', me.getView().down('#cboPlantCode').getValue());
      }
      if (gubun == 'TypeSeq') {
        record.set('TYPE_SEQ', me.getView().down('#cboTypeSeq').getValue());
      }
      if (gubun == 'LotFlag') {
        record.set('LOT_FLAG', me.getView().down('#cboLotFlag').getValue());
      }
    }

    if (!isChecked) {
      Ext.Msg.alert('알림', '선택된 행이 없습니다.');
      return;
    }
  },

  onItemdblClick: function (dv, record, item, index, e) {
    var me = this;

    // me.onSetMove_WCO312(record);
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

    var search1 = me.getView().down('#SearchMaterialCode').getValue(),
      search2 = me.getView().down('#serchMaterialName').getValue(),
      search3 = me.getView().down('#serchMaterialSpec').getValue();

    if (search1 || search2 || search3) {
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

    me.getView().down('#SearchMaterialCode').setValue('');
    me.getView().down('#serchMaterialName').setValue('');
    me.getView().down('#serchMaterialSpec').setValue('');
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

    me.getView().down('#combo_01').setValue(null);
    me.getView().down('#combo_02').setValue(null);
    me.getView().down('#combo_03').setValue(null);
    me.getView().down('#combo_04').setValue(null);
    me.getView().down('#combo_05').setValue(null);
    me.getView().down('#cbf_PLANT').setValue(null);
  },

  onSetUnit: function (value, meta, rec) {
    var me = this;

    var store = me.getViewModel().getStore('storeCombo_Unit');
    if (value) {
      var record = store.findRecord('CODE_ID', value);
      if (record) {
        meta.tdStyle = 'background-color:#FFFFB5;';
        // meta.tdStyle = 'background-color:red;';
        return record.get('CODE_NAME');
      }
    }
  },

  onSetPlantCode: function (value, meta, rec) {
    var me = this;

    var store = me.getViewModel().getStore('cboStore_Plant');

    var record = store.findRecord('CODE_ID', value);
    if (record) {
      meta.tdStyle = 'background-color:#FFFFB5;';
      return record.get('CODE_NAME');
    }
  },

  onSetPlantCode: function (value, meta, rec) {
    var me = this;

    var store = me.getViewModel().getStore('cboStore_Plant');

    var record = store.findRecord('CODE_ID', value);
    if (record) {
      meta.tdStyle = 'background-color:#FFFFB5;';
      return record.get('CODE_NAME');
    }
  },

  onSetTypeSeq: function (value, meta, rec) {
    var me = this;

    var store = me.getViewModel().getStore('cboStore_TypeSeq');

    var record = store.findRecord('CODE_ID', value);
    if (record) {
      meta.tdStyle = 'background-color:#FFFFB5;';
      return record.get('CODE_NAME');
    }
  },

  onSetLotFlag: function (value, meta, rec) {
    var me = this;

    var store = me.getViewModel().getStore('storeCombo_LotFlag');

    var record = store.findRecord('CODE_ID', value);
    if (record) {
      meta.tdStyle = 'background-color:#FFFFB5;';
      return record.get('CODE_NAME');
    }
  },

  onbeforecheckchange: function (checkcolumn, rowIndex, checked, eOpts) {
    var me = this;

    var grid = checkcolumn.view;
    var store = grid.getStore();
    var record = store.getAt(rowIndex);

    grid.getSelectionModel().select(rowIndex);

    if (checkcolumn.dataIndex != 'SELECT_FLAG') {
      return false;
    }
  },

  onHeaderCheckChange: function (column, checked, e, eOpts) {
    var me = this;

    var grid = column.up('grid');
    var store = grid.getStore();

    store.each(function (record) {
      if (record.get('DONT_DELETE_FLAG')) {
        record.set('SELECT_FLAG', false);
      }
    });
  },

  onMenu_Show: function (menu, item) {
    var me = this;

    var btn = menu.up('button');
    if (!btn || !btn.ytype) {
      return;
    }

    me.rClickField = false;
  },

  onMenu_Click: function (menu, item) {
    var me = this;

    var btn = menu.up('button');
    if (!btn || !btn.ytype) {
      return;
    }

    if (item) {
      me.rClickField = item;
    }
  },

  onMenu_MouseOver: function (menu, item) {
    var me = this;

    var btn = menu.up('button');
    if (!btn || !btn.ytype) {
      return;
    }

    if (me.rClickField) {
      me.rClickField.focus();
      return;
    }
  },

  onFocusEnter: function (field) {
    var me = this;
    var btn = field.up('button');
    if (btn && !btn.ytype) return;

    // 이미 포커스된 경우 중복 호출 방지
    if (me.rClickField && me.rClickField !== field) {
      me.rClickField.focus();
      return;
    }
  },
});
