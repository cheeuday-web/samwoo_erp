Ext.define('iPlusERP.view.CO.WCO700.WCO701Controller', {
  extend: 'Ext.app.ViewController',
  alias: 'controller.WCO701',

  rRecord: false,
  rSelect: 0,

  init: function () {
    this.control({
      WCO701: {},
      'WCO701 #grid_01': {
        select: 'onSelect',
        cellclick: 'onCellClick',
      },
      'WCO701 button': {
        click: this.onBtn_Click,
      },
      'WCO701 textfield': {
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

  onSelect: function (rowModel, record) {
    var me = this;

    me.rRecord = record;
  },

  onCellClick: function (view, td, cellIndex, record, tr, rowIndex, e, eOpts) {
    var me = this;

    me.rRecord = record;
  },

  onView: function () {
    var me = this;

    const grid = me.getView().down('#grid_01');
    const store = me.getViewModel().getStore('store_01');

    store.load({
      params: {
        PLAN_S_DATE: me.getView().down('#df_Search01_FromDate').getValue(),
        PLAN_E_DATE: me.getView().down('#df_Search01_ToDate').getValue(),
        EXE_S_DATE: me.getView().down('#df_Search02_FromDate').getValue(),
        EXE_E_DATE: me.getView().down('#df_Search02_ToDate').getValue(),
        MATERIAL_FLAG: me.getView().down('#cbf_FileType').getValue(),
        PLANT_CODE: me.getView().down('#cbf_PLANT').getValue().toString(),
        NOT_PURE_FLAG: me.getView().down('#cboStopProd').getValue(),
        BOM_FLAG: me.getView().down('#cboBomFlag').getValue(),
        SEARCH_NAME: me.getView().down('#tf_Search').getValue(),
      },
      callback: function (records, op, success) {
        if (success) {
          if (records.length == 0) {
            return;
          }

          var vColumns = [];
          const headerData = records[0].data.headerData;

          vColumns.push(
            {
              xtype: 'gridcolumn',
              dataIndex: 'MATERIAL_CODE',
              align: 'center',
              text: replaceLocale('품목코드'),
            },
            {
              xtype: 'gridcolumn',
              dataIndex: 'MATERIAL_NAME',
              text: replaceLocale('품목명'),
              width: 150,
            },
            {
              xtype: 'gridcolumn',
              text: replaceLocale('관리일정'),
              align: 'center',
              width: 165,
              renderer: function (value, meta, record) {
                return (
                  Ext.util.Format.date(record.get('PLAN_S_DATE'), 'Y/m/d') +
                  ' ~ ' +
                  Ext.util.Format.date(record.get('PLAN_E_DATE'), 'Y/m/d')
                );
              },
            },
            {
              xtype: 'gridcolumn',
              dataIndex: 'MATERIAL_SPEC',
              text: replaceLocale('규격항목'),
              width: 150,
            },
            {
              xtype: 'gridcolumn',
              dataIndex: 'ACDFNM',
              text: replaceLocale('품목계정'),
              align: 'center',
              width: 80,
            },
            {
              xtype: 'gridcolumn',
              dataIndex: 'PLANT_NAME',
              text: replaceLocale('사업장'),
              align: 'center',
              width: 80,
            },
            {
              xtype: 'gridcolumn',
              text: replaceLocale('완료구분'),
              align: 'center',
              width: 80,
              dataIndex: 'COMPLETE_FLAG',
              renderer: function (value, meta, record) {
                // 각 FOLDER 컬럼을 순회하면서 완료 카운트 계산
                let completedCnt = 0; // ll_Cnt
                let requiredCnt = 0; // ll_Cnt_Sub

                for (var i = 0; i < headerData.length; i++) {
                  const folderCode = headerData[i].FOLDER_CODE;
                  const folderValue = parseInt(
                    record.get('FOLDER_CODE_' + folderCode),
                    10
                  );

                  // 완료된 갯수 카운트 (>= 2)
                  if (folderValue >= 2) {
                    completedCnt += 1;
                  }

                  // 완료기준갯수 카운트 (1 또는 2)
                  if (folderValue === 1 || folderValue === 2) {
                    requiredCnt += 1;
                  }
                }

                // ASSY와 PART 포함
                const assyCntFolder = parseInt(
                  record.get('ASSY_CNT_FOLDER'),
                  10
                );
                const partCntFolder = parseInt(
                  record.get('PART_CNT_FOLDER'),
                  10
                );
                const assyCnt = parseInt(record.get('ASSY_CNT'), 10);
                const partCnt = parseInt(record.get('PART_CNT'), 10);

                // 현재 완료된 갯수
                completedCnt += assyCntFolder + partCntFolder;

                // 완료해야할 갯수
                const totalCnt = assyCnt + partCnt + requiredCnt;

                // 완료 여부 판단
                if (completedCnt >= totalCnt) {
                  if (completedCnt === 0 && totalCnt === 0) {
                    meta.tdStyle = 'color:blue;';
                    record.data.COMPLETE_FLAG = 'N/A';
                    return 'N/A';
                  } else {
                    meta.tdStyle = 'color:blue;';
                    record.data.COMPLETE_FLAG = '1';
                    return '완료';
                  }
                } else {
                  meta.tdStyle = 'color:red;';
                  record.data.COMPLETE_FLAG = '0';
                  return '미완료';
                }
              },
            },
            {
              text: replaceLocale('도면'),
              columns: [
                {
                  text: replaceLocale("Ass'y"),
                  align: 'center',
                  width: 55,
                  renderer: function (value, meta, record) {
                    var assyCntFolder = parseInt(
                      record.get('ASSY_CNT_FOLDER'),
                      10
                    );
                    var assyCnt = parseInt(record.get('ASSY_CNT'), 10);

                    if (assyCntFolder === 0 && assyCnt === 0) {
                      meta.tdStyle = 'color:blue; font-weight:bold;';
                      return '1/1';
                    } else if (assyCntFolder === assyCnt) {
                      meta.tdStyle = 'color:blue; font-weight:bold;';
                      return assyCntFolder + 1 + '/' + (assyCnt + 1);
                    } else if (assyCntFolder !== assyCnt) {
                      meta.tdStyle = 'color:red;';
                      return assyCntFolder + 1 + '/' + (assyCnt + 1);
                    } else {
                      meta.tdStyle = 'color:blue; font-weight:bold;';
                      return '1/1';
                    }
                  },
                },
                {
                  text: replaceLocale('Part'),
                  align: 'center',
                  width: 55,
                  renderer: function (value, meta, record) {
                    var partCntFolder = parseInt(
                      record.get('PART_CNT_FOLDER'),
                      10
                    );
                    var partCnt = parseInt(record.get('PART_CNT'), 10);

                    if (partCntFolder === 0 && partCnt === 0) {
                      return 'N/A';
                    } else if (partCntFolder === partCnt) {
                      meta.tdStyle = 'color:blue; font-weight:bold;';
                      return partCntFolder + '/' + partCnt;
                    } else if (partCntFolder !== partCnt) {
                      meta.tdStyle = 'color:red;';
                      return partCntFolder + '/' + partCnt;
                    } else {
                      meta.tdStyle = 'color:#404040;';
                      return 'N/A';
                    }
                  },
                },
              ],
            }
          );

          for (var i = 0; i < records[0].data.headerData.length; i++) {
            vColumns.push({
              dataIndex:
                'FOLDER_CODE_' + records[0].data.headerData[i].FOLDER_CODE,
              text: records[0].data.headerData[i].FOLDER_NAME,
              width: 120,
              align: 'center',
              filter: 'list',
              renderer: function (value, metaData, record, rowIndex, colIndex) {
                if (value == '0') {
                  return 'N/A';
                } else if (value == '1') {
                  return '❌';
                } else if (value == '2') {
                  return '🔵';
                }
              },
            });
          }
          // Create the columns
          grid.reconfigure(null, vColumns);

          // Set the data after columns are configured
          grid.getStore().loadData(records[0].data.subData);

          // Force layout update to ensure headers are displayed
          grid.updateLayout();
          grid.getHeader().show();
        }
      },
    });
  },

  onBtn_Click: function (btn) {
    var me = this;

    switch (btn.itemId) {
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
    }
  },

  onBtn_WCO700_Move_Click: function () {
    var me = this;

    if (!me.rRecord) {
      Ext.Msg.alert(
        replaceLocale('알림'),
        replaceLocale('선택된 품목이 없습니다.')
      );
      return;
    }

    const xtype = onCreateTapMove(
      'WCO700',
      replaceLocale('제품별 문서등록'),
      'A0337',
      'A0338'
    );
    xtype.getController().onView2(me.rRecord);
  },

  onClearTriggerClick: function (field) {
    var me = this;

    var grid = field.up('grid');
    var store = grid.getStore();

    field.setValue();
    store.clearFilter();
    field.getTrigger('clear').hide();
  },

  onBtn_Click: function (btn) {
    var me = this;

    switch (btn.itemId) {
      case 'btn_Apply': {
        me.onBtn_Menu_Click(btn); // 도착일 적용
        break;
      }
      case 'btn_Apply2': {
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
    }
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
        break;
      }
      case 'tf_Search': {
        if (event.getKey() == event.ENTER) {
          me.onView();
        }
        break;
      }
    }
  },

  onBtn_Menu_Click: function (menu) {
    var me = this;

    var btn = menu.up('button');

    if (btn.itemId == 'btn_SearchDate01') {
      me.onSet_BtnText(btn, '계획일', menu);
    } else if (btn.itemId == 'btn_SearchDate02') {
      me.onSet_BtnText(btn, '실행일', menu);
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
        field.xtype == 'combobox' ||
        field.xtype == 'tagfield'
      ) {
        if (field.getValue()) {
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
        field.xtype == 'combobox' ||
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
        field.xtype == 'combobox' ||
        field.xtype == 'tagfield'
      ) {
        if (field.getValue()) {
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
        field.xtype == 'combobox' ||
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
