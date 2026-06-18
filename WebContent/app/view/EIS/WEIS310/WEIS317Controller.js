/***************************************************************************
 * 프로그램명 : 산관리>생산실적관리>수불예측현황
 * 파  일  명 : WEIS611_CT.js
 * 작  성  자 : 김영식
 * 작  성  일 : 2019.06.15
 * 수정이력
 *    1.
 ***************************************************************************/

/*=========================================================================
 * 주요 이벤트
 *-------------------------------------------------------------------------
 *	1) onView()
 *		- 조회버튼 클릭
 *	2) onReg()
 *		- 입력 또는 수정된 작업실 데이터 저장
 *=========================================================================*/

Ext.define('iPlusERP.controller.EIS.WEIS310.WEIS317Controller', {
  extend: 'Ext.app.ViewController',
  alias: 'controller.WEIS317',
  rSelect: 0,
  init: function () {
    this.control({
      WEIS317: {
        //					show : this.onViewShow
      },
      'WEIS317 grid': {
        celldblclick: this.onCellClick,
      },
      'WEIS317 button': {
        click: this.onClick_Btn,
      },
    });
    this.onSetCombo_FactoryCode(); // 사업장 콤보
  },

  /*사업장 콤보세팅*/
  onSetCombo_FactoryCode: function () {
    var me = this;

    var store = this.getViewModel().getStore('cboStore_FactoryInfo');
    store.load({
      params: {
        EMPLOYEE_NO: '',
      },
      callback: function (records, op, success) {
        if (success) {
          me.getView().down('#cbo_FactoryInfo').setValue(gFactoryCode);
        }
      },
    });
  },
  onViewShow: function () {},
  /*조회*/
  onView: function () {
    var me = this;

    me.onView_01();
    me.onView_02();
  },

  onView_01: function () {
    var me = this;

    var grid = me.getView().down('#grid_01');
    var store = me.getViewModel().getStore('store_01');

    var factory = me.getView().down('#cbo_FactoryInfo').getValue()
      ? me.getView().down('#cbo_FactoryInfo').getValue()
      : '';
    var nYear = Ext.util.Format.date(
      me.getView().down('#df_G_YEAR').getValue(),
      'Ym'
    );
    //		var nMonth1			= me.getView().down('#cbo_FactoryInfo').getValue() ? me.getView().down('#cbo_Session1').getValue() : '';
    //		var nMonth2			= me.getView().down('#cbo_FactoryInfo').getValue() ? me.getView().down('#cbo_Session2').getValue() : '';
    //		var nUnitGbn		= me.getView().down('#cbo_UnitGbn').getValue() ? me.getView().down('#cbo_UnitGbn').getValue() : '';

    grid.store.sorters.clear();
    store.load({
      params: {
        FACTORY_CODE: gFactoryCode,
        SEARCH_YEAR: nYear,
        OPMAN_CODE: gUserId,
      },
      callback: function (records, op, success) {
        if (success) {
        }
      },
    });
  },

  onView_02: function () {
    var me = this;

    var grid = me.getView().down('#grid_02');
    var store = me.getViewModel().getStore('store_02');

    var factory = me.getView().down('#cbo_FactoryInfo').getValue()
      ? me.getView().down('#cbo_FactoryInfo').getValue()
      : '';
    var nYear = Ext.util.Format.date(
      me.getView().down('#df_G_YEAR').getValue(),
      'Ym'
    );
    //		var nMonth1			= me.getView().down('#cbo_FactoryInfo').getValue() ? me.getView().down('#cbo_Session1').getValue() : '';
    //		var nMonth2			= me.getView().down('#cbo_FactoryInfo').getValue() ? me.getView().down('#cbo_Session2').getValue() : '';
    //		var nUnitGbn		= me.getView().down('#cbo_UnitGbn').getValue() ? me.getView().down('#cbo_UnitGbn').getValue() : '';

    grid.store.sorters.clear();
    store.load({
      params: {
        FACTORY_CODE: gFactoryCode,
        SEARCH_YEAR: nYear,
        OPMAN_CODE: gUserId,
      },
      callback: function (records, op, success) {
        if (success) {
        }
      },
    });
  },
  onClick_Btn: function (btn) {
    var me = this;

    switch (btn.itemId) {
      case 'btn_ArrowLeft': {
        me.onArrowLeft(btn);
        break;
      }
      case 'btn_ArrowRight': {
        me.onArrowRight(btn);
        break;
      }
    }
  },
  onArrowLeft: function (btn) {
    var me = this;

    me.onSet_WorkDT_DATE(btn, 'l');
  },

  onArrowRight: function (btn) {
    var me = this;

    me.onSet_WorkDT_DATE(btn, 'r');
  },
  /*-----------------------------------------------------------------------
   * 이벤트명 : onSet_WorkDT_DATE()
   * 내용설명 :
   *-------------------------------------------------------------------------*/
  onSet_WorkDT_DATE: function (btn, inr) {
    var me = this;

    switch (btn.itemId) {
      case 'btn_ArrowLeft':
      case 'btn_ArrowRight': {
        var WORKDT_DATE = me.getView().down('#df_G_YEAR').getValue();

        if (inr == 'l') {
          WORKDT_DATE.setMonth(WORKDT_DATE.getMonth() - 1);
        } else if (inr == 'r') {
          WORKDT_DATE.setMonth(WORKDT_DATE.getMonth() + 1);
        }
        me.getView().down('#df_G_YEAR').setValue(WORKDT_DATE);
        me.onView();
        break;
      }
    }
  },

  onExcel: function () {
    var me = this;

    var grid = me.getView().down('grid');
    var store = grid.getStore();

    if (store.getCount() > 0) {
      grid.saveDocumentAs({
        type: 'xlsx',
        title: '제품수불예측현황',
        fileName: '제품수불예측현황.xlsx',
        includeSummary: true,
      });
    }
  },

  onCellClick: function (view, td, cellIndex, record, tr, rowIndex, e, eOpts) {
    var me = this;
    var column = view.getHeaderAtIndex(cellIndex);
    var dataIndex = column.dataIndex;
    var last = dataIndex.split('_').pop().toLowerCase();

    var codeMap = {
      total: '001,002,003',
      cnt: '001',
      cab: '002',
      ev: '003',
    };

    var plantCode = codeMap[last] || '';

    var gbn = record.get('GBN');
    var nYear = Ext.util.Format.date(
      me.getView().down('#df_G_YEAR').getValue(),
      'Ym'
    );

    const moveMap = {
      '매출': me.onMove_WSA329,
      '제조인건비': function () {
        me.onOpen_TES902_Window('81', nYear);
      },
      '제조경비': me.onMove_FrmEA114,
      '제조반고정비': function () {
        me.onOpen_TES902_Window('71', nYear);
      },
      '판관비(경비)': me.onMove_FrmEA114,
      '판관반고정비': function () {
        me.onOpen_TES902_Window('72', nYear);
      },
      '판관비(인건비)': function () {
        me.onOpen_TES902_Window('82', nYear);
      },
      '영업외 수익': function () {
        me.onOpen_TES902_Window('91', nYear);
      },
      '영업외 비용': function () {
        me.onOpen_TES902_Window('92', nYear);
      },
    };

    // 1 우선 처리 (표준 = 실행)
    if (moveMap[gbn]) {
      moveMap[gbn].call(me, plantCode, nYear, gbn);
      return;
    }

    // 2 _ 없는 컬럼은 무시
    if (!dataIndex || !dataIndex.includes('_')) return;

    // 3 STD / REAL 구분
    const first = dataIndex.split('_')[0].toUpperCase();

    if (first === 'STD') {
      if (['자재비', '조립비', '검사포장'].includes(gbn)) {
        me.onMove_WSA522(plantCode, nYear, gbn);
      }
    } else if (first === 'REAL') {
      if (gbn === '자재비') {
        me.onMove_WMA365(plantCode, nYear);
      }

      if (gbn === '조립비') {
        me.onMove_WPR512(plantCode, nYear);
      }

      if (gbn === '검사포장') {
        me.onMove_WPR209(plantCode, nYear);
      }
    }
  },

  // 매출 (업체별 출고현황)
  onMove_WSA329: function (plantCode, nYear) {
    var me = this;

    var tabPanel = Ext.getCmp('ContentPanel');

    var tree = Ext.ComponentQuery.query('Tree')[0];
    var store = tree.getStore();

    var childNode = store.findRecord('viewType', 'WSA329');
    if (!childNode) {
      onCreateTap('WSA329', '표준원가-매출');
      tabPanel.getActiveTab().getController().onView2(plantCode, nYear);
      return;
    }

    var parentNode = store.findRecord('id', childNode.get('MOCODE'));
    parentNode.expand(false, function (aoChildren) {
      tree.getSelectionModel().select(childNode);
      iPlusERP
        .getApplication()
        .getController('Root')
        .onCallTreeDoublClick(childNode);
      tabPanel.getActiveTab().getController().onView2(plantCode, nYear);
    });
  },
  // 표준 자재비, 조립비, 검사포장 (제품 출고현황)
  onMove_WSA522: function (plantCode, nYear, GBN) {
    var me = this;

    var tabPanel = Ext.getCmp('ContentPanel');

    var tree = Ext.ComponentQuery.query('Tree')[0];
    var store = tree.getStore();

    var childNode = store.findRecord('viewType', 'WSA522_VW');
    if (!childNode) {
      onCreateTap('WSA522_VW', '표준원가-' + GBN);
      tabPanel.getActiveTab().getController().onView2(plantCode, nYear);
      return;
    }

    var parentNode = store.findRecord('id', childNode.get('MOCODE'));
    parentNode.expand(false, function (aoChildren) {
      tree.getSelectionModel().select(childNode);
      iPlusERP
        .getApplication()
        .getController('Root')
        .onCallTreeDoublClick(childNode);
      tabPanel.getActiveTab().getController().onView2(plantCode, nYear);
    });
  },
  // 실행 자재비, (월별 매입집계)  todo onView2 -> onView 사업장 세팅 확인 필요
  onMove_WMA365: function (plantCode, nYear) {
    var me = this;

    var tabPanel = Ext.getCmp('ContentPanel');

    var tree = Ext.ComponentQuery.query('Tree')[0];
    var store = tree.getStore();

    var childNode = store.findRecord('viewType', 'WMA365');
    if (!childNode) {
      onCreateTap('WMA365', '실행원가-자재비');
      tabPanel.getActiveTab().getController().onView2(plantCode, nYear);
      return;
    }

    var parentNode = store.findRecord('id', childNode.get('MOCODE'));
    parentNode.expand(false, function (aoChildren) {
      tree.getSelectionModel().select(childNode);
      iPlusERP
        .getApplication()
        .getController('Root')
        .onCallTreeDoublClick(childNode);
      tabPanel.getActiveTab().getController().onView2(plantCode, nYear);
    });
  },
  // 실행 내부제조비
  onMove_WPR512: function (plantCode, nYear) {
    var me = this;

    var tabPanel = Ext.getCmp('ContentPanel');

    var tree = Ext.ComponentQuery.query('Tree')[0];
    var store = tree.getStore();

    var childNode = store.findRecord('viewType', 'WPR512');
    if (!childNode) {
      onCreateTap('WPR512', '실행원가-내부제조비');
      tabPanel.getActiveTab().getController().onView2(plantCode, nYear);
      return;
    }

    var parentNode = store.findRecord('id', childNode.get('MOCODE'));
    parentNode.expand(false, function (aoChildren) {
      tree.getSelectionModel().select(childNode);
      iPlusERP
        .getApplication()
        .getController('Root')
        .onCallTreeDoublClick(childNode);
      tabPanel.getActiveTab().getController().onView2(plantCode, nYear);
    });
  },
  // 실행 외주제조비 (외주진행집계)
  onMove_WPR209: function (plantCode, nYear) {
    var me = this;

    var tabPanel = Ext.getCmp('ContentPanel');

    var tree = Ext.ComponentQuery.query('Tree')[0];
    var store = tree.getStore();

    var childNode = store.findRecord('viewType', 'WPR209');
    if (!childNode) {
      onCreateTap('WPR209', '실행원가-외주제조비');
      tabPanel.getActiveTab().getController().onView2(plantCode, nYear);
      return;
    }

    var parentNode = store.findRecord('id', childNode.get('MOCODE'));
    parentNode.expand(false, function (aoChildren) {
      tree.getSelectionModel().select(childNode);
      iPlusERP
        .getApplication()
        .getController('Root')
        .onCallTreeDoublClick(childNode);
      tabPanel.getActiveTab().getController().onView2(plantCode, nYear);
    });
  },
  // 판관비, 제조인건비+경비
  onMove_FrmEA114: function (plantCode, nYear, GBN) {
    var me = this;

    var actCodeMap = {
      '제조인건비': 'JEJOI',
      '제조경비': 'JEJOG',
      '제조반고정비':'JEJOB',
      '판관비(인건비)': 'PANI',
      '판관비(경비)': 'PANG',
      '판관반고정비': 'PANB',
    };

    var actCode = actCodeMap[GBN] || '';

    var tabPanel = Ext.getCmp('ContentPanel');

    var tree = Ext.ComponentQuery.query('Tree')[0];
    var store = tree.getStore();

    var childNode = store.findRecord('viewType', 'WAC411');
    if (!childNode) {
      onCreateTap('WAC411', GBN);
      tabPanel
        .getActiveTab()
        .getController()
        .onView2(plantCode, nYear, actCode);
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
        .onView2(plantCode, nYear, actCode);
    });
  },

  // 영업외 수익/비용 팝업
  onOpen_TES902_Window: function (actGbn, nYear) {
    var me = this;

    // actGbn: '91' = 영업외 수익, '92' = 영업외 비용, '81' = 제조인건비, '82' = 판관인건비
    const titleMap = {
      '71': '제조반고정비',
      '72': '판관반고정비',
      '81': '제조인건비',
      '82': '판관비(인건비)',
      '91': '영업외 수익',
      '92': '영업외 비용',
    };

    const title = titleMap[actGbn] || '';

    var me = this;

    // nYear에서 년월 분리 (예: 202601 -> 2026년 01월)
    var year = nYear.substring(0, 4);
    var month = nYear.substring(4, 6);
    var baseDate = new Date(parseInt(year, 10), parseInt(month, 10) - 1, 1);

    // 그리드 Store 생성 - 영업외 수익/비용 2줄
    var gridStore = Ext.create('Ext.data.Store', {
      proxy: {
        type: 'ajax',
        url: Ext.manifest.api_url + '/com/EIS/WEIS310/jvWEIS317_03_LIST',
        reader: { type: 'json', rootProperty: 'data' },
      },
      fields: [
        'ACT_GBN',
        'GBN_NAME',
        { name: 'ACT_AMOUNT', type: 'number' },
        { name: 'PLANT_CNT', type: 'number' },
        { name: 'PLANT_CAB', type: 'number' },
        { name: 'PLANT_EVC', type: 'number' },
      ],
      data: [
        {
          ACT_GBN: '71',
          GBN_NAME: '제조반고정비',
          ACT_AMOUNT: 0,
          PLANT_CNT: 0,
          PLANT_CAB: 0,
          PLANT_EVC: 0,
        },
        {
          ACT_GBN: '72',
          GBN_NAME: '판관반고정비',
          ACT_AMOUNT: 0,
          PLANT_CNT: 0,
          PLANT_CAB: 0,
          PLANT_EVC: 0,
        },
        {
          ACT_GBN: '81',
          GBN_NAME: '제조인건비',
          ACT_AMOUNT: 0,
          PLANT_CNT: 0,
          PLANT_CAB: 0,
          PLANT_EVC: 0,
        },
        {
          ACT_GBN: '82',
          GBN_NAME: '판관비(인건비)',
          ACT_AMOUNT: 0,
          PLANT_CNT: 0,
          PLANT_CAB: 0,
          PLANT_EVC: 0,
        },
        {
          ACT_GBN: '91',
          GBN_NAME: '영업외 수익',
          ACT_AMOUNT: 0,
          PLANT_CNT: 0,
          PLANT_CAB: 0,
          PLANT_EVC: 0,
        },
        {
          ACT_GBN: '92',
          GBN_NAME: '영업외 비용',
          ACT_AMOUNT: 0,
          PLANT_CNT: 0,
          PLANT_CAB: 0,
          PLANT_EVC: 0,
        },
      ],
    });

    var win = Ext.create('Ext.window.Window', {
      title: '영업외 수익/비용 입력',
      width: 700,
      height: 300,
      modal: true,
      layout: 'fit',
      bodyPadding: 10,
      items: [
        {
          xtype: 'container',
          layout: { type: 'vbox', align: 'stretch' },
          items: [
            {
              xtype: 'fieldcontainer',
              fieldLabel: '년월',
              width: 265,
              margin: '0 0 10 0',
              layout: { type: 'hbox' },
              items: [
                {
                  xtype: 'button',
                  itemId: 'btn_TES902_ArrowLeft',
                  iconCls: 'x-fa fa-angle-left',
                  handler: function (btn) {
                    var win = btn.up('window');
                    var df = win.down('#df_TES902_YM');
                    var dt = df.getValue() || baseDate;
                    df.setValue(Ext.Date.add(dt, Ext.Date.MONTH, -1));
                    var ym = me.onGet_TES902_YearMonth(win);
                    me.onLoad_TES902_Data(win, ym.year, ym.month);
                  },
                },
                {
                  xtype: 'datefield',
                  itemId: 'df_TES902_YM',
                  name: 'PLAN_YM',
                  fieldStyle: 'text-align:center;',
                  format: 'Y-m',
                  width: 105,
                  margin: '0 1 0 1',
                  value: baseDate,
                  editable: false,
                  readOnly: true,
                },
                {
                  xtype: 'button',
                  itemId: 'btn_TES902_ArrowRight',
                  iconCls: 'x-fa fa-angle-right',
                  handler: function (btn) {
                    var win = btn.up('window');
                    var df = win.down('#df_TES902_YM');
                    var dt = df.getValue() || baseDate;
                    df.setValue(Ext.Date.add(dt, Ext.Date.MONTH, 1));
                    var ym = me.onGet_TES902_YearMonth(win);
                    me.onLoad_TES902_Data(win, ym.year, ym.month);
                  },
                },
              ],
            },
            {
              xtype: 'grid',
              itemId: 'gridTES902',
              flex: 1,
              store: gridStore,
              columns: [
                {
                  text: '구분',
                  dataIndex: 'GBN_NAME',
                  width: 120,
                  align: 'center',
                  sortable: false,
                  menuDisabled: true,
                },
                {
                  text: '총액',
                  dataIndex: 'ACT_AMOUNT',
                  width: 140,
                  align: 'right',
                  sortable: false,
                  menuDisabled: true,
                  editor: false,
                  renderer: function (value, meta) {
                    return (
                      '<b>' +
                      Ext.util.Format.number(value || 0, '0,000.00') +
                      '</b>'
                    );
                  },
                },
                {
                  text: 'CNT',
                  dataIndex: 'PLANT_CNT',
                  flex: 1,
                  align: 'right',
                  cls: 'editColumnCls',
                  editor: {
                    xtype: 'numberfield',
                    allowDecimals: true,
                    decimalPrecision: 2,
                    hideTrigger: true,
                    keyNavEnabled: false,
                    mouseWheelEnabled: false,
                  },
                  renderer: function (value) {
                    return Ext.util.Format.number(value || 0, '0,000.00');
                  },
                },
                {
                  text: 'EVC',
                  dataIndex: 'PLANT_EVC',
                  flex: 1,
                  align: 'right',
                  cls: 'editColumnCls',
                  editor: {
                    xtype: 'numberfield',
                    allowDecimals: true,
                    decimalPrecision: 2,
                    hideTrigger: true,
                    keyNavEnabled: false,
                    mouseWheelEnabled: false,
                  },
                  renderer: function (value) {
                    return Ext.util.Format.number(value || 0, '0,000.00');
                  },
                },
                {
                  text: 'CAB',
                  dataIndex: 'PLANT_CAB',
                  flex: 1,
                  align: 'right',
                  cls: 'editColumnCls',
                  editor: {
                    xtype: 'numberfield',
                    allowDecimals: true,
                    decimalPrecision: 2,
                    hideTrigger: true,
                    keyNavEnabled: false,
                    mouseWheelEnabled: false,
                  },
                  renderer: function (value) {
                    return Ext.util.Format.number(value || 0, '0,000.00');
                  },
                },
              ],
              selModel: { type: 'cellmodel' },
              plugins: [
                {
                  ptype: 'cellediting',
                  clicksToEdit: 1,
                  listeners: {
                    edit: function (editor, context) {
                      me.onCalculate_TES902_Amount(context.record);
                    },
                  },
                },
              ],
              viewConfig: { stripeRows: true, markDirty: false },
            },
          ],
        },
      ],
      buttons: [
        {
          text: '저장',
          handler: function () {
            var ym = me.onGet_TES902_YearMonth(win);
            me.onSave_TES902(win, ym.year, ym.month);
          },
        },
        {
          text: '닫기',
          ui: 'btnCls_other5',
          handler: function () {
            win.close();
          },
        },
      ],
    });

    win.show();
    var ym = me.onGet_TES902_YearMonth(win);
    me.onLoad_TES902_Data(win, ym.year, ym.month);
  },

  // TES902 팝업 년월 조회
  onGet_TES902_YearMonth: function (win) {
    var df = win.down('#df_TES902_YM');
    var dt = df ? df.getValue() : null;
    if (!dt) {
      return { year: '', month: '' };
    }
    return {
      year: Ext.Date.format(dt, 'Y'),
      month: Ext.Date.format(dt, 'm'),
    };
  },

  // TES902 데이터 조회
  onLoad_TES902_Data: function (win, year, month) {
    var grid = win.down('#gridTES902');
    var store = grid.getStore();

    store.load({
      params: { ACT_GBN: '71,72,81,82,91,92', IYEAR: year, IMONTH: month },
      callback: function (records, op, success) {
        if (success && records.length == 0) {
          store.add(
              {
                ACT_GBN: '71',
                GBN_NAME: '제조반고정비',
                ACT_AMOUNT: 0,
                PLANT_CNT: 0,
                PLANT_CAB: 0,
                PLANT_EVC: 0,
              },
              {
                ACT_GBN: '72',
                GBN_NAME: '판관반고정비',
                ACT_AMOUNT: 0,
                PLANT_CNT: 0,
                PLANT_CAB: 0,
                PLANT_EVC: 0,
              },
            {
              ACT_GBN: '81',
              GBN_NAME: '제조인건비',
              ACT_AMOUNT: 0,
              PLANT_CNT: 0,
              PLANT_CAB: 0,
              PLANT_EVC: 0,
            },
            {
              ACT_GBN: '82',
              GBN_NAME: '판관비(인건비)',
              ACT_AMOUNT: 0,
              PLANT_CNT: 0,
              PLANT_CAB: 0,
              PLANT_EVC: 0,
            },
            {
              ACT_GBN: '91',
              GBN_NAME: '영업외 수익',
              ACT_AMOUNT: 0,
              PLANT_CNT: 0,
              PLANT_CAB: 0,
              PLANT_EVC: 0,
            },
            {
              ACT_GBN: '92',
              GBN_NAME: '영업외 비용',
              ACT_AMOUNT: 0,
              PLANT_CNT: 0,
              PLANT_CAB: 0,
              PLANT_EVC: 0,
            }
          );
        }
      },
    });

    // Ext.Ajax.request({
    //   method: 'POST',
    //   url: Ext.manifest.api_url + '/com/EIS/WEIS310/jvWEIS317_03_LIST',
    //   params: { ACT_GBN: '91,92', IYEAR: year, IMONTH: month },
    //   success: function (response) {
    //     var obj = Ext.JSON.decode(response.responseText);
    //     win.setLoading(false);ㅈ

    //     if (obj && obj.success == 'true' && obj.data && obj.data.length > 0) {
    //       for (var i = 0; i < obj.data.length; i++) {
    //         var data = obj.data[i];
    //         var record = store.findRecord('ACT_GBN', data.ACT_GBN);
    //         if (record) {
    //           record.set('PLANT_CNT', parseFloat(data.PLANT_CNT) || 0);
    //           record.set('PLANT_CAB', parseFloat(data.PLANT_CAB) || 0);
    //           record.set('PLANT_EVC', parseFloat(data.PLANT_EVC) || 0);
    //           record.set('ACT_AMOUNT', parseFloat(data.ACT_AMOUNT) || 0);
    //         }
    //       }
    //     }
    //   },
    //   failure: function () {
    //     win.setLoading(false);
    //     Ext.Msg.alert('오류', '데이터 조회에 실패했습니다.');
    //   },
    // });
  },

  // TES902 총액 계산
  onCalculate_TES902_Amount: function (record) {
    var plantCnt = record.get('PLANT_CNT') || 0;
    var plantCab = record.get('PLANT_CAB') || 0;
    var plantEvc = record.get('PLANT_EVC') || 0;
    var total = plantCnt + plantCab + plantEvc;
    record.set('ACT_AMOUNT', total);
  },

  // TES902 저장
  onSave_TES902: function (win, year, month) {
    var me = this;
    var grid = win.down('#gridTES902');
    var store = grid.getStore();

    Ext.MessageBox.show({
      title: '확인',
      msg: '저장하시겠습니까?',
      buttons: Ext.Msg.YESNO,
      icon: Ext.MessageBox.QUESTION,
      fn: function (btn) {
        if (btn == 'yes') {
          win.setLoading('데이터 처리중...');

          var dataList = [];
          store.each(function (record) {
            dataList.push({
              ACT_GBN: record.get('ACT_GBN'),
              IYEAR: year,
              IMONTH: month,
              PLANT_CNT: record.get('PLANT_CNT') || 0,
              PLANT_CAB: record.get('PLANT_CAB') || 0,
              PLANT_EVC: record.get('PLANT_EVC') || 0,
              ACT_AMOUNT: record.get('ACT_AMOUNT') || 0,
              OPMAN_CODE: gUserId,
            });
          });

          Ext.Ajax.request({
            method: 'POST',
            url: Ext.manifest.api_url + '/com/EIS/WEIS310/jvWEIS317_03_IUD',
            params: { DATA: Ext.encode(dataList) },
            success: function (response) {
              var obj = Ext.JSON.decode(response.responseText);
              win.setLoading(false);
              if (obj && obj.success == 'false') {
                Ext.MessageBox.show({
                  title: '오류',
                  msg: obj.message,
                  icon: Ext.MessageBox.ERROR,
                  buttons: Ext.Msg.OK,
                });
                return;
              }
              Ext.Msg.alert('알림', '저장되었습니다.', function () {
                win.close();
                me.onView();
              });
            },
            failure: function () {
              win.setLoading(false);
              Ext.Msg.alert('오류', '저장에 실패했습니다.');
            },
          });
        }
      },
    });
  },
});
