/***************************************************************************
 * 프로그램명 : 생산관리 > 생산실적관리 > 생산계획vs실적[공정별] 
 * 파  일  명 : WPR503Controller.js
 * 작  성  자 : 손다연
 * 작  성  일 : 2019.12.27
 * 수정이력 
 *    1. 2019.12.27
 *       - 수정자   : 손다연
 *       - 수정내역 : 

 * 설      명 : 생산계획vs실적[공정별] 
 ***************************************************************************/

Ext.define('iPlusERP.controller.PR.WPR500.WPR503Controller', {
  extend: 'Ext.app.ViewController',

  alias: 'controller.WPR503',

  rClickField: false,

  init: function () {
    this.control({
      WPR503_VW: {
        show: this.onShow,
      },
      'WPR503_VW menu': {
        show: this.onMenu_Show,
        click: this.onMenu_Click,
        mouseover: this.onMenu_MouseOver,
      },
      'WPR503_VW combo': {
        change: this.onChange,
      },
      'WPR503_VW checkboxfield': {
        change: this.onChange,
      },
      'WPR503_VW button': {
        click: this.onBtnClick,
      },
    });

    this.onSet_cboStore_Plant(); // 사업장
    this.onSetCombo_TPR101(); // 공정
  },

  onSet_cboStore_Plant: function () {
    var me = this;
    var store = this.getViewModel().getStore('cboStore_Plant');
    store.load({
      params: {
        SYS_ID: window.localStorage.getItem('sysId'),
        LANG_CD: window.localStorage.getItem('lang'),
        CODE_ID1: '132',
      },
      callback: function (records, operation, success) {
        if (success) {
          me.getView().down('#cboPlant').setStore(store);
          me.getView().down('#cboPlant').setValue(store.getAt(0));
        }
      },
    });
  },

  onShow: function () {
    var me = this;

    me.getView().down('#cboPlant').setValue(['001', '002', '003']); // 사업장
    me.getView().down('#cboStateGbn').setValue('3');
  },

  onMenu_Show: function (menu, item) {
    var me = this,
      btn = menu.up('button');

    if (!btn || !btn.ytype) {
      return;
    }

    me.rClickField = false;
  },

  onMenu_Click: function (menu, item) {
    var me = this,
      btn = menu.up('button');

    if (!btn || !btn.ytype) {
      return;
    }

    if (item && item.xtype == 'textfield') {
      me.rClickField = item;
    }
  },

  onMenu_MouseOver: function (menu, item) {
    var me = this,
      btn = menu.up('button');

    if (!btn || !btn.ytype) {
      return;
    }

    if (me.rClickField) {
      me.rClickField.focus();
      return;
    }
  },

  // 조회
  onView: function () {
    var me = this,
      grid = me.getView().down('#grid_01'),
      store = this.getViewModel().getStore('gridStore_01'),
      factory_code = me.getView().down('#cboPlant').getValue()
        ? me.getView().down('#cboPlant').getValue().toString()
        : '';
    (work_code = me.getView().down('#searchWorkCode').getValue()),
      (order_date_from = Ext.util.Format.date(
        me.getView().down('#df_Search01_FromDate').getValue(),
        'Ymd'
      )),
      (order_date_to = Ext.util.Format.date(
        me.getView().down('#df_Search01_ToDate').getValue(),
        'Ymd'
      )),
      (prod_date_from = Ext.util.Format.date(
        me.getView().down('#df_Search02_FromDate').getValue(),
        'Ymd'
      )),
      (prod_date_to = Ext.util.Format.date(
        me.getView().down('#df_Search02_ToDate').getValue(),
        'Ymd'
      )),
      (item_name = me.getView().down('#serchSaleCustName').getValue()),
      (customer_name = me.getView().down('#serchCustName').getValue()),
      (order_no = me.getView().down('#serchOrderNo').getValue()),
      (state_gbn = me.getView().down('#cboStateGbn').getValue()),
      (order_date_flag = true),
      (prod_date_flag = false);

    order_date_flag = order_date_to && order_date_to != '' ? true : false;
    order_date_flag =
      prod_date_to && prod_date_to != '' ? false : order_date_flag;
    prod_date_flag = prod_date_to && prod_date_to != '' ? true : false;

    if (!order_date_flag && !prod_date_flag) {
      Ext.Msg.alert(
        '알림',
        '수주일자/생산완료일자 중 하나를 반드시 선택해주세요.'
      );
      return;
    }

    store.load({
      params: {
        FACTORY_CODE: factory_code,
        WORK_CODE: work_code,
        ORDER_DATE_FLAG: order_date_flag,
        ORDER_DATE_FROM: order_date_from,
        ORDER_DATE_TO: order_date_to,
        PROD_DATE_FLAG: prod_date_flag,
        PROD_DATE_FROM: prod_date_from,
        PROD_DATE_TO: prod_date_to,
        ITEM_NAME: item_name,
        CUSTOMER_NAME: customer_name,
        ORDER_NO: order_no,
        STATE_GBN: state_gbn,
      },
      callback: function (records, op, success) {
        if (success) {
          grid.getView().focusRow(0);
        }
      },
    });
  },

  onBtnClick: function (btn) {
    var me = this;

    switch (btn.itemId) {
      case 'btn_Search': {
        // 검색
        me.onView_SearchField(btn);
        break;
      }
      case 'btn_SearchReset': {
        // 초기화
        me.onReset_SearchField(btn);
        break;
      }
      case 'btn_Apply': // 계획일 적용하기
      case 'btn_Apply2': {
        // 완료일 적용하기
        me.onBtn_Menu_Click(btn);
        break;
      }
      case 'btn_OptionApply': {
        me.onView_OptionField(btn);
        break;
      }
      case 'btn_OptionReset': {
        me.onReset_OptionField(btn);
        break;
      }
    }
  },

  onChange: function (field) {
    var me = this;

    switch (field.itemId) {
      // 사업장이 바뀌면 연동되어 있는 공정 Store Combo 조건이 바뀌므로 새로 Set
      case 'cboPlant': {
        me.getView().down('#searchWorkCode').setValue('');
        me.getView().down('#searchWorkName').setValue('');
        me.onSetCombo_TPR101();
        break;
      }
      // 수주일자 체크시 생산완료일자 선택불가
      case 'chk_OrderDateFlag': {
        if (field.getValue()) {
          me.getView().down('#chk_ProdDateFlag').setDisabled(true);
        } else {
          me.getView().down('#chk_ProdDateFlag').setDisabled(false);
        }
        break;
      }
      // 생산완료일자 체크시 수주일자 선택불가
      case 'chk_ProdDateFlag': {
        if (field.getValue()) {
          me.getView().down('#chk_OrderDateFlag').setDisabled(true);
        } else {
          me.getView().down('#chk_OrderDateFlag').setDisabled(false);
        }
        break;
      }
    }
  },

  onKeyPress: function (field, event, options) {
    var me = this,
      btn = me.getView().down('#btn_Search');

    switch (field.itemId) {
      case 'serchCustName':
      case 'serchSaleCustName': {
        if (event.getKey() == event.ENTER) {
          me.onView_SearchField(btn);
        }
        break;
      }
    }
  },

  onView_SearchField: function (btn) {
    var me = this,
      menu = btn.up('toolbar').ownerCt,
      search1 = me.getView().down('#serchCustName').getValue(),
      search2 = me.getView().down('#serchSaleCustName').getValue(),
      search3 = me.getView().down('#serchOrderNo').getValue();

    if (search1 || search2 || search3) {
      btn.up('button').setText('검색어 설정됨');
    } else {
      btn.up('button').setText('검색어');
    }

    menu.hide();
    me.onView();
  },

  onReset_SearchField: function (btn) {
    var me = this;

    btn.up('button').setText('검색어');

    me.getView().down('#serchCustName').setValue('');
    me.getView().down('#serchSaleCustName').setValue('');
    me.getView().down('#serchOrderNo').setValue('');
  },

  onBtn_Menu_Click: function (menu) {
    var me = this,
      btn = menu.up('button');

    switch (btn.itemId) {
      case 'btn_SearchDate01': {
        me.onSet_BtnText(btn, '계획일', menu);
        break;
      }
      case 'btn_SearchDate02': {
        me.onSet_BtnText(btn, '완료일', menu);
        break;
      }
    }
  },

  onSet_BtnText: function (btn, defaultText, menu) {
    var me = this,
      settingDate = getServerDateSync(),
      toDate = getServerDateSync(),
      fromDate = getServerDateSync(),
      gubun = menu.gubun;

    if (gubun == '00') {
      settingText = defaultText;
      fromDate.setMonth(fromDate.getMonth() - 1);

      if (btn.itemId == 'btn_SearchDate02') {
        toDate = null;
        fromDate = null;
      }
      me.getView()
        .down('#' + btn.dfLink + '_ToDate')
        .setValue(toDate);
      me.getView()
        .down('#' + btn.dfLink + '_FromDate')
        .setValue(fromDate);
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
        toDate = me
          .getView()
          .down('#' + btn.dfLink + '_ToDate')
          .getValue();
        fromDate = me
          .getView()
          .down('#' + btn.dfLink + '_FromDate')
          .getValue();
        menu.ownerCt.hide();
      }

      me.getView()
        .down('#' + btn.dfLink + '_ToDate')
        .setValue(toDate);
      me.getView()
        .down('#' + btn.dfLink + '_FromDate')
        .setValue(fromDate);

      toDate = me
        .getView()
        .down('#' + btn.dfLink + '_ToDate')
        .getValue();
      fromDate = me
        .getView()
        .down('#' + btn.dfLink + '_FromDate')
        .getValue();

      settingText =
        defaultText +
        ' ' +
        Ext.util.Format.date(fromDate, 'Y/m/d') +
        '~' +
        Ext.util.Format.date(toDate, 'Y/m/d');
    }

    if (defaultText == '계획일') {
      me.getView().down('#df_Search02_FromDate').setValue(null);
      me.getView().down('#df_Search02_ToDate').setValue(null);
      me.getView().down('#btn_SearchDate02').setText('완료일');
    } else if (defaultText == '완료일') {
      me.getView().down('#df_Search01_FromDate').setValue(null);
      me.getView().down('#df_Search01_ToDate').setValue(null);
      me.getView().down('#btn_SearchDate01').setText('계획일');
    }

    btn.setText(settingText);
    me.onView();
  },

  onView_OptionField: function (btn) {
    var me = this,
      menu = btn.up('toolbar').ownerCt,
      opt1 = me.getView().down('#cboPlant').getValue(),
      opt2 = me.getView().down('#searchWorkCode').getValue(),
      opt3 = me.getView().down('#cboStateGbn').getValue();

    if (opt1 || opt2 || opt3) {
      btn.up('button').setText('선택사항 설정됨');
    } else {
      btn.up('button').setText('선택사항');
    }

    menu.hide();
    me.onView();
  },

  onReset_OptionField: function (btn) {
    var me = this;

    btn.up('button').setText('선택사항');

    me.getView().down('#cboPlant').setValue(gFactoryCode);
    me.getView().down('#searchWorkCode').setValue('');
    me.getView().down('#searchWorkName').setValue('');
    me.getView().down('#cboStateGbn').setValue('3');
  },

  // clear Event
  onClearTrigger: function (field) {
    var me = this;

    switch (field.itemId) {
      case 'cboPlant':
      case 'searchWorkName': {
        field.setValue('');
        me.getView().down('#searchWorkCode').setValue('');
        break;
      }
    }
  },

  // number column Format renderer
  onRenderer_number: function (
    value,
    metaData,
    record,
    rowIdx,
    colIdx,
    store,
    view
  ) {
    if (colIdx == 17 || colIdx == 18) {
      metaData.style = 'font-weight:bold;';
    }

    return value
      ? Math.round(value)
          .toFixed(1)
          .toString()
          .replace(/\B(?=(\d{3})+(?!\d))/g, ',')
      : '';
  },

  // number column Format renderer with merge
  onRenderer_number_merge: function (
    value,
    meta,
    record,
    rowIdx,
    colIdx,
    store,
    view
  ) {
    var first =
        !rowIdx ||
        store.getAt(rowIdx).get('MERGE_KEY') !==
          store.getAt(rowIdx - 1).get('MERGE_KEY'),
      last =
        rowIdx >= store.getCount() - 1 ||
        store.getAt(rowIdx).get('MERGE_KEY') !==
          store.getAt(rowIdx + 1).get('MERGE_KEY'),
      row_height = 20,
      padding = 6,
      height = 0,
      i;

    if (first) {
      i = rowIdx + 1;

      while (
        i < store.getCount() &&
        store.getAt(rowIdx) === store.getAt(i).get('MERGE_KEY')
      ) {
        i++;
      }

      height = row_height * (i - rowIdx) - padding + 'px';
      meta.attr = 'style="height:' + height + ';line-height:' + height + ';"';
    }

    return first
      ? Math.round(value)
          .toFixed(1)
          .toString()
          .replace(/\B(?=(\d{3})+(?!\d))/g, ',')
      : '';
  },

  // column merge
  onRenderer_merge: function (
    value,
    meta,
    record,
    rowIdx,
    colIdx,
    store,
    view
  ) {
    var first =
        !rowIdx ||
        store.getAt(rowIdx).get('MERGE_KEY') !==
          store.getAt(rowIdx - 1).get('MERGE_KEY'),
      last =
        rowIdx >= store.getCount() - 1 ||
        store.getAt(rowIdx).get('MERGE_KEY') !==
          store.getAt(rowIdx + 1).get('MERGE_KEY'),
      row_height = 20,
      padding = 6,
      height = 0,
      i;

    if (first) {
      i = rowIdx + 1;

      while (
        i < store.getCount() &&
        store.getAt(rowIdx) === store.getAt(i).get('MERGE_KEY')
      ) {
        i++;
      }

      height = row_height * (i - rowIdx) - padding + 'px';
      meta.attr = 'style="height:' + height + ';line-height:' + height + ';"';
    }

    return first ? value : '';
  },
  onRenderer_date_merge: function (
    value,
    meta,
    record,
    rowIdx,
    colIdx,
    store,
    view
  ) {
    var first =
        !rowIdx ||
        store.getAt(rowIdx).get('MERGE_KEY') !==
          store.getAt(rowIdx - 1).get('MERGE_KEY'),
      last =
        rowIdx >= store.getCount() - 1 ||
        store.getAt(rowIdx).get('MERGE_KEY') !==
          store.getAt(rowIdx + 1).get('MERGE_KEY'),
      row_height = 20,
      padding = 6,
      height = 0,
      i;

    if (first) {
      i = rowIdx + 1;

      while (
        i < store.getCount() &&
        store.getAt(rowIdx) === store.getAt(i).get('MERGE_KEY')
      ) {
        i++;
      }

      height = row_height * (i - rowIdx) - padding + 'px';
      meta.attr = 'style="height:' + height + ';line-height:' + height + ';"';
    }

    return first ? Ext.util.Format.date(value, 'Y-m-d') : '';
  },
  // 공정 Store Combo
  onSetCombo_TPR101: function () {
    var me = this,
      store = this.getViewModel().getStore('cboStore_WorkCenter'),
      cboPlant = me.getView().down('#cboPlant').getValue();

    store.load({
      params: {
        FACTORY_CODE: cboPlant,
      },
    });
  },
  onWorkCodeSet: function (field, record) {
    var me = this;
    me.getView().down('#searchWorkCode').setValue(record.get('WORK_CODE'));
    me.getView().down('#searchWorkName').setValue(record.get('WORK_NAME'));
  },
  onOpenWindow: function (field) {
    var me = this;

    if (field.itemId == 'searchWorkName') {
      const win = Ext.create('iPlusERP.view.PR.WPR100.WPR108_WIN01');

      win.getController().pCtrl = me;
      win.getController().pLocation = field;
      win.getController().pSingleFlag = true; // 단일여부
      win.getController().pOverapFlag = false; // 중복여부
      win.getController().pParam3 = field.getValue();

      win.show();
    }

    if (field.itemId == 'serchCustName') {
      const win = Ext.create('iPlusERP.view.common.window.AddCustomer');

      win.getController().pCtrl = me;
      win.getController().pLocation = field;
      win.getController().onSetSearchName(field.getValue());
      win.getController().pSingleFlag = false; //체크박스 추가
      win.show();
      win.setTitle('거래처');
    }
  },
  onExcel: function () {
    var me = this,
      grid = me.getView().down('#grid_01'),
      store = grid.getStore(),
      excelArray = [],
      win;

    if (store.getCount() < 1) {
      Ext.Msg.alert('알림', '데이터가 없습니다.');
      return;
    }

    grid.excelTitle = '생산계획vs실적[공정별]';
    excelArray.push(grid);

    if (!win) {
      win = Ext.create('iPlusERP.view.common.window.FrmSY112_Window');
      win.getController().pCtrl = me;
      win.getController().pLocation = '';
      win.getController().pParam1 = excelArray;
      win.getController().pParam2 = '';
      win.getController().onSetExcel();
    }
    win.show();
  },
});
