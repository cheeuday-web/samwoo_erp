/***************************************************************************
 * 프로그램명 : 영업관리 > 출고관리 > PackingList현황
 * 파  일  명 : WSA416_CT
 * 작  성  자 : 김정홍
 * 작  성  일 : 
 * 테  이  블 :
 * 참조 테이블: 
 * 
 * 수정이력 
 *    1. 
 *       - 수정자   : 
 *       - 수정내역 : 

 * 설      명 : PackingList현황 controller
 ***************************************************************************/
Ext.define('iPlusERP.controller.SA.WSA410.WSA416_CT', {
  extend: 'Ext.app.ViewController',
  alias: 'controller.WSA416_CT',

  rSelectRecord: false,
  minShipReqDate: false,
  maxShipReqDate: false,

  init: function () {
    this.control({
      WSA416: {
        boxready: 'onBoxReady',
      },
      'WSA416 #gridPackingList': {
        // select: this.onSelect,
        // selectionchange: this.onSelectionChange,
        // itemclick: this.onItemClick,
        // cellclick: this.onCellClick,
      },
      'WSA416 textfield': {
        specialkey: this.onKeyPress,
      },
      'WSA416 button': {
        click: this.onBtn_Click,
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

  onBtn_Click: function (btn) {
    var me = this;

    switch (btn.itemId) {
      case 'btn_Apply': {
        me.onBtn_Menu_Click(btn); // 출고요청일 적용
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
      case 'btn_onBarCodeOutPut': {
        me.onbtn_onBarCodeOutPut(btn); //선택건 바코드 출력
        break;
      }
      case 'btn_onMovePackingList': {
        me.onbtn_onMovePackingList(btn); //PackingList 등록으로 이동
        break;
      }
    }
  },

  onBoxReady: function () {
    var me = this;
    // me.getView().down('#cboPlant').setValue(['001', '002', '003']);
  },

  onKeyPress: function (textfield, event, options) {
    var me = this;
    if (event.getKey() == event.ENTER) {
      var btn = me.getView().down('#btn_Search');
      this.onView_SearchField(btn);
    }
  },

  onSelect: function (grid, record, index, eOpts) {
    var me = this;

    if (!record.get('CHECK')) return;

    me.rSelect = index;
    me.rSelectRecord = record;
  },

  onItemClick: function (view, record, item, index, e, eOpts) {
    var me = this;

    if (e.getTarget('.x-grid-checkcolumn')) {
      return;
    }

    me.rSelect = index;
    me.rSelectRecord = record;
  },

  onCellClick: function (view, td, cellIndex, record, tr, rowIndex, e, eOpts) {
    var me = this;

    var column = view.getHeaderAtIndex(cellIndex);

    if (column.xtype === 'checkcolumn') {
      return;
    }

    me.rSelect = rowIndex;
    me.rSelectRecord = record;
  },

  onSelectionChange: function (grid, selection, eOpts) {
    var me = this;
    var records = [];
    var record = null;
    var index = -1;

    // Ext 6.x: selection 객체(Ext.grid.selection.Selection)
    if (selection && Ext.isFunction(selection.getRecords)) {
      records = selection.getRecords();
    }
    // Ext 5.x/일부 선택모델: 레코드 배열
    else if (Ext.isArray(selection)) {
      records = selection;
    }
    // 기존 코드 호환: selectedRecords 프로퍼티
    else if (selection && selection.selectedRecords) {
      records = selection.selectedRecords;
    }

    if (records.length > 0) {
      record = records[0];
      index = grid.getStore().indexOf(record);
      me.rSelect = index;
      me.rSelectRecord = record;
    } else {
      me.rSelect = -1;
      me.rSelectRecord = false;
    }
  },

  // 조회
  onView: function () {
    var me = this;
    var grid = me.getView().down('#gridPackingList');
    var store = me.getViewModel().getStore('storePackingList');

    store.load({
      params: {
        FACTORY_CODE: gFactoryCode,
        PACK_DATE_FROM: Ext.util.Format.date(
          me.getView().down('#df_Search01_ToDate').getValue(),
          'Ymd',
        ),
        PACK_DATE_TO: Ext.util.Format.date(
          me.getView().down('#df_Search01_FromDate').getValue(),
          'Ymd',
        ),
        SHIP_REQ_DATE_FROM: me.getView().down('#df_Search02_ToDate').getValue()
          ? Ext.util.Format.date(
              me.getView().down('#df_Search02_ToDate').getValue(),
              'Ymd',
            )
          : '',
        SHIP_REQ_DATE_TO: me.getView().down('#df_Search02_FromDate').getValue()
          ? Ext.util.Format.date(
              me.getView().down('#df_Search02_FromDate').getValue(),
              'Ymd',
            )
          : '',
        MATERIAL_NAME: me.getView().down('#serchMaterialName').getValue()
          ? me.getView().down('#serchMaterialName').getValue()
          : '',
        MATERIAL_SPEC: me.getView().down('#serchMaterialSpec').getValue()
          ? me.getView().down('#serchMaterialSpec').getValue()
          : '',
        PACKING_NO: me.getView().down('#serchPackingNo').getValue()
          ? me.getView().down('#serchPackingNo').getValue()
          : '',
        CUSTOMER_ORDER_NO: me.getView().down('#serchCustOrderNo').getValue()
          ? me.getView().down('#serchCustOrderNo').getValue()
          : '',
        ORDER_NO: me.getView().down('#serchOrderNo').getValue()
          ? me.getView().down('#serchOrderNo').getValue()
          : '',
        SHIPPLAN_SEQ: me.getView().down('#serchShipOrderNo').getValue()
          ? me.getView().down('#serchShipOrderNo').getValue()
          : '',
        PLANT_CODE: me.getView().down('#cboPlant').getValue()
          ? me.getView().down('#cboPlant').getValue().toString()
          : '',
        ORDER_GBN: me.getView().down('#cboOrderGbn2').getValue()
          ? me.getView().down('#cboOrderGbn2').getValue().toString()
          : '',
        STATUS_GBN: me.getView().down('#cboStatusGbn').getValue()
          ? me.getView().down('#cboStatusGbn').getValue()
          : '',
        CUSTOMER_CODE: me.getView().down('#serchCustomerCode').getValue()
          ? me.getView().down('#serchCustomerCode').getValue()
          : '',
        ITEM_CODE: me.getView().down('#SearchMaterialCode').getValue()
          ? me.getView().down('#SearchMaterialCode').getValue()
          : '',
        CONSIGNEE_CODE: me.getView().down('#SearchConsigneeCode').getValue()
          ? me.getView().down('#SearchConsigneeCode').getValue()
          : '',
        SEARCH_ITEM_NAME: me.getView().down('#tf_Search').getValue(),
      },
      callback: function (records, op, success) {
        if (success) {
          if (records.length === 0) {
            return;
          } else {
            const findRecord = store.findRecord(
              'PACKING_NO',
              me.rSelectRecord ? me.rSelectRecord.get('PACKING_NO') : '',
              0,
              false,
              false,
              true,
            );
            me.rSelectRecord = findRecord ? findRecord : store.getAt(0);
            grid.setSelection(me.rSelectRecord);
            // grid.getView().focusRow(me.rSelectRecord, true);
          }
        }
      },
    });
  },

  onbtn_onMovePackingList: function (btn) {
    var me = this;
    var store = me.getViewModel().getStore('storePackingList');

    var checkedRecords = store.queryBy(function (rec) {
      return rec.get('CHECK') === true;
    });

    if (checkedRecords.getCount() === 0) {
      Ext.Msg.alert('알림', '선택된 항목이 없습니다. ');
      return;
    }
    // if (!me.rSelectRecord) {
    //   Ext.Msg.alert('알림', 'Packing List내역을 선택하세요.');
    //   return;
    // }


    var param = {
      FACTORY_CODE: gFactoryCode,
      CUSTOMER_CODE: me.rSelectRecord.get('CUSTOMER_CODE'),
      CUSTOMER_NAME: me.rSelectRecord.get('CUSTOMER_NAME'),
      MATERIAL_CODE: me.rSelectRecord.get('MATERIAL_CODE'),
      MATERIAL_NAME: me.rSelectRecord.get('MATERIAL_NAME'),
      PACKING_DATE: me.rSelectRecord.get('PACKING_DATE'),
      MIN_SHIPREQDATE: me.minShipReqDate,
      MAX_SHIPREQDATE: me.maxShipReqDate
    };

    // console.log(param);

    var tabPanel = Ext.getCmp('ContentPanel');
    var tree = Ext.ComponentQuery.query('Tree')[0];
    var store = tree.getStore();

    var childNode = store.findRecord('viewType', 'WSA415');
    if (!childNode) {
      return;
    }

    var parentNode = store.findRecord('id', childNode.get('MOCODE'));
    parentNode.expand(false, function () {
      tree.getSelectionModel().select(childNode);
      iPlusERP
        .getApplication()
        .getController('Root')
        .onCallTreeDoublClick(childNode);

      Ext.defer(function () {
        var newTab = tabPanel.getActiveTab();
        if (newTab) {
          var controller = newTab.getController();
          if (controller && controller.initWithParam) {
            controller.initWithParam(param);
          }
        }
      }, 300);
    });
  },

  //선택건 바코드 출력
  onbtn_onBarCodeOutPut: function (btn) {
    var me = this;
    var isThere = false;
    var packingNo = false;
    var packingNoList = [];
    var items = [];

    var store = me.getViewModel().getStore('storePackingList');

    for (var i = 0; i < store.getCount(); i++) {
      var record = store.getAt(i);

      if (record.get('CHECK')) {
        packingNo = record.get('PACKING_NO');
        packingNoList.push(record.get('PACKING_NO'));
        items.push(record);
        if (items.length === 1) {
          isThere = true;
        } else {
          // for (var j = 1; j < items.length; j++) {
          //   if (
          //     items[0].get('CUSTOMER_CODE') != items[j].get('CUSTOMER_CODE')
          //   ) {
          //     Ext.Msg.alert(
          //       '알림',
          //       '거래처정보가 다릅니다' +
          //         '<br>거래처를 확인 후, 다시 선택해주세요',
          //     );
          //     return;
          //   } else if (
          //     items[0].get('PACKING_NO') != items[j].get('PACKING_NO')
          //   ) {
          //     Ext.Msg.alert(
          //       '알림',
          //       'Packing No가 다릅니다' +
          //         '<br>Packing No를 확인 후, 다시 선택해주세요',
          //     );
          //     return;
          //   } else {
          //     isThere = true;
          //     record.set('CHECK', false);
          //   }
          // }
        }
      }
    }

    if (!isThere) {
      Ext.Msg.alert(
        replaceLocale(TITLE_INFO),
        replaceLocale('대상을 선택하세요.'),
      );
      return;
    }

    var form = document.getElementById('viewerForm_WSA415');
    form.action = Ext.manifest.reportUrl + 'SA/WSA400/WSA415_REPORT.jsp';

    form.target = 'viewerForm_WSA415';
    form.method = 'POST';
    // form.PACKING_NO.value = packingNo;
    form.PACKING_NO.value = packingNoList.join(',');
    form.OPMAN_CODE.value = gUserId;

    form.submit();
  },

  onBtn_Menu_Click: function (menu) {
    var me = this;

    var btn = menu.up('button');

    if (btn.itemId == 'btn_SearchDate01') {
      me.onSet_BtnText(btn, '패킹일', menu);
    } else if (btn.itemId == 'btn_SearchDate02') {
      me.onSet_BtnText(btn, '출고요청일', menu);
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
        toDate.setDate(toDate.getDate() - 1);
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

  onView_SearchField: function (btn) {
    var me = this;

    var search1 = me.getView().down('#serchMaterialName').getValue(),
      search2 = me.getView().down('#serchMaterialSpec').getValue(),
      search3 = me.getView().down('#serchPackingNo').getValue(),
      search4 = me.getView().down('#serchCustOrderNo').getValue(),
      search5 = me.getView().down('#serchOrderNo').getValue(),
      search6 = me.getView().down('#serchShipOrderNo').getValue(),
      search7 = me.getView().down('#SearchMaterialCode').getValue();
    if (
      search1 ||
      search2 ||
      search3 ||
      search4 ||
      search5 ||
      search6 ||
      search7
    ) {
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

    me.getView().down('#serchMaterialName').setValue('');
    me.getView().down('#serchMaterialSpec').setValue('');
    me.getView().down('#serchPackingNo').setValue('');
    me.getView().down('#serchCustOrderNo').setValue('');
    me.getView().down('#SearchMaterialCode').setValue('');
    me.getView().down('#serchOrderNo').setValue('');
    me.getView().down('#serchShipOrderNo').setValue('');
  },

  onView_OptionField: function (btn) {
    var me = this;

    var opt1 = me.getView().down('#cboPlant').getValue(),
      opt2 = me.getView().down('#cboOrderGbn2').getValue(),
      opt3 = me.getView().down('#cboStatusGbn').getValue(),
      opt4 = me.getView().down('#serchCustomer').getValue(),
      // opt5 = me.getView().down('#SearchMaterialCode').getValue(),
      opt6 = me.getView().down('#SearchConsignee').getValue();

    if (opt1 || opt2 || opt3 || opt4 || opt6) {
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
    me.getView().down('#cboOrderGbn2').setValue(null);
    me.getView().down('#cboStatusGbn').setValue(null);
    me.getView().down('#serchCustomer').setValue(null);
    me.getView().down('#serchCustomerCode').setValue(null);
    // me.getView().down('#SearchMaterialCode').setValue(null);
    me.getView().down('#SearchConsignee').setValue(null);
    me.getView().down('#SearchConsigneeCode').setValue(null);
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

  // 거래처, 해외 Consignee(field) keyup
  onKeyUpCustomer: function (field, event) {
    var me = this;

    if (event.getKey() == event.ENTER) {
      me.onSearchCustomer(field);
    }
  },

  // 거래처명, 해외 Consignee(column) win(1)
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

  // 거래처명, 해외 Consignee(column) win(1) single
  onSetSingleCustomer: function (field, record) {
    var me = this;
    var btn = me.getView().down('#btn_OptionApply');

    switch (field.itemId) {
      case 'serchCustomer': {
        me.getView()
          .down('#serchCustomer')
          .setValue(record.get('CUSTOMER_NAME'));
        me.getView()
          .down('#serchCustomerCode')
          .setValue(record.get('CUSTOMER_CODE'));

        me.onView_OptionField(btn);
        break;
      }
      case 'SearchConsignee': {
        me.getView()
          .down('#SearchConsignee')
          .setValue(record.get('CUSTOMER_NAME'));
        me.getView()
          .down('#SearchConsigneeCode')
          .setValue(record.get('CUSTOMER_CODE'));
        me.onView_OptionField(btn);
      }
    }
  },

  // 품목코드 WIN
  onKeyUpMaterial: function (field, event) {
    var me = this;

    if (event.getKey() == event.ENTER) {
      me.onSearchMaterial(field);
    }
  },

  onSearchMaterial: function (field) {
    // 품목명 윈도우 팝업창 오픈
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

  // 같은패킹번호 선택
  onCheckPacking: function (col, rowIndex, checked) {
    var me = this;
    var grid = col.up('grid');
    var store = grid.getStore();
    var selModel = grid.getSelectionModel();

    var record = store.getAt(rowIndex);
    var packingNo = record.get('PACKING_NO');

    var minDate = null;
    var maxDate = null;

    // 기존 포커스 해제
    selModel.deselectAll();

    store.each(function (rec, idx) {
      if (rec.get('PACKING_NO') === packingNo) {
        rec.set('CHECK', checked);

        if (checked) {
          selModel.select(idx, true);
          // 기존 선택 로직 실행
          me.rSelect = idx;
          me.rSelectRecord = rec;
        }

        var shipDate = rec.get('SHIP_REQ_DATE');

        if (shipDate) {
          if (!minDate || shipDate < minDate) minDate = shipDate;
          if (!maxDate || shipDate > maxDate) maxDate = shipDate;
        }
      }
    });

    // 전역 변수 저장
    me.minShipReqDate = minDate;
    me.maxShipReqDate = maxDate;
  },

});
