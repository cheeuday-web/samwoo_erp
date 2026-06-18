/***************************************************************************
 * 프로그램명 : 영업관리 > 출고관리 > 거래명세서 발행 (거래명세서 팝업창 ist등록
 * 파  일  명 : WSA405_WIN02Controller
 * 작  성  자 : 김유진
 * 작  성  일 : 
 * 테  이  블 :
 * 참조 테이블: 
 * 
 * 수정이력 
 *    1. 
 *       - 수정자   : 
 *       - 수정내역 : 

 * 설      명 : 거래명세서 팝업창 Controller
 ***************************************************************************/
Ext.define('iPlusERP.controller.SA.WSA400.WSA405_WIN02Controller', {
  extend: 'Ext.app.ViewController',
  alias: 'controller.WSA405_WIN02',

  pCtrl: false, // 호출한 부모 컨트롤
  pLocation: false, // 호출한 부모 컨트롤
  rSelectRecord: false,

  init: function () {
    this.control({
      WSA405_WIN02: {
        boxready: 'onBoxReady',
      },
      'WSA405_WIN02 menu': {
        show: this.onMenu_Show,
        click: this.onMenu_Click,
        mouseover: this.onMenu_MouseOver,
      },
      'WSA405_WIN02 button': {
        click: this.onBtn_Click,
      },
      'WSA405_WIN02 #gridshipOrder': {
        select: this.onSelect,
        cellclick: 'onCellClickShippingNo',
      },
    });
  },

  onBoxReady: function () {
    var me = this;
  },

  onSelect: function (rowmodel, record, index, eOpts) {
    var me = this;

    me.rSelectRecord = record;
  },

  onView: function () {
    var me = this;

    var grid = me.getView().down('#gridshipOrder');
    var store = me.getViewModel().getStore('storeshipOrder');

    store.load({
      params: {
        CUSTOMER_NAME: me.getView().down('#serchCustCode').getValue()
          ? me.getView().down('#serchCustCode').getValue()
          : '',
        DEPARTMENT_NAME: me.getView().down('#SearchDepartMent').getValue()
          ? me.getView().down('#SearchDepartMent').getValue()
          : '',
        BASE_NAME: me.getView().down('#serchBaseName').getValue()
          ? me.getView().down('#serchBaseName').getValue()
          : '',
        SHIPPING_DATE_FROM: Ext.util.Format.date(
          me.getView().down('#df_Search01_ToDate').getValue(),
          'Ymd'
        ),
        SHIPPING_DATE_T0: Ext.util.Format.date(
          me.getView().down('#df_Search01_FromDate').getValue(),
          'Ymd'
        ),
        LEAVE_DATE_FROM: me.getView().down('#df_Search02_ToDate').getValue()
          ? Ext.util.Format.date(
              me.getView().down('#df_Search02_ToDate').getValue(),
              'Ymd'
            )
          : '',
        LEAVE_DATE_T0: me.getView().down('#df_Search02_FromDate').getValue()
          ? Ext.util.Format.date(
              me.getView().down('#df_Search02_FromDate').getValue(),
              'Ymd'
            )
          : '',
        SHIPPING_NO: me.getView().down('#serchShippingNo').getValue()
          ? me.getView().down('#serchShippingNo').getValue()
          : '',
        PLANT_CODE: me.getView().down('#cboPlant').getValue()
          ? me.getView().down('#cboPlant').getValue().toString()
          : '',
        ORDER_GBN: me.getView().down('#cboOrderGbn2').getValue()
          ? me.getView().down('#cboOrderGbn2').getValue().toString()
          : '',
        PRINT_FLAG: me.getView().down('#cboPrintFlag').getValue(),
      },
      callback: function (records, op, success) {
        if (success) {
          if (records.length == 0) {
            return;
          }

          const findRecord = store.findRecord(
            'SHIPPING_NO',
            me.rSelectRecord ? me.rSelectRecord.get('SHIPPING_NO') : '',
            0,
            false,
            false,
            true
          );

          me.rSelectRecord = findRecord ? findRecord : store.getAt(0);

          grid.setSelection(me.rSelectRecord);
          grid.getView().focusRow(me.rSelectRecord, true);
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
  },

  onMenu_Click: function (menu, item) {
    var me = this;

    var btn = menu.up('button');
    if (!btn || !btn.ytype) {
      return;
    }
  },

  onMenu_MouseOver: function (menu, item) {
    var me = this;

    var btn = menu.up('button');
    if (!btn || !btn.ytype) {
      return;
    }
  },

  onBtn_Click: function (btn) {
    var me = this;

    switch (btn.itemId) {
      case 'btn_Apply': {
        me.onBtn_Menu_Click(btn); // 접수일 적용
        break;
      }
      case 'btn_Apply2': {
        me.onBtn_Menu_Click(btn); // 반출일 적용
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
    }
  },
  onBtn_Menu_Click: function (menu) {
    var me = this;

    var btn = menu.up('button');

    if (btn.itemId == 'btn_SearchDate01' || btn.itemId == 'btn_SearchDate04') {
      me.onSet_BtnText(btn, '출고일', menu);
    } else if (btn.itemId == 'btn_SearchDate02') {
      me.onSet_BtnText(btn, '납기일', menu);
    }
  },

  onSet_BtnText: function (btn, defaultText, menu) {
    var me = this;

    var settingDate = getServerDateSync(),
      toDate = getServerDateSync(),
      fromDate = getServerDateSync(),
      gubun = menu.gubun;

    if (gubun == '00') {
      settingText = defaultText;
      toDate.setMonth(toDate.getMonth() - 1);

      if (
        btn.itemId == 'btn_SearchDate02' ||
        btn.itemId == 'btn_SearchDate03'
      ) {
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
        toDate.setDate(toDate.getDate());
      } else if (gubun == '02') {
        toDate.setDate(toDate.getDate() - 7);
      } else if (gubun == '03') {
        toDate.setMonth(toDate.getMonth() - 1);
      } else if (gubun == '04') {
        toDate.setFullYear(toDate.getFullYear() - 1);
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
        Ext.util.Format.date(toDate, 'Y/m/d') +
        '~' +
        Ext.util.Format.date(fromDate, 'Y/m/d');
    }

    btn.setText(settingText);

    if (btn.itemId == 'btn_SearchDate04') {
      if (me.rSelectRecord) {
        me.onView_TCS2();
      }
      return;
    }

    me.onView();
  },

  onView_SearchField: function (btn) {
    var me = this;

    var search1 = me.getView().down('#SearchDepartMent').getValue(),
      search2 = me.getView().down('#serchBaseName').getValue(),
      search3 = me.getView().down('#serchShippingNo').getValue();

    if (search2 || search3 || search1) {
      btn.up('button').setText('검색어 설정됨');
    } else {
      btn.up('button').setText('검색어');
    }

    var menu = btn.up('toolbar').ownerCt;
    menu.hide();

    me.onView();
  },

  onReset_SearchField: function (btn) {
    var me = this;

    btn.up('button').setText('검색어');

    me.getView().down('#SearchDepartMent').setValue('');
    me.getView().down('#serchBaseName').setValue('');
    me.getView().down('#serchShippingNo').setValue('');
  },

  onView_OptionField: function (btn) {
    var me = this;

    var opt1 = me.getView().down('#serchCustCode').getValue(),
      opt2 = me.getView().down('#serchCustName').getValue(),
      opt3 = me.getView().down('#cboPlant').getValue(),
      opt4 = me.getView().down('#cboOrderGbn2').getValue(),
      opt5 = me.getView().down('#cboPrintFlag').getValue();

    if (opt1 || opt2 || opt3 || opt4 || opt5) {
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

    me.getView().down('#serchCustCode').setValue('');
    me.getView().down('#serchCustName').setValue('');

    me.getView().down('#cboPlant').setValue(null);
    me.getView().down('#cboOrderGbn2').setValue(null);
    me.getView().down('#cboPrintFlag').setValue('0');
  },

  // 선택사항 > 영업담당 win
  onOpenWindow: function (field) {
    var me = this;
    if (field.itemId == 'serchCustName') {
      const win = Ext.create('iPlusERP.view.common.window.AddCustomer');

      win.getController().pCtrl = me;
      win.getController().pLocation = field;
      // win.getController().onSetSearchName(field.getValue());
      win.getController().pSingleFlag = true; //체크박스 추가
      win.show();
      win.setTitle('거래처');
    }
  },

  //상세조건 거래처 관련
  onSetSingleCustomer: function (location, record) {
    var me = this;

    var btn = me.getView().down('#btn_OptionApply');

    me.getView().down('#serchCustName').setValue(record.get('CUSTOMER_NAME'));
    me.getView().down('#serchCustCode').setValue(record.get('CUSTOMER_CODE'));

    me.onView_OptionField(btn);
  },

  onCellClickShippingNo: function (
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

    const dataIndex = view.headerCt.getGridColumns()[cellIndex].dataIndex;

    if (dataIndex == 'SHIPPING_NO') {
      me.pCtrl.onSetShippingNo(me.pLocation, record);
      me.getView().close();
    }
  },
});
