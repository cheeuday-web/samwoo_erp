/***************************************************************************
 * 프로그램명 : 출고처리내역 조회
 * 파  일  명 : WSA521_WIN01Controller
 * 작  성  자 : 김유진
 * 작  성  일 : 2024.11.13
 * 테  이  블 : 
 * 참조 테이블: 
 * 수정이력 
 *    1. 
 *       - 수정자   : 
 *       - 수정내역 : 

 * 설      명 : 출고처리내역 조회 팝업창 Controller
 ***************************************************************************/
Ext.define('iPlusERP.view.SA.WSA520.WSA521_WIN01Controller', {
  extend: 'Ext.app.ViewController',
  alias: 'controller.WSA521_WIN01',

  rSelectRecord: false,

  init: function () {
    this.control({
      WSA521_WIN01: {
        boxready: 'onBoxReady',
      },
      'WSA521_WIN01 button': {
        click: this.onBtnClick,
      },
      'WSA521_WIN01 #grid_ProdShipment': {
        select: 'onSelect',
        cellclick: 'onCellClick',
        // cellclick: this.cellclick,
      },
      menu: {
        show: this.onMenu_Show,
        click: this.onMenu_Click,
        hide: this.onMenu_Hide, // 메뉴 닫힐 때 처리
      },
      'menu datefield': {
        focusenter: this.onFocusEnter,
      },
      'menu textfield': {
        focusenter: this.onFocusEnter,
      },
    });
  },

  onBoxReady: function () {
    var me = this;
  },
  onView: function () {
    var me = this;

    var grid = me.getView().down('#grid_ProdShipment');
    var store = me.getViewModel().getStore('storeProdShipment');

    store.load({
      params: {
        FACTORY_CODE: gFactoryCode,
        SHIPPING_DATE_FROM: Ext.util.Format.date(
          me.getView().down('#df_Search01_ToDate').getValue(),
          'Ymd'
        ), //출고요청일 FROM
        SHIPPING_DATE_TO: Ext.util.Format.date(
          me.getView().down('#df_Search01_FromDate').getValue(),
          'Ymd'
        ), //출고요청일 TO
        DELIVERY_DATE_FROM: me.getView().down('#df_Search02_ToDate').getValue()
          ? Ext.util.Format.date(
              me.getView().down('#df_Search02_ToDate').getValue(),
              'Ymd'
            )
          : '', //납기일 FROM
        DELIVERY_DATE_TO: me.getView().down('#df_Search02_FromDate').getValue()
          ? Ext.util.Format.date(
              me.getView().down('#df_Search02_FromDate').getValue(),
              'Ymd'
            )
          : '', //납기일 TO
        ITEM_CODE: me.getView().down('#SearchItemCode').getValue()
          ? me.getView().down('#SearchItemCode').getValue()
          : '', //품목코드
        MATERIAL_NAME: me.getView().down('#SearchItemName').getValue()
          ? me.getView().down('#SearchItemName').getValue()
          : '', //품목명
        MATERIAL_SPEC: me.getView().down('#SearchMaterialSpec').getValue()
          ? me.getView().down('#SearchMaterialSpec').getValue()
          : '', // 규격

        ORDER_NO: me.getView().down('#serchOrderNo').getValue()
          ? me.getView().down('#serchOrderNo').getValue()
          : '', //수주번호
        CUST_ORDER_NO: me.getView().down('#serchCustOrderNo').getValue()
          ? me.getView().down('#serchCustOrderNo').getValue()
          : '', //고객발주번호
        SHIP_ORDER_NO: me.getView().down('#serchShipOrderNo').getValue()
          ? me.getView().down('#serchShipOrderNo').getValue()
          : '', //출고의뢰번호
        CONSIGNEE_NAME: me.getView().down('#SearchConsignee').getValue()
          ? me.getView().down('#SearchConsignee').getValue()
          : '', //해외 Consignee

        PLANT_CODE: me.getView().down('#cboPlant').getValue()
          ? me.getView().down('#cboPlant').getValue()
          : '', //사업장
        ORDER_GBN: me.getView().down('#cboOrderGbn2').getValue()
          ? me.getView().down('#cboOrderGbn2').getValue()
          : '', //사업장
        SHIPPING_NO: me.getView().down('#SearchShippingNo').getValue()
          ? me.getView().down('#SearchShippingNo').getValue()
          : '', //출고번호
        SALE_MAN_CODE: me.getView().down('#tfSaleManCode').getValue()
          ? me.getView().down('#tfSaleManCode').getValue()
          : '', //영업담당자
      },
      callback: function (records, op, success) {
        if (success) {
          if (records.length == 0) {
            return;
          }

          // 키-> 출고의뢰번호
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
    if (btn && !btn.ytype) return;
    me.rClickField = false;
  },

  onMenu_Click: function (menu, item) {
    var me = this;
    var btn = menu.up('button');
    if (btn && !btn.ytype) return;

    if (
      item &&
      item.isXType &&
      (item.isXType('textfield') || item.isXType('datefield'))
    ) {
      me.rClickField = item;
      me.rClickField.focus(true);
    }
  },

  onMenu_Hide: function (menu) {
    var me = this;
    me.rClickField = null;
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

  onBtnClick: function (btn) {
    var me = this;

    switch (btn.itemId) {
      case 'btn_Apply': {
        me.onBtn_Menu_Click(btn); // 수주일 적용
        break;
      }
      case 'btn_Apply2': {
        me.onBtn_Menu_Click(btn); // 등록일 적용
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
    }
  },

  onBtn_Menu_Click: function (menu) {
    var me = this;

    var btn = menu.up('button');

    if (btn.itemId == 'btn_SearchDate01') {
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

    me.onView();
  },

  // 상세조건 => 검색어
  onView_SearchField: function (btn) {
    var me = this;

    var search1 = me.getView().down('#serchCustName').getValue(), // 거래처통합검색
      search2 = me.getView().down('#SearchItemCode').getValue(), // 품목코드
      search3 = me.getView().down('#SearchItemName').getValue(), // 품목명
      search4 = me.getView().down('#SearchMaterialSpec').getValue(), // 품목규격
      search5 = me.getView().down('#serchOrderNo').getValue(), // 수주번호
      search6 = me.getView().down('#serchCustOrderNo').getValue(), //고객발주번호
      search7 = me.getView().down('#serchShipOrderNo').getValue(), // 출고의뢰번호
      search7 = me.getView().down('#SearchConsignee').getValue(), //해외 Consignee
      search7 = me.getView().down('#serchShipOrderNo').getValue(), // 출고의뢰번호
      search7 = me.getView().down('#SearchShippingNo').getValue(), // 출고번호
      search8 = me.getView().down('#tfSaleManCode').getValue(); // 영업담당자

    if (
      search1 ||
      search2 ||
      search3 ||
      search4 ||
      search5 ||
      search6 ||
      search7 ||
      search8
    ) {
      btn.up('button').setText('검색어 설정됨');
    } else {
      btn.up('button').setText('검색어');
    }

    var menu = btn.up('toolbar').ownerCt;
    menu.hide();

    me.onView();
  },

  // 상세조건 => 검색어 초기화
  onReset_SearchField: function (btn) {
    var me = this;

    btn.up('button').setText('검색어');

    me.getView().down('#serchCustName').setValue(''); // 거래처통합검색
    me.getView().down('#SearchItemCode').setValue(''); // 품목코드
    me.getView().down('#SearchItemName').setValue(''); // 품목명
    me.getView().down('#SearchMaterialSpec').setValue(''); // 품목규격
    me.getView().down('#serchOrderNo').setValue(''); // 수주번호
    me.getView().down('#serchCustOrderNo').setValue(''); //고객발주번호
    me.getView().down('#SearchShippingNo').setValue(''); // 출고의뢰번호
    me.getView().down('#tfSaleManCode').setValue(''); // 출고의뢰번호
  },

  // 상세조건 => 선택사항 조회
  onView_OptionField: function (btn) {
    var me = this;

    var opt1 = me.getView().down('#cboPlant').getValue(), // 사업부
      opt2 = me.getView().down('#cboOrderGbn2').getValue(); // 수주굼분
    // opt3 = me.getView().down('#tfSaleManName').getValue(); //영업담당

    if (opt1 || opt2) {
      btn.up('button').setText('선택사항 설정됨');
    } else {
      btn.up('button').setText('선택사항');
    }

    var menu = btn.up('toolbar').ownerCt;
    menu.hide();

    me.onView();
  },

  // 상세조건 => 선택사항 초기화
  onReset_OptionField: function (btn) {
    var me = this;

    btn.up('button').setText('선택사항');

    me.getView().down('#cboPlant').setValue(gPlantCode);
    me.getView().down('#cbo_OrderGubun1').setValue(null);
    me.getView().down('#cboOrderGbn2').setValue(null);
    // me.getView().down('#tfSaleManCode').setValue(null);
  },

  onSelect: function (rowmodel, record, index, eOpts) {
    var me = this;
    me.rSelectRecord = false;
    me.rSelectRecord = record;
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
      // const selectStore = this.getViewModel().getStore('storeCntList');
      // if (me.pOverapFlag) {
      //     selectStore.add(record.copy(null));
      // } else {
      //     if (!selectStore.findRecord('MAT_CODE', record.get('MAT_CODE'), 0, false, false, true)) {
      //         const cpRecord = record.copy(null);
      //         cpRecord.set('NEW_FLAG', '1');
      //         selectStore.add(cpRecord);
      //     }
      // }
    }
  },

  // TO_DO: 확인하기
  // 상단 그리드 cellclick_CNT
  onCellClick: function (view, td, cellIndex, record, tr, rowIndex, e, eOpts) {
    var me = this;
    me.rClickRecord = record;
    const dataIndex = view.headerCt.getGridColumns()[cellIndex].dataIndex; // 다시 열었을 경우 상태 유지 관련...???

    if (dataIndex == 'CNT') {
      me.onOpenWindowCNT(); // K/D 정보 win창 열기
    }
  },

  // 수주품목 grid => K/D 정보 (win)
  onOpenWindowCNT: function (btn) {
    var me = this;

    if (
      me.rClickRecord.get('CNT') == '설정됨' ||
      me.rClickRecord.get('DIVIDED')
    ) {
      var win = Ext.create('iPlusERP.view.SA.WSA310.WSA312_WIN01_VW');
      win.getController().rSelectRecord = me.rSelectRecord;
      win.getController().rClickRecord = me.rClickRecord;
      win.getController().rRegFlag = false; // 저장안함
      win.getController().rSearchFlag = true;
      win.show();

      // win.on('close', function () {
      //     me.onView();
      // });
    }
  },
});
