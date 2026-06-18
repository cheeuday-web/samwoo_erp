/***************************************************************************
 * 프로그램명 : 생산관리 > 생산실적관리 > 생산입고현황
 * 파  일  명 : WPR504Controller.js
 * 작  성  자 : 김남기
 * 작  성  일 : 2020.01.02
 * 수정이력 
 *    1. 2020.01.02
 *       - 수정자   : 김남기
 *       - 수정내역 : 

 * 설      명 : 생산입고현황 
 ***************************************************************************/

Ext.define('iPlusERP.controller.PR.WPR500.WPR504Controller', {
  extend: 'Ext.app.ViewController',

  alias: 'controller.WPR504',

  rClickField: false,

  init: function () {
    this.control({
      //                'WPR504_VW': {
      //                    show: this.onShow
      //                },
      'WPR504_VW menu': {
        show: this.onMenu_Show,
        click: this.onMenu_Click,
        mouseover: this.onMenu_MouseOver,
      },
      'WPR504_VW combo': {
        change: this.onChange,
      },
      'WPR504_VW checkboxfield': {
        change: this.onChange,
      },
      'WPR504_VW button': {
        click: this.onBtnClick,
      },
    });

    //        onSetCommonCombo(this, 'cboStore_Plant', '131'); 		// 사업장
    this.onSet_cboStore_Plant(); // 사업장
  },

  onSet_cboStore_Plant: function () {
    var me = this;
    var store = this.getViewModel().getStore('cboStore_Plant');
    store.load({
      params: {
        SYS_ID: window.localStorage.getItem('sysId'),
        LANG_CD: window.localStorage.getItem('lang'),
        CODE_ID1: '131',
      },
      callback: function (records, operation, success) {
        if (success) {
          me.getView().down('#cboPlant').setStore(store);
          me.getView().down('#cboPlant').setValue(store.getAt(0));
        }
      },
    });
  },

  //    onShow: function () {
  //        var me = this;
  //
  //        me.getView().down('#cboPlant').setValue(gFactoryCode); // 사업장
  //        me.getView().down('#cboStateGbn').setValue('2');
  //        //		me.onView();
  //    },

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
      plant_code = me.getView().down('#cboPlant').getValue().toString(),
      order_date_from = Ext.util.Format.date(
        me.getView().down('#df_Search01_FromDate').getValue(),
        'Ymd'
      ),
      order_date_to = Ext.util.Format.date(
        me.getView().down('#df_Search01_ToDate').getValue(),
        'Ymd'
      ),
      prod_date_from = Ext.util.Format.date(
        me.getView().down('#df_Search02_FromDate').getValue(),
        'Ymd'
      ),
      prod_date_to = Ext.util.Format.date(
        me.getView().down('#df_Search02_ToDate').getValue(),
        'Ymd'
      ),
      item_name = me.getView().down('#serchSaleCustName').getValue(),
      customer_name = me.getView().down('#serchCustName').getValue(),
      order_no = me.getView().down('#serchOrderNo').getValue(),
      state_gbn = me.getView().down('#cboStateGbn').getValue(),
	  prod_gbn = me.getView().down('#cboProdGbn').getValue(),
      order_date_flag = true,
      prod_date_flag = false;

    order_date_flag = order_date_to && order_date_to != '' ? true : false;
    order_date_flag =
      prod_date_to && prod_date_to != '' ? false : order_date_flag;
    prod_date_flag = prod_date_to && prod_date_to != '' ? true : false;
    plant_code = !plant_code ? '' : plant_code;
    console.log(plant_code);
    if (!order_date_flag && !prod_date_flag) {
      Ext.Msg.alert(
        '알림',
        '수주일자/생산완료일자 중 하나를 반드시 선택해주세요.'
      );
      return;
    }

    store.load({
      params: {
        FACTORY_CODE: gFactoryCode,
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
		PROD_GBN: prod_gbn,
        PLANT_CODE: plant_code,
        SEARCH_ITEM_NAME: me.getView().down("#tf_Search").getValue(),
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
        me.onSet_BtnText(btn, '생산일', menu);
        break;
      }
      case 'btn_SearchDate02': {
        me.onSet_BtnText(btn, '입고일', menu);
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

    btn.setText(settingText);
    me.onView();
  },

  onView_OptionField: function (btn) {
    var me = this,
      menu = btn.up('toolbar').ownerCt,
      opt1 = me.getView().down('#cboPlant').getValue(),
      opt2 = me.getView().down('#cboStateGbn').getValue();

    if (opt1 || opt2) {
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
    me.getView().down('#cboStateGbn').setValue('2');
  },

  // clear Event
  onClearTrigger: function (field) {
    var me = this;

    switch (field.itemId) {
      case 'cboPlant': {
        field.setValue('');
        break;
      }
    }
  },

  onRenderer_number: function (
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

      meta.tdStyle = 'font-weight:bold;';
    }

    return first
      ? Math.round(value)
        .toString()
        .replace(/\B(?=(\d{3})+(?!\d))/g, ',')
      : '';
  },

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

    grid.excelTitle = '생산실적현황[공정별]';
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

  onMoveWPR506: function (grid, rowIndex, colIndex) {
    var me = this;
    grid.getSelectionModel().select(rowIndex);
    var sm = grid.getStore().getAt(rowIndex);

    console.log(sm);
    if (!sm) {
      Ext.Msg.alert('알림', '입고내역을 선택하세요.');
      return;
    }
    if (parseFloat(sm.get('INPUT_CNT')) === 0) {
      Ext.Msg.alert(
        replaceLocale('알림'),
        replaceLocale('제품이 입고되지 않아 이동할 수 없습니다.')
      );
      return;
    }

    var tabPanel = Ext.getCmp('ContentPanel');

    var tree = Ext.ComponentQuery.query('Tree')[0];
    var store = tree.getStore();

    var childNode = store.findRecord('viewType', 'WPR506_VW');
    if (!childNode) {
      var xtype = onCreateTap('WPR506_VW', '제품입고등록');
      //   tabPanel.getActiveTab().getController().rRecord = me.rRecord;
      //   tabPanel.getActiveTab().getController().onView2(me.rRecord.get("ORDER_NO"));
      tabPanel
        .getActiveTab()
        .getController()
        .onView2(sm.get('ORDER_NO'), sm.get('PROD_DATE'), sm.get('PROD_DATE'));
      return;
    }

    var parentNode = store.findRecord('id', childNode.get('MOCODE'));
    parentNode.expand(false, function (aoChildren) {
      tree.getSelectionModel().select(childNode);
      iPlusERP
        .getApplication()
        .getController('Root')
        .onCallTreeDoublClick(childNode);
      //   tabPanel.getActiveTab().getController().rRecord = me.rRecord;
      //   tabPanel.getActiveTab().getController().onView2(me.rRecord.get("ORDER_NO"));
      tabPanel
        .getActiveTab()
        .getController()
        .onView2(sm.get('ORDER_NO'), sm.get('PROD_DATE'), sm.get('PROD_DATE'));
    });
  },
});
