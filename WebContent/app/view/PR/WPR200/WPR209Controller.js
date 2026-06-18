Ext.define('iPlusERP.view.PR.WPR200.WPR209Controller', {
  extend: 'Ext.app.ViewController',

  alias: 'controller.WPR209',

  rRecord: false,
  rRowKey: false,

  rOutRecord: false,

  init: function () {
    this.control({
      WPR209: {},
      'WPR209 button': {
        click: this.onBtn_Click,
      },
      'WPR209 textfield': {
        keyup: this.onKeyUp,
      },
      menu: {
        show: this.onMenu_Show,
        click: this.onMenu_Click,
      },
      'menu datefield': {
        focusenter: this.onFocusEnter,
      },
      'menu textfield': {
        focusenter: this.onFocusEnter,
      },
    });
  },

  onView: function () {
    var me = this;

    const grid = me.getView().down('#gridOutOrder');
    const store = me.getViewModel().getStore('gridStoreOutOrder');
    store.load({
      params: {
        FACTORY_CODE: gFactoryCode,
        BASE_YEAR: Ext.util.Format.date(
          me.getView().down('#df_year').getValue(),
          'Y'
        ),
        PLANT_CODE: me.getView().down('#cboPlant').getValue()
          ? me.getView().down('#cboPlant').getValue().toString()
          : '',
        ORDER_GBN: me.getView().down('#cbo_MaterialFlag').getValue()
          ? me.getView().down('#cbo_MaterialFlag').getValue().toString()
          : '',
        SEARCH_NAME: me.getView().down('#tf_Search').getValue()
          ? me.getView().down('#tf_Search').getValue()
          : '',
        USR_ID: gUserId,
      },
      callback: function (records, op, success) {
        if (success) {
          if (records.length == 0) {
            return;
          }

          let mItems = [];

          mItems.push(
            {
              dataIndex: 'PLANT_NAME',
              align: 'center',
              text: replaceLocale('사업장'),
              renderer: function (
                value,
                meta,
                record,
                rowIndex,
                colIndex,
                store
              ) {
                var first =
                  !rowIndex ||
                  value !== store.getAt(rowIndex - 1).get('PLANT_NAME');
                if (first) {
                  var i = rowIndex + 1;
                  while (
                    i < store.getCount() &&
                    value === store.getAt(i).get('PLANT_NAME')
                  ) {
                    i++;
                  }
                }
                return first ? value : '';
              },
            },
            {
              dataIndex: 'ITEM_CODE',
              align: 'center',
              text: replaceLocale('품목코드'),
              renderer: function (
                value,
                meta,
                record,
                rowIndex,
                colIndex,
                store
              ) {
                var first =
                  !rowIndex ||
                  record.get('PLANT_NAME') + value !==
                    store.getAt(rowIndex - 1).get('PLANT_NAME') +
                      store.getAt(rowIndex - 1).get('ITEM_CODE');
                if (first) {
                  var i = rowIndex + 1;
                  while (
                    i < store.getCount() &&
                    record.get('PLANT_NAME') + value ===
                      store.getAt(i).get('PLANT_NAME') +
                        store.getAt(i).get('ITEM_CODE')
                  ) {
                    i++;
                  }
                }
                return first ? value : '';
              },
            },
            {
              dataIndex: 'MATERIAL_NAME',
              text: replaceLocale('품목명'),
              width: 200,
              renderer: function (
                value,
                meta,
                record,
                rowIndex,
                colIndex,
                store
              ) {
                if (record.get('T_NO') == '1') {
                  return value;
                }
              },
            },
            {
              dataIndex: 'MATERIAL_SPEC',
              text: replaceLocale('규격'),
              width: 200,
              renderer: function (
                value,
                meta,
                record,
                rowIndex,
                colIndex,
                store
              ) {
                if (record.get('T_NO') == '1') {
                  return value;
                }
              },
            },
            {
              dataIndex: 'VIEW_GBN_NAME',
              align: 'center',
              text: replaceLocale('구분'),
            },
            {
              text: replaceLocale('합계'),
              columns: [
                {
                  xtype: 'numbercolumn',
                  text: replaceLocale('수량'),
                  format: '0,000',
                  dataIndex: 'TOTAL_QTY',
                },
                {
                  xtype: 'numbercolumn',
                  text: replaceLocale('금액'),
                  format: '0,000',
                  dataIndex: 'TOTAL_AMOUNT',
                },
              ],
            }
          );

          for (var i = 1; i < 13; i++) {
            mItems.push({
              text: i + replaceLocale('월'),
              columns: [
                {
                  xtype: 'numbercolumn',
                  text: replaceLocale('수량'),
                  format: '0,000',
                  dataIndex: 'TOTM' + pad(i, 2) + 'QTY',
                },
                {
                  xtype: 'numbercolumn',
                  text: replaceLocale('금액'),
                  format: '0,000',
                  dataIndex: 'TOTM' + pad(i, 2) + 'AMT',
                },
              ],
            });
          }

          for (var i = 1; i < 5; i++) {
            mItems.push({
              text: i + replaceLocale('분기'),
              columns: [
                {
                  xtype: 'numbercolumn',
                  text: replaceLocale('수량'),
                  format: '0,000',
                  dataIndex: 'BUNGI' + i + 'QTY',
                },
                {
                  xtype: 'numbercolumn',
                  text: replaceLocale('금액'),
                  format: '0,000',
                  dataIndex: 'BUNGI' + i + 'AMT',
                },
              ],
            });
          }

          grid.reconfigure(store, mItems);
        }
      },
    });
  },

  onView2: function (ptPlantCode, ptnYear){
    var me = this;

    const grid = me.getView().down('#gridOutOrder');
    const store = me.getViewModel().getStore('gridStoreOutOrder');

    var year = ptnYear.slice(0,4);
    var yearDate = new Date(parseInt(year,10),0,1);

    var view = me.getView();

    view.down("#df_year").setValue(yearDate);
    view.down("#cboPlant").setValue(ptPlantCode);


    store.load({
      params: {
        FACTORY_CODE: gFactoryCode,
        BASE_YEAR: year,
        PLANT_CODE: ptPlantCode,
        ORDER_GBN: '',
        SEARCH_NAME: '',
        USR_ID: gUserId,
      },
      callback: function (records, op, success) {
        if (success) {
          if (records.length === 0) {
            return;
          }

          let mItems = [];

          mItems.push(
              {
                dataIndex: 'PLANT_NAME',
                align: 'center',
                text: replaceLocale('사업장'),
                renderer: function (
                    value,
                    meta,
                    record,
                    rowIndex,
                    colIndex,
                    store
                ) {
                  var first =
                      !rowIndex ||
                      value !== store.getAt(rowIndex - 1).get('PLANT_NAME');
                  if (first) {
                    var i = rowIndex + 1;
                    while (
                        i < store.getCount() &&
                        value === store.getAt(i).get('PLANT_NAME')
                        ) {
                      i++;
                    }
                  }
                  return first ? value : '';
                },
              },
              {
                dataIndex: 'ITEM_CODE',
                align: 'center',
                text: replaceLocale('품목코드'),
                renderer: function (
                    value,
                    meta,
                    record,
                    rowIndex,
                    colIndex,
                    store
                ) {
                  var first =
                      !rowIndex ||
                      record.get('PLANT_NAME') + value !==
                      store.getAt(rowIndex - 1).get('PLANT_NAME') +
                      store.getAt(rowIndex - 1).get('ITEM_CODE');
                  if (first) {
                    var i = rowIndex + 1;
                    while (
                        i < store.getCount() &&
                        record.get('PLANT_NAME') + value ===
                        store.getAt(i).get('PLANT_NAME') +
                        store.getAt(i).get('ITEM_CODE')
                        ) {
                      i++;
                    }
                  }
                  return first ? value : '';
                },
              },
              {
                dataIndex: 'MATERIAL_NAME',
                text: replaceLocale('품목명'),
                width: 200,
                renderer: function (
                    value,
                    meta,
                    record,
                    rowIndex,
                    colIndex,
                    store
                ) {
                  if (record.get('T_NO') == '1') {
                    return value;
                  }
                },
              },
              {
                dataIndex: 'MATERIAL_SPEC',
                text: replaceLocale('규격'),
                width: 200,
                renderer: function (
                    value,
                    meta,
                    record,
                    rowIndex,
                    colIndex,
                    store
                ) {
                  if (record.get('T_NO') == '1') {
                    return value;
                  }
                },
              },
              {
                dataIndex: 'VIEW_GBN_NAME',
                align: 'center',
                text: replaceLocale('구분'),
              },
              {
                text: replaceLocale('합계'),
                columns: [
                  {
                    xtype: 'numbercolumn',
                    text: replaceLocale('수량'),
                    format: '0,000',
                    dataIndex: 'TOTAL_QTY',
                  },
                  {
                    xtype: 'numbercolumn',
                    text: replaceLocale('금액'),
                    format: '0,000',
                    dataIndex: 'TOTAL_AMOUNT',
                  },
                ],
              }
          );

          for (var i = 1; i < 13; i++) {
            mItems.push({
              text: i + replaceLocale('월'),
              columns: [
                {
                  xtype: 'numbercolumn',
                  text: replaceLocale('수량'),
                  format: '0,000',
                  dataIndex: 'TOTM' + pad(i, 2) + 'QTY',
                },
                {
                  xtype: 'numbercolumn',
                  text: replaceLocale('금액'),
                  format: '0,000',
                  dataIndex: 'TOTM' + pad(i, 2) + 'AMT',
                },
              ],
            });
          }

          for (var i = 1; i < 5; i++) {
            mItems.push({
              text: i + replaceLocale('분기'),
              columns: [
                {
                  xtype: 'numbercolumn',
                  text: replaceLocale('수량'),
                  format: '0,000',
                  dataIndex: 'BUNGI' + i + 'QTY',
                },
                {
                  xtype: 'numbercolumn',
                  text: replaceLocale('금액'),
                  format: '0,000',
                  dataIndex: 'BUNGI' + i + 'AMT',
                },
              ],
            });
          }

          grid.reconfigure(store, mItems);
        }
      },
    });

    var fs = me.getView().down('#fs_DetailSearch');
    if (fs) {
      fs.setHidden(true);
    }
  },

  onBtn_Click: function (btn) {
    var me = this;

    switch (btn.itemId) {
      case 'btn_Apply': {
        me.onBtn_Menu_Click(btn); // 도착일 적용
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

    me.onSet_FinishDT_DATE('l');
  },

  onArrowRight: function (btn) {
    var me = this;

    me.onSet_FinishDT_DATE('r');
  },

  onSet_FinishDT_DATE: function (inr) {
    var me = this;

    var YEAR = me.getView().down('#df_year').getValue();
    if (inr == 'l') {
      YEAR.setFullYear(YEAR.getFullYear() - 1);
    } else if (inr == 'r') {
      YEAR.setFullYear(YEAR.getFullYear() + 1);
    }
    me.getView().down('#df_year').setValue(YEAR);
    me.onView();
  },

  onKeyUp: function (field, event, options) {
    var me = this;

    switch (field.itemId) {
      case 'txtSearch1':
      case 'txtSearch2':
      case 'txtSearch3':
      case 'txtSearch4': {
        if (event.getKey() == event.ENTER) {
          var btn = me.getView().down('#btn_Search');
          this.onView_SearchField(btn);
        }
      }
    }
  },

  onBtn_Menu_Click: function (menu) {
    var me = this;

    var btn = menu.up('button');

    if (btn.itemId == 'btn_SearchDate01') {
      me.onSet_BtnText(btn, '발주일', menu);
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

      me.getView()
        .down('#' + btn.dfLink + '_FromDate')
        .setValue(fromDate);
      me.getView()
        .down('#' + btn.dfLink + '_ToDate')
        .setValue(toDate);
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
    var me = this;

    const menu = btn.up('toolbar').ownerCt;
    let isThere = false;
    Ext.each(menu.items.items, function (field) {
      if (
        field.xtype == 'textfield' ||
        field.xtype == 'combo' ||
        field.xtype == 'tagfield'
      ) {
        if (field.getValue() && field.getValue().length > 0) {
          isThere = true;
        }
      }
    });

    btn
      .up('button')
      .setText(
        isThere ? replaceLocale('검색어 설정됨') : replaceLocale('검색어')
      );

    menu.hide();
    me.onView();
  },

  onReset_SearchField: function (btn) {
    var me = this;

    const menu = btn.up('toolbar').ownerCt;
    Ext.each(menu.items.items, function (field) {
      if (
        field.xtype == 'textfield' ||
        field.xtype == 'combo' ||
        field.xtype == 'tagfield'
      ) {
        field.setValue(field.originalValue);
      }
    });

    btn.up('button').setText(replaceLocale('검색어'));
  },

  onView_OptionField: function (btn) {
    var me = this;

    const menu = btn.up('toolbar').ownerCt;
    let isThere = false;
    Ext.each(menu.items.items, function (field) {
      if (
        field.xtype == 'textfield' ||
        field.xtype == 'combo' ||
        field.xtype == 'tagfield'
      ) {
        if (field.getValue() && field.getValue().length > 0) {
          isThere = true;
        }
      }
    });

    btn
      .up('button')
      .setText(
        isThere ? replaceLocale('선택사항 설정됨') : replaceLocale('선택사항')
      );

    menu.hide();
    me.onView();
  },

  onReset_OptionField: function (btn) {
    var me = this;

    const menu = btn.up('toolbar').ownerCt;
    Ext.each(menu.items.items, function (field) {
      if (
        field.xtype == 'textfield' ||
        field.xtype == 'combo' ||
        field.xtype == 'tagfield'
      ) {
        field.setValue(field.originalValue);
      }
    });

    btn.up('button').setText(replaceLocale('선택사항'));
  },

  onMenu_Show: function (menu, item) {
    var me = this;

    var btn = menu.up('button');
    if (btn && !btn.ytype) {
      return;
    }

    me.rClickField = false;
  },

  onMenu_Click: function (menu, item) {
    var me = this;

    var btn = menu.up('button');
    if (btn && !btn.ytype) {
      return;
    }

    if (item && (item.xtype == 'textfield' || item.xtype == 'datefield')) {
      me.rClickField = item;
      me.rClickField.focus(true);
    }
  },

  onFocusEnter: function (field) {
    var me = this;

    var btn = field.up('button');
    if (btn && !btn.ytype) {
      return;
    }

    if (me.rClickField) {
      me.rClickField.focus();
      return;
    }
  },
});
