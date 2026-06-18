Ext.define('iPlusERP.view.common.window.BulkInputPopup', {
  extend: 'Ext.window.Window',
  alias: 'widget.bulkinputpopup',

  controller: 'bulkinputpopup',
  viewModel: 'bulkinputpopup',

  title: '일괄 입력',
  closeAction: 'destroy',
  layout: 'fit',

  config: {
    targetView: null, // 대상 메인뷰
    targetGrid: null, // 대상 그리드
    targetColumn: null, // 대상 컬럼
  },

  items: [
    {
      xtype: 'form',
      reference: 'bulkInputForm',
      defaults: {
        anchor: '100%',
      },
      bodyPadding: 10,
      items: [
        {
          xtype: 'fieldcontainer',
          layout: 'hbox',
          items: [
            {
              xtype: 'checkboxfield',
              name: 'onlyEmpty',
              boxLabel: '빈 값만 채우기',
              flex: 1,
              // checked: true,
            },
            {
              xtype: 'button',
              text: '미리보기',
              margin: '0 0 0 10',
              ui: 'btnCls_other2',
              handler: 'onPreview',
            },
          ],
        },
        {
          xtype: 'displayfield',
          reference: 'selectionInfo',
          bind: '{selectionInfoText}',
        },
      ],
    },
  ],

  buttons: [
    {
      text: replaceLocale('전체적용'),
      // iconCls: 'x-fa fa-check',
      handler: 'onApplyAll',
    },
    {
      text: replaceLocale('선택적용'),
      iconCls: 'x-fa fa-check-square',
      bind: {
        disabled: '{!hasCheckedRecords}',
      },
      handler: 'onApplyChecked',
    },
    '->',
    {
      text: replaceLocale('닫기'),
      ui: 'btnCls_other5',
      handler: 'onClose',
    },
  ],

  listeners: {
    show: 'onPopupShow',
  },

  initComponent: function () {
    this.callParent();
    this.setupInputField();
    this.updateSelectionInfo();
  },

  setupInputField: function () {
    var column = this.getTargetColumn();
    var form = this.lookupReference('bulkInputForm');

    if (!column) {
      return;
    }

    // 새로운 입력 필드 생성
    var newInputField = this.createInputFieldByColumn(column);
    form.insert(0, newInputField);

    // 제목 업데이트
    this.setTitle(column.text + ' 일괄 입력');
  },

  createInputFieldByColumn: function (column) {
    var config = {
      name: 'bulkValue',
      reference: 'inputField',
      fieldLabel: '입력값',
      anchor: '100%',
      allowBlank: false,
      //   enableKeyEvents: true,
      //   listeners: {
      //     keypress: 'onInputKeyPress',
      //   },
    };

    // 컬럼 에디터 기반으로 필드 생성
    if (column.allowBulkInput) {
      var editorConfig = this.getEditorConfig(column);
      return Ext.apply(editorConfig, config);
    }

    // bulkInputType 기반으로 필드 생성
    // return this.createDefaultInputField(column, config);
  },

  getEditorConfig: function (column) {
    var editor = column.getEditor();

    if (editor) {
      // 기존 에디터의 설정을 복사해서 새로운 인스턴스 생성
      var editorConfig = {
        xtype: editor.xtype || editor.getXType(),
        fieldLabel: column.text,
      };

      // 에디터의 주요 속성들 복사
      if (editor.allowDecimals !== undefined) {
        editorConfig.allowDecimals = editor.allowDecimals;
      }
      if (editor.decimalPrecision !== undefined) {
        editorConfig.decimalPrecision = editor.decimalPrecision;
      }
      if (editor.minValue !== undefined) {
        editorConfig.minValue = editor.minValue;
      }
      if (editor.maxValue !== undefined) {
        editorConfig.maxValue = editor.maxValue;
      }
      if (editor.format !== undefined) {
        editorConfig.format = editor.format;
      }

      if (editor.store) {
        editorConfig.store = this.getTargetView().viewModel.getStore(
          column.allowBulkInputStore
        );
        editorConfig.displayField = editor.displayField;
        editorConfig.valueField = editor.valueField;
      }

      return editorConfig;
    }
  },

  applyDefaultEditorSettings: function (config, editorType) {
    switch (editorType) {
      case 'numberfield':
        config.allowDecimals = true;
        config.decimalPrecision = 2;
        break;
      case 'datefield':
        config.format = 'Y-m-d';
        break;
    }
  },

  cleanEditorConfig: function (config) {
    // 에디터 전용 속성 제거
    delete config.completeOnEnter;
    delete config.cancelOnEsc;
    delete config.field;
  },

  createDefaultInputField: function (column, config) {
    switch (column.bulkInputType) {
      case 'number':
        return Ext.apply(
          {
            xtype: 'numberfield',
            allowDecimals: true,
            decimalPrecision: 2,
          },
          config
        );

      case 'date':
        return Ext.apply(
          {
            xtype: 'datefield',
            format: 'Y-m-d',
          },
          config
        );

      case 'combo':
        return Ext.apply(
          {
            xtype: 'combobox',
            store: column.bulkInputStore || [],
            displayField: 'text',
            valueField: 'value',
            queryMode: 'local',
          },
          config
        );

      default:
        return Ext.apply(
          {
            xtype: 'textfield',
          },
          config
        );
    }
  },

  updateSelectionInfo: function () {
    var grid = this.getTargetGrid();
    if (grid) {
      var checkedCount = 0;
      var store = grid.getStore();
      store.each(function (record) {
        if (record.get('SELECT')) {
          checkedCount++;
        }
      });
      var viewModel = this.getViewModel();

      if (viewModel) {
        viewModel.set('checkedCount', checkedCount);
        viewModel.set('hasCheckedRecords', checkedCount > 0);
        viewModel.set(
          'selectionInfoText',
          '<b>체크된 행: ' + checkedCount + '개</b>'
        );
      }
    }
  },
});
