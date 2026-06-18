/***************************************************************************
 * 프로그램명 : 영업관리 > 출고관리 > Invoice 현황
 * 파  일  명 : WSA422Controller
 * 작  성  자 : 김유진
 * 작  성  일 : 2023.09.15
 * 테  이  블 : TSA405, TSA406, TSA307, TSA308
 * 참조 테이블: TCO601, TSA403, TIN122, TIN114, TCO101, TSA308A, TCO403, TSA111
 * 
 * 수정이력 
 *    1. 
 *       - 수정자   : 
 *       - 수정내역 : 

 * 설      명 : Order 현황 controller
 ***************************************************************************/
Ext.define('iPlusERP.controller.SA.WSA320.WSA422Controller', {
  extend: 'Ext.app.ViewController',
  alias: 'controller.WSA422',

  rSelectRecord: false,

  init: function () {
    this.control({
      WSA422_VW: {
        boxready: 'onBoxReady',
      },
      'WSA422_VW #gridInvoiceItem': {
        select: this.onSelect,
        cellclick: 'onCellClickDetail',
      },
      'WSA422_VW menu': {
        show: this.onMenu_Show,
        click: this.onMenu_Click,
        mouseover: this.onMenu_MouseOver,
      },
      'WSA422_VW menu textfield': {
        focusenter: this.onFocusEnter,
      },
      'WSA422_VW textfield': {
        specialkey: this.onKeyPress,
      },
      'WSA422_VW #tf_Search': {
        change: this.onChange,
      },
      'WSA422_VW button': {
        click: this.onBtn_Click,
      },
    });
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

  // 선택사항 > 영업담당 win
  onOpenWindow: function (field) {
    var me = this;

    if (field.itemId == 'tfSaleManName') {
      // 선택사항 > 영업담당
      const win = Ext.create('iPlusERP.view.common.window.AddUsers');

      win.getController().pCtrl = me;
      win.getController().pLocation = field;
      win.getController().pSingleFlag = true; // 단일여부
      win.getController().pOverapFlag = false; // 중복여부

      win.show();
      win.setTitle('영업 담당 추가');
    }

    if (field.itemId == 'serchBuyer') {
      const win = Ext.create('iPlusERP.view.common.window.AddCustomer');

      win.getController().pCtrl = me;
      win.getController().pLocation = field;
      win.getController().onSetSearchName(field.getValue());
      win.getController().pSingleFlag = false; //체크박스 추가
      win.show();
      win.setTitle('Buyer');
    }

    if (field.itemId == 'SearchConsignee') {
      const win = Ext.create('iPlusERP.view.common.window.AddCustomer');

      win.getController().pCtrl = me;
      win.getController().pLocation = field;
      win.getController().onSetSearchName(field.getValue());
      win.getController().pSingleFlag = false; //체크박스 추가
      win.show();
      win.setTitle('Consignee');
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
  }, // 상세조건 > 검색어 > 거래처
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

    if (field.itemId == 'serchBuyer') {
      // Buyer

      me.getView().down('#serchBuyerCode').setValue(customerCode); //거래처 코드
      me.getView().down('#serchBuyer').setValue(custNm); //거래처명
    } else if (field.itemId == 'SearchConsignee') {
      //Consignee

      me.getView().down('#SearchConsigneeCode').setValue(customerCode); //거래처 코드
      me.getView().down('#SearchConsignee').setValue(custNm); //거래처명
    }

    me.onView_OptionField(me.getView().down('#btn_OptionApply'));
  },

  // 조회
  onView: function () {
    var me = this;

    var grid = me.getView().down('#gridInvoiceItem');
    var store = me.getViewModel().getStore('storeInvoiceItem');

    store.removeAll();
    store.load({
      params: {
        // 날짜 값 확인하기
        SHIP_ORDER_DATE_FROM: Ext.util.Format.date(
          me.getView().down('#df_Search01_ToDate').getValue(),
          'Ymd',
        ),
        SHIP_ORDER_DATE_TO: Ext.util.Format.date(
          me.getView().down('#df_Search01_FromDate').getValue(),
          'Ymd',
        ),
        DELIVERY_DATE_FROM: Ext.util.Format.date(
          me.getView().down('#df_Search02_ToDate').getValue(),
          'Ymd',
        ), // 등록일
        CONSIGNEE: me.getView().down('#SearchConsigneeCode').getValue()
          ? me.getView().down('#SearchConsigneeCode').getValue().toString()
          : '',
        MATERIAL_CODE: me.getView().down('#SearchMaterialCode').getValue(),
        MATERIAL_NAME: me.getView().down('#serchMaterialName').getValue(),
        MATERIAL_SPEC: me.getView().down('#serchMaterialSpec').getValue(),
        SALE_DEPT_NAME: me.getView().down('#serchSaleDeptName').getValue(),
        CUST_ORDER_NO: me.getView().down('#serchCustOrderNo').getValue(),
        BUYER: me.getView().down('#serchBuyerCode').getValue()
          ? me.getView().down('#serchBuyerCode').getValue().toString()
          : '',
        ORDER_NO: me.getView().down('#serchOrderNo').getValue(),
        FACTORY_CODE: gFactoryCode,
        PLANT_CODE: me.getView().down('#cboPlant').getValue()
          ? me.getView().down('#cboPlant').getValue().toString()
          : '',
        ORDER_GBN: me.getView().down('#cboOrderGbn2').getValue()
          ? me.getView().down('#cboOrderGbn2').getValue().toString()
          : '',
        SEARCH_NAME: me.getView().down('#tf_Search').getValue()
          ? me.getView().down('#tf_Search').getValue()
          : '',
        SALE_MAN_CODE: me.getView().down('#tfSaleManCode').getValue()
          ? me.getView().down('#tfSaleManCode').getValue()
          : '',
      },
      callback: function (records, op, success) {
        if (success) {
          if (records.length == 0) {
            return;
          }

          // 강제로 레이아웃 재조정
          // grid.lockedGrid.getView().refresh();
          // grid.normalGrid.getView().refresh();
          // grid.getView().refresh();
        }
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
      case 'btn_Move_WSA421': {
        me.onBtn_Move_WSA421(btn); // Invoice 등록으로 이동
        break;
      }
      case 'btn_OptionAllReset': {
        me.onReset_OptionAllField(btn); // 옵션 초기화
        break;
      }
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
  },

  // Invoice 등록으로 이동
  onBtn_Move_WSA421: function (btn) {
    var me = this;

    if (!me.rSelectRecord) {
      Ext.Msg.alert('알림', 'Invoice 정보를 선택하세요.');
      return;
    }

    var tabPanel = Ext.getCmp('ContentPanel');

    var tree = Ext.ComponentQuery.query('Tree')[0];
    var store = tree.getStore();

    var childNode = store.findRecord('viewType', 'WSA421_VW');
    if (!childNode) {
      onCreateTap('WSA421_VW', 'Invoice 등록');
      tabPanel
        .getActiveTab()
        .getController()
        .onView2(me.rSelectRecord.get('SHIPPLAN_SEQ'));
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
        .onView2(me.rSelectRecord.get('SHIPPLAN_SEQ'));
    });
  },

  onBtn_Menu_Click: function (menu) {
    var me = this;

    var btn = menu.up('button');

    if (btn.itemId == 'btn_SearchDate01' || btn.itemId == 'btn_SearchDate04') {
      me.onSet_BtnText(btn, '출고의뢰일', menu);
    } else if (btn.itemId == 'btn_SearchDate02') {
      me.onSet_BtnText2(btn, '납기일', menu);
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

  onSet_BtnText2: function (btn, defaultText, menu) {
    var me = this;

    var settingDate = getServerDateSync(),
      toDate = getServerDateSync(),
      gubun = menu.gubun;

    if (gubun == '05') {
      toDate = me
        .getView()
        .down('#' + btn.dfLink + '_ToDate')
        .getValue();
      menu.ownerCt.hide();
    }

    me.getView()
      .down('#' + btn.dfLink + '_ToDate')
      .setValue(toDate);

    toDate = me
      .getView()
      .down('#' + btn.dfLink + '_ToDate')
      .getValue();

    settingText =
      defaultText + ' ' + Ext.util.Format.date(toDate, 'Y/m/d') + ' ~';

    btn.setText(settingText);
    me.onView();
  },

  onView_SearchField: function (btn) {
    var me = this;

    // var search1 = me.getView().down('#SearchConsignee').getValue()
    var search2 = me.getView().down('#SearchMaterialCode').getValue();
    var search3 = me.getView().down('#serchMaterialName').getValue(),
      search4 = me.getView().down('#serchMaterialSpec').getValue(),
      search5 = me.getView().down('#serchSaleDeptName').getValue();
    // , search6 = me.getView().down('#serchBuyer').getValue()
    var search7 = me.getView().down('#serchCustOrderNo').getValue(),
      search8 = me.getView().down('#serchOrderNo').getValue();

    if (search2 || search3 || search4 || search5 || search7 || search8) {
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

    // me.getView().down('#SearchConsignee').setValue('');
    me.getView().down('#SearchMaterialCode').setValue('');
    me.getView().down('#serchMaterialName').setValue('');
    me.getView().down('#serchMaterialSpec').setValue('');
    me.getView().down('#serchSaleDeptName').setValue('');
    // me.getView().down('#serchBuyer').setValue('');
    me.getView().down('#serchCustOrderNo').setValue('');
    me.getView().down('#serchOrderNo').setValue('');
  },

  onView_OptionField: function (btn) {
    var me = this;

    var opt1 = me.getView().down('#cboPlant').getValue(),
      opt2 = me.getView().down('#cboOrderGbn2').getValue(),
      opt3 = me.getView().down('#tfSaleManName').getValue(),
      opt4 = me.getView().down('#serchBuyer').getValue(),
      opt5 = me.getView().down('#SearchConsignee').getValue();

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

    me.getView().down('#cboPlant').setValue(gPlantCode);
    me.getView().down('#cboOrderGbn2').setValue(null);
    me.getView().down('#tfSaleManName').setValue(null);
    me.getView().down('#tfSaleManCode').setValue(null);
    me.getView().down('#serchBuyer').setValue('');
    me.getView().down('#serchBuyerCode').setValue('');
    me.getView().down('#SearchConsignee').setValue('');
    me.getView().down('#SearchConsigneeCode').setValue('');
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
  onExcel: function (btn) {
    var me = this;

    var grid = me.getView().down('#gridInvoiceItem');
    var store = grid.getStore();

    if (store.getCount() > 0) {
      grid.saveDocumentAs({
        type: 'xlsx',
        title: 'Invoice 현황',
        fileName: 'Invoice 현황.xlsx',
        includeSummary: true,
      });
    } else {
      Ext.Msg.alert('알림', '엑셀 전환 대상이 없습니다.');
      return;
    }
  },

  onPrint: function () {
    var me = this;
    var invoiceInforStore = me.getViewModel().getStore('storeInvoiceItem');

    // 선택된 대상이 있는지 먼저 체크
    var hasSelection = false;
    invoiceInforStore.each(function (record) {
      if (record.get('SELECT') === true) {
        hasSelection = true;
        return false; // 하나라도 있으면 체크 중단
      }
    });

    if (!hasSelection) {
      Ext.Msg.alert(
        replaceLocale(TITLE_INFO),
        replaceLocale('대상을 선택하세요'),
      );
      return;
    }

    // 인쇄 유형 선택 팝업창 생성
    var printTypeWindow = Ext.create('Ext.window.Window', {
      title: '인쇄 유형 선택',
      modal: true,
      layout: 'fit',
      items: [
        {
          xtype: 'container',
          layout: {
            type: 'vbox',
            align: 'center',
            pack: 'center',
          },
          padding: 20,
          items: [
            {
              xtype: 'container',
              layout: 'hbox',
              defaults: {
                xtype: 'button',
                margin: '0 5 0 5',
                width: 80,
              },
              items: [
                {
                  text: 'PI 출력',
                  handler: function () {
                    var isPalletPrint =
                      printTypeWindow.down('#cf_palletPrint').getValue();
                    printTypeWindow.close();
                    me.executePrint(true, isPalletPrint);
                  },
                },
                {
                  text: 'CI 출력',
                  handler: function () {
                    var isPalletPrint =
                      printTypeWindow.down('#cf_palletPrint').getValue();
                    printTypeWindow.close();
                    me.executePrint(false, isPalletPrint);
                  },
                },
              ],
            },
            {
              xtype: 'checkboxfield',
              itemId: 'cf_palletPrint',
              margin: '0 0 15 0',
              boxLabel: replaceLocale('pallet 표기 출력'),
            },
          ],
        },
      ],
      buttons: [
        {
          text: '닫기',
          ui: 'btnCls_other5',
          handler: function () {
            printTypeWindow.close();
          },
        },
      ],
    });

    printTypeWindow.show();
  },

  executePrint: function (isPiPrint, isPalletPrint) {
    var me = this;
    var invoiceInforStore = me.getViewModel().getStore('storeInvoiceItem');

    // SELECT가 체크된 레코드 수집 및 검증
    var shipOrderNos = [];
    var shipOrderSeqNos = [];
    var firstSelectedRecord = null;
    var hasError = false;
    var errorMsg = '';

    invoiceInforStore.each(function (record) {
      if (record.get('SELECT') === true) {
        if (!firstSelectedRecord) {
          firstSelectedRecord = record;
        }

        // 첫 번째 레코드와 Buyer / Consignee 일치 여부 확인
        if (record !== firstSelectedRecord) {
          if (
            record.get('CUSTOMER_NAME') !==
            firstSelectedRecord.get('CUSTOMER_NAME')
          ) {
            hasError = true;
            errorMsg =
              'Buyer가 다른 항목이 포함되어 있어 인쇄할 수 없습니다.<br>' +
              '동일한 Buyer 항목만 선택해 주세요.';
            return false;
          }
          if (
            record.get('CONSIGNEE_NAME') !==
            firstSelectedRecord.get('CONSIGNEE_NAME')
          ) {
            hasError = true;
            errorMsg =
              'Consignee가 다른 항목이 포함되어 있어 인쇄할 수 없습니다.<br>' +
              '동일한 Consignee 항목만 선택해 주세요.';
            return false;
          }
        }

        var shipOrderNo = record.get('SHIP_ORDER_NO');
        var shipOrderSeqNo = record.get('SHIP_ORDER_SEQNO');

        if (!shipOrderNo) {
          hasError = true;
          errorMsg = '출고의뢰번호가 없습니다.';
          return false;
        }

        if (!shipOrderSeqNo && shipOrderSeqNo !== 0) {
          hasError = true;
          errorMsg = shipOrderNo + '의 출고의뢰 순번 정보가 없습니다.';
          return false;
        }

        // Pi 출력인 경우
        if (isPiPrint) {
        }
        // 일반 출력인 경우
        else {
          if (record.get('PACKING_CNT') == 0) {
            hasError = true;
            errorMsg =
              shipOrderNo + '의 Packing 정보가 등록되어 있지 않습니다.';
            return false;
          }
        }

        shipOrderNos.push(shipOrderNo);
        shipOrderSeqNos.push(shipOrderSeqNo);
      }
    });

    // 에러가 있으면 경고
    if (hasError) {
      Ext.Msg.alert(replaceLocale(TITLE_INFO), replaceLocale(errorMsg));
      return;
    }

    // 선택된 레코드가 없으면 경고
    if (shipOrderNos.length === 0) {
      Ext.Msg.alert(
        replaceLocale(TITLE_INFO),
        replaceLocale('대상을 선택하세요'),
      );
      return;
    }

    if (
      !isPiPrint &&
      firstSelectedRecord &&
      !firstSelectedRecord.get('CI_NO')
    ) {
      Ext.Msg.alert(
        replaceLocale(TITLE_INFO),
        replaceLocale(
          firstSelectedRecord.get('SHIP_ORDER_NO') +
            '의 C/I No 정보가 없습니다.<br> C/I No 생성 후에 인쇄가 가능합니다.',
        ),
      );
      return;
    }

    if (isPiPrint && firstSelectedRecord && !firstSelectedRecord.get('PI_NO')) {
      Ext.Msg.alert(
        replaceLocale(TITLE_INFO),
        replaceLocale(
          firstSelectedRecord.get('SHIP_ORDER_NO') +
            '의 P/I No 정보가 없습니다.<br> P/I No 생성 후에 인쇄가 가능합니다.',
        ),
      );
      return;
    }

    if (isPiPrint && firstSelectedRecord && !firstSelectedRecord.get('BANK')) {
      Ext.Msg.alert(
        replaceLocale(TITLE_INFO),
        replaceLocale(
          firstSelectedRecord.get('SHIP_ORDER_NO') +
            '의 은행 정보가 없습니다.<br> 은행 정보 저장 후에 인쇄가 가능합니다.',
        ),
      );
      return;
    }

    var form = document.getElementById('viewerForm_WSA422');

    //Pi 출력
    if (isPiPrint) {
      form.action = Ext.manifest.reportUrl + 'SA/WSA400/WSA421_PI_REPORT2.jsp';
    }
    // 일반 출력
    else {
      if (isPalletPrint) {
        form.action = Ext.manifest.reportUrl + 'SA/WSA400/WSA421_REPORT2-pallet.jsp';
      } else {
        form.action = Ext.manifest.reportUrl + 'SA/WSA400/WSA421_REPORT2.jsp';
      }
    }

    form.target = 'viewerForm_WSA422';
    form.method = 'POST';
    form.FACTORY_CODE.value = gFactoryCode;
    // 여러 개의 SHIP_ORDER_NO를 콤마로 구분하여 전달
    form.SHIP_ORDER_NO.value = shipOrderNos.join(',');
    form.SHIP_ORDER_SEQNO.value = shipOrderSeqNos.join(',');

    form.submit();
  },
});
