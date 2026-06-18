/***************************************************************************
 * 프로그램명 : 품질관리>자재검사>수입검사현황
 * 파  일  명 : WQC303_CT.js
 * 작  성  자 : 김정홍
 * 작  성  일 : 2024.12.17
 * 수정이력
 *    1.
 *       - 수정자   :
 *       - 수정내역 :
 * 설      명 : 수입검사현황 조회 및 변경하는 controller
 ***************************************************************************/

Ext.define('iPlusERP.controller.QC.WQC300.WQC303_CT', {
  extend: 'Ext.app.ViewController',

  alias: 'controller.WQC303_CT',

  rSelect: 0,
  rRecord: false,

  init: function () {
    this.control({
      'WQC303_VW #grid_01': {
        select: this.onSelect,
      },
      'WQC303_VW menu': {
        show: this.onMenu_Show,
        click: this.onMenu_Click,
        mouseover: this.onMenu_MouseOver,
      },
      'WQC303_VW button': {
        click: this.onBtn_Click,
      },
    });

    this.onInit();
  },

  /*-------------------------------------------------------------------------
   * 이벤트명 : onInit()
   * 내용설명 :
   *-------------------------------------------------------------------------*/
  onInit: function () {
    var me = this;

    me.onSet_ErrorExe();
    me.onSet_WareHouse();
    // me.getView().down('#cboPlant').setValue(gPlantCode);
    // me.getView().down('#cboPlant').setValue(['001', '002', '003']);
  },

  /*-------------------------------------------------------------------------
   * 이벤트명 : onSet_ErrorExe()
   * 내용설명 : 부합처리 세팅
   *-------------------------------------------------------------------------*/
  onSet_ErrorExe: function () {
    var me = this;

    var store = this.getViewModel().getStore('storeCombo_ErrorExe');
    store.load({
      params: {
        SYS_ID: window.localStorage.getItem('sysId'),
        LANG_CD: window.localStorage.getItem('lang'),
        CODE_ID1: '432',
      },
      callback: function (records, operation, success) {
        if (success) {
        }
      },
    });
  },

  /*-------------------------------------------------------------------------
   * 이벤트명 : onSet_WareHouse()
   * 내용설명 : 창고 세팅
   *-------------------------------------------------------------------------*/
  onSet_WareHouse: function () {
    var me = this;
    var store = this.getViewModel().getStore('panelStore_WareHouse_01');
    store.load({
      callback: function (records, op, success) {
        if (success) {
          if (records.length == 0) {
            return;
          }
        }
      },
    });
  },

  onSelect: function (grid, record, index, eOpts) {
    var me = this;

    me.rSelect = index;
    me.rRecord = record;
    me.onView_grid02();
    me.onView_grid03();

    me.getView()
      .down('#ADD_INSPECT_NO')
      .setValue(me.rRecord.get('ADD_INSPECT_NO'));
    me.getView()
      .down('#ADD_INSPECT_DATE')
      .setValue(
        me.rRecord.get('ADD_INSPECT_DATE')
          ? me.rRecord.get('ADD_INSPECT_DATE')
          : getServerDate,
      );
    me.getView().down('#NGD_QTY').setValue(me.rRecord.get('ADD_INSPECT_VALUE'));
  },

  // 조회버튼 클릭
  onView: function () {
    var me = this,
      grid = me.getView().down('#grid_01'),
      store = me.getViewModel().getStore('gridStore_01'),
      INSPECT_DATE_FROM = Ext.util.Format.date(
        me.getView().down('#df_Search01_FromDate').getValue(),
        'Ymd',
      ),
      INSPECT_DATE_TO = Ext.util.Format.date(
        me.getView().down('#df_Search01_ToDate').getValue(),
        'Ymd',
      ),
      FAKEINPUT_DATE_FROM = Ext.util.Format.date(
        me.getView().down('#df_Search02_FromDate').getValue(),
        'Ymd',
      ),
      FAKEINPUT_DATE_TO = Ext.util.Format.date(
        me.getView().down('#df_Search02_ToDate').getValue(),
        'Ymd',
      ),
      search_item = me.getView().down('#SearchItem').getValue(),
      purchaseOrderNo = me.getView().down('#searchPurchaseOrderNo').getValue(),
      orderNo = me.getView().down('#searchOrderNo').getValue(),
      fakeOrderNo = me.getView().down('#searchFakeOrderNo').getValue(),
      PlANT_CODE = me.getView().down('#cboPlant').getValue().toString(),
      WareHouse_Out = me
        .getView()
        .down('#cbo_WareHouse_Out')
        .getValue()
        .toString(),
      error_Exe = me.getView().down('#cboError_Exe').getValue(),
      search_cust_code = me.getView().down('#searchCustomerCode').getValue(),
      search_item_code = me.getView().down('#SearchMaterialCode').getValue(),
      TorderNo = me.getView().down('#SearchTorderNo').getValue();

    store.load({
      params: {
        FACTORY_CODE: gFactoryCode,
        INSPECT_DATE_FROM: INSPECT_DATE_FROM,
        INSPECT_DATE_TO: INSPECT_DATE_TO,
        FAKEINPUT_DATE_FROM: FAKEINPUT_DATE_FROM,
        FAKEINPUT_DATE_TO: FAKEINPUT_DATE_TO,
        SEARCH_ITEM: search_item,
        PURCHASEORDERNO: purchaseOrderNo,
        ORDER_NO: orderNo,
        FAKEORDERNO: fakeOrderNo,
        PLANT_CODE: PlANT_CODE,
        WAREHOUSE_OUT: WareHouse_Out,
        ERROR_EXE: error_Exe,
        SEARCH_CUST_CODE: search_cust_code,
        SEARCH_ITEM_CODE: search_item_code,
        TORDERNO: TorderNo,
      },
      callback: function (records, op, success) {
        if (success) {
          if (records.length > 0) {
            grid.getSelectionModel().select(me.rSelect);
          }
        }
      },
    });
  },

  onView_grid02: function () {
    var me = this,
      grid = me.getView().down('#grid_02'),
      store = me.getViewModel().getStore('gridStore_02'),
      sm = me.getView().down('#grid_01').getSelectionModel().getSelection()[0];

    store.load({
      params: {
        FACTORY_CODE: gFactoryCode,
        INSPECT_NO: me.rRecord.get('INSPECT_NO'),
        INSPECT_SEQNO: me.rRecord.get('INSPECT_SEQNO'),
        INSPECT_CODE: me.rRecord.get('INSPECT_CODE'),
      },
      callback: function (records, op, success) {
        if (success) {
        }
      },
    });
  },

  onView_grid03: function () {
    var me = this,
      grid = me.getView().down('#grid_03'),
      store = me.getViewModel().getStore('gridStore_03'),
      sm = me.getView().down('#grid_01').getSelectionModel().getSelection()[0],
      cust_params = {
        FACTORY_CODE: gFactoryCode,
        INSPECT_NO: me.rRecord.get('ADD_INSPECT_NO'),
        INSPECT_SEQNO: me.rRecord.get('INSPECT_SEQNO'),
      };

    store.load({
      params: cust_params,
      callback: function (records, op, success) {
        if (success) {
        }
      },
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

    if (item && item.xtype == 'textfield') {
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

  onBtn_Click: function (btn) {
    var me = this;

    switch (btn.itemId) {
      case 'btn_Apply':
      case 'btn_Apply2': {
        me.onBtn_Menu_Click(btn);
        break;
      }
      case 'btn_Search': {
        me.onView_SearchField(btn);
        break;
      }
      case 'btn_SearchReset': {
        me.onReset_SearchField(btn);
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
      // grid_03
      case 'btn_onReg': {
        me.btn_onReg(btn);
        break;
      }
      case 'btn_onDelete': {
        me.btn_onDelete(btn);
        break;
      }
    }
  },

  onKeyPress: function (textfield, event, options) {
    var me = this,
      btn = me.getView().down('#btn_Search');

    if (event.getKey() == event.ENTER) {
      this.onView_SearchField(btn);
    }
  },

  onClearTriggerClick: function (field) {
    var me = this;

    field.setValue('');
  },

  onBtn_Menu_Click: function (menu) {
    var me = this,
      btn = menu.up('button');

    if (btn.itemId == 'btn_SearchDate01') {
      me.onSet_BtnText(btn, '검사일', menu);
    } else if (btn.itemId == 'btn_SearchDate02') {
      me.onSet_BtnText(btn, '가입고일', menu);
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

      if (btn.itemId == 'btn_SearchDate02') {
        fromDate = null;
        toDate = null;
      }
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

    me.onView();
  },

  onView_SearchField: function (btn) {
    var me = this,
      search1 = me.getView().down('#SearchItem').getValue(),
      search2 = me.getView().down('#searchPurchaseOrderNo').getValue(),
      search3 = me.getView().down('#searchOrderNo').getValue(),
      search4 = me.getView().down('#searchFakeOrderNo').getValue(),
      menu = btn.up('toolbar').ownerCt;

    if (search1 || search2 || search3 || search4) {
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

    me.getView().down('#SearchItem').setValue('');
    me.getView().down('#searchPurchaseOrderNo').setValue('');
    me.getView().down('#searchOrderNo').setValue('');
    me.getView().down('#searchFakeOrderNo').setValue('');
  },

  onView_OptionField: function (btn) {
    var me = this,
      opt1 = me.getView().down('#cboPlant').getValue(),
      opt2 = me.getView().down('#cbo_WareHouse_Out').getValue(),
      opt3 = me.getView().down('#cboError_Exe').getValue(),
      opt4 = me.getView().down('#searchCustomer').getValue(),
      opt5 = me.getView().down('#SearchMaterialCode').getValue(),
      opt6 = me.getView().down('#SearchTorderNo').getValue(),
      menu = btn.up('toolbar').ownerCt;

    if (opt1 || opt2 || opt3 || opt4 || opt5 || opt6) {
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

    me.getView().down('#cboPlant').setValue(gPlantCode);
    me.getView().down('#cbo_WareHouse_Out').setValue(null);
    me.getView().down('#cboError_Exe').setValue(null);
    me.getView().down('#searchCustomer').setValue(null);
    me.getView().down('#SearchMaterialCode').setValue(null);
    me.getView().down('#SearchTorderNo').setValue(null);
  },

  onSearchCustomer: function (field) {
    var me = this;

    const win = Ext.create('iPlusERP.view.common.window.AddCustomer');
    win.getController().pCtrl = me;
    win.getController().pLocation = field;
    win.getController().onSetSearchName(field.getValue());
    win.setTitle('거래처 선택');
    win.getController().onView();
    win.show();
  },

  onSetSingleCustomer: function (field, record) {
    var me = this;

    me.getView().down('#searchCustomer').setValue(record.get('CUSTOMER_NAME'));
    me.getView()
      .down('#searchCustomerCode')
      .setValue(record.get('CUSTOMER_CODE'));
  },

  onKeyUpMaterial: function (field, event) {
    var me = this;

    if (event.getKey() == event.ENTER) {
      me.onSearchMaterial(field);
    }
  },

  onSearchMaterial: function (field) {
    var me = this;

    const win = Ext.create('iPlusERP.view.common.window.AddMaterial');

    win.getController().pCtrl = me;
    win.getController().pLocation = field;
    win.getController().pSingleFlag = true; // 단일여부
    win.getController().pOverapFlag = false; // 중복여부
    win.getController().pParam3 = field.getValue();
    win.setTitle('품목코드 선택');
    win.getController().onView();

    win.show();
  },

  // tab => PackingList 조회 => 품목코드
  onSetSingleMaterial: function (field, record) {
    var me = this;
    me.getView()
      .down('#SearchMaterialCode')
      .setValue(record.get('MATERIAL_CODE').trim());
  },

  onOpenWindow: function (c) {
    var me = this;
    var win = Ext.create('Ext.window.Window', {
      title: '수주/생산No 조회',
      width: '80%',
      height: '80%',
      closeToolText: '닫기',
      layout: 'fit',
      modal: true,
      resizable: false,
      scrollable: true,
      monitorResize: true,
      items: [
        {
          xtype: 'WSA303_VW',
          columns: [],
        },
      ],
    });
    win.show();
    win.down('commonToolbar2').setHidden(true);
    win.down('#btn_Move_WSA311').setHidden(true);
    win.down('#btn_Move_WCS503').setHidden(true);
    // 'CNT' 컬럼을 히든시킨다
    win
      .down('#gridOrderList')
      .columnManager.getHeaderByDataIndex('CNT')
      .setHidden(true);
    // 'DIVIDED' 컬럼을 히든시킨다
    win
      .down('#gridOrderList')
      .columnManager.getHeaderByDataIndex('DIVIDED')
      .setHidden(true);

    win
      .down('#gridOrderList')
      .on('itemdblclick', function (view, record, item, index, e, eOpts) {
        var textfield = me.getView().down('#SearchTorderNo');
        textfield.setValue(record.get('ORDER_NO'));
        win.close();
      });
  },

  btn_onReg: function (btn) {
    var me = this,
      grid = me.getView().down('#grid_03'),
      store = me.getViewModel().getStore('gridStore_03');

    if (!me.getView().down('#NGD_QTY').getValue()) {
      Ext.Msg.alert('알림', '부적합량을 입력하세요.');
      return;
    }

    var isThere = false;
    var items = [];

    store.each(function (record) {
      if (record.get('SELECT')) {
        isThere = true;

        record.set('FACTORY_CODE', gFactoryCode);
        record.set('INSPECT_VALUE', me.rRecord.get('INSPECT_QTY'));
        record.set('OPMAN_CODE', gUserId);
        record.set('IUD', 'IU');

        items.push(record.data);
      }
    });

    if (!isThere) {
      Ext.Msg.alert('알림', '대상을 선택하세요.');
      return;
    }

    Ext.MessageBox.show({
      title: replaceLocale(TITLE_INFO),
      msg: replaceLocale('저장하시겠습니까?'),
      buttons: Ext.Msg.YESNO,
      icon: Ext.MessageBox.INFO,
      fn: function (btn) {
        if (btn == 'yes') {
          me.getView().getEl().mask(replaceLocale('데이터 처리중..'));

          me.rRecord.set('FACTORY_CODE', gFactoryCode);
          me.rRecord.set(
            'ADD_NGD_QTY',
            me.getView().down('#NGD_QTY').getValue(),
          );

          me.rRecord.set(
            'ADD_INSPECT_NO',
            me.rRecord.get('ADD_INSPECT_NO')
              ? me.rRecord.get('ADD_INSPECT_NO')
              : '',
          );
          me.rRecord.set(
            'ADD_INSPECT_DATE',
            Ext.util.Format.date(
              me.getView().down('#ADD_INSPECT_DATE').getValue(),
              'Ymd',
            ),
          );
          me.rRecord.set('INSPECT_NO', me.rRecord.get('INSPECT_NO'));
          me.rRecord.set('INSPECT_SEQNO', me.rRecord.get('INSPECT_SEQNO'));

          me.rRecord.set('OPMAN_CODE', gUserId);
          me.rRecord.set('IUD', 'IU');

          Ext.Ajax.request({
            method: 'POST',
            url: Ext.manifest.api_url + '/com/QC/WQC300/jvWQC303_03_IUD',
            params: {
              TQC411VO: Ext.encode(me.rRecord.data), // 메인기안
              TQC411DVO: Ext.encode(items), // 결재선
            },
            success: function (response) {
              var obj = response.responseText
                ? Ext.JSON.decode(response.responseText)
                : response.responseJson;
              if (obj && obj.success == 'false') {
                me.getView().getEl().unmask();
                Ext.MessageBox.show({
                  title: TITLE_ERROR,
                  msg: obj.message,
                  icon: Ext.MessageBox.ERROR,
                  buttons: Ext.Msg.OK,
                });
                return;
              }

              showToast(TITLE_INFO, MESSAGE_REG);
              me.onView();
            },
            callback: function () {
              me.getView().getEl().unmask();
            },
          });
        }
      },
    });

    // store.sync({
    //   success: function (batch, options) {
    //     showToast('알림', '저장되었습니다.');
    //     store.load();
    //   },
    //   failure: function (batch, options) {
    //     showToast('알림', '저장에 실패했습니다.');
    //   },
    //   callback: function (batch, options) {},
    // });
  },

  btn_onDelete: function (btn) {
    var me = this;

    Ext.MessageBox.show({
      title: replaceLocale(TITLE_INFO),
      msg: replaceLocale('삭제하시겠습니까?'),
      buttons: Ext.Msg.YESNO,
      icon: Ext.MessageBox.INFO,
      fn: function (btn) {
        if (btn == 'yes') {
          me.getView().getEl().mask(replaceLocale('데이터 처리중..'));

          me.rRecord.set('FACTORY_CODE', gFactoryCode);
          me.rRecord.set(
            'ADD_NGD_QTY',
            me.getView().down('#NGD_QTY').getValue(),
          );

          me.rRecord.set(
            'ADD_INSPECT_NO',
            me.rRecord.get('ADD_INSPECT_NO')
              ? me.rRecord.get('ADD_INSPECT_NO')
              : '',
          );
          me.rRecord.set(
            'ADD_INSPECT_DATE',
            Ext.util.Format.date(
              me.getView().down('#ADD_INSPECT_DATE').getValue(),
              'Ymd',
            ),
          );
          me.rRecord.set('INSPECT_NO', me.rRecord.get('INSPECT_NO'));
          me.rRecord.set('INSPECT_SEQNO', me.rRecord.get('INSPECT_SEQNO'));

          me.rRecord.set('OPMAN_CODE', gUserId);
          me.rRecord.set('IUD', 'D');

          Ext.Ajax.request({
            method: 'POST',
            url: Ext.manifest.api_url + '/com/QC/WQC300/jvWQC303_03_IUD',
            params: {
              TQC411VO: Ext.encode(me.rRecord.data), // 메인기안
            },
            success: function (response) {
              var obj = response.responseText
                ? Ext.JSON.decode(response.responseText)
                : response.responseJson;
              if (obj && obj.success == 'false') {
                me.getView().getEl().unmask();
                Ext.MessageBox.show({
                  title: TITLE_ERROR,
                  msg: obj.message,
                  icon: Ext.MessageBox.ERROR,
                  buttons: Ext.Msg.OK,
                });
                return;
              }

              showToast(TITLE_INFO, MESSAGE_REG);
              me.onView();
            },
            callback: function () {
              me.getView().getEl().unmask();
            },
          });
        }
      },
    });
  },
});
