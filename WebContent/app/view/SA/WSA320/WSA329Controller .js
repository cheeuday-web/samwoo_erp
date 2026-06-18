/***************************************************************************
 * 프로그램명 : 영업관리 > 출고관리 > 업체별 출고현황
 * 파  일  명 : WSA329Controller
 * 작  성  자 : 김유진
 * 작  성  일 : 2023.10.30
 * 테  이  블 : 
 * 참조 테이블: 
 * 수정이력 
 *    1. 
 *       - 수정자   : 
 *       - 수정내역 : 

 * 설      명 : 업체별 출고현황 controller
 ***************************************************************************/
Ext.define('iPlusERP.controller.SA.WSA320.WSA329Controller', {
  extend: 'Ext.app.ViewController',
  alias: 'controller.WSA329',

  rSelect: 0,
  rSelectRecord: false,

  init: function () {
    this.control({
      WSA329: {
        boxready: 'onBoxReady',
      },
      'WSA329 #gridRelesedList': {
        select: this.onSelect,
        cellclick: 'onCellClick_CNT',
      },
      'WSA329 menu': {
        show: this.onMenu_Show,
        click: this.onMenu_Click,
        mouseover: this.onMenu_MouseOver,
      },
      'WSA329 menu textfield': {
        focusenter: this.onFocusEnter,
      },
      'WSA329 textfield': {
        specialkey: this.onKeyPress,
      },
      'WSA329 #tf_Search': {
        change: this.onChange,
      },
      'WSA329 button': {
        click: this.onBtn_Click,
      },
    });
  },

  onBtn_Click: function (btn) {
    var me = this;

    switch (btn.itemId) {
      case 'btn_Apply': {
        me.onBtn_Menu_Click(btn); // 수주일 적용
        break;
      }
      case 'btn_Apply2': {
        me.onBtn_Menu_Click(btn); // 납기일 적용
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
      case 'btn_OptionAllReset': {
        me.onReset_OptionAllField(btn); // 옵션 초기화
        break;
      }
    }
  },

  onBoxReady: function () {
    var me = this;
  },

  onKeyPress: function (textfield, event, options) {
    var me = this;
    if (event.getKey() == event.ENTER) {
      var btn = me.getView().down('#btn_Search');
      this.onView_SearchField(btn);
    }
  },

  onChange: function (field, value) {
    var me = this;

    //field.getTrigger('clear')[(value && value.length > 0) ? 'show' : 'hide']();
  },

  onSelect: function (grid, record, index, eOpts) {
    var me = this;

    me.rSelect = index;
    me.rSelectRecord = record;
  },

  onCellClick_CNT: function (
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

  // Order현황 grid => K/D 정보 (win)
  onOpenWindowCNT: function (btn) {
    var me = this;

    if (me.rSelectRecord.get('CNT') == '설정됨') {
      var win = Ext.create('iPlusERP.view.SA.WSA310.WSA312_WIN01_VW');
      win.getController().rSelectRecord = me.rSelectRecord;
      win.getController().rClickRecord = me.rSelectRecord;
      win.getController().rRegFlag = false;
      win.show();
    }
  },

  // 선택사항 > 영업담당 win
  onOpenWindow: function (field) {
    var me = this;

    if (field.itemId === 'tfSaleManName') {
      // 선택사항 > 영업담당
      const win = Ext.create('iPlusERP.view.common.window.AddUsers');

      win.getController().pCtrl = me;
      win.getController().pLocation = field;
      win.getController().pSingleFlag = false; // 단일여부
      win.getController().pOverapFlag = false; // 중복여부

      win.show();
      win.setTitle('영업 담당 추가');
    }

    if (field.itemId === 'serchCustomer') {
      const win = Ext.create('iPlusERP.view.common.window.AddCustomer');

      win.getController().pCtrl = me;
      win.getController().pLocation = field;
      win.getController().onSetSearchName(field.getValue());
      win.getController().pSingleFlag = false; //체크박스 추가
      win.show();
      win.setTitle('거래처');
    }
  },

  // 선택사항 > 영업담당 win(2)
  onSetSingleUser: function (field, record) {
    var me = this;
    var btn = me.getView().down('#btn_OptionApply');

    me.getView()
      .down('#tfSaleManName')
      .setValue(record.get('BASE_NAME').trim());
    me.getView()
      .down('#tfSaleManCode')
      .setValue(record.get('EMPLOYEE_NO').trim());

    me.onView_OptionField(btn);
  },

  // 선택사항 > 영업담당 win(2) (single)
  onSetMultiUser: function (field, pStore) {
    var me = this;
    var btn = me.getView().down('#btn_OptionApply');

    var saleManCode = '';
    var saleManName = '';

    pStore.each(function (record, index) {
      saleManCode += record.get('EMPLOYEE_NO') + ',';
      saleManName += record.get('BASE_NAME') + ',';
    });

    var sManNm = saleManName.substring(0, saleManName.length - 1); // 마지막 , 지우기 위해 사용

    me.getView().down('#tfSaleManName').setValue(sManNm); //거래처 코드
    me.getView().down('#tfSaleManCode').setValue(saleManCode); //거래처명
    me.onView_OptionField(btn);
  },

  // 조회
  onView: function () {
    var me = this;

    const grid = me.getView().down('#gridRelesedList');
    const store = me.getViewModel().getStore('storeRelesedList');

    store.removeAll();
    store.load({
      params: {
        SHIPPING_FROM_DATE: Ext.util.Format.date(
          me.getView().down('#df_Search01_ToDate').getValue(),
          'Ymd',
        ),
        SHIPPING_TO_DATE: Ext.util.Format.date(
          me.getView().down('#df_Search01_FromDate').getValue(),
          'Ymd',
        ),
        LEAVE_FROM_DATE: me.getView().down('#df_Search02_ToDate').getValue()
          ? Ext.util.Format.date(
              me.getView().down('#df_Search02_ToDate').getValue(),
              'Ymd',
            )
          : '', // 등록일
        LEAVE_TO_DATE: me.getView().down('#df_Search02_FromDate').getValue()
          ? Ext.util.Format.date(
              me.getView().down('#df_Search02_FromDate').getValue(),
              'Ymd',
            )
          : '', // 등록일
        MAT_CATA_GBN: me.getView().down('#cboMatCataGbn').getValue().toString(), // 품목계정
        CUSTOMER_NAME: me.getView().down('#serchCustCode').getValue()
          ? me.getView().down('#serchCustCode').getValue().toString()
          : '',
        CONSIGNEE_CUSTOMER_NAME: me
          .getView()
          .down('#SearchConsignee')
          .getValue(),
        ITEM_CODE: me.getView().down('#SearchMaterialCode').getValue(),
        ITEM_NAME: me.getView().down('#serchMaterialName').getValue(),
        ITEM_SPEC: me.getView().down('#serchMaterialSpec').getValue(),
        SALE_EMP_NAME: me.getView().down('#tfSaleManCode').getValue()
          ? me.getView().down('#tfSaleManCode').getValue().toString()
          : '',
        PLANT_CODE: me.getView().down('#cboPlant').getValue()
          ? me.getView().down('#cboPlant').getValue().toString()
          : '', // 선택사항 - 사업장
        ORDER_NO: me.getView().down('#serchOrderNo').getValue(),
        SHIPPING_NO: me.getView().down('#serchShippingNo').getValue(),
        STRPLANTCODE: me.getView().down('#cboPlant').getValue(),
        STRORDERGBN: me.getView().down('#cboOrderGbn2').getValue().toString(),
        SEARCH_NAME: me.getView().down('#tf_Search').getValue(),
      },
      callback: function (records, op, success) {

        if (success) {
          if (records.length === 0) {
            me.onSettingForm();
            return;
          }

          // 이전 선택 레코드 찾기
          const findRecord = store.findRecord(
            'ORDER_NO',
            me.rSelectRecord ? me.rSelectRecord.get('ORDER_NO') : '',
            0,
            false,
            false,
            true,
          );

          // 선택할 레코드 결정
          const selectRecord = findRecord ? findRecord : store.getAt(0);

          me.rSelectRecord = selectRecord;
          me.rSelect = store.indexOf(selectRecord);

          // 선택 처리
          grid.getSelectionModel().select(selectRecord);

          // lockable grid ensureVisible 사용
          Ext.defer(function () {
            grid.ensureVisible(selectRecord, {
              animate: false,
              focus: false,
              select: false,
            });
          }, 150);

          // 세부정보 세팅을 위해 사용
          me.onSettingForm();
        }
      },
    });
  },

  // 점프해서 넘어온경우
  onView2: function (ptPlantCode, ptnYear){
    var me = this;

    const grid = me.getView().down('#gridRelesedList');
    const store = me.getViewModel().getStore('storeRelesedList');

    var year  = ptnYear.substring(0, 4);
    var month = ptnYear.substring(4, 6);

    // Date 객체 (화면용)
    var firstDateObj = new Date(year, month - 1, 1);
    var lastDateObj  = new Date(year, month, 0);

    // 서버 전송용 문자열 (yyyymmdd)
    var firstDateStr = Ext.Date.format(firstDateObj, 'Ymd');
    var lastDateStr  = Ext.Date.format(lastDateObj,  'Ymd');


    store.removeAll();
    store.load({
      params: {
        SHIPPING_FROM_DATE: firstDateStr,
        SHIPPING_TO_DATE: lastDateStr,
        LEAVE_FROM_DATE: '', // 등록일
        LEAVE_TO_DATE: '', // 등록일
        MAT_CATA_GBN: '', // 품목계정
        CUSTOMER_NAME: '',
        CONSIGNEE_CUSTOMER_NAME: '',
        ITEM_CODE: '',
        ITEM_NAME: '',
        ITEM_SPEC: '',
        SALE_EMP_NAME: '',
        PLANT_CODE: ptPlantCode, // 선택사항 - 사업장
        ORDER_NO: '',
        SHIPPING_NO: '',
        STRPLANTCODE: '',
        STRORDERGBN: '',
        SEARCH_NAME: '',
      },
      callback: function (records, op, success) {

        if (success) {
          if (records.length === 0) {
            me.onSettingForm();
            return;
          }

          // 세부정보 세팅을 위해 사용
          me.onSettingForm();
        }
      },
    });

    var fs = me.getView().down('#fs_DetailSearch');
    if (fs) {
      fs.setHidden(true);
    }

    // 화면 세팅
    var view = me.getView();
    view.down('#df_Search01_FromDate').setValue(lastDateObj);
    view.down('#df_Search01_ToDate').setValue(firstDateObj);
    view.down('#cboPlant').setValue(ptPlantCode);

  },

  // 세부 정보에 대한 세팅
  onSettingForm: function () {
    var me = this;
    const store = me.getViewModel().getStore('storeRelesedList');

    // store 없거나 데이터 없으면 0 세팅
    if (!store || store.getCount() === 0) {
      me.getView().down('#SHIPPING_AMOUNT').setValue(0);
      me.getView().down('#SHIPPING_TAX_AMOUNT').setValue(0);
      me.getView().down('#TOTAL_SHIPPING_AMOUNT').setValue(0);
      me.getView().down('#STD_MANU_COST').setValue(0);
      me.getView().down('#FULL_AMOUNT').setValue(0);
      me.getView().down('#FULL_PER').setValue(0);
      return;
    }

    me.getView()
      .down('#SHIPPING_AMOUNT')
      .setValue(store.sum('SHIPPING_AMOUNT')); // 출고금액
    me.getView()
      .down('#SHIPPING_TAX_AMOUNT')
      .setValue(store.sum('SHIPPING_TAX_AMOUNT')); // 부가세액
    me.getView()
      .down('#TOTAL_SHIPPING_AMOUNT')
      .setValue(store.sum('TOTAL_SHIPPING_AMOUNT')); // 합계금액
    me.getView().down('#STD_MANU_COST').setValue(store.sum('STD_MANU_COST')); // 표준 제조금액
    me.getView().down('#FULL_AMOUNT').setValue(store.sum('FULL_AMOUNT')); // 가득액
    me.getView()
      .down('#FULL_PER')
      .setValue(
        Ext.util.Format.number(
          (store.sum('FULL_AMOUNT') / store.sum('SHIPPING_AMOUNT')) * 100,
          '#,###.000',
        ),
      ); // 가득율
  },

  onExcel: function (btn) {
    var me = this;

    var grid = me.getView().down('#gridRelesedList');
    var store = grid.getStore();

    if (store.getCount() > 0) {
      grid.saveDocumentAs({
        type: 'xlsx',
        title: '업체별 출고현황',
        fileName: '업체별 출고현황.xlsx',
        includeSummary: false,
      });
    } else{
      Ext.Msg.alert('알림', '엑셀 전환 대상이 없습니다.');
      return;
    }
  },

  onReset_OptionAllField: function (btn) {
    var me = this;

    const toolbar = btn.up('toolbar');
    const menus = [];

    toolbar.query('button').forEach(function (button) {
      if (button.menu) {
        // 1. 날짜 메뉴라면 gubun을 '00'으로 세팅하고 onSet_BtnText 호출
        if (button.dfLink) {
          me.onSet_BtnText(
              button,
              replaceLocale(button.text.split(' ')[0]),
              button.menu.items.items[0],
              true,
          );
        } else {
          menus.push(button.menu);
        }
      }
    });

    menus.forEach(function (menu) {
      menu.items.each(function (item) {
        if (item.isFormField) {
          item.setValue(item.originalValue);
        }
      });
    });

    toolbar.query('button').forEach(function (button) {
      if (button.ytype) {
        button.setText(replaceLocale(button.text.replace('설정됨', '')));
      }
    });

    me.onView();
  },

  onBtn_Menu_Click: function (menu) {
    var me = this;

    var btn = menu.up('button');

    if (btn.itemId === 'btn_SearchDate01' || btn.itemId === 'btn_SearchDate04') {
      me.onSet_BtnText(btn, '출고일', menu);
    } else if (btn.itemId === 'btn_SearchDate02') {
      me.onSet_BtnText(btn, '송장일', menu);
    }
  },

  onSet_BtnText: function (btn, defaultText, menu, skipSearch) {
    var me = this;

    var settingDate = new Date(),
      toDate = new Date(),
      fromDate = new Date(),
      gubun = menu.gubun;

    if (gubun === '00') {
      settingText = defaultText;
      toDate.setMonth(toDate.getMonth() - 1);

      if (
        btn.itemId === 'btn_SearchDate02' ||
        btn.itemId === 'btn_SearchDate03'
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
      if (gubun === '01') {
        toDate.setDate(toDate.getDate());
      } else if (gubun === '02') {
        toDate.setDate(toDate.getDate() - 7);
      } else if (gubun === '03') {
        toDate.setMonth(toDate.getMonth() - 1);
      } else if (gubun === '04') {
        toDate.setFullYear(toDate.getFullYear() - 1);
      } else if (gubun === '05') {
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

    // 옵션 초기화 중이면 조회 안 함
    if (skipSearch === true) {
      return;
    }

    me.onView();
  },

  onView_SearchField: function (btn) {
    var me = this;

    // var search1 = me.getView().down('#serchCustomer').getValue();
    var search2 = me.getView().down('#SearchMaterialCode').getValue(),
      search3 = me.getView().down('#serchMaterialName').getValue(),
      search4 = me.getView().down('#serchMaterialSpec').getValue(),
      search5 = me.getView().down('#serchOrderNo').getValue(),
      search6 = me.getView().down('#serchShippingNo').getValue(),
      search7 = me.getView().down('#SearchConsignee').getValue();

    if (search2 || search3 || search4 || search5 || search6 || search7) {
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

    me.getView().down('#SearchMaterialCode').setValue('');
    me.getView().down('#serchMaterialName').setValue('');
    me.getView().down('#serchMaterialSpec').setValue('');
    me.getView().down('#serchOrderNo').setValue('');
    me.getView().down('#SearchConsignee').setValue('');
    me.getView().down('#serchShippingNo').setValue('');
  },

  onView_OptionField: function (btn) {
    var me = this;

    var opt1 = me.getView().down('#cboPlant').getValue(),
      opt2 = me.getView().down('#cboOrderGbn2').getValue(),
      opt3 = me.getView().down('#cboMatCataGbn').getValue().toString(), // 품목계정 [tagfield]
      opt4 = me.getView().down('#tfSaleManName').getValue(),
      opt5 = me.getView().down('#tfSaleManCode').getValue(),
      opt6 = me.getView().down('#serchCustomer').getValue();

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

    me.getView().down('#serchCustomer').setValue('');
    me.getView().down('#serchCustCode').setValue('');
    me.getView().down('#cboPlant').setValue(null);
    me.getView().down('#cboOrderGbn2').setValue(null);
    me.getView().down('#cboMatCataGbn').setValue(null);
    me.getView().down('#tfSaleManName').setValue(null);
    me.getView().down('#tfSaleManCode').setValue(null);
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

  // grid => 사업장 (renderer)
  onRenderer_PLANT_CODE: function (value, meta, record) {
    var me = this;

    const store = me.getViewModel().getStore('cboStorePlantCode');

    if (value) {
      var findRecord = store.findRecord('CODE_ID', value);
      if (findRecord) {
        return findRecord.get('CODE_NAME');
      }
    }
  },

  // 상세조건 > 검색어 > 거래처
  onSetMultiCustomer: function (field, pStore) {
    var me = this;
    var i = 0;
    var customerCode = '';
    var customerName = '';

    pStore.each(function (record, index) {
      customerCode += record.get('CUSTOMER_CODE') + ',';
      customerName += record.get('CUSTOMER_NAME') + ',';
    });

    var custNm = customerName.substring(0, customerName.length - 1); // 마지막 , 지우기 위해 사용

    me.getView().down('#serchCustCode').setValue(customerCode); //거래처 코드
    me.getView().down('#serchCustomer').setValue(custNm); //거래처명

    me.onView_OptionField(me.getView().down('#btn_OptionApply'));
  },

  // 사업부별 표준/실행원가에서 넘어온 경우 검색 비활성화

});
