Ext.define('iPlusERP.view.common.window.CalendarCustomForm', {
  extend: 'Ext.window.Window',
  xtype: 'CalendarCustomForm',
  title: '일정관리',

  requires: [
    'Ext.layout.container.Fit',
    'Ext.layout.container.VBox',
    'Ext.layout.container.HBox',
    'Ext.form.Panel',
    'Ext.form.field.Text',
    'Ext.form.field.Date',
    'Ext.form.field.Time',
    'Ext.form.field.Checkbox',
    'Ext.calendar.form.CalendarPicker',
  ],

  mixins: ['Ext.calendar.form.Base'],

  controller: 'CalendarCustomForm',
  viewModel: {
    type: 'CalendarCustomForm',
  },

  width: '30%',
  height: 350,

  layout: {
    type: 'hbox',
    align: 'stretch',
  },

  bodyPadding: 10,

  listeners: {
    close: 'onClose',
  },

  items: [
    {
      xtype: 'form',
      itemId: 'formMain',
      flex: 1,
      maxWidth: 500,
      items: [
        {
          xtype: 'fieldcontainer',
          flex: 1,
          layout: {
            type: 'hbox',
            align: 'stretch',
          },
          items: [
            {
              xtype: 'color-picker',
              fieldLabel: replaceLocale('일정구분'),
              name: 'calendarId',
              itemId: 'calendarId',
              queryMode: 'local',
              displayField: 'title',
              valueField: 'id',
              bind: {
                store: '{cboStore_Gubun}',
              },
              listeners: {
                beforeselect: function (combo, record, index) {
                  return record.get('disabled') == '1' ? false : true;
                },
                select: 'onSelect_calendarId',
              },
            },
          ],
        },
        {
          xtype: 'fieldcontainer',
          flex: 1,
          layout: {
            type: 'hbox',
            align: 'stretch',
          },
          items: [
            {
              xtype: 'textfield',
              fieldLabel: replaceLocale('이름'),
              name: 'baseName',
              itemId: 'baseName',
              readOnly: true,
              readOnlyCls: 'fieldReadOnlyCls',
            },
            {
              xtype: 'textfield',
              name: 'colSeq',
              hidden: true,
            },
            {
              xtype: 'textfield',
              name: 'empNo',
              hidden: true,
            },
            {
              xtype: 'textfield',
              name: 'deptNo',
              hidden: true,
            },
            {
              xtype: 'textfield',
              name: 'regDate',
              hidden: true,
            },
          ],
        },
        {
          xtype: 'fieldcontainer',
          flex: 1,
          layout: {
            type: 'hbox',
            align: 'stretch',
          },
          items: [
            {
              xtype: 'textfield',
              fieldLabel: replaceLocale('제목'),
              name: 'title',
              itemId: 'title',
              flex: 1,
              allowBlank: false,
            },
          ],
        },
        {
          xtype: 'fieldcontainer',
          fieldLabel: replaceLocale('From'),
          flex: 1,
          layout: {
            type: 'hbox',
            align: 'stretch',
          },
          items: [
            {
              xtype: 'datefield',
              margin: '0 10 0 0',
              name: 'startDate',
              itemId: 'startDate',
              allowBlank: false,
            },
            {
              xtype: 'timefield',
              itemId: 'startTime',
              name: 'startTime',
              format: 'H:i',
              submitFormat: 'Hi',
              minValue: '06:00',
              maxValue: '23:59',
              increment: 15,
              // bind: {
              // 	store: '{cboStore_Time}'
              // }
            },
          ],
        },
        {
          xtype: 'fieldcontainer',
          fieldLabel: replaceLocale('To'),
          flex: 1,
          layout: {
            type: 'hbox',
            align: 'stretch',
          },
          items: [
            {
              xtype: 'datefield',
              margin: '0 10 0 0',
              name: 'endDate',
              itemId: 'endDate',
              allowBlank: false,
            },
            {
              xtype: 'timefield',
              itemId: 'endTime',
              name: 'endTime',
              format: 'H:i',
              submitFormat: 'Hi',
              minValue: '06:00',
              maxValue: '23:59',
              increment: 15,
            },
          ],
        },
        {
          xtype: 'fieldcontainer',
          flex: 1,
          layout: {
            type: 'hbox',
            align: 'stretch',
          },
          items: [
            {
              xtype: 'checkboxfield',
              boxLabel: replaceLocale('종일일정'),
              itemId: 'allDay',
              name: 'allDay',
              hideEmptyLabel: false,
              handler: 'onAllDayChange',
            },
          ],
        },
        {
          xtype: 'fieldcontainer',
          flex: 1,
          layout: {
            type: 'hbox',
            align: 'stretch',
          },
          items: [
            {
              xtype: 'textareafield',
              fieldLabel: replaceLocale('메모'),
              name: 'description',
              flex: 1,
              itemId: 'description',
            },
          ],
        },
      ],
    },
    {
      xtype: 'grid',
      title: '공유자',
      itemId: 'gridFrmBP109_01',
      flex: 1,
      padding: '0 0 0 10',
      hidden: true,
      bind: {
        store: '{storeCalenderShare}',
      },
      selModel: 'cellmodel',
      columnLines: true,
      viewConfig: {
        enableTextSelection: true,
        emptyText:
          '<center>' + replaceLocale('데이터가 없습니다.') + '</center>',
        overItemCls: 'row-over-color-none',
      },
      plugins: [
        {
          ptype: 'cellediting',
          clicksToEdit: 1,
        },
        {
          ptype: 'gridexporter',
        },
      ],
      tools: [
        {
          xtype: 'button',
          text: replaceLocale('업무연락'),
          margin: '0 5 0 0',
          itemId: 'businessContact',
          ui: 'btnCls_other2',
          handler: 'onMoveFrmEA108',
          hidden: true,
        },
        {
          xtype: 'button',
          text: replaceLocale('공유재알림'),
          margin: '0 5 0 0',
          itemId: 'reapplySharing',
          ui: 'btnCls_other2',
          handler: 'onReShareFrmEA108',
          hidden: true,
        },
        {
          xtype: 'button',
          text: replaceLocale('공유자 추가'),
          margin: '0 5 0 0',
          itemId: 'addEmployees',
          ui: 'btnCls_other2',
          handler: 'onAddEmployees',
        },
        {
          xtype: 'deleteButton',
          itemId: 'btnDelete',
          text: replaceLocale('삭제'),
        },
      ],
      columns: [
        // {
        //     text: replaceLocale('사진'),
        //     width: 80,
        //     align: 'center',
        //     dataIndex: 'BASE_NAME',
        //     renderer: function (value, meta, record) {
        //         var empNo = record.get('EMPLOYEE_NO').trim();

        //         if (record.get('IMAGE_FLAG') == '1') {
        //             value = '<img class="setUserImage" src="' + Ext.manifest.imageUrl + 'userImage/'  + empNo + '" width="60" height="60" />';
        //         } else {
        //             value = '<img class="setUserImage" src="resources/images/user.png" width="60" height="60" />';
        //         }
        //         return value;
        //     }
        // },
        {
          xtype: 'rownumberer',
        },
        {
          xtype: 'checkcolumn',
          text: replaceLocale('삭제'),
          dataIndex: 'DELETE',
          renderer: function (value, meta, record) {
            if (record.get('SHARE_VIEW_GUBUN_CODE') == '1') {
              meta.tdCls = 'x-item-disabled';
            }
            return new Ext.grid.column.Check().renderer(value);
          },
        },
        {
          text: replaceLocale('부서명'),
          align: 'center',
          dataIndex: 'DEPARTMENT_NAME',
        },
        {
          text: replaceLocale('이름'),
          width: 110,
          dataIndex: 'BASE_NAME',
        },
        {
          text: replaceLocale('공유<br>구분'),
          align: 'center',
          width: 70,
          dataIndex: 'SHARE_VIEW_GUBUN',
          renderer: function (value, meta, record) {
            if (record.get('SHARE_VIEW_GUBUN_CODE') == '1') {
              meta.tdStyle = 'background-color:#4CAF50;color:#fff;';
            } else if (record.get('SHARE_VIEW_GUBUN_CODE') == '3') {
              meta.tdStyle = 'background-color:red;color:#fff;';
            }
            return value;
          },
        },
        {
          text: replaceLocale('비고'),
          flex: 1,
          dataIndex: 'BIGO',
          editor: {
            xtype: 'textfield',
            selectOnFocus: true,
          },
        },
        {
          xtype: 'actioncolumn',
          text: replaceLocale('확인'),
          items: [
            {
              iconCls: 'far fa-check-square',
              handler: 'onConfirmSCh',
              isDisabled: function (view, rowIndex, colIndex, item, record) {
                return record.get('EMPLOYEE_NO') != gUserId;
              },
            },
          ],
        },
        {
          xtype: 'actioncolumn',
          text: replaceLocale('보류'),
          items: [
            {
              iconCls: 'far fa-window-close',
              handler: 'onRejectSCh',
              isDisabled: function (view, rowIndex, colIndex, item, record) {
                return record.get('EMPLOYEE_NO') != gUserId;
              },
            },
          ],
        },
      ],
    },
  ],
  buttons: [
    {
      text: replaceLocale('삭제'),
      name: 'delBtn',
      itemId: 'delBtn',
      hidden: true,
      listeners: {
        click: 'onDelete',
        render: 'onRenderDelButton',
      },
    },
    '->',
    {
      text: replaceLocale('저장'),
      name: 'applyBtn',
      itemId: 'applyBtn',
      listeners: {
        click: 'onApply',
      },
    },
    {
      text: replaceLocale('닫기'),
      ui: 'btnCls_other5',
      listeners: {
        click: function (btn) {
          btn.up('window').close();
        },
      },
    },
  ],
});
