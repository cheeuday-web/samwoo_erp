/***************************************************************************
 * 프로그램명 : 생산관리 > 생산계획관리 > 생산계획등록
 * 파  일  명 : WPR302Controller
 * 작  성  자 :
 * 작  성  일 :
 * 테  이  블 :
 * 참조 테이블:
 *
 * 설      명 : 생산계획등록 controller
 ***************************************************************************/
Ext.define('iPlusERP.view.PR.WPR300.WPR302Controller', {
  extend: 'Ext.app.ViewController',

  alias: 'controller.WPR302_CT',

  rSelect: 0,
  rRecord: false,
  rOrderGubuns: '',
  rClickRecord: false,
  init: function () {
    this.control({
      WPR302_VW: {},
      'WPR302_VW #grid_Order': {
        select: this.onSelect,
        cellclick: 'onCellClick_CNT',
      },
      'WPR302_VW #grid_Work': {
        edit: this.onGridEdit,
        select: this.onSelectWork
      },
      'WPR302_VW menu': {
        show: this.onMenu_Show,
        click: this.onMenu_Click,
        mouseover: this.onMenu_MouseOver,
      },
      'WPR302_VW textfield': {
        specialkey: this.onKeyPress,
      },
      'WPR302_VW #nf_PROD_QTY': {
        focusleave: this.onFocusLeave,
      },
      'WPR302_VW button': {
        click: this.onBtn_Click,
      },
    });

    /* this.rOrderGubuns = ['1,3'];
        this.getView().down('#cboOrderGbn2').setValue(['1', '3']);
*/
    this.onSet_Factory();
  },

  onSet_Factory: function () {
    var me = this;
  },

  onKeyPress: function (textfield, event, options) {
    var me = this;
    /*        if (event.getKey() == event.ENTER) {
            var btn = me.getView().down('#btn_Search');
            this.onView_SearchField(btn);
        }*/
  },
  // tab => grid 수주별 품목정보
  onCellClick_CNT: function (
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
    // me.rClickRecord = record;
    me.rRecord = record;
    const dataIndex = view.headerCt.getGridColumns()[cellIndex].dataIndex; // 다시 열었을 경우 상태 유지 관련...???

    if (dataIndex == 'CNT') {
      me.onOpenWindowCNT(); // K/D 정보 win창 열기
    }
  },
  //   tab => grid 수주별 품목정보 => K/D 정보 (win)
  onOpenWindowCNT: function (btn) {
    var me = this;

    if (me.rRecord.get('DIVIDED') && me.rRecord.get('CNT') == undefined) {
      Ext.Msg.alert(replaceLocale('알림'), replaceLocale('품목을 저장한 후, K/D 정보 설정이 가능합니다.'));
      return;
    } else if (me.rRecord.get('CNT') == '설정됨' || me.rRecord.get('DIVIDED')) {
      var win = Ext.create('iPlusERP.view.SA.WSA310.WSA312_WIN01_VW');
      win.getController().rSelectRecord = me.rRecord;
      win.getController().rClickRecord = me.rRecord;
      win.getController().rRegFlag = false;
      win.getController().rSearchFlag = false;
      win.show();
    }
  },
  //초를 HMS로 환산처리
  calSecondsToHMS: function (seconds) {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;

    return [
      hrs,
      mins.toString().padStart(2, '0'),
      secs.toString().padStart(2, '0'),
    ].join(':');
  },
  onProdQtyApply: function (btn) {
    var me = this;

    var grid = me.getView().down('#grid_Work');
    var store = grid.getStore();

    for (var i = 0; i < store.getCount(); i++) {
      var record = store.getAt(i);
      record.set(
        'PROD_QTY',
        record.get('NEED_QUANTITY') *
        me.getView().down('#nf_PROD_QTY').getValue()
      );
      me.onProdQtyTimeReset(
        record,
        me.getView().down('#nf_PROD_QTY').getValue()
      );
    }
  },
  //생산량 및 공수 재계산
  onProdQtyTimeReset: function (record, prodQty) {
    var me = this;

    if (
      record.get('OUTORDER_FLAG') == '1' ||
      record.get('OUTORDER_FLAG') == true
    ) {
      record.set(
        'TOTAL_MAN_HOUR_OUT',
        record.get('UNIT_MAN_HOUR_OUT') * prodQty
      );
      record.set(
        'TOTAL_MAN_HOUR_OUT_STR',
        me.calSecondsToHMS(record.get('UNIT_MAN_HOUR_OUT') * prodQty)
      );
    } else {
      record.set('TOTAL_MAN_HOUR_IN', record.get('UNIT_MAN_HOUR_IN') * prodQty);
      record.set(
        'TOTAL_MAN_HOUR_IN_STR',
        me.calSecondsToHMS(record.get('UNIT_MAN_HOUR_IN') * prodQty)
      );
    }
  },
  onSet_cboStore_Factory: function () {
    //사업장
    var me = this;

    var store = me.getViewModel().getStore('storeCombo_01');
    store.load({
      params: {
        EMPLOYEE_NO: gUserId,
      },
      callback: function (records, op, success) {
        if (success) {
          if (records.length == 0) {
            return;
          }
        }
      },
    });
  },

  onSelect: function (rowModel, record, index, eOpts) {
    var me = this;

    me.rSelect = index;
    me.rRecord = record;
    // console.log('__onSelect__', index, record);

    me.onSet_Prod();
    me.onView_Work();
  },

  onSelectWork: function (rowModel, record, index, eOpts) {
    var me = this;

    me.onView_EstimatedStock();
  },
  /*-------------------------------------------------------------------------
   * 이벤트명 : onGridEdit()
   * 내용설명 :
   *-------------------------------------------------------------------------*/
  onGridEdit: function (editor, context, eOpts) {
    var me = this;

    switch (context.field) {
      case 'START_WORK_DATE': {
        context.record.set(
          'END_WORK_DATE',
          context.record.get('START_WORK_DATE')
        );

        var grid = me.getView().down('#grid_Work');
        var rowIndex = grid.getStore().indexOf(context.record);

        //첫번째 레코드의 작업일이 입력되었을 경우 나머지 일자 일괄 수정
        if (rowIndex == 0) {
          var store = grid.getStore();
          var record;

          for (var i = 1; i < store.getCount(); i++) {
            record = store.getAt(i);
            record.set(
              'START_WORK_DATE',
              context.record.get('START_WORK_DATE')
            );
            record.set('END_WORK_DATE', context.record.get('START_WORK_DATE'));
          }
        }
        break;
      }
      case 'END_WORK_DATE': {
        if (
          context.record.get('START_WORK_DATE') >
          context.record.get('END_WORK_DATE')
        ) {
          Ext.Msg.alert(replaceLocale('알림'), replaceLocale('작업종료일이 작업시작일보다 빠릅니다!'));
          context.record.set(
            'END_WORK_DATE',
            context.record.get('START_WORK_DATE')
          );
          return;
        }
        break;
      }
      case 'PROD_QTY': {
        //작업지시량 변경시 공수재계산
        me.onProdQtyTimeReset(context.record, context.record.get('PROD_QTY'));
        break;
      }
    }
  },
  /*-------------------------------------------------------------------------
   * 이벤트명 : onRowCopy()
   * 내용설명 : 분할
   *-------------------------------------------------------------------------*/
  onRowCopy: function (grid, rowIndex, colIndex) {
    var me = this;

    grid.getSelectionModel().select(rowIndex);

    var data = grid.getSelectionModel().getSelection()[0];
    var store = grid.getStore();

    var grid_Material = me.getView().down('#grid_Work');
    var sm = grid_Material.getSelectionModel().getSelection()[0].copy(null);

    var nWorkDtQty = data.get('PROD_QTY');

    data.set('PROD_QTY', nWorkDtQty - parseInt(nWorkDtQty / 2));
    sm.set('PROD_QTY', parseInt(nWorkDtQty / 2));
    sm.set('PRODPLAN_DATE', '');
    sm.set('PRODPLAN_SEQ', 0);

    store.insert(rowIndex + 1, sm);
  },
  onView: function () {
    var me = this;

    var grid = me.getView().down('#grid_Order');
    var store = me.getViewModel().getStore('gridStore_Order');

    var store2 = me.getViewModel().getStore('gridStore_Work');
    store2.loadData([]); // 빈 배열로 로드

    store.load({
      params: {
        ORDER_DATE_FROM: Ext.util.Format.date(
          me.getView().down('#df_Search01_FromDate').getValue(),
          'Ymd'
        ),
        ORDER_DATE_TO: Ext.util.Format.date(
          me.getView().down('#df_Search01_ToDate').getValue(),
          'Ymd'
        ),
        DELIVERY_DATE_FROM: me
          .getView()
          .down('#df_Search02_FromDate')
          .getValue()
          ? Ext.util.Format.date(
            me.getView().down('#df_Search02_FromDate').getValue(),
            'Ymd'
          )
          : '',
        DELIVERY_DATE_TO: me.getView().down('#df_Search02_ToDate').getValue()
          ? Ext.util.Format.date(
            me.getView().down('#df_Search02_ToDate').getValue(),
            'Ymd'
          )
          : '',
        ORDER_NO: me.getView().down('#serchOrderNo').getValue(),
        serchCustName: me.getView().down('#serchCustName').getValue(),
        SearchItem: me.getView().down('#SearchItem').getValue(),
        PLANT_CODE: me.getView().down('#cboPlant').getValue()
          ? me.getView().down('#cboPlant').getValue().toString()
          : '',
        ORDER_GUBUN: me.getView().down('#cboOrderGbn2').getValue()
          ? me.getView().down('#cboOrderGbn2').getValue().toString()
          : '',
        PROD_STATUS: me.getView().down('#cboOrderGbn3').getValue()
          ? me.getView().down('#cboOrderGbn3').getValue().toString()
          : '',
        OPMAN_CODE: gUserId,
      },
      callback: function (records, op, success) {
        if (success) {
          if (records.length == 0) {
            return;
          }

          var record = store.findRecord(
            'ORDER_KEY',
            me.rRecord ? me.rRecord.get('ORDER_KEY') : ''
          );
          if (record) {

            me.rSelect = store.indexOf(record);
            grid.getSelectionModel().select(store.indexOf(record));

          } else {
            me.rSelect = 0;
            grid.getSelectionModel().select(0);

          }
        }
      },
    });
  },

  onSet_Prod: function () {
    var me = this;

    if (me.rRecord.get('PRODPLAN_STATUS') == '01') {
      me.getView().down('#nf_PROD_QTY').setReadOnly(false);
    } else {
      me.getView().down('#nf_PROD_QTY').setReadOnly(true);
    }

    me.getView()
      .down('#nf_PROD_QTY')
      .setValue(me.rRecord.get('ORDER_UNIT_QTY'));
  },

  onView_Work: function () {
    var me = this;

    var grid = me.getView().down('#grid_Work');
    var store = me.getViewModel().getStore('gridStore_Work');
    store.load({
      params: {
        FACTORY_CODE: gFactoryCode,
        WORKORDER_CODE: me.rRecord.get('WORKORDER_CODE'),
        ORDER_NO: me.rRecord.get('M_ORDER_NO'),
        ORDER_HISTNO: me.rRecord.get('M_ORDER_HISTNO'),
        ORDER_SEQNO: me.rRecord.get('M_ORDER_SEQNO'),
        OPMAN_CODE: gUserId,
      },
      callback: function (records, op, success) {
        if (success) {
          if (records.length == 0) {
            Ext.Msg.alert(
              replaceLocale('알림'),
              replaceLocale('선택한 제품에 공정유형이 등록되지 않았습니다.<br>따라서 생산계획을 수립할 수 없습니다.<br>생산관리 > 기초정보 > [공정절차등록]화면에서 해당 품목에 공정절차를 등록한 후 계획수립하세요.')
            );
            return;
          }

          me.getView()
            .down('#df_PRODPLAN_DATE')
            .setValue(
              !records[0].get('PRODPLAN_DATE')
                ? getServerDateSync()
                : records[0].get('PRODPLAN_DATE')
            );

          record = store.findRecord(
            'ORDER_KEY',
            me.rRecord ? me.rRecord.get('ORDER_KEY') : ''
          );
          if (record) {
            me.rSelect = store.indexOf(record);
          } else {
            me.rSelect = 0;
          }

          grid.getSelectionModel().select(me.rSelect);
        }
      },
    });
  },

  onView_EstimatedStock: function () {
    var me = this;
    var grid = me.getView().down('#grid_ESTIMATED_STOCK');
    var gridWork = me.getView().down('#grid_Work');
    var workRecord = gridWork.getSelectionModel().getSelection()[0];

    Ext.Ajax.request({
      url: Ext.manifest.api_url + "/com/MA/Cmn/jvInfo_Plan_stock_LIST",
      method: "POST",
      params: {
        FROM_DATE: Ext.Date.format(me.getView().down('#df_ESTIMATED_STOCK_FROM').getValue(), 'Ymd'),
        TO_DATE: Ext.Date.format(me.getView().down('#df_ESTIMATED_STOCK_TO').getValue(), 'Ymd'),
        MATERIAL_CODE: workRecord.get('PROD_ITEM_CODE'),
        PLANT_CODE: gPlantCode
      },
      success: function (response) {
        var result = Ext.decode(response.responseText);
        var rawData = result.data || result.records || [];

        me.buildEstimatedStockGrid(rawData, grid);
      },
      failure: function () {
        Ext.Msg.alert(replaceLocale('알림'), replaceLocale('예상재고 조회 중 오류가 발생했습니다.'));
      }
    });
  },

  buildEstimatedStockGrid: function (rawData, grid) {
    var row1 = {
      COL1: replaceLocale('품목코드'),
      COL2: '',
      COL3: replaceLocale('현재고량(CNT)'),
      COL4: '',
      COL5: replaceLocale('입고예정')
    };

    var row2 = {
      COL1: replaceLocale('품목명'),
      COL2: '',
      COL3: replaceLocale('현재고량(CAB)'),
      COL4: '',
      COL5: replaceLocale('출하예정')
    };

    var row3 = {
      COL1: replaceLocale('규격'),
      COL2: '',
      COL3: replaceLocale('현재고량(EVC)'),
      COL4: '',
      COL5: replaceLocale('예상재고')
    };

    var rows = [row1, row2, row3];

    var columns = [
      {
        text: '',
        dataIndex: 'COL1',
        width: 100,
        renderer: function (v, meta) {
          meta.style = 'background:#fff; font-weight:bold; color:#666;';
          return v || '';
        }
      },
      {
        text: '',
        dataIndex: 'COL2',
        width: 150
      },
      {
        text: '',
        dataIndex: 'COL3',
        width: 120,
        renderer: function (v, meta) {
          meta.style = 'background:#fff; font-weight:bold; color:#666;';
          return v || '';
        }
      },
      {
        text: '',
        dataIndex: 'COL4',
        width: 100,
        align: 'right'
      },
      {
        text: replaceLocale('날짜'),
        dataIndex: 'COL5',
        width: 90,
        align: 'center',
        renderer: function (v) {
          if (v == replaceLocale('입고예정')) {
            return '<span style="color:blue;font-weight:bold;">' + v + '</span>';
          } else if (v == replaceLocale('출하예정')) {
            return '<span style="color:red;font-weight:bold;">' + v + '</span>';
          } else if (v == replaceLocale('예상재고')) {
            return '<span style="font-weight:bold;">' + v + '</span>';
          }

          return v || '';
        }
      }
    ];

    if (!rawData || rawData.length == 0) {
      var store = Ext.create('Ext.data.Store', {
        fields: ['COL1', 'COL2', 'COL3', 'COL4', 'COL5'],
        data: []
      });

      grid.reconfigure(store, columns);
      return;
    }

    var rec = rawData[0];

    row1.COL2 = rec.MATERIAL_CODE || '';
    row2.COL2 = rec.MATERIAL_NAME || '';
    row3.COL2 = rec.MATERIAL_SPEC || '';

    row1.COL4 = Ext.util.Format.number(Number(rec.NOW_QTY1 || 0), '0,000');
    row2.COL4 = Ext.util.Format.number(Number(rec.NOW_QTY2 || 0), '0,000');
    row3.COL4 = Ext.util.Format.number(Number(rec.NOW_QTY3 || 0), '0,000');

    var planDates = [];

    Ext.each(rawData, function (item) {
      var planDate = String(item.PLAN_DATE || '').replace(/[^0-9]/g, '');

      if (planDate == '') {
        return;
      }

      if (Ext.Array.indexOf(planDates, planDate) == -1) {
        planDates.push(planDate);
      }
    });

    planDates.sort();

    Ext.each(planDates, function (planDate, index) {
      var colName = 'COL_DATE_' + index;

      var inputQty = 0;
      var outputQty = 0;
      var stockQty = 0;

      Ext.each(rawData, function (item) {
        var itemDate = String(item.PLAN_DATE || '').replace(/[^0-9]/g, '');

        if (itemDate == planDate) {
          inputQty = inputQty + Number(item.NOT_INPUT_QTY || 0);
          outputQty = outputQty + Number(item.NOT_OUTPUT_QTY || 0);
          stockQty = Number(item.STOCK_QTY || 0);
        }
      });

      row1[colName] = Ext.util.Format.number(inputQty, '0,000');
      row2[colName] = Ext.util.Format.number(outputQty, '0,000');
      row3[colName] = Ext.util.Format.number(stockQty, '0,000');

      columns.push({
        text: planDate.substring(0, 4) + '-' + planDate.substring(4, 6) + '-' + planDate.substring(6, 8),
        dataIndex: colName,
        width: 100,
        align: 'right',
        renderer: function (v, meta, record) {
          var gubun = record.get('COL5');

          if (gubun == replaceLocale('입고예정')) {
            meta.style = 'color:blue;';
          } else if (gubun == replaceLocale('출하예정')) {
            meta.style = 'color:red;';
          } else if (gubun == replaceLocale('예상재고')) {
            meta.style = 'font-weight:bold;';
          }

          return v || '0';
        }
      });
    });

    var fields = [];

    for (var i = 0; i < columns.length; i++) {
      fields.push(columns[i].dataIndex);
    }

    var store = Ext.create('Ext.data.Store', {
      fields: fields,
      data: rows
    });

    grid.reconfigure(store, columns);
  },

  onExcel: function (btn) {
    var me = this;

    var grid = me.getView().down('#grid_Order');
    var store = grid.getStore();

    if (store.getCount() > 0) {
      grid.saveDocumentAs({
        type: 'xlsx',
        title: replaceLocale('수주현황 리스트'),
        fileName: '수주현황 리스트.xlsx',
        includeSummary: true,
      });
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
      case 'btn_Apply3': {
        me.onBtn_Menu_Click(btn); // 반입일 적용
        break;
      }
      case 'btn_Apply4': {
        me.onBtn_Menu_Click(btn); // 반입일 적용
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
      case 'btn_Move_WSA311': {
        me.onBtn_Move_Order(btn); // 수주등록으로 이동
        break;
      }
      case 'btn_ProdCancel': {
        me.onBtn_ProdCancel(btn, '3'); // 수주등록으로 이동
        break;
      }
      case 'btn_ProdCancelDelete': {
        me.onBtn_ProdCancel(btn, '0'); // 수주등록으로 이동
        break;
      }
      case 'btn_Select_EstimatedStock': {
        me.onView_EstimatedStock();
        break;
      }
    }
  },
  onBtn_ProdCancel: function (btn, tExeGbn) {
    var me = this;

    if (!me.rRecord) {
      Ext.Msg.alert(replaceLocale('알림'), replaceLocale('선택된 계획건이 없습니다!'));
      return;
    }

    if (me.rRecord.get('PRODPLAN_STATUS') == '03' && tExeGbn == '3') {
      Ext.Msg.alert(replaceLocale('알림'), replaceLocale('이미 취소된 건입니다.!'));

      return;
    }

    if (me.rRecord.get('PRODPLAN_STATUS') != '03' && tExeGbn == '0') {
      Ext.Msg.alert(replaceLocale('알림'), replaceLocale('취소된 건이 아닙니다!'));

      return;
    }

    var sendData = {
      FACTORY_CODE: me.rRecord.get('FACTORY_CODE'),
      ORDER_NO: me.rRecord.get('ORDER_NO'),
      ORDER_HISTNO: me.rRecord.get('ORDER_HISTNO'),
      ORDER_SEQNO: me.rRecord.get('ORDER_SEQNO'),
      CANCEL_FLAG: tExeGbn,
      OPMAN_CODE: gUserId,
      IRU: 'IU',
    };
    Ext.Ajax.request({
      url: Ext.manifest.api_url + '/com/PR/WPR300/jvWPR302_03_IUD',
      method: 'POST',
      async: false,
      params: {
        data: Ext.util.JSON.encode(sendData),
      },
      success: function (response) {
        me.onView();
        if (tExeGbn == '0') {
          Ext.Msg.alert(
            replaceLocale('알림'),
            replaceLocale('취소처리를 삭제하였습니다!')
          );
        } else {
          Ext.Msg.alert(
            replaceLocale('알림'),
            replaceLocale('취소처리하였습니다!')
          );
        }
      },
      failure: function () {
        Ext.Msg.alert(
          replaceLocale('알림'),
          replaceLocale('잠시 네트워크에 장애가 발생하고 있습니다.') +
          '<br><br>' +
          replaceLocale('계속 문제가 발생할 경우 관리자에게 문의하세요.')
        );
      },
    });
  },
  onBtn_Move_Order: function (btn) {
    var me = this;

    if (!me.rRecord) {
      Ext.Msg.alert(replaceLocale('알림'), replaceLocale('수주내역을 선택하세요.'));
      return;
    }

    if (me.rRecord.get('SALE_OVERSEA_FLAG') == '0') {
      me.onBtn_Move_WSA311(btn);
    } else {
      me.onBtn_Move_WSA312(btn);
    }
  },
  onBtn_Move_WSA311: function (btn) {
    var me = this;

    if (!me.rRecord) {
      Ext.Msg.alert(replaceLocale('알림'), replaceLocale('수주내역을 선택하세요.'));
      return;
    }

    var tabPanel = Ext.getCmp('ContentPanel');

    var tree = Ext.ComponentQuery.query('Tree')[0];
    var store = tree.getStore();

    var childNode = store.findRecord('viewType', 'WSA311_VW');
    if (!childNode) {
      var xtype = onCreateTap('WSA311_VW', replaceLocale('수주 등록'));
      tabPanel
        .getActiveTab()
        .getController()
        .onView2(me.rRecord.get('M_ORDER_NO'));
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
        .onView2(me.rRecord.get('M_ORDER_NO'));
    });
  },
  onBtn_Move_WSA312: function (btn) {
    var me = this;

    if (!me.rRecord) {
      Ext.Msg.alert(replaceLocale('알림'), replaceLocale('수주내역을 선택하세요.'));
      return;
    }

    var tabPanel = Ext.getCmp('ContentPanel');
    // onCreateTap('WSA312_VW', ' Order 등록');
    // tabPanel.getActiveTab().getController().onView2(me.rSelectRecord.get('ORDER_NO'));

    var tree = Ext.ComponentQuery.query('Tree')[0];
    var store = tree.getStore();

    var childNode = store.findRecord('viewType', 'WSA312_VW');
    if (!childNode) {
      var xtype = onCreateTap('WSA312_VW', replaceLocale(' Order 등록'));
      tabPanel
        .getActiveTab()
        .getController()
        .onView2(me.rRecord.get('ORDER_NO'));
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
        .onView2(me.rRecord.get('ORDER_NO'));
    });
  },
  onBtn_Menu_Click: function (menu) {
    var me = this;

    var btn = menu.up('button');

    if (btn.itemId == 'btn_SearchDate01' || btn.itemId == 'btn_SearchDate04') {
      me.onSet_BtnText(btn, replaceLocale('수주일'), menu);
    } else if (btn.itemId == 'btn_SearchDate02') {
      me.onSet_BtnText(btn, replaceLocale('납기일'), menu);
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

    var search1 = me.getView().down('#serchCustName').getValue(),
      search2 = me.getView().down('#SearchItem').getValue(),
      search3 = me.getView().down('#serchOrderNo').getValue();

    if (search1 || search2 || search3) {
      btn.up('button').setText(replaceLocale('검색어 설정됨'));
    } else {
      btn.up('button').setText(replaceLocale('검색어'));
    }

    var menu = btn.up('toolbar').ownerCt;
    menu.hide();

    me.onView();
  },

  onReset_SearchField: function (btn) {
    var me = this;

    btn.up('button').setText(replaceLocale('검색어'));

    me.getView().down('#serchCustName').setValue('');
    me.getView().down('#SearchItem').setValue('');
    me.getView().down('#serchOrderNo').setValue('');
  },

  onView_OptionField: function (btn) {
    var me = this;

    var opt1 = me.getView().down('#cboPlant').getValue(),
      opt3 = me.getView().down('#cboOrderGbn2').getValue();

    if (opt1 || opt3) {
      btn.up('button').setText(replaceLocale('선택사항 설정됨'));
    } else {
      btn.up('button').setText(replaceLocale('선택사항'));
    }

    var menu = btn.up('toolbar').ownerCt;
    menu.hide();

    me.onView();
  },

  onReset_OptionField: function (btn) {
    var me = this;

    btn.up('button').setText(replaceLocale('선택사항'));

    me.getView().down('#cboPlant').setValue(['001', '002', '003']);
    me.getView().down('#cboOrderGbn2').setValue(['1', '2', '3']);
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

  onFocusLeave: function (field) {
    var me = this;

    var grid = field.up('grid');
    var store = grid.getStore();

    store.each(function (record) {
      record.set('WORK_QTY', field.getValue());
    });
  },

  onReg: function () {
    var me = this;
    var DataCnt1 = 0;
    var DataCnt2 = 0;
    /*        if (me.rRecord.get('PRODPLAN_STATUS') == '02') {
            Ext.Msg.alert('알림', '이미 생산실적이 등록되어 수정할 수 없습니다.');
            return;
        }*/


    if (!me.rRecord.get('BOM_FLAG') || me.rRecord.get('BOM_FLAG') == false) {
      Ext.Msg.alert(
        replaceLocale('알림'),
        replaceLocale('선택한 제품에 표준BOM이 설정되지 않았습니다.<br>따라서 생산계획을 수립할 수 없습니다.<br>기준정보 > 표준BOM관리 > [표준BOM 등록]화면에서 표준BOM을 설정한 후 계획수립하세요.')
      );
      return;
    }

    var grid = me.getView().down('#grid_Work');
    var store = grid.getStore();

    var modifiedRecords = store.getModifiedRecords(); //수정여부 확인
    var removedRecords = store.getRemovedRecords(); //삭제여부 확인
    if (modifiedRecords.length == 0 && removedRecords.length == 0) {
      Ext.Msg.alert(replaceLocale('알림'), replaceLocale('변경된 내역이 없습니다.'));
      return;
    }

    for (var i = 0; i < store.getCount(); i++) {
      var rec = store.getAt(i);

      if (rec.get('PROD_QTY') == 0 || rec.get('PROD_QTY') == '') {
        onCellEditFocus2(i, 'PROD_QTY', grid);
        return;
      }

      if (rec.get('START_WORK_DATE')) {
        DataCnt1++;
      }

      if (rec.get('END_WORK_DATE')) {
        DataCnt2++;
      }

      //if (rec.dirty) {
      rec.set('FACTORY_CODE', gFactoryCode);
      /*         rec.set('PRODPLAN_DATE', '');
                rec.set('PRODPLAN_SEQ', 0);*/
      rec.set('EMPLOYEE_NO', gUserId);
      rec.set('IUD', !rec.get('IUD') ? 'IU' : rec.get('IUD'));
      //}
    }

    if (DataCnt1 == 0 || DataCnt2 == 0) {
      Ext.Msg.alert(
        replaceLocale('알림'),
        replaceLocale('작업시작일과 작업종료일이 하나의 공정은 등록되어야합니다!!.')
      );
      return;
    }

    store.sync({
      success: function () {
        showToast(replaceLocale('알림'), replaceLocale('저장 하였습니다.'));
        me.onView();
      },
      callback: function () { },
    });
  },

  onDelete: function () {
    var me = this;

    if (me.rRecord.get('PRODPLAN_STATUS') == '01') {
      Ext.Msg.alert(replaceLocale('알림'), replaceLocale('생산계획이 수립되지 않았습니다.'));
      return;
    }

    if (me.rRecord.get('REQ_FLAG') == '1') {
      Ext.Msg.alert(
        replaceLocale('알림'),
        replaceLocale('선택한 생산계획은 이미 자재출고가 요청된 상태입니다.')
      );
      return;
    }

    if (me.rRecord.get('PROD_FLAG') == '1') {
      Ext.Msg.alert(
        replaceLocale('알림'),
        replaceLocale('선택한 생산계획은 이미 생산실적이 등록된 상태입니다.')
      );
      return;
    }

    var grid = me.getView().down('#grid_Work');
    var store = grid.getStore();

    Ext.MessageBox.show({
      title: replaceLocale('알림'),
      msg: replaceLocale('선택건 생산계획을 삭제할까요?'),
      buttons: Ext.Msg.YESNO,
      icon: Ext.MessageBox.WARNING,
      buttonText: {
        yes: replaceLocale('예(Y)'),
        no: replaceLocale('아니요(N)'),
      },
      fn: function (btn) {
        if (btn == 'yes') {
          for (var i = 0; i < store.getCount(); i++) {
            var rec = store.getAt(i);

            rec.set('EMPLOYEE_NO', gUserId);
            rec.set('IUD', 'D');
          }

          store.sync({
            success: function () {
              showToast(replaceLocale('알림'), replaceLocale('삭제 하였습니다.'));
              me.onView();
            },
            callback: function () { },
          });
        }
      },
    });

    // var isThere = false;
    // var sCnt = 0;
    // for (var i=0; i<store.getCount(); i++) {
    // 	var rec = store.getAt(i);

    // 	if (rec.get('DELETE')) {
    // 		sCnt += 1;
    // 		isThere = true;
    // 	}
    // }

    // if (!isThere) {
    // 	Ext.Msg.alert('알림', '삭제 대상을 선택하세요.');
    // 	return;
    // }

    // Ext.MessageBox.show({
    // 	title:'알림',
    // 	msg: '선택한 ' + sCnt + '건의 공정계획을 삭제할까요?',
    // 	buttons: Ext.Msg.YESNO,
    // 	icon: Ext.MessageBox.WARNING,
    // 	buttonText:{
    // 		yes: '예(Y)',
    // 		no: '아니요(N)'
    // 	},
    // 	fn: function(btn){
    // 		if (btn == 'yes') {
    // 			for (var i=0; i<store.getCount(); i++) {
    // 				var rec = store.getAt(i);

    // 				if (rec.get('DELETE')) {
    // 					rec.set('EMPLOYEE_NO', gUserId);
    // 					rec.set('IUD', 'D');
    // 				}
    // 			}

    // 			store.sync({
    // 				success: function() {
    // 					showToast('알림', '삭제 하였습니다.');
    // 					me.onView();
    // 				},
    // 				callback: function() {
    // 				}
    // 			});
    // 		}
    // 	}
    // });
  },
  onView_PlanStock: function (grid, rowIndex, colIndex) {
    var me = this;
    var win;

    grid.getSelectionModel().select(rowIndex);
    data = grid.getSelectionModel().getSelection()[0];

    var rec = Ext.create(data.self, {
      MATERIAL_CODE: data.get('PROD_ITEM_CODE'),
      MATERIAL_NAME: data.get('PROD_ITEM_NAME'),
      MATERIAL_SPEC: data.get('PROD_ITEM_SPEC'),
    });

    if (!win) {
      win = Ext.create('iPlusERP.view.MA.common.InfoPlanStock');
      win.getController().pCtrl = me;
      win.getController().pRecord = rec;
    }
    win.show();
  },
  // 생산 CAPA 버튼 (win)
  onOpenWindowCAPA: function (btn) {
    var me = this;

    var win = Ext.create('iPlusERP.view.SA.WSA320.WSA321_WIN01_VW');
    win.show();
  },
});
