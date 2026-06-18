Ext.define('iPlusERP.ux.overide', {});

Ext.define('Override.form.field.VTypes', {
  override: 'Ext.form.field.VTypes',

  // 	주민번호
  identiNo: function (value) {
    return this.identiNoRe.test(value);
  },
  identiNoRe: /^\d{6}\-\d{7}$/,
  identiNoText: '잘못 입력된 형식입니다. <br>ex) 170101-1112222',
  identiNoMask: /[\d\-]/i,

  // 생년월일
  birthNo: function (value) {
    return this.birthNoRe.test(value);
  },
  birthNoRe: /^\d{4}\-\d{2}\-\d{2}$/,
  birthNoText: '잘못 입력된 형식입니다. <br>ex) 2017-01-01',
  birthNoMask: /[\d\-]/i,

  // 시간세팅
  dateTime: function (value) {
    return this.dateTimeRe.test(value);
  },
  dateTimeRe: /^\d{4}$/,
  dateTimeText: '잘못 입력된 형식입니다. <br>ex) 0900',
  dateTimeMask: /[\d\:]/i,

  daterange: function (val, field) {
    var date = field.parseDate(val);

    if (!date) {
      return false;
    }
    if (
      field.startDateField &&
      (!this.dateRangeMax || date.getTime() != this.dateRangeMax.getTime())
    ) {
      var start = field.up('form').down('#' + field.startDateField);
      start.setMaxValue(date);
      start.validate();
      this.dateRangeMax = date;
    } else if (
      field.endDateField &&
      (!this.dateRangeMin || date.getTime() != this.dateRangeMin.getTime())
    ) {
      var end = field.up('form').down('#' + field.endDateField);
      end.setMinValue(date);
      end.validate();
      this.dateRangeMin = date;
    }
    return true;
  },

  // 핸드폰 번호
  hp: function (value) {
    return this.hpRe.test(value);
  },
  hpRe: /^[0-9]{1,15}$/,
  hpText: '잘못 입력된 형식입니다. <br>ex) 010-1111-2222',
  // hpMask: /[\d\-]/i,
});

Ext.define('some.package.ThousandSeparatorNumber', {
  override: 'Ext.form.field.Number',

  /**
   * @cfg {Boolean} allowThousandSeparator
   * False to disallow thousand separator feature.
   */

  fieldStyle: 'text-align:right',

  value: 0,
  decimalPrecision: 3,
  allowThousandSeparator: true,
  enableKeyEvents: true,
  selectOnFocus: true,
  hideTrigger: true,
  keyNavEnabled: false,
  mouseWheelEnabled: false,
  submitLocaleSeparator: false,
  // submitValue: false, // 빈값은 서버로 전송하지 않음

  /**
   * @private
   */
  toBaseNumber: function (value) {
    var me = this;
    return String(value)
      .replace(
        new RegExp('[' + Ext.util.Format.thousandSeparator + ']', 'g'),
        '',
      )
      .replace(me.decimalSeparator, '.');
  },

  /**
   * @private
   */
  parseRawValue: function (value) {
    var me = this;
    value = parseFloat(me.toBaseNumber(value));
    return isNaN(value) ? null : value;
  },

  getErrors: function (value) {
    if (!this.allowThousandSeparator) return this.callParent(arguments);
    value =
      arguments.length > 0 ? value : this.processRawValue(this.getRawValue());

    var me = this,
      errors = me.callSuper([value]),
      format = Ext.String.format,
      num;

    if (value.length < 1) {
      // if it's blank and textfield didn't flag it then it's valid
      return errors;
    }

    value = me.toBaseNumber(value);

    if (isNaN(value)) {
      errors.push(format(me.nanText, value));
    }

    num = me.parseValue(value);

    if (me.minValue === 0 && num < 0) {
      errors.push(this.negativeText);
    } else if (num < me.minValue) {
      errors.push(format(me.minText, me.minValue));
    }

    if (num > me.maxValue) {
      errors.push(format(me.maxText, me.maxValue));
    }

    return errors;
  },

  rawToValue: function (rawValue) {
    if (!this.allowThousandSeparator) return this.callParent(arguments);
    var value = this.fixPrecision(this.parseRawValue(rawValue));
    if (value === null) {
      value = rawValue || null;
    }
    return value;
  },

  valueToRaw: function (value) {
    if (!this.allowThousandSeparator) {
      return this.callParent(arguments);
    }
    var me = this,
      decimalSeparator = me.decimalSeparator,
      format = '0,000';
    if (me.allowDecimals) {
      for (var i = 0; i < me.decimalPrecision; i++) {
        if (i == 0) {
          format += '.';
        }
        format += '0';
      }
    }
    value = me.parseValue(value);
    value = me.fixPrecision(value);
    value = Ext.isNumber(value)
      ? value
      : parseFloat(String(value).replace(decimalSeparator, '.'));
    value = isNaN(value) ? '' : Ext.util.Format.number(value, format);
    return value;
  },

  getSubmitValue: function () {
    if (!this.allowThousandSeparator) return this.callParent();
    var me = this,
      value = me.callSuper();

    if (!me.submitLocaleSeparator) {
      value = me.toBaseNumber(value);
    }
    return value;
  },

  setMinValue: function (value) {
    if (!this.allowThousandSeparator) return this.callParent(arguments);
    var me = this,
      ariaDom = me.ariaEl.dom,
      minValue,
      allowed,
      ariaDom;

    me.minValue = minValue = Ext.Number.from(value, Number.NEGATIVE_INFINITY);
    me.toggleSpinners();

    // May not be rendered yet
    if (ariaDom) {
      if (minValue > Number.NEGATIVE_INFINITY) {
        ariaDom.setAttribute('aria-valuemin', minValue);
      } else {
        ariaDom.removeAttribute('aria-valuemin');
      }
    }

    // Build regexes for masking and stripping based on the configured options
    if (me.disableKeyFilter !== true) {
      allowed = me.baseChars + '';

      if (me.allowExponential) {
        allowed += me.decimalSeparator + 'e+-';
      } else {
        allowed += Ext.util.Format.thousandSeparator;
        if (me.allowDecimals) {
          allowed += me.decimalSeparator;
        }
        if (me.minValue < 0) {
          allowed += '-';
        }
      }

      allowed = Ext.String.escapeRegex(allowed);
      me.maskRe = new RegExp('[' + allowed + ']');
      if (me.autoStripChars) {
        me.stripCharsRe = new RegExp('[^' + allowed + ']', 'gi');
      }
    }
  },
});

Ext.override(Ext.form.FieldContainer, {
  labelSeparator: '',
});

Ext.override(Ext.form.field.Base, {
  labelSeparator: '',
  msgTarget: 'side',
  autoFitErrors: true,
});

// window 옵션 재정의
Ext.override(Ext.window.Window, {
  closeToolText:
    window.localStorage.getItem('lang') == 'ko_KR' ? '닫기' : 'Close',
  modal: true,
  monitorResize: true,
  constrain: true,
  scrollable: true,
});

// Toast 옵션 재정의
Ext.override(Ext.window.Toast, {
  closeToolText:
    window.localStorage.getItem('lang') == 'ko_KR' ? '닫기' : 'Close',
  modal: false,
  resizable: false,
  monitorResize: false,
  constrain: false,
  scrollable: false,
});

// window 옵션 재정의
Ext.override(Ext.form.field.Display, {
  margin: '0 5 -4 0',
});

// 그리드 옵션 재정의
Ext.override(Ext.grid.Panel, {
  // stateful: true,
  // stateEvents: ['columnresize', 'columnmove', 'columnhide'],
  multiColumnSort: true,
  // enableLocking: true,
  selModel: 'cellmodel', // 셀 선택 모델

  // selModel: {
  //   type: 'spreadsheet',
  //   columnSelect: true,
  //   pruneRemoved: false,
  //   extensible: false,
  //   rowNumbererHeaderWidth: 0, // 행 번호 컬럼 숨기기
  // },
  // columnLines: true,
  lockedViewConfig: {
    emptyText: '',
    stripeRows: false,
    enableTextSelection: true,
    preserveScrollOnReload: true, // 리로드시 스크롤 위치 유지
  },
  nomalViewConfig: {
    emptyText:
      window.localStorage.getItem('lang') == 'ko_KR'
        ? '<center>데이터가 없습니다.</center>'
        : '<center>No Data</center>',
    stripeRows: false,
    enableTextSelection: true,
    preserveScrollOnReload: true, // 리로드시 스크롤 위치 유지
  },
  viewConfig: {
    emptyText:
      window.localStorage.getItem('lang') == 'ko_KR'
        ? '<center>데이터가 없습니다.</center>'
        : '<center>No Data</center>',
    stripeRows: true,
    enableTextSelection: true,
    preserveScrollOnReload: true, // 리로드시 스크롤 위치 유지
    getRowClass: function (record) {
      if (
        record.get('SELECT') ||
        record.get('SELECT_CHECK') ||
        record.get('SELECT_FLAG') ||
        record.get('DELETE') ||
        record.get('DELETE_CHECK') ||
        record.get('CHECK') ||
        record.get('CHECK_FLAG')
      ) {
        return 'selectColumnCls';
      }
    },
  },
  features: [
    {
      ftype: 'grouping',
      groupHeaderTpl:
        '{columnName}: {name} ({rows.length} Item{[values.rows.length > 1 ? "s" : ""]})',
      expandTip:
        window.localStorage.getItem('lang') == 'ko_KR'
          ? '열기. CTRL + 클릭시 다른 모든 항목 닫힘'
          : 'Click to collapse. CTRL/click collapses all others',
      collapseTip:
        window.localStorage.getItem('lang') == 'ko_KR'
          ? '닫기. CTRL + 클릭시 다른 모든 항목 닫힘'
          : 'Click to expand. CTRL/click collapses all others',
    },
  ],
  plugins: [
    {
      ptype: 'gridexporter',
    },
    {
      ptype: 'gridfilters',
    },
  ],
  updateRowSelection(views, record) {
    Ext.each(views, function (view) {
      Ext.each(view.getNodes(), function (node) {
        Ext.fly(node).removeCls('row-selected');
      });
      var rowNode = view.getNode(record);
      if (rowNode) {
        if (Ext.fly(rowNode).down('.ChangeCls')) return;
        if (Ext.fly(rowNode).down('.backgroudChange-red')) return;
        if (Ext.fly(rowNode).down('.selectColumnCls')) return;
        Ext.fly(rowNode).addCls('row-selected');
      }
    });
  },
  listeners: {
    // select: function (rowModel, record) {
    //   const isEditable = rowModel.view.ownerGrid.lockable; // 에디터 여부
    //   const lockable = rowModel.view.ownerGrid.lockable; // 락기능 여부
    //   if (lockable) {
    //     this.blur();
    //   }
    // },

    // select: function (model, record, row, col, eOpts) {
    //   var views = model.views || [model.view];
    //   this.updateRowSelection(views, record);
    // },

    itemclick: function (view, record, item, index, e, eOpts) {
      var views = [];
      if (view.lockedView && view.normalView) {
        views.push(view.lockedView, view.normalView);
      } else if (view.ownerGrid && view.ownerGrid.lockedGrid) {
        views.push(
          view.ownerGrid.getView().lockedView,
          view.ownerGrid.getView().normalView,
        );
      } else {
        views.push(view);
      }
      this.updateRowSelection(views, record);
    },
    afterrender: function (grid) {
      lastCopiedColumnIdx = null;
      let view = grid.getView();

      // view는 normalGrid 기준으로 맞춤
      if (grid.lockedGrid) {
        view = grid.normalGrid.getView();
      }

      if (grid.selModel.type === 'spreadsheet') {
        if (view && view.getEl) {
          view.enableTextSelection = false;
          view.getEl().addCls('x-unselectable');
        }
      }

      view.getEl().on('keydown', function (e) {
        var selObj = window.getSelection();
        if (selObj && selObj.toString()) return;

        if (e.ctrlKey && (e.key === 'c' || e.keyCode === 67)) {
          if (grid.selModel.type == 'spreadsheet') {
            return;
          }

          var selModel = grid.getSelectionModel();
          var pos = selModel.getCurrentPosition();

          if (pos) {
            // pos.view: 선택된 셀이 locked인지 normal인지 구분
            var isLocked = false;
            var headerCt, store, record;

            if (
              pos.view &&
              pos.view.ownerGrid &&
              pos.view.ownerGrid.lockedGrid
            ) {
              // lockedGrid 사용 시
              if (pos.view === pos.view.ownerGrid.lockedGrid.getView()) {
                // lockedGrid에서 선택
                isLocked = true;
                headerCt = pos.view.ownerGrid.lockedGrid.headerCt;
                store = pos.view.ownerGrid.lockedGrid.getStore();
                record = store.getAt(pos.row);
              } else {
                // normalGrid에서 선택
                headerCt = pos.view.ownerGrid.normalGrid.headerCt;
                store = pos.view.ownerGrid.normalGrid.getStore();
                record = store.getAt(pos.row);
              }
            } else {
              // locked 안 쓸 때
              headerCt = grid.headerCt;
              store = grid.getStore();
              record = store.getAt(pos.row);
            }

            var column = headerCt.getHeaderAtIndex(pos.column),
              field = column.dataIndex,
              value;

            lastCopiedColumnIdx = {
              isLocked: isLocked,
              colIdx: pos.column,
            };

            if (column.renderer) {
              value = column.renderer(
                record.get(field),
                {},
                record,
                pos.row,
                pos.column,
                store,
                pos.view,
              );
            } else {
              value = record.get(field);
            }
            var tempDiv = document.createElement('div');
            tempDiv.innerHTML = value;
            var textValue = tempDiv.textContent || tempDiv.innerText || '';

            if (navigator.clipboard && window.isSecureContext) {
              navigator.clipboard.writeText(textValue);
            } else {
              var tempInput = document.createElement('input');
              tempInput.value = textValue;
              document.body.appendChild(tempInput);
              tempInput.select();
              document.execCommand('copy');
              document.body.removeChild(tempInput);
            }
          }
        }

        if (e.ctrlKey && (e.key === 'v' || e.keyCode === 86)) {
          if (grid.selModel.type == 'spreadsheet') {
            if (!grid.selModel.enablePaste) {
              e.preventDefault();
              return;
            }
          }

          // var selModel = grid.getSelectionModel();
          // var pos = selModel.getCurrentPosition();
          // if (pos && lastCopiedColumnIdx !== null) {
          //   var isLocked = false;
          //   if (
          //     pos.view &&
          //     pos.view.ownerGrid &&
          //     pos.view === pos.view.ownerGrid.lockedGrid.getView()
          //   ) {
          //     isLocked = true;
          //   }
          //   // 복사한 컬럼과 붙여넣으려는 컬럼이 locked/normal, index 모두 동일해야 허용
          //   if (
          //     pos.column !== lastCopiedColumnIdx.colIdx ||
          //     isLocked !== lastCopiedColumnIdx.isLocked
          //   ) {
          //     e.preventDefault();
          //   }
          // }
        }
      });
    },
    beforedocumentsave: function (view) {
      view.mask(replaceLocale('엑셀 내보내기 중..'));
    },
    documentsave: function (view) {
      view.unmask();
    },
    itemcontextmenu: function (dataview, record, item, index, e, eOpts) {
      e.stopEvent();

      let menu = Ext.create('Ext.menu.Menu', {
        items: [
          {
            text: replaceLocale('엑셀 내보내기'),
            iconCls: 'x-fas fa-file-excel',
            handler: function (menu) {
              Ext.MessageBox.prompt(
                replaceLocale('알림'),
                replaceLocale('파일명을 입력하세요.'),
                function (btn, text) {
                  if (btn == 'ok') {
                    if (text == '') {
                      Ext.Msg.alert(
                        replaceLocale('알림'),
                        replaceLocale('파일명을 입력하세요.'),
                      );
                      return;
                    }
                    dataview.ownerGrid
                      .saveDocumentAs({
                        type: 'xlsx',
                        // title: text,
                        fileName: text + '.xlsx',
                        includeGroups: true,
                        includeSummary: true,
                      })
                      .then(null, function (error) {
                        Ext.Msg.alert(
                          'Error',
                          typeof error === 'string' ? error : 'Unknown error',
                        );
                      });
                  }
                },
                this,
                false,
                dataview.ownerGrid.title || dataview.ownerGrid.excelTitle,
              );
            },
          },
          {
            text: replaceLocale('컬럼 길이 자동 조정'),
            iconCls: 'x-fas fa-text-width',
            handler: function (menu) {
              const grid = dataview.ownerGrid;

              function autoSizeColumns(subGrid) {
                if (!subGrid) return;
                Ext.each(subGrid.columnManager.columns, function (column) {
                  if (!column.isVisible()) return; // 숨겨진 컬럼은 스킵
                  var headerText = column.text || '';
                  var headerWidth =
                    Ext.util.TextMetrics.measure(
                      column.getEl() || subGrid.getEl(),
                      headerText,
                    ).width + 25; // 패딩

                  column.autoSize();
                  var dataWidth = column.getWidth();

                  var finalWidth = Math.max(headerWidth, dataWidth);
                  column.setWidth(finalWidth);
                });
              }

              // locked, normal 모두 처리
              autoSizeColumns(grid.lockedGrid);
              autoSizeColumns(grid.normalGrid);

              // 만약 locked 컬럼이 없으면, grid 자체만 처리
              if (!grid.lockedGrid && !grid.normalGrid) {
                autoSizeColumns(grid);
              }

              grid.saveState();
            },
          },
          {
            xtype: 'menuseparator',
          },
          {
            text: replaceLocale('필터 해제'),
            iconCls: 'x-fas fa-filter',
            handler: function (menu) {
              let isThere = false;
              const grid = dataview.ownerGrid;
              for (var i in grid.plugins) {
                if (grid.plugins[i].ptype == 'gridfilters') {
                  isThere = true;
                }
              }

              if (isThere) {
                dataview.ownerGrid.filters.clearFilters();
              }
            },
          },
          {
            text: replaceLocale('정렬 해제'),
            iconCls: 'x-fas fa-sort',
            handler: function (menu) {
              const grid = dataview.ownerGrid;

              // 모든 소터 제거
              grid.getStore().getSorters().clear();

              // locked/normal grid 컬럼 모두 순회
              function clearSortCls(subGrid) {
                if (!subGrid) return;
                Ext.each(subGrid.columnManager.columns, function (column) {
                  const el = column.getEl && column.getEl();
                  if (el) {
                    el.removeCls([
                      'x-column-header-sort-ASC',
                      'x-column-header-sort-DESC',
                    ]);
                  }
                });
              }

              // 메인 grid 컬럼
              clearSortCls(grid);

              // locked grid 컬럼 (있을 때만)
              clearSortCls(grid.lockedGrid);
              clearSortCls(grid.normalGrid);

              grid.saveState();
            },
          },
          {
            text: replaceLocale('그룹 해제'),
            iconCls: 'x-fas fa-object-group',
            handler: function (menu) {
              if (dataview.findFeature('grouping')) {
                dataview.findFeature('grouping').disable();
              }
            },
          },
          {
            xtype: 'menuseparator',
          },
          {
            text: replaceLocale('설정을 기본값으로 복원'),
            // iconCls: 'x-fas fa-filter',
            handler: function (menu) {
              const grid = dataview.ownerGrid;
              const store = grid.getStore();

              let isThere = false;
              for (var i in grid.plugins) {
                if (grid.plugins[i].ptype == 'gridfilters') {
                  isThere = true;
                }
              }

              if (isThere) {
                grid.filters.clearFilters();
                store.clearFilter();
              }

              if (dataview.findFeature('grouping')) {
                dataview.findFeature('grouping').disable();
              }

              store.sorters.clear();
              // grid.view.refresh();

              if (store.iniSorters) {
                store.setSorters(store.iniSorters);
              }

              Ext.state.Manager.clear(grid.stateId);
              grid.reconfigure(grid.getStore(), grid.initialConfig.columns);
            },
          },
        ],
      });

      // 팝업창에서는 해당 메뉴는 추가하지 않는다.
      // if (dataview.ownerGrid.stateId) {
      //     menu.add(
      //         {
      //             xtype: 'menuseparator',
      //         },
      //         {
      //             text: replaceLocale('설정을 기본값으로 복원'),
      //             // iconCls: 'x-fas fa-filter',
      //             handler: function (menu) {
      //                 const grid = dataview.ownerGrid;

      //                 let isThere = false;
      //                 for (var i in grid.plugins) {
      //                     if (grid.plugins[i].ptype == 'gridfilters') {
      //                         isThere = true;
      //                     }
      //                 }

      //                 if (isThere) {
      //                     grid.filters.clearFilters();
      //                 }

      //                 grid.view.findFeature('grouping').disable();
      //                 grid.store.sorters.clear();
      //                 grid.view.refresh();

      //                 Ext.state.Manager.clear(grid.stateId);
      //                 grid.reconfigure(grid.getStore(), grid.initialConfig.columns);
      //             }
      //         }
      //     )
      // }

      menu.showAt(e.getXY());
    },
  },
});

// 트리패널 옵션 재정의
Ext.override(Ext.tree.Panel, {
  multiColumnSort: true,
  lockedViewConfig: {
    emptyText: '',
    stripeRows: false,
    enableTextSelection: true,
  },
  nomalViewConfig: {
    emptyText:
      window.localStorage.getItem('lang') == 'ko_KR'
        ? '<center>데이터가 없습니다.</center>'
        : '<center>No Data</center>',
    stripeRows: false,
    enableTextSelection: true,
  },
  viewConfig: {
    emptyText:
      window.localStorage.getItem('lang') == 'ko_KR'
        ? '<center>데이터가 없습니다.</center>'
        : '<center>No Data</center>',
    stripeRows: true,
    enableTextSelection: true,
  },
  plugins: [
    {
      ptype: 'gridexporter',
    },
    {
      ptype: 'gridfilters',
    },
  ],
  listeners: {
    beforedocumentsave: function (view) {
      view.mask(replaceLocale('엑셀 내보내기 중..'));
    },
    documentsave: function (view) {
      view.unmask();
    },
    itemcontextmenu: function (dataview, record, item, index, e, eOpts) {
      e.stopEvent();

      Ext.create('Ext.menu.Menu', {
        items: [
          {
            text: replaceLocale('엑셀 내보내기'),
            iconCls: 'x-fas fa-file-excel',
            handler: function (menu) {
              Ext.MessageBox.prompt(
                replaceLocale('알림'),
                replaceLocale('파일명을 입력하세요.'),
                function (btn, text) {
                  if (btn == 'ok') {
                    if (text == '') {
                      Ext.Msg.alert(
                        replaceLocale('알림'),
                        replaceLocale('파일명을 입력하세요.'),
                      );
                      return;
                    }

                    dataview.ownerGrid.saveDocumentAs({
                      type: 'xlsx',
                      // title: text,
                      fileName: text + '.xlsx',
                      includeSummary: true,
                    });
                  }
                },
                this,
              );
            },
          },
        ],
      }).showAt(e.getXY());
    },
  },
});

// 그리드 컬럼 옵션 재정의
Ext.override(Ext.grid.column.Column, {
  draggable: true, // 드래그엔드랍
  sortable: true, // 정렬
  lockable: true,
  groupable: true,
  focusCls: null,
  exportSummaryRenderer: true,
  exportStyle: {
    autoFitWidth: true,
    alignment: {
      horizontal: 'Left',
    },
  },
  exportRenderer: this.renderer,

  filter: {
    type: 'string',
    itemDefaults: {
      emptyText: 'Search for...',
    },
  },

  // filter: 'list',
  // menuDisabled: true // 메뉴
  // hideable: false // 숨기기기능

  // 그리드 에디터 기능이 있을 경우 컬럼 sortable 속성을 false로 설정
  listeners: {
    boxready: function (col) {
      if (col.up('grid') && col.up('grid').ownerGrid) {
        if (!col.up('grid').ownerGrid.advanceGroupFlag) {
          if (col.xtype == 'checkcolumn' || col.xtype == 'actioncolumn') {
            col.draggable = false;
          } else {
            // col.draggable = !col.up('grid').ownerGrid.isEditable;
            col.draggable = col.cls == 'editColumnCls' ? false : true;
          }

          // col.sortable = !col.up('grid').ownerGrid.isEditable;
          col.lockable = !col.up('grid').ownerGrid.isEditable;
          col.groupable = !col.up('grid').ownerGrid.isEditable;

          if (col.up('grid').ownerGrid.isEditable) {
            // col.sortable = col.cls == 'editColumnCls' ? false : true;
            col.sortable = col.up('grid').ownerGrid.columnSortable;
            col.menuDisabled = col.cls == 'editColumnCls' ? true : false;
            col.hideable = col.cls == 'editColumnCls' ? false : true;
          }
        }

        // col.menuDisabled = col.up('grid').ownerGrid.isEditable;
        // col.hideable = !col.up('grid').ownerGrid.isEditable;
      }
    },
  },
});

// 그리드 rownumberer 컬럼 옵션 재정의
Ext.override(Ext.grid.column.RowNumberer, {
  text: 'No',
  width: 40,
  resizable: true,
  summaryRenderer: function (value, meta, record, rowIndex, colIndex, store) {
    return replaceLocale('합계');
  },
});

// 그리드 Number 컬럼 옵션 재정의
Ext.override(Ext.grid.column.Number, {
  align: 'end',
  format: '#,##0.###',
  filter: 'number',
  exportStyle: {
    format: '#,##0.##0;-#,##0.##0',
    autoFitWidth: true,
    alignment: {
      horizontal: 'Right',
    },
  },
  exportRenderer: Ext.util.Format.numberRenderer('#,##0.###'),
  summaryRenderer: Ext.util.Format.numberRenderer('#,##0.###'),
  editor: {
    xtype: 'numberfield',
  },
});

// 그리드 Date 컬럼 옵션 재정의
Ext.override(Ext.grid.column.Date, {
  align: 'center',
  width: 90,
  format: window.localStorage.getItem('lang') == 'ko_KR' ? 'Y/m/d' : 'd/m/Y',
  filter: true,
  exportStyle: {
    autoFitWidth: true,
    alignment: {
      horizontal: 'Center',
    },
  },
  // exportRenderer: true,
  exportRenderer: Ext.util.Format.dateRenderer(
    window.localStorage.getItem('lang') == 'ko_KR' ? 'Y/m/d' : 'd/m/Y',
  ),
  editor: {
    xtype: 'datefield',
    selectOnFocus: true,
  },
});

// 그리드 check 컬럼 옵션 재정의
Ext.override(Ext.grid.column.Check, {
  width: 50,
  sortable: false,
  menuDisabled: true,
  ignoreExport: false,
  draggable: false,
  exportStyle: {
    autoFitWidth: true,
    alignment: {
      horizontal: 'Center',
    },
  },
  exportRenderer: function (value, meta, record) {
    return value ? 'Y' : 'N';
  },
  // filter: null
});

// 그리드 action 컬럼 옵션 재정의
Ext.override(Ext.grid.column.Action, {
  width: 50,
  align: 'center',
  menuDisabled: true,
  draggable: false,
  cellFocusable: false, // 연속 이벤트 방지
  filter: null,
});

Ext.override(Ext.button.Button, {
  keyMapEnabled: false, // 연속 이벤트 방지
});

// MonthPicker 크기 설정
Ext.override(Ext.picker.Month, {
  scrollable: true,
});

// 그리드 Date 필드 옵션 재정의
Ext.override(Ext.form.field.Date, {
  submitFormat: 'Ymd',
  listeners: {
    render: function (field) {
      if (
        Ext.util.Format.date(field.originalValue, 'Ymd') ==
        Ext.util.Format.date(new Date(), 'Ymd')
      ) {
        field.originalValue = gServerDate;
        field.setValue(gServerDate);
      }
    },
  },
  // listeners: {
  //   expand: function (field) {
  //     console.log(field);
  //     var picker = field.getPicker();
  //     var vpHeight = Ext.Element.getViewportHeight();
  //     var fieldY = field.getY();
  //     var fieldHeight = field.getHeight();
  //     var pickerHeight = picker.getHeight();
  //     var pickerY = picker.getY();

  //     var spaceBelow = vpHeight - (fieldY + fieldHeight);
  //     var spaceAbove = fieldY;
  //     var minSpace = 10; // 최소 여백

  //     // 아래 공간이 충분한지 확인
  //     if (spaceBelow < pickerHeight + minSpace) {
  //       // 위 공간이 더 크면 위로 표시
  //       if (spaceAbove > spaceBelow && spaceAbove >= pickerHeight + minSpace) {
  //         picker.setY(fieldY - pickerHeight - minSpace);
  //       } else {
  //         // 둘 다 부족하면 뷰포트 하단에 맞춤
  //         picker.setY(vpHeight - pickerHeight - minSpace);
  //       }
  //     }

  //     picker.setWidth(300);

  //     // 월/년 선택 패널(monthpicker) 위치 및 너비 조정
  //     var monthPicker = picker.monthPicker;
  //     if (monthPicker) {
  //       monthPicker.on(
  //         'beforeshow',
  //         function (mp) {
  //           // monthPicker 너비 설정
  //           mp.setWidth(300);
  //           mp.updateLayout();
  //         },
  //         this,
  //         { single: true }
  //       );

  //       monthPicker.on('show', function (mp) {
  //         var mpHeight = mp.getHeight();
  //         var mpY = mp.getY();

  //         if (mpY + mpHeight > vpHeight) {
  //           var newY = vpHeight - mpHeight - minSpace;
  //           if (newY < minSpace) {
  //             newY = minSpace;
  //           }
  //           mp.setY(newY);
  //         }
  //       });
  //     }
  //   },
  // },
});

// 그리드 콤보 필드 옵션 재정의
Ext.override(Ext.form.field.ComboBox, {
  emptyText: window.localStorage.getItem('lang') == 'ko_KR' ? '선택' : 'Select',
  editable: false,
  anyMatch: true,
  forceSelection: true,
});

// 폼 액션 재정의
Ext.override(Ext.form.action.Action, {
  submitEmptyText: false,
});

// 스토어 listeners 재정의
Ext.override(Ext.data.ProxyStore, {
  listeners: {
    // 스토어가 로드 되기전 이베튼
    beforeload: function (store, operation, eOpts) {
      store.clearFilter();

      // 스토어 정렬있을 경우 정렬 초기화
      // if (store.sorters) {
      //   store.sorters.clear();
      // }
      // 로딩중일때 로딩 막기
      // if (!store.loadFlag && store.isLoading()) {
      //   // Ext.Msg.alert(replaceLocale('알림'), replaceLocale('데이터 조회중.. 잠시만 기다려주세요.'));
      //   return false;
      // }
    },
  },
});

Ext.Ajax.setTimeout(60000);

// 스토어 listeners 재정의
Ext.override(Ext.data.proxy.Ajax, {
  timeout: 60000,
  listeners: {
    exception: function (proxy, response, operation, eOpts) {
      if (response.status == 0) {
        Ext.MessageBox.show({
          title: replaceLocale('알림'),
          msg:
            replaceLocale('서버에 연결할 수 없거나 알 수 없는 오류입니다.') +
            '<br>' +
            replaceLocale('계속 문제가 발생할 경우 관리자에게 문의하세요'),
          icon: Ext.MessageBox.ERROR,
          buttons: Ext.Msg.OK,
          // fn: function() {
          //     window.location.replace('login');
          // }
        });
        return;
      }

      if (response.status == 999) {
        // 세션만료
        Ext.Msg.alert(
          replaceLocale('알림'),
          replaceLocale(
            '세션이 만료되었습니다.<br>로그인 페이지로 이동됩니다.',
          ),
          function () {
            window.sessionStorage.removeItem('loginFlagUser');
            window.location.replace('./login');
          },
        );
        return;
      }

      var obj = response.responseText
        ? Ext.JSON.decode(response.responseText)
        : response.responseJson;
      if (obj) {
        if (response.status == 999) {
          // 세션만료
          Ext.Msg.alert(
            replaceLocale('알림'),
            replaceLocale(
              '세션이 만료되었습니다.<br>로그인 페이지로 이동됩니다.',
            ),
            function () {
              window.sessionStorage.removeItem('loginFlagUser');
              window.location.replace('./login');
            },
          );
          return;
        }

        Ext.MessageBox.show({
          title: replaceLocale('알림'),
          msg: obj.message,
          icon: Ext.MessageBox.ERROR,
          buttons: Ext.Msg.OK,
        });
      } else {
        console.log('response.status', response.status);
        // Ext.MessageBox.show({
        //   title: replaceLocale('알림'),
        //   msg:
        //     replaceLocale('서버에 연결할 수 없거나 알 수 없는 오류입니다.') +
        //     '<br>' +
        //     replaceLocale('계속 문제가 발생할 경우 관리자에게 문의하세요'),
        //   icon: Ext.MessageBox.ERROR,
        //   buttons: Ext.Msg.OK,
        //   // fn: function() {
        //   //     window.location.replace('login');
        //   // }
        // });
      }
    },
  },
});

// SpriteLegend 재정의
Ext.define('iPlusSRM.overrides.chart.legend.SpriteLegend', {
  override: 'Ext.chart.legend.SpriteLegend',
  isXType: function (xtype) {
    return xtype === 'sprite';
  },
  getItemId: function () {
    return this.getId();
  },
});

//form submit 성공, 실패 정의
Ext.override(Ext.form.Basic, {
  listeners: {
    actioncomplete: function (form, action, eOpts) {
      var obj = action.result;
      if (obj.success == 'false') {
        Ext.MessageBox.show({
          title: replaceLocale(TITLE_ERROR),
          msg: obj.message,
          icon: Ext.MessageBox.ERROR,
          buttons: Ext.Msg.OK,
        });
      }
    },
    actionfailed: function (form, action, eOpts) {
      Ext.Msg.alert(TITLE_ERROR, MESSAGE_ERROR);
    },
  },
});

Ext.override(Ext.form.field.Text, {
  setAllowBlank: function (value) {
    this.allowBlank = value;
  },
  setCodeValue: function (value) {
    this.codeValue = value;
  },
  getCodeValue: function () {
    return this.codeValue;
  },
});

Ext.override(Ext.form.Basic, {
  clearCodeValue: function () {
    Ext.each(this.getFields().items, function (field) {
      if (field.xtype == 'textfield') {
        field.setCodeValue('');
      }
    });
  },
});

// Clipboard 플러그인 복사 시 lockable 그리드의 전체 선택에서 중복 라인 제거
Ext.override(Ext.grid.plugin.Clipboard, {
  getTextData: function (format, erase) {
    var text = this.callParent(arguments);
    var grid = this.getCmp && this.getCmp();

    // HTML 엔티티 디코딩 및 &nbsp; 제거
    if (text) {
      // HTML 엔티티 디코딩
      var tempDiv = document.createElement('div');
      tempDiv.innerHTML = text;
      text = tempDiv.textContent || tempDiv.innerText || text;

      // non-breaking space 문자(U+00A0) 제거
      text = text.replace(/\u00A0/g, '').replace(/\xA0/g, '');
    }

    // lockable 그리드에서 전체 복사 시 동일 블록(좌/우 뷰)이 두 번 생성되는 케이스를 방지
    if (text && grid && grid.lockable) {
      var lines = text.split(/\r?\n/);
      // 마지막 공백 라인은 비교에 영향 없도록 보존하되, 트림 기반으로 비교
      var trimmed = [];
      for (var i = 0; i < lines.length; i++) {
        trimmed.push(String(lines[i]).replace(/\s+$/, ''));
      }

      var n = trimmed.length;
      if (n % 2 === 0 && n > 0) {
        var firstHalf = trimmed.slice(0, n / 2).join('\n');
        var secondHalf = trimmed.slice(n / 2).join('\n');
        // 좌/우 블록이 동일하면 앞 블록만 사용
        if (firstHalf === secondHalf) {
          return lines.slice(0, n / 2).join('\n');
        }
      }
    }

    return text;
  },
});
