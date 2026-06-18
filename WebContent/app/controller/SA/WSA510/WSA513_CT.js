/***************************************************************************
 * 프로그램명 : 영업관리>매출관리> 세금계산서 발행 현황
 * 파  일  명 : WSA513_CT.js
 * 작  성  자 : 박선희
 * 작  성  일 : 2019.04.29
 * 수정이력 
 *    1. 2019.04.29
 *       - 수정자   : 박선희
 *       - 수정내역 : 

 * 설      명 : 세금계산서 발행 현황 controller
 ***************************************************************************/
Ext.define('iPlusERP.controller.SA.WSA510.WSA513_CT', {
  extend: 'Ext.app.ViewController',
  alias: 'controller.WSA513_CT',

  rSelectRecordCustomer: false,
  rSelectRecordMaterial: false,

  init: function () {
    this.control({
      WSA513_VW: {},
      'WSA513_VW menu': {
        show: this.onMenu_Show,
        click: this.onMenu_Click,
        mouseover: this.onMenu_MouseOver,
      },
      'WSA513_VW fieldset textfield': {
        specialkey: this.onKeyPress,
      },
      'WSA513_VW #tf_Search': {
        change: this.onChange,
      },
      'WSA513_VW button': {
        click: this.onBtn_Click,
      },
      'WSA513_VW #grid_Customer': {
        select: this.onSelect,
      },
      'WSA513_VW #grid_Material': {
        select: this.onSelect,
      },
    });
  },

  onKeyPress: function (textfield, event, options) {
    var me = this;

    if (event.getKey() == event.ENTER) {
      me.getView().down('#btn_Search').click();
    }
  },

  onSelect: function (grid, record, index, eOpts) {
    var me = this;
    me.rSelectRecord = record;
    if (grid.view.itemId == 'grid_Customer') {
      me.rSelectRecordCustomer = record;
    } else {
      me.rSelectRecordMaterial = record;
    }
  },

  onChange: function (field, value) {
    var me = this;

    field.getTrigger('clear')[value && value.length > 0 ? 'show' : 'hide']();
  },

  onView: function () {
    var me = this;

    var grid = me.getView().down('#grid_Customer');
    var store = me.getViewModel().getStore('store_01');
    store.load({
      params: {
        ISSUE_DATE_FROM: Ext.util.Format.date(
          me.getView().down('#df_Search01_FromDate').getValue(),
          'Ymd'
        ),
        ISSUE_DATE_TO: Ext.util.Format.date(
          me.getView().down('#df_Search01_ToDate').getValue(),
          'Ymd'
        ),
        CUSTOMER_NAME: me.getView().down('#serchCustName').getValue()
          ? me.getView().down('#serchCustName').getValue()
          : '',
        BUSINESS_NO: me.getView().down('#searchTaxbillNo').getValue()
          ? me.getView().down('#searchTaxbillNo').getValue()
          : '',
        TAXBILL_NO: me.getView().down('#searchBusinessNo').getValue()
          ? me.getView().down('#searchBusinessNo').getValue()
          : '',
      },

      callback: function (records, op, success) {
        if (success) {
          if (records.length == 0) {
            return;
          }

          const findRecord = store.findRecord(
            'TAXBILL_NO',
            me.rTaxBillNo ? me.rTaxBillNo : '',
            0,
            false,
            false,
            true
          );

          me.rSelectRecordCustomer = findRecord ? findRecord : store.getAt(0);

          grid.setSelection(me.rSelectRecordCustomer);
          grid.getView().focusRow(me.rSelectRecordCustomer, true);

          me.onViewMaterial();
        }
      },
    });
  },

  onViewMaterial: function () {
    var me = this;

    var grid = me.getView().down('#grid_Material');
    var store = me.getViewModel().getStore('store_02');

    store.load({
      params: {
        ISSUE_DATE_FROM: Ext.util.Format.date(
          me.getView().down('#df_Search02_FromDate').getValue(),
          'Ymd'
        ),
        ISSUE_DATE_TO: Ext.util.Format.date(
          me.getView().down('#df_Search02_ToDate').getValue(),
          'Ymd'
        ),
        SHIPPING_DATE_FROM: me
          .getView()
          .down('#df_Search03_FromDate')
          .getValue()
          ? Ext.util.Format.date(
              me.getView().down('#df_Search03_FromDate').getValue(),
              'Ymd'
            )
          : '',
        SHIPPING_DATE_TO: me.getView().down('#df_Search03_ToDate').getValue()
          ? Ext.util.Format.date(
              me.getView().down('#df_Search03_ToDate').getValue(),
              'Ymd'
            )
          : '',

        CUSTOMER_NAME: me.getView().down('#serchCust').getValue()
          ? me.getView().down('#serchCust').getValue()
          : '',
        ITEM_CODE: me.getView().down('#searchMaterialCode').getValue()
          ? me.getView().down('#searchMaterialCode').getValue()
          : '',
        ITEM_NAME: me.getView().down('#searchMaterialName').getValue()
          ? me.getView().down('#searchMaterialName').getValue()
          : '',
        ITEM_SPEC: me.getView().down('#searchMateriaSpec').getValue()
          ? me.getView().down('#searchMateriaSpec').getValue()
          : '',
        DEPT_NAME: me.getView().down('#searchDeptName').getValue()
          ? me.getView().down('#searchDeptName').getValue()
          : '',
        ORDER_NO: me.getView().down('#searchOrderNo').getValue()
          ? me.getView().down('#searchOrderNo').getValue()
          : '',
        SALES_CHARGE: me.getView().down('#searchSalesName').getValue()
          ? me.getView().down('#searchSalesName').getValue()
          : '',
        SHIPPING_NO: me.getView().down('#searchShippingNo').getValue()
          ? me.getView().down('#searchShippingNo').getValue()
          : '',
        BUSINESS_NO: me.getView().down('#searchBusinessNo2').getValue()
          ? me.getView().down('#searchBusinessNo2').getValue()
          : '',
        TAXBILL_NO: me.getView().down('#searchTaxbillNo2').getValue()
          ? me.getView().down('#searchTaxbillNo2').getValue()
          : '',
        PLANT_CODE: me.getView().down('#cboPlant').getValue()
          ? me.getView().down('#cboPlant').getValue().toString()
          : '',
        CREDIT_CODE: me.getView().down('#cboCreditCode').getValue()
          ? me.getView().down('#cboCreditCode').getValue().toString()
          : '',
      },

      callback: function (records, op, success) {
        if (success) {
          if (records.length == 0) {
            return;
          }

          const findRecord = store.findRecord(
            'TAXBILL_NO',
            me.rTaxBillNo ? me.rTaxBillNo : '',
            0,
            false,
            false,
            true
          );

          me.rSelectRecordMaterial = findRecord ? findRecord : store.getAt(0);

          grid.setSelection(me.rSelectRecordMaterial);
          grid.getView().focusRow(me.rSelectRecordMaterial, true);
        }
      },
    });
  },
  onBtn_Click: function (btn) {
    var me = this;

    switch (btn.itemId) {
      case 'btn_Apply': {
        me.onBtn_Menu_Click(btn); // 접수일 적용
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
      case 'btn_Move_WSA501': {
        me.onBtn_Move_WSA501(btn); // 세금계산서 발행으로 이동
        break;
      }
    }
  },

  // 세금계산서 발행으로 이동
  onBtn_Move_WSA501: function (btn) {
    var me = this;
    var mRecord = false;

    if (btn.up('grid') == 'grid_Customer') {
      mRecord = me.rSelectRecordCustomer;
    } else {
      mRecord = me.rSelectRecordMaterial;
    }
    if (!mRecord) {
      Ext.Msg.alert('알림', '세금계산서 내역을 선택하세요.');
      return;
    }

    var tabPanel = Ext.getCmp('ContentPanel');

    var tree = Ext.ComponentQuery.query('Tree')[0];
    var store = tree.getStore();

    var childNode = store.findRecord('viewType', 'WSA501_VW');
    if (!childNode) {
      onCreateTap('WSA501_VW', '세금계산서발행');
      tabPanel.getActiveTab().getController().rSelectRecord = mRecord;
      tabPanel.getActiveTab().getController().onView2(mRecord);
      return;
    }

    var parentNode = store.findRecord('id', childNode.get('MOCODE'));
    parentNode.expand(false, function (aoChildren) {
      tree.getSelectionModel().select(childNode);
      iPlusERP
        .getApplication()
        .getController('Root')
        .onCallTreeDoublClick(childNode);
      tabPanel.getActiveTab().getController().rSelectRecord = mRecord;
      tabPanel.getActiveTab().getController().onView2(mRecord);
    });
  },
  onExcel: function (btn) {
    var me = this;

    var grid = me.getView().down('#grid_01');
    var store = grid.getStore();

    if (store.getCount() > 0) {
      grid.saveDocumentAs({
        type: 'xlsx',
        title: '세금계산서발행현황 리스트',
        fileName: '세금계산서발행현황 리스트.xlsx',
        includeSummary: true,
      });
    }
  },

  onBtn_Menu_Click: function (menu) {
    var me = this;

    var btn = menu.up('button');

    if (btn.itemId == 'btn_SearchDate01' || btn.itemId == 'btn_SearchDate02') {
      me.onSet_BtnText(btn, '발행일', menu);
    } else if (btn.itemId == 'btn_SearchDate03') {
      me.onSet_BtnText(btn, '출고일', menu);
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
        fromDate.setDate(fromDate.getDate());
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

    if (btn.up('grid').itemId == 'grid_Customer') {
      var search1 = me.getView().down('#serchCustName').getValue(),
        search2 = me.getView().down('#searchTaxbillNo').getValue(),
        search3 = me.getView().down('#searchBusinessNo').getValue();

      if (search1 || search2 || search3) {
        btn.up('button').setText('검색어 설정됨');
      } else {
        btn.up('button').setText('검색어');
      }
    } else if (btn.up('grid').itemId == 'grid_Material') {
      var search4 = me.getView().down('#serchCust').getValue();
      var search5 = me.getView().down('#searchMaterialCode').getValue();
      var search6 = me.getView().down('#searchMaterialName').getValue();
      var search7 = me.getView().down('#searchMateriaSpec').getValue();
      var search8 = me.getView().down('#searchDeptName').getValue();
      var search9 = me.getView().down('#searchSalesName').getValue();
      var search10 = me.getView().down('#searchTaxbillNo').getValue();
      var search11 = me.getView().down('#searchOrderNo').getValue();
      var search12 = me.getView().down('#searchShippingNo').getValue();
      var search13 = me.getView().down('#searchBusinessNo2').getValue();

      if (
        search4 ||
        search5 ||
        search6 ||
        search7 ||
        search8 ||
        search9 ||
        search10 ||
        search11 ||
        search12 ||
        search13
      ) {
        btn.up('button').setText('검색어 설정됨');
      } else {
        btn.up('button').setText('검색어');
      }
    }

    var menu = btn.up('toolbar').ownerCt;
    menu.hide();

    me.onView();
  },

  onReset_SearchField: function (btn) {
    var me = this;

    btn.up('button').setText('검색어');
    if (btn.up('grid').itemId == 'grid_Customer') {
      me.getView().down('#serchCustName').setValue('');
      me.getView().down('#searchTaxbillNo').setValue('');
      me.getView().down('#searchBusinessNo').setValue('');
    } else if (btn.up('grid').itemId == 'grid_Material') {
      me.getView().down('#serchCust').setValue('');
      me.getView().down('#searchMaterialCode').setValue('');
      me.getView().down('#searchMaterialName').setValue('');
      me.getView().down('#searchMateriaSpec').setValue('');
      me.getView().down('#searchDeptName').setValue('');
      me.getView().down('#searchSalesName').setValue('');
      me.getView().down('#searchTaxbillNo2').setValue('');
      me.getView().down('#searchOrderNo').setValue('');
      me.getView().down('#searchShippingNo').setValue('');
      me.getView().down('#searchBusinessNo2').setValue('');
    }
  },

  onView_OptionField: function (btn) {
    var me = this;

    var opt1 = me.getView().down('#cboPlant').getValue(),
      opt2 = me.getView().down('#cboCreditCode').getValue();

    if (opt1 || opt2) {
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

    me.getView().down('#cboPlant').setValue(null);
    me.getView().down('#cboCreditCode').setValue(null);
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

  onClearTriggerClick: function (field) {
    var me = this;

    field.setValue();

    me.onView();
  },
});
