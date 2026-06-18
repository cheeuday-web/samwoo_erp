/***************************************************************************
 * 프로그램명 : 구매관리 > 제품출고관리 > 제품출고현황
 * 파  일  명 : WSA522Controller
 * 작  성  자 : 김정홍
 * 작  성  일 : 2024.12.23
 * 테  이  블 :
 * 참조 테이블:
 * 수정이력
 *    1.
 *       - 수정자   :
 *       - 수정내역 :
 * 설      명 : 제품출고현황 WSA522Controller
 ***************************************************************************/
Ext.define('iPlusERP.view.SA.WSA520.WSA522Controller', {
  extend: 'Ext.app.ViewController',
  alias: 'controller.WSA522',

  rSelectRecord: false,

  init: function () {
    this.control({
      WSA522_VW: {
        boxready: 'onBoxReady',
      },
      'WSA522_VW button': {
        click: this.onBtnClick,
      },
      'WSA522_VW #grid_01': {
        select: this.onSelect,
        cellclick: 'onCellClickDetail',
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
    // me.getView().down('#cboPlant').setValue(gPlantCode);
    me.getView().down('#cboPlant').setValue(['001', '002', '003']);
  },

  onView: function () {
    var me = this;

    var grid = me.getView().down('#grid_01');
    var store = me.getViewModel().getStore('gridStore_o1');

    store.load({
      params: {
        FACTORY_CODE: gFactoryCode,
        SHIPPING_DATE_FROM: Ext.util.Format.date(
          me.getView().down('#df_Search01_FromDate').getValue(),
          'Ymd',
        ), //출고일 FROM
        SHIPPING_DATE_TO: Ext.util.Format.date(
          me.getView().down('#df_Search01_ToDate').getValue(),
          'Ymd',
        ), //출고일 TO
        DELIVERY_DATE_FROM: me
          .getView()
          .down('#df_Search02_FromDate')
          .getValue()
          ? Ext.util.Format.date(
            me.getView().down('#df_Search02_FromDate').getValue(),
            'Ymd',
          )
          : '', //납기일 FROM
        DELIVERY_DATE_TO: me.getView().down('#df_Search02_ToDate').getValue()
          ? Ext.util.Format.date(
            me.getView().down('#df_Search02_ToDate').getValue(),
            'Ymd',
          )
          : '', //납기일 TO

        CUSTOMER_SEARCH_NAME: me.getView().down('#serchCustName').getValue()
          ? me.getView().down('#serchCustName').getValue()
          : '', // 거래처명
        CONSIGNEE_SEARCH_NAME: me
          .getView()
          .down('#serchConsigneeName')
          .getValue()
          ? me.getView().down('#serchConsigneeName').getValue()
          : '', // Consignee 명
        ITEM_CODE: me.getView().down('#SearchItemCode').getValue()
          ? me.getView().down('#SearchItemCode').getValue()
          : '', // 품목코드
        ITEM_NAME: me.getView().down('#SearchItemName').getValue()
          ? me.getView().down('#SearchItemName').getValue()
          : '', // 품목명
        MATERIAL_SPEC: me.getView().down('#SearchMaterialSpec').getValue()
          ? me.getView().down('#SearchMaterialSpec').getValue()
          : '', // 규격
        DEPT_NAME: me.getView().down('#SearchDeptName').getValue()
          ? me.getView().down('#SearchDeptName').getValue()
          : '', // 실적부서
        SALE_MAN: me.getView().down('#tfSaleManCode').getValue()
          ? me.getView().down('#tfSaleManCode').getValue()
          : '', // 영업담당
        ORDER_NO: me.getView().down('#serchOrderNo').getValue()
          ? me.getView().down('#serchOrderNo').getValue()
          : '', // 수주번호
        CUST_ORDERNO: me.getView().down('#serchCustOrderNo').getValue()
          ? me.getView().down('#serchCustOrderNo').getValue()
          : '', // 고객발주번호
        SHIP_ORDERNO: me.getView().down('#serchShipOrderNo').getValue()
          ? me.getView().down('#serchShipOrderNo').getValue()
          : '', // 출고의뢰번호
        SHIPPINGNO: me.getView().down('#serchShippingNo').getValue()
          ? me.getView().down('#serchShippingNo').getValue()
          : '', // 출고번호

        PLANT_CODE: me.getView().down('#cboPlant').getValue()
          ? me.getView().down('#cboPlant').getValue().toString()
          : '', // 사업장
        ORDER_GBN: me.getView().down('#cboOrderGbn2').getValue()
          ? me.getView().down('#cboOrderGbn2').getValue()
          : '', // 수주구분
        SEARCH_ITEM_NAME: me.getView().down("#tf_Search").getValue(),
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
            true,
          );

          me.rSelectRecord = findRecord ? findRecord : store.getAt(0);

          grid.setSelection(me.rSelectRecord);
          grid.getView().focusRow(me.rSelectRecord, true);
        }
      },
    });
  },

  onView2: function (ptPlantCode, ptnYear){
    var me = this;

    var grid = me.getView().down('#grid_01');
    var store = me.getViewModel().getStore('gridStore_o1');

    var year  = ptnYear.substring(0, 4);
    var month = ptnYear.substring(4, 6);

    //  Date 객체 (화면용)
    var firstDateObj = new Date(year, month - 1, 1);
    var lastDateObj  = new Date(year, month, 0);

    // 서버 전송용 문자열 (yyyymmdd)
    var firstDateStr = Ext.Date.format(firstDateObj, 'Ymd');
    var lastDateStr  = Ext.Date.format(lastDateObj,  'Ymd');

    store.load({
      params: {
        FACTORY_CODE: gFactoryCode,
        SHIPPING_DATE_FROM: firstDateStr, //출고일 FROM
        SHIPPING_DATE_TO: lastDateStr, //출고일 TO
        DELIVERY_DATE_FROM: '', //납기일 FROM
        DELIVERY_DATE_TO: '', //납기일 TO
        CUSTOMER_SEARCH_NAME: '', // 거래처명
        CONSIGNEE_SEARCH_NAME: '', // Consignee 명
        ITEM_CODE: '', // 품목코드
        ITEM_NAME: '', // 품목명
        MATERIAL_SPEC: '', // 규격
        DEPT_NAME: '', // 실적부서
        SALE_MAN: '', // 영업담당
        ORDER_NO: '', // 수주번호
        CUST_ORDERNO: '', // 고객발주번호
        SHIP_ORDERNO: '', // 출고의뢰번호
        SHIPPINGNO: '', // 출고번호
        PLANT_CODE: ptPlantCode, // 사업장
        ORDER_GBN: '', // 수주구분
        SEARCH_ITEM_NAME: '',
      },
      callback: function (records, op, success) {
        if (success) {
          if (records.length === 0) {
            return;
          }

        }
      },
    });

    var fs = me.getView().down('#fs_DetailSearch');
    if (fs) {
      fs.setHidden(true);
    }

    me.getView().down('#df_Search01_FromDate').setValue(firstDateObj);
    me.getView().down('#df_Search01_ToDate').setValue(lastDateObj);
    me.getView().down('#cboPlant').setValue(ptPlantCode);

  },

  onSelect: function (rowmodel, record, index, eOpts) {
    var me = this;

    me.rSelectRecord = record;
  },

  // Invoice 현황 grid => cellclick
  onCellClickDetail: function (
    view,
    td,
    cellIndex,
    record,
    tr,
    rowIndex,
    e,
    eOpts,
  ) {
    var me = this;
    me.rSelectRecord = record;

    const dataIndex = view.headerCt.getGridColumns()[cellIndex].dataIndex; // 다시 열었을 경우 상태 유지 관련...???

    if (dataIndex == 'CNT') {
      me.onOpenWindowCNT(); // K/D 정보 win창 열기
    }
  },

  // Invoice 현황 grid => K/D 정보 (win)
  onOpenWindowCNT: function (btn) {
    var me = this;

    if (me.rSelectRecord.get('CNT') == '설정됨') {
      var win = Ext.create('iPlusERP.view.SA.WSA310.WSA312_WIN01_VW');
      win.getController().rSelectRecord = me.rSelectRecord;
      win.getController().rClickRecord = me.rSelectRecord;
      win.show();
    }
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

      case 'btn_Move_WSA521': {
        // 제품출고처리 이동
        me.onBtn_Move_WSA521(btn);
        break;
      }
    }
  },

  //제품출고처리 이동
  onBtn_Move_WSA521: function (btn) {
    var me = this;

    if (!me.rSelectRecord) {
      Ext.Msg.alert('알림', '출고내역을 선택하세요.');
      return;
    }

    var tabPanel = Ext.getCmp('ContentPanel');

    var tree = Ext.ComponentQuery.query('Tree')[0];
    var store = tree.getStore();

    var childNode = store.findRecord('viewType', 'WSA521');
    if (!childNode) {
      var xtype = onCreateTap('WSA521', '제품출고처리');
      tabPanel
        .getActiveTab()
        .getController()
        .onViewShippingNo(me.rSelectRecord.get('SHIPPING_NO'));
      return;
    }

    var parentNode = store.findRecord('id', childNode.get('MOCODE'));
    parentNode.expand(false, function (aoChildren) {
      tree.getSelectionModel().select(childNode);
      iPlusERP
        .getApplication()
        .getController('Root')
        .onCallTreeDoublClick(childNode);
      tabPanel
        .getActiveTab()
        .getController()
        .onViewShippingNo(me.rSelectRecord.get('SHIPPING_NO'));
    });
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

    me.onView();
  },

  // 상세조건 => 검색어
  onView_SearchField: function (btn) {
    var me = this;

    var search1 = me.getView().down('#serchCustName').getValue(),
      search2 = me.getView().down('#serchConsigneeName').getValue(),
      search3 = me.getView().down('#SearchItemCode').getValue(),
      search4 = me.getView().down('#SearchItemName').getValue(),
      search5 = me.getView().down('#SearchMaterialSpec').getValue(),
      search6 = me.getView().down('#SearchDeptName').getValue(),
      search7 = me.getView().down('#tfSaleManCode').getValue(),
      search8 = me.getView().down('#serchOrderNo').getValue(),
      search9 = me.getView().down('#serchCustOrderNo').getValue(),
      search10 = me.getView().down('#serchShipOrderNo').getValue(),
      search11 = me.getView().down('#serchShippingNo').getValue();

    if (
      search1 ||
      search2 ||
      search3 ||
      search4 ||
      search5 ||
      search6 ||
      search7 ||
      search8 ||
      search9 ||
      search10 ||
      search11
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

    me.getView().down('#serchCustName').setValue('');
    me.getView().down('#serchConsigneeName').setValue('');
    me.getView().down('#SearchItemCode').setValue('');
    me.getView().down('#SearchItemName').setValue('');
    me.getView().down('#SearchMaterialSpec').setValue('');
    me.getView().down('#SearchDeptName').setValue('');
    me.getView().down('#tfSaleManCode').setValue('');
    me.getView().down('#serchOrderNo').setValue('');
    me.getView().down('#serchCustOrderNo').setValue('');
    me.getView().down('#serchShipOrderNo').setValue('');
    me.getView().down('#serchShippingNo').setValue('');
  },

  // 상세조건 => 선택사항 조회
  onView_OptionField: function (btn) {
    var me = this;

    var opt1 = me.getView().down('#cboPlant').getValue(),
      opt2 = me.getView().down('#cboOrderGbn2').getValue(),
      opt2 = me.getView().down('#percent').getValue();

    if (opt1 || opt2 || opt3) {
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
    me.getView().down('#cboOrderGbn2').setValue(null);
    me.getView().down('#percent').setValue(0);
  },

  onRendererNum1: function (value) {
    if (value > 0) {
      return Ext.util.Format.number(value, '0,000.0');
    }
    return '';
  },
  onRendererNum2: function (value) {
    if (value > 0) {
      return Ext.util.Format.number(value, '0,000');
    }
    return '';
  },
});
