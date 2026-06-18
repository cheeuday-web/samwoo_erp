/***************************************************************************
 * 프로그램명 : 구매관리 > 제품출고관리 > 제품출고처리
 * 파  일  명 : WSA521Controller
 * 작  성  자 : 김유진
 * 작  성  일 : 2024.11.13
 * 테  이  블 :
 * 참조 테이블:
 * 수정이력
 *    1.
 *       - 수정자   :
 *       - 수정내역 :
 * 설      명 : 제품출고처리 WSA521Controller
 ***************************************************************************/
Ext.define('iPlusERP.view.SA.WSA520.WSA521Controller', {
  extend: 'Ext.app.ViewController',
  alias: 'controller.WSA521',

  rSelectRecord: false,

  init: function () {
    this.control({
      WSA521: {
        boxready: 'onBoxReady',
      },
      'WSA521 button': {
        click: this.onBtnClick,
      },
      'WSA521 #grid_ProdShipment': {
        select: this.onSelect,
        cellclick: 'onCellClickMain',
      },
      'WSA521 #grid_ProdShipment textfield': {
        specialkey: this.onKeyPress,
      },
      'WSA521 #grid_ProdShipment2': {
        cellclick: 'onCellClickDetail',
        edit: 'onEditDetail',
      },

      'WSA521 #grid_ProdShipment2 checkcolumn': {
        checkchange: this.onCheckChange,
        headercheckchange: 'onheadercheckchange',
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
    me.getView().down('#cboPlant').setValue(gPlantCode);
  },

  onView: function () {
    var me = this;

    var grid = me.getView().down('#grid_ProdShipment');
    var store = me.getViewModel().getStore('Store_ProdShipment');

    store.load({
      params: {
        FACTORY_CODE: gFactoryCode,
        SHIP_REQ_DATE_FROM: Ext.util.Format.date(
          me.getView().down('#df_Search01_ToDate').getValue(),
          'Ymd',
        ), //출고요청일 FROM
        SHIP_REQ_DATE_TO: Ext.util.Format.date(
          me.getView().down('#df_Search01_FromDate').getValue(),
          'Ymd',
        ), //출고요청일 TO
        DELIVERY_DATE_FROM: me.getView().down('#df_Search02_ToDate').getValue()
          ? Ext.util.Format.date(
            me.getView().down('#df_Search02_ToDate').getValue(),
            'Ymd',
          )
          : '', //납기일 FROM
        DELIVERY_DATE_TO: me.getView().down('#df_Search02_FromDate').getValue()
          ? Ext.util.Format.date(
            me.getView().down('#df_Search02_FromDate').getValue(),
            'Ymd',
          )
          : '', //납기일 TO
        CUSTOMER_SEARCH_NAME: me.getView().down('#serchCustName').getValue()
          ? me.getView().down('#serchCustName').getValue()
          : '', // 거래처통합검색
        ITEM_CODE: me.getView().down('#SearchItemCode').getValue()
          ? me.getView().down('#SearchItemCode').getValue()
          : '', //품목코드

        MATERIAL_NAME: me.getView().down('#SearchItemName').getValue()
          ? me.getView().down('#SearchItemName').getValue()
          : '', //품목명
        MATERIAL_SPEC: me.getView().down('#SearchMaterialSpec').getValue()
          ? me.getView().down('#SearchMaterialSpec').getValue()
          : '', // 규격
        DEPARTMENT_NAME: me.getView().down('#SearchDeptName').getValue()
          ? me.getView().down('#SearchDeptName').getValue()
          : '', //실적부서
        ORDER_NO: me.getView().down('#serchOrderNo').getValue()
          ? me.getView().down('#serchOrderNo').getValue()
          : '', //수주번호
        CUST_ORDER_NO: me.getView().down('#serchCustOrderNo').getValue()
          ? me.getView().down('#serchCustOrderNo').getValue()
          : '', //고객발주번호
        SHIP_ORDER_NO: me.getView().down('#serchShipOrderNo').getValue()
          ? me.getView().down('#serchShipOrderNo').getValue()
          : '', //출고의뢰번호

        PLANT_CODE: me.getView().down('#cboPlant').getValue()
          ? me.getView().down('#cboPlant').getValue().toString()
          : '', //사업장
        ORDER_GBN: me.getView().down('#cboOrderGbn2').getValue()
          ? me.getView().down('#cboOrderGbn2').getValue().toString()
          : '', //수주구분
        SALE_MAN_CODE: me.getView().down('#tfSaleManCode').getValue()
          ? me.getView().down('#tfSaleManCode').getValue()
          : '', //영업담당자
        SEARCH_NAME: me.getView().down('#tf_Search').getValue()
          ? me.getView().down('#tf_Search').getValue()
          : '', // 통합검색
      },
      callback: function (records, op, success) {
        if (success) {
          if (records.length == 0) {
            me.getView().getEl().unmask();
            return;
          }

          // 키-> 출고의뢰번호
          const findRecord = store.findRecord(
            'SHIP_ORDER_NO',
            me.rSelectRecord ? me.rSelectRecord.get('SHIP_ORDER_NO') : '',
            0,
            false,
            false,
            true,
          );

          me.rSelectRecord = findRecord ? findRecord : store.getAt(0);

          grid.setSelection(me.rSelectRecord);
          grid.getView().focusRow(me.rSelectRecord, true);

          // me.onNew(); // 하단 그리드 reset
          me.getView().getEl().unmask();
        }
      },
    });
  },

  onView2: function (pShipOrderNo) {
    var me = this;

    var grid = me.getView().down('#grid_ProdShipment'); //
    var store = this.getViewModel().getStore('Store_ProdShipment');

    store.load({
      params: {
        FACTORY_CODE: gFactoryCode,
        SHIP_REQ_DATE_FROM: '',
        SHIP_REQ_DATE_TO: '',
        DELIVERY_DATE_FROM: '',
        DELIVERY_DATE_TO: '',
        CUSTOMER_SEARCH_NAME: '',
        ITEM_CODE: '',
        MATERIAL_NAME: '',
        MATERIAL_SPEC: '',
        DEPARTMENT_NAME: '',
        ORDER_NO: '',
        CUST_ORDER_NO: '',
        SHIP_ORDER_NO: pShipOrderNo,
        PLANT_CODE: '',
        ORDER_GBN: '',
        SALE_MAN_CODE: '',
      },
      callback: function (records, op, success) {
        if (success) {
          if (records.length == 0) {
            return;
          }

          const findRecord = store.findRecord(
            'SHIP_ORDER_NO',
            pShipOrderNo ? pShipOrderNo : '',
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

  onSelect: function (rowmodel, record, index, eOpts) {
    var me = this;

    // me.onNew();

    me.rSelectRecord = record;
  },

  // 신규 기능
  onNew: function () {
    var me = this;

    me.rSelectRecord = false;

    var form = me.getView().down('#form_Main');

    // 폼의 최초 세팅값을 다시 설정함.
    var fields = form.getForm().getFields().items;
    Ext.each(fields, function (field) {
      field.originalValue = field.beginValue;
    });

    form.getForm().reset();

    // form.getForm().reset();으로 리셋된 displayfield를 다시 선언해줌
    me.getView()
      .down('#dpf_1')
      .setValue(
        '<span style="color:purple;font-weight:bold"> ※바코드를 리딩하여 출고처리대상을 불러오세요.</span>',
      );
    me.getView()
      .down('#dpf_2')
      .setValue(
        '<span style="color:green;font-weight:bold"> ※수주등록시 창고의 사업장을 기준으로 해당 사업장의 창고로만 적용이 가능합니다.</span>',
      );
    me.getView()
      .down('#dpf_3')
      .setValue(
        '<span style="color:red;font-weight:bold"> ※출고시 출고량이 현재고량(CNT+CA)합보다 초과하여 출고할 수 없습니다.</span>',
      );

    // 신규일 경우 출고일 편집 활성화/ Cls 초기화
    me.getView().down('#df_ShippingDate').setReadOnly(false);
    me.getView().down('#df_ShippingDate').removeCls('fieldReadOnlyCls');

    var outStore = me.getViewModel().getStore('storeProdShipment2');
    if (outStore.getCount() > 0) {
      outStore.removeAll();
      outStore.clearData();
    }
  },

  //Window창 열기111111
  onOpenWindow: function (field) {
    var me = this;

    if (field.itemId == 'tf_ShippingNo') {
      var win = Ext.create('iPlusERP.view.SA.WSA520.WSA521_WIN01');
      win.show();
      win.getController().onView();

      win
        .down('#grid_ProdShipment')
        .on(
          'cellclick',
          function (view, td, cellIndex, record, tr, rowIndex, e, eOpts) {
            const dataIndex =
              view.headerCt.getGridColumns()[cellIndex].dataIndex;

            // 출고번호
            if (dataIndex == 'SHIPPING_NO') {
              me.onViewShippingNo(record.get('SHIPPING_NO'));
              win.close();
            }
          },
        );
    }
    // 창고
    else if (field.itemId == 'WAREHOUSE_NAME') {
      var grid = field.up('grid');
      var selected = grid.getSelectionModel().getSelection()[0];

      // 수주품목 grid => 창고column
      // const win = Ext.create('iPlusERP.view.CO.WCO100.WCO104_WIN01');
      // const win = Ext.create('iPlusERP.view.common.window.AddWareHouse');
      const win = Ext.create('iPlusERP.view.SA.WSA520.WSA521_AddWareHouse');

      win.getController().pCtrl = me;
      win.getController().pLocation = field.up('grid');
      win.getController().pSingleFlag = true;
      win.getController().pTypeFlag = '1,3'; // TYPE_FLAG(1:제품창고 2:생산창고 3:자재창고 4:협력업체)
      win.getController().pNotUseFlag = '0'; // 불용재고
      win.getController().pItemCode = selected.get('ITEM_CODE'); //아이템 코드
      win.show();
    }
  },

  // win => 창고 추가 (2)
  onSetSingleWareHouse: function (pRocation, record) {
    var me = this;

    var sm = pRocation.getSelectionModel().getSelection()[0];
    var warehouseCode = record.get('WAREHOUSE_CODE');
    var shippingQty = parseInt(sm.get('SHIPPING_QTY') || 0);

    if (warehouseCode == '001') { // CNT 자재창고
      if (parseInt(sm.get('GOODS_NOW_QTY1') || 0) < shippingQty) {
        Ext.Msg.alert('알림', '현재고량이 출고량보다 적습니다. <br>창고를 다시 선택해주세요.');
        return;
      }
    } else if (warehouseCode == '003') { // CNT 제품창고
      if (parseInt(sm.get('PRDCT_NOW_QTY1') || 0) < shippingQty) {
        Ext.Msg.alert('알림', '현재고량이 출고량보다 적습니다. <br>창고를 다시 선택해주세요.');
        return;
      }
    } else if (warehouseCode == 'P00015') { // CAB 자재창고
      if (parseInt(sm.get('GOODS_NOW_QTY2') || 0) < shippingQty) {
        Ext.Msg.alert('알림', '현재고량이 출고량보다 적습니다. <br>창고를 다시 선택해주세요.');
        return;
      }
    } else if (warehouseCode == 'P00008') { // CAB 제품창고
      if (parseInt(sm.get('PRDCT_NOW_QTY2') || 0) < shippingQty) {
        Ext.Msg.alert('알림', '현재고량이 출고량보다 적습니다. <br>창고를 다시 선택해주세요.');
        return;
      }
    } else if (warehouseCode == 'P00024') { // EVC 자재창고
      if (parseInt(sm.get('GOODS_NOW_QTY3') || 0) < shippingQty) {
        Ext.Msg.alert('알림', '현재고량이 출고량보다 적습니다. <br>창고를 다시 선택해주세요.');
        return;
      }
    } else if (warehouseCode == 'P00023') { // EVC 제품창고
      if (parseInt(sm.get('PRDCT_NOW_QTY3') || 0) < shippingQty) {
        Ext.Msg.alert('알림', '현재고량이 출고량보다 적습니다. <br>창고를 다시 선택해주세요.');
        return;
      }
    }

    // 유효성 통과 후 세팅
    sm.set('WAREHOUSE_CODE', record.get('WAREHOUSE_CODE'));
    sm.set('WAREHOUSE_NAME', record.get('WAREHOUSE_NAME'));
    sm.set('PLANT_CODE', record.get('PLANT_CODE'));
    sm.set('NOW_QTY1', record.get('NOW_QTY1'));
    sm.set('NOW_QTY2', record.get('NOW_QTY2'));
    sm.set('NOW_QTY3', record.get('NOW_QTY3'));

    if (warehouseCode == '001') {
      sm.set('GD_PRE_QTY', sm.get('GOODS_NOW_QTY1'));
    } else if (warehouseCode == '003') {
      sm.set('GD_PRE_QTY', sm.get('PRDCT_NOW_QTY1'));
    } else if (warehouseCode == 'P00015') {
      sm.set('GD_PRE_QTY', sm.get('GOODS_NOW_QTY2'));
    } else if (warehouseCode == 'P00008') {
      sm.set('GD_PRE_QTY', sm.get('PRDCT_NOW_QTY2'));
    } else if (warehouseCode == 'P00024') {
      sm.set('GD_PRE_QTY', sm.get('GOODS_NOW_QTY3'));
    } else if (warehouseCode == 'P00023') {
      sm.set('GD_PRE_QTY', sm.get('PRDCT_NOW_QTY3'));
    }

  },

  onSet_WORK_Single: function (pRocation, record, Param) {
    var me = this;

    var sm = pRocation.getSelectionModel().getSelection()[0];
    sm.set('WAREHOUSE_CODE', record.get('WAREHOUSE_CODE'));
    sm.set('WAREHOUSE_NAME', record.get('WAREHOUSE_NAME'));
  },

  //하단 그리드와 form 세팅
  onViewDetail: function (shippingNo) {
    var me = this;

    var store = me.getViewModel().getStore('storeProdShipment2');
    store.load({
      params: {
        FACTORY_CODE: gFactoryCode,
        SHIPPING_NO: shippingNo,
      },
      callback: function (records, op, success) {
        if (success) {
          if (records.length == 0) {
            return;
          }
          var form = me.getView().down('#form_Main').getForm();
          form.loadRecord(records[0]);

          //팝업창에서 출고처리번호 선택시, 출고일은 자동 읽기모드
          me.getView().down('#df_ShippingDate').setReadOnly(true);
          me.getView().down('#df_ShippingDate').addCls('fieldReadOnlyCls');
        }
      },
    });
  },

  //하단 그리드와 form 세팅
  onViewShippingNo: function (shippingNo) {
    var me = this;

    var store = me.getViewModel().getStore('storeshippinNoList');
    var outStore = me.getViewModel().getStore('storeProdShipment2');

    if (outStore.getCount() > 0) {
      outStore.removeAll();
      outStore.clearData();
    }

    store.load({
      params: {
        FACTORY_CODE: gFactoryCode,
        SHIPPING_NO: shippingNo,
      },
      callback: function (records, op, success) {
        if (success) {
          if (records.length == 0) {
            return;
          }
          var form = me.getView().down('#form_Main').getForm();
          form.loadRecord(records[0]);

          //팝업창에서 출고처리번호 선택시, 출고일은 자동 읽기모드
          me.getView().down('#df_ShippingDate').setReadOnly(true);
          me.getView().down('#df_ShippingDate').addCls('fieldReadOnlyCls');

          outStore.add(records);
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

      case 'btn_MoveOutItem': {
        // 제품출고처리 대상 적용
        me.onBtn_MoveOutItem(btn);
        break;
      }
    }
  },

  onBtn_MoveOutItem: function (btn) {
    var me = this;
    var custCode = false; // 거래처코드
    var custName = false; // 거래처코드
    var order_no = '';
    var order_seqno = '';
    var itemCode = '';
    var custFlag = false; // 서로 다른 거래처 유무 확인용 변수
    var deliveryDate = false; // 출고일
    var shippingQtyList = {};

    var setFlex = false;

    var selectStore = me.getViewModel().getStore('Store_ProdShipment'); //상단store
    var outStore = me.getViewModel().getStore('storeProdShipment2'); //하단 store

    selectStore.each(function (rec) {
      if (rec.get('CHECK_FLAG')) {
        itemCode += rec.get('ITEM_CODE') + ',';
        order_no += rec.get('ORDER_NO') + ',';
        order_seqno += rec.get('ORDER_SEQNO') + ',';
        shippingQtyList[rec.get('SHIIPLAN_SEQ')] =
          rec.get('SHIP_ORDER_QTY') - rec.get('PRE_SHIPPING_QTY');

        if (custCode == false) {
          custCode = rec.get('CUSTOMER_CODE');
          custName = rec.get('CUSTOMER_NAME');
          deliveryDate = rec.get('DELIVERY_DATE'); //출고일
        }
        if (custCode != rec.get('CUSTOMER_CODE')) {
          Ext.Msg.alert(
            '알림',
            '거래처가 서로 다릅니다. <br>거래처 정보를 확인해주세요.',
          );
          custFlag = false;
          return;
        }

        //납기일이 가장 최근인 날짜를 변수에 담는다.
        if (parseInt(deliveryDate) < parseInt(rec.get('DELIVERY_DATE'))) {
          deliveryDate = rec.get('DELIVERY_DATE');
        }

        // K/D 인경우 하단그리드 flex 1.5 로 변경
        if (rec.get('DIVIDED')) {
          setFlex = true;
        }

        custFlag = true;
      }
    });

    var fieldContainer = me.getView().down('#bottomFieldContainer'); //

    // if (setFlex) {
    //   fieldContainer.setFlex(2); // 기존 flex: 1 → 1.5로 변경
    //   fieldContainer.up('panel').updateLayout(); // 레이아웃 업데이트 필요할 경우
    // } else {
    //   fieldContainer.setFlex(1); // 기존 flex
    //   fieldContainer.up('panel').updateLayout(); // 레이아웃 업데이트 필요할 경우
    // }

    if (outStore.getCount() > 0) {
      outStore.removeAll();
      outStore.clearData();
    }

    // 선택한 행의 거래처 정보가 같다면
    if (custFlag) {
      // form.loadRecord(me.rSelectRecord);
      me.getView().getEl().mask(replaceLocale('데이터 처리중..'));

      me.getView().down('#df_ShippingDate').setReadOnly(false);
      me.getView().down('#df_ShippingDate').removeCls('fieldReadOnlyCls');

      me.getView().down('#df_ShippingDate').setValue(getServerDateSync());

      var arrayRecords = [];

      for (var i = 0; i < selectStore.getCount(); i++) {
        var record = selectStore.getAt(i);
        var cRecord = record.copy(null);

        if (record.get('CHECK_FLAG')) {
          // 중복레코드 방지로 인해 조건 사용 (출고의뢰번호 + 출고의뢰 순번  키)
          if (
            !outStore.findRecord(
              'SHIPPLAN_SEQ_ORDER_NO',
              record.get('SHIPPLAN_SEQ') + record.get('ORDER_NO'),
              0,
              false,
              false,
              true,
            )
          ) {
            //출고가능량 = 출고의뢰량 - 대기창고수량 - 기출고량
            // cRecord.set('GD_PRE_QTY', record.get('SHIP_ORDER_QTY') - record.get('WAIT_WAREHOUSE_QTY') - record.get('PRE_SHIPPING_QTY'), {
            //   dirty: false,
            // });
            // cRecord.set('SHIPPING_QTY', record.get('SHIP_ORDER_QTY'), {
            //   dirty: false,
            // });

            cRecord.set('SHIPPING_QTY', record.get('GD_PRE_QTY'), {
              dirty: false,
            }); //출고량 =  출고가능량

            arrayRecords.push(cRecord);
          }
        }
      }

      for (var j = 0; j < arrayRecords.length; j++) {
        arrayRecords[j].data.INSPECT_NO_C =
          arrayRecords[j].data.INSPECT_NO + arrayRecords[j].data.INSPECT_SEQNO;
        outStore.add(arrayRecords[j].data);

        Ext.Ajax.request({
          method: 'POST',
          url: Ext.manifest.api_url + '/com/SA/WSA520/jvWSA521_03_LIST2',
          params: {
            FACTORY_CODE: gFactoryCode,
            ORDER_NO: arrayRecords[j].data.ORDER_NO,
            ORDER_SEQNO: arrayRecords[j].data.ORDER_SEQNO,
            ITEM_CODE: arrayRecords[j].data.ITEM_CODE,
            PACKING_NO: arrayRecords[j].data.PACKING_NO,
            PACKING_SEQNO: arrayRecords[j].data.PACKING_SEQNO,
            INSPECT_NO: arrayRecords[j].data.INSPECT_NO,
            INSPECT_SEQNO: arrayRecords[j].data.INSPECT_SEQNO,
            ISPECT_NO_C:
              arrayRecords[j].data.INSPECT_NO +
              arrayRecords[j].data.INSPECT_SEQNO,
          },
          success: function (response) {
            me.getView().getEl().unmask();
            var obj = response.responseText
              ? Ext.JSON.decode(response.responseText)
              : response.responseJson;
            if (obj.data) {
              outStore.add(obj.data); //넉다운 정보
            }
            me.onSettingOutStore(custCode, custName);
          },
          failure: function () {
            me.getView().getEl().unmask();
          },
        });
      }
    }
  },

  onSettingOutStore: function (custCode, custName) {
    var me = this;

    var outStore = me.getViewModel().getStore('storeProdShipment2'); //하단 store

    me.getView().down('#df_ShippingDate').setReadOnly(false);
    me.getView().down('#df_ShippingDate').removeCls('fieldReadOnlyCls');

    me.getView().down('#df_ShippingDate').setValue(getServerDateSync());

    outStore.sort([
      { property: 'INSPECT_NO_C', direction: 'ASC' }, // 첫 번째 기준: shipplanseq
    ]);

    //form 정보 세팅
    var shippingAmount = 0; //공급가액
    var shippingTax = 0; // 세액

    for (var i = 0; i < outStore.getCount(); i++) {
      var rec = outStore.getAt(i);
      // 디테일 화면의 공급가액, 세액을 구한다.
      shippingAmount += parseInt(rec.get('SHIPPING_AMOUNT'));
      shippingTax += parseInt(rec.get('SHIPPING_TAX_AMOUNT'));
    }

    //form 셋팅
    me.getView().down('#tf_ShippingNo').setValue(null); // 출고처리 번호 reset
    me.getView().down('#tf_CustomerName').setValue(custName); //거래처명
    me.getView().down('#tf_CustomerCode').setValue(custCode); // 거래처코드
    me.getView().down('#nf_ShippingAmount').setValue(shippingAmount); // form_공급가액
    me.getView().down('#nf_ShippingTaxAmount').setValue(shippingTax); // form_세액
    me.getView()
      .down('#nf_TotalAmount')
      .setValue(parseInt(shippingAmount) + parseInt(shippingTax)); // form_총합계액
  },

  onBtn_Menu_Click: function (menu) {
    var me = this;

    var btn = menu.up('button');

    if (btn.itemId == 'btn_SearchDate01') {
      me.onSet_BtnText(btn, '출고요청일', menu);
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
    me.getView().down('#serchShipOrderNo').setValue(''); // 출고의뢰번호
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

  // TO_DO: 확인하기
  // 상단 그리드 cellclick_CNT
  onCellClickMain: function (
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
    me.rClickRecord = record;

    var store = me.getViewModel().getStore('storeProdShipment2');

    const dataIndex = view.headerCt.getGridColumns()[cellIndex].dataIndex; // 다시 열었을 경우 상태 유지 관련...???

    if (dataIndex == 'CNT') {
      me.onOpenWindowCNT(); // K/D 정보 win창 열기
    }

    if (dataIndex == 'SHIP_ORDER_NO') {
      //출고의뢰번호
      if (store.getCount() > 0) {
        store.removeAll();
        store.clearData();
      }

      var topStore = me.getViewModel().getStore('Store_ProdShipment');

      topStore.each(function (record, index) {
        if (record.get('CHECK_FLAG')) {
          record.set('CHECK_FLAG', false);
        }
        me.rSelectRecord.set(
          'SHIPPING_QTY',
          record.get('SHIP_ORDER_QTY') - record.get('PRE_SHIPPING_QTY'),
          { dirty: false },
        );
      });

      store.add(me.rSelectRecord.copy(null)); // 하단 Store에 추가
    }
  },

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
    me.rClickRecord = record;

    var grid = me.getView().down('#grid_ProdShipment2');
    var store = grid.getStore();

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
      win.getController().rRegFlag = false;
      win.getController().rSearchFlag = false;
      win.show();

      win.on('close', function () {
        // me.onView();
      });
    }
  },

  onEditDetail: function (editor, context, eOpts) {
    var me = this;
    var record = context.record;
    var store = me.getViewModel().getStore('storeProdShipment2'); // 하단 store
    var sumShippingAmount = 0; // 공급가액 합계
    var sumShippngTax = 0; // 세액 합계

    // 출고량
    if (context.field == 'SHIPPING_QTY' && record.get('M_FLAG') == '1') {
      record.set(
        'SHIPPING_AMOUNT',
        record.get('SHIPPING_UPRICE') * record.get('SHIPPING_QTY'),
      ); //공급가액 = 단가 * 출고량
      if (record.get('VAT_INC_FLAG')) {
        record.set('SHIPPING_TAX_AMOUNT', record.get('SHIPPING_AMOUNT') * 0.1); //세액 = 공급가액 * 0.1
      } else {
        record.set('SHIPPING_TAX_AMOUNT', 0); //세액 =0 부가세 여부가 없으면 0
      }

      for (var i = 0; i < store.getCount(); i++) {
        var rec = store.getAt(i);

        // 같은 출고의뢰번호 이면서 자재인 레코드에 대해 SETTING
        if (
          record.get('SHIPPLAN_SEQ') == rec.get('SHIPPLAN_SEQ') &&
          rec.get('M_FLAG') != '1' &&
          record.get('INSPECT_NO_C') == rec.get('INSPECT_NO_C')
        ) {
          rec.set(
            'SHIPPING_QTY',
            parseInt(rec.get('MAT_QTY')) * parseInt(record.get('SHIPPING_QTY')),
          );
        }

        sumShippingAmount += parseInt(rec.get('SHIPPING_AMOUNT'));
        sumShippngTax += parseInt(rec.get('SHIPPING_TAX_AMOUNT'));
      }

      // 출고량 편집 시, form에 있는 공급가액, 세액, 총합계액 자동계산
      me.getView().down('#nf_ShippingAmount').setValue(sumShippingAmount); // form_공급가액
      me.getView().down('#nf_ShippingTaxAmount').setValue(sumShippngTax); // form_세액
      me.getView()
        .down('#nf_TotalAmount')
        .setValue(parseInt(sumShippingAmount) + parseInt(sumShippngTax)); // form_총합계액
    }
  },

  // 저장 => 디테일 저장
  onReg: function () {
    var me = this;
    var isThere = false;

    const form = me.getView().down('#form_Main').getForm();

    if (!form.isValid()) {
      Ext.Msg.alert(TITLE_INFO, MESSAGE_FIELD_VALIDATION);
      return;
    }
    const store = me.getViewModel().getStore('storeProdShipment2');
    store.each(function (record) {
      if (record.get('SHIP_FLAG')) {
        isThere = true;
      }
    });

    if (store.getCount() == 0) {
      Ext.Msg.alert('알림', '대상이 없습니다.');
      return;
    }

    //그리드 유효성 체크!
    if (!me.onCheckTSA403()) {
      return;
    }

    if (
      me.getView().down('#df_ShippingDate').getValue() > getServerDateSync()
    ) {
      Ext.Msg.alert(TITLE_INFO, '오늘을 초과한 날짜에 출고는 불가능 합니다.');
      return;
    }

    Ext.MessageBox.show({
      title: replaceLocale(TITLE_INFO),
      msg: replaceLocale(MESSAGE_REG_QUESTION),
      buttons: Ext.Msg.YESNO,
      icon: Ext.MessageBox.INFO,
      fn: function (msg) {
        if (msg == 'yes') {
          me.getView().getEl().mask(replaceLocale('데이터 처리중..'));
          Ext.Ajax.request({
            method: 'POST',
            url: Ext.manifest.api_url + '/com/SA/WSA520/jvWSA521_01_IUD',
            params: {
              TSA402VO: Ext.encode(me.onItemsTSA402(form)), // 메인 폼데이터
              TSA403VO: Ext.encode(me.onItemsTSA403()),
              TSA403DVO: Ext.encode(me.onItemsTSA403D()),
            },
            success: function (response) {
              me.getView().getEl().unmask();
              var obj = response.responseText
                ? Ext.JSON.decode(response.responseText)
                : response.responseJson;
              if (obj && obj.success == 'false') {
                Ext.MessageBox.show({
                  title: TITLE_ERROR,
                  msg: obj.message,
                  icon: Ext.MessageBox.ERROR,
                  buttons: Ext.Msg.OK,
                });
                return;
              }
              me.getView().down('#tf_ShippingNo').setValue(obj.SHIPPING_NO);
              me.onViewShippingNo(obj.SHIPPING_NO);
              showToast(TITLE_INFO, MESSAGE_REG);
              me.onView();
            },
            failure: function () {
              me.getView().getEl().unmask();
            },
          });
        }
      },
    });
  },
  // FORM 내용
  onItemsTSA402: function (form) {
    var me = this;
    const values = form.getValues();

    values.IUD = 'IU';
    values.OPMAN_CODE = gUserId;
    values.FACTORY_CODE = gFactoryCode;
    values.OPMAN_CODE2 = gUserId;
    values.SHIPPING_DATE2 = Ext.util.Format.date(
      me.getView().down('#df_ShippingDate').getValue(),
      'Ymd',
    );

    return values;
  },

  // tab => 수주품목 grid [params]
  onItemsTSA403: function () {
    var me = this;

    let items = [];
    const store = me.getViewModel().getStore('storeProdShipment2');

    for (var i = 0; i < store.getCount(); i++) {
      const record = store.getAt(i);

      // if (record.get('SHIP_FLAG')) {
      if (record.get('M_FLAG') == '1') {
        record.set('FACTORY_CODE', gFactoryCode);
        record.set(
          'CUSTOMER_CODE',
          me.getView().down('#tf_CustomerCode').getValue(),
        ); //거래처
        record.set(
          'INSPECT_NO_C',
          record.get('INSPECT_NO') + record.get('INSPECT_SEQNO'),
        );
        record.set('SHIPPING_QTY', record.get('SHIPPING_QTY'));
        record.set(
          'SHIPPING_DATE2',
          Ext.util.Format.date(
            me.getView().down('#df_ShippingDate').getValue(),
            'Ymd',
          ),
        ); //납기일
        record.set('OPMAN_CODE', gUserId);
        record.set('IUD', 'IU');

        items.push(record.data);
      }
    }

    return items;
  },

  onItemsTSA403D: function () {
    var me = this;

    let items = [];
    const store = me.getViewModel().getStore('storeProdShipment2');

    for (var i = 0; i < store.getCount(); i++) {
      const record = store.getAt(i);

      // if (record.get('SHIP_FLAG')) {
      if (record.get('M_FLAG') == '2') {
        record.set('FACTORY_CODE', gFactoryCode);
        // record.set('INSPECT_NO_C', record.get('INSPECT_NO') + record.get('INSPECT_SEQNO'));

        record.set(
          'SHIPPING_DATE2',
          Ext.util.Format.date(
            me.getView().down('#df_ShippingDate').getValue(),
            'Ymd',
          ),
        ); //납기일
        record.set('OPMAN_CODE', gUserId);
        record.set('IUD', 'IU');

        record.set('SHIPPING_QTY', record.get('SHIPPING_QTY'));

        items.push(record.data);
      }
    }

    // console.log(items);
    return items;
  },

  // 하단 GRID
  onCheckTSA403: function () {
    var me = this;
    let isThere = true;

    const grid = me.getView().down('#grid_ProdShipment2');
    const store = me.getViewModel().getStore('storeProdShipment2');

    for (var i = 0; i < store.getCount(); i++) {
      var record = store.getAt(i);
      var rowNo = i + 1;

      // 제품만 비교한다.
      if (record.get('M_FLAG') == '1' && record.get('CNT') == '미설정') {
        if (!record.get('SHIPPING_QTY')) {
          // 출고량
          onCellEditFocusAlert(i, 'SHIPPING_QTY', grid);
          return;
        }

        if (
          parseInt(record.get('GD_PRE_QTY')) + parseInt(record.get('WAIT_WAREHOUSE_QTY') || 0) < parseInt(record.get('SHIPPING_QTY'))) {
          // 출고량
          Ext.Msg.alert(
            '알림',
            rowNo + '행의 출고량이 출고가능량을 초과했습니다.<br>출고량을 다시 확인해주세요.',
          );
          return;
        }
        if (!record.get('WAREHOUSE_NAME')) {
          // 창고
          onCellEditFocusAlert(i, 'WAREHOUSE_NAME', grid);
          return;
        }

        // 출고량 사업장 별 비교
        if (record.get('WAREHOUSE_CODE') == '003') {
          if ((parseInt(record.get('PRDCT_NOW_QTY1')) + parseInt(record.get('PRE_SHIPPING_QTY')) + parseInt(record.get('WAIT_WAREHOUSE_QTY') || 0)) < parseInt(record.get('SHIPPING_QTY'))) {
            Ext.Msg.alert(
              '알림',
              rowNo + '행의 출고량이 현재고(CNT)_제품창고 보다 초과하여 출고할 수 없습니다.<br>출고량을 확인해주세요.',
            );
            return;
          }
        } else if (record.get('WAREHOUSE_CODE') == '001') {
          if ((parseInt(record.get('GOODS_NOW_QTY1')) + parseInt(record.get('PRE_SHIPPING_QTY')) + parseInt(record.get('WAIT_WAREHOUSE_QTY') || 0)) < parseInt(record.get('SHIPPING_QTY'))) {
            Ext.Msg.alert(
              '알림',
              rowNo + '행의 출고량이 현재고(CNT)_자재창고 보다 초과하여 출고할 수 없습니다.<br>출고량을 확인해주세요.',
            );
            return;
          }
        } else if (record.get('WAREHOUSE_CODE') == 'P00008') {
          if ((parseInt(record.get('PRDCT_NOW_QTY2')) + parseInt(record.get('PRE_SHIPPING_QTY')) + parseInt(record.get('WAIT_WAREHOUSE_QTY') || 0)) < parseInt(record.get('SHIPPING_QTY'))) {
            Ext.Msg.alert(
              '알림',
              rowNo + '행의 출고량이 현재고(CAB)_제품창고 보다 초과하여 출고할 수 없습니다.<br>출고량을 확인해주세요.',
            );
            return;
          }
        } else if (record.get('WAREHOUSE_CODE') == 'P00015') {
          if ((parseInt(record.get('GOODS_NOW_QTY2')) + parseInt(record.get('PRE_SHIPPING_QTY')) + parseInt(record.get('WAIT_WAREHOUSE_QTY') || 0)) < parseInt(record.get('SHIPPING_QTY'))) {
            Ext.Msg.alert(
              '알림',
              rowNo + '행의 출고량이 현재고(CAB)_자재창고 보다 초과하여 출고할 수 없습니다.<br>출고량을 확인해주세요.',
            );
            return;
          }
        } else if (record.get('WAREHOUSE_CODE') == 'P00023') {
          if ((parseInt(record.get('PRDCT_NOW_QTY3')) + parseInt(record.get('PRE_SHIPPING_QTY')) + parseInt(record.get('WAIT_WAREHOUSE_QTY') || 0)) < parseInt(record.get('SHIPPING_QTY'))) {
            Ext.Msg.alert(
              '알림',
              rowNo + '행의 출고량이 현재고(EVC)_제품창고 보다 초과하여 출고할 수 없습니다.<br>출고량을 확인해주세요.',
            );
            return;
          }
        } else if (record.get('WAREHOUSE_CODE') == 'P00024') {
          if ((parseInt(record.get('GOODS_NOW_QTY3')) + parseInt(record.get('PRE_SHIPPING_QTY')) + parseInt(record.get('WAIT_WAREHOUSE_QTY') || 0)) < parseInt(record.get('SHIPPING_QTY'))) {
            Ext.Msg.alert(
              '알림',
              rowNo + '행의 출고량이 현재고(EVC)_자재창고 보다 초과하여 출고할 수 없습니다.<br>출고량을 확인해주세요.',
            );
            return;
          }
        }
        // if (record.get('PLANT_CODE') == '001') {
        //   if (
        //     (parseInt(record.get('PRDCT_NOW_QTY1')) + parseInt(record.get('PRE_SHIPPING_QTY'))) < parseInt(record.get('SHIPPING_QTY')) //업데이트시는 이전출고량이 입고후에 출괴되므로 PRE_SHIPPING_QTY를 더한 수량에서 출고해야함
        //   ) {
        //     Ext.Msg.alert(
        //       '알림',
        //       '출고량이 현재고(CNT)_제품창고 보다 초과하여 출고할 수 없습니다.<br>출고량을 확인해주세요.',
        //     );
        //     return;
        //   }
        // } else if (record.get('PLANT_CODE') == '002') {
        //   if (
        //     (parseInt(record.get('PRDCT_NOW_QTY2')) + parseInt(record.get('PRE_SHIPPING_QTY'))) < //업데이트시는 이전출고량이 입고후에 출괴되므로 PRE_SHIPPING_QTY를 더한 수량에서 출고해야함
        //     parseInt(record.get('SHIPPING_QTY'))
        //   ) {
        //     Ext.Msg.alert(
        //       '알림',
        //       '출고량이 현재고(CA)_제품창고 보다 초과하여 출고할 수 없습니다.<br>출고량을 확인해주세요.',
        //     );
        //     return;
        //   }
        // } else if (record.get('PLANT_CODE') == '003') {
        //   if (
        //     (parseInt(record.get('PRDCT_NOW_QTY3')) + parseInt(record.get('PRE_SHIPPING_QTY'))) < //업데이트시는 이전출고량이 입고후에 출괴되므로 PRE_SHIPPING_QTY를 더한 수량에서 출고해야함
        //     parseInt(record.get('SHIPPING_QTY'))
        //   ) {
        //     Ext.Msg.alert(
        //       '알림',
        //       '출고량이 현재고(EVC)_제품창고 보다 초과하여 출고할 수 없습니다.<br>출고량을 확인해주세요.',
        //     );
        //     return;
        //   }
        // } else {
        //   Ext.Msg.alert('알림', '출고창고를 확인해주세요.');
        //   return;
        // }

        // if (parseInt(record.get('NOW_QTY1')) + parseInt(record.get('NOW_QTY1')) < parseInt(record.get('SHIPPING_QTY'))) {
        //     // 출고량
        //     Ext.Msg.alert('알림', '출고량이 현재고량 보다 초과하여 출고할 수 없습니다.<br>출고량을 확인해주세요.');
        //     return;
        // }
      } else if (record.get('M_FLAG') == '2') {
        // 넉다운 자재 유효성

        // 출고량 사업장 별 비교
        if (record.get('WAREHOUSE_CODE') == '003') {
          if ((parseInt(record.get('PRDCT_NOW_QTY1')) + parseInt(record.get('PRE_SHIPPING_QTY')) + parseInt(record.get('WAIT_WAREHOUSE_QTY') || 0)) < parseInt(record.get('SHIPPING_QTY'))) {
            Ext.Msg.alert(
              '알림',
              rowNo + '행의 출고량이 현재고(CNT)_제품창고 보다 초과하여 출고할 수 없습니다.<br>출고량을 확인해주세요.',
            );
            return;
          }
        } else if (record.get('WAREHOUSE_CODE') == '001') {
          if ((parseInt(record.get('GOODS_NOW_QTY1')) + parseInt(record.get('PRE_SHIPPING_QTY')) + parseInt(record.get('WAIT_WAREHOUSE_QTY') || 0)) < parseInt(record.get('SHIPPING_QTY'))) {
            Ext.Msg.alert(
              '알림',
              rowNo + '행의 출고량이 현재고(CNT)_자재창고 보다 초과하여 출고할 수 없습니다.<br>출고량을 확인해주세요.',
            );
            return;
          }
        } else if (record.get('WAREHOUSE_CODE') == 'P00008') {
          if ((parseInt(record.get('PRDCT_NOW_QTY2')) + parseInt(record.get('PRE_SHIPPING_QTY')) + parseInt(record.get('WAIT_WAREHOUSE_QTY') || 0)) < parseInt(record.get('SHIPPING_QTY'))) {
            Ext.Msg.alert(
              '알림',
              rowNo + '행의 출고량이 현재고(CAB)_제품창고 보다 초과하여 출고할 수 없습니다.<br>출고량을 확인해주세요.',
            );
            return;
          }
        } else if (record.get('WAREHOUSE_CODE') == 'P00015') {
          if ((parseInt(record.get('GOODS_NOW_QTY2')) + parseInt(record.get('PRE_SHIPPING_QTY')) + parseInt(record.get('WAIT_WAREHOUSE_QTY') || 0)) < parseInt(record.get('SHIPPING_QTY'))) {
            Ext.Msg.alert(
              '알림',
              rowNo + '행의 출고량이 현재고(CAB)_자재창고 보다 초과하여 출고할 수 없습니다.<br>출고량을 확인해주세요.',
            );
            return;
          }
        } else if (record.get('WAREHOUSE_CODE') == 'P00023') {
          if ((parseInt(record.get('PRDCT_NOW_QTY3')) + parseInt(record.get('PRE_SHIPPING_QTY')) + parseInt(record.get('WAIT_WAREHOUSE_QTY') || 0)) < parseInt(record.get('SHIPPING_QTY'))) {
            Ext.Msg.alert(
              '알림',
              rowNo + '행의 출고량이 현재고(EVC)_제품창고 보다 초과하여 출고할 수 없습니다.<br>출고량을 확인해주세요.',
            );
            return;
          }
        } else if (record.get('WAREHOUSE_CODE') == 'P00024') {
          if ((parseInt(record.get('GOODS_NOW_QTY3')) + parseInt(record.get('PRE_SHIPPING_QTY')) + parseInt(record.get('WAIT_WAREHOUSE_QTY') || 0)) < parseInt(record.get('SHIPPING_QTY'))) {
            Ext.Msg.alert(
              '알림',
              rowNo + '행의 출고량이 현재고(EVC)_자재창고 보다 초과하여 출고할 수 없습니다.<br>출고량을 확인해주세요.',
            );
            return;
          }
        } else {
          Ext.Msg.alert('알림', '출고창고를 확인해주세요.');
          return;
        }
      }
    }

    return isThere;
  },

  // 삭제 btn
  onDelete: function (btn) {
    var me = this;

    let isThere = false;
    let delItems = [];
    let items = [];

    const store = me.getViewModel().getStore('storeProdShipment2'); //하단GRID

    store.each(function (record) {
      if (record.get('DELETE')) {
        isThere = true;

        record.set('FACTORY_CODE', gFactoryCode);
        record.set('OPMAN_CODE', gUserId);
        record.set('IUD', 'D');

        delItems.push(record);
        items.push(record.data);
      }
    });

    if (!isThere) {
      Ext.Msg.alert(TITLE_INFO, MESSAGE_SELECT_COUNT_GRID); // 공통JS => 대상 선택 알림
      return;
    }

    Ext.MessageBox.show({
      title: replaceLocale(TITLE_INFO),
      msg: replaceLocale(MESSAGE_DELETE_GRID),
      buttons: Ext.Msg.YESNO,
      icon: Ext.MessageBox.INFO,
      fn: function (mag) {
        if (mag == 'yes') {
          me.onTSA403_DELETE();
        }
      },
    });
  },

  // 삭제 기능
  onTSA403_DELETE: function () {
    var me = this;

    const form = me.getView().down('#form_Main').getForm();
    const store = me.getViewModel().getStore('storeProdShipment2'); //하단GRID

    me.getView().getEl().mask(replaceLocale('데이터 처리중..'));

    Ext.Ajax.request({
      method: 'POST',
      url: Ext.manifest.api_url + '/com/SA/WSA520/jvWSA521_01_IUD',
      params: {
        TSA402VO: Ext.encode(me.onItemsTSA402_D(form)), // 메인 폼데이터
        TSA403VO: Ext.encode(me.onItemsTSA403_D()),
        TSA403DVO: Ext.encode(me.onItemsTSA403D_D()),
      },
      success: function (response) {
        // me.getView().getEl().unmask();

        var obj = response.responseText
          ? Ext.JSON.decode(response.responseText)
          : response.responseJson;
        if (obj && obj.success == 'false') {
          Ext.MessageBox.show({
            title: TITLE_ERROR,
            msg: obj.message,
            icon: Ext.MessageBox.ERROR,
            buttons: Ext.Msg.OK,
          });
          return;
        }

        showToast(TITLE_INFO, MESSAGE_DELETE);
        me.onView();
        me.onNew(); // 하단그리드 초기화
      },
      failure: function () {
        me.getView().getEl().unmask();
      },
    });
  },

  // FORM 내용
  onItemsTSA402_D: function (form) {
    var me = this;
    const values = form.getValues();

    values.IUD = 'D';
    values.OPMAN_CODE = gUserId;
    values.FACTORY_CODE = gFactoryCode;
    values.OPMAN_CODE2 = gUserId;
    values.SHIPPING_DATE2 = Ext.util.Format.date(
      me.getView().down('#df_ShippingDate').getValue(),
      'Ymd',
    );

    return values;
  },

  // tab => 수주품목 grid [params]
  onItemsTSA403_D: function () {
    var me = this;

    let items = [];

    const store = me.getViewModel().getStore('storeProdShipment2');

    for (var i = 0; i < store.getCount(); i++) {
      const record = store.getAt(i);

      if (record.get('M_FLAG') == '1' && record.get('DELETE')) {
        record.set('OPMAN_CODE', gUserId);
        record.set('FACTORY_CODE', gFactoryCode);
        record.set(
          'INSPECT_NO_C',
          record.get('INSPECT_NO') + record.get('INSPECT_SEQNO'),
        );
        record.set(
          'CUSTOMER_CODE',
          me.getView().down('#tf_CustomerCode').getValue(),
        ); //거래처

        record.set(
          'SHIPPING_DATE2',
          Ext.util.Format.date(record.get('SHIPPING_DATE'), 'Ymd'),
        ); //납기일
        record.set('IUD', 'D');
        items.push(record.data);
      }
    }
    return items;
  },

  onItemsTSA403D_D: function () {
    var me = this;

    let items = [];
    const store = me.getViewModel().getStore('storeProdShipment2');

    for (var i = 0; i < store.getCount(); i++) {
      const record = store.getAt(i);

      // if (record.get('SHIP_FLAG')) {
      if (record.get('M_FLAG') == '2' && record.get('DELETE')) {
        record.set('FACTORY_CODE', gFactoryCode);

        record.set(
          'SHIPPING_DATE2',
          Ext.util.Format.date(
            me.getView().down('#df_ShippingDate').getValue(),
            'Ymd',
          ),
        ); //납기일
        record.set('OPMAN_CODE', gUserId);

        record.set('IUD', 'D');

        record.set('SHIPPING_QTY', record.get('SHIPPING_QTY'));

        items.push(record.data);
      }
    }

    return items;
  },

  // 하단 그리드 선택시,
  onCheckChange: function (checkcolumn, rowIndex, checked, record, e, eOpts) {
    // 체크 되었을때 공급가액, 부가세액, 총금액 합계
    var me = this;

    var grid = checkcolumn.view;
    var dataIndex = checkcolumn.dataIndex;
    var store = grid.getStore();
    var record = store.getAt(rowIndex);

    if (dataIndex == 'SHIP_FLAG') {
      record.set('SHIPPING_QTY', checked ? record.get('SHIPPING_QTY_E') : 0);
    }
  },
  onheadercheckchange: function (column, checked, e, eOpts) {
    var me = this;

    var grid = column.up('grid');
    var store = grid.getStore();

    store.each(function (record, index) {
      if (record.get('SHIP_FLAG')) {
        record.set('SHIPPING_QTY', checked ? record.get('SHIPPING_QTY_E') : 0);
      }
    });
  },

  onKeyPress: function (textfield, event, options) {
    if (event.getKey() == event.ENTER) {
      this.onView();
    }
  },

  // 재고조회 버튼
  OpenWma622: function () {
    var me = this;

    var Open_WMA622 = Ext.create('iPlusERP.view.MA.WMA600.WMA622_VW', {});
    Open_WMA622.showWindowFlag = true;

    var Window = Ext.create('Ext.window.Window', {
      title: '재고현황',
      width: '80%',
      height: '80%',
      layout: 'fit',
      maximizable: true,
      items: [Open_WMA622],
    });
    Window.down('#tf_Search').setValue(
      me.rClickRecord ? me.rClickRecord.get('ITEM_CODE') : '',
    );

    Window.show();
    Open_WMA622.getController().onView();
  },
});
