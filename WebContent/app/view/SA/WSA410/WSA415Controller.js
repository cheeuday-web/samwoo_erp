/***************************************************************************
 * 프로그램명 : 영업관리 > 출고관리 > PackingList등록
 * 파  일  명 : WSA415Controller
 * 작  성  자 : 김유진
 * 작  성  일 : 
 * 테  이  블 :
 * 참조 테이블: 
 * 
 * 수정이력 
 *    1. 
 *       - 수정자   : 
 *       - 수정내역 : 

 * 설      명 : PackingList등록 controller
 ***************************************************************************/
Ext.define('iPlusERP.controller.SA.WSA410.WSA415Controller', {
  extend: 'Ext.app.ViewController',
  alias: 'controller.WSA415',

  rSelectRecord: false,
  rSelectedBoxSizeCode: '',
  rSelectedBoxSizeName: '',

  init: function () {
    this.control({
      WSA415: {
        boxready: 'onBoxReady',
      },
      'WSA415 #gridShipOrderList': {
        select: this.onSelect,
        cellclick: 'onCellClick_CNT',
      },
      'WSA415 #gridRegPackingList': {
        edit: this.onEdit,
      },

      'WSA415 #tabpanelMain': {
        tabchange: 'onTabChange',
      },
      // 'WSA415 checkcolumn': {
      // 		beforecheckchange: 'onbeforecheckchange'
      // 	},
      'WSA415 fieldset textfield': {
        specialkey: this.onKeyPress,
      },
      'WSA415 toolbar textfield': {
        specialkey: this.onKeyPress,
      },
      'WSA415 #tf_Search': {
        change: this.onChange,
      },
      'WSA415 button': {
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
      case 'btn_OptionReset': {
        me.onReset_OptionField(btn); // 선택사항 초기화
        break;
      }
      case 'btn_MoveOutList': {
        me.onMove_OutList(btn);
        break;
      }
      case 'btn_MoveInList': {
        me.onMove_InList(btn);
        break;
      }
      case 'btn_RegPackingList': {
        me.onReg(btn); // 저장버튼
        break;
      }
      case 'btn_SetBoxing': {
        me.onSetBoxing(btn);
        break;
      }
      case 'btn_onDelRegPackingList': {
        me.onMove_InList(btn);
        break;
      }
      case 'btn_onView': {
        me.onViewPackingList(btn); // tab [packing List] 조회
        break;
      }
      case 'btn_onUpdate': {
        me.onReg2(btn); // tab [packing List] 수정
        break;
      }
      case 'btn_onDelete': {
        me.onDelete(btn); // tab [packing List] 삭제
        break;
      }
      case 'btn_onBarCodeOutPut': {
        me.onbtn_onBarCodeOutPut(btn); //바코드 선택
        break;
      }
      case 'btn_ApplyAll': {
        me.onbtn_onApplyAll(btn); //일괄 적용
        break;
      }
    }
  },

  onBoxReady: function () {
    var me = this;

    //me.getView().down('#cboPlant').setValue(gPlantCode); // 선택사항 [사업장] 셋팅
  },

  onTabChange: function (tab, newTab, oldTab, eOpts) {
    var me = this;

    if (newTab.itemId == 'gridPackingList') {
      //tab => PackingList 등록인 경우
      me.getView().down('#btn_MoveOutList').setHidden(true);
      me.getView().down('#btn_MoveInList').setHidden(true);
    } else {
      // Packing List 현황인 경우
      me.getView().down('#btn_MoveOutList').setHidden(false);
      me.getView().down('#btn_MoveInList').setHidden(false);
    }
  },

  onViewDetail: function (param) {
    var me = this;
    var grid = me.getView().down('#gridPackingList');
    var store = me.getViewModel().getStore('storePackingList');

    store.load({
      params: {
        FACTORY_CODE: gFactoryCode,
        CUSTOMER_CODE: param.CUSTOMER_CODE,
        MATERIAL_CODE: param.MATERIAL_CODE,
        PACKING_DATE: Ext.util.Format.date(param.PACKING_DATE, 'Ymd'),
      },
      callback: function (records, operation, success) {
        const response = operation.getResponse();
      },
    });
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

  onheadercheckchange: function (column, checked) {
    //헤더 선택 체크박스 선택시  패킹 가능수량 0인것들만 체크가 가능하도록 함
    const grid = column.up('grid'); //근데 마이너스건도 포함인건가
    const store = grid.getStore();

    let countChecked = 0;

    store.each(function (record) {
      const canPack = record.get('PRE_PACKING_QTY2');

      if (canPack > 0) {
        record.set('SELECT', checked);
        countChecked++;
      } else {
        record.set('SELECT', false); // 무조건 체크 해제
      }
    });

    if (countChecked === 0 && checked) {
      Ext.Msg.alert('알림', '패킹 가능 수량이 0인 항목은 선택할 수 없습니다.');
    }
  },

  onSelect: function (grid, record, index, eOpts) {
    var me = this;

    me.rSelect = index;
    me.rSelectRecord = record;
  },

  // Invoice 현황 grid => cellclick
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

  // Invoice 현황 grid => K/D 정보 (win)
  onOpenWindowCNT: function (btn) {
    var me = this;

    if (
      me.rSelectRecord.get('CNT') == '설정됨' ||
      me.rSelectRecord.get('CNT') > 0
    ) {
      var win = Ext.create('iPlusERP.view.SA.WSA310.WSA312_WIN01_VW');
      win.getController().rSelectRecord = me.rSelectRecord;
      win.getController().rClickRecord = me.rSelectRecord;
      win.show();
    }
  },

  // 선택사항 > 영업담당 win
  onOpenWindow: function (field) {
    var me = this;

    if (field.itemId == 'tfSaleManName2') {
      // 선택사항 > 영업담당
      const win = Ext.create('iPlusERP.view.common.window.AddUsers');

      win.getController().pCtrl = me;
      win.getController().pLocation = field;
      win.getController().pSingleFlag = true; // 단일여부
      win.getController().pOverapFlag = false; // 중복여부

      win.show();
      win.setTitle('영업 담당 추가');
    } else if (
      field.itemId == 'tf_boxSize' ||
      field.itemId == 'tf_boxSize_List' ||
      field.itemId == 'tf_BoxSizeName'
    ) {
      const win = Ext.create('iPlusERP.view.common.window.AddMaterial');
      win.getController().pCtrl = me;
      win.getController().pLocation = field;
      win.getController().pSingleFlag = true;
      win.getController().pOverapFlag = false;
      win.getController().pParam1 = '';
      win.getController().pParam2 = '1120802'; //품목계정
      win.getController().pParam3 = '';
      win.getController().pItemKind1 = '004'; //대분류
      win.getController().pItemKind2 = '005'; //중분류
      win.getController().pMaterialMst = true;
      win.show();
      win.setTitle('BOX SIZE추가');
    }
  },
  // 선택사항 > 영업담당 win(2)
  onSetSingleUser: function (field, record) {
    var me = this;
    var btn = me.getView().down('#btn_OptionApply');

    me.getView()
      .down('#tfSaleManName2')
      .setValue(record.get('BASE_NAME').trim());
    me.getView()
      .down('#tfSaleManCode')
      .setValue(record.get('EMPLOYEE_NO').trim());

    me.onView_OptionField(btn);
  },

  // 조회
  onView: function () {
    var me = this;

    var grid = me.getView().down('#gridShipOrderList');
    var store = me.getViewModel().getStore('storeShipOrderList');

    var outStore = me.getViewModel().getStore('storeRegPackingList'); // 하단 스토어
    if (outStore.getCount() > 0) {
      outStore.removeAll();
      outStore.clearData();
    }

    store.load({
      params: {
        // 날짜 값 확인하기
        FACTORY_CODE: gFactoryCode,
        SHIP_REG_DATE_FROM: Ext.util.Format.date(
          me.getView().down('#df_Search01_ToDate').getValue(),
          'Ymd',
        ),
        SHIP_REG_DATE_TO: Ext.util.Format.date(
          me.getView().down('#df_Search01_FromDate').getValue(),
          'Ymd',
        ),
        DELIVERY_DATE_FROM: Ext.util.Format.date(
          me.getView().down('#df_Search02_ToDate').getValue(),
          'Ymd',
        ), // 등록일
        DELIVERY_DATE_TO: Ext.util.Format.date(
          me.getView().down('#df_Search02_FromDate').getValue(),
          'Ymd',
        ),
        CUSTOMER_NAME: me.getView().down('#serchCustomer').getValue(),
        ITEM_CODE: me.getView().down('#SearchMaterialCode').getValue(),
        MATERIAL_NAME: me.getView().down('#serchMaterialName').getValue(),
        MATERIAL_SPEC: me.getView().down('#serchMaterialSpec').getValue(),
        DEPARTMANT_NAME: me.getView().down('#serchSaleDeptName').getValue(),
        CONSIGNEE_NAME: me.getView().down('#SearchConsignee').getValue(),
        CUSTOMER_ORDER_NO: me.getView().down('#serchCustOrderNo').getValue(),
        ORDER_NO: me.getView().down('#serchOrderNo').getValue(),
        SHIP_ORDER_NO: me.getView().down('#serchShipOrderNo').getValue(),
        PLANT_CODE: me.getView().down('#cboPlant').getValue()
          ? me.getView().down('#cboPlant').getValue().toString()
          : '',
        ORDER_GBN: me.getView().down('#cboOrderGbn2').getValue()
          ? me.getView().down('#cboOrderGbn2').getValue().toString()
          : '',
        STATUS_GBN: me.getView().down('#cboStatusGbn').getValue(),
        CHECK: me.getView().down('#tf_Packing').getValue(),
        SALE_MAN_CODE: me.getView().down('#tfSaleManCode').getValue()
          ? me.getView().down('#tfSaleManCode').getValue()
          : '',
        SEARCH_NAME: me.getView().down('#tf_Search').getValue()
          ? me.getView().down('#tf_Search').getValue()
          : '', // 통합검색
      },
      callback: function (records, op, success) {
        if (success) {
          me.rSelectedBoxSizeName = '';
          me.rSelectedBoxSizeCode = '';

          if (records.length === 0) {
            return;
          }

          grid.getView().refresh();
        }
      },
    });
  },

  // 저장
  onReg: function (btn) {
    var me = this;
    const store = me.getViewModel().getStore('storeRegPackingList'); // PackingList등록
    var tabpanel = me.getView().down('tabpanel'); // tabpanel

    //그리드 유효성 체크!
    if (!me.onCheckTSA409C()) {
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
            url: Ext.manifest.api_url + '/com/SA/WSA400/jvWSA415_01_IUD',
            params: {
              TSA409VO: Ext.encode(me.onItemsTSA409()),
              TSA409CVO: Ext.encode(me.onItemsTSA409C()),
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
              showToast(TITLE_INFO, MESSAGE_REG);
              me.onView();
              me.onResetRegPackingList();
              tabpanel.setActiveTab(1); //Packing List 현황 활성화
              me.getView().down('#PACKING_DATE').setValue(getServerDateSync()); // 오늘날짜로 초기화
              me.onViewPackingList(); // 오늘날짜로 Packing List 탭 조회

              me.rSelectedBoxSizeName = '';
              me.rSelectedBoxSizeCode = '';
            },
            failure: function () {
              me.getView().getEl().unmask();
            },
          });
        }
      },
    });
  },

  onResetRegPackingList: function () {
    var me = this;
    var grid = me.getView().down('#gridRegPackingList');
    var store = grid.getStore();

    store.removeAll();
    store.clearData();
  },

  // tab => Packing List 등록 grid
  onCheckTSA409C: function () {
    var me = this;
    let isThere = true;

    const grid = me.getView().down('#gridRegPackingList');
    const store = me.getViewModel().getStore('storeRegPackingList');

    var modifiedRecords = store.getModifiedRecords(); //수정여부 확인
    if (modifiedRecords.length == 0) {
      Ext.Msg.alert('알림', '변경된 내역이 없습니다.');
      return;
    }

    for (var i = 0; i < store.getCount(); i++) {
      var record = store.getAt(i);

      if (!record.get('BOX_NO')) {
        // 박스번호
        //onCellEditFocusAlert(i, 'BOX_NO', grid);
        Ext.Msg.alert('알림', 'Boxing되지 않은 품목이 있습니다.'); // store에는 boxing이 다 되어있는 경우 저장이 가능하다.
        return;
      }
      if (!record.get('PACKING_QTY2') || record.get('PACKING_QTY2') == 0) {
        // Packing수량
        onCellEditFocusAlert(i, 'PACKING_QTY2', grid);
        return;
      }
      if (!record.get('BOX_QTY2') || record.get('BOX_QTY2') == 0) {
        // Packing수량
        onCellEditFocusAlert(i, 'BOX_QTY2', grid);
        return;
      }
    }

    return isThere;
  },
  // 메인 테이블에 저장
  onItemsTSA409: function () {
    var me = this;

    let items = [];

    const store = me.getViewModel().getStore('storeRegPackingList');

    for (var i = 0; i < store.getCount(); i++) {
      const record = store.getAt(i);

      record.set('OPMAN_CODE', gUserId);
      record.set('IUD', 'IU');
      record.set('FACTORY_CODE', gFactoryCode);
      record.set(
        'CUSTOMER_CODE',
        record.get('CONSIGNEE_CODE')
          ? record.get('CONSIGNEE_CODE')
          : record.get('CUSTOMER_CODE'),
      );
      record.set(
        'PACKING_DATE2',
        Ext.util.Format.date(record.get('PACKING_DATE'), 'Ymd'),
      );
      items.push(record.data);
    }

    return items;
  },
  // 디테일 테이블에 저장
  onItemsTSA409C: function () {
    var me = this;

    let items = [];

    const store = me.getViewModel().getStore('storeRegPackingList');

    for (var i = 0; i < store.getCount(); i++) {
      const record = store.getAt(i);

      record.set('OPMAN_CODE', gUserId);
      record.set('IUD', 'IU');
      record.set('FACTORY_CODE', gFactoryCode);
      record.set(
        'PACKING_DATE2',
        Ext.util.Format.date(record.get('PACKING_DATE'), 'Ymd'),
      );
      items.push(record.data);
    }

    return items;
  },

  // [tab2] Packing List 현황에서의 수정!! 따로 분리
  onReg2: function (btn) {
    var me = this;
    var isThere = false;
    const store = me.getViewModel().getStore('storeRegPackingList'); // PackingList등록

    //그리드 유효성 체크!
    if (!me.onCheckTSA409C_2()) {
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
            url: Ext.manifest.api_url + '/com/SA/WSA400/jvWSA415_02_IUD',
            params: {
              TSA409VO: Ext.encode(me.onItemsTSA409_2()),
              TSA409CVO: Ext.encode(me.onItemsTSA409C_2()),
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
              showToast(TITLE_INFO, MESSAGE_REG);
              me.onView();
              me.onViewPackingList();
              // me.onResetRegPackingList();
            },
            failure: function () {
              me.getView().getEl().unmask();
            },
          });
        }
      },
    });
  },

  // 메인 테이블에 저장
  onItemsTSA409_2: function () {
    var me = this;

    let items = [];

    const store = me.getViewModel().getStore('storePackingList');

    for (var i = 0; i < store.getCount(); i++) {
      const record = store.getAt(i);

      if (record.get('CHECK')) {
        record.set('OPMAN_CODE', gUserId);
        record.set('IUD', 'IU');
        record.set('FACTORY_CODE', gFactoryCode);
        record.set(
          'PACKING_DATE2',
          Ext.util.Format.date(
            me.getView().down('#PACKING_DATE').getValue(),
            'Ymd',
          ),
        );
        items.push(record.data);
      }
    }

    return items;
  },

  // tab => Packing List 등록 grid
  onCheckTSA409C_2: function () {
    var me = this;
    let isThere = false;

    const grid = me.getView().down('#gridPackingList');
    const store = me.getViewModel().getStore('storePackingList');

    var modifiedRecords = store.getModifiedRecords(); //수정여부 확인

    if (modifiedRecords.length == 0) {
      Ext.Msg.alert('알림', '변경된 내역이 없습니다.');
      return;
    }

    store.each(function (record) {
      if (record.get('CHECK')) {
        isThere = true;
      }
    });

    if (!isThere) {
      Ext.Msg.alert(
        replaceLocale(TITLE_INFO),
        replaceLocale('대상을 선택하세요.'),
      );
      return;
    }

    if (
      !me.getView().down('#PACKING_DATE').getValue() ||
      me.getView().down('#PACKING_DATE').getValue() == ''
    ) {
      Ext.Msg.alert(
        replaceLocale(TITLE_INFO),
        replaceLocale('패킹일을 선택해주세요.'),
      );
      return;
    }

    return isThere;
  },

  // 디테일 테이블에 저장
  onItemsTSA409C_2: function () {
    var me = this;

    let items = [];

    const store = me.getViewModel().getStore('storePackingList');

    for (var i = 0; i < store.getCount(); i++) {
      const record = store.getAt(i);

      // 선택한 레코드
      if (record.get('CHECK')) {
        record.set('OPMAN_CODE', gUserId);
        record.set('IUD', 'IU');
        record.set('FACTORY_CODE', gFactoryCode);
        record.set(
          'PACKING_DATE2',
          Ext.util.Format.date(record.get('PACKING_DATE'), 'Ymd'),
        );
        items.push(record.data);
      }
    }

    return items;
  },

  onDropTSA409C: function (node, data, overModel, dropPosition, eOpts) {
    var me = this;

    var store = me.getViewModel().getStore('storeRegPackingList');

    store.each(function (record, idx) {
      if (record.get('BOX_NO')) {
        // 패킹번호가 부여된 경우 패킹번호 해제후, 순서 변경
        record.set('BOX_NO', '');
        record.set('PACKING_SEQNO', idx + 1);
      }
      record.set('PACKING_SEQNO', idx + 1);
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
          //         '<br>거래처를 확인 후, 다시 선택해주세요'
          //     );
          //     return;
          //   } else
          //     if (
          //     items[0].get('PACKING_NO') != items[j].get('PACKING_NO')
          //   ) {
          //     Ext.Msg.alert(
          //       '알림',
          //       'Packing No가 다릅니다' +
          //         '<br>Packing No를 확인 후, 다시 선택해주세요'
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

  onbtn_onApplyAll: function (btn) {
    var me = this;
    var hasChecked = false;
    var store = me.getViewModel().getStore('storeRegPackingList');

    for (var i = 0; i < store.getCount(); i++) {
      var record = store.getAt(i);

      if (record.get('DELETE')) {
        hasChecked = true;
        break;
      }
    }

    if (!hasChecked) {
      Ext.Msg.alert(
        replaceLocale(TITLE_INFO),
        replaceLocale('적용할 항목을 선택해주세요'),
      );
      return;
    }

    // 체크된 로우에만 일괄 적용
    for (var i = 0; i < store.getCount(); i++) {
      var record = store.getAt(i);

      if (record.get('DELETE')) {
        record.set('BOX_SIZE', me.rSelectedBoxSizeCode);
        record.set('BOX_SIZE_NAME', me.rSelectedBoxSizeName);
      }
    }
  },

  initWithParam: function (param) {
    var me = this;

    const tabPanel = me.getView().down('#tabpanelMain');
    tabPanel.setActiveTab(1);
    // 필드에 값 설정
    me.getView().down('#tf_MaterialCode').setValue(param.MATERIAL_NAME);
    me.getView().down('#tf_customerName').setValue(param.CUSTOMER_NAME);
    me.getView().down('#tf_customerName').setCodeValue(param.CUSTOMER_CODE);
    me.getView().down('#tf_MaterialCode').setCodeValue(param.MATERIAL_CODE);
    me.getView().down('#PACKING_DATE').setValue(param.PACKING_DATE);

    const df1 = me.getView().down('#SHIP_REQ_DATE1');
    const df2 = me.getView().down('#SHIP_REQ_DATE2');

    if (param.MIN_SHIPREQDATE) {
      df1.setValue(param.MIN_SHIPREQDATE);
    }

    if (param.MAX_SHIPREQDATE) {
      df2.setValue(param.MAX_SHIPREQDATE);
    }

    me.onViewPackingList();
  },
  // tab [PackingList] 현황 조회 기능
  onViewPackingList: function (btn) {
    var me = this;

    var packingDate = me.getView().down('#PACKING_DATE').getValue();
    var shipReqDate1 = me.getView().down('#SHIP_REQ_DATE1').getValue();
    var shipReqDate2 = me.getView().down('#SHIP_REQ_DATE2').getValue();

    // // 필수 날짜 체크
    // if (!packingDate || !shipReqDate1 || !shipReqDate2) {
    //   Ext.Msg.alert('알림', '날짜 조건을 모두 입력하세요.');
    //   return;
    // }

    var store = me.getViewModel().getStore('storePackingList');

    store.load({
      params: {
        FACTORY_CODE: gFactoryCode,
        CUSTOMER_CODE: me.getView().down('#tf_customerName').getValue()
          ? me.getView().down('#tf_customerName').getCodeValue()
          : '',
        // ITEM_CODE: me.getView().down('#tf_MaterialCode').getValue()
        //   ? me.getView().down('#tf_MaterialCode').getCodeValue()
        //   : '',
        ITEM_CODE: me.getView().down('#tf_itemCode').getValue(),
        PACKING_DATE: Ext.util.Format.date(packingDate, 'Ymd'),
        SHIP_REQ_DATE1: Ext.util.Format.date(shipReqDate1, 'Ymd'),
        SHIP_REQ_DATE2: Ext.util.Format.date(shipReqDate2, 'Ymd'),
      },
      callback: function (records, op, success) {
        if (success) {
          me.rSelectedBoxSizeCode = '';
          me.rSelectedBoxSizeName = '';
          if (records.length === 0) {
            return;
          }

          me.getView().getEl().unmask();
        }
      },
    });
  },

  // 박스번호 셋팅
  onSetBoxing: function (btn) {
    var me = this;
    var isThere = false;
    const store = me.getViewModel().getStore('storeRegPackingList');
    var items = [];
    var maxPackingNo = 0;
    var count = 0;

    for (var i = 0; i < store.getCount(); i++) {
      var record = store.getAt(i);

      if (record.get('DELETE')) {
        isThere = true;
        items.push(record);
      }
      //선택이 없는 경우
      else {
        if (record.get('BOX_NO')) {
          // 박스번호가 존재하는 경우
          maxPackingNo = record.get('BOX_NO');

          for (var k = 1; k < store.getCount(); k++) {
            var recPacking = store.getAt(k).get('BOX_NO')
              ? store.getAt(k).get('BOX_NO')
              : 0;

            if (maxPackingNo < recPacking) {
              maxPackingNo = recPacking;
            }
          }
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

    for (var j = 0; j < store.getCount(); j++) {
      var rec = store.getAt(j);

      if (rec.get('DELETE')) {
        count += 1; // 순번

        rec.set('BOX_NO', maxPackingNo + 1); //박스 번호의 max값 + 1로 세팅
        rec.set('PACKING_SEQNO', count);
        rec.set('DELETE', false, { dirty: false });
      }
    }
  },

  onRendererPackingNo: function (
    value,
    meta,
    record,
    rowIndex,
    colIndex,
    store,
  ) {
    var orin = store.getAt(rowIndex).get('BOX_NO');

    var first = !rowIndex || orin !== store.getAt(rowIndex - 1).get('BOX_NO'),
      last =
        rowIndex >= store.getCount() - 1 ||
        value !== store.getAt(rowIndex + 1).get('BOX_NO');
    meta.css +=
      'row-span' +
      (first ? ' row-span-first' : '') +
      (last ? ' row-span-last' : '');

    if (first) {
      var i = rowIndex + 1;
      while (i < store.getCount() && value === store.getAt(i).get('BOX_NO')) {
        i++;
      }
      var rowHeight = 20,
        padding = 6,
        height = rowHeight * (i - rowIndex) - padding + 'px';
      meta.attr =
        'style="height:' +
        height +
        ';line-height:' +
        height +
        ';background: red;"';
    }
    return first ? value : '';
  },

  onMove_OutList: function (btn) {
    var me = this;

    var items = [];
    var isThere = false;
    const mainStore = me.getViewModel().getStore('storeShipOrderList'); // 상단 grid

    for (var i = 0; i < mainStore.getCount(); i++) {
      var record = mainStore.getAt(i);

      if (record.get('SELECT')) {
        record.set('BOX_QTY2', 1); // box 수량 기본 1개 셋팅
        record.set('PACKING_DATE', getServerDateSync()); // 오늘날짜로 셋팅
        record.set(
          'PRE_PACKING_QTY2',
          record.get('SHIP_ORDER_QTY') - record.get('PACKING_QTY'),
        ); // 미Packing 수량
        record.set('PACKING_QTY2', record.get('PRE_PACKING_QTY2'));

        items.push(record.copy(null));

        if (items.length == 1) {
          isThere = true;
        } else {
          for (var j = 1; j < items.length; j++) {
            if (
              items[0].get('CUSTOMER_CODE') != items[j].get('CUSTOMER_CODE')
            ) {
              Ext.Msg.alert(
                '알림',
                '거래처정보가 다릅니다' +
                  '<br>거래처를 확인 후, 다시 선택해주세요',
              );
              return;
            } else if (
              items[0].get('CONSIGNEE_CODE') != items[j].get('CONSIGNEE_CODE')
            ) {
              Ext.Msg.alert(
                '알림',
                'Consignee정보가 다릅니다' +
                  '<br>Consignee를 확인 후, 다시 선택해주세요',
              );
              return;
            } else {
              isThere = true;
              record.set('SELECT', false);
            }
          }
        }
      }
    }

    if (!isThere) {
      Ext.Msg.alert(
        replaceLocale(TITLE_INFO),
        replaceLocale('대상을 선택하세요.'),
      );
      return;
    } else {
      me.onSetOutList(items); // 선택된 레코드만 하단 grid에 셋팅
    }
  },

  onSetOutList: function (selectItems) {
    var me = this;

    const mainStore = me.getViewModel().getStore('storeShipOrderList'); // 상단 grid
    const selectStore = me.getViewModel().getStore('storeRegPackingList'); // 하단 grid

    if (selectStore.getCount() > 0) {
      selectStore.removeAll();
      selectStore.clearData();
    }

    for (var i = 0; i < mainStore.getCount(); i++) {
      var record = mainStore.getAt(i);

      if (record.get('SELECT')) {
        const findShipOrderNo = selectStore.findRecord(
          'SHIP_ORDER_NO',
          record.get('SHIP_ORDER_NO'),
          0,
          false,
          false,
          true,
        );
        const findShipOrderSeqno = selectStore.findRecord(
          'SHIP_ORDER_SEQNO',
          record.get('SHIP_ORDER_SEQNO'),
          0,
          false,
          false,
          true,
        );

        if (selectStore.getCount() > 0) {
          for (var j = 0; j < selectItems.length; j++) {
            if (
              selectStore.getAt(0).get('CUSTOMER_CODE') !=
              record.get('CUSTOMER_CODE')
            ) {
              Ext.Msg.alert(
                '알림',
                '거래처정보가 다릅니다' +
                  '<br>거래처를 확인 후, 다시 선택해주세요',
              );
              return;
            } else if (
              selectStore.getAt(0).get('CONSIGNEE_CODE') !=
              record.get('CONSIGNEE_CODE')
            ) {
              Ext.Msg.alert(
                '알림',
                'Consignee정보가 다릅니다' +
                  '<br>Consignee를 확인 후, 다시 선택해주세요',
              );
              return;
            } else if (
              !findShipOrderNo ||
              (findShipOrderNo && !findShipOrderSeqno)
            ) {
              record.set('SELECT', false);
              selectStore.add(selectItems);
            }
          }
        } else {
          record.set('SELECT', false);
          selectStore.add(selectItems);
        }
      }
    }
  },

  onMove_InList: function (btn) {
    var me = this;
    var isThere = false;
    const selectStore = me.getViewModel().getStore('storeRegPackingList'); // PackingList등록

    selectStore.each(function (record) {
      if (record.get('DELETE')) {
        isThere = true;
      }
    });

    if (!isThere) {
      Ext.Msg.alert(
        replaceLocale(TITLE_INFO),
        replaceLocale('대상을 선택하세요.'),
      );
      return;
    }

    var records = [];
    selectStore.each(function (record) {
      if (record.get('DELETE')) {
        record.set('DELETE', false);

        record.reject(); // 기존 레코드로 돌리기 위해서 사용함.
        records.push(record);
      }
    });

    selectStore.remove(records);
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

  onView_SearchField: function (btn) {
    var me = this;

    var search1 = me.getView().down('#serchCustomer').getValue(),
      search2 = me.getView().down('#SearchMaterialCode').getValue(),
      search3 = me.getView().down('#serchMaterialName').getValue(),
      search4 = me.getView().down('#serchMaterialSpec').getValue(),
      search5 = me.getView().down('#serchSaleDeptName').getValue(),
      search6 = me.getView().down('#SearchConsignee').getValue(),
      search7 = me.getView().down('#serchCustOrderNo').getValue(),
      search8 = me.getView().down('#serchOrderNo').getValue(),
      search9 = me.getView().down('#serchShipOrderNo').getValue();

    if (
      search1 ||
      search2 ||
      search3 ||
      search4 ||
      search5 ||
      search6 ||
      search7 ||
      search8 ||
      search9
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

    me.getView().down('#serchCustomer').setValue('');
    me.getView().down('#SearchMaterialCode').setValue('');
    me.getView().down('#serchMaterialName').setValue('');
    me.getView().down('#serchMaterialSpec').setValue('');
    me.getView().down('#serchSaleDeptName').setValue('');
    me.getView().down('#SearchConsignee').setValue('');
    me.getView().down('#serchCustOrderNo').setValue('');
    me.getView().down('#serchOrderNo').setValue('');
    me.getView().down('#serchShipOrderNo').setValue('');
  },

  onView_OptionField: function (btn) {
    var me = this;

    var opt1 = me.getView().down('#cboPlant').getValue(),
      opt2 = me.getView().down('#cboOrderGbn2').getValue(),
      opt3 = me.getView().down('#cboStatusGbn').getValue(),
      opt4 = me.getView().down('#tfSaleManName2').getValue();

    if (opt1 || opt2 || opt3 || opt4) {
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
    me.getView().down('#tfSaleManName2').setValue(null);
    me.getView().down('#tfSaleManCode').setValue(null);
    me.getView().down('#cboStatusGbn').setValue(null);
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

  // 거래처(field) keyup
  onKeyUpCustomer: function (field, event) {
    var me = this;

    if (event.getKey() == event.ENTER) {
      me.onSearchCustomer(field);
    }
  },

  // 거래처명(column) win(1).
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

  // 거래처명(column) win(1) single
  onSetSingleCustomer: function (field, record) {
    var me = this;

    me.getView().down('#tf_customerName').setValue(record.get('CUSTOMER_NAME'));
    // me.getView().down('#CUSTOMER_CODE').setValue(record.get('CUSTOMER_CODE'));
    me.getView()
      .down('#tf_customerName')
      .setCodeValue(record.get('CUSTOMER_CODE'));
  },

  // 품목코드 WIN
  onKeyUpMaterial: function (field, event) {
    var me = this;

    if (event.getKey() == event.ENTER) {
      me.onSearchMaterial(field);
    }
  },

  // tab [PackingList] 조회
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
    // win.getController().onView();

    win.show();
  },

  // tab => PackingList 조회 => 품목코드
  onSetSingleMaterial: function (field, record) {
    var me = this;
    var sm = field.up('grid').getSelectionModel().getSelection()[0];

    me.rSelectedBoxSizeName = '';
    me.rSelectedBoxSizeCode = '';

    if (field.itemId === 'tf_boxSize' || field.itemId === 'tf_boxSize_List') {
      sm.set('BOX_SIZE', record.get('MATERIAL_CODE'));
      sm.set('BOX_SIZE_NAME', record.get('BOX_SIZE'));
    } else if (field.itemId === 'tf_BoxSizeName') {
      field.setValue(record.get('BOX_SIZE'));
      me.rSelectedBoxSizeName = record.get('BOX_SIZE');
      me.rSelectedBoxSizeCode = record.get('MATERIAL_CODE');
    }
    // Packing 현황의 품목코드 세팅
    else {
      me.getView()
        .down('#tf_MaterialCode')
        .setValue(record.get('MATERIAL_NAME').trim());
      me.getView()
        .down('#tf_itemCode')
        .setValue(record.get('MATERIAL_CODE').trim());
    }
  },

  //Packing List 탭에서 삭제
  onDelete: function (btn) {
    var me = this;

    let isThere = false;
    let delItems = [];
    let items = [];

    const store = me.getViewModel().getStore('storePackingList'); //Packing Lsit 탭

    store.each(function (record) {
      if (record.get('DELETE_CHECK')) {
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
          me.onTSA409C_DELETE();
        }
      },
    });
  },
  // 삭제 기능
  onTSA409C_DELETE: function () {
    var me = this;

    me.getView().getEl().mask(replaceLocale('데이터 처리중..'));

    Ext.Ajax.request({
      method: 'POST',
      url: Ext.manifest.api_url + '/com/SA/WSA400/jvWSA415_02_IUD',
      params: {
        TSA409CVO: Ext.encode(me.onItemsTSA409C_D()),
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
        me.onView(); // 상단 그리드 조회
        me.onViewPackingList(); // 하단 Packing List 현황 탭 조회
      },
      failure: function () {
        me.getView().getEl().unmask();
      },
      callback: function () {
        me.getView().getEl().unmask();
      },
    });
  },
  // Packing List 탭 삭제 parmas
  onItemsTSA409C_D: function () {
    var me = this;

    let items = [];

    const store = me.getViewModel().getStore('storePackingList');

    for (var i = 0; i < store.getCount(); i++) {
      const record = store.getAt(i);

      if (record.get('DELETE_CHECK')) {
        record.set('OPMAN_CODE', gUserId);
        record.set('IUD', 'D');
        record.set('FACTORY_CODE', gFactoryCode);
        record.set(
          'PACKING_DATE2',
          Ext.util.Format.date(record.get('PACKING_DATE'), 'Ymd'),
        );
        items.push(record.data);
      }
    }
    return items;
  },

  onEdit: function (editor, context, eOpts) {
    var me = this;

    if (editor.grid.itemId == 'gridRegPackingList') {
      if (context.field == 'PACKING_QTY2') {
        context.record.set(
          'BOX_QTY2',
          Math.round(
            context.record.get('PRE_PACKING_QTY2') /
              context.record.get('PACKING_QTY2'),
          ),
        );
      }
    }
  },

  // Packing 수량 분할 기능
  onRowCopy: function (grid, rowIndex, colIndex, item, e, plusRecord, row) {
    var me = this;
    var items = [];
    var store = me.getViewModel().getStore('storeRegPackingList');
    var packingQty = plusRecord.get('PACKING_QTY2');

    plusRecord.set(
      'PACKING_QTY2',
      Math.round(plusRecord.get('PACKING_QTY2') / 2),
    );
    items.push(plusRecord.copy(null));

    items.forEach(function (item) {
      item.data.BOX_QTY2 = '1'; //박스수량 1로 세팅
      item.data.PACKING_QTY2 = packingQty - plusRecord.get('PACKING_QTY2'); //박스수량 1로 세팅
    });

    store.insert(rowIndex + 1, items);
  },

  onDeleteRow: function (grid, rowIndex, colIndex, item, e, plusRecord, row) {
    var me = this;
    var store = me.getViewModel().getStore('storeRegPackingList');

    store.remove(plusRecord);
  },

  //선택
  onBeforecheckchange: function (column, rowIndex, checked, sRecord, eOpts) {
    var me = this;
    var grid = me.getView().down('#gridPackingList');
    var store = grid.getStore();
    var selectFlag = false;
    var PACKING_NO = sRecord.get('PACKING_NO');

    for (var i = 0; i < store.getCount(); i++) {
      var rec = store.getAt(i);

      if (sRecord.get('PACKING_NO') == rec.get('PACKING_NO')) {
        selectFlag = checked;

        rec.set('CHECK', selectFlag);
      }
    }
  },
});
