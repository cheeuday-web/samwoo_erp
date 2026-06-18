/***************************************************************************
 * 프로그램명 : 생산관리 > 생산실적관리 > 생산입고등록 
 * 파  일  명 : WPR506Controller.js
 * 작  성  자 : 손다연
 * 작  성  일 : 2020.01.02
 * 수정이력 
 *    1. 2020.01.02
 *       - 수정자   : 손다연
 *       - 수정내역 : 

 * 설      명 : 생산입고등록
 ***************************************************************************/
Ext.define('iPlusERP.controller.PR.WPR500.WPR506Controller', {
  extend: 'Ext.app.ViewController',

  alias: 'controller.WPR506',

  rSelect: 0,
  rRecord: false,

  init: function () {
    this.control({
      WPR506_VW: {
        show: this.onShow,
      },
      'WPR506_VW #grid_01': {
        select: this.onSelect,
        cellclick: this.onCellSelect,
      },
      'WPR506_VW menu': {
        show: this.onMenu_Show,
        click: this.onMenu_Click,
        mouseover: this.onMenu_MouseOver,
      },
      'WPR506_VW fieldset textfield': {
        specialkey: this.onKeyPress,
      },
      'WPR506_VW textfield': {
        specialkey: this.onKeyPress,
      },
      'WPR506_VW button': {
        click: this.onBtnClick,
      },
    });
    //this.getView().down('#cboOrderGbn2').setValue(['1', '3']);
   // this.onSet_InputDate();
    this.onSet_ClosingDate();
    this.onSet_Combo_OrderGbn();
    //this.onSet_Warehouse();
  },
  //입고차옥
  onSet_Warehouse: function () {
    var me = this;

    Ext.Ajax.request({
      // url: Ext.manifest.api_url + "/com/common/jvGrid_Columns_IUD",
      url: Ext.manifest.api_url + '/com/PR/WPR500/jvWPR506_GetWarehouse',
      method: 'POST',
      params: {
        FACTORY_CODE: gFactoryCode,
        PLANT_CODE: gPlantCode,
      },
      success: function (response) {
        var obj = JSON.parse(response.responseText);

        me.getView()
          .down('#regWareHouseName')
          .setValue(obj.data[0].WAREHOUSE_NAME);
        me.getView()
          .down('#regWareHouseCode')
          .setValue(obj.data[0].WAREHOUSE_CODE);
      },
      failure: function () {
        Ext.Msg.alert(
          replaceLocale('알림'),
          replaceLocale(
            '잠시 네트워크에 장애가 발생하고 있습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.'
          )
        );
        return;
      },
    });
  },

  onSet_Combo_OrderGbn: function () {
    var me = this;
    var store = this.getViewModel().getStore('storeCombo_OrderGbn');
    store.load({
      params: {
        SYS_ID: window.localStorage.getItem('sysId'),
        LANG_CD: window.localStorage.getItem('lang'),
        CODE_ID1: '504',
      },
      callback: function (records, operation, success) {
        if (success) {
        }
      },
    });
  },

  /*-------------------------------------------------------------------------
   * 이벤트명 : onSet_ClosingDate()
   * 내용설명 :
   *-------------------------------------------------------------------------*/
  onSet_ClosingDate: function () {
    var me = this,
      store = this.getViewModel().getStore('store_ClosingDate');

    store.load({
      params: {
        FACTORY_CODE: gFactoryCode, // 사업장 코드
      },
      callback: function (records, operation, success) {
        if (success) {
          me.getView()
            .down('#tf_ClosingDate')
            .setValue(records[0].get('FINISH_DAY').replace(/-/gi, ''));
          me.getView()
            .down('#tf_Info')
            .setValue(
              "<i class='fa fa-info-circle' aria-hidden='true'></i> 입출고 마감일은 " +
                records[0].get('FINISH_DAY') +
                ' 입니다.'
            );
        }
      },
    });
  },
  onShow: function () {
    var me = this;
  },

  onSet_InputDate: function () {
    var me = this;

    me.getView()
      .down('#INPUT_DATE')
      .setMinValue(Ext.Date.add(getServerDateSync(), Ext.Date.DAY, -14));
  },

  // 조회
  onView: function () {
    var me = this,
      grid = me.getView().down('#grid_01'),
      store = this.getViewModel().getStore('gridStore_01'),
      plant_code = me.getView().down('#cboPlant').getValue().toString(),
      input_date_from = Ext.util.Format.date(
        me.getView().down('#df_Search02_FromDate').getValue(),
        'Ymd'
      ),
      input_date_to = Ext.util.Format.date(
        me.getView().down('#df_Search02_ToDate').getValue(),
        'Ymd'
      ),
      search_cust_name = me.getView().down('#serchCustName').getValue(),
      search_item_name = me.getView().down('#SearchItem').getValue(),
      order_gbn = me.getView().down('#cboOrderGbn2').getValue(),
      state_gbn = me.getView().down('#cboState').getValue(),
      prod_date_from = Ext.util.Format.date(
        me.getView().down('#df_Search01_FromDate').getValue(),
        'Ymd'
      ),
      prod_date_to = Ext.util.Format.date(
        me.getView().down('#df_Search01_ToDate').getValue(),
        'Ymd'
      ),
      order_no = me.getView().down('#serchOrderNo').getValue(),
      SEARCH_NAME = me.getView().down('#tf_Search').getValue()
        ? me.getView().down('#tf_Search').getValue()
        : '';

    cust_params = {
      FACTORY_CODE: gFactoryCode,
      PROD_DATE_FROM: prod_date_from,
      PROD_DATE_TO: prod_date_to,
      INPUT_DATE_FROM: input_date_from,
      INPUT_DATE_TO: input_date_to,
      ORDER_NO: order_no,
      CUSTOMER_NAME: search_cust_name,
      ITEM_NAME: search_item_name,
      ORDER_GBN: order_gbn,
      STATE_GBN: state_gbn,
      PLANT_CODE: !plant_code ? '' : plant_code,
      SEARCH_NAME: SEARCH_NAME,
    };
    console.log(plant_code);

    store.load({
      params: cust_params,
      callback: function (records, op, success) {
        if (success) {
          if (records.length > 0) {
            grid.getSelectionModel().select(0);
          } else {
            me.onView_grid02(false);
          }

          grid.getView().focusRow(0);
        }
      },
    });
  },

  // 조회
  onView2: function (order_no, fromdate, todate) {
    var me = this,
      grid = me.getView().down('#grid_01'),
      store = this.getViewModel().getStore('gridStore_01'),
      plant_code = me.getView().down('#cboPlant').getValue().toString(),
      cust_params = {
        FACTORY_CODE: gFactoryCode,
        PROD_DATE_FROM: fromdate,
        PROD_DATE_TO: todate,
        INPUT_DATE_FROM: '',
        INPUT_DATE_TO: '',
        ORDER_NO: order_no,
        CUSTOMER_NAME: '',
        ITEM_NAME: '',
        ORDER_GBN: '',
        STATE_GBN: '',
        PLANT_CODE: !plant_code ? '' : plant_code,
      };
    console.log(plant_code);

    store.load({
      params: cust_params,
      callback: function (records, op, success) {
        if (success) {
          if (records.length > 0) {
            grid.getSelectionModel().select(0);
          } else {
            me.onView_grid02(false);
          }

          grid.getView().focusRow(0);
        }
      },
    });
  },
  onView_grid02: function (record) {
    var me = this,
      grid = me.getView().down('#grid_02'),
      store = grid.getStore(),
      cust_params = {
        FACTORY_CODE: record ? record.get('FACTORY_CODE') : '',
        PRODPLAN_DATE: record ? record.get('PRODPLAN_DATE') : '',
        PRODPLAN_SEQ: record ? record.get('PRODPLAN_SEQ') : '',
        PROD_SEQ: record ? record.get('PROD_SEQ') : '',
        WAREHOUSE_CODE: me.getView().down('#regWareHouseCode').getValue(),
      };

    store.load({
      params: cust_params,
      callback: function (records, op, success) {
        if (success) {
          if (records.length > 0) {
            me.onSetDisabled(true);
          } else {
            me.onSetDisabled(false);
          }
        }
      },
    });
  },

  onSetDisabled: function (bool) {
    var me = this;

    me.getView().down('#btn_onLotSave').setDisabled(!bool);
    me.getView().down('#btn_onLotDelete').setDisabled(!bool);
    me.getView().down('#btn_PrtBarcode').setDisabled(!bool);
  },

  onCellSelect: function (
    table,
    td,
    cellIndex,
    record,
    tr,
    rowIndex,
    e,
    eOpts
  ) {
    var me = this;
    me.rSelect = rowIndex;
    me.rRecord = record;
  },
  onSelect: function (rowmodel, record, index, eOpts) {
    var me = this;

    me.rSelect = index;
    me.rRecord = record;

    //    me.onView_OutMaterial1(record); // 소모처리
    me.onView_OutMaterial2(record); // 소모처리현황
  },

  onSelectionChange: function (selModel, selections, eOpts) {
    var me = this;

    // selections가 배열임에 주의! (여러 행/셀 선택 가능)
    if (selections && selections.length > 0) {
      var record = selections[0]; // 첫 번째 선택된 레코드
      var index = selModel.view.store.indexOf(record);

      me.rSelect = index;
      me.rRecord = record;

      //    me.onView_OutMaterial1(record); // 소모처리
      me.onView_OutMaterial2(record); // 소모처리현황
    }
  },

  onSet_ComboWAREHOUSE: function () {
    var me = this;

    var store = this.getViewModel().getStore('cboStore_WAREHOUSE');
    store.load({
      params: {
        FACTORY_CODE: me.rRecord.get('FACTORY_CODE'),
        PLANT_CODE: me.rRecord.get('PLANT_CODE'),
        TYPE_FLAG: '2',
      },
      callback: function (records, op, success) {
        if (success) {
          me.getView().down('#cbo_WAREHOUSE').setValue(records[0]);
        }
      },
    });
  },

  onSet_Material: function (grid, pStore) {
    var me = this;

    var store = grid.getStore();

    var records = [];

    for (var i = 0; i < pStore.getCount(); i++) {
      var record = pStore.getAt(i);
      console.log(me.rRecord);

      var findRecord = store.findRecord(
        'MATERIAL_CODE',
        record.get('MATERIAL_CODE')
      );

      if (!findRecord) {
        Ext.Ajax.request({
          url: Ext.manifest.api_url + '/com/PR/WPR500/jvWPR506_03_GET_NOW_QTY',
          params: {
            SEARCH_ITEM_NAME: record.get('MATERIAL_CODE'),
            OUT_WAREHOUSE_CODE: me.getView().down('#cbo_WAREHOUSE').getValue(),
          },
          async: false,
          success: function (response) {
            var obj = JSON.parse(response.responseText);

            if (obj.length > 0) {
              me.rNowQty = Number(obj[0].STOCK_QTY);
            } else {
              me.rNowQty = 0;
            }

            record.set('FACTORY_CODE', gFactoryCode);
            record.set('PRODPLAN_DATE', me.rRecord.get('PRODPLAN_DATE'));
            record.set('PRODPLAN_SEQ', me.rRecord.get('PRODPLAN_SEQ'));
            record.set('PROD_SEQ', me.rRecord.get('PROD_SEQ'));
            record.set('ORDER_NO', me.rRecord.get('ORDER_NO'));
            record.set('ORDER_HISTNO', me.rRecord.get('ORDER_HISTNO'));
            record.set('ORDER_SEQNO', me.rRecord.get('ORDER_SEQNO'));
            record.set('MAT_SEQ', 0);
            record.set('REMARK', '');
            record.set('OUT_QTY', 0);
            record.set('REQ_QTY', 0);
            record.set('NOW_QTY', me.rNowQty);
            record.set('NOW_QTY2', me.rNowQty);
            record.set('ORDER_DEPT', gDeptCode);
            record.set('PLANT_CODE', gPlantCode);
            record.set('T_MATERIAL_CODE', me.rRecord.get('ITEM_CODE'));
            record.set('LOCATION', obj.length > 0 ? obj[0].WL_NAME : '미적용');
            records.push(record.copy(null));
          },
          failure: function () {
            Ext.Msg.alert(
              '알림',
              '선택한 소모창고의 재고량을 가져오는중에 문제가 발생하였습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.'
            );
          },
        });
      }
    }

    store.add(records);
  },

  onValidCheck_grid02: function () {
    var me = this,
      record,
      grid = me.getView().down('#grid_02'),
      store = grid.getStore();

    if (store.getCount() < 1) {
      Ext.Msg.alert('알림', '저장할 데이터가 없습니다.');
      return false;
    }

    for (var i = 0; i < store.getCount(); i++) {
      record = store.getAt(i);

      if (record.dirty) {
        record.set('WAREHOUSE_CODE', '');
        record.set('INPUT_DATE', '');

        record.set('OPMAN_CODE', gUserId);
        record.set('IUD', 'IU');
      }
    }

    return true;
  },

  onBtnClick: function (btn) {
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
      case 'btn_onLotSave': {
        // 입고등록
        me.onLotSave(btn);
        break;
      }
      case 'btn_onLotDelete': {
        // 입고삭제
        me.onLotDelete(btn);
        break;
      }
      case 'btn_AddOutMaterial': {
        me.onBtn_AddOutMaterial(btn); // 소모품목 추가
        break;
      }
      case 'btn_RegOutMaterial': {
        me.onBtn_RegOutMaterial(btn); // 소모품목 저장
        break;
      }
      case 'btn_PrtBarcode': {
        me.onBtn_PrtBarcode(btn);
        break;
      }
    }
  },
  onBtn_PrtBarcode: function () {
    var me = this;
    var grid = me.getView().down('#grid_01');
    var store = grid.getStore();
    var print_cnt = 0;

    for (let i = 0; i < store.getCount(); i++) {
      var rec = store.getAt(i);
      console.log('SELECT_FLAG: ', rec.get('SELECT_FLAG'));
      if (rec.get('SELECT_FLAG')) {
        print_cnt++;
      }
    }

    /*1. 테이블에 데이타를 쌓는다*/
    if (print_cnt == 0) {
      Ext.Msg.alert(
        replaceLocale('알림'),
        replaceLocale('출력할 내용이 없습니다.')
      );
      return;
    }
    var w = window.open('', 'viewer');

    Ext.Ajax.request({
      method: 'POST',
      url: Ext.manifest.api_url + '/com/MA/WMA500/jvWMA511_BARCODE_IUD',
      params: {
        data: Ext.util.JSON.encode(me.onItemsBarcode()),
      },
      success: function (response) {
        /*2.바코드를 출력한다.*/
        var w = window.open('', 'viewer');
        var url = Ext.manifest.reportUrl + 'MA/WMA500/WMA511_REPORT.jsp?';
        var form = document.getElementById('print_Barcode');

        form.action = url;
        form.target = 'viewer';
        form.method = 'post';
        form.EMPLOYEE_NO.value = gUserId;
        form.submit();
      },
      failure: function () {
        Ext.Msg.alert(
          replaceLocale('시스템'),
          replaceLocale('바코드 출력 중에 문제가 발생했습니다.') +
            '<br><br>' +
            replaceLocale('계속 문제가 발생할 경우 관리자에게 문의하세요.')
        );
        return;
      },
    });
  },

  onItemsBarcode: function () {
    var me = this;

    let items = [];

    var grid = me.getView().down('#grid_01');
    var store = grid.getStore();

    for (var i = 0; i < store.getCount(); i++) {
      const record = store.getAt(i);

      if (record.get('SELECT_FLAG')) {
        /*레코드에 없는 값을 세팅한다.*/
        record.set('EMPLOYEE_NO', gUserId);
        record.set('SEQ', i + 1);
        record.set('LOT_INFO', record.get('SYSTEM_LOT_NO'));
        record.set('LOT_SEQ', '');
        record.set('LOT_QTY', record.get('INPUT_QTY'));
        record.set(
          'IN_BOX_QTY',
          record.get('IN_BOX_QTY') == 0
            ? record.get('INPUT_QTY')
            : record.get('IN_BOX_QTY')
        );
        record.set('OUT_BOX_QTY', 1);
        record.set('CUSTOMER_NAME', '');
        record.set('MANUFACTORY_NAME', '');
        record.set('BIGO', '');
        // record.set('MATERIAL_NAME', record.get('ITEM_NAME'));
        // record.set('MATERIAL_CODE', record.get('ITEM_CODE'));
        record.set('MATERIAL_NAME', record.get('PROD_ITEM_NAME'));
        record.set('MATERIAL_CODE', record.get('PROD_ITEM_CODE'));
        record.set('SERIAL_NO', record.get('SYSTEM_LOT_NO'));

        record.set('MANUFACTORY_NAME', '');

        console.log(record);
        items.push(record.data);
      }
    }

    return items;
  },
  onSave: function (btn, IUD) {
    var me = this,
      grid = me.getView().down('#grid_01'),
      store = grid.getStore(),
      i = 0,
      selectCnt = 0,
      record;

    if (store.getCount() < 1) {
      Ext.Msg.alert('알림', '입고등록 대상이 없습니다.');
      return;
    }

    for (i = 0; i < store.getCount(); i++) {
      record = store.getAt(i);

      if (record.get('SELECT_FLAG')) {
        if (record.get('INPUT_QTY') == '0') {
          Ext.Msg.alert('알림', '입고량을 입력하세요!');
          return;
        }
        if (
          record.get('INPUT_DATE') == '' ||
          record.get('INPUT_DATE') == null
        ) {
          Ext.Msg.alert('알림', '입고일을 선택하세요!');
          return;
        }
        if (
          record.get('WAREHOUSE_NAME') == '' ||
          record.get('WAREHOUSE_NAME') == null
        ) {
          Ext.Msg.alert('알림', '입고창고를 선택하세요!');
          return;
        }

        selectCnt += 1;

        record.set('INPUT_FLAG', '1');
        record.set('INPUT_CHARGE_CODE', gUserId);
        record.set('OPMAN_CODE', gUserId);
        record.set('IUD', IUD);
      }
    }

    if (selectCnt < 1) {
      if (IUD == 'IU') {
        Ext.Msg.alert('알림', '입고등록할 데이타를 선택하세요.');
      } else {
        Ext.Msg.alert('알림', '삭제할 데이타를 선택하세요.');
      }
      return;
    }

    store.sync({
      success: function () {
        if (IUD == 'IU') {
          showToast('알림', '입고등록 하였습니다.');
        } else {
          showToast('알림', '삭제 하였습니다.');
        }

        me.onView();
      },
      failure: function () {
        Ext.Msg.alert(
          '시스템',
          '등록을 처리하는 중에 문제가 발생했습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.'
        );
        return;
      },
    });
  },
  onReg: function (btn) {
    var me = this;

    me.onSave(btn, 'IU');
  },
  onDelete: function (btn) {
    var me = this;
    me.onSave(btn, 'D');
  },
  onLotSave: function (btn) {
    var me = this,
      grid = me.getView().down('#grid_02'),
      store = grid.getStore(),
      sm = me.getView().down('#grid_01').getSelectionModel().getSelection()[0],
      item_code = sm ? sm.get('ITEM_CODE') : '',
      warehouse_code = me.getView().down('#regWareHouseCode').getValue(),
      input_date = Ext.util.Format.date(
        me.getView().down('#INPUT_DATE').getValue(),
        'Ymd'
      ),
      i = 0,
      selectCnt = 0,
      record;

    if (store.getCount() < 1) {
      Ext.Msg.alert('알림', '입고등록 대상이 없습니다.');
      return;
    }

    if (!me.getView().down('#regWareHouseCode').getValue()) {
      Ext.Msg.alert('알림', '입고창고를 선택하세요!');
      return;
    }

    for (i = 0; i < store.getCount(); i++) {
      record = store.getAt(i);

      if (record.get('SELECT_FLAG')) {
        if (record.get('INPUT_FLAG') == '1') {
          Ext.Msg.alert('알림', '이미 입고된 Lot는 입고등록을 할 수 없습니다.');
          return;
        }

        selectCnt += 1;

        record.set('INPUT_FLAG', '1');

        record.set('WAREHOUSE_CODE', warehouse_code);
        record.set('INPUT_DATE', input_date);

        record.set('OPMAN_CODE', gUserId);
        record.set('IUD', 'IU');
      }
    }

    if (selectCnt < 1) {
      Ext.Msg.alert('알림', '입고등록 할 데이터를 선택하세요.');
      return;
    }

    store.sync({
      success: function () {
        showToast('알림', '입고등록 하였습니다.');
        me.onView();
      },
      failure: function () {
        Ext.Msg.alert(
          '시스템',
          '입고등록을 처리하는 중에 문제가 발생했습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.'
        );
        return;
      },
    });
  },

  onLotDelete: function (btn) {
    var me = this,
      grid = btn.up('grid'),
      store = grid.getStore(),
      sm = me.getView().down('#grid_01').getSelectionModel().getSelection()[0],
      i = 0,
      selectCnt = 0,
      record;

    if (store.getCount() < 1) {
      Ext.Msg.alert('알림', '입고삭제 대상이 없습니다.');
      return;
    }

    for (i = 0; i < store.getCount(); i++) {
      record = store.getAt(i);

      if (record.get('SELECT_FLAG')) {
        if (record.get('INPUT_FLAG') == '0') {
          Ext.Msg.alert('알림', '입고등록된 건만 삭제할 수 있습니다.');
          return;
        }

        selectCnt += 1;

        record.set('INPUT_FLAG', '0');
        //				record.set('WAREHOUSE_CODE', warehouse_code);
        record.set('OPMAN_CODE', gUserId);
        record.set('IUD', 'D');
      }
    }

    if (selectCnt < 1) {
      Ext.Msg.alert('알림', '입고삭제 할 데이터를 선택하세요.');
      return;
    }

    Ext.MessageBox.show({
      title: '알림',
      msg: '정말 입고 삭제 하시겠습니까?',
      buttons: Ext.Msg.YESNO,
      icon: Ext.MessageBox.WARNING,
      buttonText: {
        yes: '예(Y)',
        no: '아니요(N)',
      },
      fn: function (btn) {
        if (btn == 'yes') {
          store.sync({
            success: function () {
              showToast('알림', '입고삭제 하였습니다.');
              me.onView();
            },
            failure: function () {
              Ext.Msg.alert(
                '시스템',
                '입고삭제를 처리하는 중에 문제가 발생했습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.'
              );
              return;
            },
          });
        }
      },
    });
  },

  onBtn_Menu_Click: function (menu) {
    var me = this,
      btn = menu.up('button');

    if (btn.itemId == 'btn_SearchDate01') {
      me.onSet_BtnText(btn, '생산일', menu);
    } else if (btn.itemId == 'btn_SearchDate02') {
      me.onSet_BtnText(btn, '입고일', menu);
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
      search1 = me.getView().down('#serchCustName').getValue(),
      search2 = me.getView().down('#SearchItem').getValue(),
      search3 = me.getView().down('#serchOrderNo').getValue(),
      menu = btn.up('toolbar').ownerCt;

    if (search1 || search2 || search3) {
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

    me.getView().down('#serchCustName').setValue('');
    me.getView().down('#SearchItem').setValue('');
    me.getView().down('#serchOrderNo').setValue('');
  },

  onView_OptionField: function (btn) {
    var me = this,
      opt1 = me.getView().down('#cboPlant').getValue(),
      opt2 = me.getView().down('#cboOrderGbn2').getValue(),
      opt3 = me.getView().down('#cboState').getValue(),
      menu = btn.up('toolbar').ownerCt;

    if (opt1 || opt2 || opt3) {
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

    me.getView().down('#cboOrderGbn2').setValue(['1', '3']);
    me.getView().down('#cboState').setValue('2');
  },

  onKeyPress: function (textfield, event, options) {
    var me = this;
    if (event.getKey() == event.ENTER) {
      var btn = me.getView().down('#btn_Search');
      this.onView_SearchField(btn);
    }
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

  onRenderer_OrderGbn: function (value) {
    var me = this;

    var store = this.getViewModel().getStore('storeCombo_OrderGbn');
    if (value) {
      var record = store.findRecord('CODE_ID2', value);
      if (record) {
        return record.get('CODE_NAME_FULL');
      }
    }
  },

  onBtn_AddOutMaterial: function (btn) {
    var me = this;

    if (!me.getView().down('#cbo_WAREHOUSE').getValue()) {
      Ext.Msg.alert('알림', '소모창고를 선택하세요.');
      return;
    }

    var win;
    if (!win) {
      win = Ext.create('iPlusERP.view.common.window.FrmCO304_Window');
      win.getController().pCtrl = me;
      win.getController().pLocation = btn.up('grid');
      win.getController().pOverapFlag = false;
      win.getController().pParam1 = '';
      win.getController().pParam2 = '';
      win.getController().pParam3 = '';
    }
    win.show();
    win.getController().onView2();
  },

  onBtn_RegOutMaterial: function (btn) {
    var me = this;

    var grid = btn.up('grid');
    var store = grid.getStore();

    var CLOSING_DATE = me.getView().down('#tf_ClosingDate').getValue();
    var OUT_DATE = Ext.util.Format.date(
      me.getView().down('#df_OUT_DATE').getValue(),
      'Ymd'
    );
    if (OUT_DATE <= CLOSING_DATE) {
      Ext.Msg.alert(
        '알림',
        '출고일은 입출고 마감일 이전으로 선택할 수 없습니다.'
      );
      return;
    }

    var modifiedRecords = store.getModifiedRecords(); //수정여부 확인
    var removedRecords = store.getRemovedRecords(); //삭제여부 확인
    if (modifiedRecords.length == 0 && removedRecords.length == 0) {
      Ext.Msg.alert('알림', '변경된 내역이 없습니다.');
      return;
    }

    for (var i = 0; i < store.getCount(); i++) {
      var rec = store.getAt(i);

      if (!rec.get('OUT_QTY')) {
        onCellEditFocus2(i, 'OUT_QTY', grid);
        return;
      } else {
        if (rec.get('OUT_QTY') > rec.get('NOW_QTY')) {
          Ext.Msg.alert('알림', '현재고량을 초과할 수 없습니다.');
          onCellEditFocus2(i, 'OUT_QTY', grid);
          return;
        }
      }

      if (!rec.get('LOT_INFO')) {
        onCellEditFocus2(i, 'LOT_INFO', grid);
        return;
      }

      // if (!rec.get('ERROR_021_CODE_NAME')) {
      // 	onCellEditFocus2(i, 'ERROR_021_CODE_NAME', grid);
      // 	return;
      // }

      if (rec.dirty) {
        rec.set(
          'OUT_DATE',
          Ext.util.Format.date(
            me.getView().down('#df_OUT_DATE').getValue(),
            'Ymd'
          )
        );
        rec.set(
          'OUT_WAREHOUSE_CODE',
          me.getView().down('#cbo_WAREHOUSE').getValue()
        );
        rec.set('EMPLOYEE_NO', gUserId);
        rec.set('IUD', !rec.get('IUD') ? 'IU' : rec.get('IUD'));
      }
    }

    store.sync({
      success: function () {
        showToast('알림', '저장 하였습니다.');
        store.removeAll();
        store.clearData();

        me.onView_OutMaterial2(me.rRecord);
      },
      callback: function () {},
    });
  },
  /*-------------------------------------------------------------------------
   * 이벤트명 : onOpenWindow()
   * 내용설명 :
   *-------------------------------------------------------------------------*/
  onOpenWindow: function (c) {
    var me = this;

    if (c.itemId == 'col_useName') {
      var win;
      if (!win) {
        win = Ext.create({ xtype: 'FrmSY108_Window' });
        win.fireEvent('setView', me, '426', c);
      }
      win.show();
    } else if (c.itemId == 'regCNFRMEmpName') {
      var win;
      if (!win) {
        win = Ext.create('iPlusERP.view.common.window.FrmHR107_Window');
        win.getController().onSetView(me, c, '');
        win.getController().onView();
      }
      win.show();
    } else if (c.itemId == 'regCNFRMDeptName') {
      var win;
      if (!win) {
        win = Ext.create({ xtype: 'FrmHR108_Window' });
        win.getController().onSetView(me, c, '');
      }
      win.show();
    } else if (c.itemId == 'txtUseName') {
      var win;
      if (!win) {
        win = Ext.create({ xtype: 'FrmSY108_Window' });
        win.fireEvent('setView', me, '426', c);
      }
      win.show();
    } else if (c.itemId == 'regCustName') {
      var win;
      if (!win) {
        win = Ext.create('iPlusERP.view.common.window.AddCustomer');
        win.getController().pCtrl = me;
        win.getController().pLocation = c; // field(=textfield전체)를 위치를 win창에 보내기
        win.getController().pParam1 = '';
        win.getController().pParam2 = '';
        win.getController().onView();
      }
      win.show();
    } else if (c.itemId == 'regWareHouseName') {
      var win;
      if (!win) {
        win = Ext.create('iPlusERP.view.CO.WCO100.WCO104_WIN01');
        win.getController().pCtrl = me;
        win.getController().pLocation = c;
        win.getController().pSingleFlag = '1';
        win.getController().pParam1 = '';
        win.getController().pParam2 = '';
        win.getController().pParam3 = 'ALL';
        win.getController().pParam4 = '1,2';
        win.down('#panel_BtnAll').setHidden(true);
        win.down('#grid_02').setHidden(true);
        win.getController().onStoreCombo_02();
      }
      win.show();
    } else if (c.itemId == 'col_warehouseName') {
      var win;
      if (!win) {
        win = Ext.create('iPlusERP.view.CO.WCO100.WCO104_WIN01');
        win.getController().pCtrl = me;
        win.getController().pLocation = c.up('grid');
        win.getController().pSingleFlag = '1';
        win.getController().pParam1 = '';
        win.getController().pParam2 = '';
        win.getController().pParam3 = me.rRecord.get('PLANT_CODE');
        win.getController().pParam4 = '1,2';
        win.down('#panel_BtnAll').setHidden(true);
        win.down('#grid_02').setHidden(true);
        win.getController().onStoreCombo_02();
      }
      win.show();
    } else if (c.itemId == 'col_custName') {
      var win;
      if (!win) {
        win = Ext.create('iPlusERP.view.common.window.FrmCO203_Window');
        win.getController().pCtrl = me;
        win.getController().pLocation = c.up('grid'); // field(=textfield전체)를 위치를 win창에 보내기
        win.getController().pParam1 = '';
        win.getController().pParam2 = '';
        win.getController().onView();
      }
      win.show();
    } else if (c.itemId == 'WMA202_tfVendor') {
      var win;
      if (!win) {
        win = Ext.create('iPlusERP.view.MA.WMA200.WMA202_VW_WIN02');
        win.getController().pCtrl = me;
        win.getController().pLocation = c; // field(=textfield전체)를 위치를 win창에 보내기
        win.getController().pParam1 = '';
        win.getController().pParam2 = '';
        win.getController().onView();
      }
      win.show();
    } else if (c.itemId == 'WAREHOUSE_NAME') {
      var win;
      if (!win) {
        win = Ext.create('iPlusERP.view.common.window.AddWareHouse');
        win.getController().pCtrl = me;
        win.getController().pLocation = c.up('grid');
        win.getController().pSingleFlag = true;
        win.getController().pTypeFlag = '1,2,3'; // TYPE_FLAG(1:판매창고 2:생산창고 3:자재창고 4:협력업체)
        win.getController().pNotUseFlag = '0'; // 불용재고
      }
      win.show();
    }
  },
  onSetSingleWareHouse: function (pGrid, pRecord) {
    var me = this;
    pGrid.getSelectionModel().select(me.rSelect); //grid에서 레코드를 선택
    const record = pGrid.getSelection()[0];
    // me.rSelect; //index
    // me.rRecord; //record

    // var grid = me.getView().down("#grid_01");
    // var record = grid.getSelectionModel().getSelection()[0];
    // console.log("pGrid:", pGrid);
    // console.log("record:", record);
    // console.log("record01:", record01);

    record.set('WAREHOUSE_CODE', pRecord.get('WAREHOUSE_CODE'));
    record.set('WAREHOUSE_NAME', pRecord.get('WAREHOUSE_NAME'));
  },

  onSetWarehouseBatch: function (tWahouseCode, tWarehouseName) {
    var me = this;
    var grid = me.getView().down('#grid_02');
    var store = grid.getStore();

    for (var i = 0; i < store.getCount(); i++) {
      var record = store.getAt(i);
      record.set('WAREHOUSE_CODE', tWahouseCode);
      record.set('WAREHOUSE_NAME', tWarehouseName);
    }
  },
  /*-------------------------------------------------------------------------
   * 이벤트명 : onSet_Warehouse()
   * 내용설명 : 입고창고 팝업 후 세팅
   *-------------------------------------------------------------------------*/
  onSet_WORK_Single: function (pRocation, record) {
    var me = this;
    if (pRocation.xtype != 'textfield') {
      var sm = pRocation.getSelectionModel().getSelection()[0];
      sm.set('WAREHOUSE_CODE', record.get('WAREHOUSE_CODE'));
      sm.set('WAREHOUSE_NAME', record.get('WAREHOUSE_NAME'));
      me.onSetWarehouseBatch(
        record.get('WAREHOUSE_CODE'),
        record.get('WAREHOUSE_NAME')
      );
    } else {
      me.getView()
        .down('#regWareHouseName')
        .setValue(record.get('WAREHOUSE_NAME').trim());
      me.getView()
        .down('#regWareHouseCode')
        .setValue(record.get('WAREHOUSE_CODE').trim());
      me.onSetWarehouseBatch(
        record.get('WAREHOUSE_CODE'),
        record.get('WAREHOUSE_NAME')
      );
    }
  },
  onOpenWindow_Grid: function (field) {
    var me = this;

    switch (field.dataIndex) {
      case 'MATERIAL_CODE': {
        var win;
        if (!win) {
          win = Ext.create('iPlusERP.view.common.window.FrmCO304_Window');
          win.getController().pCtrl = me;
          win.getController().pLocation = field.up('grid');
          win.getController().pSingleFlag = '1';
          win.getController().pParam1 = '';
          win.getController().pParam2 = '';
          win.getController().pParam3 = '';
          win
            .down('#grid_Material')
            .columnManager.getHeaderByDataIndex('SELECT')
            .setHidden(true);
          win.down('#panel_BtnAll').setHidden(true);
          win.down('#grid_SelectMaterial').setHidden(true);
          // win.getController().onView();
        }
        win.show();
        win.getController().onView2();
        break;
      }
      case 'ERROR_021_CODE_NAME': {
        var win;
        if (!win) {
          win = Ext.create('iPlusERP.view.CS.WCS440.WCS441_WIN02');
          win.getController().pCtrl = me;
          win.getController().pLocation = field.up('grid');
          win.getController().pParam1 = '';
          win.getController().pParam2 = '';
          win.getController().pSingleFlag = '1';
          win
            .down('#grid_Error')
            .columnManager.getHeaderByDataIndex('SELECT')
            .setHidden(true);
          win.down('#panel_BtnAll').setHidden(true);
          win.down('#grid_SelectError').setHidden(true);
        }
        win.show();
        win.getController().onView();
        break;
      }
      case 'LOT_INFO': {
        var grid = me.getView().down('#grid_OutMaterial1');
        var sm = grid.getSelectionModel().getSelection()[0];

        var win;
        if (!win) {
          win = Ext.create('iPlusERP.view.common.window.FrmSY115_Window');
          win.getController().pCtrl = me;
          win.getController().pLocation = sm;
          win.getController().pSingleFlag = '1';
          win.getController().pParam1 = sm.get('MATERIAL_CODE');
          win.getController().pParam2 = me
            .getView()
            .down('#cbo_WAREHOUSE')
            .getValue();
          win.getController().pParam3 = '';
          win.getController().pParam4 = '';
        }
        win.show();
        win.getController().onView();
        break;
      }
      case 'NAME_021_ERROR':
      case 'NAME_022_CAUSE':
      case 'NAME_023_ACTION': {
        me.onOpen_WCS431_WIN01_02(field);
      }
    }
  },

  onOpen_WCS431_WIN01_02: function (field) {
    var me = this;

    var win;
    if (!win) {
      win = Ext.create('iPlusERP.view.CS.WCS430.WCS431_WIN01');
      win.getController().pCtrl = me;
      win.getController().pLocation = field;
      win.getController().pSingleFlag = '1';
      win.getController().pParam1 = field.fieldGubun;
      win.getController().pParam2 = '';
      win
        .down('grid')
        .setTitle(
          field.fieldText +
            ' 선택 <span style="font-size:12px;">(공통코드:' +
            field.fieldGubun +
            ')'
        );
    }
    win.show();
    // win.down('#tf_Search').setValue(field.getValue());
    win.getController().onView();
  },

  onSet_Lot_Single: function (sm, record) {
    var me = this;

    sm.set('LOT_INFO', record.get('LOT_NO'));
    sm.set(
      'OUT_QTY',
      sm.get('OUT_QTY') > record.get('STOCK_QTY')
        ? record.get('STOCK_QTY')
        : sm.get('OUT_QTY')
    );
  },

  onSet_Error_Single: function (grid, record) {
    var me = this;

    var sm = grid.getSelectionModel().getSelection()[0];

    sm.set('MODEL_020_CODE', record.get('MODEL_020_CODE'));
    sm.set('MODEL_020_CODE_NAME', record.get('MODEL_020_CODE_NAME'));
    sm.set('ERROR_021_CODE', record.get('ERROR_021_CODE'));
    sm.set('ERROR_021_CODE_NAME', record.get('ERROR_021_CODE_NAME'));
  },

  onView_OutMaterial1: function (record) {
    var me = this;

    var grid = me.getView().down('#grid_OutMaterial1');
    var store = me.getViewModel().getStore('gridStore_OutMaterial1');

    store.removeAll();
    store.clearData();
  },

  onView_OutMaterial2: function (record) {
    var me = this;

    var grid = me.getView().down('#grid_OutMaterial2');
    var store = me.getViewModel().getStore('gridStore_OutMaterial2');
    store.load({
      params: {
        FACTORY_CODE: gFactoryCode,
        PRODPLAN_DATE: record.get('PRODPLAN_DATE'),
        PRODPLAN_SEQ: record.get('PRODPLAN_SEQ'),
        PROD_SEQ: record.get('PROD_SEQ'),
      },
      callback: function (records, op, success) {
        if (success) {
          // grid.up('panel').setTitle(records.length == 0 ? '소모처리' : '소모처리(' + records.length + ')');
        }
      },
    });
  },

  onRemove_OutMaterial1: function (grid, rowIndex, colIndex) {
    var me = this;

    grid.getSelectionModel().select(rowIndex);

    var sm = grid.getSelectionModel().getSelection()[0];

    var store = grid.getStore();

    sm.set('EMPLOYEE_NO', gUserId);
    sm.set('IUD', 'D');

    store.remove(sm);
  },

  onRemove_OutMaterial2: function (grid, rowIndex, colIndex) {
    var me = this;

    grid.getSelectionModel().select(rowIndex);

    var sm = grid.getSelectionModel().getSelection()[0];

    var store = grid.getStore();

    var CLOSING_DATE = me.getView().down('#tf_ClosingDate').getValue();
    var OUT_DATE = Ext.util.Format.date(sm.get('OUT_DATE'), 'Ymd');

    if (OUT_DATE <= CLOSING_DATE) {
      Ext.Msg.alert(
        '알림',
        '출고일이 입출고 마감일 이전 데이타는 삭제할 수 없습니다.'
      );
      return;
    }

    //		Ext.MessageBox.show({
    //			title:'알림',
    //			msg: '이 소모처리내역을 삭제하시겠습니까? <br><i class="fa fa-hand-o-right" aria-hidden="true" style="padding:10px 0 0 0;"></i>&nbsp;' + sm.get('MATERIAL_NAME').trim(),
    //			buttons: Ext.Msg.YESNO,
    //			icon: Ext.MessageBox.WARNING,
    //			buttonText:{
    //				yes: '예(Y)',
    //				no: '아니요(N)'
    //			},
    //			fn: function(btn){
    //				if (btn == 'yes'){
    //					sm.set('EMPLOYEE_NO', gUserId);
    //					sm.set('IUD', 'D');
    //
    //					store.sync({
    //						success: function() {
    //							Ext.Msg.alert('알림', '삭제 하였습니다.');
    //							store.reload();
    //						},
    //						callback: function() {
    //
    //						}
    //					});
    //				}
    //			}
    //		});
  },
});
