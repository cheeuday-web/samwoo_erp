Ext.define('iPlusERP.view.common.window.BulkInputPopupController', {
  extend: 'Ext.app.ViewController',
  alias: 'controller.bulkinputpopup',

  onPopupShow: function () {
    var inputField = this.lookupReference('inputField');
    if (inputField) {
      inputField.focus(true, 100);
    }
  },

  onInputKeyPress: function (field, e) {
    if (e.getKey() === e.ENTER) {
      this.onApplyChecked();
    } else if (e.getKey() === e.ESC) {
      this.onClose();
    }
  },

  onApplyAll: function () {
    this.applyBulkInput('all');
  },

  onApplyChecked: function () {
    this.applyBulkInput('checked');
  },

  onClose: function () {
    this.getView().close();
  },

  applyBulkInput: function (scope) {
    var view = this.getView();
    var form = this.lookupReference('bulkInputForm');
    var grid = view.getTargetGrid();
    var column = view.getTargetColumn();

    if (!form.isValid()) {
      Ext.Msg.alert('알림', '올바른 값을 입력해주세요.');
      return;
    }

    var values = form.getValues();
    var inputValue = values.bulkValue;
    var onlyEmpty = values.onlyEmpty;

    var records = this.getTargetRecords(grid, scope);

    if (records.length === 0) {
      var message =
        scope === 'checked' ? '체크된 행이 없습니다.' : '적용할 행이 없습니다.';
      Ext.Msg.alert('알림', message);
      return;
    }

    // 전체 적용시 확인 메시지
    if (scope === 'all') {
      var me = this;
      Ext.Msg.confirm(
        '확인',
        '전체 ' + records.length + '개의 행에 값을 적용하시겠습니까?',
        function (btn) {
          if (btn === 'yes') {
            me.performBulkUpdate(
              records,
              column,
              inputValue,
              onlyEmpty,
              scope,
              view
            );
          }
        }
      );
      return;
    }

    // 체크된 행은 바로 적용
    this.performBulkUpdate(records, column, inputValue, onlyEmpty, scope, view);
  },

  performBulkUpdate: function (
    records,
    column,
    inputValue,
    onlyEmpty,
    scope,
    view
  ) {
    var convertedValue = this.convertValue(inputValue, column.xtype);
    var appliedCount = this.applyValueToRecords(
      records,
      column,
      convertedValue,
      onlyEmpty
    );

    this.showSuccessMessage(scope, appliedCount);
    view.close();
  },

  getTargetRecords: function (grid, scope) {
    var me = this;

    if (scope === 'all') {
      return grid.getStore().getRange();
    } else if (scope === 'checked') {
      return me.getCheckedRecords(grid);
    }
    return [];
  },

  getCheckedRecords: function (grid) {
    var checkedRecords = [];

    grid.getStore().each(function (record) {
      if (record.get('SELECT') === true) {
        checkedRecords.push(record);
      }
    });

    return checkedRecords;
  },

  applyValueToRecords: function (records, column, value, onlyEmpty) {
    var appliedCount = 0;

    records.forEach(function (record) {
      var currentValue = record.get(column.dataIndex);

      if (onlyEmpty) {
        if (!currentValue || currentValue === '' || currentValue === 0) {
          record.set(column.dataIndex, value);
          appliedCount++;
        }
      } else {
        record.set(column.dataIndex, value);
        appliedCount++;
      }
    });

    return appliedCount;
  },

  convertValue: function (value, type) {
    switch (type) {
      case 'numbercolumn':
        return parseFloat(value) || 0;
      case 'datecolumn':
        return value;
      case 'checkcolumn':
        return Boolean(value);
      default:
        return value;
    }
  },

  showSuccessMessage: function (scope, appliedCount) {
    var scopeText = scope === 'checked' ? '체크된' : '전체';
    var message = scopeText + ' ' + appliedCount + '개 행에 적용되었습니다.';

    showToast(replaceLocale(TITLE_INFO), message);
  },

  onPreview: function () {
    var view = this.getView();
    var form = this.lookupReference('bulkInputForm');
    var grid = view.getTargetGrid();
    var column = view.getTargetColumn();

    var values = form.getValues();
    var quickFormula = values.quickFormula;
    var inputValue = values.bulkValue;
    var onlyEmpty = values.onlyEmpty;

    // 미리보기할 레코드 결정
    var records = this.getTargetRecords(grid, 'checked');
    var previewScope = 'checked';

    if (records.length === 0) {
      records = grid.getStore().getRange().slice(0, 10); // 처음 10개 행만 미리보기
      previewScope = 'sample';
    }

    var previewData = [];
    var statistics = {
      total: records.length,
      willApply: 0,
      willSkip: 0,
      emptyValues: 0,
      existingValues: 0,
    };

    var me = this;

    records.forEach(function (record, index) {
      var currentValue = record.get(column.dataIndex);
      var isEmpty = !currentValue || currentValue === '' || currentValue === 0;
      var willApply = true;
      var reason = '적용됨';

      // 통계 업데이트
      if (isEmpty) {
        statistics.emptyValues++;
      } else {
        statistics.existingValues++;
      }

      // onlyEmpty 체크
      if (onlyEmpty && !isEmpty) {
        willApply = false;
        reason = '기존 값 유지 (빈 값만 채우기 모드)';
      }

      var newValue;
      if (willApply) {
        if (quickFormula && quickFormula !== '') {
          newValue = me.calculateFormulaValue(
            quickFormula,
            index,
            records.length,
            column
          );
        } else {
          newValue = me.convertValue(inputValue, column.xtype);
        }
        statistics.willApply++;
      } else {
        newValue = currentValue;
        statistics.willSkip++;
      }

      previewData.push({
        rowIndex: grid.getStore().indexOf(record) + 1,
        currentValue: me.formatValueForDisplay(currentValue, column),
        newValue: me.formatValueForDisplay(newValue, column),
        currentValueRaw: currentValue, // 원본 값 보관
        newValueRaw: newValue, // 원본 값 보관
        willApply: willApply,
        reason: reason,
        isEmpty: isEmpty,
      });
    });

    this.showEnhancedPreviewWindow(
      previewData,
      column.text,
      statistics,
      previewScope,
      onlyEmpty
    );
  },

  showEnhancedPreviewWindow: function (
    previewData,
    columnText,
    stats,
    scope,
    onlyEmpty
  ) {
    var scopeText = scope === 'checked' ? '체크된 행' : '샘플 행';

    var previewWindow = Ext.create('Ext.window.Window', {
      title: '미리보기 - ' + columnText,
      width: 600,
      height: 450,
      modal: true,
      layout: 'border',
      items: [
        {
          region: 'north',
          xtype: 'panel',
          height: 100,
          bodyPadding: 10,
          layout: 'hbox',
          items: [
            {
              xtype: 'panel',
              flex: 1,
              border: false,
              html:
                '<div style="font-size: 14px; font-weight: bold; margin-bottom: 10px;">' +
                scopeText +
                ' 미리보기' +
                (onlyEmpty
                  ? ' <span style="color: orange;">(빈 값만 채우기 모드)</span>'
                  : '') +
                '</div>' +
                '<div style="color: #666;">총 ' +
                stats.total +
                '개 행 분석 결과</div>',
            },
            {
              xtype: 'panel',
              width: 200,
              border: false,
              html:
                '<table style="width: 100%; font-size: 12px;">' +
                '<tr><td>적용될 행:</td><td style="color: green; font-weight: bold;">' +
                stats.willApply +
                '개</td></tr>' +
                '<tr><td>건너뛸 행:</td><td style="color: orange; font-weight: bold;">' +
                stats.willSkip +
                '개</td></tr>' +
                '<tr><td>빈 값:</td><td>' +
                stats.emptyValues +
                '개</td></tr>' +
                '<tr><td>기존 값:</td><td>' +
                stats.existingValues +
                '개</td></tr>' +
                '</table>',
            },
          ],
        },
        {
          region: 'center',
          xtype: 'grid',
          store: {
            fields: [
              'rowIndex',
              'currentValue',
              'newValue',
              'willApply',
              'reason',
              'isEmpty',
            ],
            data: previewData,
          },
          columns: [
            {
              text: '행',
              dataIndex: 'rowIndex',
              width: 50,
              align: 'center',
            },
            {
              text: '현재 값',
              dataIndex: 'currentValue',
              width: 120,
              renderer: function (value, metaData, record) {
                if (record.get('isEmpty')) {
                  return (
                    '<span style="color: #999; font-style: italic;">' +
                    value +
                    '</span>'
                  );
                }
                return value;
              },
            },
            {
              text: '새 값',
              dataIndex: 'newValue',
              width: 120,
              renderer: function (value, metaData, record) {
                if (record.get('willApply')) {
                  return (
                    '<span style="color: blue; font-weight: bold;">' +
                    value +
                    '</span>'
                  );
                } else {
                  return '<span style="color: #999;">' + value + '</span>';
                }
              },
            },
            {
              text: '상태',
              dataIndex: 'reason',
              flex: 1,
              renderer: function (value, metaData, record) {
                if (record.get('willApply')) {
                  metaData.style = 'background-color: #e8f5e8;';
                  return '✓ ' + value;
                } else {
                  metaData.style = 'background-color: #fff3cd;';
                  return '⊘ ' + value;
                }
              },
            },
          ],
          viewConfig: {
            stripeRows: true,
          },
        },
      ],
      buttons: [
        // {
        //   text: '설정 변경',
        //   iconCls: 'x-fa fa-cog',
        //   handler: function () {
        //     previewWindow.close();
        //   },
        // },
        {
          text: '닫기',
          ui: 'btnCls_other5',
          handler: function () {
            previewWindow.close();
          },
        },
      ],
    });

    previewWindow.show();
  },

  // 값 포맷팅 함수 추가
  formatValueForDisplay: function (value, column) {
    // 빈 값 처리
    if (!value && value !== 0) {
      return '(빈 값)';
    }

    // 컬럼의 renderer가 있으면 사용
    // if (column.renderer && Ext.isFunction(column.renderer)) {
    //   try {
    //     return column.renderer(value);
    //   } catch (e) {
    //     // renderer 오류시 기본 포맷팅으로 진행
    //   }
    // }

    // 타입별 기본 포맷팅
    switch (column.xtype) {
      case 'numbercolumn':
        return this.formatNumber(value, column);
      case 'datecolumn':
        return this.formatDate(value, column);
      case 'currency':
        return this.formatCurrency(value, column);
      case 'percent':
        return this.formatPercent(value, column);
      default:
        return value;
    }
  },

  formatNumber: function (value, column) {
    if (isNaN(value)) {
      return value;
    }

    var num = parseFloat(value);

    // 컬럼의 decimalPrecision 설정 확인
    var precision = 0;
    if (column.editor) {
      if (
        Ext.isObject(column.editor) &&
        column.editor.decimalPrecision !== undefined
      ) {
        precision = column.editor.decimalPrecision;
      } else if (column.editor === 'numberfield') {
        precision = 2; // 기본값
      }
    }

    // 천단위 구분자와 소수점 포맷팅
    return Ext.util.Format.number(
      num,
      '0,000' + (precision > 0 ? '.' + '0'.repeat(precision) : '')
    );
  },

  formatDate: function (value, column) {
    if (!value) {
      return value;
    }

    var date;
    if (Ext.isDate(value)) {
      date = value;
    } else if (Ext.isString(value)) {
      // YYYYMMDD 형태 처리 (20250920 -> 2025-09-20)
      if (/^\d{8}$/.test(value)) {
        var year = value.substring(0, 4);
        var month = value.substring(4, 6);
        var day = value.substring(6, 8);
        var formattedDate = year + '-' + month + '-' + day;
        date = new Date(formattedDate);
      }
      // YYYY-MM-DD, YYYY/MM/DD 등 일반적인 형태
      else {
        date = new Date(value);
      }

      if (isNaN(date.getTime())) {
        return value; // 파싱 실패시 원본 반환
      }
    } else {
      return value;
    }

    // 컬럼의 format 설정 확인
    var format = 'Y/m/d';
    if (column.editor) {
      if (Ext.isObject(column.editor) && column.editor.format) {
        format = column.editor.format;
      }
    }
    return Ext.Date.format(date, format);
  },

  formatCurrency: function (value, column) {
    if (isNaN(value)) {
      return value;
    }

    var num = parseFloat(value);
    var symbol = column.currencySymbol || '₩';

    return symbol + ' ' + Ext.util.Format.number(num, '0,000');
  },

  formatPercent: function (value, column) {
    if (isNaN(value)) {
      return value;
    }

    var num = parseFloat(value);
    return Ext.util.Format.number(num, '0.00') + '%';
  },
});
