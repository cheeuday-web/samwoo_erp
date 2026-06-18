/***************************************************************************
 * 프로그램명 : 품질관리>자재검사>부적합 품목 추적관리
 * 파  일  명 : WQC304_CT.js
 * 작  성  자 : 김정홍
 * 작  성  일 : 2024.12.17
 * 수정이력
 *    1.
 *       - 수정자   :
 *       - 수정내역 :
 * 설      명 : 부적합 품목 추적관리 조회하는 controller
 ***************************************************************************/

Ext.define('iPlusERP.controller.QC.WQC300.WQC304_CT', {
  extend: 'Ext.app.ViewController',

  alias: 'controller.WQC304_CT',

  rSelect: 0,
  rRecord: false,

  init: function () {
    this.control({
      'WQC304 #grid_01': {
        select: this.onSelect,
        cellclick: this.onCellClick,
      },
      'WQC304 menu': {
        show: this.onMenu_Show,
        click: this.onMenu_Click,
        mouseover: this.onMenu_MouseOver,
      },
      'WQC304 button': {
        click: this.onBtn_Click,
      },
      'WQC304 #grid_01 checkcolumn': {
        beforecheckchange: 'onbeforecheckchange',
      },
    });
  },

  onSelect: function (grid, record, index, eOpts) {
    var me = this;

    me.rSelect = index;
    me.rRecord = record;
  },
  onCellClick: function (grid, td, cellIndex, record, tr, rowIndex, e, eOpts) {
    var me = this;

    var columnName = grid
      .getColumnManager()
      .getHeaderAtIndex(cellIndex).dataIndex;

    if (!columnName || !columnName.startsWith('INSPECT_DATE_')) {
      return false;
    }

    me.onView_grid02(cellIndex);
  },

  // 조회버튼 클릭
  onView: function () {
    var me = this,
      grid = me.getView().down('#grid_01'),
      store = me.getViewModel().getStore('gridStore_01'),
      INSPECT_DATE_FROM = Ext.util.Format.date(
        me.getView().down('#df_Search01_FromDate').getValue(),
        'Ymd'
      ),
      INSPECT_DATE_TO = Ext.util.Format.date(
        me.getView().down('#df_Search01_ToDate').getValue(),
        'Ymd'
      ),
      search_item = me.getView().down('#SearchItem').getValue(),
      PLANT_CODE = me.getView().down('#cboPlant').getValue().toString(),
      searchManufactory = me.getView().down('#searchManufactory').getValue(),
      searchPartNo = me.getView().down('#searchPartNo').getValue(),
      RESULT = me.getView().down('#combo_01').getValue(),
      IMPORTANT = me.getView().down('#combo_02').getValue();

    store.load({
      params: {
        INSPECT_DATE_FROM: INSPECT_DATE_FROM,
        INSPECT_DATE_TO: INSPECT_DATE_TO,
        SEARCH_ITEM: search_item,
        PLANT_CODE: PLANT_CODE,
        MANUFACTORY: searchManufactory,
        PARTNO: searchPartNo,
        RESULT: RESULT,
        IMPORTANT: IMPORTANT,
      },
      callback: function (records, op, success) {
        if (success) {
          if (records.length == 0) {
            return;
          }
          let mItems = [];

          mItems.push(
            {
              xtype: 'rownumberer',
              summaryType: 'sum',
              summaryRenderer: function (
                value,
                summaryData,
                dataIndex,
                metaData
              ) {
                metaData.style =
                  'border-bottom:2px solid #32404E;color:#32404E';
                return '합계';
              },
            },
            {
              xtype: 'gridcolumn',
              dataIndex: 'ACDFNM',
              text: replaceLocale('품목<br>계정'),
              width: 70,
            },
            {
              xtype: 'gridcolumn',
              dataIndex: 'MATERIAL_CODE',
              text: replaceLocale('품목코드'),
              align: 'center',
              width: gColdWidth_MaterialCode,
            },
            {
              xtype: 'gridcolumn',
              dataIndex: 'MATERIAL_NAME',
              text: replaceLocale('품목명'),
              width: gColdWidth_MaterialName,
              summaryType: 'count',
              summaryRenderer: function (
                value,
                summaryData,
                dataIndex,
                metaData
              ) {
                if (value > 0) {
                  metaData.style =
                    'border-bottom:2px solid #32404E;color:#32404E; color: blue;';
                  return Ext.util.Format.number(value, '0,000') + ' 품목';
                }
                return '';
              },
            },
            {
              xtype: 'gridcolumn',
              dataIndex: 'MATERIAL_SPEC',
              text: replaceLocale('규격'),
              width: gColdWidth_MaterialSpec,
            },
            {
              xtype: 'gridcolumn',
              dataIndex: 'MANUFACTORY',
              text: replaceLocale('제조사'),
              width: gColdWidth_Manufactory,
            },
            {
              xtype: 'gridcolumn',
              dataIndex: 'PART_NO',
              text: replaceLocale('Part No'),
              width: 100,
            },
            {
              xtype: 'gridcolumn',
              dataIndex: 'MATERIAL_UNIT',
              text: replaceLocale('단위'),
              align: 'center',
              width: gColdWidth_Unit,
            },
            {
              xtype: 'checkcolumn',
              dataIndex: 'TRACE_MNG_FLAG',
              text: replaceLocale('중요<br>품목'),
              width: 50,
            },
            {
              xtype: 'numbercolumn',
              dataIndex: 'INSPECT_CNT',
              text: replaceLocale('검사<br>횟수'),
              width: 80,
              format: '0,000',
              sortable: false,
              renderer: function (
                value,
                metaData,
                record,
                rowIdx,
                colIdx,
                store,
                view
              ) {
                return Math.round(value)
                  .toFixed(0)
                  .toString()
                  .replace(/\B(?=(\d{3})+(?!\d))/g, ',');
              },
              summaryType: 'sum',
              summaryRenderer: function (
                value,
                summaryData,
                dataIndex,
                metaData
              ) {
                if (value > 0) {
                  metaData.style =
                    'border-bottom:2px solid #32404E;color:#32404E;';
                  return value > 0
                    ? Ext.util.Format.number(value, '0,000')
                    : '';
                }
              },
            },
            {
              xtype: 'numbercolumn',
              dataIndex: 'OK_CNT',
              text: replaceLocale('합격<br>횟수'),
              width: 100,
              format: '0,000',
              renderer: function (
                value,
                metaData,
                record,
                rowIdx,
                colIdx,
                store,
                view
              ) {
                metaData.style = 'color:blue;';
                return Math.round(value)
                  .toFixed(0)
                  .toString()
                  .replace(/\B(?=(\d{3})+(?!\d))/g, ',');
              },
              summaryType: 'sum',
              summaryRenderer: function (
                value,
                summaryData,
                dataIndex,
                metaData
              ) {
                if (value > 0) {
                  metaData.style =
                    'border-bottom:2px solid #32404E;color:#32404E; color:red;';
                  return value > 0
                    ? Ext.util.Format.number(value, '0,000')
                    : '';
                }
              },
            },
            {
              xtype: 'numbercolumn',
              dataIndex: 'NG_CNT',
              text: replaceLocale('부적합<br>횟수'),
              width: 80,
              format: '0,000',
              sortable: false,
              renderer: function (
                value,
                metaData,
                record,
                rowIdx,
                colIdx,
                store,
                view
              ) {
                metaData.style = 'color:red;';

                return Math.round(value)
                  .toFixed(0)
                  .toString()
                  .replace(/\B(?=(\d{3})+(?!\d))/g, ',');
              },
              summaryType: 'sum',
              summaryRenderer: function (
                value,
                summaryData,
                dataIndex,
                metaData
              ) {
                if (value > 0) {
                  metaData.style =
                    'border-bottom:2px solid #32404E;color:#32404E; color:red;';
                  return value > 0
                    ? Ext.util.Format.number(value, '0,000')
                    : '';
                }
              },
            }
          );
          var maxLength = 0;
          store.each(function (record) {
            var dateGroups = record.get('INSPECT_DATE').split(',');
            var groupMaxLength = dateGroups.length;
            maxLength = Math.max(maxLength, groupMaxLength);

            for (var i = 0; i < dateGroups.length; i++) {
              var dateString = dateGroups[i].trim();

              if (dateString.length === 8) {
                dateString = dateString.replace(
                  /(\d{4})(\d{2})(\d{2})/,
                  '$1-$2-$3'
                );
              }
              record.set('INSPECT_DATE_' + i, dateString, { dirty: false });
            }
          });
          for (var i = 0; i < maxLength; i++) {
            (function (index) {
              mItems.push({
                xtype: 'gridcolumn',
                text: replaceLocale('이력일자'),
                dataIndex: 'INSPECT_DATE_' + index,
                align: 'center',
                renderer: function (
                  value,
                  metaData,
                  record,
                  rowIdx,
                  colIdx,
                  store,
                  view
                ) {
                  var ngFlags = record.get('NG_FLAG').split(',');

                  if (ngFlags[index] && ngFlags[index].trim() === '1') {
                    metaData.style = 'color:red;';
                  }

                  var dateValue = new Date(value);
                  return !isNaN(dateValue)
                    ? Ext.Date.format(dateValue, 'Y/m/d')
                    : '';
                },
              });
            })(i);
          }
          grid.reconfigure(store, mItems);
        }
      },
    });
  },
  onView_grid02: function (index) {
    var me = this,
      grid1 = me.getView().down('#grid_01'),
      grid = me.getView().down('#grid_02'),
      store = me.getViewModel().getStore('gridStore_02');

    var columnName = grid1.getColumnManager().getHeaderAtIndex(index).dataIndex;

    var inspectDate = me.rRecord.get(columnName);
    store.load({
      params: {
        INSPECT_DATE: Ext.util.Format.date(inspectDate, 'Ymd'),
        MATERIAL_CODE: me.rRecord.get('MATERIAL_CODE'),
        PLANT_CODE: me.getView().down('#cboPlant').getValue().toString(),
      },
      callback: function (records, op, success) {
        if (success) {
        }
      },
    });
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

  onBtn_Click: function (btn) {
    var me = this;

    switch (btn.itemId) {
      case 'btn_Apply': {
        me.onBtn_Menu_Click(btn);
        break;
      }
      case 'btn_Search': {
        me.onView_SearchField(btn);
        break;
      }
      case 'btn_SearchReset': {
        me.onReset_SearchField(btn);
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
    }
  },

  onKeyPress: function (textfield, event, options) {
    var me = this,
      btn = me.getView().down('#btn_Search');

    if (event.getKey() == event.ENTER) {
      this.onView_SearchField(btn);
    }
  },

  onBtn_Menu_Click: function (menu) {
    var me = this,
      btn = menu.up('button');

    if (btn.itemId == 'btn_SearchDate01') {
      me.onSet_BtnText(btn, '검사일', menu);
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
      search1 = me.getView().down('#SearchItem').getValue(),
      search2 = me.getView().down('#searchManufactory').getValue(),
      search3 = me.getView().down('#searchPartNo').getValue(),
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

    me.getView().down('#SearchItem').setValue('');
    me.getView().down('#searchManufactory').setValue('');
    me.getView().down('#searchPartNo').setValue('');
  },

  onView_OptionField: function (btn) {
    var me = this,
      opt1 = me.getView().down('#cboPlant').getValue(),
      opt2 = me.getView().down('#combo_01').getValue(),
      opt3 = me.getView().down('#combo_02').getValue(),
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

    me.getView().down('#cboPlant').setValue('');
    me.getView().down('#combo_01').setValue('1');
    me.getView().down('#combo_02').setValue('0');
  },

  onbeforecheckchange: function (checkcolumn, rowIndex, checked, eOpts) {
    var me = this;

    var grid = checkcolumn.view;

    grid.getSelectionModel().select(rowIndex);

    if (checkcolumn.dataIndex == 'TRACE_MNG_FLAG') {
      return false;
    }
  },
});
